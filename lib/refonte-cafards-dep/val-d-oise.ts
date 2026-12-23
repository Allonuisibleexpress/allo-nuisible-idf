// Cafards dans le Val-d’Oise (95) : page département écrite le 23/12/2026. Aucune ville du 95 n’a de page cafards : la page se suffit à elle-même.
// Fil conducteur : le calendrier. Ce soir, dans une semaine, dans un mois, dans un an, et depuis combien d’années on habite le même logement.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et 30 communes), dossier maquettes/outils/derat-blocs/dossiers/val-d-oise.txt (géographie, Vexin, Oise, limites).
// Écartés par prudence : données de criminalité et de pauvreté, entreprises nommées, lien entre l’aéroport et les blattes (rien ne le mesure).
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, RUTGERS_1322, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from './commun'

const INSEE = inseeDep('95', 'Val-d’Oise')
const INSEE_CERGY = { label: 'Insee, dossier complet, Cergy (95127) : ancienneté d’emménagement des ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-95127' }
const INSEE_SARCELLES = { label: 'Insee, dossier complet, Sarcelles (95585) : ancienneté d’emménagement des ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-95585' }
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements et ménages des autres villes du Val-d’Oise citées, RP 2023, hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_DEP = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 183 communes du Val-d’Oise', url: 'https://geo.api.gouv.fr/departements/95/communes?fields=nom,code,population' }
const WIKI_95 = wiki('Val-d’Oise', 'Oise et Seine, vallée de Montmorency, plaine de France, Vexin français, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Que faire ce soir ? Et dans une semaine, dans un mois, l’an prochain ? Se débarrasser des cafards est une affaire de calendrier autant que de produit. Pour les 183 communes du Val-d’Oise, voici le déroulé complet, de la première blatte aperçue à la dernière plaquette restée vide, avec des repères pour trente villes, de Cergy à Goussainville.',
  societe: {
    titre: 'Société de désinsectisation dans le Val-d’Oise (95) : contre les cafards, chaque semaine a son rôle',
    paras: [
      'Dans le Val-d’Oise, un ménage occupe son logement depuis **14,6 ans** en moyenne (Insee, 2023). C’est long. Assez pour que le réfrigérateur n’ait plus bougé, que le joint de l’évier ait vieilli et que l’on ne sache plus ce qu’il y a derrière la baignoire. À Cergy, cette moyenne tombe à 10,5 ans ; à Goussainville, elle monte à 16,8 ans. La recherche des cafards n’a pas le même point de départ dans les deux villes.',
      'Le département réunit **1 281 653 habitants**, **183 communes** et **546 347 logements**, dont 56,8 % d’appartements et 41,8 % de maisons. Notre **société de désinsectisation** n’y propose pas encore de page cafards par ville. Celle-ci en tient lieu : elle rassemble les gestes, les délais à respecter, les règles entre locataire et bailleur et les cas propres à chaque secteur. Gardez-la sous la main le temps du traitement.',
      'Notre base se trouve à **Saint-Maurice**, dans le Val-de-Marne. Nous intervenons dans tout le 95, sept jours sur sept, sans supplément en soirée ni le week-end. D’autres pages concernent le même territoire : [punaises de lit dans le Val-d’Oise](/punaises-de-lit/val-d-oise), [puces](/puces/val-d-oise), [souris](/souris/val-d-oise), [rats](/deratisation/val-d-oise) et [l’ensemble de nos services pour le 95](/zones/val-d-oise).',
    ],
  },
  chiffres: [
    { valeur: '249 755', texte: 'ménages du Val-d’Oise, soit 49,5 %, vivent au même endroit depuis dix ans ou plus. Le premier meuble à tirer est celui que personne n’a déplacé depuis l’installation.', source: INSEE },
    { valeur: '16,3 %', texte: 'des ménages de Cergy ont emménagé depuis moins de deux ans. Pour eux, la question porte sur l’état du logement à la remise des clés et sur les appareils apportés.', source: INSEE_CERGY },
    { valeur: '58,0 %', texte: 'de ceux de Sarcelles sont installés depuis au moins dix ans. Les voisins anciens gardent la mémoire des fuites et des traitements passés.', source: INSEE_SARCELLES },
    { valeur: '7 jours', texte: 'ou davantage : le temps à prévoir avant une baisse nette avec un gel appât. Juger le résultat le lendemain n’a pas de sens.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards dans le Val-d’Oise : huit secteurs, et le temps que l’on y passe chez soi',
    intro: 'Retrouvez votre ville dans l’un de ces huit secteurs. Pour chacun, nous donnons l’ancienneté moyenne des ménages dans leur logement ou le type d’habitat, puis ce que cela change dans la recherche. Rien ici ne compte les insectes : l’Insee observe des foyers, pas des blattes.',
    zones: [
      {
        nom: 'Cergy, Pontoise, Saint-Ouen-l’Aumône : des clés qui changent de main',
        texte: 'Dix ans et demi à **Cergy**, moins de douze à **Pontoise** (11,9), 12,6 à **Saint-Ouen-l’Aumône** : on reste ici moins longtemps que la moyenne du département. Les logements d’une pièce comptent pour 16,7 % des résidences principales à Cergy et 13,9 % à Pontoise. À chaque départ, un logement vide peut être contrôlé en peu de temps : sous l’évier, derrière la plaque, dans la gaine. Cergy dispose aussi de dix hôtels et 870 chambres, où ce contrôle entre deux occupants devient une routine. Vous cherchez plutôt des piqûres au réveil ? Voyez [les punaises de lit à Cergy](/punaises-de-lit/cergy).',
        photo: photoVille('cergy', 'aerienne.jpg', 'Vue aérienne de la boucle de l’Oise à Cergy, la rivière en méandre, les étangs, les champs et les quartiers', 'La **boucle de l’Oise à Cergy** : dans la ville où les ménages se renouvellent le plus vite des trente comparées, le bon moment pour inspecter est l’entre-deux locataires.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cergy_-_vue_a%C3%A9rienne.JPG'),
      },
      {
        nom: 'Osny, Jouy-le-Moutier, Vauréal, Éragny-sur-Oise : la maison que l’on n’a plus quittée',
        texte: 'Toujours autour de Cergy-Pontoise, les maisons prennent la place des immeubles : 67,4 % à **Jouy-le-Moutier**, 61,6 % à **Vauréal**, 59,0 % à **Osny**. **Éragny-sur-Oise** en a 40,3 %. À Jouy, 63,6 % des résidences principales datent de 1971 à 1990 et 44,1 % ont cinq pièces ou plus. On y vit depuis 14,0 à 15,7 ans en moyenne, selon la commune. Le lave-linge a pu être remplacé sans que l’on touche au tuyau ; le garage a pu se remplir. Prévoyez une matinée pour rouvrir ces endroits un par un, avant de penser au produit.',
        photo: photoVille('vaureal', 'bord-oise.jpg', 'Le bord de l’Oise à Vauréal, une pelouse en pente, un arbre isolé et une rambarde au-dessus de l’eau', 'Le **bord de l’Oise à Vauréal** : dans un secteur de maisons, la recherche commence par le garage et la buanderie, pas par la rivière.', 'Alvar Lavague', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Bord_de_l%27Oise,_Vaur%C3%A9al.png'),
      },
      {
        nom: 'Argenteuil et Bezons : la ville la plus peuplée et sa voisine de Seine',
        texte: '**Argenteuil** réunit 106 130 habitants, 69,4 % d’appartements et tout de même 13 569 maisons. L’ancienneté y suit la moyenne du département, 14,5 ans. **Bezons** bouge davantage : 12,5 ans, et 22,6 % de résidences principales achevées de 2006 à 2020. Dans ces deux villes, précisez toujours si vous êtes en tour, en petit immeuble ou en pavillon. La durée d’un dossier en dépend : une maison se traite avec un seul interlocuteur, une cage d’escalier demande que plusieurs portes s’ouvrent.',
        photo: photoVille('argenteuil', 'autour-moulin.jpg', 'Une prairie tondue et un chemin en courbe près du moulin d’Orgemont, des pavillons au loin', 'Près du **moulin d’Orgemont**, à Argenteuil : la commune mêle grands immeubles et pavillons, donc deux façons de planifier un traitement.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Orgemont-Autour_du_moulin.jpg'),
      },
      {
        nom: 'Cormeilles, Herblay, Montigny, Sannois, Franconville : cinq villes, deux rythmes',
        texte: 'Les maisons l’emportent à **Herblay-sur-Seine** (53,6 %) et à **Cormeilles-en-Parisis** (51,5 %). **Montigny-lès-Cormeilles** en compte 43,0 %, **Sannois** 29,5 % et **Franconville** 22,1 %. Le bâti n’a pas non plus le même âge : 27,3 % de logements récents, de 2006 à 2020, à Cormeilles, contre 42,1 % des années 1971 à 1990 à Franconville. En résidence, l’affichage dans le hall peut faire gagner du temps sur l’enquête. En pavillon, c’est la liste des travaux qui l’accélère : quelle évacuation, quel mur, quelle année ?',
        photo: photoVille('franconville', 'avenue-marais.jpg', 'L’avenue des Marais à Franconville, pavillons aux toits de tuiles, haies taillées et colline boisée au fond', 'L’**avenue des Marais** à Franconville : des pavillons dans une ville où plus de trois logements sur quatre sont des appartements.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Franconville_-_Avenue_des_Marais.jpg'),
      },
      {
        nom: 'La vallée de Montmorency : Ermont, Eaubonne, Saint-Gratien, Soisy, Deuil, Montmorency, Montmagny',
        texte: 'Sept villes d’une même vallée, et de vrais écarts. **Saint-Gratien** (74,6 %) et **Ermont** (71,6 %) sont surtout faites d’appartements, **Montmagny** en a 56,1 %. **Montmorency** garde 10,7 % de résidences principales d’avant 1919. À **Soisy-sous-Montmorency**, on occupe son logement depuis 16,1 ans en moyenne, l’une des durées les plus longues de notre comparaison. **Eaubonne** et **Deuil-la-Barre** se situent à 14,8 ans. À côté, **Enghien-les-Bains** et son lac n’ont pas non plus de page cafards. Si un commerce occupe le rez-de-chaussée de votre immeuble, signalez-le dès le premier message.',
        photo: photoVille('ermont', 'boulevard-pasteur.jpg', 'Boulevard Pasteur à Ermont, arbres d’alignement taillés, clôture verte, grilles noires de jardins et pont au fond', 'Le **boulevard Pasteur** à Ermont : dans la vallée de Montmorency, dites-nous d’abord si vous vivez en résidence ou en maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Pasteur_-_Ermont_(FR95)_-_2024-10-26_-_1.jpg'),
      },
      {
        nom: 'Taverny, Saint-Leu-la-Forêt, Domont, Saint-Brice-sous-Forêt : au bord des bois, vérifier l’insecte',
        texte: 'Près de la forêt de Montmorency, une petite bête entrée par la fenêtre n’est pas forcément une blatte. À **Saint-Leu-la-Forêt**, 56,0 % de maisons, à **Domont** 47,0 %, à **Taverny** 44,7 %, à **Saint-Brice-sous-Forêt** 41,0 % : la photo doit donc précéder toute décision. Attendez un jour plutôt que de traiter un insecte du jardin. Si la blatte est confirmée, regardez en premier la cuisine et le sous-sol. Pour écarter les sosies, notre article montre [les insectes que l’on prend pour des cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
        photo: photoVille('saint-leu-la-foret', 'avenue-gare-eglise.jpg', 'L’avenue de la Gare à Saint-Leu-la-Forêt, ses lampadaires, une façade couverte de vigne vierge et l’église au fond devant la forêt', 'L’**avenue de la Gare** à Saint-Leu-la-Forêt, les bois au fond : en lisière, on identifie avant de traiter.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Saint-Leu-la-Foret_-_Avenue_de_la_Gare.jpg'),
      },
      {
        nom: 'Sarcelles, Garges, Villiers-le-Bel, Gonesse, Goussainville : des voisins de longue date',
        texte: 'À **Sarcelles** (16,4 ans d’ancienneté moyenne) et à **Garges-lès-Gonesse** (15,4 ans), les voisins ont eu le temps de se connaître. Un ménage sur deux loue un HLM vide à Sarcelles (52,6 %) et à **Villiers-le-Bel** (51,0 %), 45,0 % à Garges et 36,7 % à **Gonesse**. Un même bailleur peut donc planifier plusieurs logements à la fois, à condition de recevoir des signalements datés. **Goussainville** est différente : 57,9 % de maisons, et la plus longue ancienneté moyenne de notre comparaison, 16,8 ans. Côté hôtels, Gonesse et Goussainville en ont quatre chacune, soit 573 chambres à elles deux.',
        photo: photoVille('villiers-le-bel', 'boulevard-de-gaulle.jpg', 'Boulevard bordé à gauche d’une résidence de brique derrière des arbres aux feuilles orangées, à droite de pavillons aux toits de tuiles et de haies taillées, boulevard Charles-de-Gaulle à Villiers-le-Bel', 'Le **boulevard Charles-de-Gaulle** à Villiers-le-Bel : résidence d’un côté, pavillons de l’autre, et deux calendriers de traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Charles_Gaulle_-_Villiers-le-Bel_(FR95)_-_2023-11-19_-_1.jpg'),
      },
      {
        nom: 'Le Vexin et la vallée de l’Oise au nord : L’Isle-Adam, Persan, Beaumont, Magny-en-Vexin',
        texte: 'L’ouest du Val-d’Oise, dans le **Vexin français**, est resté largement rural ; au nord, la vallée de l’Oise relie **L’Isle-Adam**, **Beaumont-sur-Oise** et **Persan**. Le département entier compte **8 587 résidences secondaires et logements occasionnels**. Une maison de village fermée plusieurs semaines pose une question de date : l’insecte était-il là avant votre départ ? Laissez deux pièges marqués du jour de fermeture. Au retour, ils répondent. Nous intervenons aussi dans ces communes ; donnez le nom du hameau et la façon d’ouvrir la grille.',
        photo: photoVille('osny', 'canal-viosne.jpg', 'Chemin longeant un talus herbeux et un canal maçonné au pied d’un mur de briques, au bord de la Viosne à Osny', 'Les bords de la **Viosne** à Osny : en remontant cette rivière, on entre dans le Vexin, où une maison peut rester close entre deux séjours.', 'Région Île-de-France', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Osny_-_Bords_d%E2%80%99un_canal_parall%C3%A8le_de_la_Viosne_-_All%C3%A9e_Weiller.jpg'),
      },
    ],
  },
  especes: {
    titre: 'L’âge du cafard, pas seulement son nom : quatre stades à reconnaître dans un logement du 95',
    intro: 'Un œuf, un jeune et un adulte ne racontent pas le même moment. En sachant à quel stade se trouve l’insecte, on estime depuis quand la colonie est là et combien de temps il faudra la suivre.',
    items: [
      {
        nom: 'L’adulte germanique : la colonie est en âge de pondre',
        texte: 'Brun clair, **13 à 16 mm**, deux raies sombres derrière la tête. Il se tient à l’intérieur, dans les cuisines, les salles de bains et les appareils ménagers. L’UC IPM avance un ordre de grandeur frappant : en un an, une femelle peut être à l’origine de plus de **30 000 descendants**. Si vous n’en voyez qu’un, c’est donc le bon moment pour agir ([identifier le petit cafard brun clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: '**Blatte germanique** adulte : à ce stade, la reproduction a pu commencer, et le compte à rebours aussi.' },
      },
      {
        nom: 'L’adulte orientale : une autre espèce, une autre durée',
        texte: 'Plus sombre, plus lente, **18 à 29 mm**, incapable de voler. On la rencontre en cave, près des égouts et des canalisations. La femelle dépose un étui de 12 à 18 œufs à proximité de la nourriture. Une maison de Taverny ou d’Osny se contrôle alors par le sous-sol, et le suivi porte sur l’humidité autant que sur les captures ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: '**Blatte orientale**, à plusieurs âges : si vous la croisez dans la cuisine, vérifiez tout de même le niveau du dessous.' },
      },
      {
        nom: 'L’oothèque : un rendez-vous dans trente jours',
        texte: 'Cette petite valise de **6 mm** contient une trentaine d’œufs (de 18 à 50). La femelle germanique la porte sur elle jusqu’à peu de temps avant l’éclosion, qui survient au bout d’un mois environ. Tout le calendrier du traitement découle de là : l’appât doit encore être présent quand ces jeunes sortiront ([les étapes de la vie d’un cafard](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** visible à l’arrière de la femelle : inscrivez la date sur le calendrier, puis comptez un mois.' },
      },
      {
        nom: 'La nymphe : née il y a peu, et tout près',
        texte: 'Trois millimètres environ, foncée, sans ailes. La présence de plusieurs petites blattes indique une éclosion récente dans la pièce. Après un traitement, en revoir quelques-unes au cours du premier mois ne signifie pas forcément un échec. Ce qui compte est la tendance, relevée piège après piège ([bébé cafard : photo et explications](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** côte à côte : leur taille renseigne sur la date de l’éclosion.' },
      },
    ],
  },
  local: {
    titre: 'Le calendrier d’un traitement contre les cafards dans le Val-d’Oise : ce soir, sept jours, un mois, un an',
    paras: [
      '**Ce soir : observer et protéger.** Prenez une photo, notez l’heure et la pièce. Fermez le pain, les céréales et les croquettes dans des boîtes. Sortez les ordures, essuyez l’eau au fond de l’évier. Puis posez deux pièges collants, l’un sous l’évier, l’autre contre le réfrigérateur. Ne vaporisez rien : une bombe tue ce que vous voyez et chasse le reste vers la pièce voisine. En immeuble, elle peut le pousser chez quelqu’un d’autre.',
      '**La première semaine : situer, prévenir, poser.** Relevez les pièges tous les matins, sans les déplacer. En location, écrivez au bailleur dès le deuxième jour, preuves jointes. Le technicien inspecte, repère les refuges et pose le gel. Les premiers jours peuvent décevoir : on voit encore des insectes. Laissez l’appât faire son œuvre et continuez de noter. Un tableau de sept lignes vaut mieux qu’un souvenir.',
      '**Le premier mois : attendre les œufs.** Vers le trentième jour, des capsules formées avant la visite peuvent encore donner des jeunes. C’est la période où l’on se décourage, et celle où il ne faut surtout rien arracher ni laver à grande eau autour du gel. Le contrôle prévu au devis sert à cela : regarder si les nouveaux venus se nourrissent de l’appât, en remettre au besoin, puis boucher les passages lorsque les captures s’arrêtent.',
      '**L’année qui suit : garder deux témoins.** Laissez une plaquette datée dans la cuisine, une autre dans la salle de bains ou au sous-sol. Remplacez-les à chaque saison. Notez aussi les événements : lave-vaisselle changé, voisin parti, travaux dans la gaine. Dans un département où **49 740 ménages** ont emménagé depuis moins de deux ans, votre palier peut changer d’ici au printemps prochain. Votre garantie, elle, court pendant douze mois.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards dans le Val-d’Oise (95) : quatre rendez-vous à noter sur votre agenda',
    etapes: [
      { t: 'Le premier contact', x: 'Une photo sur WhatsApp ou un appel, la commune, l’étage, la surface, la date de la première observation. Nous vous donnons l’espèce probable et le tarif : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour une maison, un immeuble ou un local ([comment se calcule le prix](/tarifs/cafards)).' },
      { t: 'La visite de traitement', x: 'Inspection à la lampe, relevé de vos pièges, ouverture des caissons utiles. Le **gel appât** est posé près des refuges ; la **vapeur sèche** ou une **pulvérisation ciblée** complètent selon le support et l’étendue. Un technicien Certibiocide applique les produits professionnels et vous laisse les consignes.' },
      { t: 'Le retour de contrôle', x: 'Sa date et ses modalités figurent au devis. On compare les captures avec celles du premier jour, on ajuste, on renouvelle l’appât s’il a été consommé. Si un piège proche d’une gaine se remplit encore, la discussion s’ouvre avec le syndic ou le bailleur.' },
      { t: 'La clôture', x: 'Les captures ont cessé : les fentes sont colmatées et l’**attestation** vous est remise, avec la **garantie d’un an** sur les pièces traitées. Elle se transmet telle quelle à un propriétaire, à un syndic ou à un contrôleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards dans le Val-d’Oise (95) : cinq chronologies imaginées pour comprendre',
    cas: [
      { t: 'Chronologie type : un studio à Cergy, de septembre à octobre', x: 'Imaginons une étudiante qui reçoit ses clés le 1er. Le 4, une petite blatte sous la plaque. Le 5, photo et message au gestionnaire. Le traitement se concentre sur la kitchenette. Fin septembre, deux jeunes sur un piège ; mi-octobre, plus rien. Le voisin de colonne, contrôlé entre-temps, n’avait aucune capture.' },
      { t: 'Chronologie type : quinze ans sans bouger le four', x: 'Une famille d’Herblay remplace son four encastré. Derrière, des mues et des points noirs anciens. Impossible de dater l’arrivée, mais les pièges montrent une activité présente dans un seul angle. Le nouvel appareil attend la fin du contrôle avant d’être fixé.' },
      { t: 'Chronologie type : la cage d’escalier de Sarcelles', x: 'Mars, un signalement. Avril, trois. Le bailleur fait relever les pièges sur une colonne entière, la même semaine. Quatre logements sont concernés, pas douze. Le devis couvre ces quatre-là et la gaine, avec une date de contrôle commune.' },
      { t: 'Chronologie type : le restaurant et son jour de fermeture', x: 'Le lundi, la cuisine est froide et vide. C’est ce jour-là que l’on tire les équipements et que l’on pose l’appât. Les relevés suivants tombent aussi un lundi, ce qui rend les comparaisons fiables. Le registre se remplit sans gêner un service.' },
      { t: 'Chronologie type : la maison du Vexin rouverte à Pâques', x: 'Deux pièges posés à la Toussaint, relevés au printemps. L’un, près du ballon d’eau chaude, a capturé trois petites blattes brunes. Le reste de la maison est indemne. Le propriétaire connaît l’endroit et la période : le traitement se prépare sur ces deux informations.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards dans le Val-d’Oise : à qui écrire, quand relancer et qui paie le traitement ?',
    paras: [
      'Le département compte **275 093 ménages propriétaires** (54,5 %) et **219 839 ménages locataires** (43,6 %), dont 114 560 en HLM loué vide (Insee, 2023). Pour les locataires, la règle vient de l’article 6 de la loi du 6 juillet 1989 : le bailleur doit un logement décent et sans infestation de nuisibles. Écrivez-lui dès que l’insecte est identifié. Plus le premier courrier est proche de la première photo, plus il est difficile de contester la date.',
      'Gardez une trace de chaque étape : envoi, réponse, visite proposée, visite faite. Si rien n’avance, relancez en citant la date du premier message. Vous pouvez ensuite interroger l’**ADIL**, dont les conseils juridiques sont gratuits, ou demander l’aide d’un **conciliateur de justice**. Il réunit les parties et cherche un accord, sans désigner de gagnant. Un défaut d’entretien peut vous être opposé : vos photos datées servent alors à en discuter sur des faits.',
      'Propriétaire occupant, vous décidez du calendrier dans vos murs. Pour la gaine, la cave ou le local à poubelles d’une copropriété, c’est le **syndic** qui commande l’intervention. Quand il y a des locataires, la désinsectisation de ces parties communes entre dans les charges récupérables, indique service-public.fr. Le détail par situation se trouve dans notre article [nuisibles : qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien de temps faut-il pour se débarrasser des cafards, du premier appel au dernier contrôle ?', a: 'Comptez en semaines, pas en heures. Avec un gel, la baisse nette demande sept jours ou plus d’après l’UC IPM, et des œufs peuvent encore éclore environ un mois après avoir été formés. Un petit foyer surveillé de près se clôt en général plus tôt qu’une colonne d’immeuble.' },
    { q: 'Dans quelles communes du Val-d’Oise traitez-vous les cafards ?', a: 'Dans les 183 communes, d’Argenteuil à Magny-en-Vexin et de Persan à Bezons. Aucune n’a encore de page cafards à son nom, ce qui ne change rien au service. Indiquez votre commune, le code postal et l’étage : le devis gratuit est établi pour votre adresse.' },
    { q: 'Je viens de voir un cafard, il est 22 heures : que faire avant de dormir ?', a: 'Photographiez-le, mettez la nourriture sous couvercle, videz la poubelle et posez un piège sous l’évier. Écartez le lit d’un enfant du mur si la chambre jouxte la cuisine. Laissez la bombe insecticide au placard. Vous pouvez nous écrire dès ce soir ; la suite se décide avec la photo.' },
    { q: 'Que doit contenir mon courrier au bailleur ?', a: 'Un exemple : « Bonjour, depuis le [date], je constate la présence de blattes dans [pièce], bâtiment [x], étage [y]. Photos jointes. Je vous demande de faire constater et traiter cette infestation, et de m’indiquer la date prévue. » Gardez une copie et la preuve de l’envoi.' },
    { q: 'Des cafards réapparaissent trois semaines après la visite : est-ce un échec ?', a: 'Pas nécessairement. Des jeunes sortis d’une capsule formée avant le traitement peuvent apparaître à ce moment-là. Regardez leur taille et leur nombre : quelques petites blattes, de moins en moins chaque semaine, vont dans le bon sens. Des adultes toujours aussi présents justifient un appel.' },
    { q: 'Combien de jours sans nettoyer après la pose du gel ?', a: 'Aucun, à condition de contourner les points d’appât : vaisselle, plan de travail et sol se lavent comme d’habitude. Ne passez ni eau, ni dégraissant, ni insecticide dessus tant que le technicien ne l’a pas dit. Les consignes laissées après la visite précisent les emplacements à respecter.' },
    { q: 'Faut-il attendre l’hiver pour que le froid tue les cafards ?', a: 'Non, votre logement reste chauffé et la colonie avec lui. L’université Rutgers indique qu’au-dessous de 15 °C les nymphes de blatte germanique ne terminent plus leur développement. Une cuisine habitée est bien plus chaude. Attendre une saison donne surtout du temps à l’insecte.' },
    { q: 'Quel est le prix d’un traitement contre les cafards dans le 95 ?', a: 'Dès **120 € TTC** pour un T1 ou un T2. Pour un T3, une maison d’Osny ou un immeuble de Garges, le devis gratuit tient compte des pièces atteintes et du contrôle prévu. Le soir, le samedi et le dimanche ne coûtent pas plus cher ([page prix cafards](/tarifs/cafards)).' },
    { q: 'J’emménage à Cergy ou à Pontoise : que vérifier avant de déballer ?', a: 'Avant les cartons, ouvrez le caisson de l’évier, l’arrière de la plaque et le placard technique. Cherchez des points noirs, des mues, une capsule. Photographiez l’état des lieux. Posez deux pièges le premier soir : s’ils se remplissent, vous aurez une date et une preuve pour le bailleur.' },
    { q: 'Je rends mon appartement dans un mois et il y a des cafards : ai-je le temps ?', a: 'Oui pour lancer le traitement, pas forcément pour voir disparaître le dernier jeune. Commencez tout de suite et prévenez le bailleur. En un mois, une dernière capsule peut ne pas avoir éclos. Transmettez l’attestation avec les relevés : le contrôle suivant pourra être organisé avec le propriétaire.' },
    { q: 'Dans une résidence de Sarcelles ou de Villiers-le-Bel, comment accélérer les choses ?', a: 'Faites converger les signalements. Demandez aux voisins de la même colonne d’envoyer chacun leur photo, leur étage et leur date, au même service du bailleur, la même semaine. Le gestionnaire peut alors planifier une visite groupée au lieu de rouvrir le dossier à chaque plainte.' },
    { q: 'Le syndic veut attendre l’assemblée générale : que lui proposer ?', a: 'Demandez-lui ce qu’il peut engager sans attendre au titre de l’entretien courant, et par quel écrit. Un relevé de pièges dans les logements voisins de la gaine apporte déjà des faits. L’assemblée votera plus facilement un traitement délimité qu’une dépense imprécise.' },
    { q: 'Je rentre de voyage par l’aéroport : un cafard peut-il être dans ma valise ?', a: 'C’est possible, sans qu’il faille s’en inquiéter à chaque vol. Ouvrez le bagage dans la baignoire ou sur un sol clair, contrôlez les poches et les emballages de nourriture. Lavez ce qui peut l’être. Un piège à proximité, pendant deux semaines, aide à lever le doute.' },
    { q: 'Un hôtel près de Roissy peut-il traiter une chambre sans bloquer l’étage ?', a: 'Oui, si l’inspection limite le problème à cette chambre et à ses voisines. Le Val-d’Oise compte 99 hôtels et 11 386 chambres. Prévenez l’équipe de ménage, conservez l’insecte et retirez la chambre de la vente le temps indiqué par le technicien.' },
    { q: 'À quel moment intervenir dans un restaurant ou une boulangerie ?', a: 'Quand les surfaces sont froides et les denrées rangées : après le service, avant la fournée ou le jour de fermeture. Donnez-nous vos horaires réels. Le règlement (CE) 852/2004 demande des procédures contre les nuisibles ; les relevés datés en font partie ([le plan de lutte expliqué](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Je fais refaire ma cuisine : traiter avant ou après les travaux ?', a: 'Avant, si des blattes sont présentes. Démonter des meubles occupés envoie les insectes dans les pièces voisines. Le bon ordre : pièges, traitement, contrôle, puis dépose. Profitez du chantier pour reprendre l’étanchéité autour des tuyaux, tant que le mur est accessible.' },
    { q: 'Vit-on normalement chez soi pendant le traitement, avec un bébé ou un animal ?', a: 'Le gel se place hors de portée, dans des interstices, et l’on reste en général sur place. Une pièce pulvérisée est évacuée puis aérée pendant la durée annoncée. Signalez dès l’appel un nourrisson, une grossesse, un asthme, un chat ou un oiseau : la méthode est choisie en conséquence.' },
    { q: 'Traitez-vous les bateaux-logements amarrés sur l’Oise ou la Seine ?', a: 'Oui, lorsqu’ils sont habités. L’espace y est compté et la cuisine proche des couchages. Donnez-nous l’emplacement exact, l’accès depuis la berge et la date à laquelle le bateau doit bouger, pour que le contrôle prévu au devis tombe avant le départ.' },
    { q: 'J’ai déjà essayé le bicarbonate et l’acide borique : faut-il attendre avant votre visite ?', a: 'Non, appelez sans attendre. Dites-nous ce que vous avez mis, où et quand, et n’en rajoutez pas. Le technicien nettoiera ou évitera ces zones pour que l’appât reste attirant. L’efficacité réelle de ces recettes est discutée dans [notre article sur les remèdes maison](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Un cafard dans la chambre veut-il dire que tout le logement est touché ?', a: 'Non, pas forcément. Il a pu suivre un tuyau, un sac ou une assiette oubliée. Notez l’heure, regardez derrière la tête de lit et le long des plinthes, puis contrôlez la cuisine et la salle d’eau. Les réponses pièce par pièce se trouvent dans [cafard dans la chambre](/blog/cafard-dans-la-chambre).' },
    { q: 'Combien de temps conserver les pièges une fois les cafards partis ?', a: 'Un an est une durée raisonnable, puisqu’elle couvre toute la garantie. Deux suffisent, changés à chaque saison. Écrivez la date de pose au dos. Une plaquette vide n’est pas inutile : elle prouve que la pièce est restée calme entre deux jours précis.' },
    { q: 'Et si j’habite juste de l’autre côté de la limite du Val-d’Oise ?', a: 'Suivez la page voisine : [Yvelines](/cafards/yvelines) au sud-ouest, [Hauts-de-Seine](/cafards/hauts-de-seine) et [Seine-Saint-Denis](/cafards/seine-saint-denis) au sud, [Seine-et-Marne](/cafards/seine-et-marne) à l’est. Même numéro, même prix de départ, même garantie.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_CERGY, INSEE_SARCELLES, COMMUNES, GEO_DEP, WIKI_95, WIKI_GERMANIQUE, WIKI_ORIENTALE, UC_IPM, RUTGERS_1322, LOI_89_CAF, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Cafards dans le Val-d’Oise (95) : sept dates pour ne rien oublier',
      points: [
        '**Jour 1** : une photo, deux pièges, la nourriture sous couvercle.',
        '**Jour 2** : le message au bailleur ou au syndic, si vous n’êtes pas seul à décider.',
        '**Avant la visite** : un prix connu, dès 120 € TTC pour un T1 ou un T2, devis gratuit sinon.',
        '**Jour du traitement** : gel appât, vapeur ou insecticide ciblé, puis consignes à suivre.',
        '**Une semaine après** : première comparaison des captures.',
        '**Un mois après** : attention aux derniers œufs, contrôle selon le devis.',
        '**Pendant un an** : garantie, attestation conservée, deux pièges témoins.',
      ],
    },
    barometre: 'Aucun organisme, à notre connaissance, ne recense les cafards dans le Val-d’Oise. Les durées d’occupation, les parts de maisons et les nombres de chambres viennent de l’Insee : ils décrivent la vie dans les logements. Si une ville affiche seize ans d’ancienneté moyenne, cela n’en fait pas une ville plus touchée, seulement une ville où l’on cherche derrière d’autres meubles.',
    interventionNote: 'Les images ci-dessous ont été réalisées sur des chantiers franciliens, sans rattachement à une commune du 95. Elles donnent une idée de l’état d’une cuisine au premier jour. Pour la suite des opérations, lisez [notre service contre les cafards et les blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Gel, vapeur, insecticide, colmatage : à quelle date chaque méthode anti-cafards entre en scène',
      intro: 'Une méthode efficace au mauvais moment perd une bonne part de son intérêt. Nous les présentons donc dans l’ordre où elles arrivent, du premier jour à la fin du suivi.',
      items: [
        { t: 'Dès le départ : les pièges de comparaison', x: 'Ils fixent l’état zéro. Sans eux, on se fie à l’impression du matin. Avec eux, on sait si dix insectes sont devenus trois, puis aucun.' },
        { t: 'À la visite : le gel appât', x: 'L’UC IPM le juge plus performant que les pulvérisations. Il agit dans la durée : il faut que l’insecte vienne s’en nourrir. Chaque point est donc laissé en place.' },
        { t: 'Avant le gel : la vapeur sèche, si le support l’accepte', x: 'Joints de carrelage, bas de paroi, pieds métalliques. La chaleur agit au passage de la buse et rien ne persiste ensuite. On sèche, puis on dépose l’appât sur une surface propre.' },
        { t: 'Au cas par cas : l’insecticide professionnel', x: 'Pour une cave, un local technique ou un foyer installé dans plusieurs pièces. L’application vise les fissures et les bas de murs. La durée d’absence et d’aération est annoncée avant de commencer.' },
        { t: 'En dernier : le colmatage', x: 'Il conclut le traitement, il ne le remplace pas. Collerette de tuyau, plinthe fendue, trou derrière un meuble haut : on ferme une fois les pièges redevenus vides.' },
      ],
    },
    pourquoi: {
      titre: 'Une équipe qui tient l’agenda : six points concrets pour vos cafards dans le 95',
      items: [
        { t: 'Un avis avant le déplacement', x: 'Votre photo est regardée d’abord. Une punaise des bois ou un grillon égaré n’appelle pas de désinsectisation.' },
        { t: 'Un créneau compatible avec votre vie', x: 'Matin, soirée, samedi, dimanche : le tarif ne varie pas, vous choisissez parmi les places disponibles.' },
        { t: 'Une explication des délais', x: 'Vous savez ce qui est attendu à une semaine et à un mois, et ce qui doit vous faire rappeler.' },
        { t: 'Un technicien certifié', x: 'La loi réserve certains biocides aux titulaires du **Certibiocide**. C’est le cas des personnes qui les appliquent chez vous.' },
        { t: 'Un contrôle écrit noir sur blanc', x: 'Le devis indique s’il y a un retour, à quelle étape et pour quelles pièces. Vous n’avez pas à le deviner.' },
        { t: 'Un papier qui date les faits', x: 'L’attestation indique quand et où le traitement a eu lieu. Bailleur, acheteur ou locataire suivant peuvent s’y reporter.' },
      ],
    },
    attente: {
      titre: 'Entre l’appel et la visite : occuper utilement ces quelques jours contre les cafards',
      faire: [
        'Tenir un **journal** : date, heure, pièce, nombre, taille.',
        'Relever les **pièges** chaque matin et photographier le résultat.',
        'Donner un **repas à heure fixe** aux animaux, puis retirer la gamelle.',
        'Libérer le **bas des placards** de cuisine la veille du rendez-vous.',
        'Prévenir la **personne qui ouvrira**, avec le code et la place de stationnement.',
      ],
      eviter: [
        'Changer les **pièges de place** tous les soirs, au risque de ne plus rien comparer.',
        'Vendre ou donner un **appareil électroménager** avant qu’il ait été contrôlé.',
        'Combiner **bombe, gel et poudre** dans l’espoir d’aller plus vite.',
        'Lancer un **grand ménage** le matin même, traces comprises.',
        'Reporter le **message au bailleur** au prochain cafard aperçu.',
      ],
      note: 'La salle de bains est la seule pièce concernée ? Lisez d’abord [cafards, siphons et canalisations](/blog/cafards-salle-de-bain-canalisations) : vous saurez quoi vérifier avant notre venue.',
    },
    tarifsIntro: 'Dans le Val-d’Oise, 21,0 % des résidences principales ont une ou deux pièces : le tarif de départ les concerne directement. Les autres vont du trois-pièces au grand pavillon. Leur prix dépend de l’étendue du foyer et du suivi à prévoir, deux éléments que quelques photos et un relevé de pièges permettent déjà d’approcher. Le devis est gratuit et vous laisse le temps de réfléchir.',
    garantie: {
      titre: 'Douze mois de garantie contre les cafards dans le 95 : quoi noter, et quand nous rappeler',
      paras: [
        'La garantie d’un an s’applique aux pièces mentionnées sur l’attestation. Un cafard y réapparaît ? Envoyez la photo avec la date. Nous la rapprochons du calendrier : quelques jours après la visite, un mois plus tard ou au bout d’une saison, l’explication n’est pas la même, et la réponse non plus.',
        'Pensez à l’inscrire là où vous notez l’entretien de la chaudière ou le contrôle technique. Si vous déménagez pendant cette période, laissez une copie au propriétaire ou à l’acheteur. L’occupant suivant saura quelles pièces ont été suivies, et depuis quel mois.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces, bailleurs, bureaux du Val-d’Oise : inscrire la lutte contre les cafards au planning',
      intro: 'Une entreprise a besoin de dates tenues. Le suivi se règle sur vos jours creux, vos livraisons et vos échéances d’hygiène, puis se range dans un dossier lisible par votre successeur. Voir [notre offre pour les professionnels](/professionnels).',
      items: [
        { t: 'Hôtels', x: 'Cergy (10 établissements), Argenteuil (5), Gonesse et Goussainville (4 chacune) réunissent 23 des 99 hôtels du département. Le ménage est le meilleur moment d’observation : montrez aux équipes la photo d’une nymphe et le registre où la signaler.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Un jour fixe pour les relevés, un autre pour le nettoyage sous les machines. L’alternance évite d’effacer les traces juste avant de les chercher. Les attestations complètent votre dossier d’hygiène.' },
        { t: 'Bailleurs et copropriétés', x: 'Affichage, relevé, traitement, contrôle : quatre dates annoncées aux habitants dès le début. Un logement fermé le jour prévu reçoit une nouvelle proposition par le gestionnaire, sans bloquer les autres.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Les cuisines collectives se traitent en dehors des repas, les bureaux en fin de journée. La direction informe les occupants et conserve l’attestation avec les autres documents du site.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les cafards au fil de l’année : cinq rendez-vous à fixer dans un logement val-d’oisien',
      items: [
        { t: 'Chaque soir : une minute', x: 'Miettes, évier, poubelle, gamelle. C’est peu, mais c’est l’heure à laquelle une blatte sort chercher à manger et à boire.' },
        { t: 'Chaque mois : l’appareil que l’on tire', x: 'Le réfrigérateur en janvier, le micro-ondes en février, le lave-linge en mars. En changeant à chaque fois, le tour est fait sans y passer un dimanche entier.' },
        { t: 'À chaque saison : les pièges', x: 'On jette l’ancien, on date le nouveau. En été comme en hiver, l’emplacement reste le même pour que la comparaison tienne.' },
        { t: 'À chaque achat d’occasion : la quarantaine', x: 'Micro-ondes, cafetière ou console passent une nuit dans un sac transparent bien fermé, avec un petit piège à l’intérieur. Au matin, on regarde.' },
        { t: 'À chaque changement de voisin : un mot', x: 'Un bonjour, le nom du gestionnaire, un numéro. Celui qui arrive saura à qui écrire si quelque chose apparaît.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards dans le Val-d’Oise (95) : ce qui ne peut pas attendre demain',
      paras: [
        'Tout ne relève pas de l’**urgence**. Une blatte isolée laisse le temps de poser un piège et de demander un devis. En revanche, appelez sans attendre pour une cuisine professionnelle qui doit ouvrir, une chambre où dort un nourrisson, un proche asthmatique, ou des insectes qui sortent en plein jour dans plusieurs pièces. Les blattes portent des allergènes : pour toute gêne respiratoire, c’est un médecin qu’il faut joindre.',
        'Le numéro est le **07 68 07 72 19**, sept jours sur sept. Dites depuis quand vous voyez l’insecte et à quelle heure la pièce doit être de nouveau utilisable. L’**exterminateur** vous indique un créneau possible, le prix et les gestes à faire entre-temps. Une **urgence** bien décrite évite un passage inutile, et le traitement commence sur de bonnes bases.',
      ],
    },
    mairieNote: 'La mairie, qu’il s’agisse d’Argenteuil ou d’un village du Vexin, a compétence sur ses bâtiments et sur la voie publique. Elle ne traite pas, en règle générale, l’intérieur d’un logement privé. Adressez-vous au **bailleur**, au **syndic** ou, si vous êtes propriétaire d’une maison, directement à un professionnel. Pour un immeuble dont l’état se dégrade malgré vos relances, demandez en mairie à qui remettre un signalement écrit.',
  },
}

export default fiche
