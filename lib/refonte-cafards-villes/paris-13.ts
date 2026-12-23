// Cafards à Paris 13e (75013) : page écrite pour l’arrondissement le 23/12/2026.
// Faits locaux : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-13.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75113', 'Paris 13e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 13e Arrondissement (75113) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75113' }
const WIKI_P13 = wiki('13e arrondissement de Paris', 'tours, Olympiades, Butte-aux-Cailles, Paris Rive Gauche, Bièvre')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une dalle, une tour, des dizaines de cuisines les unes sur les autres : dans le 13e, un cafard se cherche aussi à la verticale. Des Olympiades à la Butte-aux-Cailles, de l’avenue de Choisy à la Bibliothèque nationale, nous repérons l’étage de départ et les gaines à ouvrir, puis nous traitons avec les bons interlocuteurs.',
  societe: {
    titre: 'Société de désinsectisation à Paris 13e (75013) : des cafards à suivre d’étage en étage',
    paras: [
      'Avec **181 271 habitants** sur **7,13 km²** (Insee), le 13e a la taille d’une grande ville. Une partie de son paysage vient de l’opération **Italie 13** : des tours, des dalles piétonnes et, dessous, des parkings et des voies de livraison. Le recensement le confirme à sa manière : **30 412** résidences principales, soit **32,6 %** de celles bâties avant 2021, datent des années 1971 à 1990. Aucune autre période du recensement n’en compte davantage ici.',
      'Dans un immeuble haut, le plan se répète. La question devient alors très concrète : quelles cuisines se trouvent au-dessus et au-dessous de la vôtre, et une gaine les relie-t-elle ? Notre **société de désinsectisation** établit une petite carte verticale à partir des signalements : étage, côté de l’immeuble, date. Trois croix sur la même colonne orientent la recherche bien mieux qu’un long discours, et évitent de traiter au hasard cent portes.',
      'Nous venons de **Saint-Maurice**, de l’autre côté de la Seine, chaque jour de la semaine, soir et week-end compris, au même tarif. Vous avez un autre souci dans l’arrondissement ? Voici nos pages [punaises de lit à Paris 13e](/punaises-de-lit/paris-13), [dératisation à Paris 13e](/deratisation/paris-13), [puces à Paris 13e](/puces/paris-13) et [remise en état d’un logement encombré](/nettoyage-diogene/paris-13).',
    ],
  },
  chiffres: [
    { valeur: '70,3 %', texte: 'des résidences principales du 13e sont occupées par des locataires (65 804 sur 93 582). Le premier courrier utile part donc, dans bien des cas, vers un bailleur ou son gardien.', source: INSEE },
    { valeur: '31 073', texte: 'logements HLM loués vides, soit 33,2 % des résidences principales. Dans un parc géré par un même organisme, un traitement par colonne peut se décider en une seule fois.', source: INSEE },
    { valeur: '30 000', texte: 'descendants possibles en un an, et même davantage, pour une seule femelle de blatte germanique : la raison de ne pas attendre que trois étages se plaignent.', source: UC_IPM },
    { valeur: '6 mm', texte: 'environ pour la capsule d’œufs de la blatte germanique. La femelle l’emporte avec elle : un transfert de meuble du 8e au 12e étage suffit pour déplacer une future génération.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Olympiades, Choisy, Butte, Rive Gauche : le 13e des cafards en cinq altitudes',
    intro: 'Wikipédia situe le « sommet » de l’arrondissement à la **Butte-aux-Cailles**, vers soixante mètres. Mais ici, l’altitude qui compte est celle de votre étage. Du parking à la terrasse, nos priorités changent avec la forme du bâtiment.',
    zones: [
      {
        nom: 'La dalle des Olympiades et les tours',
        texte: 'Aux **Olympiades**, les logements et les commerces sont posés au-dessus de parkings et de voies de livraison. Gaines, vide-ordures, locaux techniques et poubelles se trouvent sous le même ensemble. Nous abordons donc la visite par les deux bouts : le logement qui nous appelle, puis le niveau de service, avec le gestionnaire. Entre les deux, nous demandons quels paliers ont déjà signalé des insectes et si les trappes peuvent être ouvertes le même jour.',
        photo: photoVille('paris-13', 'dalle-des-olympiades.jpg', 'La dalle des Olympiades à Paris 13e, tours, barre à loggias et bacs plantés sur le parvis', 'La **dalle des Olympiades** : le contrôle d’un logement se complète, avec le gestionnaire, par celui des locaux situés sous la dalle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Olympiades_-_Paris_XIII_(FR75)_-_2021-06-30_-_1.jpg'),
      },
      {
        nom: 'Entre l’avenue de Choisy et l’avenue d’Ivry',
        texte: 'Le **quartier asiatique** réunit restaurants, épiceries et supermarchés. Riz, fruits, légumes, produits frais : quand la marchandise tourne vite, les emballages aussi. Pour un commerçant, notre premier contrôle porte sur le quai de déchargement ou la porte de livraison, le second sur les moteurs de froid, le troisième sur la réserve sèche. Le traitement se cale entre deux arrivages, jamais au milieu, afin que rien ne soit déplacé sur un appât frais.',
        photo: photoVille('paris-13', 'choisy.jpg', 'La pelouse, une allée sablée et les tours du 13e arrondissement vues du parc de Choisy', 'Le **parc de Choisy** et les tours : dans ce secteur commerçant, chaque arrivage est une occasion de contrôler les cartons.', 'Karlunun', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_13_Parc_de_Choisy_300_IMG_20221024_1040.jpg'),
      },
      {
        nom: 'La Butte-aux-Cailles, côté rues pavées',
        texte: 'Changement d’échelle : **maisons basses**, petits immeubles, cours et caves anciennes, bars et restaurants. Nous regardons ici le sol avant le plafond : soupirail, siphon de cave, regard dans la cour. Un gros insecte noir trouvé au pied de l’escalier fait penser à la blatte orientale, un petit brun près de la plaque de cuisson à la germanique. Les deux peuvent se rencontrer à la même adresse.',
        photo: photoVille('paris-13', 'butte-aux-cailles.jpg', 'La rue pavée de la Butte-aux-Cailles et ses terrasses', 'La **Butte-aux-Cailles** et ses terrasses : ici, l’inspection commence au ras du sol, vers la cour et la cave quand il y en a une.', 'Ordifana75', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_Rue_de_la_Butte-aux-Cailles_-_vue_est_4.jpg'),
      },
      {
        nom: 'Paris Rive Gauche et la Bibliothèque nationale',
        texte: 'Le long de la Seine, autour de la **Bibliothèque François-Mitterrand**, s’élèvent des immeubles récents, des bureaux, des universités et des restaurants. Un bâtiment neuf n’est pas à l’abri : une blatte arrive très bien avec un four livré ou une cuisine équipée. Nous vérifions les tisaneries de bureau, les locaux à déchets et la première cuisine installée après la remise des clés. Le relevé des gaines, s’il existe encore, nous fait gagner du temps.',
        photo: photoVille('paris-13', 'bnf-esplanade.jpg', 'L’esplanade de la Bibliothèque nationale de France et les immeubles de Paris Rive Gauche', 'L’esplanade de la **Bibliothèque nationale de France** : dans les bureaux et logements récents, le risque peut entrer avec l’électroménager.', 'Romainbehar', 'CC0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_Biblioth%C3%A8que_nationale_de_France_-_Site_Fran%C3%A7ois_Mitterrand_-_Esplanade.jpeg'),
      },
      {
        nom: 'Les Gobelins, Croulebarbe et la Salpêtrière',
        texte: 'Au nord, autour de la **manufacture des Gobelins** et de la rue de la Glacière, le quartier Croulebarbe compte des restaurants et des cinémas. L’ancienne **Bièvre**, couverte en 1902, coule désormais dans un égout, d’après Wikipédia. Cela ne prouve pas la présence de blattes chez vous. C’est un rappel : un siphon sec ou un joint d’évacuation abîmé met votre logement en relation avec un réseau, et cela se contrôle.',
        photo: photoVille('paris-13', 'reine-blanche.jpg', 'La façade de pierre, les lucarnes et la tourelle d’angle de l’îlot de la Reine Blanche à Paris', 'L’îlot de la **Reine Blanche** : dans un immeuble ancien, siphons et joints d’évacuation passent en tête de la vérification.', 'Siren-Com', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_la_reine_Blanche_Paris_13e.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Au 20e étage ou au sous-sol, quel cafard ? Quatre images pour décider dans le 13e',
    intro: 'L’étage donne un premier indice, la photo apporte la preuve. Placez un doigt ou une clé près de l’insecte, sans le toucher, pour que nous puissions juger de sa taille sur WhatsApp.',
    items: [
      {
        nom: 'Germanique : à l’aise à tous les étages',
        texte: 'La hauteur ne la gêne pas. Longue de **13 à 16 mm**, brun clair, avec **deux bandes foncées** derrière la tête, la blatte germanique passe sa vie à l’intérieur, près de l’eau et des moteurs tièdes. Du deuxième étage au dernier, elle a besoin des mêmes choses que dans une maison basse. Son mode de vie est détaillé dans [petit cafard marron clair](/blog/petit-cafard-marron-clair).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux bandes sombres derrière la tête, et aucune préférence pour un étage.' },
      },
      {
        nom: 'Orientale : à chercher dans les niveaux bas',
        texte: 'Plus massive, **18 à 29 mm**, d’un brun noir brillant, elle marche sans hâte et ne vole pas. Caves, canalisations, égouts : c’est vers le bas qu’il faut regarder. Dans un ensemble avec parking, un seul spécimen près d’un local à bacs justifie déjà de prévenir le gardien. Il indiquera les avaloirs et les siphons de sol, points que l’occupant d’un appartement ne connaît pas toujours.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : signalez au gardien l’endroit exact, au sous-sol comme au rez-de-chaussée.' },
      },
      {
        nom: 'L’oothèque : la génération qui prend l’ascenseur',
        texte: 'Cette capsule brune d’**environ 6 mm** contient une trentaine d’œufs chez la blatte germanique. Portée par la mère presque jusqu’à l’éclosion, elle peut aussi rester collée dans un meuble. Donner une table de cuisine à un voisin revient alors à lui confier les œufs. Avant tout don ou toute descente à la cave, retournez l’objet et inspectez ses angles ([reconnaître les œufs de cafard](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** portée par sa mère : un meuble donné sans contrôle peut transporter la suivante.' },
      },
      {
        nom: 'Les jeunes : trois millimètres et déjà en route',
        texte: 'À la naissance, une jeune blatte mesure **environ 3 mm**. Elle est sombre, dépourvue d’ailes et assez fine pour suivre le bord d’un tuyau. En voir près de la trappe technique ne dit pas encore si elle monte ou descend. Un piège collant posé de chaque côté donnera la réponse en quelques nuits, à condition de noter la date et l’étage sur le carton.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** germaniques : assez minces pour longer un tuyau d’un logement à l’autre.' },
      },
    ],
  },
  local: {
    titre: 'Coupe verticale d’un immeuble du 13e : cinq niveaux où les cafards trouvent leur compte',
    paras: [
      '**Le niveau des bacs.** Tout ce que l’immeuble mange finit au même endroit. Un sac percé, une porte qui ferme mal, un sol humide après lavage : les trois conditions de vie d’une blatte sont réunies. Nous regardons si le local est lavé puis séché, si les bacs restent fermés et si un conduit de **vide-ordures** y débouche encore. Un conduit condamné en haut mais ouvert en bas mérite la même attention qu’un conduit en service.',
      '**La gaine technique.** C’est la cage d’escalier des insectes, lorsqu’elle n’est pas recoupée entre les étages. Nous demandons au gestionnaire l’accès aux trappes et le plan des colonnes. Un collier de tuyau mal rebouché se voit en quelques secondes avec une lampe. L’Insee rappelle que l’arrondissement compte aussi **22 902** résidences principales de 1946 à 1970 : la date de l’immeuble nous aide à préparer les bons outils, elle ne suffit pas pour conclure.',
      '**Le palier.** On y dépose un meuble à donner, une poussette, un carton de lait. Entre deux portes, une blatte n’a que quelques mètres à parcourir. Le palier est aussi l’endroit où l’information circule : une feuille avec les numéros d’appartement volontaires vaut mieux qu’une rumeur dans l’ascenseur. Elle permet de dresser la liste des logements à contrôler, sans pointer personne du doigt.',
      '**Votre appartement, puis celui du dessus.** Avec **43 925** ménages installés depuis dix ans ou davantage, soit **46,9 %**, le 13e laisse le temps de connaître ses voisins. Profitez-en. Si l’étage supérieur a changé son évier, si l’étage inférieur a vu des insectes en été, ces souvenirs sont précieux pour le technicien. Ils lui évitent de chercher chez vous une origine qui se trouve quatre mètres plus haut.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 13e (75013) : quatre paliers à franchir dans l’ordre',
    etapes: [
      { t: 'Palier 1 : situer le problème', x: 'Dites-nous l’étage, le numéro de colonne si vous le connaissez, et si vos voisins ont des cafards. Avec une photo, nous donnons un prix : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour un trois-pièces et au-delà, un commerce ou une cage entière ([grille des tarifs](/tarifs/cafards)).' },
      { t: 'Palier 2 : lire les traces', x: 'Le technicien commence par la cuisine et la salle d’eau, puis examine le mur de gaine. Il cherche les points noirs, les mues, les capsules, et note de quel côté ils sont les plus denses. Ce côté indique le chemin à fermer.' },
      { t: 'Palier 3 : traiter sans disperser', x: 'Le **gel appât** est posé en premier, car il attire au lieu de chasser. Une **pulvérisation ciblée**, effectuée par un technicien **Certibiocide**, peut compléter dans les vides techniques. La **vapeur sèche** s’occupe des joints et des dessous d’appareils.' },
      { t: 'Palier 4 : vérifier et transmettre', x: 'Selon le devis, un contrôle confirme que les jeunes nés après la première visite ont eux aussi disparu. L’**attestation** mentionne l’étage, les pièces et les passages repérés. La **garantie d’un an** démarre pour les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 13e (75013) : cinq scénarios types, du parking au dernier étage',
    cas: [
      { t: 'Scénario type : trois étages, une seule colonne', x: 'Le 7e, le 8e et le 10e signalent des insectes, le 9e ne répond pas. Le silence du 9e est l’information clé. Nous proposerions au bailleur de contrôler les quatre logements au cours de la même demi-journée, avec une relance écrite à l’occupant absent, puis d’ouvrir la gaine sur les cinq niveaux.' },
      { t: 'Scénario type : l’épicerie et sa chambre froide', x: 'Un vendeur aperçoit une blatte sur un carton de sauces. Dans cet exemple, l’erreur serait de vider la réserve dans l’allée. Nous isolerions le lot, inspecterions les palettes voisines et le dos du groupe froid, puis traiterions après la fermeture. Un registre suivrait les captures des semaines suivantes.' },
      { t: 'Scénario type : la maison basse et sa petite cour', x: 'De gros cafards noirs traversent la cuisine d’une maison après une nuit de pluie. Nous partirions du regard de la cour et du siphon de la buanderie. Traitement du bas, passages rebouchés, eau dans les siphons peu utilisés : la cuisine elle-même ne recevrait que quelques points de contrôle.' },
      { t: 'Scénario type : la tisanerie d’un étage de bureaux', x: 'Machine à café, corbeille de fruits, poubelle vidée le lendemain matin. Quelques blattes se montrent à l’heure du ménage. Nous poserions du gel sous le meuble et derrière la machine, avec une consigne à l’équipe d’entretien : ne pas nettoyer ces points et évacuer les restes le soir.' },
      { t: 'Scénario type : le foyer avec cuisines d’étage', x: 'Chaque étage partage plaques, réfrigérateurs et casiers. Une chambre se plaint, la cuisine commune ne montre rien. Nous inspecterions les casiers un par un, avec leurs utilisateurs, avant de choisir les chambres à traiter. Le planning serait affiché, les numéros touchés resteraient connus de la direction seule.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur, locataire, copropriété : à qui revient le traitement des cafards dans le 13e ?',
    paras: [
      'Commençons par la règle générale. Un logement loué doit être remis **exempt de toute infestation d’espèces nuisibles et parasites** (loi du 6 juillet 1989, article 6). Cela vaut pour un bailleur privé comme pour un organisme HLM. Un message au gardien est utile, mais il ne remplace pas un écrit : utilisez l’espace locataire, un courriel ou un courrier, en indiquant la date, la pièce et le nombre d’insectes vus.',
      'Vient ensuite la question du lieu. Une gaine, un local à bacs, un parking ou un couloir de caves ne dépendent pas d’un seul occupant. Leur désinsectisation est organisée par le **bailleur** ou le **syndic**, et service-public.fr classe cette dépense parmi les **charges récupérables**. Dans votre logement, le traitement peut rester à votre charge s’il s’agit d’un problème né sur place en cours de bail. L’origine se discute avec un constat, pas avec des suppositions.',
      'Vous avez déjà écrit et rien n’avance ? Regroupez les signalements de plusieurs étages dans un même envoi, avec l’accord de chacun. L’**ADIL** vous dira, sans frais, quelles démarches sont ouvertes. Une association de locataires ou un **conciliateur de justice** peut aussi faciliter le dialogue, sans avoir le pouvoir d’imposer une solution. Pendant ce temps, le loyer reste dû et les travaux ne se commandent pas au nom du bailleur.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour éliminer des cafards dans un appartement du 13e ?', a: 'Le traitement est proposé **dès 120 € TTC** pour un T1 ou un T2, du rez-de-chaussée au dernier étage. Au-delà de deux pièces, ou si plusieurs logements sont concernés, nous établissons un devis gratuit. Tous les critères sont expliqués sur la page [tarifs cafards](/tarifs/cafards).' },
    { q: 'J’habite au 25e étage : les cafards peuvent-ils monter jusque-là ?', a: 'Oui. Ils n’ont pas besoin de gravir la façade. Une blatte peut passer d’un logement au suivant en longeant un tuyau, ou arriver directement chez vous dans un carton, un four ou un meuble. La hauteur ne protège pas, mais elle ne vous expose pas davantage : ce sont les passages intérieurs qui comptent.' },
    { q: 'Qui doit s’occuper des cafards sous la dalle des Olympiades ?', a: 'Le gestionnaire des locaux concernés : syndic, bailleur ou exploitant selon la zone. Un habitant peut signaler précisément le niveau, la porte ou l’emplacement de parking où il a vu les insectes. Nous intervenons à la demande de ce gestionnaire, avec un compte rendu par niveau, et chez vous à votre demande.' },
    { q: 'Mon vide-ordures est condamné : peut-il encore abriter des blattes ?', a: 'Oui, si le conduit reste ouvert à une extrémité ou s’il contient des résidus. Regardez autour de la trappe de votre étage : traces sombres, joint décollé, odeur. Ne la descellez pas vous-même. Demandez plutôt au gestionnaire si le conduit a été nettoyé, fermé en haut et en bas, et contrôlé depuis.' },
    { q: 'Je tiens un restaurant avenue de Choisy : que devez-vous vérifier en premier ?', a: 'La réception des marchandises, les moteurs de froid et l’humidité sous la plonge. Ces trois points s’évaluent dès la première visite. Nous remettons ensuite une proposition de suivi avec registre et attestation, adaptée à vos jours de livraison ([plan de lutte pour les restaurants](/blog/restaurant-plan-lutte-nuisibles)).' },
    { q: 'Les épices et le riz en sac attirent-ils les cafards ?', a: 'Les blattes mangent des restes très variés, et un sac ouvert leur est accessible. Transvasez le riz, la farine et les nouilles dans des boîtes rigides à couvercle. Pour une réserve commerciale, surélevez les sacs, laissez un passage le long du mur et sortez les lots les plus anciens en premier.' },
    { q: 'Ma maison de la Butte-aux-Cailles a une cave humide : est-ce un terrain à blattes orientales ?', a: 'C’est possible, car cette espèce recherche les lieux frais et humides, et vit aussi dans les canalisations. L’humidité seule ne prouve rien. Posez deux pièges collants au sol, l’un près du regard, l’autre près de l’escalier, et relevez-les après quelques nuits. Une capture suffit pour confirmer l’espèce sur photo.' },
    { q: 'Mon immeuble de Paris Rive Gauche est récent : pourquoi y a-t-il déjà des cafards ?', a: 'Parce qu’une construction neuve reçoit en peu de temps des meubles, de l’électroménager et des cartons venus de partout. Un seul objet peut suffire. Un passage de tuyau non rebouché laisse ensuite les insectes circuler. Signalez-le au syndic : une petite reprise de rebouchage peut éviter un traitement répété.' },
    { q: 'Mon voisin refuse d’ouvrir sa porte : le traitement sert-il à quelque chose ?', a: 'Oui, il réduit la population chez vous et protège vos pièces, mais il risque de devoir être complété. Nous renforçons alors les points placés contre le mur commun et indiquons ce blocage dans le rapport. Seul le bailleur ou le syndic peut adresser une demande formelle à l’occupant. Évitez la confrontation sur le palier.' },
    { q: 'Travaillez-vous pour les bailleurs et les foyers du 13e ?', a: 'Oui. Nous préparons une tournée par cage ou par étage, avec une fiche pour chaque logement : vu, traité, absent, à revoir. Le gestionnaire reçoit une synthèse exploitable. Pour un foyer, la cuisine partagée est contrôlée le même jour que les chambres signalées, afin de ne pas laisser un point de départ.' },
    { q: 'Vous occupez-vous d’un Ehpad ou d’une résidence pour personnes âgées ?', a: 'Oui, nous intervenons en Ehpad. L’équipe de direction nous indique les horaires de soins et de repas, les chambres sensibles et les accès de service. Le gel est privilégié près des résidents, et la cuisine fait l’objet d’un passage distinct. L’attestation et le registre sont remis au responsable désigné.' },
    { q: 'Pouvez-vous venir en urgence après 20 heures dans le 13e ?', a: 'Oui, les interventions du soir sont possibles, le week-end aussi, sans supplément. Dites clairement qu’il s’agit d’une **urgence** au **07 68 07 72 19** : insectes en salle, nourrisson, chambre inutilisable. Nous vous proposons le premier passage disponible. Pensez à laisser le code de la porte et celui de l’ascenseur.' },
    { q: 'Faut-il bloquer l’ascenseur ou prévenir l’immeuble avant votre passage ?', a: 'Non, pas pour un seul appartement. Un traitement au gel demande peu de matériel et ne sort pas de chez vous. Si une gaine commune ou un local à bacs est concerné, c’est le gestionnaire qui informe les occupants, avec la date, les zones et les précautions à respecter.' },
    { q: 'Comment comparer les captures entre deux étages ?', a: 'Utilisez le même modèle de piège, posé la même nuit, au même endroit : sous l’évier, par exemple. Notez la date, l’étage et le nombre d’insectes. Trois nuits suffisent pour voir une différence nette. Envoyez-nous les deux photos côte à côte : elles nous montrent par quel logement commencer.' },
    { q: 'Le gel appât fonctionne-t-il si mon voisin utilise des bombes ?', a: 'Moins bien. Les aérosols dispersent les blattes et peuvent rendre l’appât peu attirant là où ils retombent. Expliquez-lui le problème, ou laissez-nous le faire avec un mot écrit. Notre article [fumigène anti-cafard](/blog/fumigene-anti-cafard) donne des arguments simples pour le convaincre d’arrêter.' },
    { q: 'Dans combien de temps vais-je voir la différence ?', a: 'Comptez **sept jours ou plus** pour une baisse nette avec un appât, selon l’université de Californie. Dans un immeuble haut, regardez surtout la tendance : dix captures, puis quatre, puis une. Si la courbe remonte d’un seul coup, un passage est resté ouvert ou un étage voisin n’a pas encore été traité.' },
    { q: 'Que faire de l’enfant qui dort à côté de la cuisine ?', a: 'Dites-le-nous au premier contact. Le gel est placé dans des fentes et derrière des caches, à une hauteur et à une profondeur que l’enfant ne peut atteindre. Si une pulvérisation s’impose, organisez une absence de quelques heures, puis aérez. Les **allergènes** des blattes peuvent aggraver un asthme : traiter protège aussi sa chambre.' },
    { q: 'Je déménage dans une autre tour du quartier : comment ne rien emporter ?', a: 'Videz les cartons de cuisine un par un, secouez les tiroirs dehors et nettoyez l’arrière du réfrigérateur avant de le charger. N’emportez pas de cartons ayant servi sous l’évier. Prévenez aussi le bailleur du logement quitté, pour que le contrôle ait lieu pendant qu’il est vide.' },
    { q: 'Intervenez-vous à Ivry, Gentilly et dans les arrondissements voisins ?', a: 'Oui : [Ivry-sur-Seine](/cafards/ivry-sur-seine), [Le Kremlin-Bicêtre](/cafards/le-kremlin-bicetre) et [Gentilly](/cafards/gentilly) au sud, le [5e](/cafards/paris-5) au nord, le [14e](/cafards/paris-14) à l’ouest et le [12e](/cafards/paris-12) sur l’autre rive de la Seine. Toute la capitale est présentée sur [cafards à Paris](/cafards/paris).' },
    { q: 'Comment demander un devis pour toute une cage d’escalier ?', a: 'Envoyez-nous le nombre d’étages, de logements par palier et la liste des appartements où des insectes ont été vus. Quelques photos du local à bacs et des trappes complètent bien cette liste. Nous vous répondons au **07 68 07 72 19** ou par WhatsApp, avec un devis gratuit adressé au syndic ou au bailleur.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P13,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Paris 13e (75013) : sept étages d’informations utiles',
      points: [
        '**Prix de départ** : 120 € TTC pour un T1 ou un T2, quel que soit l’étage ([tarifs](/tarifs/cafards)).',
        '**Immeuble haut** : les logements du dessus et du dessous entrent dans la recherche.',
        '**Dalle, parking, local à bacs** : contrôle avec le bailleur ou le syndic.',
        '**Restaurants et épiceries** : passage entre deux arrivages, registre et attestation.',
        '**Maisons de la Butte** : cour, regard et cave avant les étages.',
        '**Foyers et Ehpad** : planning établi avec la direction, compte rendu par zone.',
        '**Disponibilité** : tous les jours, même tarif le soir et le week-end, garantie d’un an.',
      ],
    },
    barometre: 'Les chiffres du logement viennent du recensement de 2023, l’histoire des quartiers de Wikipédia, la biologie des blattes d’universités. Tout est référencé plus bas. Pour une présentation complète des espèces et des méthodes, voyez [cafards et blattes : notre service en Île-de-France](/services/cafards-blattes) et le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Les photos de chantier publiées plus bas sont les nôtres. Avant de prévenir tout l’escalier, assurez-vous qu’il s’agit d’une blatte : [les insectes qui lui ressemblent](/blog/insectes-qui-ressemblent-aux-cafards) sont comparés un à un dans notre guide.',
    methodes: {
      titre: 'Appartement, gaine, sous-sol : la bonne arme contre les cafards à chaque niveau du 13e',
      intro: 'Un même immeuble peut demander trois réponses différentes. Nous répartissons les techniques par niveau, ce qui limite les quantités utilisées et rend le contrôle plus simple.',
      items: [
        { t: 'Dans les cuisines : l’appât en gel', x: 'Il se place au plus près des refuges, sous forme de points discrets. Les blattes viennent à lui au lieu de fuir chez le voisin, un avantage décisif en habitat collectif. L’université de Californie juge ces appâts plus performants que les pulvérisations.' },
        { t: 'Dans les vides techniques : l’insecticide ciblé', x: 'Lorsque la colonie occupe une gaine ou un pied de colonne, un technicien **Certibiocide** traite les parois utiles, avec l’accord du gestionnaire. Les logements reliés sont informés avant, et l’heure de réouverture de la trappe est notée.' },
        { t: 'Sur les surfaces lavables : la vapeur sèche', x: 'Rails de tiroirs, joints de crédence, roulettes de réfrigérateur professionnel : la chaleur élimine au contact insectes et capsules. Elle évite d’ajouter un insecticide près des denrées. Son action s’arrête là où le jet ne passe plus.' },
        { t: 'Entre deux logements : le bouchon', x: 'Mastic, collerette ou plaque, selon le diamètre et la nature du tuyau. Le tour d’une canalisation se referme à chaque étage, sinon le travail du premier est annulé par le trou du second. Une gaine de ventilation, elle, ne se bouche jamais.' },
        { t: 'À éviter dans une tour : l’action isolée au fumigène', x: 'La fumée ne connaît pas la porte palière, les blattes non plus. Elles se réfugient dans la gaine et réapparaissent deux étages plus loin. Lisez d’abord [pourquoi le gel échoue parfois](/blog/gel-anti-cafard-ne-marche-pas) : l’explication tient en général à un produit concurrent ou à un mauvais emplacement.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation quand on vit dans le 13e',
      items: [
        { t: 'Nous pensons en colonnes', x: 'Votre appartement a un dessus et un dessous. Nous en tenons compte dès la première question posée au téléphone.' },
        { t: 'Le prix avant l’ascenseur', x: 'Vous connaissez le montant par écrit avant que le technicien n’appuie sur le bouton de votre étage.' },
        { t: 'Un dialogue avec les gardiens', x: 'Clés, trappes, horaires des bacs : ils connaissent l’immeuble, nous les écoutons et leur expliquons ce qu’il faut surveiller.' },
        { t: 'Des techniciens certifiés', x: 'Tous les insecticides professionnels sont appliqués sous **Certibiocide**, avec des produits homologués et des doses mesurées.' },
        { t: 'Des preuves de passage', x: 'Date, étage, pièces, accès : l’attestation permet au bailleur de décider vite et au locataire de garder une trace.' },
        { t: 'Une base toute proche', x: 'Saint-Maurice est sur l’autre rive, dans le Val-de-Marne. Un contrôle prévu au devis s’organise facilement, même en soirée.' },
      ],
    },
    attente: {
      titre: 'Cafards dans une tour ou une maison du 13e : préparer la visite',
      faire: [
        'Relever l’**étage et la colonne** des voisins qui ont vu des insectes.',
        'Mettre **riz, nouilles et farine** dans des boîtes rigides.',
        'Demander au gardien l’accès à la **trappe de gaine**.',
        'Fermer chaque **sac de déchets** avant de le descendre.',
        'Poser un **piège daté** sous l’évier dès ce soir.',
      ],
      eviter: [
        'Jeter des **restes en vrac** dans un conduit de vide-ordures.',
        'Laisser un **meuble de cuisine** sur le palier.',
        'Desceller une **trappe commune** sans autorisation.',
        'Traiter à la **bombe** pendant que le voisin pose un gel.',
        'Afficher le **nom d’un occupant** dans le hall.',
      ],
      note: 'Pour repérer les premiers signes, relisez [les causes et les solutions en appartement](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Dans le 13e, le prix du traitement dépend du nombre de pièces, de l’espèce et du nombre de logements à traiter en même temps. Un appartement seul se chiffre sur photo ; une cage d’escalier demande quelques questions de plus, mais le devis reste gratuit.',
    garantie: {
      titre: 'Les cafards remontent après le traitement ? La garantie, étage par étage',
      paras: [
        'Notre garantie d’**un an** s’attache aux pièces que nous avons traitées. Un insecte y revient : vous nous prévenez, nous contrôlons et nous reprenons le travail. Conservez les pièges en place, même vides. Ils montrent depuis combien de semaines tout était calme et à quel endroit le premier intrus s’est présenté.',
        'Dans un immeuble partagé, une nouvelle arrivée peut venir d’un logement qui n’a jamais été ouvert. La garantie de votre appartement ne s’étend pas au sien, mais le rapport que nous rédigeons aide le **bailleur** ou le **syndic** à programmer sa visite. Un traitement coordonné reste la meilleure façon de clore le sujet.',
      ],
    },
    pros: {
      titre: 'Commerces de bouche, bureaux, foyers et Ehpad du 13e : tenir les cafards à l’écart',
      intro: 'Le règlement européen 852/2004 demande à toute entreprise du secteur alimentaire des procédures contre les nuisibles. Les gestionnaires d’hébergement ont un autre impératif : traiter sans désorganiser la vie des occupants.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Plonge, friteuse, chambre froide et porte de livraison figurent sur une fiche de contrôle. Chaque capture est datée, chaque passage signé.' },
        { t: 'Épiceries et supérettes', x: 'Contrôle des lots entrants, rotation des sacs, pièges sous les gondoles. Le traitement a lieu rideau fermé, produits exposés protégés.' },
        { t: 'Foyers et Ehpad', x: 'Cuisines d’étage, offices, chambres : un calendrier compatible avec les repas et les soins, un référent unique et une synthèse par zone.' },
        { t: 'Bureaux et hôtels', x: 'L’Insee recense **51 hôtels** et **2 743 chambres** dans l’arrondissement. Offices, tisaneries et locaux à linge sont visités en dehors des heures d’affluence.' },
      ],
    },
    prevention: {
      titre: 'Ne plus offrir le gîte aux cafards : les habitudes d’un immeuble qui résiste dans le 13e',
      items: [
        { t: 'Un sac fermé, à chaque fois', x: 'C’est la règle la plus simple et la plus efficace pour tout un immeuble. Un seul sac ouvert dans le local nourrit la colonie de tout le monde.' },
        { t: 'Une fuite signalée le jour où on la voit', x: 'Joint de cuisine, robinet du local à bacs, condensation sur un tuyau : l’eau intéresse les blattes avant même la nourriture.' },
        { t: 'Un don accompagné d’un coup de lampe', x: 'Donner ou recevoir un meuble est une bonne idée, à condition de regarder les charnières, le dos et les pieds creux.' },
        { t: 'Un carnet partagé', x: 'Le gardien ou le conseil syndical note les signalements. Deux dates rapprochées sur une même colonne déclenchent un contrôle.' },
        { t: 'Des trappes qui ferment', x: 'Une trappe tordue ou sans vis laisse la gaine ouverte sur le palier. Sa réparation coûte peu et protège tout l’étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 13e (75013) : dites-nous l’étage, nous arrivons avec le matériel',
      paras: [
        'Un hall où les insectes circulent en plein jour, un restaurant plein ce soir, une chambre de nourrisson envahie : une **urgence** ne se traite pas par formulaire. Appelez le **07 68 07 72 19**, tous les jours, et commencez par l’essentiel : où, combien, depuis quand.',
        'Notre **exterminateur** franchit la Seine depuis Saint-Maurice avec appâts, pulvérisateur et vapeur. Il sécurise d’abord la pièce la plus touchée, puis remonte la piste. Si un accès commun manque, il débute le traitement dans votre logement et indique au gestionnaire ce qui doit être ouvert pour finir le travail.',
      ],
    },
    mairieNote: 'La mairie du 13e, place d’Italie, renseigne sur les démarches mais ne désinsectise pas les logements. Adressez-vous d’abord au **bailleur** ou au **syndic**. Lorsqu’un local à déchets ou une gaine met en cause l’hygiène de tout l’immeuble et que vos écrits restent sans réponse, signalez la situation aux services de la Ville de Paris chargés de la salubrité.',
  },
}

export default fiche
