import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// La Queue-en-Brie (94510) : faits tirés de infos_caf.py (geo.api.gouv.fr) et de l’article Wikipédia repris dans
// maquettes/outils/derat-blocs/dossiers/la-queue-en-brie.txt. Logements, ménages et hôtels : Insee RP 2023
// (infos_caf.py). Noms de quartiers présents seulement dans la page dératisation : écartés. Rédigé le 18/12/2026, corrigé le 23/12/2026.
const GEO = geo('94060', 'La Queue-en-Brie')
const WIKI = wiki('La Queue-en-Brie', 'Morbras, forêt de Notre-Dame, vieux-village, Pierre Lais, domaines, zones d’activités')
const INSEE = { label: 'Insee, dossier complet, La Queue-en-Brie (94060) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94060' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Maisons briardes du vieux-village au bord du Morbras, pavillons face aux champs ou adossés à la forêt de Notre-Dame, commerces du centre-ville et de Pince-Vent, ateliers de la Croix Saint-Nicolas : à La Queue-en-Brie, le cafard que l’on croise dépend de l’endroit où l’on vit. Nous identifions l’espèce, remontons jusqu’à son abri, puis traitons la colonie là où elle niche.',
  societe: {
    titre: 'Société de désinsectisation à La Queue-en-Brie (94510) : des cafards de sous-sol autant que de cuisine',
    paras: [
      'Avec **12 241 habitants** sur **9,39 km²** (Insee), La Queue-en-Brie compte environ **1 300 habitants au km²**. C’est la commune la plus à l’est du Val-de-Marne, et donc de toute la petite couronne, d’après Wikipédia. Une grande partie de la **forêt de Notre-Dame** se trouve sur son territoire, et l’Insee y recense **3 011 maisons** pour **1 558 appartements** en 2023. Les deux habitats ne se traitent pas pareil : dans une résidence, une colonie peut suivre les tuyaux d’une cuisine à l’autre ; dans un pavillon, on la cherche dans le **sous-sol**, la buanderie, le **vide sanitaire** ou derrière la chaudière.',
      'Deux espèces sont à distinguer. La **blatte germanique**, petite et brun clair, peut entrer avec un carton, un sac de courses ou un appareil d’occasion, puis coloniser la cuisine. La **blatte orientale**, grosse et sombre, remonte plutôt par les **canalisations** et les pièces humides du rez-de-jardin. Notre **société de désinsectisation** commence par savoir laquelle vous avez, car on ne la cherche pas dans les mêmes recoins et on ne la traite pas de la même façon.',
      'Nos techniciens partent de **Saint-Maurice**, à l’ouest du département, tous les jours de l’année, y compris en soirée et le dimanche, sans majoration. Ils s’occupent aussi des autres nuisibles de la commune : [souris à La Queue-en-Brie](/souris/la-queue-en-brie), [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie), [fourmis à La Queue-en-Brie](/fourmis/la-queue-en-brie) et [punaises de lit à La Queue-en-Brie](/punaises-de-lit/la-queue-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '65,0 %', texte: 'des logements de La Queue-en-Brie sont des maisons en 2023, et 33,6 % des appartements (Insee). Dans une maison, la visite va du sous-sol à l’étage ; en appartement, elle suit les tuyaux partagés avec les voisins.', source: INSEE },
    { valeur: '54,6 %', texte: 'des résidences principales caudaciennes ont été achevées entre 1971 et 1990 (Insee 2023). Le chiffre parle du bâti, pas des cafards : il nous rappelle de vérifier gaines, coffrages et traversées de tuyaux de cette époque.', source: INSEE },
    { valeur: '18 à 29 mm', texte: 'c’est la longueur adulte de la blatte orientale : un insecte massif, presque noir, à chercher au pied d’une chaudière ou près d’un siphon de sol plutôt que dans un placard en hauteur.', source: WIKI_ORIENTALE },
    { valeur: '15 °C', texte: 'en dessous de cette température, les nymphes de blatte germanique cessent d’atteindre l’âge adulte (université Rutgers). Un garage glacial freine la colonie ; une cuisine chauffée la laisse grandir en plein mois de janvier.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à La Queue-en-Brie : du vieux-village aux lisières de la forêt',
    intro: 'La ville s’est formée en absorbant peu à peu les écarts voisins du **vieux-village**, rappelle Wikipédia. Il en reste des secteurs qui n’ont rien en commun : bâti briard le long du **Morbras**, lieu-dit de la **Pierre Lais**, anciens domaines devenus ferme ou parc, rues de pavillons qui touchent encore les champs, maisons adossées aux bois. Voici ce que notre technicien regarde en premier dans chacun.',
    zones: [
      {
        nom: 'Le vieux-village et les bords du Morbras',
        texte: 'Centre historique de type briard, le **vieux-village** réunit l’église Saint-Nicolas, l’ancienne mairie-école bâtie en 1860 (devenue école de musique), le lavoir d’été construit sur le **Morbras** et la base de l’ancienne tour féodale, place de la Tour. Chez un particulier du vieux-village, nous descendons d’abord à la **cave** et regardons les évacuations : la **blatte orientale** suit l’humidité et remonte par un siphon resté sec ou un joint de tuyau ouvert. Nous commençons donc par le niveau le plus bas, et non par la cuisine.',
        photo: photoVille('la-queue-en-brie', 'ecole-de-musique-vieux-village.jpg', 'L’école de musique à façade claire et le clocher en pierre de l’église Saint-Nicolas, dans le vieux village de La Queue-en-Brie', 'L’école de musique et le clocher de **Saint-Nicolas**, au cœur du vieux-village : dans une maison ancienne, la cave se contrôle avant la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Musique_Lionel_Andr%C3%A9_Queue_Brie_3.jpg'),
      },
      {
        nom: 'La Pierre Lais et sa fontaine',
        texte: 'Ancien lieu-dit, la **Pierre Lais** garde une fontaine hémisphérique de 1873, alimentée par une source profonde, qui se déverse dans le bassin du « lavoir d’hiver ». Un bassin ne fait pas venir les blattes : la germanique vit dans les maisons, pas au bord de l’eau. Ce qui compte pour elle, c’est l’humidité intérieure : une buanderie mal ventilée, une fuite sous l’évier, le joint fatigué d’un lave-linge. Nous les signalons pendant l’inspection, car une réparation vaut parfois autant que le produit.',
        photo: photoVille('la-queue-en-brie', 'derat-fontaine-pierre-lais.jpg', 'Fontaine hémisphérique de la Pierre Lais, datée de 1873, à La Queue-en-Brie', 'La **fontaine de la Pierre Lais** (1873) : pour un cafard, l’humidité qui compte est celle de la buanderie ou du sous-sol, pas celle du bassin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_Pierre_Lais_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'L’Hermitage, les Marmousets et les vieilles dépendances',
        texte: 'Le domaine de l’**Hermitage** a peu à peu été transformé en ferme : de son château ne reste qu’un pavillon d’angle sur le Morbras, et une glacière avait été aménagée dans les caves d’une partie démolie. Aux **Marmousets**, le château garde une glacière du XVIIIe siècle qui servait à conserver la viande. Ce ne sont pas des logements, mais ils illustrent un point valable pour toute vieille bâtisse : une grange, une cave voûtée ou un cellier reliés à une cuisine ou à une salle d’eau offrent à la blatte orientale un abri frais et tranquille. Ces annexes font partie de notre visite.',
        photo: photoVille('la-queue-en-brie', 'ferme-de-l-hermitage.jpg', 'Long bâtiment de ferme en pierre sous un toit de tuiles, couvert de lierre, au domaine de l’Hermitage à La Queue-en-Brie', 'La ferme du **domaine de l’Hermitage**, sous le lierre : dans une vieille dépendance, la fraîcheur humide convient à la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Hermitage_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Les rues de pavillons au bord des champs',
        texte: 'Certaines rues, comme la **rue des Palombes**, font encore face à des champs cultivés. Dans ces quartiers de **pavillons**, le cafard ne sort pas des cultures : la blatte germanique arrive dans un carton de déménagement, un colis ou un appareil récupéré, puis se loge derrière le réfrigérateur, sous l’évier ou dans le moteur du lave-vaisselle. Une maison se traite en entier : une colonie installée dans la cuisine du rez-de-chaussée gagne la salle de bains de l’étage en suivant les canalisations.',
        photo: photoVille('la-queue-en-brie', 'derat-rue-des-palombes.jpg', 'Rue des Palombes, pavillons au bord d’un champ cultivé à La Queue-en-Brie', 'La **rue des Palombes**, pavillons face aux champs : ici, les blattes arrivent par les cartons et l’électroménager, pas par les cultures.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Palombes_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Les maisons en lisière de la forêt de Notre-Dame',
        texte: 'Au sud, la **forêt domaniale de Notre-Dame**, l’une des plus grandes de l’est francilien, abrite une vingtaine de mares. Le long de la **route Royale** et des rues voisines, une bestiole brune posée sur un salon de jardin n’est pas forcément une blatte : certains coléoptères s’en approchent, alors que la blatte germanique reste cantonnée aux pièces habitées. Avant d’acheter un produit, faites-nous identifier la bête ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: photoVille('la-queue-en-brie', 'pavillon-route-royale.jpg', 'Un pavillon en brique et pierre à tourelle le long de la route Royale, en lisière de la forêt', 'Un pavillon de la **route Royale**, en lisière de forêt : l’insecte trouvé sur la terrasse n’est pas forcément un cafard, une photo permet de trancher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_For%C3%AAt_Notre_Dame_Route_Royale_-_La_Queue-en-Brie_(FR94)_-_2023-09-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à La Queue-en-Brie ? 4 photos pour l’identifier',
    intro: 'Une petite blonde dans la cuisine, une grosse sombre au sous-sol : la taille et la couleur donnent déjà une bonne piste. Mettez votre insecte à côté de ces clichés ; au moindre doute, un message WhatsApp avec une image suffit, nous répondons gratuitement.',
    items: [
      {
        nom: 'La blatte germanique, petite et brun clair',
        texte: '**13 à 16 mm**, teinte caramel, le dos du thorax marqué de **deux traits foncés**. Casanière, elle reste dans la maison, collée aux sources de tiédeur et d’humidité : dos du frigo, meuble sous l’évier, socle du lave-vaisselle, machine à café. En pavillon, elle débarque avec un colis ou un appareil récupéré ; on la combat surtout au **gel appât** ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte : le cafard des cuisines, brun clair à deux bandes sombres.' },
      },
      {
        nom: 'La blatte orientale, le cafard sombre du sous-sol',
        texte: 'Entre **18 et 29 mm**, d’un brun presque noir qui brille ; elle se déplace sans hâte et ne s’envole jamais. Son domaine : réseaux d’égout, conduites, sous-sols. Sa capsule, qui abrite **12 à 18 œufs**, est abandonnée à proximité d’une source de nourriture. Une bâtisse ancienne ou une maison à sous-sol lui conviennent bien ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Un groupe de **blattes orientales** : les adultes sont presque noirs, les jeunes tirent sur le roux.' },
      },
      {
        nom: 'L’oothèque, l’étui où mûrissent les œufs',
        texte: 'Un minuscule étui brun, allongé comme un grain de riz soufflé. Chez la germanique, il fait **6 mm environ** et protège de 18 à 50 œufs, une trentaine en moyenne. La mère le transporte au bout de son abdomen jusqu’aux derniers jours d’une incubation d’à peu près 30 jours. Des étuis vides au fond d’un tiroir : une génération est déjà sortie ([œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'La capsule d’œufs dépasse de l’abdomen de cette **blatte germanique** : elle ne la lâchera que peu avant l’éclosion.' },
      },
      {
        nom: 'Les nymphes, ces bébés cafards qu’on confond',
        texte: 'Fraîchement sortie de l’œuf, la nymphe de germanique ne dépasse guère **3 mm** : un corps foncé, aucune aile. On y voit facilement une fourmi égarée ou une punaise. Croiser à la fois des petites, des moyennes et des adultes indique des naissances en série : il faut agir maintenant ([bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique**, noirâtres et dépourvues d’ailes, à peine plus grosses qu’une tête d’allumette.' },
      },
    ],
  },
  local: {
    titre: 'La Queue-en-Brie au quotidien : sous-sols, hiver et commerces de quartier',
    paras: [
      'La commune connaît un climat océanique altéré, avec un **hiver froid**, selon la typologie de Météo-France reprise par Wikipédia. Cela compte pour les cafards : d’après l’université Rutgers, les jeunes blattes germaniques ne deviennent plus adultes **sous 15 °C** ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)). Un garage non chauffé ou un abri de jardin freine donc l’espèce des cuisines. Une cuisine chauffée, elle, reste au-dessus : une colonie logée derrière le four peut y passer la saison.',
      'Le **sous-sol** mérite une visite à part. Chaudière, ballon d’eau chaude, lave-linge, évacuation de sol : chaleur et humidité y sont réunies. Une évacuation jamais utilisée finit par sécher, et son siphon ne bloque plus rien de ce qui remonte du réseau. Verser un seau d’eau dans chaque évacuation oubliée, une fois par semaine, ferme une route à la blatte orientale ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'Les commerces se regroupent au **centre commercial du Morbras**, dans le centre-ville où la mairie a été transférée en 1975, et au **centre commercial Pince-Vent**. Un commerce alimentaire reçoit des cartons chaque jour, et une oothèque collée sous un rabat suffit à lancer une colonie dans une réserve. Ouvrir et vider les colis dès la livraison, puis les sortir le soir, reste une prévention simple pour un commerçant. La commune compte aussi **deux hôtels** et **106 chambres** (Insee) : offices, cuisines et locaux de service s’y inspectent à part des chambres.',
      'L’activité ne s’arrête pas aux boutiques : la zone industrielle de la **Croix Saint-Nicolas**, la zone d’activités de la **RN 4** et celle du **Chemin de la Montagne** accueillent ateliers, entrepôts et bureaux. Une salle de pause avec micro-ondes et cafetière, un coin où s’empilent les cartons : c’est là que les blattes prennent pied dans un local professionnel. Nous y intervenons en dehors des heures de travail, pour ne pas gêner l’activité.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à La Queue-en-Brie (94510) : comment se déroule notre passage',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Un cliché de l’insecte, des traces qu’il laisse (des grains noirs le long des plinthes) ou d’une capsule d’œufs, et l’espèce est en général reconnue avant même que nous prenions la route. Un appartement T1 ou T2 démarre **à 120 € TTC** ; une maison est chiffrée gratuitement, sur devis écrit ([prix cafards](/tarifs/cafards)).' },
      { t: 'L’inspection de toute la maison', x: 'Dans un pavillon, le technicien ne s’arrête pas à la cuisine : sous-sol, chaufferie, buanderie, salle de bains de l’étage, vide sanitaire s’il est accessible. Lampe et miroir en main, il cherche déjections, mues et étuis d’œufs, qui trahissent un foyer, et note les passages de tuyaux à reboucher.' },
      { t: 'Le traitement ciblé', x: 'Gel appât professionnel en microgouttes sur les trajets des blattes ; insecticide professionnel en pulvérisation ciblée par un technicien **Certibiocide** quand l’infestation est forte ou que la blatte orientale occupe un sous-sol ; **vapeur sèche** sur les joints et le dos des appareils, là où l’on préfère ne rien déposer.' },
      { t: 'Le suivi et la garantie', x: 'Une capsule pondue avant notre venue peut libérer des nymphes quelques semaines plus tard. C’est pourquoi un contrôle est prévu, avec un complément si besoin, dans les conditions inscrites au devis. Douze mois de **garantie**, et un document écrit à présenter à un propriétaire, à un occupant ou à un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à La Queue-en-Brie (94510) : cinq situations types',
    cas: [
      { t: 'Le gros cafard noir près de la chaudière', x: 'Imaginons un insecte sombre et lent, au pied de la chaudière ou près de l’évacuation de la buanderie : tout désigne la **blatte orientale**, arrivée par le réseau ou le vide sanitaire. Le traitement vise le niveau bas et les salles d’eau ; chaque siphon est vérifié, chaque traversée de canalisation notée.' },
      { t: 'De petits cafards juste après l’emménagement', x: 'Exemple type : vous venez d’acheter ou de louer une maison, et de petites blattes claires sortent la nuit dans la cuisine. Elles ont pu voyager dans vos cartons, ou dater de l’occupant précédent. Gel posé autour de l’électroménager, cartons vidés et sortis, contrôle quelques semaines plus tard : inutile de vider toute la maison.' },
      { t: 'La colonie qui monte jusqu’à l’étage', x: 'Quand des blattes apparaissent dans la salle de bains de l’étage, voire dans une chambre, la colonie est grande et suit les canalisations. Nous traitons la cuisine en priorité, puis les autres pièces d’eau, et vous indiquons quels coffrages ouvrir pour atteindre les foyers cachés ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
      { t: 'Un commerce du centre-ville ou de Pince-Vent', x: 'Réserve, plonge, vitrine réfrigérée : un commerce alimentaire réunit chaleur, eau et nourriture. Intervention tôt le matin ou une fois le rideau baissé, plan de lutte, registre des interventions et attestation à présenter en cas de contrôle ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'La salle de pause d’un atelier', x: 'À la Croix Saint-Nicolas ou le long de la RN 4, une kitchenette d’entreprise et quelques cartons stockés suffisent à installer des blattes. Intervention hors des heures de travail, traitement de la salle de pause et du coin des cartons, conseils pour contrôler les marchandises à leur arrivée.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à La Queue-en-Brie : propriétaire occupant, bailleur ou locataire, qui paie ?',
    paras: [
      'En 2023, l’Insee compte **66,4 %** de propriétaires parmi les résidences principales de La Queue-en-Brie et **32,4 %** de locataires, dont **23,8 %** en logement HLM. Le propriétaire occupant décide du traitement et le paie. Notre devis, établi avant l’intervention, précise les pièces concernées et la méthode retenue.',
      'Côté location, maison comme appartement, l’article 6 de la loi du 6 juillet 1989 prévoit un bien remis au locataire **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes déjà là le jour de la remise des clés relèvent donc, en principe, du propriétaire. En cours de bail, une infestation liée à l’usage du logement peut revenir au locataire. Dans les deux cas, prévenez d’abord par un écrit daté, photos jointes ; si le désaccord dure, l’**ADIL** vous informe et un **conciliateur de justice** aide à s’entendre, sans trancher.',
      'Si vous habitez une résidence, les **parties communes** (caves, local à poubelles, gaines) relèvent du syndic ou du gestionnaire, et le coût de leur désinsectisation peut être refacturé aux locataires au titre des **charges récupérables** (service-public.fr). Notre compte rendu liste les accès découverts, un argument utile pour réclamer un traitement d’ensemble ([qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien facturez-vous pour les cafards à La Queue-en-Brie ?', a: 'Un T1 ou un T2 démarre **à 120 € TTC**. Une maison se chiffre sur devis gratuit, selon le nombre de niveaux, la présence d’un sous-sol et l’espèce en cause. Le prix est fixé avant notre venue, sur photo ou par téléphone ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Cafards dans la cuisine un dimanche soir : venez-vous en urgence à La Queue-en-Brie ?', a: 'Oui, tous les jours, dimanche compris. Un dimanche ou une soirée sont facturés comme un mardi matin. Un appel au **07 68 07 72 19**, et vous avez un horaire et un montant avant notre départ.' },
    { q: 'Ma maison a un sous-sol : est-ce là que se cachent les cafards ?', a: 'C’est possible, surtout si l’insecte est gros et noir : la **blatte orientale** vit dans les caves et les canalisations. La petite germanique peut aussi s’y loger, près d’une chaudière ou d’un ballon d’eau chaude. Remplissez les siphons délaissés, fermez les jours autour des conduites, puis faites inspecter la pièce avant de traiter la cuisine.' },
    { q: 'J’habite en lisière de la forêt de Notre-Dame : les cafards viennent-ils des bois ?', a: 'Pas ceux qui colonisent une cuisine. L’espèce germanique n’a pas de vie en plein air, et l’orientale circule par les réseaux et les sous-sols. Un insecte brun trouvé sur la terrasse peut très bien appartenir à une autre espèce : envoyez-nous une photo avant de traiter quoi que ce soit.' },
    { q: 'J’habite une vieille maison briarde au bord du Morbras : la cave doit-elle être traitée ?', a: 'Dès lors que les insectes aperçus sont gros et foncés, oui. Le technicien y descend en premier, puis remonte vers les salles d’eau. Le produit va surtout là, bien plus que dans les placards de la cuisine.' },
    { q: 'Un vide sanitaire peut-il abriter des cafards ?', a: 'Oui, en particulier la blatte orientale, à l’aise dans un espace sombre et humide relié aux canalisations. S’il est accessible, nous l’inspectons et le traitons ; sinon, nous traitons les points où il communique avec la maison : trappe, gaines, traversées de tuyaux.' },
    { q: 'Je tiens un commerce au centre commercial du Morbras ou à Pince-Vent : quelles obligations ?', a: 'Toute entreprise qui manipule des denrées doit, selon le règlement (CE) n° 852/2004, disposer de procédures contre les nuisibles. Concrètement : un plan écrit, des visites en dehors des horaires d’accueil, un cahier où chaque passage est consigné, et un justificatif à montrer à l’inspecteur.' },
    { q: 'Intervenez-vous dans les zones d’activités de la Croix Saint-Nicolas et de la RN 4 ?', a: 'Oui, pour les bureaux, les commerces et les salles de pause de ces zones, comme au Chemin de la Montagne. Nous regardons d’abord le coin repas, puis les cartons stockés, hors des heures de travail, et remettons un compte rendu écrit. Pour un grand volume de stockage, décrivez-nous le site : le devis se fait au cas par cas.' },
    { q: 'L’hiver caudacien suffit-il à éliminer les cafards du garage ?', a: 'Non. L’université Rutgers indique qu’en dessous de 15 °C les nymphes de germanique n’arrivent plus au stade adulte : le garage froid ralentit bien l’espèce, mais elle se réfugie dans la cuisine ou la chaufferie, où il fait bon de novembre à mars.' },
    { q: 'J’ai acheté une maison à La Queue-en-Brie et je découvre des cafards : que faire ?', a: 'Faites identifier l’espèce et l’étendue de l’infestation tout de suite, avant d’emménager si possible : une maison vide se traite plus facilement, sans meubles ni cartons à déplacer. Gardez photos et dates ; notre attestation décrit ce que nous avons constaté.' },
    { q: 'Petit cafard clair ou gros cafard sombre : le traitement est-il le même ?', a: 'Non. Le petit blond rayé (13 à 16 mm), c’est la germanique : on la vise au gel, autour de l’électroménager. Le gros noir et lent (18 à 29 mm), c’est l’orientale : on s’occupe alors du sous-sol, des évacuations et des conduites.' },
    { q: 'Quand verrai-je la différence après votre passage ?', a: 'Une semaine au minimum, d’après l’université de Californie, avant que le gel fasse reculer franchement les blattes ; le résultat final se juge au bout de quelques semaines. Pendant ce temps, quelques individus sortent : ils viennent consommer l’appât, ce qui est le but.' },
    { q: 'Un aérosol du supermarché peut-il dépanner d’ici là ?', a: 'Non, c’est contre-productif : l’insecticide en spray repousse les blattes au fond des cloisons ou au sous-sol, et le dépôt qu’il laisse les détourne du gel. Si un spray ou un fumigène a déjà servi, signalez-le, nous adapterons les emplacements ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Un petit objet brun et strié traîne dans le tiroir à couverts : qu’est-ce que c’est ?', a: 'Très probablement une **oothèque**. Prenez-la en photo, puis enfermez-la dans un sachet que vous jetez dehors. Sa présence montre qu’une femelle a pondu dans la cuisine : la colonie se renouvelle sur place.' },
    { q: 'Des blattes dans la cuisine, est-ce un risque pour la santé ?', a: 'Elles peuvent en poser un. Les blattes vont et viennent entre siphons, poubelle et vaisselle. Ce qu’elles laissent derrière elles (excréments, mues) renferme des **allergènes** capables d’aggraver un asthme, surtout quand une personne du foyer y est sujette. Mieux vaut ne pas tarder.' },
    { q: 'Devrons-nous sortir de la maison le temps du traitement ?', a: 'Pas avec le gel seul, qui se pose en votre présence. Si une pulvérisation est nécessaire, prévoyez une absence de quelques heures puis une bonne aération, a fortiori avec un nourrisson, une grossesse en cours ou un animal. La durée exacte dépend du produit : le technicien vous la précise.' },
    { q: 'Pouvez-vous intervenir sans insecticide ?', a: 'En partie : la **vapeur sèche**, envoyée à haute température, tue insectes et capsules dans tout recoin que la buse atteint. Contre une colonie retranchée derrière un coffrage ou dans un vide sanitaire, elle montre ses limites, et nous préférons vous le dire avant.' },
    { q: 'Que couvre votre garantie à La Queue-en-Brie ?', a: 'Douze mois sur les pièces traitées. Une blatte revue dans ce délai, et le technicien revient faire le point puis traite de nouveau. En contrepartie : denrées à l’abri, évacuations remplies, aucun aérosol sur l’appât, et un signalement rapide.' },
    { q: 'Quelles communes autour de La Queue-en-Brie couvrez-vous ?', a: 'Plusieurs communes qui la bordent : [Ormesson-sur-Marne](/cafards/ormesson-sur-marne), [Chennevières-sur-Marne](/cafards/chennevieres-sur-marne), [Le Plessis-Trévise](/cafards/le-plessis-trevise), [Noiseau](/cafards/noiseau), [Sucy-en-Brie](/cafards/sucy-en-brie), [Santeny](/cafards/santeny) et [Pontault-Combault](/cafards/pontault-combault), plus le reste du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment recevoir un devis rapidement ?', a: 'Un message WhatsApp avec une image, ou un coup de fil au **07 68 07 72 19**. Dites-nous si c’est une maison, combien elle a de niveaux et s’il y a un sous-sol : l’estimation écrite suit, gratuite, et vous n’êtes engagé à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à La Queue-en-Brie (94510) : 7 repères',
      points: [
        '**Prix** : un T1 ou un T2 à partir de 120 € TTC ; pavillon, boutique ou bureau chiffrés gratuitement ([détail des prix](/tarifs/cafards)).',
        '**Deux ennemis** : la germanique au rez-de-chaussée près de l’électroménager, l’orientale au sous-sol et dans le bâti ancien.',
        '**Toute la maison** est inspectée : sous-sol, chaufferie, buanderie, pièces d’eau de l’étage, vide sanitaire accessible.',
        '**Méthodes** : appât en gel en premier recours, insecticide pulvérisé au cas par cas, vapeur là où l’on veut éviter tout dépôt.',
        '**Siphons et traversées de tuyaux** remis en eau ou rebouchés pour fermer la route aux blattes du réseau.',
        '**Garantie 1 an** et attestation pour un bailleur, un locataire ou un contrôle d’hygiène.',
        '**Disponibilité** : tous les jours, en soirée comme le dimanche, sans majoration.',
      ],
    },
    barometre: 'Mesures des blattes, ponte, rôle de la température, rythme d’action de l’appât : ces repères viennent d’universités, de Wikipédia et de textes officiels ; les chiffres de logement, de l’Insee. Pour creuser, voir [les remèdes maison et leurs limites](/blog/cafards-remedes-maison-acide-borique-bicarbonate) ou notre dossier [cafards et blattes en Île-de-France](/services/cafards-blattes).',
    interventionNote: 'Un peu plus bas, des clichés pris pendant nos chantiers en cuisine. Pour comprendre d’où viennent vos cafards : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    methodes: {
      titre: 'Gel, pulvérisation ou vapeur : les traitements contre les cafards à La Queue-en-Brie',
      intro: 'Cuisine de pavillon, chaufferie enterrée, arrière-boutique du centre : chaque lieu appelle sa réponse, que le technicien justifie avant de sortir son matériel.',
      items: [
        { t: 'Le gel appât professionnel', x: 'Quelques points de gel sur les passages suffisent : la blatte s’en nourrit, retourne dans sa fissure et y contamine ses voisines. Selon l’université de Californie, les appâts font mieux que les sprays ([pourquoi le gel du commerce échoue](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation ciblée', x: 'Pour les colonies importantes ou un sous-sol tenu par l’espèce orientale. Un technicien **Certibiocide** traite les bas de murs, les gaines et le pourtour des canalisations avec un produit à effet rémanent ; les surfaces alimentaires sont épargnées.' },
        { t: 'La vapeur sèche', x: 'Un jet à haute température, presque sans eau, qui détruit adultes et capsules au fond des joints, sous la plaque de cuisson ou derrière la machine à laver. Elle a sa place près de la nourriture et chez ceux qui veulent réduire la chimie.' },
        { t: 'Le colmatage et les siphons', x: 'Dans une maison, la blatte orientale remonte par le réseau : siphon sec, trou autour d’une évacuation, trappe de vide sanitaire mal fermée. Nous repérons ces passages et vous disons comment les fermer, pour que le traitement tienne dans le temps.' },
        { t: 'Les fausses bonnes idées', x: 'Sprays et diffuseurs vendus en grande surface font fuir les insectes vers des recoins inaccessibles et gâchent l’appât. La colonie se déplace au lieu de disparaître ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à La Queue-en-Brie',
      items: [
        { t: 'Un montant annoncé', x: 'À partir de 120 € TTC pour un T1 ou un T2 ; pour une maison ou une boutique, chiffrage gratuit d’après vos images.' },
        { t: 'Le bon insecte, la bonne pièce', x: 'L’une loge près du frigo, l’autre près de la chaudière : une erreur d’identification, et l’on traite l’étage qui n’en a pas besoin.' },
        { t: 'Une visite de toute la maison', x: 'Du sous-sol aux pièces d’eau de l’étage, parce qu’une colonie de pavillon circule le long des canalisations.' },
        { t: 'Des produits professionnels', x: 'Équipe titulaire du **Certibiocide**, produits autorisés en France, appât placé là où ni un enfant ni un chien ne peut l’atteindre.' },
        { t: 'Un document écrit', x: 'Ce qui a été traité, par où passaient les insectes, ce qu’il reste à faire : un document utile face à un bailleur ou lors d’une inspection.' },
        { t: 'Des horaires larges', x: 'Soirs et week-ends au même tarif, pour un particulier comme pour un commerce qui ne peut pas fermer en journée.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à La Queue-en-Brie : ce qu’il faut faire, ce qu’il faut éviter',
      faire: [
        'Transvaser **farine, biscuits, riz et nourriture du chien** dans des bocaux qui ferment.',
        'Remplir d’eau les **évacuations** oubliées du sous-sol et de la buanderie.',
        'Ne laisser **ni vaisselle ni gamelle** dehors la nuit.',
        'Dégager l’accès à l’**évier**, à l’arrière du réfrigérateur et à la chaudière.',
        'Garder en image un **insecte**, des traces ou une capsule, pour nous les montrer.',
      ],
      eviter: [
        'Vaporiser un **insecticide** de grande surface, même un peu.',
        'Frotter à l’eau savonneuse plinthes et meubles bas **la veille**.',
        'Descendre un appareil infesté **au sous-sol** ou au garage.',
        'Garder des **cartons** vides empilés dans la buanderie.',
        'Compter sur **l’hiver** : la maison chauffée protège la colonie.',
      ],
      note: 'Bicarbonate, acide borique, huiles : ce qu’ils valent vraiment est expliqué dans [remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'Appartement ou maison à étage, sous-sol ou non, germanique ou orientale, quelques individus ou une colonie : à La Queue-en-Brie, ces éléments font le prix, que nous vous communiquons avant de nous déplacer.',
    garantie: {
      titre: 'Retour des cafards à La Queue-en-Brie : ce que prévoit notre garantie',
      paras: [
        'Devant une réapparition, nous cherchons d’abord la cause. Dans une maison caudacienne, on pense à un **siphon redevenu sec**, une traversée de tuyau restée ouverte vers le vide sanitaire, ou un nouveau carton infesté ; parfois une oothèque éclose après le passage ou un spray utilisé par-dessus le gel.',
        'Durant les **douze mois** qui suivent, une blatte revue dans une pièce traitée suffit pour que nous revenions constater et retraiter. Lorsque l’origine se trouve hors de chez vous, chez un voisin ou dans une cave commune, notre rapport sert de pièce pour réclamer une action au responsable.',
      ],
    },
    pros: {
      titre: 'Commerces et entreprises de La Queue-en-Brie : un suivi contre les blattes',
      intro: 'Boulangerie, épicerie ou cuisine de restaurant : le droit européen de l’hygiène alimentaire fait de la maîtrise des nuisibles une obligation pour les exploitants.',
      items: [
        { t: 'Commerces alimentaires', x: 'Au centre commercial du Morbras comme à Pince-Vent : vérification des stocks et des arrivages, appât près des compresseurs, passages réguliers selon le volume vendu.' },
        { t: 'Restauration', x: 'Plonge, piano, groupes froids : traitement entre deux services, plan écrit, cahier de suivi et justificatif pour l’inspection.' },
        { t: 'Bureaux et hôtels', x: 'Croix Saint-Nicolas, RN 4, Chemin de la Montagne : salle de pause et coin café traités hors des heures de travail ; en hôtel, office et cuisine d’abord, puis les chambres signalées.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement entre deux locations, attestation à remettre au locataire, conseils pour éviter un retour par les canalisations.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder sa maison sans cafards à La Queue-en-Brie',
      items: [
        { t: 'Les siphons', x: 'Un verre d’eau hebdomadaire dans les bondes du sous-sol et de la chambre d’amis : la garde d’eau fait barrage à l’espèce orientale.' },
        { t: 'Les traversées de tuyaux', x: 'Mastic ou plaque autour des canalisations sous l’évier et au plafond du sous-sol : ce sont des passages tout trouvés.' },
        { t: 'La cuisine', x: 'Bocaux bien clos, croquettes rangées avant d’aller se coucher, plan de travail essuyé, dessous du four aspiré de temps en temps.' },
        { t: 'Les arrivées', x: 'Cartons ouverts et vidés dehors ou au garage, électroménager d’occasion inspecté à la lampe avant d’entrer dans la cuisine.' },
        { t: 'La surveillance', x: 'Deux plaques engluées, l’une au dos du frigo, l’autre contre la chaudière : la moindre récidive s’y lit en quelques jours.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à La Queue-en-Brie (94510) : un exterminateur 7j/7',
      paras: [
        'Des cafards en plein jour dans la cuisine, une réserve de commerce envahie à la veille d’un contrôle, des blattes dans la chambre d’un nourrisson : ce sont des **urgences** que notre société de désinsectisation fait passer en tête de planning, week-end compris.',
        'Une image par WhatsApp ou un appel au **07 68 07 72 19**, et vous savez quand nous arrivons et combien coûtera le traitement. Le traitement commence dès le premier passage : notre **exterminateur de cafards** vient équipé de gel, de pulvérisateur et de vapeur.',
      ],
    },
    mairieNote: 'À La Queue-en-Brie, les cafards d’une maison relèvent de son propriétaire ou de son occupant. Pour des parties communes négligées dans une résidence, adressez-vous d’abord au syndic ou au gestionnaire ; faute de réaction, et si l’hygiène de l’immeuble se dégrade, le service municipal compétent peut être alerté.',
  },
}

export default fiche
