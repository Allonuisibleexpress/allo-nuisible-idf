import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Sainte-Geneviève-des-Bois, refonte du 23/12/2026. Fil de la page : la maison que l’on transforme au fil des ans (véranda,
// garage aménagé, percements), dans une ville partagée entre maisons et appartements. Faits : infos.py (Insee 91549), Insee RP 2023
// (15 707 logements, 7 560 maisons, 8 097 appartements, 35,2 % de 1946 à 1970, propriétaires installés depuis 19,7 ans en moyenne,
// 53,1 % des ménages depuis 10 ans ou plus, 705 logements vacants contre 164 en 2017, aucun hôtel) et dossier derat-blocs (Wikipédia).
// Aucune commune limitrophe n’a de page souris : lien vers l’Essonne seulement.
// Écartés : 9,27 km² (autre source que geo.api), chiffres HLM de 2009, nombre d’habitants des Aunettes (absent de l’extrait),
// légendes sur sainte Geneviève, cimetière, zone de confluence.
const GEO = geo('91549', 'Sainte-Geneviève-des-Bois')
const WIKI_VILLE = wiki('Sainte-Geneviève-des-Bois', 'forme du territoire, bois communaux, Orge, hameaux de Liers et du Perray, quartiers, donjon, gare, Croix Blanche, sous-sol, climat, communes limitrophes')
const INSEE_SGB = { label: 'Insee, dossier complet, Sainte-Geneviève-des-Bois (91549) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91549' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une véranda ajoutée, un garage devenu bureau, une chaudière remplacée : à Sainte-Geneviève-des-Bois, on garde sa maison longtemps et on la transforme. Chaque chantier laisse un petit vide, et la souris finit par le trouver. Racontez-nous la vie de votre maison, nous chercherons par où elle est entrée.',
  societe: {
    titre: 'Société de dératisation à Sainte-Geneviève-des-Bois (91700) : connaître l’histoire de la maison pour trouver la souris',
    paras: [
      'Les propriétaires génovéfains occupent leur logement depuis **19,7 ans** en moyenne (Insee, 2023). En vingt ans, une maison change : on ouvre la cuisine, on isole, on tire un câble vers le portail, on aménage le sous-sol. Aucun de ces travaux n’est mal fait pour autant. Mais il suffit d’un fourreau laissé ouvert, large de **6 mm** environ, pour qu’une souris y passe, d’après l’université de Californie.',
      'C’est pourquoi notre **société de dératisation** commence par des questions. Qu’avez-vous fait refaire ? Quand ? Où passaient les anciens tuyaux ? Avec **35 438 habitants** sur **9,38 km²** (Insee), la ville mêle des pavillons, des maisons en meulière et des résidences collectives. Le traitement change d’une adresse à l’autre, et le récit de l’occupant vaut parfois mieux qu’une heure de recherche à la lampe.',
      'Le dératiseur vient de **Saint-Maurice**, muni du **Certibiocide**, en semaine comme le dimanche. Si vous voyez des trous larges dans la pelouse, il s’agit plutôt de rats : consultez la [dératisation à Sainte-Geneviève-des-Bois](/deratisation/sainte-genevieve-des-bois). Des piqûres sur les chevilles après une absence orientent vers les [puces](/puces/sainte-genevieve-des-bois), des files d’insectes au ras de l’évier vers les [fourmis](/fourmis/sainte-genevieve-des-bois).',
    ],
  },
  chiffres: [
    { valeur: '7 560', texte: 'maisons à Sainte-Geneviève-des-Bois pour 8 097 appartements (Insee, 2023). La ville est presque coupée en deux, et notre façon d’inspecter aussi : par l’extérieur pour les unes, par les gaines pour les autres.', source: INSEE_SGB },
    { valeur: '705', texte: 'logements vacants recensés en 2023, contre 164 en 2017 (Insee). Le recensement ne dit rien des rongeurs, mais une maison sans occupant n’a personne pour entendre gratter.', source: INSEE_SGB },
    { valeur: '18 à 21 jours', texte: 'de gestation chez la souris (université de Californie). Remettre l’appel au mois prochain peut laisser le temps à une portée de naître derrière la chaudière.', source: UC_IPM_SOURIS },
    { valeur: '40 fois', texte: 'par jour, au plus, une souris quitte son nid pour manger (université du Nebraska). Chaque sortie peut laisser des indices, et c’est ce que nous lisons au sol.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Sainte-Geneviève-des-Bois : du donjon au bois des Trous, ce que les murs racontent',
    intro: 'Le territoire dessine un croissant de cinq kilomètres et demi, qui part de l’Orge et s’enroule autour de Saint-Michel-sur-Orge (Wikipédia). Le bourg était au centre, avec deux hameaux à l’écart, **le Perray** et **Liers**. Le reste s’est bâti entre eux. Cinq étapes, chacune avec un point faible différent.',
    zones: [
      {
        nom: 'Le centre, autour du château et de son donjon',
        texte: 'Du château féodal, la Révolution n’a laissé que le **donjon** et les écuries (Wikipédia). Le centre-ville s’organise autour. Dans une vieille maison de bourg, les surprises ne manquent pas : une marche rattrape la cour, un placard cache un ancien conduit. Nous sondons les parois, nous éclairons sous les marches et nous cherchons le vide que personne n’a jamais ouvert, faute de savoir qu’il existait.',
        photo: photoVille('sainte-genevieve-des-bois', 'chateau-facade.jpg', 'Les bâtiments du château de Sainte-Geneviève-des-Bois, long toit d’ardoise et lanternon', 'Les bâtiments du **château** : dans le bourg qui l’entoure, un placard sous l’escalier ou un conduit condamné mérite un coup de lampe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_-_Sainte-Genevi%C3%A8ve-des-Bois_%28FR91%29_-_2026-08-07_-_5.jpg'),
      },
      {
        nom: 'Le Perray, entre la gare et l’Orge',
        texte: 'Le Perray a failli devenir une commune à part dans les années 1930 (Wikipédia), et il garde sa gare, sur la ligne C du RER. Plus bas coule l’**Orge**, séparée en deux bras. Sur un terrain en pente, une maison peut avoir la rue d’un côté et un sous-sol de plain-pied de l’autre. La souris profite de cette porte basse que l’on laisse ouverte en jardinant. Nous contrôlons son seuil, la grille d’évacuation et le mur contre lequel s’appuie le bois.',
        photo: photoVille('sainte-genevieve-des-bois', 'orge.jpg', 'La rivière Orge à Sainte-Geneviève-des-Bois entre ses berges boisées', 'L’**Orge** entre ses berges : la rivière regarde le rat plus que la souris, qui préfère la porte basse d’un sous-sol donnant sur le jardin.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:SteGenevieveDesBoisOrge.JPG'),
      },
      {
        nom: 'Les rues de pavillons et leurs murets de meulière',
        texte: 'Le sous-sol local mêle sable et **meulière** (Wikipédia), une pierre que l’on retrouve dans des clôtures et des façades de la ville. Ses blocs irréguliers demandent des joints épais. Quand le mortier part en poudre, une cavité se crée au pied du mur. Du doigt, sondez les vingt premiers centimètres au-dessus du trottoir ou de la terrasse : si le joint s’effrite, l’ouverture n’est pas loin, et un rejointoiement vaut mieux que dix pièges.',
        photo: photoVille('sainte-genevieve-des-bois', 'rue-rocca-1.jpg', 'Rue en pente entre des clôtures de bois sur murets de meulière et un talus boisé, à Sainte-Geneviève-des-Bois', 'Une rue en pente, un **muret de meulière**, un talus d’arbres : sondez le bas des murs, là où les joints s’usent en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Antoine_Rocca_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Saint-Hubert, les Aunettes et les résidences collectives',
        texte: 'Plusieurs ensembles d’immeubles forment des quartiers à part, dont Saint-Hubert, les Bois Clairs et **les Aunettes**, engagé dans une rénovation urbaine (Wikipédia). Dans un appartement, l’histoire du logement s’est écrite sans vous : une cuisine déplacée par un ancien locataire, un trou laissé derrière le chauffe-eau. Nous ouvrons ce qui est démontable, puis nous vérifions si les traces continuent sur le palier. Le gestionnaire prend le relais pour les locaux communs.',
        photo: photoVille('sainte-genevieve-des-bois', 'saint-hubert.jpg', 'Immeubles du quartier Saint-Hubert à Sainte-Geneviève-des-Bois', 'Le quartier **Saint-Hubert** : en appartement, l’entrée de la souris date parfois de l’occupant d’avant, derrière un meuble qu’il a laissé.', 'Mehdi OUICI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:St_Hubert_SGDB8.JPG'),
      },
      {
        nom: 'La lisière du bois des Trous et des bois communaux',
        texte: 'À l’est, vers Fleury-Mérogis, restent **soixante-quinze hectares** de bois communaux (Wikipédia). Le bois des Trous doit son relief à d’anciennes carrières de meulière. En règle générale, un sous-bois offre aux mulots et aux souris des graines et des feuilles sèches jusqu’aux premiers froids. Pour une maison proche, l’abri de jardin peut jouer le rôle de sas : l’animal s’y installe d’abord, puis découvre le garage. Videz-le une fois par an, en septembre, et vous saurez si quelqu’un y a dormi.',
        photo: photoVille('sainte-genevieve-des-bois', 'bois-des-trous-fosses.jpg', 'Fosses d’anciennes carrières de meulière dans le bois des Trous à Sainte-Geneviève-des-Bois', 'Le **bois des Trous** et ses fosses tapissées de feuilles : entre la lisière et la cuisine, l’abri de jardin sert d’étape.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Bois_des_Trous_%28Essonne%29_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris, mulot ou simple craquement ? Mener l’enquête dans une maison génovéfaine',
    intro: 'Une maison fait du bruit toute seule : bois qui travaille, tuyau qui refroidit, branche contre la gouttière. La souris, elle, laisse toujours quelque chose. Prenez une lampe, commencez par le sous-sol et montez.',
    items: [
      {
        nom: 'L’animal lui-même, petit et pressé',
        texte: 'Robe grise ou brune, oreilles rondes et bien visibles, queue fine presque nue. L’université de Californie donne **13 à 18 cm** pour l’ensemble, dont **7,5 à 10 cm** de queue ; Wikipédia, un poids de **11 à 30 g**. Le mulot, son cousin des bois, a le ventre clair et des yeux saillants. Près d’une lisière, une photo même floue nous intéresse, car la suite dépend de l’espèce. Pour écarter le jeune rat : [les différences](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** sur du béton : au sous-sol, comparez-la au mulot des bois, dont le ventre est nettement plus clair.' },
      },
      {
        nom: 'Les crottes du sous-sol',
        texte: 'Regardez le dessus de la chaudière, le rebord du soupirail, l’étagère des confitures. Une crotte de souris fait **3 à 6 mm** ; il y en a **50 à 75** de plus par jour et par animal (université du Nebraska). Ce compte aide à dater : trois grains poussiéreux ne racontent pas la même chose qu’un tapis noir et brillant. L’université de Californie cite, parmi les maladies liées à la souris, la **salmonellose**, la **leptospirose** et la **chorioméningite lymphocytaire** : pas de main nue.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces : noires et luisantes, elles sont récentes ; grises et friables, elles peuvent dater de l’an passé.' },
      },
      {
        nom: 'Le placard attenant au garage',
        texte: 'Dans un pavillon, le cellier partage parfois un mur avec le garage. C’est là que l’on trouve le sac de croquettes percé, la boîte d’œufs grignotée et une **odeur musquée** qui revient dès que la porte est fermée. Le nid, une boule de laine de verre, de papier ou de chiffon, se cache à quelques pas. L’université de Californie estime que la souris s’éloigne en général de moins de **9 mètres** de son nid, soit la longueur d’un garage.',
        photo: { ...PH_PLACARD, legende: 'Un **placard au pied d’une cloison** : dans une maison, cherchez d’abord celui qui touche le garage ou la chaufferie.' },
      },
      {
        nom: 'Le vide laissé par un ancien chantier',
        texte: 'Derrière le lave-linge, un ancien percement pour un ballon d’eau chaude disparu. Sous l’évier, un trou deux fois trop large pour le tuyau. Voilà les entrées que nous trouvons en suivant la liste de vos travaux. L’université du Nebraska conseille de combler toute ouverture de **6 mm** ou plus au **mortier**, au **treillis de cuivre**, à la **fibre d’inox** ou avec un grillage fin. La paille de fer ordinaire, elle, rouille.',
        photo: { ...PH_FENTE, legende: 'Une **petite souris entre pierre et façade** : le même interstice existe là où une terrasse neuve vient buter contre une vieille maison.' },
      },
    ],
  },
  local: {
    titre: 'Sainte-Geneviève-des-Bois et les souris : un parc de maisons qui évolue, des bois tout près',
    paras: [
      'Plus d’un tiers des résidences principales, **35,2 %**, ont été achevées entre 1946 et 1970 (Insee, 2023). Un logement de cet âge a eu le temps de voir passer plusieurs chaudières, plusieurs cuisines et de nouvelles fenêtres. Un matin, on perce pour la climatisation ; dix ans après, on retire l’appareil et l’on repeint. Le trou, lui, peut rester derrière l’enduit de façade, bouché d’un morceau de papier journal.',
      'Les habitants restent : **53,1 %** des ménages sont là depuis dix ans ou plus (Insee). Cette stabilité a un avantage, on connaît les bruits de sa maison et l’on repère vite celui qui n’en fait pas partie. Elle a un inconvénient, les placards se remplissent. Un sous-sol plein à craquer offre au rongeur un abri par carton, et nous passons une partie de la visite à atteindre les murs.',
      'Le climat décrit par Météo-France pour ce secteur est marqué par un **hiver froid** et des pluies modestes. Une souris qui vit dehors meurt en moins d’un an, alors qu’elle tient deux à trois ans à l’abri (Wikipédia). Le passage du bois ou du jardin vers la maison est donc une affaire de survie, qui se joue à l’automne. C’est à ce moment que la porte de garage entrouverte pour ranger les meubles de jardin coûte le plus cher.',
      'Au sud, **la Croix Blanche** forme une vaste zone d’activités, partagée avec Le Plessis-Pâté et longée par la nationale 104. Réserves, quais, cartons : les commerces y ont d’autres points faibles que les maisons, à commencer par le rideau métallique et la porte de livraison. Nous y travaillons sur devis, en dehors des heures d’ouverture, avec du matériel enfermé que ni un client ni un salarié ne peut manipuler.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Sainte-Geneviève-des-Bois (91700) : de vos souvenirs de travaux au dernier joint',
    etapes: [
      { t: 'Vous racontez, nous estimons', x: 'Appelez le **07 68 07 72 19** ou envoyez vos images sur WhatsApp. Dites-nous l’âge de la maison, les pièces touchées et les derniers travaux. Le traitement d’un appartement est proposé **dès 120 € TTC** ; la maison, avec son sous-sol et ses dépendances, fait l’objet d’un devis gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'Nous remontons du sous-sol aux combles', x: 'Chaufferie, garage, cellier, cuisine, étage, grenier. À chaque niveau, le technicien relie les traces à un passage possible et note ce qui devra être refermé. Il observe aussi le tour de la maison : terrasse, tas de bois, descentes de gouttière, arrivée du gaz.' },
      { t: 'Nous tendons la ligne de pièges', x: 'Deux pièges côte à côte, contre le mur, tous les trois mètres au plus : c’est l’espacement conseillé par l’université de Californie. Plaques derrière les meubles fixes, postes fermés à clé si l’occupation est ancienne. Pour une maison sans raticide, nous proposons le [piège Ekomille](/services/deratisation-ecologique).' },
      { t: 'Nous refermons les chantiers oubliés', x: 'Mortier dans la maçonnerie, cuivre ou inox autour des tuyaux, grille sur les ventilations. Nous contrôlons que plus rien ne circule et repassons si besoin. L’attestation résume l’intervention, et la garantie court pendant **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Sainte-Geneviève-des-Bois (91700) : cinq cas types de maisons et d’immeubles',
    cas: [
      { t: 'Cas type 1 : le garage transformé en chambre', x: 'La porte basculante a été murée, l’ancien seuil est resté sous le parquet flottant. La souris passe dans l’épaisseur du sol. Traitement au ras des plinthes, puis ouverture d’une latte pour refermer le vieux seuil au mortier.' },
      { t: 'Cas type 2 : la véranda accolée à la cuisine', x: 'Entre la dalle neuve et la maison, un joint de dilatation s’est tassé. Les crottes suivent la baie vitrée. Nous posons les pièges dans la véranda, pièce intermédiaire, pour arrêter la souris avant la cuisine.' },
      { t: 'Cas type 3 : l’appartement où la cuisine a changé de place', x: 'Les anciennes arrivées d’eau, coupées et cachées derrière une penderie, débouchent toujours dans la gaine. L’odeur vient de la chambre et non de l’évier. Une fois les passages repérés, l’élimination se fait dans une pièce où l’on n’aurait pas pensé regarder.' },
      { t: 'Cas type 4 : la maison vidée avant une vente', x: 'Les meubles partis, les traces apparaissent le long des murs. Le moment est idéal, car tout est accessible. Traitement, rebouchage, puis attestation à joindre aux échanges entre vendeur et acquéreur.' },
      { t: 'Cas type 5 : le magasin avec réserve', x: 'Aliments pour animaux, confiseries, graines : la réserve nourrit une souris à elle seule. Le règlement (CE) 852/2004 impose aux exploitants alimentaires des procédures de lutte contre les nuisibles. Nous traitons le local à la fermeture et remettons une attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire occupant, locataire ou acquéreur à Sainte-Geneviève-des-Bois : à qui revient la facture ?',
    paras: [
      'Dans cette ville, **59,2 %** des ménages possèdent leur logement (Insee, 2023). Pour eux, la question est vite réglée : ils choisissent l’entreprise, paient le traitement et décident des reprises de maçonnerie. Notre conseil est de grouper les deux, car un piégeage sans rebouchage laisse la porte ouverte à la suivante.',
      'Les **39,4 %** de locataires s’adressent d’abord à leur bailleur, par écrit daté. La loi du 6 juillet 1989, article 6, prévoit la remise d’un logement exempt de nuisibles et de parasites, et le logement décent défini par service-public.fr va dans le même sens. Si la discussion se bloque, l’ADIL renseigne gratuitement, et un conciliateur peut être saisi.',
      'Vous venez d’acheter et découvrez des souris dès la première semaine ? Photographiez tout avant de nettoyer et relisez ce que le vendeur a déclaré. En copropriété, caves et locaux communs dépendent du syndic, et la dératisation des parties communes est une charge récupérable (service-public.fr). Pour aller plus loin : [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai fait isoler mes combles à Sainte-Geneviève-des-Bois et j’entends courir : est-ce lié ?', a: 'L’isolant n’appelle pas la souris, mais il lui offre un matelas une fois qu’elle est montée. Regardez si une trappe, une gaine ou un bas de rampant est resté ouvert à la fin des travaux. Ne marchez pas dans l’isolant : une photo prise depuis la trappe nous suffit pour commencer.' },
    { q: 'Combien prévoir pour traiter les souris d’un pavillon génovéfain ?', a: 'Le prix d’une maison se fixe sur devis gratuit, selon le nombre de niveaux, les annexes et les ouvertures à refermer. En appartement, le traitement démarre **dès 120 € TTC**. Envoyez-nous une vue du sous-sol et une de la cuisine ; la page [tarifs](/tarifs/deratisation) donne le reste.' },
    { q: 'Ma maison touche presque le bois des Trous : puis-je éviter les souris ?', a: 'On ne vide pas un bois de ses rongeurs, mais on peut rendre la maison étanche. Dégagez un mètre au pied des murs, éloignez le tas de bois, fermez soupiraux et seuils. Un piège témoin dans l’abri, relevé chaque semaine d’octobre à mars, vous préviendra avant que le garage soit atteint.' },
    { q: 'Les fosses et les anciennes carrières du bois abritent-elles des colonies ?', a: 'Nous ne pouvons pas l’affirmer. Un sous-bois creusé et couvert de feuilles convient à plusieurs petits animaux, dont le mulot. Pour votre maison, la seule question utile est de savoir si l’un d’eux est entré, et les crottes du garage y répondent mieux que la carte du bois.' },
    { q: 'La souris du sous-sol peut-elle abîmer ma chaudière ou mes câbles ?', a: 'Elle ronge les gaines, y compris électriques, et l’université de Californie rappelle que des fils mis à nu peuvent causer un incendie. Si un appareil disjoncte sans raison dans une pièce où vous avez vu des crottes, coupez le circuit et faites-le vérifier par un électricien. Nous traitons l’animal et son accès.' },
    { q: 'Mes murs sont en meulière : peut-on vraiment tout reboucher ?', a: 'On rebouche ce qui traverse, pas chaque alvéole. Le technicien distingue le creux décoratif du trou qui communique avec l’intérieur. Le bas des murs, le tour des soupiraux et les percements reçoivent un mortier adapté à la pierre. Le reste relève d’un ravalement, à prévoir avec un maçon.' },
    { q: 'Si l’Orge monte, les souris remontent-elles vers les maisons du Perray ?', a: 'Une montée des eaux chasse les animaux des berges, et plutôt les rats, qui y creusent. Après un tel épisode, contrôlez caves et regards. Des trous de la taille d’un poing dans un talus se traitent comme l’explique la page [dératisation à Sainte-Geneviève-des-Bois](/deratisation/sainte-genevieve-des-bois).' },
    { q: 'La maison de mes parents est vide depuis des mois : comment vérifier s’il y a des souris ?', a: 'Faites le tour avec une lampe, placards ouverts : cuisine, cellier, dessous d’escalier, literie. Passez un coup de chiffon humide sur un rebord et revenez une semaine après. S’il est de nouveau marqué, la maison est habitée. Mieux vaut traiter avant de trier les affaires, pour ne rien emporter dans un carton.' },
    { q: 'J’ai un poulailler au fond du jardin, est-ce lui qui nourrit les souris ?', a: 'Le grain renversé les nourrit, oui. Suspendez la mangeoire, rentrez-la le soir et stockez l’aliment dans un bidon à couvercle. N’étalez aucun produit autour des poules. Signalez-nous l’enclos : nous choisirons un dispositif sans appât accessible aux volailles.' },
    { q: 'Je suis en appartement aux Bois Clairs ou à Saint-Hubert : votre visite se passe-t-elle autrement ?', a: 'Oui, elle est plus courte et plus ciblée. Nous examinons la cuisine, la salle d’eau, le coffret électrique et la porte palière, puis nous regardons si le couloir porte des traces. S’il y en a, nous vous aidons à formuler ce que vous signalerez au bailleur ou au syndic.' },
    { q: 'Poser une chatière dans la porte du garage, est-ce ouvrir la porte aux souris ?', a: 'Une chatière laisse passer bien plus gros qu’une souris. Choisissez un modèle à puce qui reste verrouillé, contrôlez son joint et évitez de placer la gamelle juste derrière. Si vous avez déjà des rongeurs, condamnez-la la nuit pendant la durée du traitement.' },
    { q: 'Je pose un piège chaque hiver et j’en prends une : dois-je m’inquiéter ?', a: 'Une prise par an montre surtout qu’un passage reste ouvert. Notez l’endroit et la date. Le bon investissement consiste à trouver cette entrée et à la fermer. Notre article sur [l’emplacement des pièges](/blog/ou-poser-piege-a-souris) vous aidera à remonter la piste d’ici là.' },
    { q: 'La souris a grignoté mes documents rangés au sous-sol : sont-ils récupérables ?', a: 'Isolez les papiers touchés dans une caisse fermée, sans les secouer. Les feuilles souillées de crottes ou d’urine se manipulent avec des gants. Photographiez ou scannez ce qui compte, puis jetez le reste. Les cartons servent de nid : après le traitement, passez à des bacs rigides.' },
    { q: 'Intervenez-vous un dimanche à Sainte-Geneviève-des-Bois ?', a: 'Oui, nous travaillons tous les jours, le soir compris. Pour une urgence, décrivez la situation au téléphone : enfant en bas âge, commerce alimentaire, câble rongé. Nous vous indiquons les premiers gestes et fixons un créneau selon la place disponible.' },
    { q: 'Que valent les boulettes de mousse, la menthe et le poivre ?', a: 'La mousse se ronge, les odeurs s’évaporent, et la souris contourne. Ces recettes retardent surtout la décision. Les ultrasons ne font guère mieux : l’université de Californie juge leur utilité très limitée, comme nous l’expliquons dans [cet article](/blog/ultrasons-anti-rongeurs-efficaces).' },
    { q: 'Comment laver un sol de garage après des souris ?', a: 'Ouvrez la porte pendant trente minutes avant d’entrer. Avec des gants, mouillez les crottes d’un mélange d’un volume de Javel pour neuf d’eau, attendez cinq minutes, ramassez au papier. Pas de balai ni de souffleur sur du sec, rappellent les CDC. Les précautions détaillées sont dans notre page [leptospirose](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Combien de temps faut-il pour être débarrassé des souris dans une maison de deux niveaux ?', a: 'Les premières prises peuvent venir en une nuit ; un appât, lui, demande plusieurs jours. Tout dépend ensuite du nombre d’animaux et d’accès. Nous considérons le traitement terminé quand une surface nettoyée reste propre, pas quand le bruit cesse.' },
    { q: 'Faut-il traiter aussi l’abri de jardin et la cabane des enfants ?', a: 'Oui si l’on y trouve des crottes, car la souris fera la navette. Commencez par sortir coussins, graines et cartons. Dans la cabane, seuls des pièges enfermés conviennent, et l’accès reste interdit aux enfants jusqu’à la fin du contrôle.' },
    { q: 'Dans quelles communes autour de Sainte-Geneviève-des-Bois venez-vous ?', a: 'La ville touche Longpont-sur-Orge, Villiers-sur-Orge, Villemoisson-sur-Orge, Morsang-sur-Orge, Fleury-Mérogis, Le Plessis-Pâté et Saint-Michel-sur-Orge. Toutes sont dans l’Essonne, où nous nous déplaçons : la page [souris dans l’Essonne](/souris/essonne) donne le tour complet du département.' },
    { q: 'Si je fais de nouveaux travaux, est-ce que je perds la garantie ?', a: 'Appelez-nous avant, c’est le plus simple. La garantie d’un an porte sur les pièces traitées ; un mur ouvert après notre venue crée un passage que nous n’avons pas pu voir. Demandez à l’artisan de sceller chaque percement au mortier et gardez une photo avant la pose de l’enduit.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SGB, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Sainte-Geneviève-des-Bois (91700) : à retenir en une minute',
      points: [
        '**Le premier réflexe** : lister les travaux faits dans la maison, même anciens.',
        '**Le coût** : devis gratuit pour une maison, dès 120 € TTC en appartement ([détails](/tarifs/deratisation)).',
        '**L’endroit clé** : le garage, le cellier et le mur qui les sépare de la cuisine.',
        '**Le moment** : contrôler en septembre, avant le froid.',
        '**La preuve** : des crottes de 3 à 6 mm, noires si elles sont récentes.',
        '**Le traitement** : pièges par paires, plaques, postes à clé ou Ekomille sans raticide.',
        '**La fin** : joints refaits, attestation remise, garantie d’un an.',
      ],
    },
    barometre: 'Âge des maisons, ancienneté des occupants et logements vacants : Insee, recensement 2023. Bois, hameaux, sous-sol et quartiers : article Wikipédia de la commune. Tout ce qui concerne l’animal vient d’universités et d’organismes de santé publique. Le détail de la prestation se trouve sur la page [souris : notre service](/services/souris).',
    interventionNote: 'Un chantier réel, raconté avec ses photos : [une souris prise dans un logement de Paris 11e](/blog/souris-plaque-engluee-paris-11). Le bâti n’est pas celui de l’Essonne, mais la façon de lire les traces est la même. À compléter par notre article sur [les entrées possibles](/blog/souris-par-ou-entrent-elles).',
    methodes: {
      titre: 'Quel dispositif contre les souris dans une maison de Sainte-Geneviève-des-Bois ?',
      intro: 'Nous répartissons le matériel selon ce qu’il y a dans la pièce : poussière, enfants, chien, denrées, humidité. Une maison en réunit plusieurs, et le traitement combine donc deux ou trois solutions.',
      items: [
        { t: 'Sous-sol et chaufferie : pièges mécaniques', x: 'Ils supportent la poussière et les écarts de température. Nous les plaçons sur les rebords et derrière la chaudière, jamais au milieu du passage.' },
        { t: 'Cellier et cuisine : plaques abritées', x: 'Glissées sous un meuble ou derrière un socle, à l’abri des pattes et des petites mains, elles confirment le trajet entre garage et placards.' },
        { t: 'Combles : pièges reliés', x: 'Une capture sous le toit passe inaperçue pendant des semaines. Le piège connecté évite d’avoir à monter pour vérifier, et l’odeur qui va avec l’oubli.' },
        { t: 'Occupation ancienne : poste d’appâtage fermé', x: 'Le produit, réservé aux professionnels, reste dans une boîte à clé dont seul le technicien dispose. L’effet se mesure en jours, pas en heures.' },
        { t: 'Jardin, poules, potager : Ekomille', x: 'Ce [piège sans raticide](/services/deratisation-ecologique) capture plusieurs animaux d’affilée. Il se pose dans l’abri ou contre le mur du garage.' },
      ],
    },
    pourquoi: {
      titre: 'Dératiseur à Sainte-Geneviève-des-Bois : une maison comprise, une souris de moins',
      items: [
        { t: 'Nous écoutons avant de poser', x: 'Un propriétaire connaît sa maison mieux que personne. Ses souvenirs de chantier orientent la recherche.' },
        { t: 'Nous distinguons les cousins', x: 'Souris domestique, mulot, jeune rat : trois noms, trois traitements, à trancher dès le départ.' },
        { t: 'Nous savons travailler la pierre', x: 'Un joint de meulière et une cloison en plâtre ne se rebouchent pas avec le même produit.' },
        { t: 'Nous expliquons le devis', x: 'Piégeage, rebouchage, contrôle : vous voyez ce que vous payez, avant de donner votre accord.' },
        { t: 'Nous sommes certifiés', x: 'Chaque intervenant détient le Certibiocide, obligatoire pour utiliser les produits réservés aux professionnels.' },
        { t: 'Nous restons joignables', x: 'Sept jours sur sept par téléphone ou WhatsApp, pour une question comme pour un retour de traces.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Sainte-Geneviève-des-Bois : préparer la maison sans effacer les traces',
      faire: [
        'Dresser la **liste des travaux** réalisés, avec les pièces concernées.',
        'Dégager **cinquante centimètres** le long des murs du sous-sol.',
        'Mettre **croquettes, grain et conserves souples** sous couvercle rigide.',
        'Fermer la **porte entre garage et maison**, jour et nuit.',
        'Prendre en photo **trous, crottes et câbles mordus**.',
      ],
      eviter: [
        'Faire le **grand rangement du garage** la veille : les traces seraient perdues.',
        'Déposer des **appâts en grains** près du chien ou des poules.',
        'Tirer sur une **gaine rongée** pour voir où elle va.',
        'Aspirer un **nid** découvert dans la laine de verre.',
        'Reboucher au **plâtre** un trou encore utilisé.',
      ],
      note: 'Un nid ou un animal mort trouvé dans le garage ? Laissez-le en place, porte fermée, et envoyez-nous la photo. Nous vous dirons s’il faut le retirer vous-même, avec des gants et un sac étanche, ou nous attendre.',
    },
    tarifsIntro: 'Le tarif d’un appartement débute à 120 € TTC. Pour les maisons, qui représentent près de la moitié des logements de Sainte-Geneviève-des-Bois, le devis est gratuit : il tient compte du sous-sol, des combles, des dépendances et du nombre de passages à refermer.',
    garantie: {
      titre: 'Une souris de retour à Sainte-Geneviève-des-Bois ? Douze mois de garantie',
      paras: [
        'Votre maison continuera d’évoluer, et les rongeurs de chercher un toit à l’automne. Notre garantie d’un an tient compte de cette réalité : si des traces reviennent dans les pièces traitées, nous reprenons la recherche là où elle s’était arrêtée. Un appel et une photo suffisent pour lancer la visite.',
        'Conservez l’attestation avec les papiers de la maison, à côté des factures d’artisans. Le jour où vous vendrez, ou si un plombier demande pourquoi un tuyau est entouré de cuivre, vous aurez la réponse sous la main.',
      ],
    },
    pros: {
      titre: 'Croix Blanche, commerces du centre, Ehpad, copropriétés : la lutte contre les souris côté professionnel',
      intro: 'Une zone d’activités au sud, des boutiques dans le bourg, des résidences entre les deux : les professionnels génovéfains n’ont pas tous les mêmes horaires ni les mêmes risques. Le devis du traitement se fait après échange sur les locaux.',
      items: [
        { t: 'Magasins et réserves', x: 'Contrôle du rideau métallique, du quai et des palettes posées au sol ; pièges et postes installés hors de la vue des clients.' },
        { t: 'Restaurants et boulangeries', x: 'Traitement après le service, attention portée au local de stockage des farines et à la porte de la cour, attestation pour les contrôles d’hygiène.' },
        { t: 'Ehpad et foyers', x: 'Matériel sous boîtier, chambres traitées en accord avec l’établissement, intervention au calme.' },
        { t: 'Copropriétés et bailleurs', x: 'Caves, chaufferie collective, local à poubelles : un devis pour les parties communes, et des consignes simples à afficher dans le hall.' },
      ],
    },
    prevention: {
      titre: 'Une maison étanche aux souris à Sainte-Geneviève-des-Bois : cinq rendez-vous dans l’année',
      items: [
        { t: 'Le tour des murs en septembre', x: 'Un stylo fin en main, testez grilles, joints et seuils. S’il s’enfonce, il y a du travail avant l’hiver.' },
        { t: 'Le rangement du sous-sol', x: 'Des bacs fermés sur des étagères, rien au sol, un passage libre contre chaque mur.' },
        { t: 'Le bois de chauffage', x: 'Empilé loin de la façade et surélevé, il ne sert plus d’hôtel aux rongeurs.' },
        { t: 'La réception des travaux', x: 'Avant de payer le solde, demandez à voir les percements et vérifiez qu’ils sont scellés.' },
        { t: 'L’abri de jardin', x: 'Une vidange complète par an, semences et graines rangées dans du métal.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Sainte-Geneviève-des-Bois (91700) : quand il ne faut pas attendre le week-end',
      paras: [
        'Odeur de plastique chaud près du tableau, souris dans une chambre d’enfant, denrées souillées dans un commerce : appelez le **07 68 07 72 19** sans attendre. Coupez l’électricité du circuit douteux et tenez la pièce fermée. L’**urgence** se gère d’abord par de bons gestes, que nous vous donnons au téléphone.',
        'Dites-nous s’il s’agit d’une maison ou d’un appartement, s’il y a un sous-sol et quels animaux vivent avec vous. L’exterminateur peut ainsi charger pièges, mortier et grilles avant de prendre la route, et démarrer le traitement lors de la première visite.',
      ],
    },
    mairieNote: 'Une maison abandonnée ou un terrain encombré attire des rongeurs dans votre rue de Sainte-Geneviève-des-Bois ? Écrivez d’abord au propriétaire si vous le connaissez, puis signalez la situation à la mairie avec des photos. Elle peut intervenir au titre de la salubrité, pas traiter votre logement à votre place.',
  },
}
export default fiche
