import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Corbeil-Essonnes, refonte du 23/12/2026. Angle : la ville où l’on emménage (40,1 % des ménages installés depuis moins de
// cinq ans, 10,3 % de logements vacants, 34,7 % d’une ou deux pièces) et la réunion de deux villes. Calculs sur Insee RP 2023 :
// (3 147 + 5 738) / 22 155 ; 2 562 / 24 905 ; (2 445 + 5 236) / 22 155. Autres faits : geo.api (91174), article Wikipédia (dossier
// derat-blocs). Seule limitrophe avec page souris : Évry-Courcouronnes. Rien n’est dit des Grands Moulins comme site infesté.
const GEO = geo('91174', 'Corbeil-Essonnes')
const WIKI_VILLE = wiki('Corbeil-Essonnes', 'fusion de Corbeil et d’Essonnes, relief, Seine et Essonne, îles, ponts, quartiers, gares, communes limitrophes')
const INSEE_CORB = { label: 'Insee, dossier complet, Corbeil-Essonnes (91174) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91174' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Les clés sont à peine remises, les cartons encore fermés, et déjà des grains noirs au fond du placard : la souris était là avant vous. À Corbeil-Essonnes, où quatre ménages sur dix ont emménagé depuis moins de cinq ans, nous reprenons l’histoire du logement à zéro : par où elle entre, depuis quand, et comment l’arrêter.',
  societe: {
    titre: 'Société de dératisation à Corbeil-Essonnes (91100) : deux villes réunies, un logement à la fois',
    paras: [
      'Corbeil au bord de la Seine, Essonnes dans la plaine de sa rivière : les deux communes n’en font qu’une depuis **1951**, et la distinction reste nette, observe Wikipédia. L’ensemble abrite **54 471 habitants** sur **11,02 km²** (Insee), ce qui en fait la deuxième ville du département. Rues anciennes près de la cathédrale, grands ensembles au nord du chemin de fer, pavillons vers Moulin-Galant, résidences récentes : la souris y trouve des logements très différents, et des occupants qui changent.',
      'Ce mouvement complique la recherche. Le nouveau locataire ignore qu’un trou existe derrière le four, l’ancien n’a rien dit, le voisin pensait l’appartement vide. Notre **société de dératisation** commence par ce que les murs racontent : âge des crottes, traces de gras le long d’une plinthe, vieux rebouchages rongés. Le traitement s’appuie sur ces indices, puis se termine par la fermeture des accès, pour que le prochain occupant ne revive pas la même scène.',
      'Nous partons de Saint-Maurice avec des techniciens **Certibiocide**, tous les jours, soirée et week-end compris. Un terrier dans une berge ou un animal bien plus gros qu’une souris relève de la [dératisation à Corbeil-Essonnes](/deratisation/corbeil-essonnes). Et si l’état des lieux révèle des taches sur le matelas laissé par l’occupant précédent, voyez [punaises de lit à Corbeil-Essonnes](/punaises-de-lit/corbeil-essonnes).',
    ],
  },
  chiffres: [
    { valeur: '40,1 %', texte: 'des ménages de Corbeil-Essonnes vivent dans leur logement depuis moins de cinq ans (Insee, 2023). Chaque départ laisse des placards vides, chaque arrivée apporte cartons et provisions.', source: INSEE_CORB },
    { valeur: '10,3 %', texte: 'des logements de la commune étaient vacants en 2023, soit 2 562 sur 24 905 (Insee). Derrière une porte close, personne n’entend gratter.', source: INSEE_CORB },
    { valeur: '5 à 10 portées', texte: 'par an et par femelle, avec cinq ou six petits à chaque fois (université de Californie) : le temps d’une relocation, un couple de souris devient une famille.', source: UC_IPM_SOURIS },
    { valeur: '50 à 75 crottes', texte: 'par souris et par jour (université du Nebraska). Lors d’une visite, le fond d’un meuble bas en dit donc plus long que la peinture refaite.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Corbeil-Essonnes : du cloître Saint-Spire à Moulin-Galant, où chercher selon le quartier',
    intro: 'Wikipédia dénombre **dix-neuf quartiers**, découpés par le fleuve, la rivière, la nationale 7 et les voies ferrées. Nous en avons retenu cinq visages, avec pour chacun la vérification à faire en premier, que vous y habitiez depuis vingt ans ou depuis samedi dernier.',
    zones: [
      {
        nom: 'Le centre de Corbeil, autour de Saint-Spire',
        texte: 'Le cœur ancien se tient au niveau de la Seine, à **32 mètres** d’altitude, là où l’Essonne termine sa course en souterrain (Wikipédia). Dans une vieille maison divisée en appartements, les cloisons ont été ajoutées après coup, et un même plancher de bois peut courir sous deux logements. Nous soulevons une plinthe, sondons les conduits de cheminée condamnés et demandons à voir la cave si l’immeuble en possède une. Au rez-de-chaussée, une réserve de boutique et une cuisine privée peuvent partager la même souris.',
        photo: photoVille('corbeil-essonnes', 'portail-chapitre.jpg', 'Le portail de l’ancien enclos du chapitre, avec la cathédrale Saint-Spire dans l’ouverture de l’arc', 'Le **portail du chapitre** et Saint-Spire : dans un logement ancien du centre, les épaisseurs de murs cachent des vides que seule une inspection patiente révèle.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_%2891%29%2C_cath%C3%A9drale_Saint-Spire%2C_portail_de_l%27ancien_enclos_du_chapitre_1.JPG'),
      },
      {
        nom: 'Essonnes, Robinson et la Nacelle, entre les bras de la rivière',
        texte: 'À l’ouest de la nationale 7, la rivière se divise et se rejoint autour de plusieurs îles ; l’ancien centre d’**Essonnes** est lui-même sur l’une d’elles (Wikipédia). On pense aussitôt aux rongeurs de berge. Pour la souris, la vraie question est ailleurs : quel est l’état des murs bas, des appentis et des remises ? Dans une maison avec dépendance, nous traitons les deux bâtiments ensemble. Laisser la remise de côté, c’est garder un dortoir à dix pas de la cuisine.',
        photo: photoVille('corbeil-essonnes', 'canal-chateaubourg.jpg', 'Eau vive de l’ancien canal de Châteaubourg entre des talus herbeux, dans le parc Robinson à Corbeil-Essonnes', 'L’ancien **canal de Châteaubourg**, au parc Robinson : si votre jardin finit par un talus d’herbes hautes, contrôlez la remise avant la maison.', 'Poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_-_2015-07-18_-_IMG_0085.jpg'),
      },
      {
        nom: 'Les Tarterêts et les Coquibus, au nord du chemin de fer',
        texte: 'Ces quartiers réunissent des grands ensembles d’après-guerre, de l’habitat et des activités (Wikipédia). Dans une tour, l’appartement qui se libère mérite une attention particulière : tant que les meubles sont absents, tout est visible, le tour des tuyaux comme le bas des cloisons. Un bailleur a donc intérêt à faire contrôler le logement **avant** la remise des clés. S’il est déjà occupé, nous travaillons autour du mobilier et concentrons les pièges près des arrivées d’eau et de la porte palière.',
        photo: photoVille('corbeil-essonnes', 'tarterets.jpg', 'Les tours du quartier des Tarterêts à Corbeil-Essonnes', 'Les tours des **Tarterêts** : quand un appartement change d’occupant, c’est le bon moment pour vérifier le tour des canalisations.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Les_Tarter%C3%AAts.JPG'),
      },
      {
        nom: 'Moulin-Galant, sa gare et ses maisons',
        texte: 'Au sud-ouest, près de Villabé, **Moulin-Galant** a sa gare du RER D et une île de l’Essonne pour voisine (Wikipédia). Dans une maison de ce secteur, nous débutons par l’enveloppe : seuil du garage, grilles, soupiraux, passage du câble de la box, joint sous la porte de derrière. La saison compte aussi, car un abri de jardin confortable en septembre ne l’est plus en janvier. La souris qui s’y était installée se rapproche alors du chauffage.',
        photo: photoVille('corbeil-essonnes', 'gare-moulin-galant.jpg', 'Le bâtiment de la gare de Moulin-Galant à Corbeil-Essonnes', 'La **gare de Moulin-Galant** : si vous venez d’acheter dans le secteur, faites le tour extérieur de la maison à genoux, une lampe à la main, avant les premiers froids.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Moulin-Galant_-_20131111_134705.jpg'),
      },
      {
        nom: 'Montconseil, l’Ermitage et la rive gauche de la Seine',
        texte: 'En remontant le fleuve depuis le centre, on longe le Bas-Coudray, puis **Montconseil**, l’Ermitage et le Pressoir-Prompt (Wikipédia). Entre la crête et l’eau, la pente est raide : quarante mètres de dénivelé sur deux cents par endroits. Une construction adossée à un tel terrain a parfois un sous-sol dont un seul côté est à l’air libre. C’est le mur enterré que nous examinons, avec les drains, les fourreaux et les fissures, avant de poser le moindre piège dans les pièces de vie.',
        photo: photoVille('corbeil-essonnes', 'voie-verte.jpg', 'La voie verte sous les arbres au bord de la Seine à Corbeil-Essonnes', 'La **voie verte** le long de la Seine : un décor de promenade, mais pour une souris l’adresse intéressante reste un logement chauffé avec un garde-manger.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_en_bord_de_Seine_%C3%A0_Corbeil_rive_gauche_en_amont_du_pont_Patton.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris ou pas ? Le contrôle à faire en entrant dans un logement de Corbeil-Essonnes',
    intro: 'Que vous visitiez, emménagiez ou rentriez de congés, dix minutes suffisent pour une première vérification. Commencez par les endroits que l’on ne nettoie jamais. Voici ce que vous cherchez, du plus évident au plus discret.',
    items: [
      {
        nom: 'L’animal lui-même',
        texte: 'Le voir reste une chance, si l’on ose dire : il sort surtout à la tombée de la nuit et avant l’aube (université du Nebraska). Comptez **13 à 18 cm** de la truffe au bout de la queue, dont 7,5 à 10 cm pour cette dernière (université de Californie), et un poids de **11 à 30 g** (Wikipédia). Au bord de l’Essonne ou de la Seine, un rongeur bien plus massif est sans doute un rat : [les critères pour trancher](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : au moment d’ouvrir un logement resté fermé, regardez d’abord le long des murs, c’est là qu’elle circule.' },
      },
      {
        nom: 'Des crottes, fraîches ou anciennes',
        texte: 'Noires et effilées, elles mesurent **3 à 6 mm**. Leur seul aspect ne prouve pas qu’elles datent de l’occupant précédent. Le plus sûr est de tout nettoyer, puis de regarder si de nouvelles apparaissent. Des crottes nettement plus grosses changent le diagnostic : comparez avec [notre page crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre). Photographiez avec la date, cela servira au moment d’écrire au propriétaire.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : ajoutez un objet connu sur vos photos d’état des lieux, elles seront bien plus parlantes.' },
      },
      {
        nom: 'Les meubles de cuisine laissés en place',
        texte: 'Une cuisine équipée passe d’un occupant à l’autre sans être démontée. Retirez une plinthe, tirez le tiroir du bas, éclairez derrière. Miettes anciennes, papier déchiqueté, **odeur musquée** : le nid n’est pas loin. Lavez ensuite les étagères avant d’y poser vos provisions, car la souris peut transmettre la **salmonellose** (université de Californie). Un seul meuble peut héberger la mère et toute sa portée, bien au chaud contre le moteur du réfrigérateur.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** resté tel quel : c’est l’image que l’on découvre en rangeant ses premières assiettes, et la première à nous envoyer.' },
      },
      {
        nom: 'Un ancien rebouchage qui a cédé',
        texte: 'Mousse grignotée, boule de papier journal, morceau de carton scotché : quelqu’un a déjà essayé. C’est une excellente piste, puisqu’elle montre le passage. Toute ouverture d’au moins **6 mm** doit être reprise avec du **mortier**, du **cuivre** en treillis, de la fibre d’inox ou un grillage serré (université du Nebraska). Pour faire le tour complet du logement, suivez [la liste des entrées possibles](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **petite souris dans une fente** contre une façade : au pied d’une vieille maison de Corbeil ou d’Essonnes, un tel vide se comble au mortier.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi Corbeil-Essonnes voit passer des souris : déménagements, petites surfaces, maisons anciennes',
    paras: [
      'La ville bouge. De **11 188 logements** en 1968, elle est passée à **24 905** en 2023, et 14,2 % des ménages sont là depuis moins de deux ans (Insee). Un déménagement est un moment favorable aux souris : porte d’entrée bloquée ouverte, cartons posés en cave, sacs de nourriture au sol. Un colis stocké plusieurs semaines dans un garage peut même transporter un nid. Déballez d’abord ce qui vient d’un sous-sol, et faites-le dehors ou dans une pièce vide.',
      'Les petites surfaces pèsent lourd : **34,7 %** des résidences principales ont une ou deux pièces, et **39,1 %** des ménages se composent d’une seule personne (Insee, 2023). Dans un studio, le lit se trouve à trois mètres de l’évier. Impossible d’isoler la cuisine, et chaque bruit se vit de près. En contrepartie, l’inspection est rapide, les cachettes sont comptées et quelques pièges bien posés couvrent tout le logement.',
      'À l’autre bout de l’histoire, **1 419 résidences principales** datent d’avant 1919 (Insee, 2023). Corbeil et Essonnes furent des cités industrielles, et une maison de cet âge a pu être agrandie, coupée en deux, raccordée à l’eau puis au gaz. Chaque époque a percé ses trous. Un conduit de cheminée fermé par une simple plaque, un ancien évier supprimé, un plancher sur lambourdes : des vides aussi discrets pour l’habitant que pratiques pour l’animal.',
      'Quant aux deux cours d’eau, ils dessinent la ville plus qu’ils n’expliquent les souris. La Seine la traverse sur **6,8 km** et seize ponts enjambent l’Essonne (Wikipédia), mais la souris n’a pas besoin de boire et vit tout près de son nid. En revanche, un rongeur délogé d’une berge par la montée des eaux a des chances d’être un rat. Le premier travail du technicien est donc de mettre un nom sur les traces, car les deux traitements ne se ressemblent pas.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Corbeil-Essonnes (91100) : comment se passe notre venue',
    etapes: [
      { t: 'Premier contact : votre récit en trois lignes', x: 'Depuis quand habitez-vous ici, qu’avez-vous vu, dans quelle pièce ? Écrivez-le sur WhatsApp avec une photo ou dites-le au **07 68 07 72 19**. Pour un appartement, comptez **à partir de 120 € TTC**. Maison, immeuble et commerce passent par un devis gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Sur place : distinguer le passé du présent', x: 'Crottes sèches ou récentes, mousse rongée, empreintes dans la poussière : le technicien cherche si la souris est encore là et par où elle circule. Il ouvre la cuisine, les coffrages, la cave et les annexes que vous pouvez lui montrer.' },
      { t: 'Mise en place : peu de pièges, mais aux bons endroits', x: 'Ils vont par deux, collés aux murs, espacés de trois mètres au maximum. Selon les lieux : modèles mécaniques, plaques, pièges connectés ou postes à clé contenant un produit professionnel. Vous préférez vous passer d’appât toxique ? Parlez-nous de la [solution Ekomille](/services/deratisation-ecologique).' },
      { t: 'Clôture : reboucher pour les occupants suivants', x: 'Après les dernières prises, les ouvertures identifiées sont comblées avec des matériaux que la souris n’entame pas. Une nouvelle visite a lieu si besoin et selon le devis. Vous gardez une attestation et bénéficiez d’un **an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Corbeil-Essonnes (91100) : cinq scénarios types, de la visite au départ',
    cas: [
      { t: 'Le jour de l’emménagement', x: 'Le placard sous l’évier est constellé de crottes. Avant de déballer la cuisine, on photographie, on prévient le bailleur, puis on traite dans un logement encore dégagé. C’est la configuration la plus simple : tous les murs sont accessibles et rien n’est à déplacer.' },
      { t: 'Le studio au-dessus d’une boutique', x: 'La souris descend la nuit dans la réserve et remonte dormir derrière le réfrigérateur. Un seul dispositif ne suffit pas : on équipe les deux étages, on ferme le tour du tuyau commun et l’on conseille au commerçant de ranger ses denrées en bacs.' },
      { t: 'La maison achetée après des mois de vente', x: 'Chauffage coupé, volets clos, nid de laine de verre dans un tiroir. Le traitement commence avant les travaux, sinon le chantier disperse les animaux dans les cloisons. On rebouche en même temps que l’électricien et le plombier avancent.' },
      { t: 'La cave d’une résidence', x: 'Un box abandonné, rempli de cartons, nourrit les plaintes de tout l’escalier. Le syndic écrit au propriétaire du box et commande le traitement des parties collectives. Les pièges longent les cloisons, et chacun vide son box de tout ce qui se mange.' },
      { t: 'Le restaurant repris par un nouveau gérant', x: 'Avant l’ouverture, on démonte les plinthes, on cherche les trous derrière le piano de cuisson, on traite, puis on ferme. Le repreneur démarre avec un local assaini et une attestation à montrer en cas de contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris découvertes à l’entrée ou à la sortie d’un logement de Corbeil-Essonnes : qui paie ?',
    paras: [
      'La question est très concrète ici, puisque **60,7 %** des ménages louent leur logement (Insee, 2023). Le principe vient de la loi du 6 juillet 1989 : à la remise des clés, aucune infestation de nuisibles ne doit être présente (article 6). Si vous trouvez des crottes le premier jour, faites-le inscrire à l’état des lieux ou envoyez aussitôt un écrit daté avec vos photos.',
      'Quand les souris arrivent plus tard, tout dépend de leur origine : trou ancien, défaut de l’immeuble, manque d’entretien. Le bailleur reste votre interlocuteur, qu’il soit un particulier ou un organisme (**22,2 %** des ménages occupent un HLM loué vide). Si la discussion tourne court, demandez conseil à l’ADIL, puis à un conciliateur de justice. Service-public.fr rappelle les critères du logement décent, dont l’absence d’animaux nuisibles.',
      'Le propriétaire occupant, soit **37,5 %** des ménages, finance le traitement de ses pièces. Dans une copropriété, le syndic prend en main cave, hall et local à déchets ; la dératisation de ces espaces peut être refacturée aux locataires dans leurs charges. Pour vous y retrouver, notre article [qui paie en cas de nuisibles](/blog/nuisibles-location-copropriete-qui-paie) distingue chaque situation.',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager à Corbeil-Essonnes et je trouve des crottes : que faire en premier ?', a: 'Ne nettoyez pas tout de suite. Prenez des photos datées de chaque placard, prévenez votre bailleur par écrit et laissez vos provisions dans leurs cartons fermés, en hauteur. Ensuite, envoyez-nous les images : nous vous dirons s’il s’agit bien de souris et quel traitement prévoir.' },
    { q: 'Le propriétaire dit que les souris viennent de mes cartons : est-ce possible ?', a: 'C’est possible si les cartons ont dormi longtemps dans une cave ou un garage. Un examen aide à y voir clair : crottes anciennes, trou rongé de longue date ou vieux rebouchage parlent en faveur d’une présence antérieure. Conservez vos photos du premier jour et l’état des lieux.' },
    { q: 'Que coûte l’intervention contre les souris pour un studio ou un deux-pièces ?', a: 'Le tarif d’un appartement commence **à 120 € TTC**. Dites-nous la surface, l’étage et ce que vous avez constaté pour connaître le montant exact avant notre venue. Pour un immeuble ou une maison, le devis est gratuit. Tout est expliqué dans [nos tarifs de dératisation](/tarifs/deratisation).' },
    { q: 'J’habite près de Saint-Spire dans une maison ancienne : faut-il ouvrir les murs ?', a: 'En général, non. Les accès se traitent d’abord depuis la pièce, en déposant une plinthe ou une trappe. Les conduits de cheminée inutilisés et les planchers demandent plus d’attention. Si un doublage résonne, notre guide [des souris derrière les cloisons](/blog/souris-dans-les-murs-cloisons) vous aide à repérer la zone.' },
    { q: 'Les bords de l’Essonne à Robinson attirent-ils des souris dans les jardins ?', a: 'Un jardin près de l’eau offre surtout des herbes, du compost et des remises, et c’est cela qui compte. Des trous dans le talus évoquent plutôt le rat, traité sur la page [dératisation à Corbeil-Essonnes](/deratisation/corbeil-essonnes). Pour la souris, regardez à l’intérieur de l’abri, dans les angles et sous les sacs.' },
    { q: 'Souris dans une tour des Tarterêts : mon bailleur doit-il traiter tout l’immeuble ?', a: 'Cela dépend de l’étendue du problème, qu’un contrôle peut établir. Signalez les traces par écrit en indiquant l’étage et demandez que les logements voisins et les parties collectives soient vérifiés. Un traitement limité à une seule porte échoue quand la souris circule par une gaine commune.' },
    { q: 'L’appartement d’à côté est vide depuis longtemps : comment faire intervenir quelqu’un ?', a: 'Prévenez le syndic, le bailleur ou le propriétaire, en décrivant les bruits et les traces chez vous. Seule une personne autorisée peut ouvrir la porte. En attendant, nous pouvons traiter votre côté et fermer les passages autour des tuyaux, ce qui limite déjà les visites.' },
    { q: 'Je loue un logement meublé à Corbeil : faut-il un contrôle entre deux locataires ?', a: 'C’est une bonne habitude. Tirez les meubles, vérifiez le bas des placards et le dessous de l’évier, puis faites reboucher ce qui doit l’être. Si vous recevez des voyageurs, lisez aussi [notre cas de souris dans une location](/blog/souris-piege-glu-gite-location) : agir pendant une vacance évite d’avoir à reloger.' },
    { q: 'Je reprends un commerce de bouche dans le centre-ville : que vérifier avant d’ouvrir ?', a: 'Demandez à l’ancien exploitant s’il y a eu un traitement et où se trouvaient les postes. Inspectez l’arrière des meubles froids, le faux plafond et la descente de cave. Le règlement (CE) 852/2004 prévoit que l’exploitant ait des procédures contre les nuisibles : mieux vaut partir d’un local sain.' },
    { q: 'Une souris peut-elle voyager dans un camion de déménagement ?', a: 'Oui, cachée dans un carton, un canapé ou un tiroir. Pour l’éviter, refermez les cartons avec du ruban, videz les sacs de graines, secouez dehors les textiles stockés au garage et ne laissez rien toute une nuit au sol d’une cave. À l’arrivée, déballez la cuisine en premier.' },
    { q: 'Ma maison de Moulin-Galant est à côté de la voie ferrée : est-ce la cause ?', a: 'On ne peut pas le déduire de la seule adresse. Un talus peut abriter de petits rongeurs, mais ils n’entrent que si la façade leur offre une fente. Contrôlez le garage, les soupiraux et le passage des câbles : c’est là que se trouve la solution, plus que sur les rails.' },
    { q: 'Je pars en vacances et je crains des souris : comment préparer mon appartement ?', a: 'Videz la poubelle, fermez les aliments dans des bocaux, nettoyez sous le grille-pain et débranchez ce qui peut l’être. Placez un piège témoin contre le mur, sous l’évier. Demandez à quelqu’un d’y jeter un œil : une prise isolée se gère mieux qu’une portée découverte au retour.' },
    { q: 'Combien de souris y a-t-il quand on en voit une ?', a: 'Impossible à dire d’un seul regard. Une femelle met bas après 18 à 21 jours de gestation, et ses petits se reproduisent vers cinq ou six semaines (université de Californie). La quantité de crottes nouvelles et les premières captures renseignent mieux que le nombre d’apparitions.' },
    { q: 'La laine d’acier suffit-elle à fermer un trou ?', a: 'Elle dépanne quelques jours, mais la paille de fer classique rouille et se tasse. Préférez un treillis de cuivre ou de l’inox maintenu par du mortier. Attendez toutefois la fin du piégeage pour refermer, sinon l’animal cherchera une autre sortie, peut-être dans votre chambre.' },
    { q: 'Les plaques à colle sont-elles une bonne idée dans un studio ?', a: 'Oui, si elles sont bien cachées et au sec : derrière un socle, sous un meuble fixe, contre la paroi. Dans une seule pièce, évitez qu’un enfant, un chat ou votre pied nu ne les rencontre. Un piège mécanique fermé rend le même service là où la plaque gêne.' },
    { q: 'Comment assainir un placard avant d’y ranger la vaisselle ?', a: 'Aérez trente minutes, gants aux mains, puis mouillez les crottes avec de la Javel coupée de neuf volumes d’eau. Après cinq minutes, essuyez avec du papier et jetez le tout dans un sac fermé. Rincez et laissez sécher. Pour comprendre le risque : [leptospirose, les précautions](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Que répondez-vous à une urgence un samedi soir à Corbeil-Essonnes ?', a: 'Que nous travaillons aussi le samedi soir. Appelez, expliquez ce qui presse (nourrisson, câble mordu, cuisine professionnelle) et suivez les premières consignes : fermer la pièce, couper le circuit abîmé, mettre la nourriture sous couvercle. Nous convenons ensuite d’un passage avec vous.' },
    { q: 'Puis-je vous demander une attestation pour mon départ du logement ?', a: 'Oui, une attestation est remise après l’intervention. Elle mentionne le traitement réalisé et peut être jointe à vos échanges avec le bailleur ou au dossier de sortie. Pensez à la demander avant l’état des lieux et à garder une copie avec le devis.' },
    { q: 'Autour de Corbeil-Essonnes, dans quelles villes traitez-vous les souris ?', a: 'Au nord-ouest, à [Évry-Courcouronnes](/souris/evry-courcouronnes). Nous allons aussi dans les autres communes limitrophes, comme Lisses, Villabé, Ormoy, Le Coudray-Montceaux, Étiolles ou Saint-Germain-lès-Corbeil. Tout le secteur est présenté sur la page [traitement des souris en Essonne](/souris/essonne).' },
    { q: 'Si je déménage, la garantie d’un an me suit-elle ?', a: 'Non, elle concerne l’intervention réalisée dans un lieu précis, pas votre nouvelle adresse. Transmettez l’attestation à votre bailleur ou à l’acquéreur et interrogez-nous sur les conditions écrites au devis. Pour le nouveau logement, faites d’abord le contrôle décrit plus haut.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_CORB, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Corbeil-Essonnes (91100) : l’aide-mémoire du nouvel occupant',
      points: [
        '**Avant de signer** : ouvrez les placards bas et regardez sous l’évier.',
        '**Le premier jour** : photographiez toute trace et écrivez au bailleur.',
        '**Le bon indice** : une crotte de 3 à 6 mm, noire et pointue.',
        '**Le mauvais réflexe** : reboucher à la mousse par-dessus l’ancien trou.',
        '**Le budget** : à partir de 120 € TTC en appartement, sinon devis gratuit.',
        '**Le traitement** : captures le long des murs, puis fermeture des accès.',
        '**La sécurité** : une attestation à conserver et un an de garantie.',
      ],
    },
    barometre: 'Les pourcentages de cette page décrivent le parc de logements et les habitants de Corbeil-Essonnes (Insee, recensement 2023), pas la présence de souris. Le reste vient de Wikipédia pour la ville et d’organismes scientifiques pour l’animal. Pour tout savoir de nos interventions : [service de traitement des souris](/services/souris).',
    interventionNote: 'Envie de concret ? Le récit de [notre capture dans un appartement de Paris 11e](/blog/souris-plaque-engluee-paris-11) suit le chemin de la souris jusqu’à la plaque. La démarche est la même pour un deux-pièces de Corbeil.',
    methodes: {
      titre: 'Se débarrasser des souris à Corbeil-Essonnes : la méthode selon l’occupation du logement',
      intro: 'Vide, meublé, habité par une famille ou transformé en réserve : un logement ne se traite pas de la même façon à chaque moment de sa vie. Le dispositif s’adapte à ceux qui l’occupent.',
      items: [
        { t: 'Logement vide : inspection complète et piège connecté', x: 'Sans meuble, tout se voit et tout se rebouche. Le piège connecté surveille à la place des habitants absents.' },
        { t: 'Studio occupé : deux ou trois pièges, pas davantage', x: 'Sous l’évier, derrière le réfrigérateur, près de la porte. Des emplacements faciles à retenir et à ne pas heurter la nuit.' },
        { t: 'Logement avec enfants ou animaux : dispositifs fermés', x: 'Pièges en boîtier, plaques inaccessibles, poste verrouillé si un produit professionnel est nécessaire.' },
        { t: 'Maison ancienne : cave, cheminée et grenier', x: 'Nous équipons les niveaux que la famille n’utilise pas, car c’est par eux que la souris rejoint la cuisine.' },
        { t: 'Avant travaux : piéger, puis ouvrir', x: 'On évite de casser une cloison habitée. Les captures d’abord, le chantier ensuite, le rebouchage pendant que les murs sont nus.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à notre dératiseur à Corbeil-Essonnes : six raisons concrètes',
      items: [
        { t: 'Une enquête sur le logement', x: 'Traces anciennes ou récentes, réparations ratées, passages oubliés : nous lisons ce que les précédents occupants ont laissé.' },
        { t: 'Une réponse rapide sur photo', x: 'Une image suffit dans bien des cas pour distinguer souris et rat et préparer le devis gratuit.' },
        { t: 'Une équipe qualifiée', x: 'Seuls des techniciens Certibiocide manipulent les produits réservés aux professionnels.' },
        { t: 'Un travail terminé', x: 'L’élimination s’accompagne du rebouchage. Le trou qui a servi à une souris servirait à la suivante.' },
        { t: 'Un papier qui compte', x: 'Bailleur, syndic, acquéreur ou contrôleur : l’attestation parle le même langage à tous.' },
        { t: 'Une arrivée discrète', x: 'Vous venez d’emménager et ne voulez pas faire parler de vous ? Demandez un véhicule banalisé.' },
      ],
    },
    attente: {
      titre: 'Vous attendez notre venue à Corbeil-Essonnes ? Voici comment préparer le logement',
      faire: [
        'Laisser les **cartons non déballés** loin des murs et fermés au ruban.',
        'Ranger la nourriture **en hauteur**, dans des contenants rigides.',
        'Réunir l’**état des lieux** et vos photos datées.',
        'Libérer l’accès à la **cave**, au garage ou à la remise.',
        'Demander au **précédent occupant** ou au gardien ce qu’il sait.',
      ],
      eviter: [
        'Démonter la **cuisine équipée** soi-même au risque d’abîmer les tuyaux.',
        'Entreposer des sacs de **vêtements au sol**.',
        'Semer des **blocs empoisonnés** dans une cave partagée.',
        'Emporter des **cartons souillés** vers un autre logement.',
        'Attendre l’**état des lieux de sortie** pour signaler le problème.',
      ],
      note: 'Si la nuit s’annonce longue, une ou deux tapettes bien placées aident déjà : [les emplacements qui fonctionnent](/blog/ou-poser-piege-a-souris). En cuisine, suivez aussi [nos premiers gestes](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Corbeil-Essonnes, le prix d’un traitement contre les souris démarre à 120 € TTC pour un appartement, du studio au grand logement selon ce que nous constatons. Maison, cave de résidence, commerce : un devis gratuit fixe le montant avant toute intervention.',
    garantie: {
      titre: 'Corbeil-Essonnes : un an de garantie attaché au logement traité',
      paras: [
        'Les occupants passent, les murs restent. Notre garantie d’un an vise le lieu où nous sommes intervenus : si des souris s’y montrent de nouveau pendant cette période, contactez-nous et nous reprendrons la recherche des accès, dans les conditions du devis.',
        'Rangez l’attestation avec le bail ou l’acte d’achat. Elle indique qu’un professionnel est passé, et elle évite au prochain occupant de se demander, devant une vieille crotte, si le problème est ancien ou nouveau.',
      ],
    },
    pros: {
      titre: 'Agences, hôtels, commerces et syndics de Corbeil-Essonnes : des locaux sains à chaque changement',
      intro: 'Relocation, reprise de bail, réouverture après travaux : ces dates sont les meilleures pour contrôler un lieu. Nous intervenons sur devis, à un horaire compatible avec votre activité.',
      items: [
        { t: 'Agences et bailleurs', x: 'Un contrôle entre deux locataires, un traitement si des traces récentes sont trouvées, une attestation à joindre au dossier.' },
        { t: 'Hôtels et résidences', x: 'Office, local à linge, gaines et cuisine de petit déjeuner : nous travaillons hors de la vue des clients, chambre libre de préférence.' },
        { t: 'Restaurants et alimentation', x: 'Réserve, arrière des meubles réfrigérés, plonge et poubelles sont inspectées, dans l’esprit des procédures demandées par le règlement (CE) 852/2004.' },
        { t: 'Syndics de copropriété', x: 'Box de cave, hall et local à déchets traités ensemble, avec des consignes simples à transmettre aux arrivants.' },
      ],
    },
    prevention: {
      titre: 'Souris à Corbeil-Essonnes : la prévention à chaque étape de la vie du logement',
      items: [
        { t: 'À la visite', x: 'Ouvrez les meubles bas, sentez les placards, regardez le bas des portes. Posez la question au propriétaire, tout simplement.' },
        { t: 'À l’installation', x: 'Avant de pousser le réfrigérateur contre le mur, bouchez les trous derrière. Vous n’y aurez plus accès pendant des années.' },
        { t: 'Au quotidien', x: 'Pas de vaisselle sale la nuit, pas de croquettes à disposition, une poubelle à couvercle. Dans un studio, ces gestes comptent double.' },
        { t: 'Pendant les travaux', x: 'Demandez à l’artisan de sceller chaque percement au mortier ou au treillis de cuivre avant de remonter les meubles.' },
        { t: 'Au départ', x: 'Videz la cave, nettoyez derrière l’électroménager et signalez les passages connus. Le suivant vous remerciera.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Corbeil-Essonnes (91100) : le numéro à garder sous la main',
      paras: [
        'Première nuit dans un appartement et une souris court près du lit, cuisine de restaurant à remettre en route, prise électrique au fil rongé : voilà de vraies raisons d’appeler en urgence, dites-le d’emblée. Un câble abîmé impose de couper le courant de la pièce, puisque l’université de Californie relie les fils rongés à des départs d’incendie.',
        'Le numéro est le **07 68 07 72 19**, valable aussi le soir, le samedi et le dimanche, et WhatsApp permet d’envoyer une vidéo. Donnez le quartier, l’étage et la date de votre emménagement : l’exterminateur saura s’il doit chercher une entrée récente ou une vieille habitude.',
      ],
    },
    mairieNote: 'À Corbeil-Essonnes, un dépôt d’ordures sur un trottoir ou des rongeurs dans un square se signalent à la mairie. Pour un logement vide laissé sans entretien, écrivez d’abord à son propriétaire ou au syndic, puis informez la commune si la salubrité de l’immeuble est en cause.',
  },
}
export default fiche
