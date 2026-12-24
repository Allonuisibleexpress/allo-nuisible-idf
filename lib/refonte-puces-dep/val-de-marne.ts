// Puces dans le Val-de-Marne (94) : page département écrite le 24/12/2026. Fil conducteur : reconnaître sa situation, puis ouvrir la page de sa ville.
// Faits : Insee RP 2023 (département et communes), Wikipédia (Val-de-Marne, puce du chat), universités du Kentucky et de Californie, NPIC.
// Les 47 communes ont leur page puces : chacune est liée dans la section « huit situations ».
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, wiki, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('94', 'Val-de-Marne')
const COMMUNES = { label: 'Insee, dossiers complets par commune : logements et ménages des villes du Val-de-Marne citées ici, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const INSEE_SANTENY = { label: 'Insee, dossiers complets, Santeny (94070) et Charenton-le-Pont (94018) : types de logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94070' }
const WIKI_94 = wiki('Val-de-Marne', 'confluence de la Seine et de la Marne, plateau de la Brie, départements limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un chien au bois, un jardin sur la Marne, une tour sans animal, un studio tout juste repris : dans le Val-de-Marne, une infestation de puces se comprend par la situation avant de se comprendre par l’adresse. Trouvez la vôtre parmi huit, ouvrez la page de votre ville, puis envoyez-nous une photo.',
  societe: {
    titre: 'Société de désinsectisation dans le Val-de-Marne (94) : votre situation d’abord, votre ville ensuite',
    paras: [
      'Le Val-de-Marne est le département où notre équipe est basée, à [Saint-Maurice](/puces/saint-maurice), au bord de la Marne. L’Insee y compte **1 426 929 habitants** et **676 858 logements**, dont plus des trois quarts sont des appartements. Entre le deux-pièces de Charenton et la maison de Périgny, le même insecte ne pose pas les mêmes questions : qui a un animal, qui partage la cave, qui vivait là avant vous ?',
      'Un point ne change jamais. D’après la fiche Wikipédia de la puce du chat, environ **95 %** des puces d’un foyer infesté se trouvent dans l’habitat, sous forme d’œufs, de larves et de cocons ; l’animal n’en porte que 5 %. Soigner le chat est l’affaire du **vétérinaire**. Le reste, c’est-à-dire les sols, les plinthes, les tapis et les canapés, est le travail de notre **société de désinsectisation**.',
      'Cette page sert d’aiguillage. Elle compare les cas que l’on rencontre d’un bout à l’autre du 94, explique le **traitement** et répond aux questions qui dépassent une seule commune. Pour les rues, les parcs et le bâti de votre quartier, suivez le lien de votre ville. Et si vous hésitez encore sur l’insecte, commencez par [identifier le nuisible](/identifier-nuisible), ou parcourez [nos services dans le Val-de-Marne](/zones/val-de-marne).',
    ],
  },
  chiffres: [
    { valeur: '39 944', texte: 'logements vacants dans le Val-de-Marne, soit 5,9 % du parc. Un appartement vide ne rassure pas à lui seul : des puces déjà formées peuvent y attendre dans leurs cocons.', source: INSEE },
    { valeur: '69 531', texte: 'ménages installés depuis moins de deux ans, un sur neuf environ. Le passé du logement, animal compris, fait partie des premières questions que nous posons.', source: INSEE },
    { valeur: '70,5 % et 1,6 %', texte: 'de maisons : à Santeny pour le premier chiffre, à Charenton-le-Pont pour le second. Deux villes du même département, deux inspections sans grand rapport.', source: INSEE_SANTENY },
    { valeur: '12 à 174 jours', texte: 'pour aller de l’œuf à l’adulte, selon la chaleur et l’humidité. Voilà pourquoi une infestation paraît calme, puis éclate en une semaine.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces dans le Val-de-Marne : huit situations pour arriver à la page de votre ville',
    intro: 'Lisez les titres comme des réponses à la question « qu’est-ce qui ressemble à chez moi ? ». Chaque ville apparaît là où elle illustre bien la situation, mais aucune n’est enfermée dans son groupe : il y a des pavillons à Vitry et des immeubles à Sucy. Le lien de la ville mène aux secteurs, aux logements et aux conseils qui lui sont propres.',
    zones: [
      {
        nom: 'Vous vivez en appartement et le chien se promène au bois de Vincennes',
        texte: 'La promenade est longue, le logement est petit, le tapis de l’entrée reçoit tout. C’est le quotidien possible de [Vincennes](/puces/vincennes), de [Saint-Mandé](/puces/saint-mande) et de [Charenton-le-Pont](/puces/charenton-le-pont), où presque tous les logements sont des appartements. [Saint-Maurice](/puces/saint-maurice) ajoute à cette lisière les berges de la Marne, [Nogent-sur-Marne](/puces/nogent-sur-marne) un coteau et un port, [Fontenay-sous-Bois](/puces/fontenay-sous-bois) des maisons à jardin. Le bois n’est pas un coupable tout désigné : un autre chien ou le chat du palier peuvent aussi être à l’origine. Chez vous, regardez d’abord le panier et le chemin qui y mène.',
        photo: photoVille('saint-mande', 'chaussee-de-l-etang.jpg', 'La chaussée de l’Étang à Saint-Mandé, entre immeubles et bois de Vincennes', 'La **chaussée de l’Étang**, à Saint-Mandé : les arbres d’un côté, les étages de l’autre. Après la balade, c’est le tapis d’entrée que l’on inspecte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chauss%C3%A9e_%C3%89tang_-_Saint-Mand%C3%A9_(FR94)_-_2023-03-23_-_1.jpg'),
      },
      {
        nom: 'Votre maison donne sur un jardin, et la Marne n’est pas loin',
        texte: 'Terrasse en bois, cabanon, haie épaisse : le chat y a ses abris et il les partage parfois avec ceux du voisin. Cette vie dehors et dedans se retrouve à [Joinville-le-Pont](/puces/joinville-le-pont), au [Perreux-sur-Marne](/puces/le-perreux-sur-marne), à [Bry-sur-Marne](/puces/bry-sur-marne), à [Saint-Maur-des-Fossés](/puces/saint-maur-des-fosses), où un tiers des logements sont des maisons, et dans les rues pavillonnaires de [Maisons-Alfort](/puces/maisons-alfort). L’eau n’amène pas les puces. Ce qui compte, ce sont les coins ombragés et frais, plus favorables aux larves qu’une pelouse en plein soleil (NPIC). Le traitement vise la maison, puis nous vous montrons les recoins du dehors à dégager.',
        photo: photoVille('joinville-le-pont', 'canal-de-polangis.jpg', 'Le canal de Polangis bordé de jardins à Joinville-le-Pont', 'Le **canal de Polangis**, à Joinville-le-Pont : des jardins jusqu’au ras de l’eau. L’ombre des haies et des abris mérite un coup d’œil, l’eau non.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Polangis_vu_depuis_Quai_Polangis_-_Joinville-le-Pont_(FR94)_-_2021-02-04_-_1.jpg'),
      },
      {
        nom: 'Vous habitez une tour ou une grande résidence, avec ou sans animal',
        texte: 'Ici, la bonne question porte sur ce qui est partagé : cave, local à vélos, palier, vide-ordures. [Créteil](/puces/creteil) réunit des ensembles très différents, du Mont-Mesly au quartier du lac. Le Bois-l’Abbé s’étend sur [Champigny-sur-Marne](/puces/champigny-sur-marne) et sur sa voisine Chennevières. [Orly](/puces/orly), [Valenton](/puces/valenton), [Bonneuil-sur-Marne](/puces/bonneuil-sur-marne) et [Boissy-Saint-Léger](/puces/boissy-saint-leger) associent aussi résidences et rues de maisons. Des piqûres sans chien ni chat ? Notez l’étage, demandez aux voisins s’ils ont le même souci, et prévenez le gardien ou le bailleur. Une cave habitée par des rongeurs ou un chat errant peut expliquer ce que l’appartement ne montre pas, et le traitement doit alors en tenir compte.',
        photo: photoVille('creteil', 'choux-de-creteil.jpg', 'Les tours cylindriques des Choux de Créteil au-dessus des arbres', 'Les **Choux de Créteil**, dressés au-dessus des arbres : dans une tour, l’étage compte moins que les sols du logement et les locaux communs.', 'Paul Fleury', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Choux_de_Cr%C3%A9teil_-_panoramio_(6).jpg'),
      },
      {
        nom: 'Vous venez de reprendre un studio ou un petit appartement en location',
        texte: 'Au sud de Paris, plusieurs villes comptent une forte part de petits logements : **21,8 %** de studios et une-pièce à [Ivry-sur-Seine](/puces/ivry-sur-seine), **18,9 %** à [Gentilly](/puces/gentilly), **18,6 %** à [Cachan](/puces/cachan), **17,4 %** au [Kremlin-Bicêtre](/puces/le-kremlin-bicetre), contre 11,6 % dans le département. [Arcueil](/puces/arcueil) et [Villejuif](/puces/villejuif) complètent ce groupe de villes où l’on emménage en toute saison. Vous posez vos cartons, vous marchez, et les chevilles démangent : des adultes ont pu sortir de cocons laissés par l’animal du précédent occupant. Prenez vos photos avant d’installer les tapis. La date des premières piqûres sera utile pour en parler au propriétaire.',
        photo: photoVille('ivry-sur-seine', 'hbm-insurrection.jpg', 'Deux immeubles de brique encadrant la grille d’entrée des habitations à bon marché de l’Insurrection à Ivry-sur-Seine', 'Les immeubles de brique de **l’Insurrection**, à Ivry-sur-Seine : dans un petit logement, une seule pièce reçoit le lit, le tapis et les cartons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_Insurrection_-_Ivry-sur-Seine_(FR94)_-_2021-01-17_-_9.jpg'),
      },
      {
        nom: 'Vous habitez le long de la Seine, dans du bâti de tous les âges',
        texte: 'Maison de quai, immeuble de brique, résidence récente ou péniche habitée : le fleuve aligne des intérieurs qui n’ont en commun que la rive. Descendez d’[Alfortville](/puces/alfortville) à [Vitry-sur-Seine](/puces/vitry-sur-seine) et à [Choisy-le-Roi](/puces/choisy-le-roi), puis vers [Villeneuve-le-Roi](/puces/villeneuve-le-roi), [Ablon-sur-Seine](/puces/ablon-sur-seine) et [Villeneuve-Saint-Georges](/puces/villeneuve-saint-georges). Un vieux parquet demande du temps : ses rainures gardent des œufs et des cocons que le balai ne touche pas. Un sol souple et continu se traite plus simplement, mais il faut alors suivre les plinthes et le dessous des meubles. Dites-nous sur quoi vous marchez, pièce par pièce.',
        photo: photoVille('alfortville', 'arbres-quai-jean-baptiste-clement.jpg', 'Les grands arbres et les bornes d’amarrage du quai Jean-Baptiste-Clément au bord de la Seine à Alfortville', 'Le **quai Jean-Baptiste-Clément**, à Alfortville : derrière les façades de rive, la nature du sol guide le traitement bien plus que la vue sur l’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Jean_Baptiste_Cl%C3%A9ment_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Vous êtes sur le plateau, entre pavillons et résidences',
        texte: 'À l’ouest, une même rue peut faire voisiner une maison avec garage et un immeuble de quatre étages. [L’Haÿ-les-Roses](/puces/l-hay-les-roses) et [Fresnes](/puces/fresnes) penchent vers la Bièvre, [Chevilly-Larue](/puces/chevilly-larue), [Thiais](/puces/thiais) et [Rungis](/puces/rungis) s’étendent à plat. Les chats circulent d’une parcelle à l’autre sans demander où finit la copropriété. Côté maison, nous ajoutons à la liste le garage, le sous-sol et la buanderie. Côté immeuble, demandez à vos voisins s’ils connaissent la même gêne : la réponse aide à choisir le bon traitement. Rungis compte aussi onze hôtels, où une chambre signalée se bloque avant d’être inspectée.',
        photo: photoVille('fresnes', 'allee-des-cepages.jpg', 'Pavillon à lucarnes et haie taillée le long de l’allée des Cépages à Fresnes', 'L’**allée des Cépages**, à Fresnes : une haie dense, un pavillon à lucarnes. Le garage et les combles rejoignent la liste des pièces à examiner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_C%C3%A9pages_-_Fresnes_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'La forêt ou un grand bois commence au bout de votre rue',
        texte: 'Le chien connaît le chemin par cœur, et un hérisson traverse peut-être la pelouse la nuit. [Sucy-en-Brie](/puces/sucy-en-brie), [Noiseau](/puces/noiseau) et [La Queue-en-Brie](/puces/la-queue-en-brie) voisinent avec la forêt de Notre-Dame, [Limeil-Brévannes](/puces/limeil-brevannes) avec celle de la Grange, [Villiers-sur-Marne](/puces/villiers-sur-marne) et [Le Plessis-Trévise](/puces/le-plessis-trevise) avec le bois Saint-Martin. [Ormesson-sur-Marne](/puces/ormesson-sur-marne) et ses 87,6 % de maisons, comme [Chennevières-sur-Marne](/puces/chennevieres-sur-marne) et son coteau, suivent la même logique de jardins. La faune peut transporter des puces ; ce n’est pas une raison pour traiter la forêt, ni pour priver l’animal de sortie. La protection se joue chez le vétérinaire et sur le pas de la porte.',
        photo: photoVille('la-queue-en-brie', 'allee-verte.jpg', 'L’allée Verte, chemin stabilisé entre deux lisières boisées', 'L’**allée Verte**, à La Queue-en-Brie : on ne traite pas un sous-bois. On protège la maison où le chien rentre dormir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Verte_-_La_Queue-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Vous vivez dans un village de la Brie, avec dépendances et chats de passage',
        texte: 'Une grange, un appentis, une remise dont la porte ferme mal : la source peut se trouver à vingt pas de la chambre. À [Mandres-les-Roses](/puces/mandres-les-roses), [Périgny](/puces/perigny), [Santeny](/puces/santeny), [Villecresnes](/puces/villecresnes) et [Marolles-en-Brie](/puces/marolles-en-brie), les maisons représentent entre 65,0 % et 87,5 % des logements. Nous demandons donc où dorment les animaux, y compris ceux qui ne vous appartiennent pas. Un vieux matelas oublié dans un coin sec, un fauteuil au fond de l’atelier ou un tas de couvertures peuvent entretenir les allées et venues. On vide, on trie, puis on traite ce qui reste.',
        photo: photoVille('mandres-les-roses', 'allee-des-cerisiers.jpg', 'Une allée de Mandres-les-Roses entre pavillons et jardins', 'L’**allée des Cerisiers**, à Mandres-les-Roses : des haies des deux côtés, donc des passages discrets pour les chats du voisinage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Cerisiers_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces dans un logement du 94 : l’adulte, la larve, le cocon et la piqûre',
    intro: 'Vous n’avez pas besoin de voir les quatre pour nous appeler. Un seul indice net, photographié de près, oriente déjà le traitement. Voici où le chercher, que vous habitiez au dixième étage ou de plain-pied.',
    items: [
      {
        nom: 'La puce adulte, celle qui saute sur la chaussette',
        texte: 'Elle mesure de **1 à 3 mm**, porte un brun foncé et n’a pas d’ailes (NPIC). Son corps semble pincé sur les côtés, ce qui l’aide à filer entre les poils. Enfilez des chaussettes blanches montantes, marchez lentement dans chaque pièce et regardez vos chevilles. Sur les chiens comme sur les chats, plus de **90 %** des puces trouvées appartiennent à l’espèce dite du chat.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** : même pour un foyer du 94 qui n’a qu’un chien, c’est la première espèce à envisager.' },
      },
      {
        nom: 'La larve, invisible depuis la hauteur d’un adulte',
        texte: 'Pâle, fine et sans pattes, elle fuit la lumière et s’enfonce dans les fibres ou les joints. Elle ne pique pas. On la manque facilement, car elle ressemble à un fil. Cherchez-la à genoux avec une lampe, au bord du panier, sous le tapis et dans les angles du canapé. L’aspirateur ne retire que **15 à 27 %** des larves d’une moquette : nettoyer aide, sans clore l’affaire.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** agrandie : chez vous, elle se confond avec une poussière claire au fond d’une rainure.' },
      },
      {
        nom: 'Le cocon, la réserve qui explique les retours',
        texte: 'La larve tisse une enveloppe où se collent les grains de poussière. Dedans, la jeune puce peut rester jusqu’à **douze mois** quand il fait frais (université de Californie). C’est l’étape la plus trompeuse : rien ne bouge, rien ne pique, et le logement semble propre. Les plinthes, le dessous des meubles fixes et les marches d’escalier sont examinés avec soin.',
        photo: { ...PH_COCONS, legende: 'Des **cocons rangés au pied d’une plinthe** : un bord de mur que l’on nettoie rarement suffit à les abriter.' },
      },
      {
        nom: 'Les piqûres, au bas des jambes surtout',
        texte: 'Une puce saute à environ **18 cm** de haut : les chevilles et les mollets sont donc à sa portée. Des boutons sur les bras au réveil font plutôt penser à un autre insecte, sans le prouver. Comparez avec notre article [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Si la réaction est forte ou s’infecte, montrez-la à un médecin ou à un pharmacien ; nous identifions l’insecte, pas la maladie.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces groupées** : elles alertent, mais une puce capturée sur du ruban adhésif renseigne mieux.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi deux voisins du Val-de-Marne n’ont pas les mêmes puces à combattre',
    paras: [
      '**Le sol change tout.** Un carrelage lisse offre peu d’abris ; un parquet ancien, une moquette ou un escalier de bois en offrent partout. L’Insee recense dans le département **30 614 résidences principales** achevées avant 1919 et **85 127** construites entre 2006 et 2020. L’âge ne dit pas ce qui se trouve sous vos pieds, car un plancher se couvre et se remplace. Il nous conduit simplement à demander une photo du sol, puis une autre du joint entre le sol et la plinthe.',
      '**La façon de vivre compte aussi.** Chez une personne seule qui reste au bureau toute la journée, l’aspirateur ne sort parfois qu’une fois par semaine. Dans une famille avec jardin, la porte s’ouvre vingt fois. Quatre ménages sur dix, dans le 94, ne comptent qu’une personne (**250 545**), et ils tardent parfois à croire leurs propres piqûres, faute de témoin. Pour en avoir le cœur net, une paire de chaussettes claires et une photo valent mieux qu’un souvenir.',
      '**L’animal n’est pas toujours celui que l’on croit.** Un foyer sans chien ni chat pense d’abord à une erreur. Pourtant, un ancien occupant, un visiteur accompagné, un meuble récupéré ou des souris dans une gaine peuvent avoir déposé les premiers œufs. Notre article sur les [puces dans une maison sans animal](/blog/puces-maison-sans-animal) déroule cette enquête. Quand des crottes ou des bruits de grattement s’ajoutent aux piqûres, voyez aussi la page [souris dans le Val-de-Marne](/souris/val-de-marne).',
      '**Le calendrier achève de brouiller les pistes.** Tant que personne ne marche dans les pièces, les adultes peuvent rester à l’abri du cocon ; le retour des occupants les fait sortir. Un appartement calme en juillet peut donc devenir pénible le soir du retour. Ce scénario vaut pour une location étudiante comme pour une maison de famille, et nous l’expliquons dans [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide). Le remède ne change pas : sols, textiles et patience réunis.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces dans le Val-de-Marne (94) : quatre temps, de la photo à l’aspirateur',
    etapes: [
      { t: 'Le récit et les images', x: 'Racontez les premières piqûres, l’animal, l’emménagement ou l’absence récente. Ajoutez une photo de l’insecte, du sol et du couchage. Le tout s’envoie sur WhatsApp ou se décrit au **07 68 07 72 19**. Le devis est gratuit ; un appartement est traité **dès 120 € TTC**, une maison ou un local professionnel sur devis ([détail des tarifs](/tarifs/puces)).' },
      { t: 'La préparation, qui vous revient', x: 'Aspirez toutes les pièces, bords et dessous de meubles compris, puis jetez le sac dehors. Lavez à **60 °C** ce que l’animal a touché et qui supporte cette température. Dégagez les sols. Prenez rendez-vous chez le vétérinaire pour que l’animal soit protégé dans le même mouvement : traiter l’un sans l’autre rouvre la porte.' },
      { t: 'L’inspection et l’application', x: 'Le technicien repère les zones de repos, les fentes du parquet, les plinthes, les tapis et, s’il y en a, la cave ou les combles. Un insecticide professionnel, associé à un régulateur de croissance, est appliqué sur les sols et les textiles choisis. La vapeur sèche complète le travail sur certains tissus.' },
      { t: 'Les semaines d’après', x: 'Vous reprenez l’aspirateur chaque jour ou un jour sur deux. Des puces peuvent encore sortir pendant deux semaines environ après un traitement avec régulateur de croissance (université de Californie). Si la gêne se prolonge, rappelez-nous : un second passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces dans le Val-de-Marne (94) : cinq situations types, de la tour à la grange',
    cas: [
      { t: 'Situation type : le chat du troisième ne sort jamais', x: 'Un chat d’appartement se gratte. Personne ne comprend, puisqu’il ne quitte pas les lieux. On cherche ce qui est entré : un invité avec un chien, une couverture empruntée, un fauteuil d’occasion. L’animal voit son vétérinaire ; le salon, la chambre et l’entrée sont traités ensemble, car il circule partout.' },
      { t: 'Situation type : la maison de bord de Marne et son cabanon', x: 'Les piqûres se concentrent au rez-de-chaussée. Le chien dort l’après-midi dans l’abri de jardin et le soir au pied du canapé. Traiter le seul canapé laisserait la moitié du trajet intacte. On retire les vieux coussins du cabanon, on nettoie, puis on traite les pièces de vie et la zone de repos couverte.' },
      { t: 'Situation type : les cartons du nouveau locataire', x: 'Le logement est resté fermé tout l’été. Trois jours après l’emménagement, les chevilles sont rouges. Le locataire n’a pas d’animal et n’a pas encore déroulé ses tapis. Il photographie, écrit au bailleur, garde les textiles emballés. Des sols nus et dégagés facilitent alors l’application.' },
      { t: 'Situation type : deux étages, une seule cave', x: 'Deux ménages se plaignent, l’un au premier, l’autre au rez-de-chaussée. Aucun n’a de chien ni de chat. Le sous-sol, lui, montre des crottes de rongeurs. Le gestionnaire est prévenu, la source est recherchée en bas et les appartements touchés sont traités. Sans cela, on soignerait la conséquence en oubliant la cause.' },
      { t: 'Situation type : la remise du village', x: 'Une chatte sans maître a élu domicile derrière des planches. Le propriétaire n’entre dans la remise que le dimanche, et rapporte des puces sur son pantalon. La mairie ou une association peut le conseiller pour l’animal. Une fois la place libre, les couvertures partent, le sol est nettoyé et la maison examinée.' },
    ],
  },
  quiPaie: {
    titre: 'Puces en location ou en copropriété dans le 94 : à qui écrire, et que prouver ?',
    paras: [
      'Plus d’un ménage du Val-de-Marne sur deux est locataire (**335 959**, soit 54,0 %). La loi du 6 juillet 1989 prévoit, à son article 6, un logement exempt de toute infestation d’espèces nuisibles et parasites. Ce principe ne règle pas d’avance chaque dossier : si votre chien a apporté les puces en cours de bail, la discussion ne sera pas la même que si elles vous attendaient à la remise des clés.',
      'La date pèse donc lourd. Écrivez au propriétaire ou à l’organisme bailleur dès les premiers signes, avec des photos, le jour d’entrée dans les lieux et la mention d’un animal ou de son absence. Demandez sa réponse par écrit. Si l’échange se bloque, l’**ADIL** du Val-de-Marne renseigne gratuitement, et un **conciliateur de justice** peut aider à trouver un accord. Une attestation d’intervention peut vous être remise pour le bailleur ou le syndic.',
      'En copropriété, distinguez l’intérieur et le commun. Ce qui se passe dans l’appartement se règle entre l’occupant et le propriétaire ; le hall, les couloirs et les caves relèvent du syndic. La désinsectisation des parties communes figure parmi les charges récupérables auprès des locataires (service-public.fr). Pour préparer votre courrier, lisez [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Intervenez-vous contre les puces dans les 47 communes du Val-de-Marne ?', a: 'Oui, de Gentilly à Périgny et de Fontenay-sous-Bois à Ablon-sur-Seine. L’équipe est basée à Saint-Maurice, dans le département. Chaque commune a sa page, accessible depuis la section des huit situations : elle parle de ses quartiers et de ses logements, ce que cette page ne fait pas.' },
    { q: 'Ma commune est loin de Saint-Maurice : serai-je servi plus tard ?', a: 'Pas forcément, car le rendez-vous dépend surtout du planning, de votre disponibilité et de la préparation du logement. Nous ne vous annonçons pas une heure au hasard : appelez, y compris le soir ou le week-end, et nous vous indiquons le premier créneau possible chez vous.' },
    { q: 'Les bords de Marne sont-ils plus exposés aux puces que le reste du 94 ?', a: 'Aucun chiffre ne permet de l’affirmer. L’ombre et l’humidité d’un coin de jardin conviennent mieux aux jeunes puces que le plein soleil, d’après le NPIC, mais cela vaut dans toutes les villes. L’animal, le sol du logement et l’ancien occupant expliquent davantage une infestation que la rivière.' },
    { q: 'Puis-je continuer à promener mon chien au bois de Vincennes pendant le traitement ?', a: 'Oui, à condition que le vétérinaire ait mis en place une protection adaptée. Interdire la promenade ne vide pas les cocons restés sous le canapé. Pendant l’intervention elle-même, une sortie tombe bien : le technicien vous dira quand l’animal peut revenir dans les pièces.' },
    { q: 'En tour, les puces peuvent-elles passer d’un étage à l’autre ?', a: 'Elles voyagent surtout avec un animal, un textile ou une personne, et bien plus rarement seules. Une cave ou un palier visité par des rongeurs ou un chat errant peut toutefois relier plusieurs logements. Si vos voisins sont piqués eux aussi, prévenez le gestionnaire en citant les étages concernés.' },
    { q: 'Je cherche un appartement à louer dans le 94 : comment repérer des puces lors de la visite ?', a: 'Portez des chaussettes claires et attardez-vous dans la chambre et le salon. Demandez si un animal a vécu là et depuis quand le logement est vide. Une visite de dix minutes n’exclut rien, car les cocons peuvent rester fermés, mais ces deux réponses méritent d’être notées avant l’état des lieux.' },
    { q: 'Quel prix pour traiter des puces dans une maison du Val-de-Marne ?', a: 'Il est fixé sur devis, gratuitement. Le tarif de départ de 120 € TTC concerne un appartement. Pour une maison, nous regardons les niveaux, la nature des sols, l’escalier, le garage et la place des animaux. Des photos nettes suffisent dans bien des cas pour préparer l’estimation.' },
    { q: 'Faut-il traiter tout le jardin quand on habite près d’une forêt ?', a: 'Non, l’essentiel se joue dans la maison. Traiter une pelouse ouverte à la faune n’empêcherait pas de nouveaux passages. Mieux vaut éclaircir les endroits sombres où un animal se couche, retirer les textiles laissés dehors et fermer l’accès sous la terrasse après avoir vérifié que rien n’y vit.' },
    { q: 'Les hérissons du jardin donnent-ils des puces à la maison ?', a: 'C’est possible, puisque des animaux sauvages peuvent en transporter, mais ce n’est pas la première piste. Le chat, le chien et l’ancien occupant passent avant. Ne capturez pas l’animal et ne détruisez pas son abri. Évitez simplement que votre chien partage son coin de feuilles, et parlez-en au vétérinaire.' },
    { q: 'Une péniche habitée peut-elle être infestée de puces ?', a: 'Oui, dès lors qu’un chien ou un chat y dort ou y a dormi. Bois, tapis et coffres offrent des abris comparables à ceux d’un appartement. Nous intervenons dans les péniches habitées. Précisez l’accès depuis le quai, la ventilation et la présence d’un animal pour que le passage soit bien préparé.' },
    { q: 'Que faire d’un canapé récupéré dans le quartier et soupçonné de porter des puces ?', a: 'Isolez-le avant tout, loin des chambres, et ne le déplacez plus de pièce en pièce. Inspectez les coutures et le dessous avec une lampe. S’il a déjà séjourné au salon, traitez la question à l’échelle du logement : le remettre sur le trottoir ne retire pas les œufs tombés au sol.' },
    { q: 'Pourquoi suis-je le seul de la famille à être piqué ?', a: 'Les réactions varient d’une personne à l’autre : certains gardent des boutons, d’autres ne remarquent rien. Celui qui se plaint n’est donc pas forcément le seul visité. Un test en chaussettes blanches, fait par chacun dans les mêmes pièces, donne une réponse plus fiable que le nombre de boutons.' },
    { q: 'Les acheteurs d’un pavillon du 94 doivent-ils se méfier des puces ?', a: 'Ils peuvent poser la question simplement : y avait-il un animal, où dormait-il et depuis quand la maison est-elle vide ? Avant d’emménager, un passage lent dans les pièces en chaussettes claires reste une bonne vérification. En cas de doute, faites examiner les sols avant de livrer les tapis et les lits.' },
    { q: 'Comment gérer les puces dans plusieurs logements d’un même bailleur ?', a: 'Commencez par la liste des adresses et des étages signalés, puis cherchez leur point commun : cave, ancien locataire, chat errant. Nous établissons un devis à partir de ces éléments. Il est préférable que les occupants préparent leurs sols à la même période : le traitement d’un logement encombré perd en efficacité.' },
    { q: 'Les puces transmettent-elles des maladies à la famille ?', a: 'Le risque le plus connu chez nous est un ténia, Dipylidium caninum, que l’animal attrape en avalant une puce. L’enfant peut être touché de la même manière, rarement. Pour l’animal, voyez le vétérinaire ; pour un enfant ou une réaction cutanée importante, demandez conseil à un médecin.' },
    { q: 'Un fumigène acheté en magasin peut-il régler le problème ?', a: 'Non, et l’université du Kentucky ne recommande pas les fumigènes contre les puces. Œufs, larves et cocons se trouvent dans les fibres, les rainures et le long des plinthes : ce sont ces endroits qu’il faut viser, un par un. Gardez votre énergie pour l’aspirateur et le lavage, puis confiez le traitement des sols à un professionnel.' },
    { q: 'Combien de temps verrai-je encore des puces après votre passage ?', a: 'Quelques semaines, cela reste normal, car les adultes continuent de quitter leurs cocons et rencontrent alors le produit. Au-delà de **quatre semaines**, un nouveau traitement peut être nécessaire selon l’université du Kentucky. Notez les pièces concernées et rappelez-nous avec cette information.' },
    { q: 'Comment savoir si ce sont des puces ou des punaises de lit ?', a: 'Regardez où et quand la piqûre arrive. La puce saute, se voit parfois en journée et vise le bas des jambes. La punaise ne saute pas, se cache près du lit et pique surtout la nuit. Si les indices mènent au sommier, consultez la page [punaises de lit dans le Val-de-Marne](/punaises-de-lit/val-de-marne).' },
    { q: 'Votre véhicule peut-il rester discret devant une résidence ?', a: 'Oui, demandez un véhicule banalisé au moment du rendez-vous. Les puces ne disent rien de la propreté d’un foyer, mais nous comprenons que l’on préfère éviter les questions sur le parking. En maison comme en immeuble, indiquez aussi l’entrée à utiliser et les consignes d’accès.' },
    { q: 'La garantie d’un an vaut-elle pour un appartement et pour une maison ?', a: 'Oui, nos traitements contre les puces sont garantis un an, quel que soit le type de logement. Elle n’exclut pas les conseils : aspirez, poursuivez la protection de l’animal prescrite par le vétérinaire et prévenez-nous dès qu’une nouvelle puce est identifiée, plutôt que d’attendre une série de piqûres.' },
    { q: 'Allez-vous aussi traiter les puces dans les départements autour du 94 ?', a: 'Oui. Suivez le lien de votre territoire : [Paris](/puces/paris), les [Hauts-de-Seine](/puces/hauts-de-seine), la [Seine-Saint-Denis](/puces/seine-saint-denis), la [Seine-et-Marne](/puces/seine-et-marne) ou l’[Essonne](/puces/essonne). Le numéro de téléphone est le même partout.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, INSEE_SANTENY, WIKI_94, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces dans le Val-de-Marne (94) : l’aide-mémoire en sept lignes',
      points: [
        '**S’orienter** : huit situations, quarante-sept villes, un lien pour chacune.',
        '**Comprendre** : 95 % du problème se trouve dans le logement, 5 % sur l’animal.',
        '**Partager les rôles** : au vétérinaire l’animal, à notre équipe les sols et les textiles.',
        '**Budget** : dès 120 € TTC pour un appartement, devis gratuit pour une maison ou un local.',
        '**Préparer** : aspirateur partout, sac jeté dehors, couchages lavés à 60 °C.',
        '**Patienter** : quelques puces peuvent encore apparaître les premières semaines.',
        '**Joindre l’équipe** : 07 68 07 72 19, sept jours sur sept, soir et week-end compris.',
      ],
    },
    barometre: 'Les nombres de cette page viennent du recensement et parlent de logements, de ménages et d’emménagements. Personne ne tient de carte des puces du Val-de-Marne. Une ville de maisons, de studios ou de locataires n’est donc pas « une ville à puces » : ces repères servent seulement à choisir par où commencer.',
    interventionNote: 'Pour voir chaque stade de l’insecte et comprendre pourquoi l’aspirateur compte tant après notre visite, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce). La méthode complète figure sur la page [traitement des puces](/services/puces).',
    methodes: {
      titre: 'Traitement anti-puces dans le 94 : ce que chaque type de sol change',
      intro: 'Un bon produit posé au mauvais endroit ne résout rien. Nous partons donc de ce qui recouvre le logement, puis de la place de l’animal, pour bâtir l’intervention.',
      items: [
        { t: 'Parquet ancien ou escalier de bois', x: 'Les joints ouverts retiennent œufs et débris. Aspirez dans le sens des lames avec l’embout fin, puis laissez l’application pénétrer les rainures. Le bas des marches et le dessous du tapis d’escalier ne sont pas oubliés.' },
        { t: 'Moquette et grands tapis', x: 'Les fibres freinent l’aspirateur et cachent les larves. Le régulateur de croissance a ici tout son intérêt, car il empêche les jeunes stades de devenir adultes. Dégagez les bords, pas seulement le centre.' },
        { t: 'Carrelage et sol souple', x: 'La surface se nettoie bien ; les abris se réfugient sur les côtés. Plinthes, seuils, pieds de meubles et dessous d’électroménager prennent alors plus d’importance que le milieu de la pièce.' },
        { t: 'Canapé, literie, coussins', x: 'Ce qui se lave part en machine à 60 °C si l’étiquette l’autorise. Pour le reste, la vapeur sèche agit sur les tissus adaptés. Nous vérifions la matière avant de chauffer quoi que ce soit.' },
        { t: 'Cave, garage, annexe', x: 'On n’y applique pas un traitement par principe. Il faut une raison : un animal qui y dort, des traces de rongeurs ou des piqûres reçues sur place. Les textiles abandonnés partent en premier.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une entreprise du Val-de-Marne pour l’élimination des puces : six raisons concrètes',
      items: [
        { t: 'Une adresse dans le département', x: 'Notre base est à Saint-Maurice, au bord de la Marne. Vous parlez à une équipe qui travaille dans le 94 comme dans le reste de l’Île-de-France.' },
        { t: 'Une première question utile', x: 'Avant le prix, nous demandons l’histoire du logement. Un ancien animal ou une longue absence change le déroulement.' },
        { t: 'Des techniciens Certibiocide', x: 'L’emploi de produits biocides professionnels demande ce certificat. Nos techniciens en sont titulaires.' },
        { t: 'Un partage clair avec le vétérinaire', x: 'Nous n’appliquons rien sur l’animal et ne conseillons aucun médicament. Chacun garde son métier, les deux calendriers s’accordent.' },
        { t: 'Un regard sur les rongeurs', x: 'Quand des souris ou des rats entretiennent les puces, nous pouvons traiter les deux problèmes, au lieu d’en laisser un derrière l’autre.' },
        { t: 'Un document pour vos démarches', x: 'Une attestation peut accompagner votre échange avec le bailleur ou le syndic. Gardez-la avec vos photos et vos courriers.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien dans le 94 : se débarrasser des puces commence au ras du sol',
      faire: [
        'Dessiner un **plan rapide** du logement et cocher les pièces où l’on est piqué.',
        'Garder une puce sur un **ruban adhésif transparent**, collé sur du papier blanc.',
        'Passer l’embout fin de **l’aspirateur** le long de chaque plinthe.',
        'Appeler **le vétérinaire** pour tous les animaux du foyer, même celui qui ne se gratte pas.',
        'Mettre les plaids et coussins **dans un sac fermé** avant de les porter à la machine.',
      ],
      eviter: [
        'Déménager le lit dans **une autre pièce** : les puces suivent les textiles et les passages.',
        'Verser une **poudre du commerce** dans les fentes du parquet.',
        'Prêter ou donner **le panier de l’animal** avant de l’avoir lavé.',
        'Fermer l’appartement **plusieurs semaines** en espérant affamer les puces.',
        'Laisser plein **le sac de l’aspirateur** dans un placard.',
      ],
      note: 'Pour organiser la suite sans rien oublier, gardez sous la main notre guide [puces : tout savoir](/blog/puces-tout-savoir). Il complète les consignes que nous vous donnons au téléphone.',
    },
    tarifsIntro: 'Dans tout le Val-de-Marne, le traitement d’un appartement contre les puces commence à 120 € TTC. Les maisons, les parties communes et les locaux professionnels sont chiffrés sur devis gratuit. Surface, sols, textiles et annexes sont les quatre renseignements à préparer avant d’appeler.',
    garantie: {
      titre: 'Un an de garantie contre les puces, et ce qui reste entre vos mains',
      paras: [
        'Notre intervention est garantie **un an**. Une puce aperçue la semaine suivante ne signifie pas un échec : elle peut sortir d’un cocon formé avant notre venue. En revanche, si leur nombre ne baisse pas ou si la gêne dépasse un mois, prenez une photo, notez la pièce et appelez. Nous cherchons alors ce qui alimente encore le logement.',
        'De votre côté, trois gestes comptent : l’aspirateur, le linge de l’animal lavé avec régularité et la protection décidée par le vétérinaire. Signalez-nous aussi un changement, comme l’arrivée d’un chaton, un canapé d’occasion ou des bruits dans la cave. Cette information peut révéler une source nouvelle, différente de la première.',
      ],
    },
    pros: {
      titre: 'Puces en hôtel, foyer ou copropriété du Val-de-Marne : par où commencer ?',
      intro: 'Une plainte isolée ne prouve pas que tout le bâtiment est touché, mais elle mérite une réponse méthodique. Voici le premier réflexe selon le lieu. Nos prestations sont présentées sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Hôtels', x: 'Le département en compte 90 pour 7 965 chambres (Insee, janvier 2026). Bloquez la chambre signalée, gardez son linge à part et demandez si un animal y a séjourné avant de contrôler les pièces voisines.' },
        { t: 'Syndics et bailleurs', x: 'Relevez étage, date et présence d’animaux pour chaque signalement. Ouvrez les caves et les locaux communs le jour de la visite, afin que la recherche ne s’arrête pas à une porte fermée.' },
        { t: 'Foyers et Ehpad', x: 'Les chambres, les fauteuils communs et la lingerie sont examinés avec la direction. L’organisation tient compte des résidents, de l’évacuation des pièces et du séchage des sols.' },
        { t: 'Bureaux, commerces et restaurants', x: 'Moquette, réserve, coin où dort le chien du gérant : le point de départ peut être très localisé. Une photo et un plan évitent d’immobiliser toute la surface sans raison.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les puces dans le 94 : cinq habitudes selon votre façon d’habiter',
      items: [
        { t: 'Avec un chien qui sort en forêt', x: 'Brossez-le dehors au retour et donnez-lui un seul couchage, lavable. Un panier fixe se surveille mieux que cinq places réparties dans la maison.' },
        { t: 'Avec un jardin près de l’eau', x: 'Taillez le bas des haies, videz l’abri de ses vieux coussins et laissez entrer la lumière. Une niche se nettoie aussi, y compris sous son plancher.' },
        { t: 'Dans une résidence', x: 'Signalez un chat errant ou des crottes de rongeurs en sous-sol avant que les logements soient touchés. Gardez votre box de cave rangé et sans tissu au sol.' },
        { t: 'Au moment d’emménager', x: 'Aspirez à fond les pièces vides, placards et bords compris. Attendez un jour ou deux avant de dérouler les tapis : un sol nu montre mieux les premières puces.' },
        { t: 'Avant une longue absence', x: 'Lavez le couchage, videz l’aspirateur et vérifiez l’animal. À votre retour, faites un tour en chaussettes claires avant de vous installer dans le canapé.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces dans le Val-de-Marne (94) : quand faut-il appeler sans tarder ?',
      paras: [
        'Un nourrisson piqué, un animal très infesté, un logement impossible à occuper le soir de l’emménagement : ces cas justifient un appel en **urgence**. Pour la santé, adressez-vous d’abord au médecin ou au vétérinaire. Pour le logement, évitez de transporter plaids et coussins chez un proche, car vous pourriez y déposer des œufs. Fermez la pièce la plus touchée et gardez une photo.',
        'Composez le **07 68 07 72 19**, tous les jours, même le soir et le week-end. Donnez la ville, l’étage ou le nombre de niveaux, la présence d’animaux et la date des premières piqûres. Notre exterminateur peut alors vous dire quoi préparer, établir le devis et chercher un créneau. Une **urgence** bien décrite se règle mieux qu’une pulvérisation improvisée.',
      ],
    },
    mairieNote: 'Un chat errant, un terrain à l’abandon ou des rongeurs sur la voie publique se signalent à la mairie de votre commune. Elle ne traite pas l’intérieur des logements privés. Pour un problème d’hygiène qui dure dans un immeuble, demandez-lui quel service peut vous recevoir, après avoir écrit au bailleur ou au syndic.',
  },
}

export default fiche
