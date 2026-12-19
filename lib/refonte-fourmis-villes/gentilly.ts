// Fourmis à Gentilly (94250) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94037) et dossier maquettes/outils/derat-blocs/dossiers/gentilly.txt (extrait Wikipédia).
// Voisines retenues (extrait Wikipédia de Gentilly) : Arcueil (« commune voisine », Bièvre rouverte et Chaperon-Vert partagés),
// Le Kremlin-Bicêtre (« en limite communale du Kremlin-Bicêtre »), Montrouge (aqueduc « à la limite entre Gentilly et Montrouge »,
// plateau Mazagran « à la limite de Montrouge »). Paris est mitoyenne, sans page fourmis pour les arrondissements voisins.
// Photos : aucune de celles des pages souris et cafards de Gentilly (vérifié le 19/12).
// Écartés par prudence : longueur du tronçon rouvert de la Bièvre (valeur absente de l’extrait de Gentilly), noms des entreprises, du
// collège et de la maison de la photographie, personnages historiques, date du détachement du Kremlin-Bicêtre (1896 ou 1897 selon
// l’article), lien entre la photo des « anciens bains-douches » et le Lavoir de Wikipédia (non certain, formulé avec prudence),
// commerces autour de la gare (ancienne page seulement), situation du square du 19-Mars-1962 dans un quartier (non précisée).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94037', 'Gentilly')
const WIKI_VILLE = wiki('Gentilly', 'Bièvre couverte et rouverte en 2022, ancien tracé de la rivière, huit quartiers, logement en 2020, autoroutes et périphérique, projets 2030, écoles, église Saint-Saturnin, bains-douches')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'À Gentilly, une rivière coule sous les rues : la Bièvre, couverte sur toute la commune, ne revoit le jour que sur un court tronçon rouvert en 2022. Au-dessus, des cités, des pavillons du Plateau, des cours d’école et des squares plantés de platanes. Chaque décor a ses fourmis, et elles ne se ressemblent pas. Nous lui donnons un nom, trouvons la faille par où elle se glisse et lui confions un gel qu’elle livrera elle-même à sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Gentilly (94250) : des fourmis entre Bièvre enfouie, cités et pavillons',
    paras: [
      'Gentilly loge **19 963 habitants** sur **1,18 km²**, soit **16 906 habitants au km²** (recensement Insee, geo.api.gouv.fr). Collée à Paris, elle a le périphérique pour frontière nord, l’A6b (couverte de 2010 à 2012) pour lisière est et, sur une partie de son flanc ouest, l’A6a. La Méridienne verte, qui matérialise le méridien de Paris, la traverse. Sous ses rues, la **Bièvre** reste enfouie, à l’exception d’un tronçon rouvert en 2022 avec la voisine Arcueil, rapporte Wikipédia.',
      'Pour les fourmis, cette petite ville serrée n’offre que deux sortes d’abris : un peu de terre (squares, pelouses du parc Picasso posées sur la rivière, jardins des quartiers pavillonnaires) et une masse de bâti chauffé. Les ouvrières qui défilent sur votre comptoir de cuisine ne sont que des coursières ; leur colonie attend ailleurs, sous une dalle, dans une jardinière, derrière un doublage. Notre **société de désinsectisation** ne compte pas les fourmis écrasées : elle cherche l’espèce, la brèche, et le moyen de faire parvenir un appât jusqu’à la reine.',
      'Notre équipe rayonne depuis **Saint-Maurice** et rejoint Gentilly par le périphérique ou l’A6b, du lundi au dimanche, y compris en soirée. Dans la commune, nous luttons également contre les [puces](/puces/gentilly), les [punaises de lit](/punaises-de-lit/gentilly), les [guêpes](/destruction-nid-guepes/gentilly), les [anthrènes](/anthrenes/gentilly) et les rongeurs ([dératisation à Gentilly](/deratisation/gentilly)).',
    ],
  },
  chiffres: [
    { valeur: '16 906 hab/km²', texte: 'recensés par geo.api.gouv.fr. Sur un territoire si ramassé, une colonie qui circule dans les gaines d’une tour atteint plusieurs ménages : un traitement isolé, porte close, a peu de chances de tenir.', source: GEO },
    { valeur: '22,3 %', texte: 'seulement des habitants sont propriétaires du logement qu’ils occupent ; la moyenne val-de-marnaise atteint 44,8 % (Wikipédia, 2020). Près de huit sur dix passent donc par un bailleur ou un syndic dès qu’une colonie déborde de leur appartement.', source: WIKI_VILLE },
    { valeur: '28 ans et 8 mois', texte: 'c’est l’âge record atteint en élevage par une reine de Lasius niger ; en plein air, elle frôle les vingt ans (Wikipédia). Aussi longtemps qu’elle pond, chaque ouvrière tuée laisse sa place à une autre.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'suffisent, selon l’université de Californie, pour qu’une population de fourmis fonde nettement une fois l’appât en place. Faire disparaître la colonie au complet prend parfois des semaines : mieux vaut le savoir avant de juger le résultat.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Gentilly : de la Bièvre retrouvée à l’école Lamartine, cinq décors observés',
    intro: 'Wikipédia découpe Gentilly en huit secteurs : Chaperon-Vert, cité Gabriel-Péri, Victor-Hugo, cité Frileuse, Reine-Blanche, centre-ville, plus le Plateau et le Val-de-Bièvre, essentiellement faits de pavillons. Les cinq photos qui suivent montrent des lieux de la ville où la question des fourmis se pose chaque fois autrement.',
    zones: [
      {
        nom: 'Parc du Coteau : là où la Bièvre a revu le jour',
        texte: 'En 2022, un tronçon de la **Bièvre** a été rouvert sur Gentilly et sur Arcueil, au **parc du Coteau**. Le long de ses chemins, un vieux mur de pierre, de la terre fraîche, des berges plantées : un milieu où Lasius niger peut mener ses galeries en paix, et où une souche ou une planche détrempée peut tenter la charpentière. Pour un logement voisin doté d’un jardin ou d’une terrasse en bois, la règle reste simple : dehors, on laisse faire ; quand de grosses fourmis sombres s’installent dans un abri, une clôture ou un plancher de terrasse imbibé, on agit.',
        photo: photoVille('gentilly', 'parc-coteau.jpg', 'Un chemin du parc du Coteau le long d’un mur de pierre à Gentilly', 'Le **parc du Coteau**, sur la Bièvre rouverte : terre fraîche et vieux murs abritent des colonies, gênantes seulement si elles visent une maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Coteau_Bi%C3%A8vre_-_Gentilly_(FR94)_-_2026-11-01_-_1.jpg'),
      },
      {
        nom: 'Square du 19-Mars-1962 : sous les platanes',
        texte: 'Grands **platanes**, allée de terre battue, bancs de bois, pelouse jonchée de feuilles à l’automne : le square du 19-Mars-1962 illustre ces poches vertes que la ville glisse entre ses immeubles. Au pied des arbres, la terre tassée et la litière de feuilles conviennent à la fourmi noire. Une colonie de ce genre n’entre dans un logement que si elle trouve un chemin court : rez-de-chaussée en bordure, soupirail entrouvert, jardinière collée au mur. Nous ne traitons jamais l’espace public ; nous coupons la route côté immeuble.',
        photo: photoVille('gentilly', 'square-19-mars-1962.jpg', 'Platanes, allée de terre, bancs en bois et pelouse couverte de feuilles au square du 19-Mars-1962 à Gentilly', 'Le **square du 19-Mars-1962** : au pied des platanes, une fourmilière vit sa vie ; elle ne devient votre affaire qu’en franchissant un seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_19_Mars_1962_-_Gentilly_(FR94)_-_2021-11-06_-_1.jpg'),
      },
      {
        nom: 'Anciens bains-douches : la brique de l’entre-deux-guerres',
        texte: 'Façade claire, bandeaux de **brique** : les anciens bains-douches rappellent le Gentilly ouvrier. D’après Wikipédia, les bains-douches de la commune, construits dans les années 1920 et utilisés jusque dans les années 1950, ont rouvert en 2019 comme lieu culturel consacré à l’image et au son. Avant la Seconde Guerre mondiale, Wikipédia estime insalubre le logement des trois quarts des habitants. Dans le bâti ancien, joints de brique creusés, seuils usés ou planchers qui ont connu l’humidité sont précisément les failles qu’exploitent les fourmis pour passer d’une cour à une cuisine.',
        photo: photoVille('gentilly', 'anciens-bains-douches.jpg', 'Façade claire à bandeaux de brique des anciens bains-douches de Gentilly', 'Les **anciens bains-douches** : dans les murs de brique d’autrefois, un joint creusé suffit à une colonne de fourmis pour entrer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Anciens_Bains_Douches_-_Gentilly_(FR94)_-_2021-03-09_-_1.jpg'),
      },
      {
        nom: 'Groupe scolaire Lamartine : la question des écoles',
        texte: 'Façade de brique, baies cintrées, portes « Filles » et « Garçons » : le **groupe scolaire Lamartine** réunit une maternelle et une élémentaire. En 2024, Gentilly comptait cinq écoles maternelles (694 élèves) et quatre élémentaires (930 élèves), selon Wikipédia. Goûters, restes de cantine, jus renversé : une école offre aux fourmis du sucre à hauteur d’enfant. Dans ces lieux, la bombe est exclue ; le gel, posé en microgouttes dans des fentes hors de portée, se dépose pendant les vacances ou le mercredi, et la piste est suivie jusqu’au joint de façade ou à la plate-bande qui l’alimente.',
        photo: photoVille('gentilly', 'groupe-scolaire-lamartine.jpg', 'Façade de brique aux baies cintrées et aux portes Filles et Garçons du groupe scolaire Lamartine à Gentilly', 'Le **groupe scolaire Lamartine** : dans une école, les fourmis suivent les goûters ; le traitement se fait au gel, en l’absence des enfants.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Groupe_Scolaire_Lamartine_-_Gentilly_(FR94)_-_2021-11-06_-_1.jpg'),
      },
      {
        nom: 'Saint-Saturnin, l’église du vieux village',
        texte: 'Bâtie sur les vestiges d’une abbaye, l’**église Saint-Saturnin**, classée monument historique en 1989, marque le cœur ancien de Gentilly ; la Bièvre la longeait avant d’être couverte. Autour d’un tel édifice, maçonneries anciennes, murets et vieux pavés offrent des interstices où les fourmis des gazons se logent sans dommage. Dans une maison ancienne, le point de vigilance est ailleurs : une poutre ou un linteau qui a pris l’eau au fil des années, car la charpentière s’attaque seulement au bois mouillé ou dégradé.',
        photo: photoVille('gentilly', 'saint-saturnin-2.jpg', 'Statue dans une niche de l’église Saint-Saturnin de Gentilly', 'Une **statue de l’église Saint-Saturnin** : autour des vieilles pierres du centre, les fourmis des pavés trouvent joints et interstices.', 'Ibex73', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Saturnin_de_Gentilly_(4).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Gentilly : identifier sa fourmi grâce à quatre portraits, avant tout traitement',
    intro: 'Chaque espèce a son régime, son nid, sa saison. Pour la reconnaître, photographiez-en une sur une feuille blanche, une pièce de dix centimes à côté : nous voyons alors si l’appât doit être sucré ou protéiné, ou si le problème vient du bois.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Noir brunâtre, **3 à 5 mm** par ouvrière. Sa société réunit **5 000 à 15 000** membres au fil des saisons, autour d’une reine qui dure une vingtaine d’années (record : **28 ans et 8 mois**, en laboratoire). Le nid se cache en terre, sous une pierre plate ou un pot ; les sorties se font en files serrées vers le sucré. À Gentilly, c’est la fourmi des jardinets du Plateau et du Val-de-Bièvre, et des logements de plain-pied qui bordent un square.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Gentilly, celle des jardinets pavillonnaires et des squares plantés de platanes.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ouvrière jaune pâle, longue de **1,5 à 2,5 mm**, invisible sur un sol beige. Elle ne sort pas : son monde, ce sont les **bâtiments chauffés** de bout en bout de l’année, immeubles, hôpitaux ou résidences, avec leurs cloisons creuses, leurs gaines techniques et leurs points d’eau. Écraser ou vaporiser ne fait que réduire les ouvrières visibles, pendant que le nid tient bon : il faut un gel spécifique, posé chez chacun des voisins touchés.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une tour d’habitation chauffée, une piste de fourmis jaune pâle vient du bâtiment, pas du square.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'La plus massive : l’ouvrière va de **7 à 15 mm** et la reine frôle **19 mm**. Contrairement à une idée reçue, le bois ne lui sert pas d’aliment : elle y aménage des galeries, exclusivement dans un **bois humide ou déjà altéré**. Ses ailés s’envolent principalement de **mai à juin**, avec des retardataires jusqu’en août. Des petits tas de sciure sous une poutre, une plinthe ou un poteau de clôture signent sa présence.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : près de la Bièvre rouverte ou dans une maison ancienne, elle trahit un bois qui reste mouillé.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite et d’un brun très foncé, elle s’installe dans les **pelouses**, sous les **dalles** et entre les **pavés**, où ses déblais s’accumulent en petits cônes de sable. Dehors, elle ne mérite pas qu’on la chasse. Elle devient gênante quand une colonie établie sous une terrasse découvre une fissure de seuil ou de véranda pour entrer.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : à Gentilly, elle creuse sous les dallages des cours et le long des allées des squares.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Gentilly : une rivière sous les pieds, des tours chauffées et des pavillons',
    paras: [
      'La Bièvre a longtemps façonné la ville. Wikipédia décrit son ancien tracé : elle croisait l’avenue Raspail, passait près du stade Maurice-Baquet, coulait sous les pelouses de l’actuel parc Picasso, puis sous la rue Nicolas-Debray, bâtie sur son lit, avant de longer l’église ; entre l’avenue Jean-Jaurès et la rue de la République, l’allée René-Cassin suit aujourd’hui la rivière couverte. Au XIXe siècle, blanchisseries et tanneries s’alignaient sur ses rives. En surface, ce sont les bois humides du bâti qui comptent pour les fourmis, et d’abord pour la charpentière.',
      '90,6 % d’appartements, 8,3 % de maisons, 22,3 % de propriétaires : les chiffres de 2020 cités par Wikipédia dessinent une ville d’immeubles et de locataires. Après une industrialisation rapide, les années 1950 ont vu naître des logements sociaux modernes, et la ville a grandi en hauteur, sauf au plateau Mazagran, quartier de pavillons à la limite de Montrouge. Dans une cité, une fourmi jaune pâle qui circule d’un appartement à l’autre appelle une action collective organisée par le bailleur ; dans un pavillon, la fourmi noire arrive par le jardin et se règle maison par maison.',
      'Pour Météo-France, le climat local est **océanique altéré** : hivers froids et des pluies faibles, au printemps surtout. Hors des murs, les colonies se mettent en sommeil quand il gèle et reprennent dès les journées douces ; derrière les radiateurs d’une tour, la pharaon ne marque aucune pause. Les envols de fourmis ailées, au printemps et en été, sont des essaimages : reines et mâles quittent la colonie. Une nuée au-dessus du square ne vous concerne pas ; des ailés qui sortent chaque matin d’une plinthe, si ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
      'Les espaces verts de Gentilly comprennent des squares, des pelouses posées sur la rivière couverte et les jardins des deux quartiers pavillonnaires. Pour l’horizon 2030, Wikipédia mentionne des projets de couverture du RER et de l’A6A, l’aménagement de l’Îlot Vert et des plantations sur l’avenue Paul-Vaillant-Couturier. Plus de végétation au pied des immeubles, c’est plus de terre pour les fourmis de plein air : utiles au sol selon l’université du Kentucky, elles ne justifient un traitement anti-fourmis que si elles pénètrent dans un logement. Garder jardinières et massifs à distance des façades limite ces intrusions, conseille l’université de Californie dans sa fiche.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Gentilly (94250) : la méthode, étape par étape',
    etapes: [
      { t: 'Un portrait de la fourmi', x: 'Un cliché net, une pièce posée à côté, et une vue du passage : par WhatsApp, ou bien au **07 68 07 72 19**, l’espèce se reconnaît en général sans déplacement. Le prix est fixé à ce moment-là : **120 € TTC** au minimum en appartement ; pavillon, copropriété, école ou commerce sont chiffrés gratuitement ([voir les tarifs](/tarifs/fourmis)).' },
      { t: 'La trace jusqu’à la faille', x: 'Sur place, nous suivons la colonne à rebours : joint de plinthe, trou d’évacuation sous l’évier, gaine électrique, interstice de fenêtre, fissure de seuil. Dans un jardin du Plateau, nous soulevons pots et dalles et longeons les murs jusqu’au nid.' },
      { t: 'Un gel que la colonie partage', x: 'Un **gel appât professionnel**, retenu selon l’espèce, est déposé en petites touches sur la trace. Les ouvrières s’en nourrissent, le rapportent et en font profiter toute la colonie, reine comprise. Si le nid est accessible, dehors ou dans le bois, nous le traitons aussi de façon ciblée. Le technicien qui intervient est certifié **Certibiocide**.' },
      { t: 'Calfeutrer, revoir, garantir', x: 'Chaque entrée repérée est colmatée ou signalée. La baisse se constate en général sous **48 h** ; venir à bout de la colonie complète peut prendre quelques semaines. Un contrôle suit (second passage si besoin), et la prestation reste garantie **un an**. Une attestation est remise à la demande, pour un bailleur, un syndic ou les services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Gentilly (94250) : cinq interventions typiques dans la commune',
    cas: [
      { t: 'Une colonne de fourmis noires dans un pavillon du Plateau', x: 'Elle part d’un massif, longe la façade et entre par la porte-fenêtre de la cuisine. Gel en pointillés sur son trajet et devant le seuil, joint repris, et conseil de reculer le bac de fleurs collé au mur.' },
      { t: 'Une piste jaune pâle en étage, dans une tour', x: 'Elle sort de la salle de bains, contourne le lavabo et reparaît après chaque coup d’aérosol. Le profil est celui de la pharaon. Traitement au gel uniquement, et une note pour le bailleur : si les voisins sont touchés, tous les logements doivent être traités dans la même période.' },
      { t: 'Des fourmis dans une cantine ou une classe', x: 'Une file sur un rebord de fenêtre, des fourmis sur les restes du goûter. Nous intervenons pendant les vacances ou un mercredi, déposons le gel hors de portée des enfants et remettons un compte rendu au gestionnaire de l’établissement.' },
      { t: 'De la sciure sous un plancher, dans une maison ancienne', x: 'Un tas de copeaux au pied d’une plinthe, de grosses fourmis noires de plus d’un centimètre : la charpentière creuse un bois mouillé. Nous traitons les galeries, puis remontons à la source de l’eau (gouttière, fuite, mur humide) ; sans bois sain, la colonie se réinstallerait.' },
      { t: 'Une piste dans un commerce alimentaire', x: 'Des fourmis derrière un comptoir ou dans une réserve : nous passons rideau baissé, plaçons les appâts loin des denrées et laissons une attestation utile lors d’un contrôle fondé sur le règlement (CE) 852/2004.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Gentilly : bailleur, syndic ou locataire, qui finance le traitement ?',
    paras: [
      'Selon service-public.fr, qui commente l’article 6 de la loi de 1989 sur les rapports locatifs, un logement **décent** ne doit abriter ni nuisibles ni parasites. Une colonie présente dès votre emménagement, ou entretenue par un défaut du bâtiment (joints ouverts, menuiserie dégradée), est donc en principe à sa charge. Signalez-la-lui par courrier, clichés à l’appui.',
      'Si les fourmis sont apparues après votre installation et ne touchent que votre cuisine, le coût vous revient en général, comme les petites réparations du quotidien. Dans une ville où près de huit habitants sur dix ne sont pas propriétaires, le cas d’une résidence entière n’a rien d’exceptionnel : plusieurs appartements touchés, ou des fourmis qui sortent des parties communes, et c’est au **bailleur** ou au **syndic** de lancer l’intervention. Les frais des parties communes peuvent ensuite être intégrés aux charges récupérables.',
      'Un propriétaire de pavillon au Plateau ou au Val-de-Bièvre règle sa facture lui-même, et un commerce alimentaire doit prouver qu’il tient les nuisibles en échec. Notre attestation décrit l’espèce, les pièces visitées et les accès colmatés ([nuisibles en location ou en copropriété : qui paie](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des fourmis dans un appartement de Gentilly ?', a: 'Le tarif part de **120 € TTC**. Pavillon avec jardin, copropriété, école, commerce : nous établissons un devis gratuit d’après vos photos, avant de venir ([le détail des tarifs](/tarifs/fourmis)).' },
    { q: 'J’habite une tour de la cité Frileuse et je vois des fourmis jaune pâle : pourquoi si haut ?', a: 'Elles n’arrivent sans doute pas de la rue. Minuscules et jaune pâle, elles évoquent la pharaon, hôte des immeubles chauffés, logée dans les cloisons et les gaines, qui circule d’un appartement au voisin. Ne vaporisez rien, envoyez-nous une photo et prévenez le bailleur : le traitement doit couvrir tous les appartements touchés.' },
    { q: 'Au Chaperon-Vert, séparé du centre par l’A6A, nos voisins ont aussi des fourmis : que faire ?', a: 'Écrire ensemble au bailleur, en précisant les logements et les dates. Le Chaperon-Vert s’étend sur Gentilly et sur Arcueil : un traitement cohérent suit la colonie là où elle circule, appartement après appartement puis dans les parties communes. Nous fournissons une fiche par logement.' },
    { q: 'Mon pavillon du Plateau a un jardin : les fourmis de la pelouse sont-elles à traiter ?', a: 'Non, aussi longtemps qu’elles restent dans la pelouse : elles y remuent la terre et éliminent les débris, ce qui rend service. Le traitement devient utile quand une colonne entre dans la maison, l’abri ou le garage ; nous posons alors le gel sur son trajet et refaisons le joint du seuil.' },
    { q: 'Ma maison est proche de l’ancien tracé de la Bièvre : la charpentière me menace-t-elle ?', a: 'La rivière couverte n’attire pas cette fourmi par elle-même ; ce qui l’attire, c’est un bois humide ou abîmé. Vérifiez planchers bas, lambris, dormants et poutres qui auraient pris l’eau. Des grains de sciure sous une boiserie, de grandes fourmis noires (7 à 15 mm) : photographiez et envoyez.' },
    { q: 'Des fourmis dans l’école de mes enfants à Gentilly : comment se passe un traitement ?', a: 'La commune compte neuf écoles publiques d’après Wikipédia. L’intervention se cale sur les vacances ou le mercredi, sans aérosol, avec un gel déposé dans des fentes hors de portée et un compte rendu pour le gestionnaire. C’est la direction ou la commune, qui gère les bâtiments, qui la commande.' },
    { q: 'Je vis près de l’allée René-Cassin : ses bandes d’herbe envoient-elles des fourmis chez moi ?', a: 'Elles le peuvent, comme tout espace planté : une colonie de fourmis noires ou de fourmis des gazons y trouve terre et sable. Elle n’entre que si un passage s’ouvre (seuil, soupirail, jardinière contre le mur). L’allée est un espace public ; nous traitons votre côté du mur, là où la piste pénètre.' },
    { q: 'Des fourmis dans mon appartement en plein hiver à Gentilly : est-ce possible ?', a: 'Oui. Dehors, les colonies se mettent en veille, mais une espèce installée dans un bâtiment chauffé, comme la pharaon, reste active toute l’année. Des fourmis jaune pâle en décembre derrière une plinthe ou sous l’évier doivent vous faire penser à elle : une photo nous permet de le confirmer.' },
    { q: 'Ma maison ancienne a des fourmis ailées en mai : que faire ?', a: 'Observez d’où elles sortent. Si elles émergent d’une plinthe, d’un encadrement ou d’une poutre, matin après matin, la colonie loge chez vous, et la taille vous oriente : au-delà de 7 mm, pensez à la charpentière, qui essaime surtout en mai et juin. Gardez quelques ailés dans un bocal et contactez-nous.' },
    { q: 'Je tiens un commerce alimentaire à Gentilly : intervenez-vous hors des heures d’ouverture ?', a: 'Oui : notre exterminateur passe à l’aube, après la fermeture ou un jour chômé, y compris en urgence avant un contrôle. Tout exploitant alimentaire doit maîtriser les nuisibles, selon le règlement (CE) 852/2004. Appâts tenus loin des denrées, véhicule banalisé sur demande, et une attestation à classer dans votre dossier d’hygiène.' },
    { q: 'Pourquoi les fourmis reviennent-elles après un coup de bombe ?', a: 'Parce que le jet n’atteint que les fourmis qu’il touche ; le nid, à l’abri, n’est pas concerné (université de Californie). Les fumigènes, de leur côté, ne pénètrent pas jusqu’aux insectes cachés (université du Kentucky). Et un insecticide laissé sur la piste dissuade ensuite les ouvrières de toucher au gel.' },
    { q: 'Combien de temps l’appât met-il à agir ?', a: 'Les premiers résultats apparaissent en général en **48 h**. Pour une chute nette, l’université de Californie avance 5 à 10 jours, et il arrive que la colonie mette des semaines à s’éteindre. Voir des fourmis groupées autour du gel au début est rassurant : elles s’en chargent.' },
    { q: 'Que faut-il faire pendant que le gel agit ?', a: 'Ne pas nettoyer la piste, ne rien vaporiser, ne pas déplacer les gouttes. En parallèle, ranger dans des boîtes fermées tout ce qui est sucré, ainsi que les croquettes, pour que le gel reste l’offre la plus attractive de la cuisine.' },
    { q: 'Le gel est-il compatible avec un bébé, un chat ou un chien ?', a: 'Les doses sont infimes et posées là où ni une main ni une truffe n’accèdent : fissures, dessous d’électroménager, boîtiers. Dites-nous s’il y a un nourrisson ou un animal : nos emplacements en tiennent compte, et nous vous les désignons avant de repartir.' },
    { q: 'Ces petits insectes de la cuisine sont-ils des fourmis ou des cafards ?', a: 'Une fourmi a la taille pincée, des antennes coudées, et avance en procession. Un jeune cafard est trapu, sans étranglement, et court vers l’ombre quand on allume. Pour les blattes, consultez notre page [cafards à Gentilly](/cafards/gentilly).' },
    { q: 'Et si les fourmis réapparaissent quelques mois plus tard ?', a: 'Notre engagement dure **un an** : la même espèce revenue dans une pièce traitée, c’est une nouvelle visite pour constater et compléter. Il suffit de ne pas pulvériser sur l’appât et de nous écrire dès les premières fourmis.' },
    { q: 'Intervenez-vous en urgence le week-end à Gentilly ?', a: 'Oui, tous les jours, soirées comprises. Crèche, chambre de nourrisson ou cuisine de restaurant envahie : ces cas sont servis d’abord. Pour être rappelé, une photo sur WhatsApp ou un appel au **07 68 07 72 19**.' },
    { q: 'Pourquoi ne pas boucher tout de suite le trou par où elles entrent ?', a: 'Parce que la colonie, privée de cette entrée, en ouvrirait une autre, plus difficile à repérer. Nous laissons d’abord les ouvrières emporter le gel, puis nous calfeutrons seuils, appuis de fenêtre et traversées de canalisations, démarche que recommande l’université du Kentucky une fois la piste remontée.' },
    { q: 'Intervenez-vous dans les villes voisines de Gentilly ?', a: 'Oui : [Arcueil](/fourmis/arcueil), avec qui Gentilly partage le Chaperon-Vert et la Bièvre rouverte, [Le Kremlin-Bicêtre](/fourmis/le-kremlin-bicetre), relié par l’avenue Jean-Jaurès, et [Montrouge](/fourmis/montrouge), à la limite du plateau Mazagran. Au nord, la commune touche Paris.' },
    { q: 'Comment demander un devis à Gentilly ?', a: 'Une photo de la fourmi et de son passage, adressée sur WhatsApp, ou un appel au **07 68 07 72 19**. En retour : l’espèce, l’ampleur probable de la colonie et un prix écrit, offert, sans obligation d’accepter.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Gentilly (94250) : 7 points à garder en tête',
      points: [
        '**Coût** : 120 € TTC minimum pour un appartement ; pavillon, école, commerce ou copropriété sur devis gratuit ([tarifs](/tarifs/fourmis)).',
        '**Identifier d’abord** : Lasius des jardinets, pharaon des tours, charpentière des poutres humides ou Tetramorium des dalles.',
        '**Remonter la piste** jusqu’à la faille d’entrée avant de déposer quoi que ce soit.',
        '**Un gel pour la reine**, transporté au nid par les ouvrières : c’est lui qui mène à l’élimination de la colonie.',
        '**Ni bombe ni fumigène** avant notre visite : le nid reste intact et l’appât perd son attrait.',
        '**Un an garanti**, attestation remise sur demande.',
        '**Intervention tous les jours**, en soirée aussi, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Nos chiffres sur les ouvrières, les reines et les appâts sont tirés de sources universitaires et encyclopédiques citées plus bas. Comment s’organise une colonie ? Réponse dans [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Insecte non identifié ? Essayez notre [outil de reconnaissance des nuisibles](/identifier-nuisible), puis voyez sur la page [traitement des fourmis](/services/fourmis) comment nous procédons, ou [nos fiches espèces](/fourmis).',
    methodes: {
      titre: 'Nos méthodes de traitement contre les fourmis à Gentilly',
      intro: 'Une fourmi noire qui entre par un seuil du Plateau, une pharaon qui court dans les gaines d’une tour, une charpentière logée dans une poutre humide : chaque cas a son outil.',
      items: [
        { t: 'L’appât ajusté', x: 'Les besoins d’une colonie changent avec l’espèce et la saison : tantôt sucre, tantôt protéines ou graisses. Nous sélectionnons le gel selon ce besoin ; déposé en microgouttes, il circule dans le nid jusqu’à la reine.' },
        { t: 'L’action sur le nid', x: 'Si nous accédons au nid, sous une dalle de jardin, dans un pot ou dans une boiserie, notre technicien **Certibiocide** le traite directement, en complément du gel. Chez la charpentière, ce sont les galeries du bois qui reçoivent le produit.' },
        { t: 'Le colmatage', x: 'Une fois la piste remontée, seuils, bas de fenêtres, gaines et traversées de tuyaux sont bouchés : c’est la méthode exposée par l’université du Kentucky.' },
        { t: 'L’humidité et la végétation', x: 'Nous repérons fuites, gouttières défaillantes et massifs plaqués contre les murs : un bois sec et une façade dégagée découragent les fourmis, rappelle l’université de Californie.' },
        { t: 'Les produits que nous laissons de côté', x: 'Pas de pulvérisation sur les pistes tant que l’appât fait son œuvre, pas de fumigène : l’effet visible est immédiat, mais la colonie, elle, survit.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier les fourmis de Gentilly à notre société de désinsectisation',
      items: [
        { t: 'Un tarif posé d’emblée', x: 'Un appartement coûte 120 € TTC au minimum ; tout autre lieu reçoit un devis écrit sans frais.' },
        { t: 'Une espèce nommée', x: 'Chaque fourmi a ses goûts : sans identification, l’appât risque d’être ignoré.' },
        { t: 'La reine en ligne de mire', x: 'Nous visons la colonie entière, pas seulement les ouvrières qui passent sous vos yeux.' },
        { t: 'La certification Certibiocide', x: 'Produits professionnels autorisés, posés en quantités infimes, loin des enfants et des animaux.' },
        { t: 'Des conseils sur le bâti', x: 'Joints, seuils, boiseries humides : nous vous expliquons comment couper la route aux fourmis.' },
        { t: 'Une équipe proche', x: 'Partis de Saint-Maurice, nos techniciens reviennent contrôler à Gentilly, du Chaperon-Vert au Plateau.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Gentilly : les gestes utiles et ceux à éviter',
      faire: [
        'Mettre **sucre, miel, sirops et céréales** dans des récipients bien fermés.',
        'Vider le bol de **croquettes** entre les repas de l’animal.',
        'Noter le **chemin** suivi par les fourmis et l’endroit où il s’arrête.',
        'Faire une **photo** rapprochée d’une fourmi, une pièce posée à côté.',
        'Signaler la présence de **fourmis ailées** ou de **sciure**.',
      ],
      eviter: [
        'Asperger la colonne avec un **spray** insecticide.',
        'Allumer un **diffuseur fumigène**.',
        'Frotter le passage au **vinaigre** ou à la Javel la veille du rendez-vous.',
        'Multiplier les **appâts achetés en magasin**.',
        'Reboucher l’**accès** avant que nous l’ayons localisé.',
      ],
      note: 'Les fourmis se concentrent autour de l’évier ? Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les bons gestes.',
    },
    tarifsIntro: 'À Gentilly, un traitement anti-fourmis se chiffre selon l’espèce, le nombre de pièces et l’éventuel jardin, cour ou palier à inclure. Le prix vous parvient sur photo, avant tout trajet.',
    garantie: {
      titre: 'Des fourmis réapparaissent à Gentilly ? Notre garantie d’un an',
      paras: [
        'Un retour a en général une explication proche : colonie voisine passée par un autre accès (jardinière, logement mitoyen, gaine), un bois qui n’a pas séché pour la charpentière, ou un coup de bombe qui a décimé les porteuses avant leur retour au nid.',
        'Durant **un an**, si l’espèce traitée reparaît là où nous avons œuvré, nous repassons pour constater et prolonger le traitement. Si la colonie vient des parties communes ou d’un autre logement, notre rapport écrit vous permet de solliciter le bailleur ou le syndic.',
      ],
    },
    pros: {
      titre: 'Écoles, commerces, bailleurs de Gentilly : organiser la lutte contre les fourmis',
      intro: 'Là où les immeubles se touchent, une colonie dépasse vite un seul local. Nous adaptons le traitement au lieu et laissons une trace écrite de chaque passage.',
      items: [
        { t: 'Écoles et crèches', x: 'Interventions pendant les vacances ou le mercredi, gel inaccessible aux enfants, compte rendu pour le gestionnaire.' },
        { t: 'Commerces alimentaires', x: 'Passage hors ouverture, appâts éloignés des denrées, attestation pour les contrôles fondés sur le règlement (CE) 852/2004.' },
        { t: 'Bailleurs sociaux', x: 'Traitement logement par logement, puis des parties communes, indispensable face à une pharaon installée dans les gaines.' },
        { t: 'Bureaux et lieux culturels', x: 'Espaces chauffés en continu, cuisines d’équipe : identification précise et pose discrète, en dehors des heures d’ouverture.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à Gentilly : garder la maison fermée',
      items: [
        { t: 'Fissures et joints', x: 'Reprenez seuils et carrelages aux joints fendus, et bouchez les passages de tuyaux sous l’évier.' },
        { t: 'Façade dégagée', x: 'Pas de paillis, de pot ni de plante grimpante contre le mur : ce sont des ponts vers l’intérieur.' },
        { t: 'Bois au sec', x: 'Faites réparer fuites et gouttières, aérez les pièces humides, changez une boiserie pourrie : la charpentière ne vise que ce bois-là.' },
        { t: 'Cuisine nette', x: 'Effacez les traces sucrées, couvrez les fruits, descendez la poubelle le soir.' },
        { t: 'Œil ouvert au printemps', x: 'Dès les premières journées douces, jetez un œil aux seuils et aux appuis de fenêtre.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Gentilly (94250) : notre société de désinsectisation répond vite',
      paras: [
        'Une cuisine de restaurant envahie avant une inspection, une chambre d’enfant colonisée, des ailés qui sortent par dizaines d’un mur : ces **urgences** passent en tête, dimanche et soir compris.',
        'Envoyez une photo sur WhatsApp ou appelez le **07 68 07 72 19** ; un rappel suit avec tarif et créneau. Notre **exterminateur** quitte Saint-Maurice muni de gels pour chacune des quatre espèces présentées ici.',
      ],
    },
    mairieNote: 'À Gentilly, une colonie dans les parties communes d’une résidence relève du bailleur ou du syndic, à qui écrire en premier. Faute de réponse, et si la salubrité de la résidence en pâtit, la mairie peut être alertée.',
  },
}

export default fiche
