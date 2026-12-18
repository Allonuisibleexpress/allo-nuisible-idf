// Puces à Alfortville : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/alfortville.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94002', 'Alfortville')
const WIKI_A = wiki('Alfortville', 'confluent, limites, zone inondable, logement en 2020, histoire, quartiers prioritaires, transports, santé')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un chien promené à la pointe du confluent, un rez-de-chaussée de tour où l’on se fait piquer sans animal, une maison de brique et sa courette, un canapé ressorti d’un box de stockage : entre Seine et Marne, les puces d’Alfortville ont plusieurs points de départ. Nous identifions le bon avant de traiter sols et textiles, pièce par pièce.',
  societe: {
    titre: 'Société de désinsectisation à Alfortville (94140) : chasser les puces entre Seine et Marne',
    paras: [
      'Alfortville s’étire en longueur, à **trois kilomètres** au sud-est de Paris, sur la langue de terre où la Marne rejoint la Seine. Wikipédia en trace les bornes : la Marne au nord, la voie ferrée Paris-Lyon à l’est, l’A86 au sud et la Seine à l’ouest. Sur ses **3,67 km²** vivent **45 531 habitants** (Insee), et **85,4 %** des logements étaient des appartements en 2020. Résidences, tours, cités ouvrières en brique et maisons des bords de Seine composent un décor où les puces trouvent caves, cours et parquets à coloniser.',
      'L’animal qui se gratte ne transporte qu’une petite fraction du problème. Wikipédia, dans son article sur la puce du chat, estime à **95 %** la part des puces d’un foyer qui vivent dans l’habitat, à l’état d’œufs, de larves ou de cocons, contre **5 %** sur l’animal. Notre **société de désinsectisation** prend en charge ce stock enfoui dans les sols et les tissus ; le vétérinaire soigne le chien ou le chat.',
      'Nos techniciens, titulaires du **Certibiocide**, sont basés à **Saint-Maurice**, que Wikipédia qualifie de commune voisine, et rejoignent Alfortville du lundi au dimanche, soirées comprises. Sur place, nous combattons aussi les rongeurs, vecteurs possibles de puces dans les sous-sols ([souris à Alfortville](/souris/alfortville), [dératisation à Alfortville](/deratisation/alfortville)), ainsi que les [punaises de lit à Alfortville](/punaises-de-lit/alfortville), parfois confondues avec elles.',
    ],
  },
  chiffres: [
    { valeur: '12 401 hab/km²', texte: 'pour 45 531 habitants sur 3,67 km² : tours, résidences et immeubles de brique partagent caves et cours, où une infestation partie d’un logement peut en gagner d’autres.', source: GEO },
    { valeur: '30,6 %', texte: 'seulement des habitants possèdent leur logement (Wikipédia, 2020), contre 44,8 % à l’échelle du Val-de-Marne : la question « qui paie le traitement ? » se règle donc d’abord entre locataire et bailleur.', source: WIKI_A },
    { valeur: '90 %', texte: 'des œufs d’une moquette partent dans l’aspirateur, mais seulement 15 à 27 % des larves : l’aspiration aide, elle ne remplace pas un traitement des sols.', source: WIKI_FELIS },
    { valeur: '4 semaines', texte: 'c’est le délai au-delà duquel des puces encore actives peuvent justifier un nouveau traitement, selon l’université du Kentucky ; avant, quelques sorties tardives restent normales.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Alfortville : cinq décors entre la Seine, la Marne et le rail',
    intro: 'Ancien quartier de Maisons-Alfort, isolé par le remblai de la voie ferrée Paris-Lyon construite de 1845 à 1848, Alfortville a poussé sur des terrains en friche que la moindre crue submergeait. La ville a gardé cette géographie de confluent : berges au nord et à l’ouest, cités ouvrières au centre, grandes résidences, cours d’îlots. Pour les puces, chaque décor implique d’autres cachettes et d’autres sources.',
    zones: [
      {
        nom: 'La pointe nord, là où les rivières se rejoignent',
        texte: 'À l’extrémité nord, la **Marne** se jette dans la **Seine** ; c’est elle qui sépare la commune de Charenton-le-Pont. Côté quartier Marne, des bureaux récents ont poussé non loin du métro École vétérinaire, sur la ligne 8, dont la station se trouve en réalité à Maisons-Alfort. Pour un chien, la pointe offre quais, pelouses et rangées d’arbres. Au grand soleil, les jeunes puces ne survivent guère ; sous les arbres et dans l’herbe humide des rives, elles tiennent mieux (NPIC). Des animaux croisés en promenade peuvent en céder quelques-unes, qui finiront dans la corbeille.',
        photo: photoVille('alfortville', 'confluent-seine-marne.jpg', 'Les eaux de la Marne rejoignant celles de la Seine à l’extrémité nord d’Alfortville', 'La **pointe du confluent**, où la Marne s’efface dans la Seine : l’herbe ombragée des rives retient l’humidité que recherchent les jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Confluence_Seine_Marne_Alfortville_1.jpg'),
      },
      {
        nom: 'Les quais de Seine et leurs maisons',
        texte: 'Côté ouest, la Seine sépare Alfortville de Vitry-sur-Seine et d’Ivry-sur-Seine. Entre les deux guerres, des familles arméniennes réfugiées ont aidé à assainir ces terres marécageuses du bord du fleuve et y ont bâti leurs maisons, raconte Wikipédia. Crue de 1910, bombardements des quais en 1944 : ces rives ont traversé bien des épreuves. Dans ces maisons anciennes, nous inspectons les **caves**, les jardinets et les vieux planchers ; un recoin humide et sombre, un chat de passage, et les puces prennent leurs quartiers.',
        photo: photoVille('alfortville', 'arbres-quai-jean-baptiste-clement.jpg', 'Grands arbres et bornes d’amarrage le long du quai Jean-Baptiste-Clément, au bord de la Seine', 'Le **quai Jean-Baptiste-Clément** : sous ses grands arbres, l’ombre et l’humidité conviennent aux jeunes puces bien plus que la chaussée ensoleillée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Jean_Baptiste_Cl%C3%A9ment_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Cités ouvrières et maisons de brique',
        texte: 'Ville longtemps tournée vers l’industrie, jusqu’au déclin des usines dans les années 1970 et 1980, Alfortville a gardé des ensembles ouvriers : la **villa Saint-Louis** en offre un exemple, avec ses maisons de brique en rang. Courettes mitoyennes, murets, petits jardins : un chat passe d’une maison à l’autre en quelques sauts, et ses puces avec lui. À l’intérieur, les parquets anciens aux lames écartées hébergent larves et cocons. Le traitement porte sur les sols, les textiles et le coin où l’animal se couche, dedans comme dehors.',
        photo: photoVille('alfortville', 'villa-saint-louis.jpg', 'Rangée de petites maisons ouvrières en brique, alignées le long d’une voie étroite', 'Ces **maisons de brique** d’ancienne cité ouvrière : d’une courette à l’autre, un chat de quartier peut transporter des puces de maison en maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Ouvri%C3%A8re_Villa_Saint_Louis_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Tours et grandes résidences',
        texte: 'Des tours et de grandes résidences jalonnent la ville, comme le long de l’allée des Jardins. Classés quartiers prioritaires, **Chantereine** et le **Grand Ensemble** regroupent eux aussi de l’habitat collectif. Au Grand Ensemble, la reconstruction du centre commercial, lancée fin 2021, prévoit quelque 150 logements répartis dans des bâtiments de quatre niveaux. Dans ces ensembles, caves, parkings et locaux à déchets se partagent entre des dizaines de foyers. Deux cas de figure : l’animal de l’appartement, à l’origine de son infestation, ou le rongeur et le chat errant des sous-sols, dont les puces gagnent les logements bas.',
        photo: photoVille('alfortville', 'allee-des-jardins.jpg', 'Allée piétonne bordée d’un immeuble à balcons, avec des tours d’habitation en arrière-plan', 'Sur l’**allée des Jardins**, au pied des tours : dans un grand immeuble, des puces au rez-de-chaussée sans animal renvoient aux caves.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Jardins_-_Alfortville_(FR94)_-_2021-03-05_-_1.jpg'),
      },
      {
        nom: 'Les cours au cœur des îlots',
        texte: 'Entre les rues, des cours pavées comme celle du **square Dolet** réunissent massifs d’arbustes, bacs à déchets et entrées d’immeubles. Ce sont des lieux de passage pour les chats errants, qui dorment sous les arbustes, et parfois pour des rongeurs attirés par les conteneurs. Les logements du rez-de-chaussée qui donnent sur la cour peuvent recevoir les puces qui s’y accumulent. Après le traitement du logement, nos constats sur la cour partent chez le gestionnaire.',
        photo: photoVille('alfortville', 'cour-square-dolet.jpg', 'Cour pavée avec massif d’arbustes et conteneurs jaunes au square Dolet, Alfortville', 'La **cour du square Dolet** : sous les arbustes, un chat errant sème des œufs à quelques mètres des fenêtres basses.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Dolet_-_Alfortville_(FR94)_-_2021-03-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Alfortville : de l’œuf au bouton, savoir ce que l’on a chez soi',
    intro: 'Trop petite pour être bien vue, la puce trahit d’abord sa présence par les piqûres et par un animal agité. Ces quatre photos montrent ses stades et ses traces. Un doute ? Une image envoyée sur WhatsApp, et nous identifions l’insecte sans rien vous facturer.',
    items: [
      {
        nom: 'L’adulte, brun, plat et bondissant',
        texte: 'De **1 à 3 mm**, brun foncé, le corps **compressé latéralement** pour circuler dans la fourrure et sans ailes, l’adulte se déplace par bonds de **18 cm** de haut sur **33 cm** de long. Sur un chien comme sur un chat, l’espèce dominante, à plus de **90 %**, reste la **puce du chat**. Le stade adulte ne pèse que **5 %** d’une population : derrière chaque adulte repéré, une vingtaine d’œufs, de larves et de cocons attendent au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : dans un appartement d’Alfortville, c’est l’espèce qui saute du chat d’intérieur comme du chien des quais.' },
      },
      {
        nom: 'La larve, cachée dans les fentes',
        texte: 'Petit ver blanc **sans pattes**, la larve fuit le jour et reste hors du pelage : elle se niche dans la corbeille, sous les meubles, entre les lames d’un parquet ou dans une moquette épaisse. Elle forme **35 %** d’une population. Comme l’aspirateur n’en retire que 15 à 27 % sur une moquette, le produit doit atteindre les sols, là où elle vit.',
        photo: { ...PH_LARVE, legende: 'La **larve**, petit ver sans pattes : dans une maison de cité ouvrière, elle loge entre les lames d’un vieux parquet.' },
      },
      {
        nom: 'Le cocon, stade de l’attente',
        texte: 'Pour se transformer, la larve se protège d’un **cocon** discret, collé le long d’une plinthe, sous un lit ou dans un angle. Ce stade représente **10 %** de la population. Quand il fait frais, l’adulte formé peut y rester jusqu’à **12 mois**, et un logement inoccupé peut retarder sa sortie jusqu’au retour des occupants (université du Kentucky). D’où ces adultes qui en émergent encore une quinzaine de jours après notre visite, malgré le régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au pied d’une plinthe : dans un appartement alfortvillais vide entre deux baux, prêts à libérer leurs adultes sous les pas du nouveau locataire.' },
      },
      {
        nom: 'Les piqûres, à hauteur de cheville',
        texte: 'Boutons rouges et rapprochés, qui grattent, groupés vers les chevilles : l’insecte pique au niveau où il atterrit. Moustiques et punaises de lit laissent d’autres marques : notre article [puce, punaise ou moustique : comparer les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) vous aide à les distinguer. En cas de surinfection ou de réaction forte, l’avis d’un médecin ou d’un pharmacien s’impose.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** regroupées sur la jambe : à Alfortville comme ailleurs, elles visent d’abord les chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Alfortville côté puces : ville d’eau, ville de locataires, ville de chantiers',
    paras: [
      'Une ville d’eau, d’abord. Selon Wikipédia, une crue exceptionnelle pourrait recouvrir **98 %** du territoire, et depuis les années 2010, la commune entière figure en zone inondable dans les plans de prévention. Autre sujet, les caves : on y descend des cartons, des tapis, un fauteuil dont on ne veut plus. Si ces affaires viennent d’un logement infesté, les cocons y patientent au frais, parfois des mois, et remontent avec elles. Restent les rongeurs et les chats errants, que le NPIC compte parmi les animaux capables d’introduire des puces.',
      'Une ville de locataires, ensuite : sept habitants sur dix ne possèdent pas leur logement, et **8,1 %** des logements étaient inoccupés en 2020 (Wikipédia). Chaque changement de locataire peut laisser un appartement vide quelques semaines. Si l’occupant sortant avait un chat, le suivant peut découvrir des puces dès ses premières nuits : selon l’université du Kentucky, un logement vacant peut retarder l’éclosion jusqu’à l’entrée des nouveaux habitants. Que faire dans ce cas ? Réponse dans notre article sur les [puces découvertes dans un logement inoccupé](/blog/puces-retour-de-vacances-logement-vide).',
      'Une ville qui se transforme, enfin : reconstruction du centre commercial du Grand Ensemble, future gare du Vert de Maisons sur la ligne 15, à 35 mètres sous terre, zone d’activités au sud avec entrepôts de stockage en libre-service. Un canapé ou un matelas laissé des mois dans un box, après un déménagement depuis un logement infesté, peut revenir avec ses cocons. Avant de réinstaller un meuble stocké, un passage d’aspirateur et un contrôle s’imposent.',
      'Côté calendrier, le cycle de la puce, qui demande de 12 à 174 jours suivant la température ambiante et l’hygrométrie, s’accélère à la belle saison mais ne s’arrête pas dans un logement chauffé. Pour l’animal, Wikipédia recense une clinique vétérinaire dans la commune : nous calons notre passage sur le rendez-vous de votre vétérinaire, à Alfortville ou ailleurs, pour que le chien et la maison soient traités ensemble.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Alfortville (94140) : notre intervention étape par étape',
    etapes: [
      { t: 'L’appel et la photo', x: 'Chien, chat, emménagement récent, retour de congés, meuble ressorti d’une cave ou d’un box ? Ces réponses orientent la recherche. Un cliché suffit à poser le diagnostic et à chiffrer : appartement **dès 120 € TTC**, maison ou local professionnel sur devis ([grille de prix anti-puces](/tarifs/puces)).' },
      { t: 'La recherche des foyers', x: 'Premier arrêt du technicien : la couchette de l’animal. Viennent ensuite canapé, tapis, dessous des lits, plinthes et interstices du parquet. Dans une maison des quais, il descend à la cave et regarde la courette ; en tour ou en résidence, il relève les traces de rongeurs aux abords des caves. Sans animal, c’est là qu’apparaît l’origine.' },
      { t: 'Le traitement proprement dit', x: 'Sols, plinthes et tissus d’ameublement reçoivent un **insecticide professionnel doublé d’un régulateur de croissance** : mort des adultes, arrêt du développement pour les œufs et les larves. Canapé, coussins et couchette passent ensuite à la **vapeur sèche**. L’animal relève du vétérinaire, avec qui nous accordons les dates.' },
      { t: 'L’après-traitement', x: 'Deux semaines durant, de nouveaux adultes quittent leurs cocons. L’aspirateur tourne alors quotidiennement, ou un jour sur deux, et son sac finit au conteneur ; pas de serpillière détrempée. Des puces toujours actives passé **4 semaines** ? Retour **si besoin**, au titre de la **garantie 1 an**. Vous gardez une attestation pour le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Alfortville (94140) : cinq situations courantes dans la ville',
    cas: [
      { t: 'Piqué au rez-de-chaussée d’une tour, sans animal', x: 'Aucun animal dans l’appartement, mais des chevilles couvertes de boutons. Dans l’immeuble, des rongeurs ou un chat errant ont élu domicile dans les caves. Le logement est traité, le bailleur reçoit un relevé écrit, avec une piste : un traitement contre les [souris à Alfortville](/souris/alfortville) dans les sous-sols.' },
      { t: 'Le chien des quais de Seine', x: 'Ses sorties du soir longent le fleuve, et le chien se gratte en dépit de sa pipette. Le vétérinaire adapte le traitement ; nous traitons l’appartement, où la corbeille, le tapis et le canapé hébergent déjà larves et cocons. Les deux interventions se font à la même date.' },
      { t: 'La maison de brique et sa courette', x: 'Dans une cité ouvrière, le chat de la maison passe ses après-midi dans les courettes voisines. Les puces se sont installées dans le vieux parquet et sur le fauteuil où il dort. Nous traitons la maison et indiquons les recoins extérieurs à dégager pour priver les puces d’ombre et d’humidité.' },
      { t: 'L’emménagement après un locataire qui avait un chat', x: 'Appartement repeint, sols propres, et des piqûres dès la première semaine. Les cocons laissés par l’ancien occupant attendaient sous les plinthes. Après notre passage, le locataire envoie notre attestation au propriétaire, à qui la loi impose un logement sans parasites.' },
      { t: 'Le canapé ressorti d’un box', x: 'Stocké plusieurs mois dans un box après un déménagement, le canapé retrouve le salon ; quelques jours plus tard, les boutons apparaissent. Les cocons étaient restés dans les coussins. Vapeur sèche et insecticide sur le canapé, puis traitement des sols autour.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Alfortville : bailleur, locataire ou syndic, à qui revient le traitement ?',
    paras: [
      'Dans une ville de locataires, la question revient sans cesse. Point de départ : l’article 6 de la loi du 6 juillet 1989 interdit de louer un logement envahi par des nuisibles ou des parasites, et service-public.fr compte l’absence d’animaux nuisibles parmi les critères de décence. Quand les puces se déclarent dès votre arrivée, sans animal de votre côté, le traitement incombe en principe au **propriétaire**.',
      'Votre chien ou votre chat a ramené les puces après l’entrée dans les lieux ? La note vous revient en général. Une origine partagée, rongeurs au sous-sol ou chat errant réfugié sous un escalier, renvoie en revanche au **bailleur**, social ou privé, ou au **syndic**, qui fait désinsectiser les parties communes ; cette dépense compte parmi les **charges récupérables** sur les locataires.',
      'Un courrier daté, photos jointes, reste le bon réflexe. Notre attestation liste les pièces traitées et la source probable, de quoi appuyer votre demande. Pour le détail : [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour traiter un appartement d’Alfortville contre les puces ?', a: 'Le tarif démarre à **120 € TTC** pour un appartement, devis offert avant tout déplacement. Pour une maison, un local ou une infestation qui touche plusieurs logements, le prix est établi sur devis ([grille tarifaire](/tarifs/puces)).' },
    { q: 'Un dépannage en urgence à Alfortville est-il possible en soirée ou le dimanche ?', a: 'Oui : depuis Saint-Maurice, nos équipes sortent du lundi au dimanche, tard le soir compris. Précisez s’il y a un bébé ou une personne fragile piqués : nous en tenons compte.' },
    { q: 'Je promène mon chien à la pointe du confluent : peut-il attraper des puces sur les berges ?', a: 'Oui, surtout à l’ombre des arbres et dans l’herbe humide, au contact d’autres animaux ; les pelouses en plein soleil sont moins propices, le soleil desséchant les jeunes puces. Votre vétérinaire choisira avec vous le produit qui convient.' },
    { q: 'J’habite une maison au bord de la Seine avec une cave : faut-il la faire inspecter ?', a: 'Oui lorsque des boutons apparaissent au rez-de-chaussée sans animal à la maison, ou si vous y stockez des textiles venus d’un logement infesté. Rongeurs et chats errants peuvent y laisser des puces. Nous la contrôlons pendant la visite.' },
    { q: 'Dans une tour de Chantereine, je suis piqué au premier étage sans avoir d’animal : pourquoi ?', a: 'Regardez vers le bas : un rongeur ou un chat errant réfugié au sous-sol peut expliquer ces puces, surtout dans les logements bas. Prévenez le bailleur par écrit ; votre appartement se traite à part.' },
    { q: 'Je vais emménager dans un logement neuf du Grand Ensemble : dois-je craindre les puces ?', a: 'Un bâtiment neuf n’en contient pas. Le risque vient de ce que vous apportez : un animal non traité, un tapis ou un canapé d’occasion. Faites traiter votre animal par le vétérinaire avant le déménagement et aspirez les meubles récupérés.' },
    { q: 'Le chat du voisin passe par ma courette dans la cité : peut-il apporter des puces ?', a: 'Oui : ses lieux de sieste se chargent d’œufs, que votre animal ramasse ensuite. Dégagez les recoins ombragés de la courette, confiez votre animal au vétérinaire ; nous traitons l’intérieur si les puces sont entrées.' },
    { q: 'Des chats errants dorment dans la cour de mon immeuble : que faire ?', a: 'Prévenez le gestionnaire ou le syndic, car la cour est une partie commune. Les rez-de-chaussée donnant sur la cour sont exposés. Si des piqûres apparaissent chez vous, agissez vite, sans laisser les larves coloniser le parquet.' },
    { q: 'J’ai récupéré un canapé stocké dans un box au sud de la ville : risque-t-il d’avoir des puces ?', a: 'Seulement s’il vient d’un logement infesté. Dans ce cas, les cocons peuvent avoir patienté au frais pendant des mois, un an au maximum d’après des chercheurs californiens. Aspirez-le à fond avant de l’installer ; si les piqûres commencent, nous le traitons avec les sols.' },
    { q: 'Je viens d’entrer dans un appartement près de la gare du RER D et des boutons apparaissent : faut-il soupçonner l’occupant précédent ?', a: 'Sans animal chez vous, c’est la première piste. Photographiez les boutons, conservez la date d’entrée et adressez un courrier au propriétaire, tenu de louer un logement sans parasites. Nous remettons une attestation après traitement.' },
    { q: 'Comment coordonner le traitement avec le vétérinaire ?', a: 'Fixez le rendez-vous vétérinaire le jour de notre visite ou dans les quarante-huit heures. Un animal soigné dans un logement non traité se réinfeste ; un logement traité avec un animal porteur se recontamine.' },
    { q: 'Quelles précautions le jour du traitement, avec un bébé ou un chat ?', a: 'Animaux dehors, aquarium couvert et pompe à l’arrêt, bébé tenu à l’écart du sol jusqu’à séchage complet : notre technicien précise l’heure à laquelle vous pouvez rentrer.' },
    { q: 'Des puces le lendemain de l’intervention : le traitement a-t-il raté ?', a: 'Non. Durant une quinzaine de jours, des adultes quittent encore leurs cocons (université de Californie). C’est normal : continuez d’aspirer chaque jour ou un jour sur deux. Au-delà de 4 semaines, rappelez-nous.' },
    { q: 'Faut-il laver les sols après le traitement ?', a: 'Pas à grande eau pendant les deux semaines qui suivent, pour laisser le produit agir sur les sols. L’aspirateur, en revanche, s’utilise chaque jour ou tous les deux jours, avec le sac jeté dehors.' },
    { q: 'Les puces peuvent-elles transmettre des vers ?', a: 'Indirectement : un animal qui avale une puce en se léchant peut contracter le ténia **Dipylidium caninum**, et un enfant plus rarement. En cas de doute, le vétérinaire examine l’animal, un médecin l’enfant.' },
    { q: 'Les puces disparaissent-elles avec le froid ?', a: 'Pas chez vous si le chauffage tourne : l’hiver freine les puces au jardin, pas sur un parquet tiède. Une infestation découverte en hiver se traite sans attendre.' },
    { q: 'Comment savoir si mes piqûres viennent de puces ?', a: 'Leur position sur les chevilles est un indice, mais pas une preuve. Capturez l’insecte avec du ruban adhésif et envoyez-nous une photo, ou utilisez notre outil [identifier un nuisible](/identifier-nuisible). Votre **exterminateur** choisira ensuite le traitement.' },
    { q: 'Que faire des textiles avant votre venue ?', a: 'Couchage de l’animal, plaids, draps, housses : direction la machine à 60 °C. Ne les descendez pas à la cave ou dans un box en attendant : les puces y patienteraient. Ce qui ne se lave pas recevra la vapeur sèche.' },
    { q: 'Intervenez-vous dans les communes limitrophes d’Alfortville ?', a: 'Oui, dans les six communes qui bordent la ville : [Charenton-le-Pont](/puces/charenton-le-pont) au nord, [Maisons-Alfort](/puces/maisons-alfort) à l’est, [Créteil](/puces/creteil) et [Choisy-le-Roi](/puces/choisy-le-roi) au sud, [Vitry-sur-Seine](/puces/vitry-sur-seine) et [Ivry-sur-Seine](/puces/ivry-sur-seine) sur l’autre rive de la Seine, et partout ailleurs dans le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quels éléments joindre à une demande de devis ?', a: 'Des photos de l’insecte ou des boutons, de la couchette de l’animal et du revêtement de sol, plus la surface et la présence ou non d’un animal. Par WhatsApp ou au **07 68 07 72 19**, l’estimation ne vous coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_A,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Alfortville (94140) : ce qu’il faut retenir',
      points: [
        '**Prix** : appartement à partir de 120 € TTC ; maison ou local, devis gratuit ([tarifs](/tarifs/puces)).',
        '**Le plancher d’abord** : œufs, larves et cocons, logés dans l’habitat, dépassent de loin les adultes du pelage.',
        '**L’origine recherchée** : animal, ancien locataire, cave, box de stockage, rongeurs, chat errant.',
        '**Traitement anti-puces** des sols et des textiles avec régulateur de croissance, vapeur sèche sur le couchage.',
        '**Vétérinaire et désinsectisation** aux mêmes dates.',
        '**Aspiration** quotidienne deux semaines durant ; nouvelle visite couverte un an si nécessaire.',
        '**Urgence** : départs de Saint-Maurice du lundi au dimanche, soirées incluses ; voiture sans marquage sur demande.',
      ],
    },
    barometre: 'Taille, saut, ponte, cycle, rendement de l’aspirateur : les données sur l’insecte reprises ici s’appuient sur les références publiques listées en fin de page. Synthèse complète dans [les puces, tout savoir](/blog/puces-tout-savoir) ; méthode détaillée sur notre [page service puces](/services/puces).',
    interventionNote: 'Pour visualiser les stades que vise le traitement, consultez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; sans animal à la maison, lisez [des puces chez soi sans animal](/blog/puces-maison-sans-animal).',
    methodes: {
      titre: 'Alfortville : les outils de l’élimination des puces, et leur rôle',
      intro: 'Chaque stade de la puce demande une réponse différente. Nous combinons donc plusieurs méthodes, en vous expliquant ce que chacune apporte.',
      items: [
        { t: 'Produit et régulateur de croissance', x: 'Nos techniciens Certibiocide le pulvérisent au sol, sur les plinthes et les tissus : les adultes meurent, les jeunes stades n’atteignent jamais la maturité.' },
        { t: 'Vapeur sèche', x: 'Chaleur élevée, peu d’humidité : canapé, coussins et couchette sont assainis sans pulvérisation.' },
        { t: 'Aspiration', x: 'Indispensable avant et après le passage pour retirer les œufs ; elle laisse en revanche une bonne part des larves, d’où le produit au sol.' },
        { t: 'Lavage à 60 °C', x: 'Draps, plaids, housses et couchette de l’animal passent en machine ; le reste reçoit la vapeur.' },
        { t: 'Pas de fumigène', x: 'L’université du Kentucky les déconseille face aux puces : nous leur préférons un traitement ciblé des fentes et du dessous des meubles, où vivent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six engagements de notre société de désinsectisation face aux puces d’Alfortville',
      items: [
        { t: 'Prix annoncé', x: 'Appartement à partir de 120 € TTC ; autres cas chiffrés gratuitement sur photo, avant de vous déplacer.' },
        { t: 'Origine identifiée', x: 'Animal, ancien locataire, cave, box, rongeurs : une source oubliée relance l’infestation. Nous la recherchons à chaque visite.' },
        { t: 'Logement entier', x: 'Les pièces où circule l’animal, ses tissus, sa couchette : pas uniquement la chambre où l’on se réveille piqué.' },
        { t: 'Techniciens Certibiocide', x: 'Produits homologués pour les professionnels, gestes précis, recommandations écrites pour petits et animaux.' },
        { t: 'Discrétion', x: 'Véhicule banalisé sur demande, pour une tour ou une cité où chacun se connaît.' },
        { t: 'Garantie et attestation', x: 'Douze mois de garantie, nouvelle visite en cas de besoin, document écrit pour votre bailleur ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Alfortville : préparer le logement',
      faire: [
        'Passer l’**aspirateur** partout, plinthes et canapé inclus, et déposer le **sac** noué dans un conteneur de la cour ou de la rue.',
        'Laver à **60 °C** draps, plaids, housses et couchage de l’animal.',
        'Prendre rendez-vous chez le **vétérinaire** pour la même date.',
        'Dégager les **sols** et prévoir l’accès à la **cave** ou à la courette.',
        'Nous signaler tout **meuble** récemment sorti d’un box ou d’une cave.',
      ],
      eviter: [
        'Les **fumigènes** vendus en magasin.',
        'Une **serpillière** détrempée la veille de notre venue.',
        'Déplacer la **couchette** de l’animal dans une autre pièce.',
        'Négliger le **traitement de l’animal**.',
        'Remiser à la **cave** ou en box des tissus porteurs de puces.',
      ],
      note: 'Locataire ? Gardez photos et dates : elles serviront si la prise en charge revient au bailleur.',
    },
    tarifsIntro: 'À Alfortville, un traitement anti-puces se chiffre d’après la surface, les pièces occupées par l’animal et les revêtements à traiter. Vous recevez le montant sur photo ou au téléphone, sans engagement, avant notre venue.',
    garantie: {
      titre: 'Toujours des puces après le traitement à Alfortville ? La garantie',
      paras: [
        'Croiser une puce de temps à autre après le traitement fait partie du processus : des adultes émergent durant une quinzaine de jours, et l’université du Kentucky juge normal d’en voir encore plusieurs semaines. Poursuivez l’aspiration.',
        'Si elles résistent plus de **4 semaines**, un deuxième traitement peut se justifier. La garantie court sur **un an** : nous revenons alors, après avoir identifié ce qui relance l’infestation (animal sans protection, rongeurs, chat errant, meuble remonté d’une cave).',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et professionnels d’Alfortville : traiter un bâtiment entier',
      intro: 'Dans une ville de grands immeubles et de locataires, les puces débordent parfois d’un seul logement. Chaque intervention comprend devis, rapport écrit et attestation.',
      items: [
        { t: 'Bailleurs sociaux et privés', x: 'Enquête sur l’origine dans les caves et les cours, désinsectisation des espaces partagés et des appartements concernés, articulation avec la dératisation.' },
        { t: 'Syndics de copropriété', x: 'Traitement des locaux communs et coordination avec les occupants concernés.' },
        { t: 'Propriétaires bailleurs', x: 'Intervention dans un appartement rendu par un occupant propriétaire d’un animal, avant la relocation, attestation à l’appui.' },
        { t: 'Métiers de l’animal et hébergements', x: 'Toilettage, pension, résidence hôtelière : programme d’entretien des sols et des tissus, chiffré sur mesure.' },
      ],
    },
    prevention: {
      titre: 'Alfortville : cinq réflexes pour ne plus revoir de puces',
      items: [
        { t: 'Protéger l’animal', x: 'Le produit recommandé par le vétérinaire, sans oublier les renouvellements.' },
        { t: 'Aspirer régulièrement', x: 'Sols, plinthes, canapé et couchette, pour retirer les œufs avant l’éclosion.' },
        { t: 'Laver le couchage', x: 'Panier et plaids de l’animal à 60 °C, régulièrement.' },
        { t: 'Contrôler ce qui remonte', x: 'Meuble ou tapis ressorti d’une cave ou d’un box : aspiration complète avant de le réinstaller.' },
        { t: 'Signaler les rongeurs', x: 'Toute trace dans les caves ou les cours se signale au bailleur ou au syndic.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Alfortville (94140) : une société de désinsectisation 7j/7',
      paras: [
        'Nourrisson constellé de boutons, aîné privé de sommeil, installation reportée : nous classons ces **urgences** en tête de liste, y compris le soir et le week-end.',
        'Une image par WhatsApp ou un coup de fil au **07 68 07 72 19**, et le tarif comme l’horaire vous sont donnés sur-le-champ. Votre **exterminateur de puces** quitte Saint-Maurice équipé du pulvérisateur et de l’appareil à vapeur, pour un traitement de tout le logement.',
      ],
    },
    mairieNote: 'Des puces venues de rongeurs ou de chats errants dans les parties communes ? À Alfortville, le premier destinataire du signalement est le **bailleur** ou le **syndic**. Pour un problème sur les quais, dans un square ou sur la voie publique, la **mairie** peut être alertée.',
  },
}

export default fiche
