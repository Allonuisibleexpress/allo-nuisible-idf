import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Palaiseau, refonte du 23/12/2026. Fil de la page : la pente et le calendrier (47 à 159 m, champs du plateau, coteau, vallée ;
// moisson, rentrée, vacances). Faits : infos.py (Insee 91477), Insee RP 2023 (20 151 logements contre 13 131 en 2012, 3 327 résidences
// principales d’une pièce contre 726 en 2012, 29,1 % de 2006 à 2020, 25,2 % de maisons, 53,9 % de locataires, 43,9 % des ménages
// installés depuis moins de 5 ans (17,7 + 26,2), 3 résidences de tourisme et 824 lits) et dossier derat-blocs (article Wikipédia).
// Limitrophe avec page souris : Massy.
// Écartés : noms d’écoles et d’entreprises du campus, écrivains, technologie de l’écoquartier, ouverture de la ligne 18, marché de 2026,
// nombre de logements sociaux de 2013, lérots, présence de rongeurs dans la ferme des Granges.
const GEO = geo('91477', 'Palaiseau')
const WIKI_VILLE = wiki('Palaiseau', 'relief, Yvette, rigoles, espaces ruraux en 2003, cinq ensembles urbains, écoquartier, villégiature, gares, communes limitrophes, climat')
const INSEE_PAL = { label: 'Insee, dossier complet, Palaiseau (91477) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91477' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Des champs en haut, une rivière en bas, et entre les deux des sentes, des villas et un centre ancien : Palaiseau vit sur une pente. La souris y suit un calendrier, celui des moissons, du froid et des vacances. Nous arrivons au bon endroit, au bon moment, et nous fermons la maison pour la saison suivante.',
  societe: {
    titre: 'Société de dératisation à Palaiseau (91120) : la bonne méthode selon l’altitude et la saison',
    paras: [
      'Entre la rive de l’Yvette, à **47 mètres**, et le plateau de Saclay, à **159 mètres**, Palaiseau change de visage plusieurs fois (Wikipédia). En haut, des terres ouvertes et des résidences toutes neuves. Sur le versant, des sentes, de grandes maisons et des murs de meulière. En bas, le bourg et les gares. Une **société de dératisation** ne peut pas y appliquer une recette unique : le même animal n’entre pas de la même façon à ces trois niveaux.',
      'La ville grandit vite, aussi. Elle comptait **13 131 logements** en 2012 et **20 151** en 2023 (Insee). Un bâtiment récent rassure, à tort : pendant et après le chantier, les réseaux entrent par des fourreaux qui ne sont pas toujours obturés. L’université de Californie fixe à **6 mm** environ l’ouverture qui suffit à une souris. Neuf ou centenaire, un logement s’inspecte avec le même calibre.',
      'Nos techniciens, tous titulaires du **Certibiocide**, viennent de Saint-Maurice, y compris le soir et le week-end. Le traitement concerne ici la souris domestique. Pour un animal plus gros vu au bord de l’eau, allez sur [dératisation à Palaiseau](/deratisation/palaiseau). Pour des boutons apparus après une nuit dans une chambre meublée, la page [punaises de lit à Palaiseau](/punaises-de-lit/palaiseau) est plus indiquée.',
    ],
  },
  chiffres: [
    { valeur: '3 327', texte: 'résidences principales d’une seule pièce à Palaiseau en 2023 ; il n’y en avait que 726 en 2012 (Insee). Dans une chambre avec coin cuisine, protéger la nourriture est la moitié du travail.', source: INSEE_PAL },
    { valeur: '29,1 %', texte: 'des résidences principales ont été achevées entre 2006 et 2020 (Insee, 2023). Un mur récent se perce comme un autre : ce sont les traversées de réseaux que nous examinons.', source: INSEE_PAL },
    { valeur: '5 à 6 semaines', texte: 'après sa naissance, une souris est adulte (université de Californie). Entre la moisson et la Toussaint, une génération a donc largement le temps de grandir.', source: UC_IPM_SOURIS },
    { valeur: '3 à 6 mm', texte: 'c’est la longueur d’une crotte de souris (université du Nebraska). Au-delà du centimètre, sur le plateau comme en vallée, il faut penser à un autre rongeur.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Palaiseau : une descente en cinq étapes, du plateau à la rivière',
    intro: 'Wikipédia distingue cinq grands ensembles : la rue de Paris, le Pileu et les Joncherettes, le Plateau, les Hautes et Basses-Garennes, et l’ancienne villégiature de Lozère. Nous avons suivi la pente, de haut en bas, comme le ferait l’eau d’un orage.',
    zones: [
      {
        nom: 'Le Plateau : champs, rigoles et quartiers neufs',
        texte: 'Tout en haut, la **ferme des Granges** et l’ancien radar regardent encore des terres cultivées ; en 2003, Wikipédia comptait **411 hectares** d’espaces ruraux dans la commune, surtout sur ce plateau. Le Plateau compte aussi un écoquartier, inauguré en 2016. Après la récolte, les petits rongeurs cherchent un toit. Un local à vélos, un parking, un seuil plat fait pour les poussettes peuvent leur convenir. Dans un immeuble neuf, nous passons le bas de chaque porte technique à la lampe rasante.',
        photo: photoVille('palaiseau', 'ferme-granges-radar.jpg', 'La grange de la ferme des Granges à Palaiseau avec la tour blanche de l’ancien radar en arrière-plan', 'La **ferme des Granges** et l’ancien radar : ici, la campagne et les constructions neuves se touchent, et la récolte peut mettre les petits rongeurs en mouvement.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ferme_des_Granges_%C3%A0_Palaiseau_le_24_ao%C3%BBt_2016_-_6.jpg'),
      },
      {
        nom: 'Le Pileu et les Joncherettes, un secteur résidentiel',
        texte: 'Côté Massy, ce secteur résidentiel a pour repère l’église Saint-Michel et son clocher-mur blanc. Dans un secteur de maisons, le même modèle peut se répéter d’un numéro à l’autre, avec les mêmes faiblesses. Si votre voisin a trouvé une souris derrière son compteur d’eau, regardez derrière le vôtre. Échanger ce renseignement par-dessus la haie vaut un premier diagnostic, et nous permet ensuite de comparer les deux maisons.',
        photo: photoVille('palaiseau', 'saint-michel-pileu.jpg', 'L’église Saint-Michel du Pileu à Palaiseau, son clocher-mur blanc et ses cloches apparentes', 'L’**église Saint-Michel** du Pileu : dans un secteur résidentiel, demandez au voisin où il a trouvé la sienne avant de chercher la vôtre.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EgliseStMichelPalaiseau.JPG'),
      },
      {
        nom: 'Les sentes du coteau, entre deux murs de meulière',
        texte: 'Le versant sud est raide : **sept cents mètres** seulement séparent la rivière du plateau (Wikipédia). On le parcourt par des escaliers et des sentes, dont celle de la Saussaie, serrée entre deux murs moussus. Quand un mur retient la terre d’un côté et touche une maison de l’autre, les racines peuvent l’ouvrir et la pluie vider ses joints. Côté intérieur, on découvre alors des crottes dans une buanderie semi-enterrée, sans comprendre par où l’animal est venu.',
        photo: photoVille('palaiseau', 'sentier-saussaie.jpg', 'Sente étroite entre deux hauts murs de meulière moussus, sous une voûte de feuillage, à Palaiseau', 'La sente de **la Saussaie** : une souris peut longer de tels murs à couvert, et un joint vidé par les racines peut mener derrière une buanderie.', 'Rc1959', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palaiseau.Sentier_de_la_Saussaie.2021.jpg'),
      },
      {
        nom: 'Lozère, son lac et ses maisons de villégiature',
        texte: 'Avec le chemin de fer, au XIXe siècle, des Parisiens ont fait bâtir de riches demeures sur les coteaux et dans la vallée (Wikipédia). **Lozère** garde l’esprit de ces villégiatures, autour d’un lac qui sert de bassin de retenue. Une grande maison de ce genre a des combles, une cave, parfois un pavillon au fond du jardin. Trois volumes éloignés, donc trois inspections. Nous plaçons des témoins dans chacun, puis nous concentrons le traitement là où quelque chose a bougé.',
        photo: photoVille('palaiseau', 'lac-lozere.jpg', 'Lac de Lozère aux eaux calmes, avec des arbres sur la rive et de petits pontons de bois, à Palaiseau', 'Le **lac de Lozère** : l’eau intéresse peu la souris, au contraire des combles et des dépendances des vieilles maisons du secteur.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:LacLozerePalaiseau.JPG'),
      },
      {
        nom: 'La rue de Paris et le centre ancien',
        texte: 'Le centre-ville s’étire du nord au sud le long de l’ancienne route de Chartres (Wikipédia), sous la flèche de l’église Saint-Martin. Une rue-relais, donc : des façades alignées, des passages vers les cours, des commerces au rez-de-chaussée. Dans le logement du dessus, la souris peut arriver par le coffrage de la descente d’eau ; chez le commerçant, par une porte de cour restée ouverte après la livraison. Nous demandons à voir l’arrière du bâtiment avant l’avant.',
        photo: photoVille('palaiseau', 'eglise-saint-martin.jpg', 'L’église Saint-Martin de Palaiseau et sa flèche au-dessus des maisons du centre', 'L’**église Saint-Martin** et les toits du centre : dans une maison de rue, la cour et l’arrière de la boutique parlent plus que la façade.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Martin_de_Palaiseau_le_17_d%C3%A9cembre_2017_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris des maisons ou rongeur des champs ? À Palaiseau, quatre vérifications s’imposent',
    intro: 'Avec des cultures à une extrémité de la commune et une rivière à l’autre, l’erreur d’espèce est facile. Or un mulot de passage ne se traite pas comme une souris installée. Voici ce que nous regardons, et que vous pouvez regarder avant nous.',
    items: [
      {
        nom: 'La taille et la queue',
        texte: 'Une souris domestique adulte pèse le poids de quelques pièces de monnaie, **11 à 30 g** (Wikipédia). Sa queue, longue de **7,5 à 10 cm**, équivaut presque au reste du corps ; l’ensemble atteint **13 à 18 cm** (université de Californie). Le campagnol des prés, à l’inverse, a une queue courte et un museau rond. Envoyez l’image même mauvaise : la proportion queue-corps suffit à nous orienter, et l’article [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre) complète le tableau.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : sa longue queue fine la sépare des campagnols que l’on peut croiser dans les prés.' },
      },
      {
        nom: 'La traînée de crottes',
        texte: 'Un rongeur de passage laisse deux ou trois crottes près d’une porte. Une souris établie en sème **50 à 75 par jour** (université du Nebraska), et l’on en retrouve après chaque ménage. Faites le test : nettoyez à l’eau de Javel diluée, attendez deux nuits, revenez avec une lampe. Le résultat vaut mieux qu’une longue description. Rappelons que la souris compte parmi les rongeurs réservoirs de la **leptospirose** (Santé publique France).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de dix et vingt centimes : si elles reviennent deux nuits après le nettoyage, l’animal habite chez vous.' },
      },
      {
        nom: 'Les provisions entamées',
        texte: 'Dans un studio, la preuve se trouve dans le carton posé au sol : nouilles éventrées, barre de céréales réduite en poudre. Dans une maison, elle est au garage, au fond du sac de graines. Une **odeur musquée** accompagne le tout. La souris n’a pas besoin de point d’eau, son repas lui suffit, ce qui explique qu’on la trouve dans une pièce sèche, loin de toute cuisine. Voir aussi : [une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **angle de placard souillé** : en chambre étudiante, l’équivalent est le carton de provisions glissé sous le bureau.' },
      },
      {
        nom: 'Le défaut dans l’enveloppe',
        texte: 'Dans le neuf, cherchez les fourreaux, les grilles de ventilation et le seuil du local à vélos. Dans l’ancien, le joint au pied du mur enterré, la trappe à charbon, le vide derrière un lambris. Toute ouverture d’au moins **6 mm** se referme avec du **grillage fin**, du **cuivre**, de l’**inox** ou du **mortier** (université du Nebraska). Notre guide [par où entrent les souris](/blog/souris-par-ou-entrent-elles) donne la liste pièce par pièce.',
        photo: { ...PH_FENTE, legende: 'Une **souris tapie entre une pierre et un mur** : sur un terrain en pente, la terre qui bouge ouvre ce genre de faille d’une année sur l’autre.' },
      },
    ],
  },
  local: {
    titre: 'L’année des souris à Palaiseau : moisson, rentrée, gel et logements qui se vident',
    paras: [
      '**L’été.** Sur le plateau, la nourriture est dehors et les rongeurs aussi. Puis les machines passent, et le couvert tombe en quelques heures. Les premiers bâtiments, fermes ou résidences, deviennent des refuges. C’est la période où une porte de parking bloquée en position ouverte par un déménagement a le plus de conséquences. Les logements inoccupés pendant les congés, eux, laissent à la souris le temps de choisir son placard.',
      '**La rentrée.** Près de **44 %** des ménages palaisiens habitent leur logement depuis moins de cinq ans (Insee, 2023). Les studios changent de main, les cartons circulent, un canapé d’occasion monte par l’ascenseur. Une souris peut voyager dans ces affaires, comme elle peut avoir attendu là depuis juin. Un tour de lampe derrière le frigo, avant de déballer, évite de se poser la question trois semaines plus tard.',
      '**L’hiver.** Il est décrit comme froid dans ce secteur, d’après la typologie de Météo-France reprise par Wikipédia. L’animal cherche la chaufferie, la gaine, l’isolant. Dehors, il vit moins d’un an ; à l’abri, deux ou trois. Avec **5 à 10 portées** possibles dans l’année, de cinq ou six petits chacune (université de Californie), une souris ignorée en novembre ne l’est plus en février.',
      '**Le printemps.** Le bruit cesse, on croit l’affaire classée. Une partie des animaux peut en effet ressortir, mais les trous restent. C’est une bonne saison pour reboucher sans hâte, une fois vérifié qu’aucune souris n’est restée à l’intérieur. Dans les villas de Lozère comme dans les résidences du plateau, des travaux d’étanchéité faits en avril peuvent épargner un traitement en octobre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Palaiseau (91120) : ce qui se passe, du message au contrôle',
    etapes: [
      { t: 'Le tri par photo', x: 'Votre image arrive sur WhatsApp ou vous nous décrivez la scène au **07 68 07 72 19**. Nous confirmons l’espèce et demandons l’étage, la surface, la date des premières traces. Un appartement se traite **dès 120 € TTC** ; maison, résidence et commerce reçoivent un devis gratuit ([tarifs](/tarifs/deratisation)).' },
      { t: 'La visite, par le point le plus bas', x: 'Dans une maison de coteau, le technicien commence par le niveau enterré, puis remonte. En résidence, il part du parking ou du local à vélos. L’objectif est de trouver l’entrée dans l’enveloppe, puis la pièce où l’animal mange, puis son nid entre les deux.' },
      { t: 'La pose, en nombre suffisant', x: 'Un piège isolé rate la souris qui passe de l’autre côté. Nous les plaçons par deux, contre les parois, et complétons avec des plaques engluées ou des postes fermés à clé. Les appâts professionnels agissent en plusieurs jours. La [formule sans raticide](/services/deratisation-ecologique) reste possible à tout moment.' },
      { t: 'La fermeture avant la prochaine saison', x: 'Le rebouchage vient après les prises, jamais avant. Mortier dans les murs de pierre, grille sur les ventilations, manchon autour des fourreaux. Contrôle, second passage si besoin selon le devis, attestation, puis **un an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Palaiseau (91120) : cinq situations types, du studio à la villa',
    cas: [
      { t: 'Situation type 1 : la chambre étudiante du plateau', x: 'Dix-huit mètres carrés, un lit, un évier, une fenêtre. Les crottes sont derrière le frigo. Le locataire prévient la résidence, qui fait vérifier la gaine et les chambres mitoyennes. Le piégeage se fait en boîtier fermé, sans immobiliser la pièce.' },
      { t: 'Situation type 2 : la maison adossée à la pente', x: 'Une buanderie enterrée, un mur humide, une étagère de conserves. La souris vient de la terre, par un joint. Traitement au niveau bas uniquement, reprise de la maçonnerie, puis surveillance de l’étage pendant quelques semaines par des pièges témoins.' },
      { t: 'Situation type 3 : la villa avec dépendance', x: 'Le nid est dans l’ancien pavillon du fond du jardin, les visites se font dans la cuisine principale. On traite les deux bâtiments, sinon l’un repeuple l’autre. Les sacs de graines et les coussins d’été sont mis en caisse.' },
      { t: 'Situation type 4 : l’immeuble livré depuis peu', x: 'Tout est propre, mais des traces suivent la plinthe du rez-de-chaussée. Le calfeutrement manque autour d’un réseau. L’élimination de l’animal va vite ; vos photos et notre attestation aident ensuite la copropriété à échanger avec le constructeur.' },
      { t: 'Situation type 5 : le commerce de la rue ancienne', x: 'La cour sert aux livraisons, aux vélos et aux poubelles. Nous installons le dispositif du côté de la réserve, en dehors des heures d’ouverture, et indiquons les réparations à faire sur la porte. L’hygiène alimentaire, elle, relève du règlement (CE) 852/2004.' },
    ],
  },
  quiPaie: {
    titre: 'Studio loué, résidence ou maison à Palaiseau : qui doit payer pour les souris ?',
    paras: [
      'La réponse dépend du bail, pas de l’adresse. À Palaiseau, **53,9 %** des ménages sont locataires, et ils occupent leur logement depuis **7 ans** en moyenne (Insee, 2023). Le propriétaire doit leur remettre un logement exempt de toute infestation d’espèces nuisibles et parasites : c’est l’article 6 de la loi du 6 juillet 1989, et l’un des critères du logement décent rappelés par service-public.fr.',
      'En résidence étudiante, le gestionnaire est le premier interlocuteur. Écrivez-lui le jour où vous trouvez la trace, joignez une photo, demandez une réponse datée. Si le logement appartient à un particulier, faites de même. L’**ADIL** peut relire votre situation, et un conciliateur aider à trouver un accord si chacun se renvoie la responsabilité.',
      'Les **44,7 %** de propriétaires occupants décident seuls, sauf pour les parties communes d’un immeuble, confiées au syndic et dont la dératisation figure dans les charges récupérables (service-public.fr). Pour un logement meublé loué à la semaine, notre article [souris et location de tourisme](/blog/souris-airbnb-saint-maur-des-fosses) traite du cas particulier des voyageurs.',
    ],
  },
  faq: [
    { q: 'La moisson sur le plateau de Saclay explique-t-elle les souris dans mon immeuble ?', a: 'Elle peut y contribuer, car elle supprime l’abri et le grain des petits rongeurs. Mais une souris peut aussi être arrivée par un carton ou vivre là depuis des mois. Notez la date de la première trace : si elle suit la récolte de quelques jours, le contrôle commencera par les portes du rez-de-chaussée.' },
    { q: 'J’ai trouvé une souris dans ma chambre étudiante à Palaiseau : à qui le dire ?', a: 'À l’accueil ou au gestionnaire de la résidence, par écrit, avec une photo. Il pourra faire vérifier les chambres voisines, ce que vous ne pouvez pas faire seul. En attendant, enfermez votre nourriture, videz la poubelle le soir et ne posez pas d’appât : le voisin de couloir a peut-être un animal ou un enfant en visite.' },
    { q: 'Un immeuble de moins de dix ans peut-il vraiment avoir des souris ?', a: 'Oui. L’âge protège des joints fatigués, pas des oublis de chantier. Un fourreau de fibre non obturé, une grille mal vissée ou une porte de parking qui reste ouverte suffisent. L’avantage du neuf est que l’on trouve vite l’entrée, car les traversées de réseaux figurent en principe sur les plans.' },
    { q: 'Ma maison est construite dans la pente : pourquoi les traces sont-elles seulement au niveau bas ?', a: 'Parce que la souris entre là où la maison touche la terre et n’a pas de raison de monter si elle y mange. Bloquez la porte de l’escalier avec un boudin et retirez les provisions du sous-sol. Elle peut monter ensuite ; mieux vaut donc la traiter avant.' },
    { q: 'Le lac de Lozère ou l’Yvette amènent-ils des souris ?', a: 'Pas particulièrement : la souris n’a pas besoin de boire. Les berges conviennent plutôt au rat et à d’autres rongeurs plus grands. Si vous voyez une galerie large ou une crotte d’un centimètre et plus, lisez la page [dératisation à Palaiseau](/deratisation/palaiseau) et envoyez-nous une photo.' },
    { q: 'Les sentes de Palaiseau sont-elles des couloirs à souris ?', a: 'Elles en ont la forme : étroites, bordées de murs et de feuillage. Cela ne veut pas dire que des souris y vivent. Pour votre jardin, l’important est le mur mitoyen. S’il est disjoint, reprenez-le par le bas, et gardez une bande sans végétation entre lui et la maison.' },
    { q: 'Quel est le prix d’un traitement contre les souris à Palaiseau ?', a: 'Un appartement, studio compris, est traité **dès 120 € TTC**. Une villa, une dépendance, un local commercial ou une cage d’escalier demandent un devis, que nous établissons gratuitement. Les critères sont expliqués sur la page des [tarifs de dératisation](/tarifs/deratisation).' },
    { q: 'Je pars en stage six mois : comment laisser mon studio ?', a: 'Emportez ou donnez toute la nourriture, épices comprises. Débranchez et essuyez le frigo, porte calée ouverte. Rangez les textiles en housse fermée, car ils font un bon nid. Prenez une photo du dessous d’évier et laissez vos coordonnées au gestionnaire.' },
    { q: 'Mon compost de jardin est-il responsable ?', a: 'Il peut nourrir des rongeurs s’il contient du pain, des restes cuits ou des fruits en surface. Fermez le bac, posez-le sur un grillage à mailles fines, retournez-le et éloignez-le de la maison. Une souris qui trouve son repas à dix pas de la buanderie n’ira pas chercher plus loin.' },
    { q: 'Il y a un bruit de course au-dessus de ma tête, dans une vieille maison de Lozère : souris ?', a: 'Un pas léger et rapide, la nuit, peut être celui d’une souris. Un bruit lourd, des cris ou des coquilles de noix font penser à un autre locataire des toits, plus gros qu’elle. Ne montez pas sans gants ni masque. Une photo des crottes prise depuis la trappe permet de trancher avant tout traitement, et de choisir le bon matériel dès la première visite.' },
    { q: 'Peut-on traiter pendant que des enfants ou un chat vivent dans la maison ?', a: 'Oui. Les appâts restent sous clé, les pièges sous boîtier ou derrière un meuble fixe, et nous vous montrons où. Si vous ne souhaitez aucun raticide, dites-le dès l’appel, nous organiserons le piégeage autrement. Le chat, lui, ne remplace pas le rebouchage.' },
    { q: 'Mon local à vélos sent le renfermé et je vois des crottes : que demander au syndic ?', a: 'Demandez un contrôle des parties communes, pas seulement un nettoyage. Précisez l’emplacement, joignez une photo et signalez la porte si elle ferme mal. Une fois le devis accepté, le traitement porte sur le local ; nous cherchons ensuite si l’animal passe vers les caves ou les gaines.' },
    { q: 'Pourquoi en ai-je chaque année à la même période ?', a: 'Parce que le chemin existe toujours. Les saisons poussent les animaux vers l’intérieur, et ils suivent les mêmes bords de mur que les précédents. Piéger chaque automne soulage sans régler. Le jour où le passage est fermé au mortier ou à l’inox, le rendez-vous annuel s’arrête.' },
    { q: 'Une souris peut-elle abîmer une pompe à chaleur ou une box ?', a: 'Elle ronge les gaines isolantes et les câbles, et l’université de Californie signale un risque d’incendie avec les fils électriques endommagés. Vérifiez le passage de la liaison dans le mur : c’est un trou large, parfois mal bouché. En cas de doute, coupez l’appareil et appelez l’installateur.' },
    { q: 'Que faire d’un matelas ou d’un canapé où une souris a niché ?', a: 'Si le tissu est percé et souillé en profondeur, le nettoyage ne suffit pas et mieux vaut s’en séparer, emballé. Si seules quelques crottes sont dessus, humidifiez-les au désinfectant, retirez-les avec du papier et lavez la housse. Attendez la fin du traitement avant de remplacer le meuble.' },
    { q: 'Vous déplacez-vous le soir, après les cours ou le travail ?', a: 'Oui, nous intervenons 7j/7, soirées et week-ends inclus. Pour une urgence, dites-le en premier : aliment pour bébé souillé, cuisine professionnelle, fil à nu. Sinon, choisissez un moment où vous pouvez nous ouvrir toutes les pièces, cave et garage compris.' },
    { q: 'Quelles sont les précautions avant de nettoyer une buanderie souillée ?', a: 'Ouvrez pendant une demi-heure, portez des gants, versez un mélange d’un volume de Javel et de neuf volumes d’eau sur les crottes, laissez cinq minutes. Essuyez, jetez, lavez-vous les mains. Les CDC proscrivent le balai et l’aspirateur sur des crottes sèches, qui mettent les poussières en suspension.' },
    { q: 'Le détecteur ou l’appareil à ultrasons vendu en ligne est-il utile ?', a: 'Un piège photographique peut montrer ce qui passe la nuit. L’émetteur d’ultrasons, lui, a une utilité très limitée selon l’université de Californie, et un simple meuble arrête le son. Nous en parlons dans [cet article](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Vous intervenez aussi à Massy et dans les communes voisines ?', a: 'Oui. [Massy](/souris/massy) touche Palaiseau au nord-est et partage avec elle sa gare principale. Igny, Champlan, Villebon-sur-Yvette, Orsay, Saclay et Vauhallan sont aussi limitrophes. Pour le reste du département, rendez-vous sur [souris dans l’Essonne](/souris/essonne).' },
    { q: 'La garantie couvre-t-elle l’automne suivant ?', a: 'Oui, elle dure **un an** à partir de l’intervention et englobe donc toutes les saisons. Si une souris revient dans les pièces traitées, nous revenons aussi, pour trouver l’accès et reprendre le traitement. Les pièces que nous n’avons pas pu visiter sont signalées dès le départ.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_PAL, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Palaiseau (91120) : sept points pour décider vite',
      points: [
        '**Quand se méfier** : après la moisson, à la rentrée, aux premiers gels.',
        '**Où regarder** : au point le plus bas de la maison, ou derrière le frigo d’un studio.',
        '**Quel trou chercher** : 6 mm environ, à peine un crayon.',
        '**Combien** : dès 120 € TTC en appartement, devis gratuit ailleurs ([tarifs](/tarifs/deratisation)).',
        '**Qui prévenir** : bailleur, résidence ou syndic, par écrit et avec une photo.',
        '**Quel traitement** : pièges par deux, plaques, postes à clé, ou solution sans raticide.',
        '**Quelle suite** : passages fermés, attestation, douze mois de garantie.',
      ],
    },
    barometre: 'Les données de logement viennent du recensement 2023 de l’Insee, le relief et les quartiers de l’article Wikipédia de Palaiseau, les informations sur la souris d’universités américaines, des CDC et de Santé publique France. La présentation générale de la prestation est sur [notre page souris](/services/souris).',
    interventionNote: 'Si vous louez une chambre ou un gîte, [cette intervention dans une location](/blog/souris-piege-glu-gite-location) vous donnera des repères. Pour un immeuble, préférez le récit de [la souris de Paris 11e](/blog/souris-plaque-engluee-paris-11).',
    methodes: {
      titre: 'Se débarrasser des souris à Palaiseau : cinq équipements et le lieu qui leur convient',
      intro: 'Une buanderie humide, un studio de poche, une grange aménagée : le matériel doit s’adapter à l’humidité, à la place disponible et aux occupants. Aucun ne fait le traitement à lui seul : chacun prépare le rebouchage, qui reste l’étape décisive.',
      items: [
        { t: 'Pièges mécaniques en ligne', x: 'Pour les murs longs : garage, cave, dépendance. La paire augmente les chances de prise quand la souris saute par-dessus le premier.' },
        { t: 'Boîtiers fermés', x: 'Pour la chambre étudiante, le salon avec enfants ou le bureau. Rien n’est visible, rien n’est accessible.' },
        { t: 'Plaques engluées', x: 'Pour les endroits secs et propres, contre une paroi, derrière un meuble. L’humidité d’une cave en pente les rend moins efficaces.' },
        { t: 'Postes à clé et appât professionnel', x: 'Pour une colonie installée dans un volume difficile d’accès. Pose et retrait par le technicien certifié, effet en plusieurs jours.' },
        { t: 'Ekomille ou piégeage seul', x: 'Pour ceux qui ne veulent pas de raticide, près d’un potager ou d’un clapier : voir la [méthode sans raticide](/services/deratisation-ecologique).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Palaiseau : six habitudes de travail',
      items: [
        { t: 'Partir du terrain', x: 'La pente, les murs enterrés, les champs proches : nous regardons où est posée la maison avant d’y entrer.' },
        { t: 'Identifier avant de traiter', x: 'Un campagnol égaré ne justifie pas le même devis qu’une colonie de souris domestiques.' },
        { t: 'S’adapter aux petits espaces', x: 'Dans un studio, le dispositif tient derrière un meuble et n’empêche pas de vivre.' },
        { t: 'Penser à la saison suivante', x: 'Le rebouchage fait partie de l’intervention, car c’est lui qui évite l’appel de l’an prochain.' },
        { t: 'Travailler avec des techniciens certifiés', x: 'Le Certibiocide est une obligation pour les biocides professionnels, et une garantie de formation.' },
        { t: 'Donner un écrit', x: 'Devis avant, attestation après : de quoi informer un bailleur, un gestionnaire ou un syndic.' },
      ],
    },
    attente: {
      titre: 'Une souris chez vous à Palaiseau : les bons gestes jusqu’à notre venue',
      faire: [
        'Regrouper les **provisions** dans une seule caisse à couvercle.',
        'Fermer la **porte du niveau bas** et poser un boudin.',
        'Repérer la **date** : travaux, livraison, moisson, retour de vacances.',
        'Prévenir **par écrit** le gestionnaire si vous êtes locataire.',
        'Dégager le pied du **mur enterré** ou le dos du frigo.',
      ],
      eviter: [
        'Laisser la **porte du parking** calée, même une heure.',
        'Mettre un **appât en vrac** dans une chambre ou un local commun.',
        'Ramasser une crotte **à main nue**.',
        'Déménager vos affaires chez un **ami** avant d’avoir vérifié les cartons.',
        'Couvrir le trou d’un **ruban adhésif**.',
      ],
      note: 'Un piège posé ce soir n’est pas inutile s’il touche le mur et reste hors de portée. Notre page [où poser un piège](/blog/ou-poser-piege-a-souris) montre la bonne orientation. Laissez-le en place jusqu’à la visite, il nous renseignera.',
    },
    tarifsIntro: 'Studio du plateau ou trois-pièces du centre, le traitement d’un appartement à Palaiseau commence à 120 € TTC. Les maisons de coteau, les villas avec dépendance et les locaux professionnels sont chiffrés par un devis gratuit, d’après vos photos ou une visite.',
    garantie: {
      titre: 'Palaiseau : quatre saisons sous garantie après le traitement',
      paras: [
        'Une année couvre une moisson, une rentrée et un hiver, soit les trois moments où une souris a une raison d’entrer. Notre garantie a cette durée. Si des crottes réapparaissent dans les pièces traitées, envoyez-nous une photo : nous revenons examiner les points refermés et chercher ce qui a cédé.',
        'Sur un terrain en pente, un mur peut se fissurer après un épisode de pluie ou de sécheresse. Jetez-y un œil de temps en temps, surtout au pied, et signalez-nous la fente avant qu’elle ne serve à quelqu’un.',
      ],
    },
    pros: {
      titre: 'Résidences, bureaux, hôtels et restaurants de Palaiseau : garder la main sur les souris',
      intro: 'La commune réunit deux hôtels et trois résidences de tourisme, soit **824 lits** pour ces dernières (Insee, 2023), en plus des bureaux du plateau et des commerces du centre. Le devis est gratuit, et le traitement s’organise selon vos horaires.',
      items: [
        { t: 'Résidences étudiantes et de tourisme', x: 'Traitement de la chambre signalée et des pièces voisines, conseils à afficher pour les occupants, passage organisé entre deux séjours.' },
        { t: 'Bureaux et salles de réunion', x: 'Cafétéria, faux plancher, local informatique : nous piégeons les abords des câbles sans intervenir sur les équipements.' },
        { t: 'Restaurants et commerces alimentaires', x: 'Dispositif sous clé, pose en dehors du service, points d’entrée de la réserve signalés au responsable, attestation remise.' },
        { t: 'Copropriétés récentes ou anciennes', x: 'Local à vélos, parking, conteneurs : un devis commun, distinct de celui des appartements touchés.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les souris à Palaiseau : cinq réflexes calés sur le calendrier',
      items: [
        { t: 'Avant la moisson', x: 'Fermez les accès au rez-de-chaussée et réparez la porte du parking ou du garage.' },
        { t: 'À la remise des clés', x: 'Contrôlez le dessous d’évier et le dos des appareils le jour de l’état des lieux, photo à l’appui.' },
        { t: 'Avant le gel', x: 'Rentrez graines et coussins dans des bacs, videz la serre et la cabane de jardin.' },
        { t: 'Après un gros orage', x: 'Regardez les murs enterrés et les sentes : la terre lessivée découvre des trous.' },
        { t: 'Au printemps', x: 'Faites les joints, changez les grilles, nettoyez les combles tant qu’ils sont vides.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Palaiseau (91120) : appelez, même un soir de semaine',
      paras: [
        'Vous avez vu l’animal dans la chambre du bébé, une étincelle près d’une prise ou des emballages percés dans une cuisine de restaurant : composez le **07 68 07 72 19**. Nous vous disons quoi fermer, quoi couper et quoi jeter. Une **urgence** bien décrite, c’est un exterminateur qui arrive avec le bon équipement.',
        'Trois précisions nous aident : le secteur (plateau, coteau, vallée), le type de logement et l’accès, digicode ou portail compris. Le traitement peut débuter pendant cette première visite, et le rebouchage suit dès que les captures sont terminées.',
      ],
    },
    mairieNote: 'Une friche, un terrain boisé mal entretenu ou un dépôt sauvage vous semble abriter des rongeurs à Palaiseau ? Signalez l’endroit précis à la mairie, qui veille à la salubrité publique. Les logements, jardins et caves privés restent sous la responsabilité de leur propriétaire ou du syndic.',
  },
}
export default fiche
