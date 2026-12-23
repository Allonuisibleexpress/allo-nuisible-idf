// Fourmis à Rueil-Malmaison (92500) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : dehors on laisse, dedans on traite ; où passe la limite dans une ville de lisières, de pentes et de grands logements.
// Faits sur la ville : geo.api.gouv.fr (92063) ; Insee RP 2023 ; Wikipédia via maquettes/outils/derat-blocs/dossiers/rueil-malmaison.txt.
// Photos différentes de la page chenilles de Rueil. Écartés par prudence : projets d’aménagement anciens, entreprises, personnes,
// températures absentes de l’extrait, emplacement exact des vignes photographiées.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92063', 'Rueil-Malmaison')
const INSEE = { label: 'Insee, dossier complet, Rueil-Malmaison (92063) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92063' }
const WIKI_RM = wiki('Rueil-Malmaison', 'commune la plus étendue des Hauts-de-Seine, forêt de Malmaison et bois de Saint-Cucufa, relief et géologie, douze villages, résidences et pavillons, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Entre la forêt de Malmaison et la Seine, Rueil laisse une belle place aux fourmis, et c’est tant mieux pour ses sols. Le problème commence quand la file franchit la baie vitrée, grimpe à l’évier ou sort d’une poutre. Nous traçons avec vous cette limite : dehors, on observe ; dedans, on identifie, on appâte et on vise la reine.',
  societe: {
    titre: 'Société de désinsectisation à Rueil-Malmaison (92500) : traiter la maison, laisser vivre le jardin',
    paras: [
      'Aucune commune des Hauts-de-Seine n’est plus étendue : Rueil-Malmaison couvre **14,53 km²** et compte **82 874 habitants** (geo.api.gouv.fr). Elle descend d’un plateau, au sud, vers les alluvions de la Seine, au nord-ouest, avec le mont Valérien pour point culminant. Entre les deux, une forêt, des étangs, des parcs, des pavillons et de grandes résidences. La fourmi y est chez elle à peu près partout, sauf dans votre garde-manger.',
      'Une bonne **société de désinsectisation** commence donc par dire quand elle est inutile. Une fourmilière au pied d’un arbre, un va-et-vient sur les pas japonais, un petit tas de terre entre deux dalles : nous vous conseillerons de les laisser. Une file qui entre par la véranda, de la sciure sous une fenêtre de toit ou des fourmis jaunes dans une salle de bains : là, nous prenons rendez-vous.',
      'Nos équipes rejoignent Rueil depuis **Saint-Maurice**, en semaine, le soir et le week-end. Elles sont titulaires du **Certibiocide**. Dans la même ville, nous traitons les [chenilles processionnaires](/chenilles-processionnaires/rueil-malmaison), les [guêpes](/destruction-nid-guepes/rueil-malmaison), les [puces](/puces/rueil-malmaison) et les [punaises de lit](/punaises-de-lit/rueil-malmaison), et nous assurons la [dératisation à Rueil-Malmaison](/deratisation/rueil-malmaison).',
    ],
  },
  chiffres: [
    { valeur: '22,4 %', texte: 'des résidences principales rueilloises ont cinq pièces ou plus, soit 8 242 logements (Insee, 2023). Plus le logement est grand, plus il faut de méthode pour trouver la pièce par laquelle les fourmis entrent.', source: INSEE },
    { valeur: '31 644', texte: 'appartements à Rueil, soit 78,2 % des logements selon l’Insee. Derrière l’image de la ville verte, il y a donc aussi des paliers, des gaines, et un syndic ou un bailleur à prévenir.', source: INSEE },
    { valeur: '7 mm', texte: 'c’est la taille minimale d’une ouvrière charpentière, qui peut atteindre 15 mm. En dessous de 5 mm, une fourmi noire du jardin est l’hypothèse la plus simple.', source: WIKI_CAMPONOTUS },
    { valeur: 'Plusieurs semaines', texte: 'peuvent être nécessaires pour éteindre toute une colonie avec un appât, même si la baisse se voit dès 5 à 10 jours. L’université de Californie invite à la patience.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Rueil-Malmaison : cinq lieux pour comprendre quand traiter et quand s’abstenir',
    intro: 'La mairie découpe la ville en douze villages, de Rueil-sur-Seine à la Jonchère en passant par les Coteaux et les Mazurières. Plutôt que de les énumérer, nous avons choisi cinq endroits et, pour chacun, notre avis : intervenir ou laisser faire.',
    zones: [
      {
        nom: 'Boulevard Léon-Louesse : l’annexe de bois au bord de la rue',
        texte: '**Notre avis : contrôler le bas des bardages.** Des arbres taillés, des clôtures blanches, des maisons en retrait et, sur la droite, une annexe habillée de bois au toit de tuiles. Ce type de garage reçoit les éclaboussures du trottoir et l’eau du toit. À la base des planches, la peinture tient moins longtemps. Appuyez avec le pouce : si le bois cède, faites-le examiner avant l’été. S’il est ferme et sec, la charpentière n’a guère de raison de s’y installer.',
        photo: photoVille('rueil-malmaison', 'boulevard-leon-louesse.jpg', 'Le boulevard Léon-Louesse au crépuscule, bordé de clôtures, d’arbres taillés et de maisons, à Rueil-Malmaison', 'Le **boulevard Léon-Louesse** : sur une annexe en bois, c’est le bas des planches, au ras du sol, qu’il faut tâter.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:L%C3%A9on_Louesse_Boulevard_in_Rueil-Malmaison_-_2025-12-31.jpg'),
      },
      {
        nom: 'Rue Paul-Olivier : les jardins partagés et leurs cabanes',
        texte: '**Notre avis : ne rien traiter au potager.** Une allée de gravillons mène à des parcelles fleuries, à de petites cabanes et à un panneau de bois, avec des immeubles clairs en toile de fond. Dans un potager, les fourmis retournent la terre et font disparaître des débris. Répandre un insecticide près des légumes serait une mauvaise réponse à une fausse question. Vérifiez seulement ce que vous rapportez à la maison : un cageot, une paire de bottes, un pot de semis posé toute la semaine sur le sol.',
        photo: photoVille('rueil-malmaison', 'jardins-partages-paul-olivier.jpg', 'Allée gravillonnée des jardins partagés de la rue Paul-Olivier à Rueil-Malmaison, avec cabanes de jardin, fleurs, bacs de tri et panneau d’affichage', 'Les **jardins partagés de la rue Paul-Olivier** : ici, la fourmi est une voisine utile, pas une cible.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardins_Partag%C3%A9s_31_Rue_Paul_Olivier_-_Rueil-Malmaison_(FR92)_-_2023-09-09_-_1.jpg'),
      },
      {
        nom: 'Les vignes au pied du coteau boisé',
        texte: '**Notre avis : regarder les clôtures, pas les ceps.** Une barrière de bois, des rangs de vigne, puis des maisons à toits rouges adossées aux arbres : tout Rueil tient dans cette image. Pour les habitations proches d’une pente boisée, l’ombre et les feuilles mortes gardent les pieds de clôture humides. Le poteau planté en pleine terre est le point faible. Un espace vert voisin n’explique pas, à lui seul, une file dans la cuisine ; le chemin entre la terrasse et la baie, si.',
        photo: photoVille('rueil-malmaison', 'vignoble-buzenval.jpg', 'Rangs de vigne derrière une barrière de bois, pavillons à toits de tuiles rouges et coteau boisé à Rueil-Malmaison', 'Des **vignes rueilloises** sous le coteau : chez vous, la base des poteaux de clôture se contrôle avant la façade.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_Vignoble_001.JPG'),
      },
      {
        nom: 'Le parc de l’Amitié : des dalles posées dans l’herbe',
        texte: '**Notre avis : tolérer la petite brune.** De grandes pierres plates conduisent à un portique rouge, entre des troncs nus et une pelouse rase. Dans un jardin privé, ce chemin de dalles est un classique, et la fourmi des gazons peut très bien se loger dessous. Soulever chaque pierre pour la déloger abîme l’allée sans rien régler. Déplacez plutôt la table du goûter de deux mètres. Si la dernière dalle touche la maison, le joint de la porte est, lui, à surveiller.',
        photo: photoVille('rueil-malmaison', 'parc-de-l-amitie.jpg', 'Pas japonais en dalles, portique rouge et arbres dénudés au parc de l’Amitié à Rueil-Malmaison', 'Le **parc de l’Amitié** : sous des pas japonais, une fourmilière ne justifie un traitement que si la file rejoint la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Amiti%C3%A9_-_Rueil-Malmaison_(FR92)_-_2023-02-19_-_3.jpg'),
      },
      {
        nom: 'Le quai Adolphe-Giquel : murs clos et saules au bord de l’eau',
        texte: '**Notre avis : inspecter après chaque épisode humide.** Une façade fermée, un long mur, des saules et une promenade composent ce morceau de quai. Le quart nord-ouest de la commune repose sur des alluvions, épaisses de plus de dix mètres d’après Wikipédia. Dans un logement proche du fleuve, ce sont les menuiseries basses qui comptent : porte de cave, soupirail, volet qui ne ferme plus. Une maison restée close longtemps mérite un tour complet avant le retour des occupants.',
        photo: photoVille('rueil-malmaison', 'maison-giquel.jpg', 'La maison Giquel et l’allée arborée du quai Adolphe-Giquel à Rueil-Malmaison', 'Le **quai Adolphe-Giquel** : près de la Seine, les menuiseries basses sont à examiner d’abord quand on cherche des fourmis.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rueil-Malmaison_La_Maison_Giquel_au_49_quai_Adolphe_Giquel_001.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Rueil-Malmaison : laquelle laisser dehors, laquelle traiter vite ?',
    intro: 'Toutes ne méritent pas la même réaction. Pour chacune, voici ce qu’elle demande, patience, vigilance ou rendez-vous, et le signe qui doit vous faire décrocher le téléphone.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Dehors, laissez-la. Dedans, suivez-la.** Longue de **3 à 5 mm**, elle vit dans la terre des jardins, en colonies de **5 000 à 15 000** individus selon la saison. Sa reine peut vivre une vingtaine d’années ; le record en laboratoire dépasse même 28 ans. Une file au ras de la baie coulissante, qui se reforme dès que vous l’effacez, signifie que la cuisine est devenue une adresse connue. C’est le moment d’appâter.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : sur une pelouse rueilloise, elle travaille ; dans la cuisine, elle se traite.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Dedans, réagissez tôt.** Elle n’a que faire de la forêt. Jaune pâle, **1,5 à 2,5 mm**, elle passe toute l’année au chaud dans les bâtiments collectifs : immeubles, hôpitaux, résidences. On la prend pour une miette, puis la miette se déplace. Notez l’étage et l’heure, prévenez le syndic ou le bailleur, et rangez les aérosols. Un appât accepté par les ouvrières, posé dans tous les logements concernés, est la bonne voie.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : une affaire de résidence chauffée, sans aucun lien avec les bois de Rueil.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Dans un arbre, passez votre chemin. Dans la maison, faites vérifier.** Impossible de la confondre par la taille : **7 à 15 mm** pour l’ouvrière, **19 mm** environ pour la reine. Elle creuse le bois **humide ou abîmé** et laisse tomber de la sciure. Charpente, terrasse en lames, volets peints : cherchez l’endroit où l’eau stagne. La réparation fait partie du remède autant que le produit.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : une terrasse en bois qui sèche mal, au nord de la maison, est à regarder de près.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Dehors, oubliez-la.** Petite, brun foncé, elle habite les pelouses, les pavés et les dalles. Au pique-nique, elle s’intéresse aux miettes ; le lendemain, chacun reprend sa vie. Nous ne la traitons que dans un cas : si elle entre par un seuil et circule dans une pièce. L’appât se pose alors côté intérieur, et le jardin reste intact.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : entre deux dalles de jardin, elle peut rester où elle est.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Rueil-Malmaison : forêt, pentes et grandes pièces, ce qui compte vraiment',
    paras: [
      'Commençons par rassurer les riverains de la **forêt de Malmaison** et du **bois de Saint-Cucufa**, dont 197 hectares se trouvent sur la commune. Habiter près des arbres ne condamne pas une cuisine aux fourmis. Regardez plutôt ce qui touche vos murs : un lierre, une haie, une couche de feuilles, un tas de bûches contre le garage. L’université de Californie conseille d’écarter la végétation et le paillage des façades. Le premier mètre autour des murs compte davantage que les hectares.',
      'Vient ensuite la **pente**. Un terrain incliné se rattrape par des murets, des marches et des terrasses soutenues. Derrière ces ouvrages, la terre arrive parfois à la hauteur du plancher. Une file peut alors apparaître au pied d’un mur que l’on croyait loin du jardin, dans une buanderie ou une chambre basse. Quand vous nous décrivez la pièce, précisez toujours ce qu’il y a derrière la cloison : de l’air, un garage ou de la terre.',
      'Puis la **période de construction**. Selon l’Insee, 21 989 résidences principales de Rueil ont été achevées entre 1946 et 1990, soit 63 % de celles bâties avant 2021. À cet âge, un logement a pu connaître une cuisine refaite, des fenêtres changées, un tuyau déplacé. Chaque intervention a pu laisser un trou derrière un meuble. L’université du Kentucky recommande de remonter la piste jusqu’à ce trou, puis de fermer seuils, fenêtres et passages de réseaux.',
      'Enfin, le **bois rapporté** : bûches, piquets, vieux salon de jardin, souche décorative. Nous conseillons de le stocker sur des cales, à distance de la maison, et de le brosser avant de le rentrer près de la cheminée. Une grande fourmi vue près du foyer en janvier vient peut-être simplement du panier. Attendez de voir s’il y en a d’autres. Si elles ont des ailes, l’article [fourmis volantes : que faire ?](/blog/fourmis-volantes-maison) vous aidera à trancher.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Rueil-Malmaison (92500) : décider, chercher, appâter, refermer',
    etapes: [
      { t: 'Décider ensemble', x: 'Vous nous envoyez une photo et une phrase : où, depuis quand, combien. Si la file reste au jardin, nous vous le disons et l’échange s’arrête là. Sinon, le traitement d’un appartement est proposé **dès 120 € TTC**, et une maison, une terrasse ou un local font l’objet d’un devis gratuit ([repères de tarifs](/tarifs/fourmis)).' },
      { t: 'Chercher la porte d’entrée', x: 'Le technicien part de la pièce touchée et élargit : baie, terrasse, muret, garage, combles. Il pose la main sur les bois, regarde sous les lames et derrière la litière du chat. L’objectif est un point précis, pas une impression.' },
      { t: 'Appâter la colonie', x: 'Un **gel appât professionnel**, retenu selon l’espèce, est placé sur la piste. Les ouvrières le transmettent dans le nid et la reine finit par en recevoir. Quand le nid est à portée, dans une poutre, sous une marche ou dans un bac, un traitement ciblé s’ajoute au gel.' },
      { t: 'Refermer la maison', x: 'En général, l’effet est visible sous **48 h**. Vient alors le colmatage des entrées, puis un contrôle, avec un second passage si besoin. Nous garantissons **un an** les zones traitées et pouvons remettre une attestation au propriétaire, au syndic ou au responsable d’un commerce.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Rueil-Malmaison (92500) : cinq situations types, intervenir ou attendre ?',
    cas: [
      { t: 'La file sous la baie coulissante : intervenir', x: 'Situation type d’une maison de plain-pied. Les ouvrières empruntent le rail, là où les feuilles s’accumulent. On nettoie le rail sauf au point de passage, on pose l’appât à l’angle, puis on remplace le joint brosse. La terrasse n’a pas besoin d’être traitée en entier.' },
      { t: 'Le monticule au milieu de la pelouse : attendre', x: 'Situation type du mois de mai. Un petit relief gêne la tondeuse et inquiète les enfants. Un coup de râteau par temps sec suffit pour l’aplanir. Tant que les fourmis ne s’approchent pas de la maison, un exterminateur n’a rien à faire là.' },
      { t: 'La sciure sous la fenêtre de toit : intervenir', x: 'Situation type d’une chambre sous les combles. L’habillage de bois a pris l’eau autour du châssis. De grosses fourmis se montrent à la nuit tombée. On traite la galerie, puis le couvreur reprend l’étanchéité et remplace la pièce abîmée.' },
      { t: 'Les fourmis jaunes dans une résidence : intervenir à plusieurs', x: 'Situation type d’un appartement au quatrième étage. Le lavabo, puis la cuisine, puis le voisin. Le syndic organise la visite des logements de la même colonne et l’appât est posé partout le même jour. Une réponse isolée ferait durer le problème.' },
      { t: 'La grande fourmi solitaire près de la cheminée : observer', x: 'Situation type d’un soir d’hiver. Une bûche vient d’être rentrée. On sort le panier, on aspire l’insecte et on surveille une semaine. Si une seconde fourmi apparaît sans bois à proximité, une photo nous permettra de décider.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire, locataire ou syndic à Rueil-Malmaison : comment se répartir un traitement anti-fourmis ?',
    paras: [
      'Un peu plus de la moitié des ménages rueillois, **51,4 %**, sont propriétaires de leur logement (Insee, 2023). Pour une maison occupée par son propriétaire, la règle est vite dite : il choisit, il commande, il règle. L’essentiel est de ne pas payer un traitement du jardin entier quand un seuil est en cause. Avant d’accepter un traitement, demandez toujours à voir l’endroit visé.',
      'Pour les **17 187 ménages locataires**, la loi du 6 juillet 1989 sert de repère. Son article 6 oblige le bailleur à remettre un logement **décent**, et service-public.fr range l’absence de nuisibles et de parasites parmi les critères. Une poutre humide, une fissure ou des fourmis présentes à l’arrivée se signalent au propriétaire. Pour une file apparue en cours de bail, échangez d’abord avec lui, photos datées à l’appui, avant de parler de facture.',
      'En résidence, la pelouse, le hall et les gaines appartiennent à tous. Le syndic ou le bailleur commande l’intervention et peut en répercuter le coût dans les charges, puisque la désinsectisation des parties communes en fait partie. Un doute, un refus ? L’**ADIL** informe gratuitement et le conciliateur de justice cherche un accord. À lire également : [location et copropriété, qui règle les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’intervention pour des fourmis dans une maison de Rueil-Malmaison ?', a: 'Une maison est chiffrée sur devis, gratuitement, d’après vos photos. Le tarif du traitement dépend des pièces touchées, de la terrasse et des bois à inspecter. Un appartement est traité dès **120 € TTC**. La page [tarifs fourmis](/tarifs/fourmis) présente les éléments pris en compte.' },
    { q: 'Ma maison borde la forêt de Malmaison : dois-je traiter tous les ans ?', a: 'Non. La proximité des arbres ne suffit pas à justifier un traitement. Dégagez les murs, retirez les feuilles contre la façade et contrôlez les bois au printemps. Appelez-nous si une file entre ou si de la sciure apparaît. Une année sans fourmi dans la maison est une année sans dépense.' },
    { q: 'Où stocker mes bûches pour ne pas inviter la fourmi charpentière ?', a: 'Loin de la façade, sur des cales, sous un abri ventilé. Rentrez seulement la quantité de la soirée et brossez les morceaux creux. Un tas posé à même la terre contre le garage reste humide à la base, et c’est justement un bois mouillé ou abîmé que cette espèce recherche.' },
    { q: 'Ma terrasse en lames de bois peut-elle abriter un nid ?', a: 'Oui, à deux endroits : dans la terre sous la structure, ou dans une lambourde abîmée par l’eau. Regardez entre les lames avec une lampe et cherchez de la sciure. Si vous pouvez démonter une lame sans la casser, l’inspection sera plus rapide. Sinon, le technicien partira de la file.' },
    { q: 'Les arbres du jardin ont des fourmis sur le tronc : faut-il les abattre ?', a: 'Non, ne prenez pas cette décision pour des fourmis. Leur présence ne dit rien de sûr sur la santé de l’arbre. Si le tronc est creux ou penche, demandez l’avis d’un arboriste. De notre côté, nous vérifions seulement qu’aucune branche ne touche le toit ou un volet.' },
    { q: 'Je loue aux Mazurières, à Fouilleuse ou à la Plaine-Gare : quelle démarche suivre ?', a: 'Écrivez au bailleur avec la date, l’étage, la pièce et une photo. Demandez si d’autres logements de l’entrée ont fait le même constat. Pour une fourmi jaune et minuscule, précisez que la colonne entière est à vérifier : c’est au bailleur d’organiser l’accès aux autres appartements.' },
    { q: 'Des fourmis arrivent dans une chambre semi-enterrée, comment est-ce possible ?', a: 'Sur un terrain en pente, la terre touche parfois le mur de cette pièce. Une fissure, une ancienne gaine ou le joint du sol suffit. Déplacez les meubles, repérez le point d’entrée et ne l’enduisez pas tout de suite. Le traitement passe avant le rebouchage.' },
    { q: 'Peut-on traiter une file de fourmis tout près d’un potager ?', a: 'Oui, si l’on reste du côté de la maison. Nous plaçons l’appât au seuil ou à l’intérieur, sans rien appliquer sur les cultures. Indiquez-nous l’emplacement des légumes et des aromatiques. Si la file ne quitte pas les planches de culture, nous vous conseillerons de la laisser.' },
    { q: 'Une véranda chauffée change-t-elle quelque chose pour les fourmis ?', a: 'Elle réunit trois points à contrôler : un seuil, des plantes et des joints exposés au soleil. Examinez le bas des montants et les soucoupes. La fourmi noire peut venir du massif voisin. Une fourmi jaune et minuscule y serait plus surprenante et mérite une photo.' },
    { q: 'Je pars en vacances alors qu’il y a une file dans la cuisine : que faire ?', a: 'Videz la poubelle, fermez les aliments, nettoyez la gamelle et photographiez la piste. Si l’appât est déjà posé, laissez-le en place. Sinon, prenez rendez-vous pour le retour ou confiez les clés à un proche qui pourra nous ouvrir. Évitez la bombe lancée en fermant la porte.' },
    { q: 'Un traitement risque-t-il de tacher un parquet ou une pierre claire ?', a: 'Signalez-nous les matériaux fragiles avant la pose. Le gel se place dans un interstice ou sur un petit support, pas au milieu d’un sol. Le technicien peut choisir l’angle d’une plinthe ou le dessous d’un meuble. Ne frottez pas une goutte vous-même : demandez-nous comment la retirer.' },
    { q: 'Pourquoi l’appât est-il préférable à une poudre au pied des murs ?', a: 'Parce qu’il voyage. Les ouvrières le rapportent et le partagent, ce qui ouvre la voie à l’élimination de la colonie. Une poudre répandue dehors s’envole, se mouille et risque de toucher d’autres animaux. Elle peut aussi barrer la piste qui nous aurait conduits au nid.' },
    { q: 'Mon chat mange dehors et des fourmis envahissent sa gamelle : une astuce ?', a: 'Servez de petites portions, retirez le reste après le repas et changez l’endroit. Une assiette posée dans une coupelle remplie d’eau forme un petit fossé. Si la file continue jusqu’à la cuisine, l’appât sera placé là où le chat ne peut pas mettre la patte.' },
    { q: 'Au bout de combien de jours dois-je vous rappeler si je vois encore des fourmis ?', a: 'Une baisse est en général visible sous 48 h, puis s’accentue sur 5 à 10 jours. Quelques ouvrières pendant cette période sont normales. Si la file reste aussi dense après ce délai, ou si elle change de pièce, envoyez une photo : nous ajusterons.' },
    { q: 'Quand une invasion de fourmis devient-elle une urgence ?', a: 'Quand elle touche un lit, une personne fragile, un animal qui ne peut pas s’éloigner ou des denrées à vendre. Des ailés qui sortent d’une boiserie méritent aussi un appel rapide au **07 68 07 72 19**. Nous répondons sept jours sur sept, soir et week-end compris.' },
    { q: 'La garantie tient-elle si je refais ma terrasse après le traitement ?', a: 'Elle porte un an sur les zones traitées, dans l’état où nous les avons vues. Prévenez-nous avant de démonter : nous vous dirons quels points préserver. Si le chantier met au jour une fourmilière, photographiez-la avant de couler une dalle ou de poser de nouvelles lames.' },
    { q: 'Allez-vous dans les communes proches de Rueil-Malmaison pour des fourmis ?', a: 'Oui. Des pages existent pour [Nanterre](/fourmis/nanterre) et [Suresnes](/fourmis/suresnes), toutes deux limitrophes. Nous nous rendons aussi à Saint-Cloud, Garches et Vaucresson, ainsi qu’à Chatou, Croissy-sur-Seine, Bougival et La Celle-Saint-Cloud, côté Yvelines. La méthode est la même partout : voir [traitement des fourmis](/services/fourmis).' },
    { q: 'Puis-je avoir un avis avant de prendre rendez-vous ?', a: 'Oui, sans frais. Envoyez une photo de la fourmi et une autre du lieu par WhatsApp. Nous vous répondons « à laisser », « à surveiller » ou « à traiter », avec la raison. Si vous préférez chercher seul, notre [outil d’identification](/identifier-nuisible) est en libre accès.' },
    { q: 'Faut-il s’inquiéter de fourmis dans une cave à vin ou un cellier ?', a: 'Pas pour les bouteilles. Cherchez plutôt une goutte de jus, un carton humide ou un sac de pommes de terre percé. Contrôlez le bois des casiers s’il touche un mur mouillé. L’appât se pose le long de la file, à l’écart des denrées, et le cellier reste utilisable.' },
    { q: 'Comment expliquer aux enfants qu’on en tue certaines et pas les autres ?', a: 'Dites-leur la vérité : au jardin, elles ont un rôle, dans la cuisine, elles gênent. Regardez une fourmilière ensemble, de loin, puis comparez avec les photos de [nos fiches sur les fourmis](/fourmis). Une consigne reste valable pour tous : ne jamais toucher aux gouttes posées par le technicien.' },
  ],
  faqComplete: true,
  sources: [
    GEO, INSEE, WIKI_RM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS,
    KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Rueil-Malmaison (92500) : 7 réponses avant de sortir un produit',
      points: [
        '**Au jardin ?** On laisse, sauf si la file rejoint la maison ou si un bois est attaqué.',
        '**Dans la cuisine ?** On garde la piste visible et l’on pose un appât adapté à l’espèce.',
        '**Dans une poutre ?** On cherche l’eau en même temps que la charpentière.',
        '**En résidence ?** On prévient le syndic ou le bailleur dès la première fourmi jaune.',
        '**Le prix ?** Dès 120 € TTC en appartement, devis gratuit pour une maison ou un local.',
        '**Le délai ?** Un effet en général sous 48 h, plusieurs semaines pour la colonie entière.',
        '**La suite ?** Un contrôle, un second passage si besoin, un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Superficie, logements, taille des ouvrières, temps d’action : chaque donnée chiffrée renvoie à un organisme public, une encyclopédie ou une université, dont la liste figure en fin de page. Le reste relève de notre métier et de nos conseils de terrain.',
    interventionNote: 'Pour comprendre d’où vient une colonie et comment elle se développe, notre article sur [le mode de vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) est un bon point de départ. Notre protocole est présenté sur [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Rueil-Malmaison : cinq gestes, du plus léger au plus poussé',
      intro: 'Nous commençons toujours par la réponse la plus simple qui a une chance de tenir. Voici l’échelle que nous suivons.',
      items: [
        { t: 'Ne pas traiter', x: 'Pour une fourmilière éloignée de la maison, l’observation suffit. L’université du Kentucky rappelle que ces insectes aèrent la terre et recyclent les débris.' },
        { t: 'Écarter et fermer', x: 'Une haie rabattue, un rail nettoyé, un joint changé : pour des visiteuses de passage, cela peut régler la question sans produit.' },
        { t: 'Poser un appât', x: 'Dès qu’une file s’est installée, le gel prend le relais. Il circule de fourmi en fourmi jusqu’à la reine, à condition que personne ne lave la piste.' },
        { t: 'Atteindre le nid', x: 'Marche creuse, bac, lambourde, linteau : quand la fourmilière est accessible, le technicien la traite directement et vérifie les alentours.' },
        { t: 'Réparer le bois', x: 'C’est l’affaire du charpentier ou du menuisier, une fois l’activité arrêtée. Quant aux diffuseurs automatiques, ils ne figurent sur aucune marche de cette échelle : ils manquent les insectes cachés.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Rueil-Malmaison : pourquoi demander l’avis d’une société de désinsectisation ?',
      items: [
        { t: 'Pour entendre « laissez-la »', x: 'Un avis honnête évite un traitement inutile du jardin.' },
        { t: 'Pour ne pas confondre', x: 'Entre la fourmi noire et la charpentière, la réponse et l’enjeu ne sont pas les mêmes.' },
        { t: 'Pour atteindre la reine', x: 'Un appât professionnel bien choisi agit là où l’aérosol ne va pas.' },
        { t: 'Pour ménager les abords', x: 'Le produit est posé sur la piste ou dans le nid, et non répandu sur les plantations.' },
        { t: 'Pour convaincre le syndic', x: 'Une attestation et un devis clair font avancer un dossier de résidence.' },
        { t: 'Pour choisir votre heure', x: 'Semaine, soir ou week-end, avec un véhicule banalisé si vous y tenez.' },
      ],
    },
    attente: {
      titre: 'Fourmis repérées à Rueil-Malmaison : cinq gestes utiles, cinq gestes à oublier',
      faire: [
        'Vérifier ce qu’il y a **derrière le mur** : terre, garage ou voisin.',
        'Éloigner **bûches, pots et feuilles** de la façade.',
        'Tâter les **bois bas** et noter ceux qui s’enfoncent.',
        'Couper l’accès à la **nourriture**, animaux compris.',
        'Filmer la **file** pendant dix secondes.',
      ],
      eviter: [
        'Traiter toute la **pelouse** par précaution.',
        'Noyer la fourmilière au **tuyau d’arrosage**.',
        'Repeindre un **bois creusé** pour masquer la sciure.',
        'Déclencher un **fumigène** dans les combles.',
        'Déplacer les **gouttes d’appât** après la pose.',
      ],
      note: 'Pour la cuisine, placard, évier et plan de travail, reportez-vous à [notre guide des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'À Rueil, le devis d’une maison suit la piste et non la surface du terrain : un seuil et une cuisine d’un côté, une charpente et une terrasse à démonter de l’autre. Quelques photos prises de dos à la maison, puis face à elle, nous donnent une vue suffisante.',
    garantie: {
      titre: 'Garantie d’un an contre les fourmis à Rueil-Malmaison : dedans, dehors, ce qu’elle prend en compte',
      paras: [
        'Pendant **un an**, si l’espèce traitée revient dans une zone où nous sommes intervenus, nous revenons aussi. Il peut s’agir de la baie du séjour, de la buanderie ou de la poutre d’une chambre. Pour nous alerter, une photo datée et l’endroit exact suffisent.',
        'Le jardin dans son ensemble n’entre pas dans ce cadre, et ce n’est pas un oubli : nous ne cherchons pas à en faire disparaître les fourmis. En revanche, un nid extérieur que nous avons traité parce qu’il alimentait la file fait bien partie des zones traitées, donc garanties. Pensez à faire réaliser les réparations conseillées, sans attendre l’hiver.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, bureaux et résidences de Rueil-Malmaison face aux fourmis',
      intro: 'Avec **11 hôtels** et **890 chambres** (Insee), des commerces en centre-ville et de vastes résidences, Rueil a aussi ses clients professionnels. Nous adaptons l’horaire et le degré de discrétion.',
      items: [
        { t: 'Hôtels', x: 'La terrasse du petit déjeuner et les chambres du rez-de-chaussée sont les deux endroits à voir en premier. L’intervention a lieu après le service, avec un appât que la clientèle ne remarque pas.' },
        { t: 'Restaurants avec extérieur', x: 'Sucre renversé, jus, miettes : la salle d’été nourrit la file qui finit en réserve. Nous traitons l’entrée et la réserve, et l’attestation rejoint le dossier d’hygiène demandé par le règlement (CE) 852/2004.' },
        { t: 'Bureaux', x: 'Les patios et les grandes baies rapprochent les postes de travail des massifs. Un traitement en fin de journée, une consigne au ménage et un joint repris règlent la situation courante.' },
        { t: 'Copropriétés et bailleurs', x: 'Pour une résidence entourée d’espaces verts, nous séparons la pelouse, à laisser tranquille, des halls et des logements, à traiter. Le devis suit la même logique.' },
      ],
    },
    prevention: {
      titre: 'Maison, terrasse, combles : garder les fourmis du bon côté du mur à Rueil-Malmaison',
      items: [
        { t: 'Le rail', x: 'Aspirez le rail des baies coulissantes : feuilles et miettes y forment une rampe confortable.' },
        { t: 'Le pied du mur', x: 'Conservez une bande nue entre les plantations et la maison, assez large pour voir passer une file.' },
        { t: 'La gouttière', x: 'Videz-la après la chute des feuilles, afin que l’eau ne coule pas sur les bois du toit.' },
        { t: 'La réserve de bois', x: 'Sur cales, sous abri, loin du garage, et rentrée au fur et à mesure.' },
        { t: 'Le goûter dehors', x: 'Débarrassez tout de suite et secouez la nappe loin de la porte-fenêtre.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Rueil-Malmaison (92500) : quand il ne faut plus attendre',
      paras: [
        'Nous conseillons parfois la patience, mais pas toujours. Des ailés qui jaillissent d’une plinthe, une file dans une chambre d’enfant, une réserve alimentaire touchée avant l’ouverture : dans ces cas, téléphonez au **07 68 07 72 19**, de jour comme en soirée, sept jours sur sept.',
        'Gardez votre calme et la piste intacte. Mettez à l’abri la personne ou la nourriture, fermez la pièce, puis envoyez une photo sur WhatsApp. Nous vous dirons s’il s’agit d’une véritable **urgence**, quels gestes faire en attendant et quand un technicien peut venir.',
      ],
    },
    mairieNote: 'Pour des fourmis dans un parc, sur un quai ou dans une rue de Rueil-Malmaison, la mairie est l’interlocuteur. En forêt, laissez-les simplement en paix. Dans un logement loué ou une résidence, écrivez au propriétaire, au bailleur ou au syndic, photo à l’appui.',
  },
}

export default fiche
