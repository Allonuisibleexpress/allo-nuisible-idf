// Puces à Champs-sur-Marne (77420), refonte du 24/12/2026. Fil de la page : travaux et rénovation, avant ou après le traitement.
// Faits : geo.api (77083), Insee RP 2023 (5 774 résidences principales achevées de 1971 à 1990, 8 560 appartements, 1 877 logements d’une pièce,
// 4 518 ménages installés depuis moins de cinq ans, 41,7 % de propriétaires, un hôtel), Wikipédia (quartiers, pavillons des Bords de Marne, limites).
// Limitrophe avec page puces : Chelles. Écartés : part d’appartements 2016 (remplacée par 2023), établissements et enseignes nommés,
// noms des promoteurs et architectes, crues.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77083', 'Champs-sur-Marne')
const WIKI_VILLE = wiki('Champs-sur-Marne', 'quartiers, période de construction, communes limitrophes')
const INSEE_CHAMPS = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'La moquette part samedi, le peintre arrive lundi, et le chat vient de semer des puces dans tout le séjour. Faut-il traiter d’abord, arracher d’abord, ou tout repousser ? À Champs-sur-Marne, où une bonne part des logements approche de l’âge de la rénovation, voici comment accorder les travaux et la désinsectisation sans payer deux fois le même effort.',
  societe: {
    titre: 'Société de désinsectisation à Champs-sur-Marne (77420) : traiter les puces quand on fait des travaux',
    paras: [
      'La ville a grandi d’un coup. Plus d’une résidence principale sur deux (**52,4 %**) a été achevée entre 1971 et 1990, quand Marne-la-Vallée sortait de terre. Trente-cinq à cinquante-cinq ans plus tard, on remplace une moquette fatiguée, on refait une chambre, on isole. Un chantier bouge tout ce que les puces aiment : bords de sol, dessous de meubles, tissus oubliés. Il peut aider à s’en débarrasser, ou les répandre dans la pièce voisine.',
      'La bonne question n’est pas « travaux ou traitement ? », mais **dans quel ordre**. Un produit posé sur un revêtement que l’on jette le lendemain ne protège plus rien. À l’inverse, un parquet flottant neuf installé sur une infestation en cours enferme le problème sous les plinthes. Parlez-nous du chantier dès la première prise de contact, même s’il n’est qu’à l’état de projet.',
      'Notre **société de désinsectisation** se déplace depuis Saint-Maurice, en semaine comme le week-end, et aussi le soir. Le technicien est titulaire du **Certibiocide**, le devis est gratuit. Nous ne posons pas de sol et ne peignons pas : nous indiquons ce qu’il faut laisser accessible, et quand rendre la place aux artisans. Si les traces découvertes sous un sommier vous intriguent, consultez aussi [punaises de lit à Champs-sur-Marne](/punaises-de-lit/champs-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '5 774', texte: 'résidences principales de Champs ont été achevées de 1971 à 1990. L’Insee indique leur âge ; il ne dit pas lesquelles sont en travaux, encore moins lesquelles ont des puces.', source: INSEE_CHAMPS },
    { valeur: '4 518', texte: 'ménages campésiens occupent leur logement depuis moins de cinq ans, soit 39,0 % du total. On repeint et l’on change un sol plus aisément quand on vient d’arriver.', source: INSEE_CHAMPS },
    { valeur: '90 % / 15 à 27 %', texte: 'ce que l’aspirateur retire dans une moquette : presque tous les œufs, mais une petite part des larves. L’arracher sans précaution fait donc voyager celles qui restent.', source: WIKI_FELIS },
    { valeur: '2 semaines', texte: 'environ : la période pendant laquelle des puces peuvent encore sortir après un traitement avec régulateur de croissance. Elle doit figurer dans le planning du chantier.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Champs-sur-Marne (77420) : cinq types de chantiers, des Bords de Marne à la Cité Descartes',
    intro: 'Un pavillon des années trente ne se rénove pas comme un studio du campus. Pour chaque secteur, un chantier plausible et la précaution qui l’accompagne. Il s’agit d’exemples : nous ne disons pas que ces adresses ont des puces.',
    zones: [
      {
        nom: 'Les Bords de Marne : rouvrir un vieux plancher',
        texte: 'Cette vaste zone de pavillons date surtout de l’entre-deux-guerres. On y achète une maison à rafraîchir, on tire un linoléum et l’on découvre un plancher oublié. Avant de le poncer, regardez les fentes : poussière, poils et œufs y descendent depuis des années. **Aspirez lame par lame**, jetez le sac dehors et montrez-nous l’état du bois. La ponceuse vient après, avec l’accord du technicien, car elle enlèverait un produit fraîchement déposé. Un ancien propriétaire avait un chien ? Notez-le, l’information vaut un outil.',
        photo: photoVille('champs-sur-marne', 'promenade-platanes.jpg', 'Route étroite bordée de hauts platanes sans feuilles, berge boisée à gauche, clôtures de pavillons à droite', 'La **promenade du Pâtis**, près de la Marne : dans une maison à rénover, le plancher se dépoussière avant de se poncer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_P%C3%A2tis_-_Champs-sur-Marne_(FR77)_-_2023-03-30_-_1.jpg'),
      },
      {
        nom: 'Bois de Grâce, Luzard, Pablo-Picasso : vivre pendant les travaux de l’immeuble',
        texte: 'Ces quartiers nés avec la ville nouvelle entrent dans l’âge des ravalements et des remplacements de fenêtres. L’échafaudage n’apporte pas de puces en lui-même. En revanche, on pousse le canapé contre la chambre, on entasse les tapis, on laisse la porte ouverte aux ouvriers. Gardez **l’accès aux plinthes** du côté où dort l’animal et ne stockez pas les coussins sur le balcon pour des semaines. Si des rongeurs profitent des caves ouvertes, prévenez le gestionnaire et lisez [dératisation à Champs-sur-Marne](/deratisation/champs-sur-marne).',
        photo: photoVille('champs-sur-marne', 'residence-sentier.jpg', 'Immeubles blancs couverts d’échafaudages derrière une haie d’arbustes, allée goudronnée en courbe', 'Une **résidence sous échafaudages**, allée du Taillis : pendant un ravalement, évitez d’empiler les textiles du salon dans une seule pièce.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Taillis_-_Champs-sur-Marne_(FR77)_-_2023-09-18_-_1.jpg'),
      },
      {
        nom: 'Le Nesles et les Pyramides : la moquette des années soixante-dix',
        texte: 'Les résidences du quartier ont pour une bonne part été construites entre 1970 et 1985. Moquette d’origine, dalles recouvertes, colle ancienne : on ne sait pas toujours ce que l’on va trouver. Avant de décoller ou de casser de vieilles dalles, **demandez le diagnostic amiante** à votre syndic, à votre bailleur ou au vendeur. Côté puces, humidifiez à peine et roulez la moquette sur elle-même, face velours à l’intérieur, par bandes courtes. Un rouleau de quatre mètres traîné dans le couloir perd ses occupants en route.',
        photo: photoVille('champs-sur-marne', 'pyramides.jpg', 'Trois petites pyramides ocre au centre d’un rond-point, immeubles et parking en arrière-plan sous un ciel bleu', 'Le **rond-point des Pyramides** : dans les résidences voisines, une moquette se retire en petits rouleaux fermés, pas d’un seul bloc.', 'Thibault.taillandier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_des_Pyramides,_Champs-sur-Marne,_France.jpg'),
      },
      {
        nom: 'Autour de la Cité Descartes : remettre un studio en état',
        texte: 'La ville compte 1 877 résidences principales d’une seule pièce. Entre deux occupants, le propriétaire a quelques jours pour repeindre et changer un sol stratifié. C’est court, mais c’est aussi le seul moment où **la pièce est vide**. Regardez sous la kitchenette, derrière le radiateur, dans le canapé-lit laissé sur place. Un logement resté fermé peut retenir des puces jusqu’à l’arrivée du suivant : mieux vaut les découvrir avec un rouleau de peinture en main qu’avec un nouveau locataire dans les murs.',
        photo: photoVille('champs-sur-marne', 'cite-descartes.jpg', 'Longs bâtiments universitaires blancs, pelouses et arbres nus sous un ciel gris', 'La **Cité Descartes** en hiver : entre deux locations, un studio vide se vérifie avant d’être repeint.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Descartes_-_Champs-sur-Marne_(FR77)_-_2025-01-15_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Champs : combles, caves et artisans',
        texte: 'Autour de l’église et de la mairie, le bâti est plus ancien. On y aménage un grenier, on assainit une cave, on perce pour une gaine. Ces volumes ont parfois hébergé un chat, une fouine ou des souris, donc **leurs litières et leurs parasites**. N’évacuez pas une vieille laine isolante à travers la maison sans la mettre en sac sur place. Prévenez l’artisan qu’il doit protéger ses jambes. Et si des traces de rongeurs apparaissent, faites-les identifier avant de refermer la cloison.',
        photo: photoVille('champs-sur-marne', 'presbytere.jpg', 'Façade ocre à volets clairs, toit d’ardoise à deux lucarnes et soubassement de pierre', 'L’**ancien presbytère** : derrière ce type de lucarne, un grenier à aménager se vide en sacs fermés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_Presbyt%C3%A8re_-_Champs-sur-Marne_%28FR77%29_-_2023-03-30_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un chantier révèle les puces de Champs-sur-Marne : quatre découvertes sous un sol ou un meuble',
    intro: 'On déplace, on dévisse, on soulève, et l’on voit enfin ce que l’aspirateur contournait. Avant de tout balayer, prenez dix secondes pour photographier. Ces images nous disent plus qu’une longue explication.',
    items: [
      {
        nom: 'Un insecte bondit de la plinthe dévissée',
        texte: 'Petit, sombre, sans ailes, plus haut que large : vous avez réveillé une **puce adulte**. Le mouvement et les vibrations d’un chantier la font sortir. Elle mesure de 1 à 3 mm et peut retomber à plus de trente centimètres. Le réflexe utile est de poser le tournevis et de noter la pièce. Un poisson d’argent, lui, glisse sans sauter ; une petite blatte court et porte des antennes bien visibles.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : un coup de perceuse peut la faire sortir plus sûrement qu’une journée de silence.' },
      },
      {
        nom: 'Des vermicelles clairs au dos de la moquette',
        texte: 'Au revers d’un tapis, dans la poussière du mastic ou le long d’une barre de seuil, un minuscule ver pâle se recroqueville. La **larve** n’a pas de pattes et cherche l’obscurité. Ne secouez pas le revêtement par la fenêtre. Repliez-le sur la zone suspecte, filmez en gros plan, puis passez l’aspirateur sur la bande de sol mise à nu.',
        photo: { ...PH_LARVE, legende: 'Une **larve** très grossie : le revers d’une moquette et les barres de seuil sont ses cachettes classiques.' },
      },
      {
        nom: 'Un liseré de grains collés au mur',
        texte: 'On croit voir du plâtre ou de la sciure. Grattez avec l’ongle : le grain résiste, puis s’ouvre comme un petit sac de soie. Les **cocons** se logent dans les angles que l’on nettoie peu, dont l’arrière des plinthes. Repeindre par-dessus ne les neutralise pas. Il faut les aspirer, traiter, puis finir la peinture.',
        photo: { ...PH_COCONS, legende: 'Des **cocons au pied du mur** : une couche de peinture les cache, elle ne les supprime pas.' },
      },
      {
        nom: 'Le carreleur se gratte les chevilles',
        texte: 'Un artisan travaille à genoux, tout près du sol : il peut être piqué avant vous. Des boutons rouges **serrés sous l’ourlet du pantalon** ou au-dessus de la chaussette sont un indice. La laine minérale, une colle ou un solvant irritent aussi la peau ; seul un insecte capturé tranche. Jouez franc jeu avec l’entreprise, et orientez vers un médecin toute personne qui réagit fortement.',
        photo: { ...PH_PIQURES, legende: 'Des **marques groupées au bas des jambes** : sur un chantier, interrogez aussi ceux qui travaillent à genoux.' },
      },
    ],
  },
  local: {
    titre: 'Sol, peinture, meubles : dans quel ordre traiter les puces et rénover à Champs-sur-Marne',
    paras: [
      '**Vous changez le sol.** Si la moquette part de toute façon, inutile de compter sur un produit déposé dessus. Faites constater l’infestation, évacuez l’ancien revêtement en rouleaux courts et emballés, aspirez la dalle, les angles et les seuils. Le traitement porte alors sur **le support et les bords mis à nu**, ainsi que sur les textiles conservés. Le nouveau sol se pose plus tard, quand le technicien l’a jugé possible et que l’activité est retombée. Un artisan pressé peut perdre une semaine ; un parquet à redémonter coûte bien davantage.',
      '**Vous repeignez.** Lessiver les murs, poncer, dépoussiérer : ces opérations finissent toujours au sol, là où le traitement agit. Si rien n’urge, la solution confortable consiste à faire le gros œuvre salissant d’abord, à **aspirer soigneusement**, puis à nous laisser traiter une pièce propre et presque vide. Les plinthes neuves et la dernière couche viennent ensuite. Si l’infestation est vive, on inverse : personne ne devrait peindre pendant trois jours au milieu des piqûres. Dans les deux cas, on ne lave pas à l’eau les zones traitées avant le délai indiqué.',
      '**Vous déménagez des meubles, d’une pièce à l’autre ou vers un garde-meuble.** Ce qui touche le sol emporte ce qui s’y trouve. Aspirez dessous, derrière et sur les pieds avant de porter ; housses et plaids en sac, direction 60 °C. Résistez à l’idée de tout regrouper dans la chambre d’enfant « le temps des travaux ». Un canapé où dort le chien reste à portée du traitement, dans la pièce concernée, jusqu’à notre passage. Prévenez les bras amicaux qui viennent aider, ou offrez-leur des chaussettes blanches.',
      '**Un calendrier type, à adapter.** Jour 1 : photos, appel, rendez-vous chez le vétérinaire. Jours suivants : dépose du sol abîmé, sacs fermés, aspiration du support. Puis notre intervention, avec un logement libre de ses occupants et de ses artisans. Ensuite, **deux semaines environ de patience active** : on aspire tous les jours ou un jour sur deux, on compte les insectes, on peint éventuellement les murs hauts sans détremper le bas. La pose du sol définitif se décide avec le technicien, au vu de ce qui reste.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Champs-sur-Marne (77420) : quatre rendez-vous avec votre chantier',
    etapes: [
      { t: 'Le devis, plan des travaux en main', x: 'Appelez ou écrivez sur WhatsApp au **07 68 07 72 19**. Dites quel sol part, quel sol reste, qui travaille sur place et à quelles dates. En appartement, le traitement débute **dès 120 € TTC** ; une maison, un hôtel ou un local font l’objet d’un devis gratuit. Les repères figurent sur [notre page de tarifs puces](/tarifs/puces).' },
      { t: 'L’inspection d’un logement en mouvement', x: 'Le technicien vérifie les pièces ouvertes, mais aussi l’endroit où l’on a stocké tapis, matelas et cartons. Il regarde les plinthes déposées, les fentes, les gaines et les combles si l’on y intervient. Montrez-lui également les gravats textiles que vous n’avez pas encore jetés.' },
      { t: 'L’application, sans autre corps de métier', x: 'Un **insecticide professionnel avec régulateur de croissance** est déposé sur les surfaces conservées ou remises à nu, une **vapeur sèche** traite les textiles que vous gardez. Aucun artisan ne travaille dans la zone pendant ce temps. Outils, seaux et bâches sont retirés avant.' },
      { t: 'Le feu vert pour la suite', x: 'Vous repartez avec des consignes précises : retour dans les pièces, premier lavage, reprise du chantier. Transmettez-les au peintre ou au poseur. Si des puces continuent d’apparaître de façon anormale, un nouveau passage est programmé si besoin, avant de refermer un plancher ou une cloison.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Champs-sur-Marne (77420) : cinq chantiers types et leur ordre logique',
    cas: [
      { t: 'Chantier type 1 : le stratifié posé trop vite', x: 'Un couple recouvre une moquette infestée d’un sol flottant, en pensant étouffer les puces. Deux semaines plus tard, elles sortent par le jeu laissé sous les plinthes. Il faut parfois déposer les bords, traiter l’accès, attendre. Une photo envoyée avant la pose aurait suffi à éviter la double peine.' },
      { t: 'Chantier type 2 : la chambre du bébé', x: 'La naissance approche, on repeint, on installe un tapis tout doux. Le chat, délogé, dort sur la pile de linge. L’ordre change : vétérinaire pour l’animal, traitement de l’ancienne pièce de repos, puis aménagement de la chambre une fois les consignes de séchage respectées. Le tapis neuf reste dans son emballage jusque-là.' },
      { t: 'Chantier type 3 : l’achat d’un pavillon vide', x: 'Le compromis est signé, la maison est inoccupée depuis des mois. Les premiers coups de masse réveillent des adultes dans l’ancienne chambre du chien. C’est désagréable, et plutôt bien tombé : aucun meuble ne gêne. On stoppe, on photographie, on traite la maison nue, on reprend les travaux après.' },
      { t: 'Chantier type 4 : la fuite d’eau et le tapis mis à sécher', x: 'Un dégât des eaux oblige à décoller un revêtement au Luzard. Les tapis humides sont suspendus dans la salle de bains, le panier du chien aussi. Déclarez d’abord le sinistre, gardez les échantillons demandés par l’assureur, puis isolez les textiles suspects. L’humidité n’a pas tué les larves, elle a seulement compliqué l’inspection.' },
      { t: 'Chantier type 5 : la cuisine démontée', x: 'Derrière les meubles bas, on trouve des croquettes, des poils et de petites crottes noires. Elles peuvent signaler des souris, qui portent leurs propres puces. Ne remontez rien avant d’avoir fait identifier les traces ; la page [souris à Champs-sur-Marne](/souris/champs-sur-marne) vous y aide. Un passage de tuyau rebouché au bon moment règle une partie de l’histoire.' },
    ],
  },
  quiPaie: {
    titre: 'Travaux, bail et copropriété à Champs-sur-Marne : qui finance le traitement des puces ?',
    paras: [
      'Les propriétaires occupants, **41,7 %** des ménages campésiens, additionnent les deux dépenses. Un conseil de méthode : faites chiffrer la désinsectisation avant de signer avec le poseur de sol. Vous saurez ce que le chantier doit laisser accessible, et vous éviterez un avenant de dernière minute. Si vous venez d’acheter, relisez l’acte et parlez-en à votre notaire avant d’accuser le vendeur.',
      'Pour un locataire, une rénovation promise par le bailleur ne remplace pas un logement décent. La loi du 6 juillet 1989 exige la remise d’un bien exempt de toute infestation d’espèces nuisibles et parasites. Si des puces surgissent alors que les peintures sont encore fraîches, écrivez tout de suite, joignez des photos datées et l’état des lieux. Ne remplacez pas un sol à vos frais sans accord écrit. Quand les puces viennent de votre animal, le traitement peut vous incomber ; l’**ADIL** aide à distinguer les situations.',
      'Pendant des travaux d’immeuble, le syndic reste l’interlocuteur pour les caves, halls et gaines communes. Leur désinsectisation entre dans les charges récupérables auprès des locataires. Demandez qu’elle soit coordonnée avec le chantier : traiter un couloir le matin où l’on y coule une chape n’a aucun intérêt.',
    ],
  },
  faq: [
    { q: 'Faut-il traiter les puces avant ou après avoir retiré la moquette ?', a: 'Si l’infestation est forte, faites-nous intervenir ou au moins constater avant de l’arracher. Si la moquette est peu touchée, on peut la déposer avec soin puis traiter le support et les bords. Le devis tranche, d’après vos photos et la date prévue pour le nouveau sol.' },
    { q: 'Un sol neuf suffit-il à éliminer les puces ?', a: 'Non. Le revêtement ne représente qu’une partie de l’habitat de l’insecte. Il reste les plinthes, le canapé, le lit et l’animal. Un sol lisse rend l’aspiration bien plus efficace, ce qui est déjà une excellente nouvelle, mais il ne remplace pas un traitement.' },
    { q: 'Peut-on repeindre juste après votre intervention ?', a: 'Attendez l’accord du technicien. Une bâche traînée, un sol lessivé ou des éclaboussures essuyées à grande eau peuvent retirer le produit. Pour les murs hauts et le plafond, il est parfois possible de s’organiser plus tôt. Tout dépend des surfaces traitées.' },
    { q: 'Le parquet des Bords de Marne doit-il être poncé pour tuer les larves ?', a: 'Le ponçage n’est pas une méthode de désinsectisation. Il retire de la matière, soulève de la poussière et n’atteint pas le fond des joints. Aspirez d’abord les fentes, faites traiter, puis poncez quand on vous confirme que l’on peut intervenir sur le bois.' },
    { q: 'Que faire de l’ancienne moquette infestée ?', a: 'Coupez-la en bandes, roulez-la vers l’intérieur, fermez chaque rouleau dans un sac solide ou un film et sortez-la sans faire étape sur le palier. La déchèterie est la bonne destination ; renseignez-vous sur ses horaires et ses conditions. N’abandonnez rien au pied de l’immeuble.' },
    { q: 'Combien coûte le traitement d’une maison en rénovation près de la Marne ?', a: 'Le montant figure sur un devis gratuit, qui tient compte des pièces, des textiles et de ce qui sera remplacé. Un appartement commence à 120 € TTC. Envoyez un plan sommaire ou une vidéo : une pièce vide et une pièce meublée ne se traitent pas dans les mêmes conditions.' },
    { q: 'Dois-je prévenir mon artisan que j’ai des puces ?', a: 'Oui, avant sa venue. Il pourra décaler, protéger ses vêtements et éviter d’en rapporter chez lui ou chez un autre client. Une phrase simple suffit : des puces ont été vues, un traitement est prévu tel jour. Personne n’aime l’apprendre une fois à genoux.' },
    { q: 'Les ouvriers du ravalement peuvent-ils avoir apporté des puces ?', a: 'C’est très improbable comme première hypothèse. Les puces suivent d’abord les animaux. Des portes ouvertes, un chat errant qui se réfugie dans un hall ou des caves dérangées sont des pistes plus sérieuses. Signalez les faits au syndic sans désigner de coupable.' },
    { q: 'J’ai trouvé un nid abandonné dans un faux plafond du Vieux Champs, que risque-t-on ?', a: 'Un nid d’oiseau ou de rongeur peut héberger des parasites, dont des puces. Ne le retirez pas à main nue. Fermez l’accès, photographiez, notez s’il y a des piqûres dans la pièce au-dessous. Le technicien dira ce qui relève des puces et ce qui relève de l’animal.' },
    { q: 'Peut-on poser un tapis neuf dans un studio de la Cité Descartes après le traitement ?', a: 'Oui, mais laissez passer la période de surveillance. Un sol nu pendant deux ou trois semaines permet de repérer les dernières puces et d’aspirer correctement. Gardez le tapis roulé dans son plastique ; il vous remerciera d’avoir attendu.' },
    { q: 'Les travaux d’isolation chassent-ils les puces d’une cave ou d’un comble ?', a: 'Pas par eux-mêmes. En fermant un accès, ils peuvent toutefois écarter le chat ou le rongeur qui les apportait. Vérifiez qu’aucun animal n’est enfermé, retirez les vieux textiles et faites traiter si des insectes sont visibles avant de poser les panneaux.' },
    { q: 'L’aspirateur de chantier convient-il pour les puces ?', a: 'Il ramasse bien la poussière épaisse, à condition d’être vidé dehors immédiatement et nettoyé. Dans une pièce habitée, utilisez un appareil bien filtré avec un sac jetable. Ne rangez surtout pas dans la chambre un aspirateur rempli de poussière suspecte.' },
    { q: 'Mes meubles sont chez mes parents pendant les travaux : est-ce prudent ?', a: 'Seulement s’ils ont été aspirés et si leurs housses ont été lavées avant le transport. Un canapé où dort votre chien peut emporter œufs et cocons. En cas de puces déjà constatées, laissez-le sur place jusqu’au traitement et prévenez vos parents.' },
    { q: 'Un fumigène dans la pièce vide, avant de peindre, est-ce malin ?', a: 'Non. Même une pièce sans meubles garde des fentes et des plinthes où larves et cocons échappent au brouillard. L’université du Kentucky déconseille ces appareils contre les puces. Certains sont en outre inflammables : les mêler à des solvants de chantier serait dangereux.' },
    { q: 'Le chat doit-il rester pendant la rénovation ?', a: 'Offrez-lui une pièce calme, toujours la même, avec un couchage que vous lavez. Le bruit le pousserait sinon à se cacher partout. Le vétérinaire peut mettre à jour sa protection avant le début du chantier. Pendant notre traitement, il quitte les lieux concernés.' },
    { q: 'Combien de semaines prévoir avant la pose du sol définitif ?', a: 'Il n’existe pas de durée unique. Des adultes peuvent émerger pendant deux semaines environ et l’on peut encore en croiser quelques-uns ensuite. L’idéal est de poser quand l’activité s’est éteinte. À plus de quatre semaines avec des puces, rappelez-nous avant de recouvrir quoi que ce soit.' },
    { q: 'Traitez-vous un hôtel ou un commerce de Champs-sur-Marne en cours de rénovation ?', a: 'Oui, sur devis, par zones, en accord avec le responsable du chantier. Hôtels, boutiques, restaurants, bureaux et parties communes sont concernés. Un interlocuteur unique nous donne les clés, les dates et le nom des entreprises présentes.' },
    { q: 'Une puce avalée par notre chien pendant les travaux, est-ce inquiétant ?', a: 'Il faut surtout surveiller l’apparition de petits segments blancs dans ses selles : le ténia Dipylidium caninum se transmet par une puce infestée. Le vétérinaire donnera le bon conseil. C’est aussi une raison de ne pas laisser l’animal dormir sur les gravats textiles.' },
    { q: 'Peut-on intervenir en urgence si le poseur vient demain ?', a: 'Appelez, nous vous dirons franchement ce que notre planning permet. Si des puces sautent encore, reporter la pose reste plus sage que recouvrir un problème actif. Un décalage bien expliqué se négocie avec l’artisan.' },
    { q: 'Vous déplacez-vous aussi chez nos voisins de l’autre rive ?', a: 'Oui, notamment pour un [traitement anti-puces à Chelles](/puces/chelles), de l’autre côté de la Marne. Noisiel, Émerainville, Gournay-sur-Marne et Noisy-le-Grand touchent aussi Champs. Nos autres villes du département sont listées dans [puces en Seine-et-Marne](/puces/seine-et-marne).' },
  ],
  faqComplete: true,
  sources: [INSEE_CHAMPS, WIKI_VILLE, GEO, WIKI_FELIS, UC_IPM_PUCES, KENTUCKY_602, WIKI_FLEA, NPIC_PUCES, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Champs-sur-Marne (77420) : l’ordre des travaux en sept lignes',
      points: [
        '**Photographier** avant de balayer, arracher ou peindre.',
        '**Prévenir** les artisans, le bailleur ou le syndic.',
        '**Emballer** les revêtements et textiles qui partent, pièce par pièce.',
        '**Aspirer** le support mis à nu, puis libérer la zone.',
        '**Traiter** : dès 120 € TTC en appartement, devis gratuit pour le reste.',
        '**Attendre** la fin des éclosions avant la finition définitive.',
        '**Conserver** l’attestation avec les factures, la garantie est d’un an.',
      ],
    },
    barometre: 'L’âge des logements, leur taille et l’ancienneté des ménages sont des données de l’Insee pour 2023. Elles éclairent le contexte de rénovation, pas le nombre d’infestations. Les pourcentages d’aspiration et les durées d’éclosion viennent des sources scientifiques et encyclopédiques citées plus bas. L’ordre des travaux proposé est un conseil pratique, à valider pour chaque logement.',
    interventionNote: 'Une bestiole inconnue sous le lino ? Passez par [l’identification d’un nuisible](/identifier-nuisible) avant de commander quoi que ce soit. Vous pouvez aussi lire [comment vit une puce](/blog/cycle-de-vie-puce) ou découvrir [notre méthode contre les puces](/services/puces), valable hors chantier.',
    methodes: {
      titre: 'Élimination des puces à Champs-sur-Marne : cinq outils à placer dans un planning de rénovation',
      intro: 'Chacun a son moment. Le mauvais ordre ne rend pas ces moyens mauvais, il annule une partie de leur effet.',
      items: [
        { t: 'Avant tout : la visite chez le vétérinaire', x: 'L’animal doit être protégé pendant que son environnement change. Un chat stressé par le bruit se déplace davantage, donc sème davantage.' },
        { t: 'Pendant la dépose : l’aspirateur au plus près', x: 'Passez-le au fur et à mesure, bande par bande, sans attendre la fin de journée. Barres de seuil, angles et dessous de radiateur réclament l’embout fin.' },
        { t: 'Une fois la pièce propre : l’insecticide et le régulateur', x: 'Le technicien traite ce qui va rester. Sur un support couvert de gravats ou de poussière de plâtre, l’application serait médiocre, d’où l’intérêt du nettoyage préalable.' },
        { t: 'Sur le mobilier conservé : la vapeur sèche', x: 'Canapé, matelas, tête de lit garnie : elle s’applique avant que ces meubles ne rejoignent une pièce refaite. Laissez sécher, puis protégez du chantier.' },
        { t: 'En parallèle : la machine à 60 °C', x: 'Rideaux, housses et plaids profitent du remue-ménage pour être lavés. Rangez-les ensuite loin de la zone de travaux, dans des sacs propres et étiquetés.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui sait lire un planning de travaux à Champs-sur-Marne',
      items: [
        { t: 'Un avis avant la benne', x: 'Sur photo, nous vous disons ce qu’il vaut mieux garder en place jusqu’à la visite et ce que vous pouvez emballer.' },
        { t: 'Des horaires hors chantier', x: 'Soir, samedi ou dimanche : la désinsectisation peut se glisser quand les autres corps de métier sont absents.' },
        { t: 'Un traitement ciblé', x: 'Inutile de payer pour un sol qui part demain. L’inspection retient les surfaces qui comptent réellement.' },
        { t: 'Des professionnels Certibiocide', x: 'Ils connaissent les conditions d’emploi des produits, l’aération et le délai avant le retour des personnes.' },
        { t: 'Des consignes transmissibles', x: 'Ce que votre peintre ne doit pas lessiver, ce que votre poseur ne doit pas couvrir : notez-le avec nous et donnez-le-lui.' },
        { t: 'Une trace pour le dossier', x: 'L’attestation d’intervention rejoint les plans, les factures et l’état des lieux.' },
      ],
    },
    attente: {
      titre: 'Puces découvertes en plein chantier à Champs-sur-Marne : les dix premières décisions',
      faire: [
        '**Suspendre** la dépose dans la pièce concernée, le temps de prendre des photos.',
        '**Fermer la porte** et garder la même paire de chaussures pour y entrer.',
        '**Marquer** les sacs : « textile suspect », pièce, date.',
        '**Laisser** un mètre dégagé le long des murs.',
        '**Transmettre** au technicien la liste des produits déjà utilisés : colle, enduit, décapant, insecticide.',
      ],
      eviter: [
        '**Souffler la poussière** au compresseur ou au ventilateur.',
        '**Couler un ragréage** ou coller un sol sur une zone encore active.',
        '**Donner le vieux canapé** à un voisin sans lui dire la vérité.',
        '**Arroser la dalle** de javel et la laisser détrempée.',
        '**Faire dormir** l’animal sur les bâches de protection.',
      ],
      note: 'Pour notre passage, le sol doit être balayé ou aspiré, sec, et débarrassé des outils. Coupez les machines, regroupez les pots de peinture hors de la zone et signalez les fils à nu ou les trous dans le plancher. Le logement vide n’est pas obligatoire, un accès continu aux bords de chaque pièce est en revanche très utile.',
    },
    tarifsIntro: 'À Champs-sur-Marne, comptez à partir de 120 € TTC pour traiter un appartement contre les puces. Pour une maison en rénovation, un immeuble, un hôtel ou un commerce, le devis est gratuit et tient compte des surfaces conservées après les travaux.',
    garantie: {
      titre: 'Garantie d’un an à Champs-sur-Marne : que se passe-t-il si vous changez le sol ensuite ?',
      paras: [
        'Notre traitement est garanti un an, avec un nouveau passage si besoin. Vous envisagez de remplacer un revêtement peu après notre venue ? Prévenez-nous **avant**, pas après. Retirer une surface traitée modifie la situation, et il est plus simple d’ajuster le planning que d’en discuter devant un sol déjà posé.',
        'Gardez une photo de la pièce le jour du traitement et une autre à la fin des travaux. Si des puces reviennent, nous comparerons : barre de seuil ajoutée, meuble récupéré, animal de retour, gaine ouverte. Un chantier laisse toujours des indices, à condition de les avoir photographiés.',
      ],
    },
    pros: {
      titre: 'Copropriétés, hôtel, bureaux et commerces de Champs-sur-Marne : profiter d’une rénovation pour traiter',
      intro: 'Un local vidé pour travaux est une occasion rare d’atteindre les bords, les dessous et les gaines. Prévoyez la désinsectisation dès le phasage, elle fait alors l’objet d’un devis clair.',
      items: [
        { t: 'Syndics et bailleurs', x: 'Lors d’un remplacement de sols dans les communs, faites inspecter les caves et les seuils avant la pose. Un affichage indique aux résidents la date, l’étage et la personne à prévenir.' },
        { t: 'Hôtels', x: 'Bloquez les chambres par groupe. Moquettes, têtes de lit et rideaux se contrôlent avant d’être évacués ou réinstallés, pour ne pas équiper une chambre neuve avec un textile infesté.' },
        { t: 'Bureaux autour du campus', x: 'Changer des dalles de moquette, déplacer des fauteuils d’accueil : prévenez-nous si des salariés ont été piqués ou si un animal vient au bureau.' },
        { t: 'Commerces et restaurants', x: 'Banquettes refaites, réserve réaménagée : l’intervention trouve sa place entre la dépose et l’ouverture. Les denrées et les emballages quittent la zone au préalable.' },
      ],
    },
    prevention: {
      titre: 'Rénover pour ne plus revoir de puces à Champs-sur-Marne : cinq choix malins',
      items: [
        { t: 'Des bords faciles à aspirer', x: 'Une plinthe bien jointe et un angle accessible valent mieux qu’un joli recoin où l’embout ne passe pas.' },
        { t: 'Des housses qui se retirent', x: 'Au moment de choisir un canapé, regardez la fermeture éclair avant la couleur. Un tissu lavable à 60 °C change la vie avec un chat.' },
        { t: 'Un coin animal prévu sur le plan', x: 'Sol lisse, lumière, prise d’aspirateur à côté. Si sa place est agréable, il cessera d’en inventer cinq autres.' },
        { t: 'Des passages fermés', x: 'Trappes, aérations et percements reçoivent une grille ou un rebouchage adaptés, sans supprimer la ventilation. Les rongeurs et les chats errants restent dehors.' },
        { t: 'Un rangement fermé pour les tissus', x: 'Un placard qui ferme bien évite les piles de couvertures sur une chaise ou au sol. Lavez-les avant de les ranger, et vérifiez ce que vous achetez d’occasion avant que cela n’entre dans la pièce toute neuve.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Champs-sur-Marne (77420) : un chantier arrêté, une famille au milieu',
      paras: [
        'Le sol est à moitié retiré, les cartons bouchent le couloir et tout le monde se fait piquer. Ne terminez pas la dépose dans la panique. Fermez la pièce, sortez les enfants et l’animal, gardez un seul passage dégagé, puis exposez-nous l’**urgence** au **07 68 07 72 19** avec une vidéo de trente secondes.',
        'Un **exterminateur** analysera ce qui peut être traité dans l’état et ce qui doit attendre. Nous cherchons le premier rendez-vous libre, y compris un soir ou un dimanche. Si quelqu’un fait une réaction importante aux piqûres, ou a respiré un produit de chantier ou un insecticide, contactez d’abord un médecin ou un centre antipoison.',
      ],
    },
    mairieNote: 'La mairie de Champs-sur-Marne peut répondre sur les autorisations de travaux et la gestion des déchets, mais elle ne traite pas les puces chez les particuliers. Dans votre logement, la demande part de vous, du bailleur ou du syndic.',
  },
}

export default fiche
