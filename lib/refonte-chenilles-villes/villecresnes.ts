// Chenilles processionnaires à Villecresnes : refonte des pages chenilles par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr, dossier maquettes/outils/derat-blocs/dossiers/villecresnes.txt (Wikipédia : relief,
// Réveillon, quartiers, coulée verte, Bois d’Auteuil, écoles, fêtes, roses, patrimoine ; Insee, dossier complet 2023),
// espaces verts OpenStreetMap et photos donnés par maquettes/outils/refonte-familles/infos.py.
// IGN BD Forêt V2 : aucune forêt de pins recensée sur la commune (pinsHa = 0) : nids sur pins isolés, jardins, résidences.
// Limitrophes d’après Wikipédia (dossier) : Limeil-Brévannes et Boissy-Saint-Léger au nord, Marolles-en-Brie et Santeny à l’est,
// Mandres-les-Roses au sud, Brunoy et Yerres à l’ouest (ces deux dernières sans page chenilles : citées sans lien).
// Faits sur les chenilles et l’entreprise : maquettes/outils/refonte-familles/faits-chenilles.md uniquement.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, FRESNES_ARRETE, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('94075', 'Villecresnes')
const WIKI_VC = wiki('Villecresnes', 'relief, Réveillon, quartiers, coulée verte, Bois d’Auteuil, écoles, roses')
const INSEE_VC: Source = { label: 'Insee, dossier complet de la commune de Villecresnes (94075) : logements et statut d’occupation, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075' }

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Pas un hectare de forêt de pins selon l’IGN, mais des nids blancs chaque hiver : à Villecresnes, la processionnaire du pin s’installe dans les pins isolés des jardins, au bord de la coulée verte ou dans les résidences, tandis que celle du chêne guette les grands arbres des bois et des parcs. Notre travail : dire de quelle espèce il s’agit, décrocher puis détruire les nids, ceinturer les troncs d’écopièges et tendre des pièges à phéromones l’été, sans aucun insecticide.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Villecresnes (94440) : une ville de jardins entre vallée et coulée verte',
    paras: [
      'Villecresnes compte **11 647 habitants** sur **5,62 km²**, soit **2 072 habitants au km²** (Insee), sur le **plateau briard**, le long de la RN 19. Le terrain monte de **50 m**, là où le **Réveillon** quitte la commune vers Yerres, à **111 m** au cœur du **bois Prie-Dieu**. Wikipédia rappelle que les premières maisons du village furent bâties dans les bois ou à leur lisière, et en 2008 l’espace rural couvrait encore 48,11 % du territoire. Une ville de lisières, donc : le terrain favori des processionnaires.',
      'La BD Forêt de l’IGN ne recense pas de forêt de pins à Villecresnes. Cela ne protège pas la commune : les nids s’y trouvent sur des **pins isolés**, dans les jardins, les résidences et le long des espaces verts. En terrain ouvert, la processionnaire du pin peut s’installer jusqu’à 5 ou 6 km de son arbre natal, et les voisines Santeny et Boissy-Saint-Léger sont les deux communes du Val-de-Marne les plus riches en forêts de pins. La **processionnaire du chêne**, elle, cherche les chênes des bois, des parcs et des grandes propriétés.',
      'Notre **société de lutte contre les chenilles processionnaires** travaille depuis **Saint-Maurice**, à environ douze kilomètres et demi. Avant tout devis, nous regardons l’arbre : ses aiguilles ou ses feuilles décident de la saison, de la méthode et du coût du **traitement**, avec un premier palier à **89 € TTC** pour un nid bas ([présentation du service](/services/chenilles-processionnaires)). Dans les haies et les arbres des jardins villecresnois, nous détruisons aussi [guêpiers](/destruction-nid-guepes/villecresnes) et [nids de frelons](/destruction-nid-frelon/villecresnes).',
    ],
  },
  chiffres: [
    { valeur: '0 ha', texte: 'de forêt de pins recensé à Villecresnes par la BD Forêt de l’IGN. Les nids du pin se trouvent donc sur des arbres isolés, que cet inventaire ne compte pas.', source: IGN_BDFORET },
    { valeur: '65,0 %', texte: 'des 4 721 logements de Villecresnes sont des maisons (Insee, 2023). Dans chacun de ces jardins, un pin ou un chêne peut porter des nids, à la charge de son propriétaire.', source: INSEE_VC },
    { valeur: '2 km', texte: 'de coulée verte sur le tunnel de la ligne à grande vitesse, entre le bois de la Grange et le mont Ézard (Wikipédia) : une longue promenade arborée, bordée de fonds de jardins.', source: WIKI_VC },
    { valeur: '10 à 18 jours', texte: 'la durée possible des symptômes cutanés après un contact avec les poils, selon l’ARS Auvergne-Rhône-Alpes. L’éruption apparaît en une à douze heures.', source: ARS_ARA },
  ],
  quartiers: {
    titre: 'Où chercher les chenilles processionnaires à Villecresnes : de la coulée verte à la vallée du Réveillon',
    intro: 'Depuis les années 2000, Villecresnes se découpe en quartiers (Justice, Cerçay, Gros Bois, Réveillon et Gare, Centre), auxquels s’ajoute le lieu-dit du Bois d’Auteuil. Pour une processionnaire, la carte utile est celle des arbres : un pin bien exposé, un chêne en bordure de chemin. Voici les cinq secteurs où nous portons le regard.',
    zones: [
      {
        nom: 'La coulée verte, sur le tunnel de la ligne à grande vitesse',
        texte: 'Dans les années 1980, la commune a obtenu que la ligne à grande vitesse passe en tunnel sur le tracé de l’ancienne ligne de Vincennes. Au-dessus, une **coulée verte** de **2 km** relie le **bois de la Grange** au **mont Ézard** : deux allées encadrent une large pelouse, intégrées à la voie verte qui file vers l’ancienne gare de Mandres. Les jardins qui la bordent forment une longue lisière. Un pin planté au fond d’un terrain, face à cette trouée lumineuse, se voit de loin, y compris pour un papillon.',
        photo: photoVille('villecresnes', 'tegeval.jpg', 'La coulée verte du Tégéval à Villecresnes, allée bordée d’arbres et de prairie', 'La **coulée verte** de Villecresnes : promeneurs et cyclistes y passent sous les arbres, et les jardins riverains en forment la lisière.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:T%C3%A9g%C3%A9val_%C3%A0_Villecresnes_(coul%C3%A9e_verte).jpg'),
      },
      {
        nom: 'Cerçay et la vallée du Réveillon',
        texte: 'Le **Réveillon**, affluent de l’Yerres, creuse une vallée verdoyante ; un **étang** y a été aménagé en 1989 pour réguler ses crues. Sur ses bords, le lieu-dit de **Cerçay** garde de son château disparu le **pigeonnier** et les écuries. Les promenades le long de l’eau passent sous des arbres variés : seuls les pins et les chênes intéressent les processionnaires, et c’est sur eux que l’on porte l’attention au printemps.',
        photo: photoVille('villecresnes', 'pigeonnier-cercay.jpg', 'La tour carrée du pigeonnier de Cerçay à Villecresnes, toit de tuiles et lanternon, derrière un vieux mur de pierre', 'Le **pigeonnier de Cerçay**, au bord de la vallée du Réveillon : autour des vieux murs, on cherche les pins et les chênes, pas les autres arbres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Cer%C3%A7ay_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le Centre et ses écoles : de la mairie à l’école des Merles',
        texte: 'Le quartier Centre réunit la **mairie** du XVIIIe siècle, le **château de Villecresnes**, ancien Hôtel des Jardins, le **Fief** (1880), **Château-Gaillard**, qui abrite la bibliothèque, et les **halles du marché**, ouvertes le jeudi et le dimanche matin. L’**école des Merles**, première école publique de la commune, date de 1907. Cours d’école, parcs et jardins publics relèvent de la commune ; un nid repéré au-dessus d’un préau se signale sans tarder à la mairie.',
        photo: photoVille('villecresnes', 'ecole-merles.jpg', 'L’école des Merles à Villecresnes, bâtiment en meulière à toit de tuiles', 'L’**école des Merles** : près d’une cour d’école, un arbre porteur de nids est l’affaire de la commune, qui fait intervenir ses agents.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Merles_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le Bois d’Auteuil et son écoquartier',
        texte: 'Le lieu-dit du **Bois d’Auteuil** tient son nom du bois voisin. Sur un terrain de **24 hectares**, la commune y a conservé stade, terrains de football, piscine et tennis, et y développe un écoquartier ; une ludothèque municipale s’y est installée. Dans un quartier neuf, les arbres sont jeunes : c’est le moment de choisir des essences que les processionnaires laissent de côté, plutôt que de planter un pin noir au bord d’une terrasse.',
        photo: photoVille('villecresnes', 'derat-rue-du-bois-d-auteuil.jpg', 'Rue du Bois-d’Auteuil, maisons récentes, clôtures et talus enherbé, à Villecresnes', 'La **rue du Bois-d’Auteuil** : dans les jardins récents, le choix des arbres plantés aujourd’hui évite les nids de demain.', 'Chabe01 (plaque et tags floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bois_Auteuil_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le nord-ouest : rue de la Station, haies et grands arbres',
        texte: 'Au nord, Villecresnes touche Limeil-Brévannes et Boissy-Saint-Léger. Des rues comme la **rue de la Station**, dont le nom évoque l’ancienne gare fermée en 1953, alignent pavillons, haies épaisses et grands arbres couverts de lierre. Une haie de thuyas n’est pas un pin : la processionnaire préfère nettement les pins et ne se rabat sur d’autres conifères qu’en dernier recours. Ce sont donc les grands sujets qui dépassent des haies qu’il faut regarder.',
        photo: photoVille('villecresnes', 'derat-rue-de-la-station.jpg', 'Rue de la Station bordée de haies, de lierre et de grands arbres à Villecresnes', 'La **rue de la Station** : au-dessus des haies, les grands arbres de jardin se contrôlent en décembre pour le pin et au printemps pour le chêne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Station_-_Villecresnes_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Villecresnes : pin ou chêne, les reconnaître en 4 photos',
    intro: 'À Villecresnes, sans forêt de pins, la processionnaire du pin vit sur des arbres de jardin ; celle du chêne, sur les grands chênes des bois et des propriétés. Avant d’appeler, observez l’arbre et comparez avec ces images, ou avec [notre guide d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Des chenilles du pin à la queue leu leu',
        texte: 'Brun sombre, ponctuées de taches rougeâtres, elles atteignent **40 mm** au cinquième stade (Wikipédia). Entre février et avril, on les voit descendre au sol en file indienne, à la recherche d’une terre où s’enfouir. Leur papillon, nocturne, mesure 35 à 40 mm d’envergure et vole de fin juin à mi-août.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** : dans un jardin de Villecresnes, elle descend d’un pin isolé vers une plate-bande à la fin de l’hiver.' },
      },
      {
        nom: 'La bourse soyeuse du pin',
        texte: 'Ce nid de soie blanche se construit à l’extrémité d’une branche bien éclairée, dès les premiers froids. L’ARS Île-de-France cite les pins noirs, sylvestres et maritimes, parfois les cèdres. Dès le troisième stade, soit six semaines environ après l’éclosion, les chenilles portent des poils urticants, et le nid reste dangereux à manipuler même une fois vide.',
        photo: { ...PH_NID_PIN, legende: 'Une **bourse de processionnaire du pin** : à Villecresnes, on la repère en hiver sur un pin de jardin ou de résidence.' },
      },
      {
        nom: 'Le nid tapissé contre un chêne',
        texte: 'Jusqu’à **50 mm**, jaunâtre, une ligne foncée sur le dos : la chenille du chêne vit en groupe de plusieurs centaines dans un nid plaqué sur l’écorce, au tronc ou sur une branche charpentière. Elle se nourrit exclusivement de chêne, et une même zone peut connaître quatre ou cinq années de pullulation d’affilée ([portrait de la processionnaire du chêne](/blog/chenille-processionnaire-du-chene)).',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid de processionnaire du chêne** contre l’écorce : à Villecresnes, on le cherche d’avril à juillet sur les chênes des bois et des parcs.' },
      },
      {
        nom: 'Le défilé du chêne sur l’écorce',
        texte: 'De mai à mi-juillet, ces chenilles défilent en rangs serrés le long du tronc, mais restent dans l’arbre : elles se changent en chrysalides à l’intérieur du nid au mois de juin, et le papillon sort en juillet. Les poils, eux, quittent l’arbre avec le vent et retombent sur les chemins voisins.',
        photo: { ...PH_CHENE_TRONC, legende: 'Un **défilé de chenilles du chêne** sur un tronc : en bordure du bois Prie-Dieu ou d’un parc, le vent emporte leurs poils.' },
      },
    ],
  },
  local: {
    titre: 'Chenilles processionnaires à Villecresnes : roses, fêtes de juin et promenades',
    paras: [
      'Villecresnes a vécu de la vigne, puis du bois de chauffage et des **roses** : avec ses voisines, elle forme encore le troisième bassin de production de roses de France (Wikipédia). Les rosiers ne nourrissent aucune processionnaire, pas plus que les arbres fruitiers. En revanche, un potager ou un massif proche d’un pin infesté reçoit des poils : l’ARS Île-de-France recommande alors de bien rincer la récolte et d’étendre le linge ailleurs.',
      'Les rendez-vous festifs de la commune recoupent la saison des chenilles. La **fête de Villecresnes** se tient le dernier week-end de juin, en pleine période à risque sous les chênes ; avant d’installer un stand ou une table à l’ombre, un coup d’œil aux troncs s’impose. Le **salon d’automne**, fin novembre, coïncide avec la formation des nids d’hiver du pin. Entre les deux, de fin juin à mi-août, les papillons du pin cherchent un arbre et y déposent leurs œufs, de 150 à 220 à la fois.',
      'La commune compte trois maternelles publiques (Château, Fleurs, Réveillon), deux écoles élémentaires dont celle des Merles, et le collège de la Guinette. Le ministère de la Santé prend la cour d’école comme exemple d’endroit où un impact sanitaire manifeste permet d’exiger l’enlèvement des nids ; sur le domaine public, ce sont les agents communaux qui interviennent. À la maison, rappelez la règle : une chenille, vivante ou morte, ne se touche pas, et on garde les mains loin des yeux après un jeu sous les arbres.',
      'Les promenades du Réveillon, de la coulée verte et des bois attirent les propriétaires de chiens. Un chien qui lèche une chenille peut subir une atteinte de la langue allant jusqu’à la nécrose, et frotter aggrave les lésions. Gants, aucun frottement, vétérinaire immédiat ; à défaut, appelez un centre antipoison vétérinaire (**04 78 87 10 40** ou **02 40 68 77 40**), ouvert chaque jour, de 8 h 30 jusqu’à minuit. Pour une personne en gêne respiratoire, c’est le 15 ou le 112.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Villecresnes (94440) : quatre étapes, de la photo au suivi',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Envoyez-nous sur WhatsApp une photo de l’arbre prise depuis le sol. Nous déterminons l’espèce, le nombre de nids, leur hauteur et la facilité d’accès. Vous connaissez le montant avant notre venue : un nid facile d’accès part de **89 € TTC**, un nid haut placé que l’on va chercher à la perche télescopique coûte **149 € TTC**, et une nacelle, une copropriété ou un espace vert passent **sur devis**.' },
      { t: 'L’élimination des nids', x: 'En tenue complète (combinaison, gants, masque, lunettes), le technicien détache chaque nid et le détruit de manière sécurisée, de sorte que les poils ne s’envolent pas. L’hiver convient le mieux au pin ; le chêne se traite d’avril au début de l’été.' },
      { t: 'La pose d’écopièges et de pièges', x: 'Si des nids restent inaccessibles, un **écopiège** encercle le tronc : il capte les chenilles au moment de leur descente pour les conduire dans un sac de terre. À partir de l’été, des **pièges à phéromones** attirent les papillons mâles.' },
      { t: 'Le bilan et la garantie', x: 'Nous vous remettons un calendrier de surveillance et des conseils pour la suite : **nichoirs à mésanges**, essences à préférer près des lieux de vie. Le **traitement** est garanti **un an**, avec une attestation pour le syndic ou le bailleur qui en a besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Villecresnes (94440) : cinq situations locales',
    cas: [
      { t: 'Un pin isolé au fond d’un jardin bordant la coulée verte', x: 'En hiver, des poches blanches au sommet, côté pelouse. Les chenilles sont encore au nid : nous les retirons à la perche télescopique et les détruisons, puis équipons le tronc d’un écopiège si un nid reste hors d’atteinte. Un nid en hauteur revient à **149 € TTC** ; au-delà, devis gratuit sur photo.' },
      { t: 'Des chenilles dans la plate-bande de rosiers en mars', x: 'Elles viennent d’un pin voisin et cherchent à s’enfouir. Ne les retournez pas à la bêche, ne les arrosez pas, protégez vos mains et vos yeux. Notre **traitement** remonte jusqu’à l’arbre d’origine, qu’il soit chez vous ou chez un voisin prévenu.' },
      { t: 'Un chêne couvert de soie dans une copropriété', x: 'Au-dessus d’une aire de jeux ou d’un parking, des plaques soyeuses sur le tronc en mai. Le copropriétaire alerte le **syndic**, qui commande le retrait des nids sur devis et reçoit notre attestation pour l’assemblée.' },
      { t: 'Un chien qui a reniflé une procession sur la coulée verte', x: 'Langue qui gonfle, bave abondante : c’est une **urgence** vétérinaire, à traiter avant toute autre chose. Si la procession venait d’un arbre public, prévenez la mairie ; si elle sortait de votre jardin, nous traitons l’arbre ensuite.' },
      { t: 'Un vieux pin de propriété ancienne, très haut', x: 'Dans un grand jardin du Centre ou de Cerçay, des nids au-delà de la portée de la perche. L’intervention se fait alors à la nacelle, **sur devis** selon la hauteur et le nombre de nids. L’**échenillage** est suivi d’un collier sur le tronc.' },
    ],
  },
  quiPaie: {
    titre: 'Chenilles processionnaires à Villecresnes : qui doit les faire traiter, et à quel titre ?',
    paras: [
      'Avec le **décret n° 2022-686** d’avril 2022, les deux processionnaires ont rejoint la liste des espèces dont la prolifération menace la santé. Le code de la santé publique charge le **préfet** de définir par arrêté, dans chaque département concerné, ce qu’il faut faire pour prévenir et combattre (article R. 1338-4), et confie au **maire** le soin d’en assurer le respect dans la commune (article R. 1338-8). Ces chenilles étant indigènes, l’ARS précise qu’on cherche à réduire le risque sanitaire, non à éliminer l’espèce.',
      'À Villecresnes, la mairie et ses agents formés ont la charge des arbres des voies communales, des écoles publiques et des parcs municipaux. L’ARS oriente les particuliers vers une entreprise spécialisée pour leurs propres arbres. Or **73,7 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023) : dans une maison, c’est donc lui qui commande et paie le **traitement** de ses arbres.',
      'Les copropriétés confient la décision au **syndic** ; les logements sociaux, **10,3 %** des résidences principales, à leur bailleur. Dans le département, un arrêté municipal de Fresnes du 30 juin 2026 oblige propriétaires et gestionnaires à surveiller leurs arbres et, si l’infestation présente un risque, à faire appel à une entreprise spécialisée. Aucun texte de ce type n’est mentionné ici pour Villecresnes : renseignez-vous auprès de la mairie.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir à Villecresnes pour se débarrasser d’un nid de processionnaires ?', a: 'Un nid accessible se retire **dès 89 € TTC** ; un nid perché, décroché à la perche télescopique, coûte **149 € TTC**. Très grand arbre, série de nids, résidence entière : un **devis gratuit** est établi d’après photo ([détail des tarifs](/tarifs/chenilles-processionnaires)).' },
    { q: 'L’IGN ne recense aucune forêt de pins à Villecresnes : y a-t-il vraiment des processionnaires ?', a: 'Oui, c’est possible. L’inventaire de l’IGN ne compte que les boisements, pas les pins isolés des jardins, des résidences ou des alignements, qui suffisent à la processionnaire du pin. Ses papillons se dispersent sur plusieurs kilomètres, et Santeny comme Boissy-Saint-Léger, juste à côté, ont des forêts de pins.' },
    { q: 'Je fais du vélo sur la coulée verte au printemps : y a-t-il un risque ?', a: 'Comme sur toute promenade arborée. De janvier à mai, regardez si des files de chenilles traversent l’allée ; d’avril à juillet, évitez de faire une pause sous un chêne porteur de plaques de soie, dont les poils voyagent avec le vent. Au retour, une douche et des vêtements lavés suffisent en cas de doute.' },
    { q: 'Mon jardin donne sur la coulée verte : qui s’occupe des arbres de la promenade ?', a: 'Les arbres de la coulée verte ne vous appartiennent pas : un nid repéré de ce côté se signale à la mairie, photo à l’appui. Les arbres plantés dans votre jardin, en revanche, restent à votre charge, même s’ils font face à la promenade.' },
    { q: 'Ma haie de thuyas peut-elle abriter des processionnaires du pin ?', a: 'C’est peu probable. Le Département de la santé des forêts classe les préférences de ponte : pins noirs d’abord, puis maritimes, sylvestres et d’Alep, les cèdres et les autres conifères ne venant qu’en dernier recours. Regardez plutôt les pins qui dépassent de la haie ou du jardin voisin.' },
    { q: 'Nous plantons les arbres d’un jardin neuf au Bois d’Auteuil : que choisir ?', a: 'À côté d’une terrasse, d’une aire de jeux ou d’une fenêtre de chambre, évitez les pins noirs et les chênes, hôtes des deux processionnaires. À Paris, la Ville réserve désormais les plantations de pins aux lieux où le public passe peu. Le choix des essences fait d’ailleurs partie des conseils remis après chaque traitement.' },
    { q: 'Je promène mon chien autour de l’étang du Réveillon et à Cerçay : quelles précautions ?', a: 'De janvier à juillet, laisse courte et pas de reniflage au pied des pins ou des chênes. Si le chien a léché une chenille, ne lui frottez pas la langue : manipulez-le avec des gants et partez immédiatement chez le vétérinaire.' },
    { q: 'Qui intervient si un nid apparaît près d’une école maternelle de Villecresnes ?', a: 'Pour une école publique (Château, Fleurs, Réveillon), la commune. Avertissez la direction et la mairie, cliché à l’appui. Pour le ministère de la Santé, une cour d’école infestée fait partie des cas où l’on peut imposer la destruction des nids.' },
    { q: 'Nous tenons un stand à la fête de fin juin : que vérifier sous les arbres ?', a: 'Fin juin, la période à risque des chênes bat son plein. Avant d’installer tables et tonnelles, regardez les troncs et les grosses branches : des plaques de soie grisâtre signalent un nid. Si c’est le cas, choisissez un autre emplacement et prévenez les organisateurs ou la mairie.' },
    { q: 'Je cultive des rosiers : les processionnaires s’y attaquent-elles ?', a: 'Aucun risque de ce côté. L’une vit sur les pins, parfois les cèdres, et celle du chêne uniquement sur les chênes. Vos rosiers ne craignent rien d’elles ; en revanche, des chenilles du pin peuvent traverser un massif pour s’y enterrer. Dans ce cas, gants et vêtements longs pour jardiner.' },
    { q: 'Qui s’occupe des nids dans le bois Prie-Dieu ou le bois de la Grange ?', a: 'Pas vous, si ces arbres ne sont pas sur votre terrain. Signalez le nid à la mairie de Villecresnes, qui fera le lien avec le gestionnaire concerné, et déclarez-le sur chenille-risque.info, le site national que met en avant l’ARS.' },
    { q: 'Je loue un logement social à Villecresnes et un arbre de la résidence porte des nids : que faire ?', a: 'Écrivez au bailleur en datant votre courrier et en y joignant une photo. Les espaces verts de la résidence dépendent de lui, et c’est lui qui commande l’intervention. En attendant, gardez les enfants à l’écart de l’arbre et du sol en dessous.' },
    { q: 'Pourquoi les nids du pin sont-ils toujours du même côté de l’arbre ?', a: 'Parce que la colonie oriente son nid vers le soleil. Ce nid capte la chaleur comme un « véritable radiateur solaire », selon l’expression du Département de la santé des forêts. C’est aussi pour cela que les pins isolés, bien exposés, sont plus touchés que ceux d’un sous-bois.' },
    { q: 'La processionnaire du chêne descend-elle au sol comme celle du pin ?', a: 'Rarement. Celle du pin quitte l’arbre au printemps pour s’enterrer ; celle du chêne reste dans l’arbre et se transforme en chrysalide dans son nid, en juin. Le danger vient donc surtout du nid lui-même et des poils emportés par le vent.' },
    { q: 'Des chenilles mortes après un hiver froid sont-elles encore urticantes ?', a: 'Oui. La préfecture des Yvelines recommande de ne toucher ni chenilles, ni nids, ni cocons, même morts, et l’ARS Île-de-France indique que les poils restent irritants plusieurs années. Une chenille immobile se traite comme une vivante.' },
    { q: 'Que couvre votre garantie si des nids reviennent l’hiver suivant ?', a: 'Le **traitement** est garanti un an : si les arbres traités se couvrent de nouveaux nids, nous revenons, selon les conditions du devis. Nous recherchons aussi l’origine de la colonie, car une femelle peut parcourir quelques kilomètres.' },
    { q: 'Suis-je obligé de faire retirer les nids de mon pin ?', a: 'Le classement de 2022 en fait des espèces nuisibles à la santé, et le préfet fixe les mesures de lutte dans le département. Une commune peut prendre son propre arrêté, comme Fresnes l’a fait en 2026. La mairie de Villecresnes vous dira ce qui s’applique chez vous.' },
    { q: 'Un pin infesté perd ses aiguilles : va-t-il mourir ?', a: 'Normalement pas. Le Département de la santé des forêts l’affirme : un arbre entièrement défolié par les chenilles survit. Le retrait des nids se justifie avant tout pour la santé des habitants et des animaux, pas pour sauver le pin.' },
    { q: 'Travaillez-vous dans les communes voisines de Villecresnes ?', a: 'Oui, dans toutes les communes limitrophes qui ont leur page : [Limeil-Brévannes](/chenilles-processionnaires/limeil-brevannes) et [Boissy-Saint-Léger](/chenilles-processionnaires/boissy-saint-leger) au nord, [Marolles-en-Brie](/chenilles-processionnaires/marolles-en-brie) et [Santeny](/chenilles-processionnaires/santeny) à l’est, [Mandres-les-Roses](/chenilles-processionnaires/mandres-les-roses) au sud. Brunoy et Yerres, à l’ouest, sont également limitrophes.' },
    { q: 'Venez-vous en urgence le week-end à Villecresnes ?', a: 'Oui, 7j/7, soirs, samedis et dimanches compris. Un nid au-dessus d’une cour d’école, une procession sur la terrasse où jouent les enfants ou un animal touché sont des cas d’**urgence**. Photo sur WhatsApp ou appel au 07 68 07 72 19 : vous connaissez le prix avant notre départ.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VC,
    INSEE_VC,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
    FRESNES_ARRETE,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Villecresnes (94440) : 7 points pour bien réagir',
      points: [
        '**Aucune forêt de pins recensée** par l’IGN, mais des pins isolés dans les jardins et les résidences.',
        '**Pin de janvier à mai, chêne d’avril à juillet** : les deux saisons à risque selon l’ARS.',
        '**Lisières à surveiller** : coulée verte, vallée du Réveillon, bois Prie-Dieu, grands jardins.',
        '**Tarifs** : dès 89 € TTC le nid accessible, 149 € TTC à la perche, devis pour le reste ([tous les prix](/tarifs/chenilles-processionnaires)).',
        '**Méthodes mécaniques** : échenillage, écopièges, pièges à phéromones, nichoirs, sans insecticide.',
        '**Écoles et parcs publics** : la commune. **Jardins** : le propriétaire. **Résidences** : syndic ou bailleur.',
        '**Garantie d’un an**, devis sur photo, techniciens équipés, intervention rapide 7j/7.',
      ],
    },
    barometre: 'Toutes les mesures citées ici (tailles, dates, durée des symptômes, surfaces de pins) proviennent de l’ARS Île-de-France, de l’ARS Auvergne-Rhône-Alpes, de Santé.fr, du ministère de l’Agriculture et de l’IGN, référencés en bas de page. Pour comprendre tout le cycle, lisez [chenilles processionnaires : cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Exemple filmé : à Versailles, un pin puis plusieurs cèdres débarrassés de leurs nids depuis le sol, à la seule perche télescopique. Pour la prévention au fil des saisons : [chenilles processionnaires : traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    methodes: {
      titre: 'Échenillage, écopièges et phéromones : notre traitement des chenilles processionnaires à Villecresnes',
      intro: 'Pin isolé de jardin, chêne de bois ou de copropriété, grand arbre de propriété ancienne : à Villecresnes, la méthode dépend de l’arbre, de la saison et de la hauteur.',
      items: [
        { t: 'L’échenillage', x: 'Les nids sont détachés à bout de bras ou au moyen de la perche télescopique, puis détruits sans que les poils s’échappent. Le pin se traite en hiver, avant les processions ; le chêne, en fin de printemps et en été ([le retrait d’un nid de chêne pas à pas](/blog/nid-processionnaire-du-chene-retrait-manuel)).' },
        { t: 'Le collier écopiège', x: 'Posé autour du tronc avant la descente, il intercepte la file de chenilles et la mène vers un sac rempli de terre. Il convient aux pins dont une partie des nids est hors de portée.' },
        { t: 'Les pièges à phéromones', x: 'Mis en place l’été près des pins, ils attirent les papillons mâles et réduisent les accouplements, donc les nids de l’hiver suivant.' },
        { t: 'Les auxiliaires du jardin', x: 'D’après la Ville de Paris, chaque mésange avale jusqu’à 500 chenilles quotidiennement ; les chauves-souris chassent les papillons. Nichoirs et gîtes complètent la lutte.' },
        { t: 'Ce que nous ne faisons pas', x: 'Aucune pulvérisation de Bacillus thuringiensis : ce produit phytosanitaire ne fait pas partie de nos méthodes. Aucun nid abandonné au sol non plus.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de lutte contre les chenilles processionnaires à Villecresnes : six engagements',
      items: [
        { t: 'Un devis sur photo', x: 'Nid à hauteur d’homme dès 89 € TTC, nid perché 149 € TTC : vous le savez avant notre venue.' },
        { t: 'Une identification sûre', x: 'Pin, chêne ou arbre sans processionnaire : nous le vérifions avant de proposer un traitement.' },
        { t: 'Des nids vraiment détruits', x: 'Destruction sécurisée, sans dispersion des poils dans le jardin.' },
        { t: 'Un équipement adapté', x: 'Combinaison, gants, masque et lunettes pour chaque technicien.' },
        { t: 'Un suivi sur l’année', x: 'Colliers, phéromones, nichoirs et calendrier de contrôle.' },
        { t: 'Une équipe réactive', x: 'Depuis Saint-Maurice, 7j/7, soirs et week-ends compris.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Villecresnes : bien réagir face aux processionnaires',
      faire: [
        'Prendre l’arbre en photo **de loin**, nids visibles si possible.',
        'Garder **enfants et chiens** à distance du tronc et du sol.',
        'Retirer le **linge** étendu près de l’arbre.',
        'Laver les **légumes et fruits** cueillis à proximité.',
        'Laver à plus de 60 °C les **habits** portés sous les branches.',
      ],
      eviter: [
        '**Balayer, tondre ou arroser** une procession.',
        'Secouer l’arbre ou **frapper** le nid.',
        'Ramasser une chenille ou un nid, **même sec**.',
        'Se frotter les **yeux** après le jardinage.',
        'Laisser le chien **lécher** ou renifler les chenilles.',
      ],
      note: 'Le cycle de la processionnaire du pin, mois par mois : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    },
    tarifsIntro: 'À Villecresnes, trois éléments fixent le coût du traitement (espèce, nombre de nids, hauteur de l’arbre) : un pin de jardin de taille moyenne ne demande pas les mêmes moyens qu’un très grand sujet dans une propriété ancienne. Le montant vous est annoncé sur photo.',
    garantie: {
      titre: 'Garantie chenilles à Villecresnes : un an de suivi après notre passage',
      paras: [
        'Un nouveau nid dans un arbre traité n’est pas forcément le signe d’un échec : les papillons du pin parcourent plusieurs kilomètres, et les forêts de pins de Santeny et de Boissy-Saint-Léger sont proches. Notre première tâche est donc de savoir d’où vient la colonie.',
        'Durant **douze mois**, tout arbre traité par nos soins qui porte de nouveaux nids nous fait revenir, selon ce que prévoit le devis.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, écoles privées : traitement des chenilles processionnaires pour les gestionnaires de Villecresnes',
      intro: 'À Villecresnes, les logements sociaux représentent 10,3 % des résidences principales (Insee, 2023), et les copropriétés ont leurs propres espaces plantés. Pour leurs gestionnaires, nous proposons un calendrier annuel.',
      items: [
        { t: 'Syndics de copropriété', x: 'Visite des parties communes, devis par arbre, retrait des nids et attestation pour le conseil syndical.' },
        { t: 'Bailleurs sociaux', x: 'Repérage et retrait des nids dans les résidences, puis attestation adressée au bailleur.' },
        { t: 'Écoles privées, crèches, centres de loisirs', x: 'Passage dès l’hiver, quand les enfants sont absents, pour que les cours soient sûres au printemps.' },
        { t: 'Entreprises et terrains privés', x: 'Parkings et abords arborés : surveillance, écopièges et phéromones planifiés sur l’année.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des chenilles processionnaires à Villecresnes',
      items: [
        { t: 'Le contrôle de décembre', x: 'Les nids d’hiver sont visibles : faites le tour de vos pins et programmez le traitement avant la descente.' },
        { t: 'Le collier de fin d’hiver', x: 'Il arrête les processions des nids que l’on n’a pas pu atteindre.' },
        { t: 'Les pièges d’été', x: 'Les phéromones posées en été réduisent les pontes et les nids de l’automne.' },
        { t: 'Les nichoirs', x: 'Installés avant le printemps, ils attirent les mésanges au jardin.' },
        { t: 'Les bonnes essences', x: 'Dans un jardin neuf, préférez des arbres que les processionnaires ignorent près des lieux de vie.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Villecresnes (94440) : intervention rapide, 7j/7',
      paras: [
        'Une file de chenilles qui longe la cour d’une école, un nid au-dessus d’un bac à sable, un chien qui revient de la coulée verte en bavant : ces situations sont des **urgences**. Une personne qui respire mal appelle le 15 ou le 112 ; un animal touché va chez le vétérinaire sans attendre.',
        'Côté arbre, le **07 68 07 72 19** ou un message WhatsApp avec photo lance la démarche. Le devis du **traitement** vient de notre **société de lutte contre les chenilles processionnaires** avant tout départ ; puis notre **exterminateur de chenilles processionnaires** se met en route depuis Saint-Maurice, équipé de sa perche et de sa tenue de protection.',
      ],
    },
    mairieNote: 'Un arbre de la voirie, d’une école publique ou d’un parc municipal de Villecresnes porte un nid ? Prévenez la **mairie** : le maire veille au respect de la réglementation. Pour les bois et la coulée verte, signalez-le aussi sur chenille-risque.info, la plateforme relayée par l’ARS Île-de-France.',
  },
}
export default fiche
