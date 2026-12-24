// Puces à Évry-Courcouronnes (91000), refonte du 24/12/2026. Fil de la page : les sols et les matières (moquette, parquet, lino, carrelage,
// tapis, dalles) et ce que chacun change au traitement. Faits : geo.api (91228), Insee RP 2023 (29 377 logements, 83,2 % d’appartements,
// 4 260 maisons, 59,1 % de 1971 à 1990, 45,1 % de ménages installés depuis 10 ans ou plus, 60,5 % de locataires, 34,7 % de HLM, 3 768
// logements d’une pièce, 4 hôtels et 489 chambres), article Wikipédia (dossier derat-blocs). Limitrophes avec page puces : Ris-Orangis,
// Corbeil-Essonnes. Aucun revêtement de sol n’est attribué à un quartier ou à un immeuble nommé : les sources n’en disent rien.
// Écartés : réputation des Pyramides, entreprises, centre commercial, hôpital, personnes, « caves voûtées » du village.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91228', 'Évry-Courcouronnes')
const WIKI_VILLE = wiki('Évry-Courcouronnes', 'fusion des deux communes, Pyramides, gares, tramway T12, centre-ville, enseignement supérieur')
const INSEE_EVR = { label: 'Insee, dossier complet, Évry-Courcouronnes (91228) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91228' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Dites-nous sur quoi vous marchez, nous vous dirons où sont vos puces. Une moquette de chambre les cache en épaisseur, un lino les repousse vers les bords, un vieux parquet les loge dans ses rainures. À Évry-Courcouronnes, nous lisons d’abord le sol, pièce par pièce, puis nous adaptons le traitement à chaque matière.',
  societe: {
    titre: 'Société de désinsectisation à Évry-Courcouronnes (91000) : contre les puces, tout se joue sous vos pieds',
    paras: [
      'Une puce se remarque sur le chat, mais elle se fabrique par terre. Les œufs pondus dans le pelage n’y restent pas : ils tombent, comme du sable, là où l’animal dort, passe et se secoue. Le revêtement décide de la suite. Sur une surface lisse, ils finissent dans la poussière des angles ; dans une fibre épaisse, ils descendent à la base du poil et n’en bougent plus.',
      'Notre **société de désinsectisation** commence donc par une question inhabituelle : quel sol avez-vous dans chaque pièce ? La réponse change la préparation, la durée de l’application et les consignes laissées après la visite. Elle change aussi le devis, car trois chambres moquettées ne se traitent pas comme un séjour carrelé. L’appartement est pris en charge **dès 120 € TTC** ; pour une maison ou un local, le prix est établi sur devis.',
      'Issue de la fusion d’Évry et de Courcouronnes, la commune compte **66 919 habitants** sur 13,09 km². On y trouve des immeubles posés sur dalle, un village ancien du côté de la Seine et des rues de pavillons. Nos techniciens, titulaires du **Certibiocide**, y viennent de Saint-Maurice tous les jours de la semaine, soirée et week-end compris. Le devis est gratuit et se prépare avec deux photos : une de l’insecte, une du sol.',
    ],
  },
  chiffres: [
    { valeur: '59,1 %', texte: 'des résidences principales d’Évry-Courcouronnes ont été achevées entre 1971 et 1990. Une même génération d’immeubles, mais des sols que chaque occupant a pu recouvrir, changer ou superposer : c’est pourquoi nous demandons toujours une photo.', source: INSEE_EVR },
    { valeur: '45,1 %', texte: 'des ménages occupent leur logement depuis dix ans ou plus. En dix ans, un tapis s’ajoute, une moquette vieillit, un joint s’ouvre au pied du mur. Le sol d’aujourd’hui n’est peut-être plus celui de l’état des lieux.', source: INSEE_EVR },
    { valeur: '15 à 27 %', texte: 'des larves seulement partent quand on aspire une moquette, contre environ 90 % des œufs. Tout l’intérêt d’un traitement professionnel tient dans cet écart.', source: WIKI_FELIS },
    { valeur: '33 cm', texte: 'c’est la longueur d’un saut de puce, pour 18 cm de haut. De quoi passer du tapis au lino, puis du lino à votre cheville, mais pas du rez-de-chaussée au premier étage.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Évry-Courcouronnes : de la dalle au jardin, cinq secteurs vus du sol',
    intro: 'Personne ne peut deviner depuis la rue ce que recouvre un salon. Nous parlons donc ici de types d’habitat, avec les questions que nous posons dans chacun, sans prétendre qu’un quartier serait plus touché qu’un autre.',
    zones: [
      {
        nom: 'Les Pyramides, des logements empilés sur dalle',
        texte: 'Wikipédia décrit des immeubles faits de **modules préconstruits**, empilés sur des poteaux et des dalles. En bas, la dalle est minérale et ouverte au jour ; une puce n’y fera pas carrière. Tout se passe à l’intérieur, là où l’on retrouve du tissu et de la fibre. Dans un immeuble en gradins, nous demandons si l’animal sort au balcon, et sur quoi il s’y couche : un coussin d’extérieur laissé à l’ombre compte autant que le tapis du salon.',
        photo: photoVille('evry-courcouronnes', 'pyramides.jpg', 'Vue en noir et blanc d’immeubles à gradins et balcons décalés autour d’une place minérale à massifs arrondis', 'Le quartier des **Pyramides** et sa place : la dalle nue n’intéresse guère les puces, un coussin oublié sur un balcon leur convient mieux.', 'Mecduhood', 'CC0', 'https://commons.wikimedia.org/wiki/File:La_tour_embl%C3%A9matique_du_quartier_des_Pyramides_%C3%A0_%C3%89vry-Courcouronnes.jpg'),
      },
      {
        nom: 'Le centre-ville, ses bureaux et ses petits logements',
        texte: 'Autour de la gare d’**Évry-Courcouronnes - Centre** et du terminus du tramway T12 se côtoient université, administrations et habitations. Deux matières y méritent un examen attentif. La moquette de bureau, d’abord, vendue en dalles : ses jointures font un quadrillage de cachettes. Le sol d’un studio meublé, ensuite, où un seul tapis concentre tout. L’Insee compte **3 768** résidences principales d’une pièce dans la commune ; dans ces surfaces, on traite l’ensemble en une fois, sans laisser de coin de repli.',
        photo: photoVille('evry-courcouronnes', 'hdv-1.jpg', 'Bâtiment arrondi en brique rouge avec un drapeau, large escalier, parvis pavé et passage piéton', 'Brique, pavés et parvis dans le **centre urbain** : pour un bureau moquetté comme pour un studio, la question reste celle du revêtement.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-14_%288897%29.jpg'),
      },
      {
        nom: 'Le Parc-aux-Lièvres et les logements occupés de longue date',
        texte: 'Premier quartier de la ville nouvelle, le **Parc-aux-Lièvres** est habité depuis 1972. Dans un appartement que l’on occupe depuis des années, il arrive qu’un sol en cache un autre : lino posé sur une ancienne moquette, tapis sur lino, passage recouvert d’une bande de caoutchouc. Chaque couche ajoute un bord sous lequel une larve peut se glisser. Avant notre venue, soulevez un angle si vous le pouvez sans rien arracher, et dites-nous ce que vous voyez dessous.',
        photo: photoVille('evry-courcouronnes', 'parc-aux-lievres.jpg', 'Grande croix de bois et marches en béton au premier plan, longs immeubles clairs derrière une pelouse', 'Le **Parc-aux-Lièvres** : après des années dans les lieux, un sol peut en recouvrir un autre, et les puces profitent des bords.', 'Guillaume70', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_aux_Li%C3%A8vres_%C3%A9glise_%C3%89vry.jpg'),
      },
      {
        nom: 'Évry-Village, le bâti ancien côté Seine',
        texte: 'La gare d’**Évry-Val-de-Seine** dessert le quartier pavillonnaire et ancien du village. Une maison qui a de l’âge peut avoir gardé son plancher, avec des lames qui ont joué et des joints vidés de leur mastic. L’adulte y circule mal, la larve très bien : c’est sombre, poussiéreux, à l’abri du balai. Nous suivons chaque rainure sur le trajet de l’animal et nous descendons voir la cave si l’on y stocke des tapis roulés ou de vieux fauteuils.',
        photo: photoVille('evry-courcouronnes', 'mairie-annexe-village.jpg', 'Bâtiment à façade vitrée et mur de pierre claire, drapeaux tricolores, allée courbe et pelouse', 'La **mairie annexe du village** : dans les maisons plus anciennes du secteur, un plancher aux lames disjointes se traite rainure par rainure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Annexe_-_%C3%89vry-Courcouronnes_%28FR91%29_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les rues pavillonnaires, comme celle des Grands-Champs',
        texte: 'Les **4 260 maisons** de la commune forment 14,5 % des logements. On peut y passer sans cesse d’une matière à l’autre : terrasse, carrelage de l’entrée, escalier en bois, chambre à l’étage. L’animal relie tout cela plusieurs fois par jour. Dehors, la terre ombragée sous une haie ou une terrasse peut convenir aux jeunes puces, alors que la pelouse en plein soleil les dessèche (NPIC). Dedans, l’escalier est le grand oublié : dix nez de marche, dix petites étagères à œufs.',
        photo: photoVille('evry-courcouronnes', 'rue-grands-champs.jpg', 'Rue résidentielle en courbe, pavillons à toits de tuiles, arbustes touffus et chaussée rouge au premier plan', 'La **rue des Grands-Champs** : d’une terrasse à l’escalier, l’animal promène ses puces sur tous les sols de la maison.', 'poudou99', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Evry-Courcouronnes_-_2021-09-16_(9243).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces à Évry-Courcouronnes : quatre stades, quatre endroits du sol',
    intro: 'Selon qu’elle est œuf, larve, cocon ou adulte, la puce n’occupe pas la même épaisseur du revêtement. Une feuille blanche posée sur le tapis, une lampe rasante au ras des plinthes, et vous en apprendrez déjà long. Voici ce qu’il faut chercher, du plus visible au plus discret.',
    items: [
      {
        nom: 'En surface : l’adulte prêt à bondir',
        texte: 'Une forme brune de **1 à 3 mm**, étroite vue de face, dépourvue d’ailes. Sur un carrelage clair, elle ressemble à une graine de pavot qui disparaît d’un coup. Sur une moquette sombre, vous ne la verrez pas ; vous sentirez la piqûre. Les adultes ne comptent que pour **5 %** environ de la population : un sol où rien ne saute n’est pas forcément un sol sain.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte**, facile à repérer sur un carrelage clair d’Évry-Courcouronnes, presque invisible sur un tapis brun.' },
      },
      {
        nom: 'En profondeur : la larve entre les fibres',
        texte: 'Mince, blanchâtre, sans pattes, elle descend à la base du poil d’une moquette ou dans la fente d’un plancher. Un tiers de la population est à ce stade (**35 %**), et c’est celui que l’aspirateur manque le plus. Aussi le régulateur de croissance est-il choisi pour elle : il vise à empêcher la larve de devenir une puce adulte.',
        photo: { ...PH_LARVE, legende: 'Une **larve** : dans une chambre moquettée, elle vit au pied des fibres, là où la brosse ne descend pas.' },
      },
      {
        nom: 'Sur les bords : le cocon et sa poussière',
        texte: 'Regardez là où deux matières se rencontrent : mur et sol, barre de seuil, pied de meuble. Le **cocon** s’y confond avec les moutons de poussière. À peu près **10 %** des puces s’y trouvent, et elles y sont patientes : jusqu’à douze mois au frais, d’après l’université de Californie. Aucun revêtement, même le plus lisse, n’est dispensé de bords.',
        photo: { ...PH_COCONS, legende: 'Des **cocons alignés contre une plinthe** : le même liseré à inspecter dans un studio du centre et dans une maison du village.' },
      },
      {
        nom: 'À hauteur de cheville : la piqûre',
        texte: 'Des boutons rouges serrés, au-dessus du pied ou autour du mollet. Un indice utile : dans quelle pièce étiez-vous, et pieds nus sur quoi ? Si les piqûres suivent toujours l’heure du canapé, le tapis placé devant est le premier suspect. L’outil [identifier un nuisible](/identifier-nuisible) aide à écarter les autres insectes. Pour une démangeaison forte ou un bouton qui s’infecte, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : notez la pièce et le sol où elles sont survenues, l’information oriente notre recherche.' },
      },
    ],
  },
  local: {
    titre: 'Moquette, parquet, lino, tapis : le même insecte, quatre traitements à Évry-Courcouronnes',
    paras: [
      '**La moquette** est le terrain le plus exigeant. L’aspirateur y fait un excellent travail sur les œufs et un travail médiocre sur les larves. Il faut donc aspirer avant notre passage, lentement, dans un sens puis dans l’autre, pour ouvrir la fibre au produit. Nous traitons ensuite toute la surface, sans oublier la bande cachée derrière la porte ni celle qui passe sous le lit. Arracher une moquette avant l’intervention est rarement une bonne idée : en la roulant à travers le logement, on sème ce qu’elle contient.',
      '**Le parquet**, massif ou flottant, n’offre que ses joints. Cela suffit. L’embout plat de l’aspirateur, passé dans le sens des lames, y est plus utile qu’une brosse large. N’essayez pas de noyer les rainures avec une serpillière : le bois n’aime pas cela, les cocons s’en moquent, et l’humidité fait partie des conditions qui comptent pour le développement de la puce. Notre application suit les lames, puis le bas des murs. La vapeur sèche, elle, reste aux textiles.',
      '**Le lino, le vinyle et le carrelage** rassurent, à tort. L’œuf y roule jusqu’à l’obstacle suivant : plinthe, joint, pied de cuisine, bord décollé. Le ménage courant en élimine une partie, à condition de déplacer la gamelle et le panier. Le reste se joue sur les contours, où nous concentrons l’inspection. Un sol lisse a un vrai mérite : il montre ce qui s’y passe, et vous saurez plus vite si l’activité baisse.',
      '**Les tapis et les descentes de lit** forment un cas à part, car ils ont deux faces. On traite le dessus, on soulève, on regarde l’envers et le sol dessous. Un petit tapis lavable part en machine à 60 °C ; un grand modèle reçoit le produit ou la vapeur, selon sa matière. S’il vient d’une brocante ou d’un voisin, dites-le-nous : l’histoire d’un tapis pèse parfois plus que celle du logement ([des puces sans animal à la maison](/blog/puces-maison-sans-animal)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Évry-Courcouronnes (91000) : quatre temps, revêtement par revêtement',
    etapes: [
      { t: 'La liste des sols', x: 'Au téléphone ou sur WhatsApp (**07 68 07 72 19**), nous notons les pièces, leur revêtement, les tapis, l’animal et ses habitudes. Avez-vous emménagé il y a peu, rentrez-vous de congés, avez-vous rapporté un meuble ? Avec ces éléments, nous fixons un prix avant de nous déplacer ([tarifs du traitement anti-puces](/tarifs/puces)).' },
      { t: 'La lecture sur place', x: 'Le technicien repère d’abord le couchage de l’animal, puis ses chemins. Il écarte les fibres, éclaire les rainures, passe le doigt sous un lé décollé, soulève les tapis. Si rien n’accuse l’animal, il élargit aux caves, aux combles, aux traces de rongeurs et aux textiles récemment entrés dans le logement.' },
      { t: 'L’application adaptée', x: 'L’**insecticide professionnel avec régulateur de croissance** est réparti sur les sols et les textiles concernés, en nappe sur la moquette, en suivant les joints et les contours sur les surfaces dures. La **vapeur sèche** s’occupe du canapé, des coussins et du matelas. L’animal est traité de son côté par le vétérinaire, à une date proche de la nôtre.' },
      { t: 'L’entretien des quinze jours', x: 'Chaque sol a sa consigne : aspirateur quotidien ou un jour sur deux partout, embout plat sur le parquet, pas de lavage à grande eau sur les zones traitées. Quelques puces encore visibles n’ont rien d’anormal pendant cette période. Si besoin, un second passage est programmé, sous **garantie 1 an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Évry-Courcouronnes (91000) : cinq cas types, classés par sol',
    cas: [
      { t: 'La chambre d’enfant moquettée (cas type)', x: 'Le lapin en peluche est par terre, le chat dort au pied du lit, les piqûres apparaissent après les jeux au sol. Nous demandons de ramasser et de laver ce qui passe à 60 °C, d’aspirer lentement, puis nous traitons la moquette entière. L’enfant retrouve sa chambre lorsque tout est sec et aéré, à l’heure indiquée par le technicien.' },
      { t: 'Le séjour en lino, sans rien de visible (cas type)', x: 'Sol net, lavé deux fois par semaine, et des boutons malgré tout. Le tapis de l’entrée et le bord du canapé expliquent parfois ce paradoxe. Nous cherchons le long des plinthes, sous le meuble de télévision et sous la gamelle, puis nous traitons les textiles, qui jouent ici le rôle du sol.' },
      { t: 'Le parquet d’une maison du village (cas type)', x: 'Des lames anciennes, un chien âgé, un panier près du radiateur. L’infestation dessine une auréole autour du panier et des traînées dans les rainures. Après passage de l’embout plat, l’application suit le bois jusqu’au couloir. Le panier est lavé, déplacé sur une surface facile à surveiller, et le chien va chez le vétérinaire.' },
      { t: 'Le bureau en dalles de moquette (cas type)', x: 'Aucun animal, trois collègues piqués aux chevilles, toujours les mêmes postes. Un chien de passage, une veste, un rongeur dans un faux plancher : on enquête. Les dalles restent en place jusqu’à notre venue, car les soulever une à une disperserait œufs et poussières. Traitement en dehors des heures de présence, sur devis.' },
      { t: 'Le tapis rapporté d’une brocante (cas type)', x: 'Superbe, roulé depuis des mois, déplié un dimanche. Les puces sortent le lundi. Le tapis peut avoir servi de lit à un animal que vous ne connaîtrez jamais. Emballez-le si vous devez le déplacer, ne le suspendez pas au balcon, et faites contrôler la pièce autant que l’objet.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie le traitement des puces à Évry-Courcouronnes quand le sol appartient au bailleur ?',
    paras: [
      '**Le sol est au propriétaire, le chat est à vous.** Cette phrase résume une bonne partie des discussions. Quand des puces introduites par votre animal s’installent en cours de bail, le traitement vous revient en général. Quand elles étaient là avant vous, dans une moquette laissée par le précédent locataire, la loi du 6 juillet 1989 joue en votre faveur : elle demande un logement exempt de toute infestation d’espèces nuisibles et parasites, et les critères du logement décent vont dans le même sens.',
      '**Le détail qui compte : l’état des lieux.** Faites-y noter la nature et l’état des revêtements, les taches, les odeurs d’animal, les bords décollés. En cas de piqûres dans les premiers jours, écrivez au propriétaire en joignant vos photos. Dans la commune, **60,5 %** des résidences principales sont louées et **34,7 %** relèvent d’un logement HLM loué vide (Insee) : pour ces dernières, l’interlocuteur est l’organisme bailleur, prévenu par écrit, et le gardien.',
      '**Et si la source est commune ?** Des rongeurs dans une gaine ou un chat installé dans un local ne sont pas l’affaire d’un seul locataire. Signalez-les au syndic ou au bailleur. La désinsectisation des parties communes figure ensuite parmi les charges récupérables, selon service-public.fr. Si le dialogue se bloque, l’ADIL ou un conciliateur de justice peut vous guider ; notre article [location, copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) donne des repères.',
    ],
  },
  faq: [
    { q: 'Sur quel sol les puces sont-elles le plus difficiles à éliminer ?', a: 'Sur la moquette épaisse, parce que l’aspirateur n’y prélève que 15 à 27 % des larves. Un parquet ancien vient ensuite, à cause de ses rainures. Un sol lisse demande moins de travail au centre de la pièce, mais la même attention sur les bords.' },
    { q: 'Mon appartement d’Évry-Courcouronnes est entièrement en lino : puis-je quand même avoir des puces ?', a: 'Oui. Elles se rabattent sur les tapis, le canapé, le panier et la poussière des plinthes. Vérifiez aussi les lés décollés et le dessous des meubles bas. Le lino réduit les cachettes, il ne supprime ni l’animal ni les textiles.' },
    { q: 'Faut-il arracher la moquette infestée ?', a: 'Pas avant l’inspection. Roulée et portée jusqu’à l’ascenseur, elle peut disperser œufs et cocons sur son trajet. Si vous vouliez la changer de toute façon, faites d’abord traiter, puis déposez-la une fois l’activité terminée, avec l’accord du propriétaire si vous êtes locataire.' },
    { q: 'Le produit tache-t-il un parquet ou un tapis ?', a: 'Signalez-nous les matières fragiles avant la visite : bois brut, laine, soie, tapis ancien. Le technicien choisit la façon d’appliquer selon le revêtement, et peut préférer la vapeur sèche sur un textile qui la supporte. En cas de doute, il vous le dit avant de commencer.' },
    { q: 'Peut-on laver le sol après le traitement ?', a: 'Attendez le délai donné par le technicien et évitez l’eau en abondance sur les zones traitées, bas de murs compris. L’aspirateur, lui, est non seulement permis mais demandé, chaque jour ou un jour sur deux. Une tache isolée se nettoie avec un chiffon humide.' },
    { q: 'Quel aspirateur utiliser contre des puces ?', a: 'Le vôtre convient, si vous le videz dehors après chaque séance. Brosse sur la moquette, embout plat sur les rainures et les plinthes, petite tête sur le canapé. Un modèle sans sac doit être vidé dans un sachet fermé, puis son bac nettoyé à l’extérieur du logement.' },
    { q: 'J’habite aux Pyramides et mon chat ne sort jamais : d’où viennent ses puces ?', a: 'D’un vêtement, d’un visiteur à quatre pattes, d’un textile d’occasion ou d’un logement déjà touché avant votre arrivée. Des rongeurs peuvent aussi en apporter dans un bâtiment. Vivre en étage limite les occasions, sans les faire disparaître.' },
    { q: 'Les puces peuvent-elles traverser la dalle entre deux appartements ?', a: 'Elles ne percent pas le béton. Elles passent par ce qui circule : animaux, chaussures, tapis secoués, espaces autour des tuyaux. Si votre voisin est touché, aspirez votre entrée et surveillez vos chevilles avant de conclure.' },
    { q: 'Quel est le prix d’un traitement des puces à Évry-Courcouronnes ?', a: 'Pour un appartement, à partir de **120 € TTC**. La surface moquettée, le nombre de tapis, l’escalier et le jardin entrent en compte pour une maison, chiffrée sur devis gratuit. Voir [nos tarifs contre les puces](/tarifs/puces).' },
    { q: 'Je suis étudiant à Évry et la moquette de mon studio me pique : que faire ?', a: 'Prenez en photo vos boutons et tout insecte collé sur un ruban adhésif, puis écrivez au propriétaire ou à la résidence, en indiquant votre date d’entrée. N’achetez pas de fumigène. En attendant, aspirez chaque jour et marchez en chaussures fermées dans la pièce.' },
    { q: 'Notre maison d’Évry-Village a un plancher ancien : faut-il boucher les rainures ?', a: 'Pas tout de suite : on enfermerait poussière et cocons. Faites traiter, aspirez pendant deux semaines, attendez que l’activité cesse. Combler ou rejointoyer ensuite est une bonne idée, car le prochain passage d’aspirateur sera plus efficace.' },
    { q: 'La terrasse et le garage de notre pavillon doivent-ils être traités ?', a: 'Seulement si l’animal y dort ou si des textiles y sont stockés. Une dalle en béton exposée au soleil n’est pas un bon abri. Un vieux tapis dans un garage sombre, en revanche, mérite que l’on s’y arrête.' },
    { q: 'Faut-il porter des chaussures chez soi pendant l’infestation ?', a: 'Des chaussures fermées et des chaussettes claires limitent les piqûres et permettent de voir ce qui saute. Laissez-les près de l’entrée et réservez-les au logement, pour ne pas emporter de puces chez des proches. Le vrai soulagement viendra du traitement des sols et des textiles.' },
    { q: 'Un sol chauffant favorise-t-il les puces ?', a: 'La température et l’humidité influencent leur développement, qui va de 12 à 174 jours selon les conditions. Un sol tiède n’est donc pas neutre, mais il ne crée pas d’infestation. Sans animal ni source, il n’y aura pas de puces ; avec, la vigilance vaut aussi en hiver.' },
    { q: 'Mon aspirateur robot peut-il suffire ?', a: 'Non. Il entretient les surfaces libres, mais manque les angles, les plinthes, le dessous du canapé et les escaliers. Il risque aussi de promener des œufs d’une pièce à l’autre. Utilisez-le en complément, et videz son bac dehors.' },
    { q: 'Combien de temps verra-t-on des puces après l’intervention ?', a: 'Environ deux semaines d’émergence sont attendues, d’après l’université de Californie, et quelques individus peuvent se montrer un peu plus tard. Passé quatre semaines, l’université du Kentucky envisage un nouveau traitement. Appelez-nous alors : la garantie d’un an est là pour cela.' },
    { q: 'Que risquent un chien ou un enfant qui joue par terre ?', a: 'Des piqûres, surtout. Une puce avalée peut aussi transmettre à l’animal un ténia, Dipylidium caninum, et plus rarement à un enfant. Le vétérinaire et le médecin sont vos interlocuteurs. Pendant le traitement, tenez-les éloignés du sol jusqu’au feu vert du technicien.' },
    { q: 'Traitez-vous les moquettes de bureaux et les chambres d’hôtel ?', a: 'Oui, sur devis, avec une attestation d’intervention. Indiquez-nous la surface, le type de revêtement, les horaires d’accès et les postes ou chambres concernés. Un véhicule banalisé est possible si vous en faites la demande.' },
    { q: 'Quelles villes voisines d’Évry-Courcouronnes desservez-vous contre les puces ?', a: '[Ris-Orangis](/puces/ris-orangis), au nord, et [Corbeil-Essonnes](/puces/corbeil-essonnes), au sud-est, sont limitrophes et disposent de leur page. Lisses fait aussi partie de nos déplacements, comme tout le département : voir [puces dans l’Essonne](/puces/essonne).' },
    { q: 'Quelle photo du sol vous aide le plus ?', a: 'Trois vues : la pièce entière, un gros plan du revêtement, et l’angle où dort l’animal. Ajoutez, si vous le pouvez, un coin de tapis soulevé. Avec la surface et l’étage, nous avons de quoi préparer un devis gratuit et venir avec le bon matériel.' },
  ],
  faqComplete: true,
  sources: [WIKI_FELIS, WIKI_FLEA, GEO, INSEE_EVR, WIKI_VILLE, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Évry-Courcouronnes (91000) : le résumé au ras du sol',
      points: [
        '**Le sol avant l’animal** : œufs, larves et cocons y forment environ 95 % de l’infestation.',
        '**Moquette** : aspirer dans les deux sens, puis traiter toute la surface.',
        '**Parquet** : embout plat, rainures, plinthes, jamais de lavage à grande eau.',
        '**Lino et carrelage** : tout se joue dans les bords et sous les tapis.',
        '**Prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ou un bureau.',
        '**Après la visite** : quinze jours d’aspirateur, garantie 1 an, second passage si besoin.',
        '**En cas d’urgence**, nous intervenons tous les jours, le soir et le week-end compris.',
      ],
    },
    barometre: 'Les données de logement citées ici viennent du recensement de l’Insee ; elles renseignent sur l’âge et l’occupation des immeubles, jamais sur la nature des sols ni sur la présence de puces. Les chiffres sur l’insecte sont ceux d’universités et d’articles encyclopédiques listés en bas de page. Envie d’en savoir plus sur l’insecte ? Notre dossier [puces : tout savoir](/blog/puces-tout-savoir) prend le relais.',
    interventionNote: 'Pour comprendre pourquoi quinze jours d’aspirateur sont nécessaires, le plus parlant est de suivre une puce de l’œuf au premier saut : [cycle de vie de la puce](/blog/cycle-de-vie-puce). La méthode que nous appliquons dans toute la région est décrite sur la page [traitement des puces](/services/puces).',
    methodes: {
      titre: 'Quel outil sur quel sol ? L’élimination des puces à Évry-Courcouronnes, matière par matière',
      intro: 'Aucun outil n’est bon partout. Voici comment nous les répartissons dans un logement ordinaire, où l’on passe en dix pas du carrelage à la moquette.',
      items: [
        { t: 'Sur la fibre', x: 'Aspiration lente, puis insecticide professionnel avec régulateur de croissance sur toute la surface, y compris sous les meubles que l’on peut déplacer.' },
        { t: 'Dans le bois', x: 'Embout plat, application le long des lames et du bas de mur. Pas de vapeur sur le parquet : nous la gardons pour les tissus.' },
        { t: 'Sur le lisse', x: 'Nettoyage avant la visite, puis travail sur les contours, les barres de seuil, les pieds de meubles et l’arrière des appareils.' },
        { t: 'Dans le canapé et la literie', x: 'Vapeur sèche sur l’assise, les coussins, le matelas, et lavage à 60 °C de ce qui se déhousse. Un canapé en tissu est, pour une puce, un sol surélevé.' },
        { t: 'Au jardin et sur le balcon', x: 'Lumière, rangement et lavage des coussins d’abord. Un traitement extérieur ne se décide qu’après inspection des recoins ombragés où un animal dort.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Évry-Courcouronnes : six raisons de nous montrer votre sol',
      items: [
        { t: 'Une réponse sur photo', x: 'L’insecte, le revêtement, le panier : trois images et vous savez à quoi vous attendre, avant toute visite.' },
        { t: 'Un traitement qui épouse la pièce', x: 'Nous ne passons pas partout le même jet. La moquette, la rainure et le coussin ont chacun leur geste.' },
        { t: 'Des consignes par matière', x: 'Vous gardez des instructions simples : quoi aspirer, quoi laver, quoi laisser tranquille, et pendant combien de temps.' },
        { t: 'Un regard sur l’origine', x: 'Animal, brocante, ancien locataire, rongeurs : si ces derniers sont en cause, nous pouvons aussi les traiter ([dératisation à Évry-Courcouronnes](/deratisation/evry-courcouronnes)).' },
        { t: 'Des professionnels certifiés', x: 'Le Certibiocide encadre l’emploi de nos produits. Le technicien vous indique les précautions pour les enfants, les chats et les aquariums.' },
        { t: 'Des papiers en ordre', x: 'Garantie d’un an et attestation, utiles pour un état des lieux, un organisme bailleur ou une assemblée de copropriétaires.' },
      ],
    },
    attente: {
      titre: 'Préparer ses sols à Évry-Courcouronnes avant le traitement des puces',
      faire: [
        '**Libérer les surfaces** : jouets, chaussures, cartons, paniers à linge.',
        '**Aspirer tout le logement**, y compris l’escalier, le dessous des lits et l’envers des petits tapis.',
        '**Jeter le sac dehors**, dans un sachet noué.',
        '**Laver à 60 °C** le couchage de l’animal, les plaids et les descentes de lit qui le supportent.',
        '**Noter les matières fragiles** pour les montrer au technicien dès son arrivée.',
      ],
      eviter: [
        '**Shampouiner la moquette** la veille : elle serait encore humide pour l’application.',
        '**Empiler les tapis** dans une chambre épargnée.',
        '**Allumer un fumigène** : l’université du Kentucky ne le recommande pas contre les puces.',
        '**Saupoudrer** une poudre du commerce dans les rainures.',
        '**Démonter les plinthes** : le technicien vous dira si c’est utile.',
      ],
      note: 'Prévoyez aussi l’animal : un rendez-vous chez le vétérinaire à une date proche, et un endroit où patienter pendant que les sols sèchent. Si rien ne prouve qu’il est à l’origine des puces, dites-le-nous : nous chercherons aussi ailleurs.',
    },
    tarifsIntro: 'À Évry-Courcouronnes, deux appartements de même taille n’ont pas toujours le même devis : la surface de moquette, les tapis, le canapé et l’accès aux plinthes font varier le temps passé. Le premier prix est de 120 € TTC pour un appartement ; maisons, bureaux et hôtels sont chiffrés gratuitement d’après vos photos.',
    garantie: {
      titre: 'Encore une puce sur le tapis ? Ce que couvre la garantie à Évry-Courcouronnes',
      paras: [
        'Tenez un petit relevé : la date, la pièce, le sol. Quelques puces la première semaine, une ou deux la suivante, puis plus rien : la courbe descend, tout va bien. Les adultes sortis de vieux cocons marchent sur un sol traité, et l’aspirateur emporte les retardataires.',
        'Si la courbe remonte ou se prolonge au-delà d’un mois, un point a échappé au traitement : un tapis rangé, un animal non soigné, une pièce déclarée « sans problème ». La **garantie d’un an** prévoit que nous revenions si besoin. Votre relevé nous conduit directement au bon endroit.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels et bailleurs d’Évry-Courcouronnes : gérer des puces sur de grandes surfaces de sol',
      intro: 'Préfecture de l’Essonne, la commune réunit administrations, établissements d’enseignement supérieur et **4 hôtels** totalisant **489 chambres** (Insee). Sur plusieurs centaines de mètres carrés, la première économie consiste à délimiter la zone au lieu de tout traiter à l’aveugle.',
      items: [
        { t: 'Bureaux moquettés', x: 'Faites un plan des postes piqués et transmettez-le-nous. Nous vérifions les dalles, les passages de câbles et les fauteuils, puis traitons la zone utile en horaires calmes.' },
        { t: 'Hôtels', x: 'Signalement, chambre isolée, inspection de la moquette et des rideaux, traitement sur devis. Regardez aussi la chambre voisine si une porte communicante existe.' },
        { t: 'Bailleurs et gardiens', x: 'Entre deux locataires, un passage dans un logement dont l’ancien occupant avait un animal évite un conflit dès la remise des clés.' },
        { t: 'Foyers et résidences', x: 'Quand les meubles tournent d’une chambre à l’autre, étiquetez les matelas et les fauteuils : on sait alors d’où ils viennent, et où regarder.' },
      ],
    },
    prevention: {
      titre: 'Des sols peu accueillants pour les puces : cinq habitudes à prendre à Évry-Courcouronnes',
      items: [
        { t: 'Choisir la place du panier', x: 'Sur une surface lisse, loin d’une moquette, avec une housse lavable. On voit ce qui tombe, on nettoie en deux minutes.' },
        { t: 'Aspirer les bords', x: 'Une fois par semaine, l’embout plat le long des plinthes de la pièce où vit l’animal. Le milieu du salon est rarement l’endroit intéressant.' },
        { t: 'Mettre les tapis en quarantaine', x: 'Un tapis de brocante se déplie dans une pièce facile à nettoyer, s’aspire sur ses deux faces et s’observe quelques jours avant de rejoindre le salon.' },
        { t: 'Réparer les joints', x: 'Lé recollé, barre de seuil revissée, rainure comblée : chaque fente fermée est un abri de moins et un nettoyage plus simple.' },
        { t: 'Protéger l’animal toute l’année', x: 'Le vétérinaire fixe le produit et le rythme. Un sol entretenu ne remplace pas ce suivi, et l’inverse est vrai aussi.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Évry-Courcouronnes (91000) : quand on ne peut plus poser le pied par terre',
      paras: [
        'Un bébé qui rampe sur une moquette infestée, un logement à rendre à la fin de la semaine, une équipe qui refuse son poste : ces situations méritent un appel plutôt qu’un formulaire. Décrivez l’**urgence** au **07 68 07 72 19**, envoyez la photo du sol, et nous cherchons avec vous un créneau, soirs et week-ends compris.',
        'En attendant l’**exterminateur**, installez les plus petits sur un lit ou un tapis d’éveil fraîchement lavé, dans la pièce la moins touchée, et gardez l’animal hors de cette pièce. Aspirez une première fois, sortez le sac. Vous aurez déjà retiré des œufs, et le traitement en sera facilité.',
      ],
    },
    mairieNote: 'Le sol d’un logement ne relève pas de la mairie d’Évry-Courcouronnes, mais du propriétaire, du bailleur ou de l’occupant. Les services municipaux peuvent en revanche être sollicités si un locataire vit dans un logement dégradé et n’obtient aucune réponse écrite de son bailleur.',
  },
}

export default fiche
