// Puces à Ris-Orangis (91130), refonte du 24/12/2026. Fil de la page : la vie d’une puce, stade par stade, et le geste utile contre chacun.
// Faits : geo.api (91521), Insee RP 2023 (9 109 appartements sur 12 465 logements, 3 294 maisons, 6 076 résidences principales achevées de
// 1946 à 1970, 29,1 % de ménages en HLM, un hôtel), Wikipédia (quartiers, relief, gares, limites communales).
// Limitrophe avec page puces : Évry-Courcouronnes (Viry-Châtillon n’est pas limitrophe). Écartés : fondation et hôpital, nombre de logements
// sociaux 2009, population du Plateau (chiffre manquant), nombre exact de gares, emplacement précis de la place des Fêtes.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91521', 'Ris-Orangis')
const WIKI_VILLE = wiki('Ris-Orangis', 'quartiers, relief, gares, communes limitrophes')
const INSEE_RIS = { label: 'Insee, dossier complet, Ris-Orangis (91521) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91521' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Une puce a quatre vies : elle est œuf, puis larve, puis cocon, et seulement ensuite cet insecte qui saute et qui pique. Chaque âge a sa cachette et son point faible. Cette page suit l’animal du premier au dernier jour dans un logement de Ris-Orangis, pour que vous sachiez quel geste sert à quoi, et ce qui revient au traitement professionnel.',
  societe: {
    titre: 'Société de désinsectisation à Ris-Orangis (91130) : viser quatre stades, pas un seul insecte',
    paras: [
      'Vous avez écrasé une puce sur le carrelage et vous pensez en être débarrassé ? Celle que l’on voit appartient à une minorité. Sur cent puces présentes dans un foyer, à peu près cinquante sont des œufs, trente-cinq des larves, dix des cocons et **cinq seulement des adultes**. Se battre contre les seules bêtes qui sautent, c’est donc laisser les autres grandir tranquillement sous le tapis.',
      'À Ris-Orangis, le décor de cette croissance change avec l’adresse. La commune descend du plateau d’Orangis vers la Seine ; on y trouve de grands ensembles, des rues de pavillons et un quartier de gare. Un sol souple d’appartement, un vieux plancher de coteau ou une descente de garage n’offrent pas les mêmes recoins à une larve. Nous commençons par chercher où elle a pu se nourrir et se cacher, puis nous choisissons les surfaces à traiter.',
      'Notre **société de désinsectisation** est installée à Saint-Maurice, dans le Val-de-Marne. Des techniciens titulaires du **Certibiocide** interviennent chaque jour de la semaine, y compris en soirée et le week-end. Le devis ne coûte rien et peut démarrer avec une simple photo. Vous n’êtes pas certain du coupable ? Les boutons alignés sur le haut du corps et les traces noires sur un matelas orientent plutôt vers la page [punaises de lit à Ris-Orangis](/punaises-de-lit/ris-orangis).',
    ],
  },
  chiffres: [
    { valeur: '50 / 35 / 10 / 5', texte: 'c’est, en pourcentage, la répartition entre œufs, larves, cocons et adultes dans une population de puces. Quatre nombres qui expliquent à eux seuls pourquoi l’on en revoit après avoir cru les avoir toutes tuées.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'séparent l’œuf de la puce adulte, selon la chaleur et l’humidité de la pièce. Le même insecte peut boucler son cycle en deux semaines ou prendre près de six mois.', source: WIKI_FELIS },
    { valeur: '9 109', texte: 'appartements sont recensés à Ris-Orangis, soit 73,1 % des logements (Insee, 2023). On vit donc surtout en immeuble, avec un palier, une cave ou un local partagés. Ce nombre décrit le parc, il ne mesure aucune infestation.', source: INSEE_RIS },
    { valeur: '6 076', texte: 'résidences principales rissoises ont été achevées entre 1946 et 1970, plus d’une sur deux (52,4 %). Depuis, les revêtements ont pu être superposés : nous regardons les bords et les raccords, où un œuf peut glisser.', source: INSEE_RIS },
  ],
  quartiers: {
    titre: 'Puces à Ris-Orangis (91130) : dans quel recoin chaque stade se cache, du fleuve au plateau',
    intro: 'Voici cinq morceaux de la ville et, pour chacun, l’âge de la puce que l’on risque le plus de négliger. Ces lieux servent d’exemples d’habitat : les citer ne signifie pas que des puces y ont été trouvées.',
    zones: [
      {
        nom: 'La gare et les Docks de Ris : l’adulte qui voyage',
        texte: 'Entre les Docks et le Val de Ris, la gare voit passer des sacs, des caisses de transport et des chiens en laisse. Une puce adulte reste sur l’hôte qui la nourrit : le suspect du voyage est donc **l’animal**, bien plus que votre manteau. Si vous rentrez avec un chat gardé ailleurs, ouvrez la caisse sur un sol dur, pas sur le lit. La couverture va directement au lavage. C’est à ce stade, avant la première ponte dans l’appartement, que tout est le plus simple.',
        photo: photoVille('ris-orangis', 'gare.jpg', 'Façade crème de la gare de Ris-Orangis, volets gris à l’étage, grilles et rideaux métalliques au rez-de-chaussée', 'La **gare de Ris-Orangis** : au retour d’un séjour avec l’animal, la caisse s’ouvre sur du carrelage et sa couverture part au lavage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ris_Orangis_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les Hameaux de la Roche : le cocon qui passe l’hiver',
        texte: 'Il neige dehors, le salon est chauffé et l’on se croit à l’abri jusqu’au printemps. Erreur de calendrier : la puce de maison vit à la température de la maison. Dans une pièce moins chauffée, une loggia fermée ou une chambre d’amis, l’insecte formé peut patienter **jusqu’à douze mois** dans son cocon. Au nord de l’ancienne nationale 7 comme ailleurs, regardez donc ces pièces de demi-saison : sous le lit pliant, au dos d’une malle, le long de la plinthe côté mur froid.',
        photo: photoVille('ris-orangis', 'hameaux-roche.jpg', 'Chute de neige la nuit, vue d’un balcon orné d’une guirlande rouge et verte, lampadaires et chaussée blanche en contrebas', 'Les **Hameaux de la Roche** sous la neige : le froid du dehors ne vide pas les cocons installés dans une pièce habitée.', 'Romu91', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Neige_Hameaux_de_la_Roche_-_18_décembre_2010_-_panoramio.jpg'),
      },
      {
        nom: 'Grand Bourg et l’Écorne-Bœuf : l’œuf tombé à côté de la niche',
        texte: 'Clôtures, portails, murs de meulière : au sud-est, le chemin de l’Écorne-Bœuf marque la limite avec Évry-Courcouronnes et le pavillon reprend ses droits. L’animal y a plusieurs lits, un dans la maison et un dehors. Comme l’œuf ne colle pas au poil, il **tombe là où la bête se repose**. Passez en revue l’auvent, le tapis de la niche, le fauteuil relégué sous un abri. Puis comparez : un coussin utilisé tous les jours demande plus d’attention qu’une pelouse où le chien ne fait que courir.',
        photo: photoVille('ris-orangis', 'ecorne-boeuf.jpg', 'Petite rue en légère descente entre un haut mur de meulière et une rangée de clôtures et de pavillons, un banc à gauche', 'Le **chemin de l’Écorne-Bœuf** : dans un secteur de pavillons, le lit d’extérieur du chien compte autant que celui du salon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Écorne_Bœuf_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Du Moulin à Vent au Plateau, jusqu’à la voie verte : la larve sous le tapis',
        texte: 'Dans ces grands ensembles, l’essentiel se joue entre quatre murs. La larve fuit la lumière et s’enfonce : bord d’un tapis, dessous de canapé, jointure d’un revêtement. Au retour d’une marche le long de l’aqueduc, on pense à regarder les pattes du chien ; on pense moins à soulever son couchage. Faites-le une fois par semaine, en **retournant le tapis** au lieu d’en aspirer seulement le dessus. Si des piqûres surviennent sans aucun animal chez vous, demandez à votre bailleur si des rongeurs sont signalés en cave et lisez [dératisation à Ris-Orangis](/deratisation/ris-orangis).',
        photo: photoVille('ris-orangis', 'voie-verte-vanne.jpg', 'Large chemin de terre claire bordé de grillages verts et d’arbres au feuillage dense, un touret de câble sur le côté', 'La **voie verte de l’aqueduc de la Vanne** : après la promenade, le dessous du couchage mérite un regard, pas seulement les pattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_Aqueduc_Vanne_-_Ris-Orangis_(FR91)_-_2024-05-18_-_1.jpg'),
      },
      {
        nom: 'La place des Fêtes, le soleil et l’ombre',
        texte: 'Une pelouse claire au milieu, une ceinture d’arbres sombres autour : cette place résume ce que craint une jeune puce et ce qu’elle supporte. En plein soleil, œufs et larves **se dessèchent** ; à l’ombre humide, ils tiennent mieux. Transposez la leçon dans votre jardin ou votre cour. Le milieu du gazon a peu d’intérêt, le dessous d’un escalier ou d’une haie basse en a davantage, surtout si un chat y fait la sieste. C’est là qu’il faut ratisser, dégager et laisser entrer la lumière.',
        photo: photoVille('ris-orangis', 'place-fetes.jpg', 'Pelouse ensoleillée vue depuis l’ombre de grands arbres, drapeaux et massif au fond', 'La **place des Fêtes** : la même frontière entre ombre et soleil existe dans un jardin, et c’est le côté sombre qu’il faut entretenir.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_Place-des-Fetes.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une puce à chaque âge dans un logement de Ris-Orangis',
    intro: 'Trois stades sur quatre ne sautent pas, et on les confond avec de la poussière. Voici de quoi ne pas passer à côté, avec une loupe ou l’appareil photo du téléphone.',
    items: [
      {
        nom: 'L’adulte : mince de face, haut de profil',
        texte: 'Posez-la sur un ruban adhésif et regardez-la de côté : la puce est **comprimée latéralement**, comme une graine que l’on aurait pincée. Cela lui permet de filer entre les poils. Elle mesure 1 à 3 mm, sa couleur va vers le brun foncé, elle n’a pas d’ailes. Un petit insecte rond qui vole est donc autre chose, et un insecte ovale qui marche sans bondir aussi. Sur nos chiens et nos chats, plus de 90 % des puces trouvées appartiennent à une même espèce, la puce du chat.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : 5 % des effectifs à peine, mais le seul stade que l’on remarque dans un salon rissois.' },
      },
      {
        nom: 'La larve : un fil qui se tortille',
        texte: 'Prenez une lampe rasante et soulevez doucement le couchage. Un filament blanchâtre de quelques millimètres, dépourvu de pattes, qui se replie dès qu’on l’éclaire : voilà la larve. Elle se nourrit surtout des **grains noirs** laissés par les adultes, du sang digéré, d’où sa présence là où l’animal se couche. Une larve de mite ou d’anthrène peut l’imiter ; dans le doute, photographiez-la à côté d’une pièce de monnaie.',
        photo: { ...PH_LARVE, legende: 'La **larve** : elle ne pique personne et ne saute pas, mais elle annonce les adultes à venir.' },
      },
      {
        nom: 'Le cocon : de la poussière qui ne s’envole pas',
        texte: 'Soufflez dessus. Un mouton de poussière part, un cocon reste. La larve l’a tissé dans une soie collante où s’accrochent sable, fibres et poils, si bien qu’il prend la couleur du sol. Cherchez **l’alignement** : plusieurs petits grains au même niveau, contre une plinthe ou dans l’angle d’un placard. C’est le stade le mieux protégé, et celui qui explique les retours tardifs.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** en rang au pied d’un mur : chacun peut abriter une puce prête à sortir au premier passage.' },
      },
      {
        nom: 'La piqûre : la signature du quatrième âge',
        texte: 'Seul l’adulte pique. Il bondit à environ 18 cm de haut, ce qui place la cheville et le bas du mollet à sa portée. Des boutons rouges **par petits groupes** à cette hauteur, plus nets chez une personne que chez une autre, font penser à lui sans rien prouver : un diagnostic se fait sur l’insecte, pas sur la peau. Si les marques gonflent, s’infectent ou s’étendent, montrez-les à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **boutons groupés** : ils disent qu’un adulte est passé, pas combien d’œufs l’ont précédé.' },
      },
    ],
  },
  local: {
    titre: 'De l’œuf au premier saut : biographie d’une puce dans un appartement du Moulin à Vent',
    paras: [
      '**Acte I, l’œuf.** Imaginons une chatte endormie sur le canapé d’un trois-pièces. Une puce femelle, installée dans son pelage, pond environ vingt-cinq œufs par jour. Lisses et ronds, ils roulent entre les poils et se dispersent sur le tissu, le tapis, le chemin vers la gamelle. Rien ne se voit, rien ne gratte. **Le geste qui compte ici est l’aspirateur** : sur une moquette, il retire autour de 90 % des œufs. Le lavage à 60 °C du plaid et de la housse fait le reste. Changer la chatte de pièce chaque soir, en revanche, ne ferait que semer plus loin.',
      '**Acte II, la larve.** L’œuf éclot, une larve en sort et disparaît dans les fibres. À partir de maintenant, l’aspirateur perd de sa force : accrochée au fond du tapis, la larve lui échappe trois fois sur quatre ou davantage, puisqu’il n’en capture que 15 à 27 %. **C’est l’âge du régulateur de croissance.** Déposé avec l’insecticide sur les sols et les textiles, il empêche les jeunes stades de devenir adultes. L’air sec et la lumière lui sont aussi défavorables : soulevez, retournez, ouvrez les rideaux.',
      '**Acte III, le cocon.** Repue, la larve se tisse un abri et se transforme. Dans sa coque poussiéreuse, elle craint peu nos produits. Une fois formée, la puce attend un signal : une pression, une vibration, la chaleur d’un passant. Tout cela promet un hôte. **Le bon geste est paradoxal : il faut remuer.** Marcher dans la pièce, passer l’appareil chaque jour ou un jour sur deux, rouvrir la chambre d’amis, voilà ce qui fait sortir les retardataires vers une surface traitée. Laisser un appartement fermé en espérant les affamer produit l’effet inverse.',
      '**Acte IV, l’adulte.** Elle a sauté sur la chatte, ou sur vous. Une fois nourrie, elle pondra, et l’histoire repart : une seule femelle peut laisser **1 000 à 2 000 œufs** au cours de son existence. L’insecticide professionnel vise ce stade dans l’habitat, le vétérinaire s’en charge sur l’animal. Si l’un des deux manque, l’acte I recommence. Comprendre cette boucle évite aussi une déception classique : les quelques puces aperçues les jours suivants sont en général des cocons qui s’ouvrent, pas une preuve que rien n’a marché.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Ris-Orangis (91130) : une étape pour chaque âge de l’insecte',
    etapes: [
      { t: 'Dater l’histoire', x: 'Quand avez-vous vu la première puce ? Y a-t-il un animal, une absence, un emménagement, un meuble arrivé il y a peu ? Au **07 68 07 72 19**, par téléphone ou WhatsApp, ces repères nous disent si l’on a affaire à une ponte récente ou à de vieux cocons. Nous établissons alors un devis gratuit, **dès 120 € TTC** pour un appartement. Le détail figure sur [le tarif d’un traitement anti-puces](/tarifs/puces).' },
      { t: 'Retrouver le berceau', x: 'Sur place, le technicien remonte la piste jusqu’au lieu où l’animal se repose le plus. Autour de ce point, il inspecte les plinthes, les fentes, l’envers des tapis et les coutures des sièges. Il descend à la cave ou monte sous les combles si un indice l’y conduit. Un berceau bien localisé évite de traiter à l’aveugle.' },
      { t: 'Frapper les deux bouts du cycle', x: 'L’**insecticide professionnel** atteint les puces écloses, le **régulateur de croissance** qui l’accompagne arrête les œufs et les larves avant l’âge adulte. La **vapeur sèche** s’ajoute sur le canapé, le matelas ou les coussins. L’animal n’est jamais traité par nous : son vétérinaire décide.' },
      { t: 'Attendre les derniers cocons', x: 'Des adultes peuvent encore émerger pendant deux semaines environ. Vous passez l’aspirateur et jetez le sac dehors, sans laver les sols à grande eau tant que le technicien ne vous l’a pas permis. Si l’activité se maintient, un second passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Ris-Orangis (91130) : cinq énigmes types, et le stade qui les explique',
    cas: [
      { t: 'Situation type 1 : « Elles sont revenues trois semaines après le grand ménage »', x: 'Dans un appartement du Plateau, on a lavé, frotté, aspiré tout un samedi, et le calme a duré quinze jours. Le stade en cause est la larve. L’appareil a emporté des œufs et laissé une part des larves, qui ont eu le temps de s’envelopper puis de sortir. Il fallait un régulateur de croissance, pas un second samedi de corvée.' },
      { t: 'Situation type 2 : « Personne n’a vécu ici depuis l’été »', x: 'On ouvre un studio proche de la gare, on pose un carton, et dix puces sautent. Ce sont les cocons. En l’absence d’occupants, l’émergence des adultes peut être retardée, puis vos pas la déclenchent. Ressortez, notez la date pour votre bailleur et ne posez pas les valises sur la moquette.' },
      { t: 'Situation type 3 : « Le chat est traité, pourtant il en a encore une »', x: 'Dans ce pavillon de Grand Bourg, le vétérinaire a fait sa part. L’adulte trouvé dans le pelage vient de naître sous le buffet et a rejoint le premier hôte passé à portée. Rien à reprocher au soin de l’animal : c’est le logement qui n’a pas encore reçu le sien.' },
      { t: 'Situation type 4 : « Des grains blancs et noirs sur la couverture »', x: 'Du sel et du poivre, dit la grand-mère. Le blanc peut correspondre à des œufs, le noir à des déjections. Posez quelques grains foncés sur un papier absorbant humide : une auréole rougeâtre indique du sang digéré. Vous tenez l’acte I, avant l’invasion. Vétérinaire, lessive chaude et photo pour nous, dans cet ordre.' },
      { t: 'Situation type 5 : « Aucun animal, mais des piqûres dans l’entrée »', x: 'Au rez-de-chaussée d’un immeuble, les marques se concentrent près de la porte. L’adulte vient alors d’ailleurs : ancien locataire, bête errante, rongeurs en sous-sol. On inspecte de part et d’autre du seuil et l’on prévient le gestionnaire. L’article [des puces sans animal à la maison](/blog/puces-maison-sans-animal) détaille ces pistes.' },
    ],
  },
  quiPaie: {
    titre: 'À Ris-Orangis, l’âge de l’infestation aide aussi à savoir qui paie',
    paras: [
      'Une puce trouvée le jour de la remise des clés ne raconte pas la même chose qu’une puce trouvée après trois ans avec deux chiens. La loi du 6 juillet 1989 demande au bailleur de remettre un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Des cocons qui s’ouvrent dès l’emménagement sont donc un élément à consigner vite, avec photos datées et lettre au propriétaire. Près d’un ménage rissois sur trois (29,1 %) loue un logement HLM : le réflexe écrit est le même, adressé cette fois à l’organisme ou au gardien.',
      'Quand le locataire ou son animal est à l’origine du problème, la facture peut lui revenir. Entre les deux, il reste une zone grise, car le cycle de l’insecte brouille les dates : un œuf d’hier et un cocon de l’an passé donnent la même puce. Faites constater, comparez avec l’état des lieux et demandez conseil à l’**ADIL** avant de vous fâcher. Nous pouvons remettre une attestation d’intervention, qui décrit ce qui a été fait et où ; elle ne tranche pas les responsabilités.',
      'Dans une copropriété, le propriétaire occupant règle le traitement de son appartement. Le hall, l’escalier, les caves communes relèvent du syndic. En location, la désinsectisation des parties communes figure parmi les charges récupérables. Pour aller plus loin, notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe les cas en revue.',
    ],
  },
  faq: [
    { q: 'Quel stade de la puce est le plus difficile à éliminer ?', a: 'Le cocon. Sa soie couverte de débris protège la puce en formation des produits comme de l’aspirateur. On ne le détruit pas d’un coup : on provoque sa sortie en remuant la pièce, et l’adulte rencontre alors une surface traitée.' },
    { q: 'Quelles puces piquent dans mon appartement du Plateau, les jeunes ou les adultes ?', a: 'Uniquement les adultes. Ni l’œuf, ni la larve, ni le cocon ne peuvent vous piquer. Si vous avez des boutons, une puce a donc déjà accompli tout son développement quelque part, chez vous ou sur un animal qui vous a rendu visite.' },
    { q: 'À quoi ressemble un œuf de puce ?', a: 'À un minuscule grain blanc et lisse, plus petit qu’un grain de sel fin. Sur un plaid foncé, on le distingue parfois à la loupe. Il n’est pas collé, à la différence d’une lente de pou : secouez le tissu et il tombe.' },
    { q: 'La neige à Ris-Orangis met-elle fin aux puces de la maison ?', a: 'Non. Le gel agit dehors, pas sous un canapé à vingt degrés. Dans une pièce fraîche, le développement ralentit et l’insecte peut patienter dans son cocon. L’hiver reste un bon moment pour un traitement anti-puces, car les animaux rentrent davantage et leurs couchages sont faciles à repérer.' },
    { q: 'Combien de temps faut-il pour se débarrasser des puces après votre passage ?', a: 'Comptez quelques semaines après le traitement avant le silence complet. Les derniers cocons s’ouvrent pendant deux semaines environ et le nombre d’insectes doit baisser peu à peu. Une activité encore nette au-delà de quatre semaines justifie de nous rappeler, car un nouveau traitement peut être nécessaire.' },
    { q: 'Pourquoi un pavillon de Grand Bourg se chiffre-t-il sur devis ?', a: 'Parce que ses surfaces varient trop d’une maison à l’autre. Un étage, un sous-sol, trois tapis ou un escalier recouvert changent le travail à faire. L’appartement, lui, a un prix de départ : 120 € TTC. Dans les deux cas, l’estimation est gratuite.' },
    { q: 'Mon chien court autour du lac des Docks : peut-il y prendre des puces ?', a: 'C’est possible au contact d’un autre animal ou dans un coin ombragé où passent des chats ou des bêtes sauvages. L’eau du lac n’en produit pas. Brossez-le au retour et tenez à jour la protection conseillée par le vétérinaire, sans renoncer à la promenade.' },
    { q: 'Faut-il traiter toute ma maison des coteaux si je n’ai vu des puces que dans une pièce ?', a: 'Pas forcément tout, mais au moins tout ce que l’animal partage. L’adulte se montre à un endroit, ses œufs sont tombés partout où la bête s’est arrêtée. L’inspection fixe la limite : pièce, couloir, étage, parfois l’ensemble.' },
    { q: 'Le régulateur de croissance, c’est quoi au juste ?', a: 'C’est une substance qui perturbe le passage d’un stade au suivant. L’œuf ou la larve exposés n’atteignent pas l’âge de se reproduire. Il ne foudroie pas l’adulte, voilà pourquoi nous l’associons à un insecticide au lieu de l’employer seul.' },
    { q: 'Puis-je congeler le coussin du chat pour tuer les œufs ?', a: 'Ne misez pas dessus. Un congélateur domestique, une durée approximative et un coussin épais donnent un résultat incertain. Le lavage à 60 °C, suivi d’un séchage complet, est plus simple à réussir. Ce qui ne supporte pas l’eau chaude se montre au technicien.' },
    { q: 'Ma cave du chemin de l’Écorne-Bœuf sent l’humidité, est-ce un nid à puces ?', a: 'L’humidité aide les larves à survivre, elle ne les fait pas apparaître. Il faut aussi un animal qui y dorme ou y circule : chat de la maison, hérisson, souris. Cherchez d’abord ces traces. Si ce sont des rongeurs, voyez [souris à Ris-Orangis](/souris/ris-orangis).' },
    { q: 'Est-ce grave si l’on interrompt l’aspirateur après cinq jours ?', a: 'Ce serait dommage. À cinq jours, une partie des cocons est encore close. Après un traitement, continuez chaque jour ou tous les deux jours pendant deux semaines au moins, même si vous ne voyez plus rien. L’appareil retire les œufs restants et réveille les puces cachées.' },
    { q: 'Un locataire du Moulin à Vent doit-il prévenir le gardien ?', a: 'Oui, dès que des piqûres se répètent ou qu’un voisin en parle. Donnez la date, l’étage et une photo de l’insecte. Le gardien ou le bailleur peut alors vérifier les caves et les halls, que vous ne pouvez pas faire traiter seul.' },
    { q: 'Une bombe insecticide tue-t-elle les larves au fond du tapis ?', a: 'N’y comptez pas. Le brouillard d’un fumigène retombe sur ce qui est exposé, alors que larves et cocons vivent sous les meubles et dans les fibres. L’université du Kentucky ne recommande pas ces appareils contre les puces. Signalez-nous tout produit déjà employé.' },
    { q: 'À partir de quel âge un chaton peut-il être protégé ?', a: 'Seul le vétérinaire peut répondre, car tout dépend de son poids et de son état. N’appliquez rien de votre propre chef, surtout pas un produit prévu pour un chien. En attendant la consultation, changez et lavez son linge de couchage chaque jour.' },
    { q: 'Que risque un enfant qui avalerait une puce ?', a: 'Le plus probable est qu’il ne se passe rien. Dans de rares cas, une puce porteuse peut transmettre le ténia Dipylidium caninum, un ver connu surtout chez le chien et le chat. Si vous voyez de petits segments blancs dans les selles, consultez un médecin.' },
    { q: 'Traitez-vous les immeubles et les hôtels de Ris-Orangis ?', a: 'Oui, sur devis. Avant le traitement d’une copropriété, nous inspectons les parties désignées par le syndic ; pour un hôtel, les chambres et les textiles concernés. Un interlocuteur unique facilite l’accès, et un véhicule discret peut être demandé.' },
    { q: 'Je prends le RER D tôt : pouvez-vous passer le soir ?', a: 'Oui, nos rendez-vous existent aussi en soirée, le samedi et le dimanche. Prévoyez que la pièce traitée ne se réutilise qu’une fois sèche et aérée. Le plus commode est d’organiser le repas ou la nuit des enfants ailleurs si le passage est tardif.' },
    { q: 'Peut-on dormir dans la chambre pendant que les cocons s’ouvrent ?', a: 'Oui, une fois respecté le temps de retour donné par le technicien. Une pièce occupée est même utile, puisque votre présence incite les puces à sortir sur les surfaces traitées. Écartez le lit du mur et évitez que la couette touche le sol.' },
    { q: 'Et si je déménage de Ris-Orangis vers une commune voisine ?', a: 'Lavez les textiles, aspirez les meubles sur toutes leurs faces et ne chargez pas le couchage de l’animal sans l’avoir nettoyé. Nous traitons aussi [les puces à Évry-Courcouronnes](/puces/evry-courcouronnes), juste de l’autre côté de la limite sud. Draveil, Soisy-sur-Seine, Grigny, Fleury-Mérogis et Bondoufle touchent également la commune : voir [toutes les villes traitées en Essonne](/puces/essonne).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_RIS, WIKI_VILLE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Ris-Orangis (91130) : la fiche par stade',
      points: [
        '**Contre l’œuf** : aspirateur lent, housses et plaids à 60 °C.',
        '**Contre la larve** : régulateur de croissance, tapis retournés, recoins éclairés.',
        '**Contre le cocon** : du mouvement et de l’aspiration pendant deux semaines.',
        '**Contre l’adulte** : insecticide professionnel dans le logement, vétérinaire pour l’animal.',
        '**Côté budget** : dès 120 € TTC en appartement, devis gratuit pour une maison.',
        '**Côté garantie** : un an, avec une nouvelle visite si besoin.',
        '**Côté urgence** : photo et description par WhatsApp, tous les jours, même le soir.',
      ],
    },
    barometre: 'Les pourcentages par stade, les durées de développement et le nombre d’œufs viennent d’articles encyclopédiques et d’universités américaines ; ils décrivent l’espèce, pas votre logement. Les nombres d’appartements et l’âge des bâtiments proviennent du recensement de l’Insee. Pour voir les quatre âges en images, ouvrez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'L’insecte photographié ne ressemble à aucun des quatre stades ? Comparez-le avec [notre outil d’identification](/identifier-nuisible). Le déroulement général est présenté sur la page [traitement des puces en Île-de-France](/services/puces) ; à Ris-Orangis, c’est l’âge de l’infestation qui fixe l’ordre du travail.',
    methodes: {
      titre: 'Élimination des puces à Ris-Orangis : à quel âge chaque outil est efficace',
      intro: 'Un outil excellent contre un œuf peut être presque inutile contre un cocon. Les voici classés par cible, avec leur limite.',
      items: [
        { t: 'L’aspirateur : très bon sur l’œuf, moyen sur la larve', x: 'Passez lentement, dans deux directions, puis le long des murs avec l’embout fin. Videz le bac ou jetez le sac dehors aussitôt, sans attendre qu’il soit plein.' },
        { t: 'La lessive chaude : tous les stades, mais seulement dans le tambour', x: 'À 60 °C, une housse ressort débarrassée de ses occupants. Le canapé dont elle provient, lui, n’a pas bougé : il faut donc traiter les deux.' },
        { t: 'L’insecticide professionnel : les adultes à découvert', x: 'Appliqué au bon endroit, il touche les puces qui circulent et celles qui sortent ensuite. Il ne traverse pas la coque d’un cocon, d’où l’importance des jours qui suivent.' },
        { t: 'Le régulateur de croissance : œufs et larves', x: 'Il travaille sans bruit et sans effet visible. Son rôle est d’empêcher la génération suivante. Un lavage des sols trop précoce pourrait affaiblir le traitement.' },
        { t: 'La vapeur sèche : textiles et coutures', x: 'La chaleur agit au contact, sur une bande étroite et à vitesse lente. Elle convient à un matelas, un fauteuil ou un coussin épais que l’on ne peut pas passer en machine.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Ris-Orangis ?',
      items: [
        { t: 'Nous raisonnons en cycle', x: 'Une puce tuée n’est pas une infestation réglée. Le traitement est conçu pour toucher aussi la génération que vous ne voyez pas encore.' },
        { t: 'Des applicateurs certifiés', x: 'Les produits biocides à usage professionnel sont employés par des techniciens qui détiennent le Certibiocide.' },
        { t: 'Des explications avant, pas après', x: 'On vous annonce les puces des jours suivants, au lieu de vous laisser croire à un échec quand elles se montrent.' },
        { t: 'La recherche du point de départ', x: 'Animal, ancien occupant, meuble récupéré ou rongeurs : sans origine identifiée, le cycle peut redémarrer.' },
        { t: 'Des horaires de vraie vie', x: 'Interventions sept jours sur sept, en soirée et le week-end, au plateau comme près de la Seine.' },
        { t: 'Un papier qui sert', x: 'L’attestation d’intervention peut être transmise au bailleur ou au syndic, avec les pièces concernées.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement à Ris-Orangis : dix réflexes tirés du cycle de la puce',
      faire: [
        '**Laisser l’animal dormir au même endroit**, sur un linge que l’on change et que l’on lave.',
        '**Aspirer d’abord ce berceau**, ensuite le reste de la pièce.',
        '**Relever le tapis** et photographier ce qui se trouve dessous avant de le nettoyer.',
        '**Garder un insecte** sur du ruban transparent, avec la date.',
        '**Rouvrir les pièces fermées** et nous dire depuis quand elles l’étaient.',
      ],
      eviter: [
        '**Attendre un « pic »** pour appeler : chaque jour compte de nouveaux œufs.',
        '**Porter les coussins** du salon dans une chambre saine.',
        '**Raser ou doucher l’animal** dans l’urgence sans avis vétérinaire.',
        '**Multiplier les produits** au hasard, surtout près d’un enfant ou d’un aquarium.',
        '**Quitter l’appartement un mois** en pensant affamer les cocons.',
      ],
      note: 'Avant la visite, libérez le sol, descendez du lit ce qui traîne jusqu’à terre et tirez légèrement les petits meubles. Inutile de tout emballer : le contenu fermé d’une armoire n’est pas un berceau de larves. Les gros meubles se décident avec le technicien.',
    },
    tarifsIntro: 'À Ris-Orangis, le traitement d’un appartement contre les puces commence à 120 € TTC. Un pavillon de Grand Bourg, un hall d’immeuble ou un local professionnel reçoit un devis gratuit, selon les surfaces, les textiles et les pièces où l’animal se repose.',
    garantie: {
      titre: 'Traitement garanti un an à Ris-Orangis : savoir lire une fin de cycle',
      paras: [
        'Au frais, une puce formée peut patienter **jusqu’à un an** dans son cocon ; notre garantie dure elle aussi une année. Si l’activité persiste ou reprend après le traitement, vous nous recontactez, nous refaisons le point et un nouveau passage est programmé si besoin.',
        'Aidez-nous à distinguer une fin de cycle d’un nouveau départ. Quelques puces isolées, de moins en moins vives, dans les semaines qui suivent : c’est la fin. Une hausse après deux mois calmes : cherchez l’événement, un animal accueilli, une protection oubliée, un canapé d’occasion. Notez-le, la visite suivante ira droit au but.',
      ],
    },
    pros: {
      titre: 'Copropriétés, commerces et hébergement à Ris-Orangis : interrompre le cycle sans fermer longtemps',
      intro: 'Dans un lieu ouvert au public, on ne maîtrise pas les animaux qui entrent, mais on maîtrise les textiles et l’entretien. C’est par là que le cycle se casse.',
      items: [
        { t: 'Immeubles du Plateau et du Moulin à Vent', x: 'Relevez les étages et les dates des signalements : une piqûre isolée et une série sur la même cage d’escalier n’appellent pas la même réponse. Nous inspectons les caves et les halls que le bailleur nous désigne.' },
        { t: 'Hôtel et logements meublés', x: 'Une chambre au calme entre deux séjours peut laisser patienter des cocons. Aspirez le dessous du lit à chaque rotation, retirez la chambre de la vente en cas de doute et appelez-nous avec une photo.' },
        { t: 'Bureaux et locaux du Bois de l’Épine', x: 'Dans un secteur d’activités, le suspect est plutôt un chat errant ou un rongeur de passage. Dites-nous quels accès restent ouverts la nuit et où se trouvent les cartons et les vieux fauteuils.' },
        { t: 'Restaurants et boutiques', x: 'Banquettes, rideaux et tapis d’entrée passent avant la vitrine. L’intervention se cale en dehors de l’ouverture, avec un temps de séchage prévu dans le devis.' },
      ],
    },
    prevention: {
      titre: 'Empêcher l’acte I de recommencer : cinq habitudes à Ris-Orangis',
      items: [
        { t: 'Un animal protégé toute l’année', x: 'Le vétérinaire fixe le rythme. L’hiver n’est pas une pause, puisque le cycle se poursuit dans une maison chauffée.' },
        { t: 'Un seul lit, lavable', x: 'Mieux vaut un bon panier déhoussable que cinq coins improvisés. Les œufs tombent alors au même endroit, celui que vous nettoyez chaque semaine.' },
        { t: 'Un tapis que l’on retourne', x: 'Le dessous se contrôle une fois par mois, à la lumière. C’est une minute de travail et la meilleure façon de repérer des larves.' },
        { t: 'Un jardin ouvert au soleil', x: 'Coupez la végétation basse contre le mur, videz l’abri de ses coussins et découragez les chats errants d’y dormir.' },
        { t: 'Un sas pour l’occasion', x: 'Fauteuil chiné, panier donné, couverture prêtée : on les inspecte dans l’entrée ou le garage, sous une lampe, avant le salon.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Ris-Orangis (91130) : quand le quatrième acte s’emballe',
      paras: [
        'Des dizaines de puces qui sautent en même temps, un bébé piqué, une chambre que plus personne ne veut traverser : cette fois, il ne s’agit plus d’observer. Sortez de la pièce, refermez-la, mettez vos vêtements du jour en machine et occupez un autre espace, sans y transporter l’animal ni son panier. Décrivez-nous l’**urgence** en une phrase et joignez une photo de l’insecte.',
        'Le **07 68 07 72 19** vous met en relation avec un **exterminateur** tous les jours, soirée et week-end compris. Nous vous proposerons le premier rendez-vous que notre planning permet et la liste des sols à dégager. Pour une réaction forte de la peau ou un malaise, le médecin passe avant nous.',
      ],
    },
    mairieNote: 'La commune de Ris-Orangis s’occupe des espaces publics, pas des puces installées dans un appartement ou un pavillon privé. Pour votre logement, adressez-vous au bailleur, au syndic ou à une entreprise ; pour un animal errant, contactez les services municipaux.',
  },
}

export default fiche
