import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris au Kremlin-Bicêtre (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/le-kremlin-bicetre.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94043', 'Le Kremlin-Bicêtre')
const WIKI = wiki('Le Kremlin-Bicêtre', 'sous-sol et carrières, occupation des sols, logement, avenue de Fontainebleau, hôpital, fort, parc Pinel, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Immeubles de rapport le long de l’ancienne nationale 7, caves creusées dans un sous-sol de calcaire, résidences sociales, maisons basses des lotissements : au Kremlin-Bicêtre, la souris domestique se loge dans une ville construite à 90 %. Nous suivons ses traces jusqu’au gîte, la piégeons là où elle circule et murons ses accès.',
  societe: {
    titre: 'Société de dératisation au Kremlin-Bicêtre (94270) : 1,54 km² de bâti serré où la souris va d’immeuble en immeuble',
    paras: [
      'Le Kremlin-Bicêtre loge **24 110 habitants** sur **1,54 km²**, soit **15 647 habitants au km²** d’après l’Insee. Collée à Paris à hauteur de la porte d’Italie, la commune n’avait en 2017 ni terre agricole ni bois : **90,12 %** de son sol étaient bâtis, selon Wikipédia. Les appartements forment **93,6 %** des logements, les maisons **5,5 %**. Pour un petit rongeur, une telle ville ressemble à un seul bâtiment géant : caves mitoyennes, colonnes d’eau communes, gaines qui grimpent d’étage en étage, cuisines dos à dos.',
      'Sous ces immeubles, le sol a été exploité. Le calcaire lutétien en a été tiré pour bâtir, et l’on comptait au XIXe siècle des carrières de calcaire grossier, souterraines ou à ciel ouvert, sur les coteaux de la Bièvre, et des carrières d’argile dans la vallée (Wikipédia). La souris se contente d’une fente de **6 mm**, d’un peu de papier et de quelques miettes ; boire ne lui est même pas nécessaire, l’humidité de sa nourriture y pourvoit (université de Californie). Voilà pourquoi notre **société de dératisation** cherche d’abord le gîte, le trajet et la source de nourriture, avant de décider du traitement.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice**, sept jours sur sept, tard le soir comme le samedi ou le dimanche. Des crottes bien plus longues que 6 mm désignent un rat : place alors à la [dératisation au Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre). Des piqûres sans explication relèvent plutôt des [puces au Kremlin-Bicêtre](/puces/le-kremlin-bicetre), et un logement saturé d’objets, où chaque pile devient une cachette, passe d’abord par un [nettoyage Diogène au Kremlin-Bicêtre](/nettoyage-diogene/le-kremlin-bicetre).',
    ],
  },
  chiffres: [
    { valeur: '15 647 hab/km²', texte: 'au Kremlin-Bicêtre selon l’Insee : sur un territoire aussi resserré, chaque cave touche sa voisine et chaque gaine dessert plusieurs foyers, ce qui donne au rongeur des couloirs abrités d’un logement à l’autre.', source: GEO },
    { valeur: '93,6 %', texte: 'd’appartements parmi les logements de la ville (Wikipédia, 2020) : un traitement limité à la cuisine ne suffit pas, le sous-sol commun et ses gaines en font partie.', source: WIKI },
    { valeur: '18 à 21 jours', texte: 'de gestation, puis une maturité atteinte vers 5 ou 6 semaines et jusqu’à 10 portées par an, d’après l’université de Californie : un hiver sans traitement suffit à fonder une colonie.', source: UC_IPM_SOURIS },
    { valeur: '40 sorties', texte: 'quotidiennes au maximum, concentrées autour du crépuscule et du petit matin, relève l’université du Nebraska : on entend la souris gratter le soir sans jamais la croiser en plein jour.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris au Kremlin-Bicêtre : de l’ex-nationale 7 au parc Pinel, cinq secteurs et leurs points faibles',
    intro: 'La commune est petite, mais son bâti change d’un îlot à l’autre. Côté souris, nous distinguons cinq secteurs : le **centre** de la mairie et de l’**avenue de Fontainebleau**, le domaine de l’**hôpital Bicêtre** et la **ligne 14**, le **parc Pinel**, les **lotissements** de maisons basses, et les **résidences sociales** au voisinage des grandes emprises, fort et voies rapides.',
    zones: [
      {
        nom: 'Le centre : la mairie de 1903 et l’avenue de Fontainebleau',
        texte: 'L’ancienne **route nationale 7**, aujourd’hui D7, pénètre dans la commune par le nord sous le nom d’**avenue de Fontainebleau**. Au XIXe siècle s’y alignaient dépôts de tramways et d’omnibus et **immeubles de rapport**, et un marché important s’y tenait, rapporte Wikipédia ; la **mairie** date de **1903**. Dans ce bâti ancien, la souris vit au sous-sol et gagne la cuisine d’un restaurant par un plancher disjoint, la réserve d’une épicerie par le fourreau d’une canalisation. Chez un commerçant, le traitement se déroule avant le lever du rideau ou après la fermeture, chaque poste portant un numéro reporté au registre.',
        photo: photoVille('le-kremlin-bicetre', 'mairie-1903.jpg', 'La mairie du Kremlin-Bicêtre', 'La **mairie du Kremlin-Bicêtre**, construite en 1903 : dans les immeubles anciens du centre, le rongeur s’installe au sous-sol, puis monte vers les cuisines par les colonnes montantes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Kremlin_Bic%C3%AAtre_1.jpg'),
      },
      {
        nom: 'L’hôpital Bicêtre et la station de la ligne 14',
        texte: 'Le passé de la commune tient à son domaine hospitalier. Sur les ruines d’un château rasées en **1632** s’élève un hôpital pour militaires blessés, devenu tour à tour hospice, prison d’État et asile, avant le **centre hospitalier** actuel, qui héberge une faculté de médecine et un institut de formation en soins infirmiers (Wikipédia). La station **Hôpital Bicêtre** de la **ligne 14** dessert aujourd’hui ses abords. Dans un studio du secteur, la souris passe en général par le caisson de la kitchenette, le dessous de l’évier ou la gaine de la colonne d’eau : nous démontons ces habillages en premier.',
        photo: photoVille('le-kremlin-bicetre', 'station-hopital-bicetre.jpg', 'La station Hôpital Bicêtre de la ligne 14 au Kremlin-Bicêtre', 'La **station Hôpital Bicêtre**, sur la ligne 14 : dans un petit logement du secteur, le caisson d’une kitchenette suffit pour abriter un nid.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Station_H%C3%B4pital_Bic%C3%AAtre_M%C3%A9tro_Paris_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2024-06-26_-_1.jpg'),
      },
      {
        nom: 'Le parc Pinel, seul grand espace vert',
        texte: 'Wikipédia relève que la commune dispose d’assez peu d’espaces verts au regard de sa population, et que le **parc Pinel** est le seul d’une surface importante. Pour la souris domestique, un parc sert surtout de garde-manger d’appoint : graines, restes de goûter, corbeilles. Son abri reste le bâtiment le plus proche, local de rangement, loge, cave ou rez-de-chaussée. Quand des crottes apparaissent dans un local en bordure d’un espace vert, nous plaçons les pièges entre l’extérieur et le bâti, puis ajustons bas de portes et grilles de ventilation.',
        photo: photoVille('le-kremlin-bicetre', 'parc-pinel-2.jpg', 'Une allée du parc Pinel sous la neige au Kremlin-Bicêtre', 'Une **allée du parc Pinel** sous la neige : moins d’un an d’espérance de vie au grand air pour une souris, deux ou trois ans à l’intérieur, d’où l’intérêt de portes qui ferment bien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Pinel_Kremlin_Bic%C3%AAtre_3.jpg'),
      },
      {
        nom: 'Les lotissements et leurs maisons basses',
        texte: 'Entre l’avenue et l’hospice s’est développé dès le XIXe siècle un **habitat pavillonnaire**, et plusieurs **lotissements** ont été bâtis à partir des années 1920 (Wikipédia). Des rues y rappellent la Révolution, comme la **rue Danton**, ou la Commune, comme la **rue Delescluze**. Les maisons ne pèsent que **5,5 %** des logements, mais chacune multiplie les accès : sous-sol, garage, soupirail, courette, combles. Le rongeur se faufile sous un portail dont le bas s’est relevé, par une grille d’aération fendue ou au pied d’un mur au joint creusé. Avant tout traitement, le technicien examine chaque niveau, du soupirail jusqu’aux combles.',
        photo: photoVille('le-kremlin-bicetre', 'lotissement-danton.jpg', 'Maisons basses en enfilade avec balcon en béton, volets métalliques bleus et portail bleu, rue Danton au Kremlin-Bicêtre', 'Les maisons basses du **lotissement de la rue Danton** : seuil du portail, coffres de volets et grilles de façade sont les premiers points vérifiés lors de notre visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lotissement_33_Rue_Danton_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2023-08-24_-_1.jpg'),
      },
      {
        nom: 'Les résidences sociales et les grandes emprises',
        texte: 'Le **fort de Bicêtre**, élevé entre **1841 et 1845**, le **boulevard périphérique** et l’**A6b** découpent la ville en larges emprises (Wikipédia). Après la Première Guerre mondiale, un habitat précaire s’étendait sur la zone des fortifications ; la commune encourage alors, dès les années 1920, la construction de **logements sociaux**, qui forment aujourd’hui **31,2 %** des résidences principales. En résidence, la souris niche au sous-sol, dans le local des ordures ou une gaine technique, et rend visite à plusieurs logements de la même cage. Bailleur ou syndic commandent alors un traitement qui englobe parties communes et appartements touchés.',
        photo: photoVille('le-kremlin-bicetre', 'fort-2.jpg', 'Les remparts du fort de Bicêtre', 'Les **remparts du fort de Bicêtre**, bâti entre 1841 et 1845 : dans une maçonnerie ancienne, un joint creusé de 6 mm au ras du sol forme déjà un passage pour le rongeur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Bic%C3%AAtre_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-10-24_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Repérer une souris au Kremlin-Bicêtre : le rongeur et ses signes en 4 images',
    intro: 'Le rongeur se montre peu : il circule surtout entre la tombée du jour et l’aube (université du Nebraska). Ce sont donc ses traces qui le trahissent, dans un appartement de l’avenue comme dans une maison basse. Mettez-les en regard de ces quatre images, puis adressez-nous votre cliché par WhatsApp : le devis est gratuit.',
    items: [
      {
        nom: 'Mus musculus, la souris domestique',
        texte: 'De la truffe au bout de la queue, **13 à 18 cm**, dont **7,5 à 10 cm** pour la seule queue, et un poids compris entre **11 et 30 grammes** (université de Californie, Wikipédia). Capable d’un bond d’**environ 25 cm** (université du Nebraska), elle franchit une marche ou le rebord d’un bac à légumes. Un jeune rat peut prêter à confusion : voyez [comment distinguer un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique**, petite et vive : au Kremlin-Bicêtre, on la surprend le soir au ras d’une plinthe, entre la cuisinière et le réfrigérateur.' },
      },
      {
        nom: 'Des crottes de quelques millimètres',
        texte: 'Une seule souris dépose de **50 à 75 crottes** en vingt-quatre heures, chacune de **3 à 6 mm** (université du Nebraska), en traînée le long des plinthes, dans les tiroirs ou derrière la poubelle. Pas de balai ni d’aspirateur : Santé publique France classe ce rongeur parmi les réservoirs de la **leptospirose**, et l’université de Californie y ajoute la **salmonellose** et la **chorioméningite lymphocytaire**. Comparer avec celles du rat : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces de monnaie : un cliché pris ainsi au Kremlin-Bicêtre nous permet d’identifier le rongeur sans nous déplacer.' },
      },
      {
        nom: 'Provisions percées et nid de charpie',
        texte: 'Paquet de pâtes troué, croquettes entamées, essuie-tout effiloché, **odeur musquée** quand on ouvre un meuble bas : la souris grignote et stocke. Son nid, une pelote de papier, d’isolant ou d’étoffe réduits en charpie, se loge derrière la plinthe d’un meuble de cuisine, contre l’isolant d’un doublage ou dans un vieux carton de cave. Si vous l’entendez sans la voir : [souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au fond d’un placard**, contre la paroi : dans un immeuble ancien du Kremlin-Bicêtre, nous ouvrons aussi les caissons de tuyaux et le dessous de l’évier.' },
      },
      {
        nom: 'Les ouvertures à partir de 6 mm',
        texte: 'Jour autour d’un tuyau de gaz, trou de cheville, fourreau électrique ouvert, bas de porte de cave, joint de pierre creusé : à partir de **6 mm**, le passage est possible (université de Californie). Pour l’obturer durablement, l’université du Nebraska cite le **mortier**, le **cuivre tressé**, la **laine d’inox** et la **grille à mailles de 6 mm**. Tous les accès possibles : [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris tapie dans une fente** de maçonnerie : sur les murs anciens du Kremlin-Bicêtre, un joint dégradé au ras du sol mène tout droit à la cave.' },
      },
    ],
  },
  local: {
    titre: 'Le Kremlin-Bicêtre côté souris : sous-sol creusé, ville de locataires, flux de la porte d’Italie',
    paras: [
      'Le sous-sol de la commune garde la trace de son histoire : calcaire lutétien exploité pour la construction, terrains gypsifères qui affleurent par endroits, anciennes carrières sur les coteaux de la Bièvre (Wikipédia). Au-dessus, les caves des immeubles accumulent cartons de déménagement, vieux journaux et sacs de vêtements, soit exactement les fibres qu’une souris déchiquette pour son nid. Débarrasser la cave et ranger ce qui reste dans des bacs à couvercle posés sur étagères fait partie du traitement, comme les pièges eux-mêmes.',
      'La ville est aussi une ville de locataires : **28,2 %** des habitants seulement possèdent leur logement, contre 44,8 % à l’échelle du Val-de-Marne, et **9 %** des logements étaient vacants en 2020 (Wikipédia). Un appartement inoccupé, c’est une cuisine que nul n’ouvre durant des semaines : la souris y bâtit son nid sans être dérangée, puis rayonne vers les logements voisins.',
      'Le climat, océanique altéré avec un hiver froid selon Météo-France, donne toute sa valeur à un abri chauffé : au grand air, la souris domestique dépasse rarement un an, alors qu’à l’intérieur elle peut atteindre deux ou trois ans (Wikipédia). À l’abri, ses portées s’enchaînent, **5 à 10** par an de cinq ou six petits, après **18 à 21 jours** de gestation, et les jeunes se reproduisent dès **5 ou 6 semaines** (université de Californie). Quelques crottes aperçues à l’automne peuvent ainsi annoncer, faute de traitement, une colonie entière à la sortie de l’hiver.',
      'Enfin, la ville vit au rythme de la porte d’Italie : métro **7** à la station Le Kremlin-Bicêtre, **ligne 14** à Hôpital Bicêtre, sept lignes de bus dont la navette circulaire **v6**, deux lignes Noctilien, le tramway **T3a** à la porte d’Italie et le RER B tout proche, à Gentilly (Wikipédia). Ce trafic charrie colis, livraisons et emballages qui transitent par les réserves et les halls. Pour un commerçant, déballer les cartons hors de la réserve, sortir les emballages chaque soir et poser un bas de porte à brosse sur l’entrée de service prive la souris de cachettes et d’accès.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris au Kremlin-Bicêtre (94270) : quatre étapes, de la photo au colmatage',
    etapes: [
      { t: 'Un premier avis sur photo', x: 'Une crotte photographiée près d’une pièce, un emballage rongé ou l’animal lui-même, envoyés sur WhatsApp, ou un appel au **07 68 07 72 19** : nous identifions le rongeur et fixons le prix sans venir. Un appartement se traite **dès 120 € TTC** ; maison, commerce ou parties communes font l’objet d’un devis gratuit ([tarifs de la dératisation](/tarifs/deratisation)).' },
      { t: 'L’inspection à la lampe', x: 'Le technicien remonte la piste des crottes : socles de cuisine, dessous d’évier, caissons de colonnes, plinthes, placard de chaudière, puis cave et local technique en immeuble, garage et sous-sol en maison. Il consigne l’emplacement de toute brèche d’au moins 6 mm pour le colmatage final.' },
      { t: 'La pose sur les trajets', x: 'Pièges mécaniques ou connectés installés en duo, un duo tous les **3 mètres** au maximum selon l’université de Californie ; plaques engluées couchées le long des murs ; **postes d’appâtage sécurisés** sous clé, chargés d’un biocide professionnel qui agit sur plusieurs jours. Enfants ou animaux à la maison : le [piège multicapture Ekomille](/services/deratisation-ecologique) fonctionne sans raticide.' },
      { t: 'Fermer, contrôler, attester', x: 'Les captures terminées, nous obturons au mortier, au treillis, à la laine d’inox ou à la grille fine. Une visite de contrôle s’assure que plus rien ne bouge ; un second passage a lieu si besoin, ou selon ce que prévoit le devis. Le traitement est garanti **un an**, et l’attestation remise sert face au bailleur, au syndic ou à l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris au Kremlin-Bicêtre (94270) : cinq situations propres à la ville',
    cas: [
      { t: 'L’immeuble de rapport de l’avenue de Fontainebleau', x: 'Crottes dans le tiroir à couverts au deuxième étage, grattements derrière l’habillage des tuyaux : le rongeur monte de la cave par les gaines. Nous traitons l’appartement, calfeutrons les traversées de tuyaux et rédigeons un constat pour le syndic, faute de quoi la cave fournira la prochaine occupante.' },
      { t: 'Le restaurant ou l’épicerie du centre', x: 'Sacs de farine percés, crottes sous la plonge, carton de livraison grignoté : tout professionnel de l’alimentation doit, au titre du règlement (CE) 852/2004, organiser la maîtrise des nuisibles. Notre traitement comprend plan de pose, postes numérotés, relevés consignés et attestation à présenter, avec des passages hors service.' },
      { t: 'Le studio près de l’hôpital', x: 'Une souris dans une kitchenette, un paquet de biscuits entamé : dans un petit logement, le nid n’est jamais loin, derrière le petit réfrigérateur ou dans le caisson de l’évier. Un traitement en une visite : pièges hors de portée, passages fermés ; si tout l’immeuble est touché, notre constat écrit sert à saisir le propriétaire.' },
      { t: 'La maison de lotissement et son sous-sol', x: 'D’abord le garage, ensuite la buanderie : la souris est arrivée sous la porte basculante ou par une ventilation cassée, attirée par un sac de graines ou les croquettes du chat. Inspection de tous les niveaux, pièges au garage et dans la cuisine, grille à mailles de 6 mm sur les aérations, bas de porte remplacé.' },
      { t: 'Le logement resté vide entre deux locataires', x: 'Le nouvel occupant découvre des crottes dans tous les placards : la souris a profité de semaines sans présence humaine. Mieux vaut inspecter avant la remise des clés. Traitement complet, colmatage, attestation au bailleur ; pour une location saisonnière : [une souris dans un gîte, le piège à glu](/blog/souris-piege-glu-gite-location).' },
    ],
  },
  quiPaie: {
    titre: 'Souris au Kremlin-Bicêtre : propriétaire, bailleur social ou syndic, qui prend en charge ?',
    paras: [
      'Avec **28,2 %** seulement d’habitants propriétaires de leur logement (Wikipédia), la question du payeur se pose d’abord aux locataires. Le texte de référence est la loi du 6 juillet 1989 : son article 6 oblige le bailleur à fournir un logement sans nuisibles ni parasites, et service-public.fr précise que la décence exclut la présence d’animaux nuisibles. Vous voyez des souris dès l’emménagement ? Un courrier au propriétaire, avec photos datées, enclenche la démarche.',
      'Les logements sociaux représentent **31,2 %** des résidences principales de la commune (Wikipédia). En résidence comme en copropriété, caves, locaux à ordures, gaines et parkings relèvent des parties communes ; le bailleur ou le syndic fait procéder à leur dératisation, une dépense que service-public.fr classe dans les charges récupérables.',
      'Propriétaire d’une maison de lotissement, vous décidez et réglez seul ; commerçant, vous devez pouvoir démontrer vos mesures contre les nuisibles. Notre attestation recense les accès découverts, les pièces traitées et les dates de visite. Le détail des règles : [qui paie contre les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour un traitement contre les souris au Kremlin-Bicêtre ?', a: 'En appartement, comptez **dès 120 € TTC**. Maison de lotissement, commerce de l’avenue de Fontainebleau ou parties communes : le chiffrage se fait gratuitement sur photo ou après visite, et vous le connaissez avant le début du traitement ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans l’appartement un dimanche soir : venez-vous en urgence au Kremlin-Bicêtre ?', a: 'Oui : nous travaillons sept jours sur sept, soirées comprises. Expliquez-nous la situation par appel ou par WhatsApp, et nous proposons horaire et tarif depuis Saint-Maurice.' },
    { q: 'J’habite un immeuble ancien de l’avenue de Fontainebleau : pourquoi les souris reviennent-elles ?', a: 'Parce que leur nid ou leur porte d’entrée se trouve hors de chez vous : cave, gaine commune, plancher creux, boutique du rez-de-chaussée. À l’intérieur d’un bâtiment, l’animal peut vivre deux à trois ans (Wikipédia). Le traitement de votre logement va de pair avec la fermeture de ses accès et un signalement écrit au syndic pour la cave.' },
    { q: 'Les anciennes carrières sous le Kremlin-Bicêtre favorisent-elles les souris ?', a: 'Une souris cherche un abri près de sa nourriture : son nid se situe en général à moins de 9 mètres de ce qu’elle mange (université de Californie). Les caves des immeubles anciens, encombrées de cartons et de textiles, lui offrent ce refuge juste sous les cuisines.' },
    { q: 'Je loue un studio près de la station Hôpital Bicêtre : que faire si je vois une souris ?', a: 'Mettez les aliments sous clé hermétique, sortez la poubelle chaque soir et photographiez les crottes. Écrivez ensuite au propriétaire : la loi lui impose de vous louer un logement sans nuisibles.' },
    { q: 'Des souris dans la cave de ma résidence sociale : comment obtenir une intervention du bailleur ?', a: 'Par écrit, photos datées jointes, idéalement avec la signature de plusieurs voisins. Une cave est une partie commune : c’est au bailleur d’agir, la dépense étant ensuite répercutée dans les charges (service-public.fr).' },
    { q: 'Je tiens un restaurant sur l’avenue de Fontainebleau : que doit contenir mon suivi contre les souris ?', a: 'Le règlement (CE) 852/2004 vous impose une maîtrise des nuisibles documentée. En pratique : plan des postes numérotés, registre des visites et des consommations, mesures correctives notées, attestation prête pour un contrôle. Nos passages se font avant l’ouverture ou après le service.' },
    { q: 'Ma maison de lotissement a un sous-sol : par où la souris entre-t-elle ?', a: 'Par le bas en priorité : porte de garage basculante qui ne touche plus le sol, soupirail sans grille, ventilation de cave cassée, tuyau qui traverse le mur enterré. Nous inspectons chaque façade et posons une grille à mailles de 6 mm sur les aérations.' },
    { q: 'Une souris aperçue au parc Pinel peut-elle venir jusqu’à mon immeuble ?', a: 'Peu probable : ce rongeur reste dans un petit rayon autour de son nid, une dizaine de mètres au plus en général (université de Californie). Celle du parc loge tout près, dans un massif ou un local ; celle de votre cuisine vit déjà dans votre bâtiment. Le traitement porte donc sur vos propres passages.' },
    { q: 'Pouvez-vous intervenir dans une école ou un équipement municipal du Kremlin-Bicêtre ?', a: 'Oui, sur demande de l’établissement ou de la ville. Postes verrouillés inaccessibles aux enfants ou capture sans raticide, traitement hors des heures d’accueil, compte rendu écrit après chaque visite.' },
    { q: 'Je quitte mon appartement du Kremlin-Bicêtre : dois-je signaler les souris au propriétaire ?', a: 'Oui, par écrit et avant l’état des lieux : il pourra faire traiter le logement avant l’arrivée du locataire suivant. Un appartement vide pendant quelques semaines laisse le champ libre aux rongeurs ; en 2020, 9 % des logements de la commune étaient vacants (Wikipédia).' },
    { q: 'Comment savoir si c’est un rat ou une souris sans avoir vu l’animal ?', a: 'Par les crottes avant tout : 3 à 6 mm pour une souris (université du Nebraska), nettement plus pour un rat. Une photo avec une pièce de monnaie posée à côté nous suffit pour trancher.' },
    { q: 'Quelle méthode pour désinfecter un tiroir souillé par des souris ?', a: 'D’abord trente minutes d’aération, puis des gants ; humidifiez les souillures avec de l’eau de Javel à raison d’un volume pour neuf volumes d’eau, attendez cinq minutes et ramassez au papier, à enfermer dans un sac (CDC américains). Aspirateur et balayage à sec sont à proscrire ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Pourquoi entend-on les souris surtout la nuit ?', a: 'L’université du Nebraska situe leur pic d’activité au crépuscule et juste avant le lever du jour, avec jusqu’à 40 sorties quotidiennes. Ces grattements dans une cloison trahissent les allers-retours entre le nid et la nourriture ; nous plaçons les pièges sur ces trajets.' },
    { q: 'Des fils rongés par une souris sont-ils dangereux ?', a: 'Oui : un câble électrique dénudé par les incisives peut déclencher un incendie, prévient l’université de Californie. Nous notons les gaines abîmées pendant l’inspection et vous indiquons celles qu’un électricien doit vérifier.' },
    { q: 'Paille de fer ou boîtier à ultrasons : ces astuces suffisent-elles ?', a: 'Non. Les ultrasons n’ont qu’un effet très réduit d’après l’université de Californie ([notre article](/blog/ultrasons-anti-rongeurs-efficaces)), et la paille de fer finit par rouiller. Le vrai traitement : localiser le nid, piéger, puis boucher au mortier, au cuivre tressé ou à la grille fine.' },
    { q: 'En combien de nuits les souris disparaissent-elles après le traitement ?', a: 'Tout dépend du nombre d’animaux et de brèches. Un piège peut capturer dès la première nuit ; un appât de poste demande plusieurs jours pour agir (université de Californie). Le contrôle vérifie que l’activité a cessé, un second passage est prévu si besoin, et le colmatage bloque les nouvelles arrivées.' },
    { q: 'Relâcher une souris prise vivante, est-ce une bonne idée ?', a: 'Rarement utile : relâchée à environ 800 mètres ou moins, une souris peut retrouver son chemin (université de Californie). Dans une commune de 1,54 km², c’est presque toute la ville.' },
    { q: 'Intervenez-vous dans les communes voisines du Kremlin-Bicêtre ?', a: 'Oui, notamment dans les communes limitrophes : [Gentilly](/souris/gentilly), [Villejuif](/souris/villejuif) et [Ivry-sur-Seine](/souris/ivry-sur-seine), ainsi qu’à [Paris](/souris/paris), passé la porte d’Italie. Ailleurs dans le département : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que couvre la garantie et comment demander un devis ?', a: 'Douze mois de garantie sur les zones traitées : une souris réapparaît, nous revenons pour un constat et un nouveau traitement. Pour le devis, gratuit, un appel au **07 68 07 72 19** ou une photo sur WhatsApp suffisent. Un véhicule banalisé peut être demandé, par discrétion envers le voisinage.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Souris au Kremlin-Bicêtre (94270) : l’essentiel en 7 points',
      points: [
        '**120 € TTC** : le prix de départ pour un appartement ; maison, commerce ou parties communes chiffrés gratuitement ([nos tarifs](/tarifs/deratisation)).',
        '**93,6 % d’appartements** : caves, gaines et colonnes relient les logements, et notre plan d’action en tient compte.',
        '**6 mm** : la largeur qui laisse passer une souris ; nous colmatons chaque brèche après les captures.',
        '**Moins de 9 mètres** séparent en général l’animal aperçu de son nid.',
        '**Caves, locaux à ordures, parkings** : affaire du bailleur ou du syndic ; logement loué déjà infesté : affaire du propriétaire.',
        '**Quatre outils** : pièges, plaques engluées, postes verrouillés et multicapture sans raticide.',
        '**Sept jours sur sept**, soirées comprises, Certibiocide, garantie d’un an, attestation.',
      ],
    },
    barometre: 'Taille, reproduction, crottes, rayon d’action : nos chiffres sur la souris proviennent de Santé publique France, des universités du Nebraska et de Californie, des CDC américains et, pour la commune, de l’Insee. Nos méthodes en détail : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Récit d’un vrai chantier, minute par minute : [notre capture à la plaque engluée dans un appartement du 11e](/blog/souris-plaque-engluee-paris-11). Et pour guetter un retour vous-même : [bien placer un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Nos méthodes contre les souris au Kremlin-Bicêtre : du piège au rebouchage',
      intro: 'Cave d’immeuble de rapport, réserve de restaurant, garage de lotissement : à chaque lieu son dispositif pour l’élimination des souris, posé par nos dératiseurs.',
      items: [
        { t: 'Pièges mécaniques et connectés', x: 'Installés en duo sur les trajets repérés. Les versions connectées envoient une alerte à chaque prise, précieuse dans une cave ou un local à ordures où personne ne passe.' },
        { t: 'Plaques engluées', x: 'Couchées au pied des murs, sur la ligne que suit la souris, et vérifiées à chaque visite, uniquement dans des recoins fermés aux enfants et aux animaux.' },
        { t: 'Postes d’appâtage sécurisés', x: 'Boîtiers sous clé, garnis par un technicien **Certibiocide** d’un biocide à usage professionnel dont l’action prend quelques jours. Indiqués pour les sous-sols communs.' },
        { t: 'Multicapture sans raticide', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans aucun produit : une solution pour une crèche, une école ou un foyer avec chat ou chien.' },
        { t: 'Colmatage', x: 'Sans lui, le résultat ne dure pas : mortier, cuivre tressé, laine d’inox ou grille à mailles de 6 mm, matériaux cités par l’université du Nebraska.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre société de dératisation au Kremlin-Bicêtre',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Établi à partir d’une photo ou d’un appel : 120 € TTC minimum pour un appartement, chiffrage gratuit pour le reste.' },
        { t: 'Un dératiseur qui inspecte d’abord', x: 'Gîte, trajets, nourriture : rien n’est posé avant ce diagnostic.' },
        { t: 'Une certification obligatoire', x: 'Le Certibiocide, exigé pour manipuler les biocides professionnels.' },
        { t: 'Des brèches colmatées', x: 'Chaque ouverture repérée est fermée, sinon une autre souris prendrait la relève.' },
        { t: 'Une attestation exploitable', x: 'Zones traitées et accès fermés y figurent, pour le syndic, le bailleur ou l’inspecteur d’hygiène.' },
        { t: 'Des voisins réactifs, même en urgence', x: 'Notre base de Saint-Maurice est à quelques kilomètres, et le véhicule peut être banalisé.' },
      ],
    },
    attente: {
      titre: 'Avant notre visite au Kremlin-Bicêtre : ce qui aide, ce qui gêne',
      faire: [
        'Transvaser pâtes, riz et croquettes dans des **bocaux ou des boîtes en métal**.',
        'Descendre la **poubelle** tous les soirs, couvercle rabattu.',
        'Prendre en photo quelques **crottes** avec une pièce à côté.',
        'Relever **à quels moments et dans quelles pièces** la souris se manifeste.',
        'Dégager le meuble sous l’évier, le placard de la chaudière et l’accès à la **cave**.',
      ],
      eviter: [
        'Passer l’aspirateur ou le balai **sur les crottes**.',
        'Colmater les trous **avant** notre venue : ce sont nos indices.',
        'Semer des **appâts achetés en magasin** dans les placards, là où un enfant peut les trouver.',
        'Garder la **gamelle** de l’animal remplie pour la nuit.',
        'Croire qu’un appareil à **ultrasons** fera le travail.',
      ],
      note: 'Une souris vient d’apparaître dans la cuisine ? Les premiers gestes : [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Au Kremlin-Bicêtre, le prix varie selon le lieu (appartement, maison de lotissement, commerce, sous-sol de résidence), le nombre de pièces concernées et les brèches à colmater. Base de 120 € TTC pour un appartement, devis gratuit dans les autres cas.',
    garantie: {
      titre: 'Souris de retour au Kremlin-Bicêtre ? Ce que couvre notre garantie',
      paras: [
        'Un retour s’explique presque à chaque fois par un accès oublié : brèche derrière un meuble scellé, gaine collective, box de cave voisin jamais traité, porte de garage qui baille.',
        'Durant **douze mois**, nous revenons sur les lieux prévus au devis pour trouver cet accès et refaire le traitement. Quand la source se situe dans les parties communes, nous vous remettons un constat écrit à transmettre au syndic ou au bailleur.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles et résidences du Kremlin-Bicêtre : un suivi contre les souris',
      intro: 'Chez un professionnel, la souris abîme des stocks, ronge des câbles et peut faire échouer un contrôle d’hygiène. Le traitement s’adapte à l’activité et aux horaires.',
      items: [
        { t: 'Restaurants et commerces de bouche', x: 'Plan de pose, postes numérotés, registre et attestation, passages hors service, dans le cadre du règlement 852/2004.' },
        { t: 'Écoles et établissements d’enseignement', x: 'Dispositifs inaccessibles aux élèves, visites en dehors des cours, rapport écrit.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux à ordures, gaines : sous-sol traité en entier, compte rendu cage par cage.' },
        { t: 'Bureaux et locaux de services', x: 'Faux plafonds, goulottes, coins repas : interventions en dehors des heures de travail.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement du Kremlin-Bicêtre à l’abri des souris',
      items: [
        { t: 'Les brèches', x: 'Un coup d’œil régulier au pied des murs, aux traversées de tuyaux et aux grilles ; toute ouverture de 6 mm se colmate aussitôt.' },
        { t: 'Les provisions', x: 'Rien d’entamé hors des boîtes, plan de travail dégagé, gamelles vidées le soir.' },
        { t: 'Les ordures', x: 'Sacs noués et descendus chaque jour ; un conteneur fendu ou un local qui déborde se signale au gestionnaire.' },
        { t: 'La cave', x: 'Le minimum de cartons et de textiles au sol, des rayonnages et des caisses fermées.' },
        { t: 'La veille', x: 'Un piège de contrôle derrière le réfrigérateur ou au sous-sol signale une nouvelle venue dès la première nuit.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris au Kremlin-Bicêtre (94270) : un exterminateur joignable 7j/7',
      paras: [
        'Souris aperçue près du berceau, crottes dans la réserve d’un restaurant avant une inspection, câbles grignotés à côté du compteur : nous traitons ces **urgences** en priorité, y compris le soir et le week-end.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et vous obtenez prix et horaire. Le technicien part de Saint-Maurice équipé de pièges, de postes verrouillés et de quoi colmater : l’élimination commence au premier passage.',
      ],
    },
    mairieNote: 'Au Kremlin-Bicêtre, le premier interlocuteur pour des souris en immeuble reste le syndic ou le bailleur. Quand la source se trouve chez un voisin ou sur une parcelle laissée à l’abandon, et qu’aucune démarche n’aboutit, les services municipaux chargés de l’hygiène peuvent être alertés.',
  },
}
export default fiche
