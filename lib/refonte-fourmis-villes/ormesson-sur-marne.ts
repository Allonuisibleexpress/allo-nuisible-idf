// Fourmis à Ormesson-sur-Marne (94490) : refonte de la page fourmis par ville (22/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94055 : 10 977 habitants, 3,43 km², 3 197 hab/km²) ; dossier
// maquettes/outils/derat-blocs/dossiers/ormesson-sur-marne.txt (Insee 2023 : 87,6 % de maisons, 528 appartements contre 226 en 2012,
// 63,8 % des résidences principales achevées de 1946 à 1990, 11 % avant 1946 ; domaine du château : 140 ha, dont 66 ha de parc classé
// et 54 ha de golf, pièce d’eau alimentée par le Morbras ; église de 1764 agrandie en 1967-1968 ; bras du Morbras partagé avec Sucy)
// et article complet maquettes/outils/derat-blocs/wiki/ormesson-sur-marne.txt : Ormessonnais, ancien nom d’Amboile, nom actuel
// depuis 1927, altitude 39,5 à 105,4 m, climat (Joinville-le-Pont à 6 km : 12,9 °C et 654 mm sur 1991-2020), 22,1 % d’habitants de
// plus de 64 ans en 2023, crèche familiale et halte-garderie, écoles et collège, offre de santé, parc départemental du Morbras.
// Voisines (article) : Chennevières-sur-Marne au nord, La Queue-en-Brie à l’est, Noiseau au sud-est, Sucy-en-Brie au sud-ouest.
// Pas de page département fourmis : aucun lien /fourmis/val-de-marne.
// Photos : parc du château, sentier de Gournay, sentier devant la Ferme, église (inédites sur les pages cafards, chenilles et puces de
// la ville) ; Morbras déjà utilisée sur la page chenilles (choisie pour couvrir le secteur du cours d’eau).
// Écartés par prudence : famille d’Ormesson, maires et autres personnes nommées, noms des écoles et du collège (personnes), 1 % de
// logements sociaux en 2015 (ancien, et source de presse), revenus, moulin d’Amboile (dit en ruine en 1892, alors que la photo montre
// une maison entretenue : état actuel incertain), numéros de bus, « grand centre urbain ».
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94055', 'Ormesson-sur-Marne')
const WIKI_OR = wiki('Ormesson-sur-Marne', 'Morbras, relief, ancien nom d’Amboile, climat, âge de la population, petite enfance, écoles, offre de santé, parc départemental du Morbras, communes limitrophes')
const WIKI_CH = wiki('Château d’Ormesson', 'domaine de 140 hectares, parc classé, golf, pièce d’eau alimentée par le Morbras')
const WIKI_EG = wiki('Église Notre-Dame-de-l’Assomption d’Ormesson-sur-Marne', 'construction commencée en 1764, agrandissement de 1967-1968')
const INSEE_OR: Source = { label: 'Insee, dossier complet d’Ormesson-sur-Marne (94055) : maisons, nombre d’appartements en 2012 et en 2023, période d’achèvement, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94055' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Entre deux rues d’Ormesson, on passe par un sentier : deux murs, un ruban de gravier, des jardins de chaque côté. Les fourmis empruntent les mêmes raccourcis, en plus petit. Dans cette ville de maisons, elles vont d’une parcelle à l’autre sans regarder le cadastre. Notre rôle : trouver l’endroit exact où la file quitte le mur mitoyen pour votre cuisine, et traiter la colonie à sa source.',
  societe: {
    titre: 'Société de désinsectisation à Ormesson-sur-Marne (94490) : des fourmis d’un jardin à l’autre',
    paras: [
      'Sur **3,43 km²**, Ormesson-sur-Marne loge **10 977 habitants**, soit **3 197 au km²**. C’est plus serré que dans les villages voisins du plateau, et pourtant **87,6 %** des logements sont des maisons (Insee, 2023). Il faut donc imaginer des terrains contigus, des murs partagés, des haies qui appartiennent à deux familles. Une colonie installée sous l’abri du numéro 12 peut très bien déjeuner au numéro 14 ; la première question de notre technicien porte ainsi sur la clôture.',
      'Les âges se mélangent : **63,8 %** des résidences principales ont été achevées entre **1946 et 1990**, **11 %** avant, le reste depuis. Notre **société de désinsectisation** rencontre donc, dans une même rue, un pavillon de pierre, une maison des années 1960 et une extension toute neuve. À côté, les appartements progressent : 226 en 2012, **528** en 2023. Ils amènent d’autres questions, celles des gaines et des étages.',
      'Ormesson est l’une des communes que nous rejoignons depuis **Saint-Maurice** pour toutes sortes de visiteurs indésirables : [cafards](/cafards/ormesson-sur-marne), [puces](/puces/ormesson-sur-marne) rapportées par le chat, [acariens](/acariens/ormesson-sur-marne) de la literie, [frelons](/destruction-nid-frelon/ormesson-sur-marne) sous un toit, ou rongeurs, que traite la page [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne). Soirs, samedis et dimanches font partie de la semaine.',
    ],
  },
  chiffres: [
    { valeur: '3 197 hab/km²', texte: 'à Ormesson-sur-Marne : des jardins mitoyens, collés les uns aux autres. La fourmilière qui vous gêne se trouve parfois de l’autre côté du mur, ce qui n’empêche pas de protéger votre maison.', source: GEO },
    { valeur: '528', texte: 'appartements recensés en 2023, contre 226 onze ans plus tôt. La fourmi pharaon, qui ne vit que dans les bâtiments chauffés, n’est plus une question réservée aux grandes villes voisines.', source: INSEE_OR },
    { valeur: '54 hectares', texte: 'de golf dans le domaine du château, à côté de 66 hectares de parc classé. Sous ces gazons, des colonies vivent sans gêner personne : la pelouse n’est pas l’ennemie.', source: WIKI_CH },
    { valeur: 'mai et juin', texte: 'concentrent les envols de la fourmi charpentière, avec quelques sorties jusqu’en août. Des insectes ailés dans le séjour à cette période se photographient avant d’être aspirés.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Ormesson-sur-Marne : suivre les sentiers, les murs et le Morbras',
    intro: 'La commune descend de **105,4 m** à **39,5 m** d’altitude, du plateau vers le Morbras. Elle s’appelait autrefois Amboile et ne porte son nom complet que depuis 1927. Nous l’avons découpée en cinq endroits où la question « d’où viennent-elles ? » ne reçoit pas la même réponse.',
    zones: [
      {
        nom: 'Le sentier de Gournay, entre deux enduits',
        texte: 'Deux murs de jardin coiffés de tuiles courent côte à côte ; l’un porte une longue fissure verticale, l’autre des traces d’humidité. Le **sentier de Gournay** montre ce qu’est un mur mitoyen vu par une fourmi : une façade ensoleillée, une façade fraîche, et des fentes pour passer de l’une à l’autre. Quand la file arrive chez vous par le haut du mur, le nid peut se trouver dans l’épaisseur. Nous plaçons l’appât de votre côté, là où le voisin n’a rien à autoriser.',
        photo: photoVille('ormesson-sur-marne', 'derat-sentier-de-gournay.jpg', 'Le sentier de Gournay entre deux murs de jardins, à Ormesson-sur-Marne', 'Le **sentier de Gournay** : une fissure dans un mur de clôture suffit à relier deux jardins pour une ouvrière de 4 mm.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Gournay_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Le sentier devant la Ferme : brique creuse et plaques de béton',
        texte: 'D’un côté, des briques creuses laissées sans enduit ; de l’autre, des plaques de béton glissées entre des poteaux. Le **sentier devant la Ferme** réunit deux clôtures typiques des arrière-cours. La brique creuse offre des dizaines d’alvéoles toutes faites, à l’abri de la pluie. Le béton, lui, laisse un jour entre chaque plaque. Si votre terrasse s’appuie sur un tel mur, inspectez la rangée du bas : une file qui entre et sort d’un même trou désigne la fourmilière sans discussion.',
        photo: photoVille('ormesson-sur-marne', 'sentier-devant-la-ferme.jpg', 'Le sentier devant la Ferme à Ormesson-sur-Marne, entre un mur de briques creuses et une clôture en béton', 'Le **sentier devant la Ferme** : une brique creuse non enduite fait un nid tout prêt, facile à traiter une fois repéré.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Devant_Ferme_-_Ormesson-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'Le parc du château, ses pelouses et son lierre',
        texte: 'Le domaine du château couvre 140 hectares, golf compris. Sous les grands arbres, l’herbe est rase et le **lierre** grimpe le long des troncs. Le parc lui-même ne nous concerne pas : c’est une propriété privée et un milieu où les fourmis ont leur utilité. Il donne en revanche une leçon aux maisons des alentours. Ce lierre qui habille un tronc habille aussi bien un mur ; une fois arrivé aux volets, il offre aux ouvrières un escalier ombragé. Coupez-le à hauteur d’appui et le chemin s’interrompt.',
        photo: photoVille('ormesson-sur-marne', 'derat-parc-du-chateau.jpg', 'Pelouses, grands arbres et lierre dans le parc du château, à Ormesson-sur-Marne', 'Le **parc du château** : le lierre qui monte aux arbres est sans conséquence, celui qui monte aux volets sert d’escalier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2teau_Ormesson_Marne_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_5.jpg'),
      },
      {
        nom: 'Autour de l’église Notre-Dame-de-l’Assomption',
        texte: 'L’église a été commencée en **1764** puis agrandie en **1967-1968** : deux siècles d’écart, réunis sous un même toit. Bien des maisons ormessonnaises ont suivi, à leur échelle, le même parcours, un corps ancien et un ajout moderne. La rencontre des deux est le point faible. Sols de niveaux différents, plinthe interrompue, passage de radiateur percé après coup : le technicien suit cette frontière à genoux, lampe en main, avant d’ouvrir la moindre cartouche de gel.',
        photo: photoVille('ormesson-sur-marne', 'derat-eglise-notre-dame-de-l-assomption.jpg', 'Le haut de la façade et le clocheton à horloge de l’église Notre-Dame-de-l’Assomption, à Ormesson-sur-Marne', 'L’**église Notre-Dame-de-l’Assomption**, bâtie puis agrandie deux siècles après : dans une maison aussi, la jonction ancien et neuf se vérifie d’abord.', 'Benjism89', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ormesson-sur-Marne_-_Church_-_1.jpg'),
      },
      {
        nom: 'Le Morbras, au bas de la commune',
        texte: 'Au sud-est, le **Morbras** se faufile entre des berges boisées et marque la limite avec Sucy-en-Brie. Un arbre penché dans le courant, des racines à nu, du bois flotté : le décor parle d’humidité. Pour les jardins de ce secteur, la surveillance porte sur tout ce qui est en bois et proche du sol. Ponton, bac à compost, bas de clôture, escalier de talus : si l’eau y reste, la charpentière peut s’y mettre. Une essence bien choisie et un pied métallique règlent la question avant qu’elle ne se pose.',
        photo: photoVille('ormesson-sur-marne', 'morbras.jpg', 'Le ruisseau du Morbras entre des berges boisées à Ormesson-sur-Marne', 'Le **Morbras** entre ses berges : plus on descend vers l’eau, plus les bois de jardin demandent à être isolés du sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Morbras_vu_depuis_Avenue_Maurice_Schumann_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelles fourmis trouve-t-on dans les maisons d’Ormesson-sur-Marne ?',
    intro: 'Un conseil avant de lire : capturez-en une avec un bout de ruban adhésif et collez-la sur une feuille quadrillée. Les petits carreaux font cinq millimètres, et la moitié du diagnostic est faite.',
    items: [
      {
        nom: 'Fourmi noire des jardins, Lasius niger',
        texte: 'Elle tient dans un petit carreau : **3 à 5 mm**. Brun très sombre, elle marche en colonne serrée et raffole du sucré. La colonie, riche de **5 000 à 15 000** membres selon la saison, vit au jardin, sous une dalle ou dans un mur. Sa reine passe **vingt ans** à pondre ; on en a gardé une 28 ans et 8 mois en laboratoire. Voilà pourquoi une file supprimée en mars est de retour en avril.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : d’un mur mitoyen ormessonnais à l’évier, elle suit toujours la même trace.' },
      },
      {
        nom: 'Fourmi pharaon, Monomorium pharaonis',
        texte: 'Sur le quadrillage, elle couvre au mieux la moitié d’un carreau : **1,5 à 2,5 mm**, avec un corps jaune pâle. Son monde est celui des **bâtiments chauffés**, immeubles, hôpitaux ou résidences, qu’elle ne quitte pas de l’année. À Ormesson, on y songera dans un appartement, rarement ailleurs. Nous la cherchons dans la cuisine, la salle d’eau et les gaines. Contre elle, vaporiser est la plus mauvaise des idées : le nid reste entier et l’appât perd ses clientes.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans les résidences récentes d’Ormesson, on la guette dans la salle d’eau et le long des gaines.' },
      },
      {
        nom: 'Fourmi charpentière, Camponotus ligniperda',
        texte: 'Un carreau et demi à trois carreaux : **7 à 15 mm** pour l’ouvrière, et une reine d’environ **19 mm**. Ce gabarit impressionne, mais l’important est ailleurs, dans le bois où elle loge. Elle le veut **humide ou abîmé**. Un plancher de véranda, une panne sous une tuile glissée, un bas de porte de cave en sont des exemples. Des copeaux très fins au sol la dénoncent.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un pavillon, elle conduit tout droit à la pièce de bois qui prend l’eau.' },
      },
      {
        nom: 'Fourmi des gazons, Tetramorium',
        texte: '**Brun foncé**, plus menue que la précédente, elle s’installe sous les **pelouses**, les **dalles** ou les **pavés**. Le bord d’une descente de garage lui va très bien. Elle n’entre que par accident, à travers une fissure de seuil ; il suffit alors de traiter ce point et de le refermer.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dans une descente de garage, elle rejette un peu de sable et ne demande qu’un joint neuf.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Ormesson-sur-Marne : mitoyenneté, grands jardins et habitants de longue date',
    paras: [
      'Dans une ville de murs partagés, traiter seul ou à deux, voilà le vrai choix. Seul, vous protégez votre maison : gel aux entrées, joints refaits, lierre coupé. Cela suffit en général. À deux, on peut atteindre un nid logé dans la clôture commune. Nous proposons de rencontrer le voisin quand il est d’accord, jamais de passer par-dessus lui. Un mot dans sa boîte aux lettres, courtois et daté, débloque plus de situations qu’un aérosol.',
      'Plus d’un Ormessonnais sur cinq (**22,1 %**) avait plus de 64 ans en 2023. S’agenouiller pour suivre une file, déplacer un réfrigérateur ou grimper vérifier une gouttière n’est pas à la portée de tous. Dites-le lors de l’appel : le technicien explore lui-même la cave et le jardin, mène le traitement, puis reprend avec vous les conseils à voix haute et par écrit.',
      'Le relevé de Joinville-le-Pont, à six kilomètres, affiche **12,9 °C** de moyenne annuelle et **654 mm** de pluie entre 1991 et 2020. L’hiver est froid, le printemps peu arrosé. Au jardin, tout repart avec les premiers après-midi tièdes, d’abord contre les murs exposés au sud. C’est l’endroit à regarder en premier, une tasse de café à la main, dès la fin de février.',
      'Autour du Morbras s’étend aussi un **parc départemental**. On y pique-nique, on y marche, et l’on rapporte à la maison des sacs entrouverts. Secouez-les dehors : une poignée d’ouvrières égarées ne fonde pas une colonie, mais autant leur éviter le voyage. Au parc comme chez vous, rappelle l’université du Kentucky, les fourmis brassent la terre et recyclent les restes ; on n’agit que si elles entrent ou dégradent. Leur biologie est racontée dans [notre article complet sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Ormesson-sur-Marne (94490) : du premier message au dernier joint',
    etapes: [
      { t: 'Message et chiffrage', x: 'Vous décrivez la scène et joignez une image, sur WhatsApp ou par téléphone. Nous répondons par une hypothèse d’espèce et par un prix : **à partir de 120 € TTC** en appartement, devis sans frais en maison, jardin compris ou non selon votre souhait ([nos prix par logement](/tarifs/fourmis)).' },
      { t: 'Lecture des lieux', x: 'Côté rue, côté jardin, côté voisin : la visite débute par ces trois faces. Ensuite vient l’intérieur, au ras du sol. L’objectif tient en une phrase, dite devant vous : elles entrent ici, elles viennent probablement de là.' },
      { t: 'Pose du gel et nid', x: 'Le **gel appât professionnel** est réparti en gouttes sur le trajet, avec la formule adaptée à l’espèce. Il quitte la maison dans le ventre des ouvrières et rejoint la chambre royale. Voilà comment on parvient à l’élimination de la colonie sans connaître chaque galerie. Une alvéole de brique, un poteau ou une dalle accessibles font l’objet d’un geste supplémentaire, réalisé par un technicien **Certibiocide**.' },
      { t: 'Fermeture et suivi', x: 'Quand la file s’est tarie, on ferme. Le recul se remarque en général sous **48 h**, tandis que la fin de la colonie se compte parfois en semaines. Si besoin, nous revenons. L’ensemble est garanti **un an**, attestation comprise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Ormesson-sur-Marne (94490) : cinq cas types de pavillon',
    cas: [
      { t: 'Le mur mitoyen qui « fuit » des fourmis', x: 'Elles sortent d’une fissure à mi-hauteur, descendent, traversent la courette et passent sous la porte de service. Nous traitons à la fissure, de votre côté, puis au seuil. Le voisin est informé, pas mis en cause : la colonie n’appartient à personne.' },
      { t: 'La salle de bains du premier étage', x: 'Des fourmis noires autour de la baignoire, à quatre mètres du sol. La glycine a atteint la fenêtre. Elle est rabattue, un point de gel attend au coin du cadre, et le passage du tuyau d’évacuation reçoit un joint. Rien n’a été pulvérisé dans la pièce.' },
      { t: 'La cave d’un pavillon de l’après-guerre', x: 'Sous l’escalier, un tas de poudre blonde et des fourmis d’un centimètre. La première marche, posée sur un sol qui suinte, est creuse. Nous traitons la cavité, puis recommandons une marche neuve sur un socle maçonné et une aération que l’on ne bouche plus.' },
      { t: 'L’appartement neuf du deuxième', x: 'Immeuble récent, chauffage collectif, fourmis à peine visibles derrière le robinet. L’occupant pense à des moucherons. Le grossissement de la photo montre une pharaon : traitement à l’appât chez lui, courrier au syndic, puis visite des logements situés au-dessus et au-dessous.' },
      { t: 'Le cabinet de consultation', x: 'Un praticien trouve une file dans sa salle d’attente, le long de la plinthe, vers une corbeille. Nous passons avant l’arrivée des premiers patients. Un traitement au gel, dissimulé sous la plinthe, et une corbeille à couvercle remplacent avantageusement la bombe.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Ormesson-sur-Marne : payer seul, à deux, ou faire payer le bailleur ?',
    paras: [
      'Chez soi, on paie. La seule nuance concerne le mur commun : deux propriétaires qui constatent le même nid peuvent demander un devis unique et le partager comme ils l’entendent. Nous pouvons alors établir deux comptes rendus, un par adresse. Pour une simple fourmilière de jardin, la bonne entente reste le meilleur argument.',
      'Le locataire d’une maison a des droits précis. L’article 6 de la loi du 6 juillet 1989 lui garantit un logement **décent**, ce qui implique, selon service-public.fr, l’absence de nuisibles et de parasites. Une boiserie rongée par l’humidité ou un seuil fendu engagent donc le **bailleur**. L’entretien ordinaire, comme laisser traîner des restes ou négliger une haie que le bail vous confie, engage l’**occupant**.',
      'Dans un immeuble, tout dépend du nombre de portes touchées. Une seule : l’habitant ou son propriétaire. Plusieurs, ou les couloirs : le **syndic** passe commande, et les frais des parties communes suivent la règle des charges récupérables. Le partage est expliqué, avec les textes, dans [nuisibles en location ou en copropriété : à qui la note](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement anti-fourmis pour une maison ormessonnaise ?', a: 'Cela dépend du nombre d’accès, de l’espèce et des dehors : le devis est donc fait sur mesure, sans frais. Pour situer, un appartement commence à **120 € TTC**. Nos [tarifs fourmis détaillés](/tarifs/fourmis) expliquent ce qui fait bouger la somme.' },
    { q: 'Le nid est chez mon voisin : pouvez-vous quand même m’aider ?', a: 'Oui. Les ouvrières viennent chercher l’appât chez vous et le rapportent chez elles, de l’autre côté du mur. Personne n’a à franchir la clôture. Prévenez malgré tout votre voisin, il en a peut-être aussi dans sa cuisine.' },
    { q: 'Les sentiers entre les jardins sont-ils traités par la commune ?', a: 'Posez la question en mairie si une fourmilière gêne vraiment le passage. En règle générale, un nid au bord d’un chemin ne justifie rien. Ce qui compte pour vous, c’est la base de votre clôture, côté terrasse.' },
    { q: 'Mon mur de briques creuses est plein de fourmis : faut-il l’abattre ?', a: 'Surtout pas. Les alvéoles occupées se traitent une par une, puis un enduit ferme les faces ouvertes. Attendez que toute circulation ait cessé avant de le faire, sinon la colonie ressort par la rangée voisine.' },
    { q: 'Notre jardin longe le golf : les fourmis viennent-elles des greens ?', a: 'Votre pelouse suffit à les expliquer. Inutile d’imaginer une longue expédition jusqu’à votre sucrier. Cherchez dans les derniers mètres avant la maison, là où un traitement sert à quelque chose.' },
    { q: 'Habiter en bas d’Ormesson, près du Morbras, change-t-il quelque chose ?', a: 'Pour la fourmi noire, non. Pour la charpentière, un peu : plus d’humidité, donc des poteaux et des marches qui vieillissent plus vite. Frappez les bois bas avec un manche d’outil ; un bruit sourd, une surface molle ou de la sciure méritent une photo.' },
    { q: 'Notre maison est d’avant 1946 : le plancher risque-t-il d’être attaqué ?', a: 'Pas s’il est sec. L’âge ne compte pas pour cette fourmi, l’eau si. Un plancher au-dessus d’un vide mal aéré ou d’une fuite ancienne reste à surveiller. Une trappe, une lampe : c’est un contrôle que nous faisons lors de la visite, avant tout traitement.' },
    { q: 'Nous venons d’emménager dans un appartement neuf et voyons déjà des fourmis : est-ce possible ?', a: 'Oui. Une terrasse plantée, un carton de déménagement ou une gaine commune peuvent en apporter. Signalez-le aussitôt par écrit au gestionnaire, avec une image agrandie, car l’espèce décide de la suite : balcon à traiter ou colonne entière à visiter.' },
    { q: 'Mes parents âgés vivent seuls à Ormesson : comment se passe la visite ?', a: 'Vous pouvez organiser le rendez-vous à leur place et recevoir le compte rendu. Le technicien prend le temps d’expliquer le traitement, montre les points de gel et laisse par écrit les deux ou trois consignes utiles.' },
    { q: 'Assistante maternelle ou crèche familiale : quelles précautions prenez-vous ?', a: 'Les tout-petits explorent le sol, donc rien n’y est déposé à découvert. L’appât se loge derrière une plinthe ou dans un boîtier fermé, en dehors des heures de garde. Une fiche signale les emplacements aux parents comme aux professionnels.' },
    { q: 'Un cabinet médical peut-il demander un passage discret ?', a: 'Oui, et Ormesson en compte dans bien des spécialités. Nous venons tôt, tard ou un jour de fermeture, avec une voiture sans logo si vous le précisez. Un traitement au gel se pose par points, sans rien vaporiser dans les salles.' },
    { q: 'Les écoles et le collège de la ville font-ils partie des lieux que vous traitez ?', a: 'Ils peuvent l’être, à la demande du responsable de l’établissement. Cuisine, salle des professeurs et préau sont examinés après la sortie des élèves. Une fourmilière au milieu de la cour, elle, reste où elle est.' },
    { q: 'Le lierre et la glycine de ma façade doivent-ils disparaître ?', a: 'Non, il suffit de les tenir. L’université de Californie conseille d’éloigner la végétation des murs, ou au moins des ouvertures. Dégagez un cadre autour de chaque fenêtre et ne laissez aucune tige toucher le toit.' },
    { q: 'Des fourmis dans la voiture garée au jardin : vous en occupez-vous ?', a: 'Commencez par changer de place, puis videz les miettes et passez l’aspirateur. Sans nourriture et sans contact avec une branche, elles s’en vont d’elles-mêmes en général. Si la file grimpe toujours, c’est le sol du stationnement qu’il faut regarder.' },
    { q: 'Pouvez-vous passer un samedi soir en urgence ?', a: 'Oui, notre semaine compte sept jours et se prolonge en soirée. Faites le **07 68 07 72 19**. Une chambre envahie, un malade à la maison ou une réception le lendemain sont de bonnes raisons de ne pas attendre.' },
    { q: 'Les boîtes anti-fourmis achetées en magasin sont-elles inutiles ?', a: 'Elles dépannent parfois contre la fourmi noire. Leur limite : une recette unique pour quatre espèces, et un emplacement choisi à l’aveugle. Si vous en avez déjà posé, dites-le, nous les retirerons pour que les ouvrières ne se dispersent pas entre deux nourritures.' },
    { q: 'Combien de temps le gel met-il à atteindre la reine ?', a: 'Personne ne peut l’observer, mais l’effet se lit sur la file. Un net fléchissement apparaît en 5 à 10 jours d’après l’université de Californie, et vous verrez en général une différence dès **48 h**. Pour une colonie entière, comptez parfois plusieurs semaines.' },
    { q: 'Votre garantie couvre-t-elle un nid qui se reforme dans la clôture ?', a: 'Elle couvre la maison et les zones inscrites au rapport, pendant un an. Si la clôture y figure, oui. Si une nouvelle colonie s’installe plus loin mais n’entre pas, il n’y a pas lieu de traiter, et nous vous l’expliquerons.' },
    { q: 'Quelles communes limitrophes d’Ormesson-sur-Marne desservez-vous ?', a: 'Les quatre : [Chennevières-sur-Marne](/fourmis/chennevieres-sur-marne) au nord, [La Queue-en-Brie](/fourmis/la-queue-en-brie) à l’est, [Noiseau](/fourmis/noiseau) au sud-est, [Sucy-en-Brie](/fourmis/sucy-en-brie) au sud-ouest. Notre façon de faire est présentée sur la page [désinsectisation des fourmis](/services/fourmis).' },
    { q: 'Que vous envoyer pour gagner du temps ?', a: 'La fourmi sur un quadrillage, une vue de la pièce et une vue du mur extérieur correspondant. Ajoutez l’étage et l’année approximative de la maison. WhatsApp au **07 68 07 72 19** convient parfaitement ; le devis écrit ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_OR,
    WIKI_OR,
    WIKI_CH,
    WIKI_EG,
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
      titre: 'Se débarrasser des fourmis à Ormesson-sur-Marne (94490) en sept points',
      points: [
        '**Regardez le mur mitoyen** : dans une ville de jardins contigus, la file peut venir de la clôture.',
        '**Mesurez la fourmi** : 2 mm, 4 mm ou plus de 7 mm, ce ne sont ni les mêmes nids ni les mêmes appâts.',
        '**Gardez la piste intacte** jusqu’à la visite, sans bombe ni lessivage.',
        '**Laissez voyager le gel** : c’est la colonie qui se traite elle-même, reine comprise.',
        '**Asséchez le bois** si vous trouvez de la sciure.',
        '**Prix** : dès 120 € TTC en appartement, sur devis gratuit en pavillon ([tout savoir sur les tarifs](/tarifs/fourmis)).',
        '**Suivi** : un an de garantie, sept jours sur sept au 07 68 07 72 19.',
      ],
    },
    barometre: 'Nous citons nos sources une par une au bas de cette page : statistique publique pour les logements, encyclopédie pour l’histoire et les espèces, services universitaires pour les traitements. Envie de comparer les fourmis entre elles ? Ouvrez [notre galerie des espèces](/fourmis).',
    interventionNote: 'Le protocole complet, avec ses variantes par espèce, se trouve sur [le service de traitement des fourmis](/services/fourmis). Pour un insecte que vous n’arrivez pas à nommer, [notre aide pour identifier un nuisible](/identifier-nuisible) pose les bonnes questions.',
    methodes: {
      titre: 'Quel traitement anti-fourmis pour quelle maison d’Ormesson-sur-Marne ?',
      intro: 'Plutôt qu’une liste de produits, voici cinq configurations que l’on rencontre dans la commune et la réponse qui leur correspond.',
      items: [
        { t: 'Pavillon avec terrasse', x: 'Gel au rail de la baie et au bas de la descente d’eau, dalles rejointoyées. La pelouse n’est pas concernée.' },
        { t: 'Maison agrandie', x: 'Recherche le long de la jonction, appât en pied de fente, puis joint souple. L’université du Kentucky rappelle l’intérêt de calfeutrer seuils, fenêtres et passages de tuyaux.' },
        { t: 'Maison ancienne avec cave', x: 'Contrôle des bois bas, traitement ciblé de la cavité par un technicien **Certibiocide** si la charpentière y loge, aération rétablie.' },
        { t: 'Appartement', x: 'Gel exclusivement, dans la salle d’eau et la cuisine. Si la pharaon est confirmée, le même traitement est proposé aux logements reliés par les gaines.' },
        { t: 'Façade végétalisée', x: 'Taille avant tout, puis un point d’appât à chaque fenêtre atteinte. Selon l’université de Californie, végétation et paillage gagnent à rester loin des murs.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Ormesson-sur-Marne : six raisons de nous confier l’enquête',
      items: [
        { t: 'Nous cherchons l’entrée', x: 'Le produit vient après, et en petite quantité.' },
        { t: 'Nous parlons au voisin', x: 'Avec votre accord, un échange courtois évite deux traitements concurrents.' },
        { t: 'Nous écrivons tout', x: 'Devis, zones, emplacements, consignes : chaque point est consigné.' },
        { t: 'Nous restons joignables', x: 'Une question le dimanche sur une file qui persiste ? Elle reçoit une réponse.' },
        { t: 'Nous sommes certifiés', x: 'Certibiocide pour toute l’équipe, attestation pour votre dossier.' },
        { t: 'Nous revenons', x: 'La garantie d’un an d’une société de désinsectisation n’a de valeur que si quelqu’un se déplace.' },
      ],
    },
    attente: {
      titre: 'Rendez-vous pris à Ormesson-sur-Marne : que faire d’ici là ?',
      faire: [
        'Coller une fourmi sur une feuille **quadrillée**.',
        'Demander au **voisin** s’il en a vu.',
        'Éponger les **traces de sirop ou de jus** loin de la file.',
        'Libérer le bas des **meubles de cuisine**.',
        'Laisser accessible la **cave** ou le vide sanitaire.',
      ],
      eviter: [
        'Inonder le **mur mitoyen** au jet.',
        'Déposer du **sucre** pour les « occuper » ailleurs.',
        'Mélanger plusieurs **produits du commerce**.',
        'Poncer ou repeindre la **boiserie** suspecte.',
        'Obturer la **fissure** au plâtre.',
      ],
      note: 'Pour cuisiner tranquille jusqu’à notre venue, voyez [que faire des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser), avec les aliments à enfermer en premier.',
    },
    tarifsIntro: 'Le devis d’un pavillon ormessonnais distingue l’intérieur, les abords immédiats et les annexes. Vous pouvez n’en retenir qu’une partie. L’espèce pèse aussi : suivre une charpentière jusqu’à sa poutre prend plus de temps que traiter un seuil.',
    garantie: {
      titre: 'Garantie fourmis à Ormesson-sur-Marne : douze mois, noir sur blanc',
      paras: [
        'Le rapport que nous laissons liste les pièces, les façades et l’espèce. C’est lui qui fait foi : la même fourmi, au même endroit, dans l’année, et nous reprenons le traitement. Rangez-le avec les papiers de la maison ; il servira aussi en cas de vente ou de changement de locataire.',
        'Une maison mitoyenne garde toujours un risque extérieur. Le voisin arrache un massif, déplace un tas de briques, et une colonie cherche un nouveau toit. Prévenez-nous à la première file au lieu d’attendre la dixième : plus l’appel est précoce, plus la reprise est légère.',
      ],
    },
    pros: {
      titre: 'Santé, petite enfance, résidences d’Ormesson-sur-Marne : traiter dans la discrétion',
      intro: 'Une salle d’attente ou une salle de jeux ne se ferme pas pour quelques fourmis. L’intervention s’adapte à l’activité, et non le contraire.',
      items: [
        { t: 'Cabinets de santé', x: 'Traitement avant l’ouverture, gel caché derrière les plinthes, facture au nom du praticien ou de la structure.' },
        { t: 'Accueil des jeunes enfants', x: 'Boîtiers verrouillés, aucun dépôt au sol, information écrite pour les familles.' },
        { t: 'Copropriétés récentes', x: 'Recherche étage par étage le long des gaines, note au syndic, second contrôle si besoin.' },
        { t: 'Commerces de bouche', x: 'Notre exterminateur travaille boutique fermée et fournit le document demandé dans le cadre du règlement (CE) 852/2004.' },
      ],
    },
    prevention: {
      titre: 'Ormesson-sur-Marne : cinq habitudes pour des fourmis qui restent dehors',
      items: [
        { t: 'Le tour du propriétaire', x: 'Une fois au printemps, longez vos murs mitoyens et notez les fentes nouvelles.' },
        { t: 'Le cadre dégagé', x: 'Aucune tige à moins d’une main des fenêtres, à chaque étage.' },
        { t: 'La brique fermée', x: 'Un enduit sur les briques creuses condamne d’un coup des dizaines d’abris.' },
        { t: 'La cave qui respire', x: 'Grilles d’aération libres et bois décollés du sol : la charpentière passe son tour.' },
        { t: 'Le placard hermétique', x: 'Bocaux pour le sucre, la farine et les croquettes : l’éclaireuse repart sans rien à annoncer.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Ormesson-sur-Marne (94490) : votre appel, notre ordre de passage',
      paras: [
        'Nous classons les **urgences** selon les personnes, pas selon le nombre de fourmis. D’abord les chambres d’enfants, de malades et de personnes âgées ; ensuite les cabinets et les commerces qui ouvrent le lendemain ; puis les essaims d’ailés à l’intérieur. Le reste trouve sa place dans la semaine.',
        'Pour être rappelé ou obtenir un créneau, un seul contact : **07 68 07 72 19**, par la voix ou par WhatsApp, soirs et dimanches compris. Votre **exterminateur** arrive de Saint-Maurice avec de quoi poser le gel et refermer le passage le moment venu.',
      ],
    },
    mairieNote: 'Un bâtiment public infesté, un sentier impraticable, un logement loué dont l’état se dégrade : ces trois cas se signalent à la mairie d’Ormesson-sur-Marne. Pour une file dans un pavillon ou un appartement bien tenu, elle n’a pas à intervenir.',
  },
}

export default fiche
