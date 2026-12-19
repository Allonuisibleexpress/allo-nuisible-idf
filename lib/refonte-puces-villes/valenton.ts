// Puces à Valenton : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/valenton.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94074', 'Valenton')
const WIKI = wiki('Valenton', 'espaces verts, parc de la Plage bleue, quartiers, histoire, triage, Câble 1')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Logement social de la Lutèce face aux pelouses de la Plage bleue, pavillon du Coteau avec son carré de jardin, appartement neuf du Val Pompadour, maison ancienne près du centre : à Valenton, la puce a plus d’un chemin pour s’inviter. Nous repérons d’abord celui qu’elle a emprunté, puis nous traitons sols, tissus et panier en une seule visite.',
  societe: {
    titre: 'Société de désinsectisation à Valenton (94460) : une ville verte où la puce se cache surtout à l’intérieur',
    paras: [
      'Le chat se gratte : on court acheter une pipette. Geste utile, mais incomplet. Sur cent puces installées chez vous, cinq à peine (**5 %**) voyagent sur l’animal ; les quatre-vingt-quinze autres (**95 %**), encore à l’état d’œuf, de larve ou de cocon, occupent le sol, le canapé, la couverture du chien. Notre **société de désinsectisation** vise ce stock-là, celui que personne ne voit.',
      'Valenton, ce sont **14 406 habitants** sur **5,31 km²** (Insee), et environ **84 hectares** d’espaces verts publics selon Wikipédia, à commencer par le **parc départemental de la Plage bleue**. Autour, des quartiers très dissemblables : logements sociaux de la **Lutèce** et des **Polognes**, pavillons du **Coteau** et des **Tourelles**, immeubles du **centre** et du **Fonx**, constructions récentes du **Val Pompadour**, zone commerciale du **Champ-Saint-Julien**, et un triage ferroviaire qui subsiste sur la commune.',
      'Basés à **Saint-Maurice**, nos techniciens, tous titulaires du **Certibiocide**, sillonnent le Val-de-Marne chaque jour, soirées et week-ends inclus. Lorsqu’une souris ou un rat a introduit les puces, nous associons au traitement une intervention contre les [souris à Valenton](/souris/valenton) ou une [dératisation à Valenton](/deratisation/valenton). Et si l’insecte en cause se révèle être une punaise, voyez notre page [punaises de lit à Valenton](/punaises-de-lit/valenton).',
    ],
  },
  chiffres: [
    { valeur: '84 ha', texte: 'd’espaces verts publics sur les 531 hectares de la commune (Wikipédia) : de quoi promener les chiens, mais aussi offrir aux chats errants des recoins d’ombre où des puces peuvent survivre.', source: WIKI },
    { valeur: '2 711 hab/km²', texte: 'à Valenton (14 406 habitants sur 5,31 km², Insee) : une densité modérée, faite d’immeubles et de pavillons, avec des jardins où chats et chiens passent une partie de la journée.', source: GEO },
    { valeur: '25 œufs', texte: 'par jour : c’est la ponte d’une seule femelle de puce du chat, qui en laisse entre mille et deux mille avant de mourir. Une poignée de puces en septembre, un salon infesté en octobre.', source: WIKI_FELIS },
    { valeur: '10 %', texte: 'd’une population de puces se trouve à l’état de cocon, le stade qui peut patienter jusqu’à un an, contre 50 % d’œufs, 35 % de larves et 5 % d’adultes.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Valenton : Plage bleue, Val Pompadour, centre, nord ferroviaire et parcs',
    intro: 'Fonx, Centre-Ville, Lutèce, Coteau, Polognes, Tourelles, Champ-Saint-Julien, Val Pompadour : Wikipédia recense huit quartiers valentonnais. La puce, elle, se moque des panneaux ; seuls l’intéressent un chat ou un chien à suivre, un revêtement où pondre, une cave ou un coin de jardin pour s’abriter. Tour d’horizon de cinq secteurs que tout sépare.',
    zones: [
      {
        nom: 'La Lutèce, en lisière de la Plage bleue',
        texte: 'Composée surtout de logements sociaux, la **Lutèce** borde le **parc départemental de la Plage bleue**. Ce parc a une histoire singulière : terres maraîchères au début du XXe siècle, puis extraction de sablon, petits bassins alimentés par la nappe, baignade improvisée au milieu des années 1960, fermeture en 1979, et enfin création d’un parc paysager à partir de 1987, récompensé en 1993. Côté logements, les caves et locaux communs des immeubles peuvent accueillir des chats errants ou des rongeurs, qui laissent des puces près des appartements du bas (NPIC).',
        photo: photoVille('valenton', 'passerelle-plage-bleue.jpg', 'Longue passerelle en planches serpentant sur la pelouse de la Plage bleue, à Valenton', 'La **passerelle de bois de la Plage bleue** : sur la pelouse ensoleillée, les jeunes puces se dessèchent ; c’est dans les immeubles voisins que nous les traquons.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_d%C3%A9partemental_de_la_Plage-Bleue_12.jpg'),
      },
      {
        nom: 'Le Val Pompadour, quartier qui grandit au nord',
        texte: 'Côté valentonnais, le **Val Pompadour** est un quartier d’habitations, en expansion avec plus de **600 logements** créés selon Wikipédia, desservi depuis 2013 par la gare RER D de **Créteil-Pompadour**. Le secteur n’est pas neuf pour autant : il fait partie, avec les Vignes, des deux quartiers d’habitat individuel bâtis en **1936**, et il a été frappé par les bombardements de 1944. Dans un appartement neuf, sans ancien occupant, des piqûres renvoient à une autre source : animal adopté, meuble d’occasion, rongeur dans un local technique.',
        photo: photoVille('valenton', 'vue-aerienne-val-pompadour.jpg', 'Vue aérienne du nord de Valenton et du Val Pompadour', 'Le **nord de Valenton** vu du ciel, Val Pompadour en tête : dans un logement neuf, des puces signalent une source récente, pas un ancien locataire.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-de-Valenton-nord.jpg'),
      },
      {
        nom: 'Le Centre-Ville, le Fonx et le bâti ancien',
        texte: 'Le **Centre-Ville**, cœur de la commune, réunit commerces, logements et marché principal ; le **Fonx**, juste à côté, a lui aussi ses commerces et une école élémentaire. Valenton a été un village de vignerons, siège de deux seigneuries, avant de passer aux vergers, aux légumes et à l’élevage. La commune conserve des monuments, dont le château de la Tourelle, l’église Notre-Dame-de-l’Assomption et le **château de Valenton**. Dans une maison ancienne, les larves se logent entre les lattes du plancher et au pied des plinthes : le traitement anti-puces insiste sur ces interstices.',
        photo: photoVille('valenton', 'chateau-de-valenton.jpg', 'Le château de Valenton', 'Le **château de Valenton**, l’un des monuments de la commune : dans une maison ancienne, larves et cocons de puces se glissent dans les planchers.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Valenton_15.jpg'),
      },
      {
        nom: 'Le nord ferroviaire : Champ-Saint-Julien, triage et voies',
        texte: 'Au nord, la commune accueille un site de transport combiné rail-route et l’usine d’assainissement **Seine-Amont**, mise en service en 1987 ; Wikipédia recense **11 zones d’activités** sur le territoire. Le **Champ-Saint-Julien**, zone commerciale de moyennes surfaces, d’entreprises et de restaurants, jouxte le quartier Nord de Villeneuve-Saint-Georges, et un triage subsiste sur la commune. Talus, haies et friches le long des voies peuvent servir d’abri à des chats errants et à des rongeurs, deux porteurs possibles de puces. Pour un bureau ou un vestiaire touché, nous intervenons sur devis.',
        photo: photoVille('valenton', 'rue-saussaie-ban.jpg', 'Rue de la Saussaie-Ban à Valenton entre une haie taillée le long d’une voie ferrée et une bande de graminées', 'La **rue de la Saussaie-Ban**, le long d’une voie ferrée : haies et graminées des abords de voies peuvent abriter des animaux porteurs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saussaie_Ban_-_Valenton_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Les parcs de quartier, de Jacques-Duclos à la Libération',
        texte: 'La Plage bleue n’est pas le seul espace vert valentonnais : la commune compte aussi le **parc Jacques-Duclos**, avec sa prairie d’herbes hautes bordée de grands arbres, et le **parc de la Libération**. Pour un chien, une prairie en plein soleil reste peu favorable aux jeunes puces, que la chaleur directe dessèche ; l’ombre fraîche sous les arbres et l’herbe haute qui garde l’humidité leur conviennent mieux. Au retour de promenade, un coup de peigne sur le pelage, dehors, évite d’introduire des puces dans le salon.',
        photo: photoVille('valenton', 'prairie-parc-jacques-duclos.jpg', 'Prairie d’herbes hautes et rideau de grands arbres au parc Jacques-Duclos à Valenton', 'La **prairie du parc Jacques-Duclos** : herbe haute et ombre des arbres retiennent l’humidité que recherchent les jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Jacques_Duclos_Valenton_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Valenton : identifier chaque stade sur photo',
    intro: 'Minuscule et rapide, la puce se repère surtout à ce qu’elle laisse derrière elle. Rapprochez ces images de ce que vous apercevez sur le pelage, au bas d’une plinthe ou sur vos mollets. Un cliché envoyé par WhatsApp, et nous identifions l’insecte sans frais.',
    items: [
      {
        nom: 'L’adulte, brun, sans ailes, aplati',
        texte: 'Il mesure de **1 à 3 mm**, sa couleur tire sur le brun sombre et son corps, **aplati sur les côtés**, glisse entre les poils. Son arme : une détente qui le projette à 18 cm vers le haut, 33 cm vers l’avant. Sur un chien comme sur un chat, la puce féline domine, avec plus de **90 %** des spécimens récoltés. Les adultes ne pèsent que **5 %** de la colonie.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : à Valenton, c’est elle que l’on retrouve sur le chien du Coteau comme sur le chat de la Lutèce.' },
      },
      {
        nom: 'La larve, cachée dans le tapis',
        texte: 'Pâle, effilée, la larve ne vit pas sur l’animal : on la déniche au creux d’une moquette, sous un tapis, au fond d’un panier ou dans une rainure de parquet. Elle compose à peu près **35 %** d’une colonie. Un aspirateur aspire presque tous les œufs (**90 %**), mais il laisse sur place les trois quarts des larves au moins (seules **15 à 27 %** partent dans le sac). Le produit appliqué au sol comble cette lacune.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un logement valentonnais, elle se tient au sol, dans le tapis ou sous le lit.' },
      },
      {
        nom: 'Le cocon, le long de la plinthe',
        texte: 'Avant l’âge adulte, la larve tisse un **cocon** presque invisible, collé au pied d’un mur, dans un angle ou sous un meuble. Une fois formée, la puce sait y attendre son heure, jusqu’à une année entière (**12 mois**) dans une pièce fraîche. Ces cocons expliquent les quelques puces encore visibles pendant **deux semaines** environ après un traitement avec régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** le long d’une plinthe : dans un appartement de Valenton resté fermé, ils patientent jusqu’au retour des occupants.' },
      },
      {
        nom: 'Les piqûres, sur le bas des jambes',
        texte: 'Des points rouges serrés, qui grattent, et qui s’arrêtent à mi-mollet : normal, l’assaillant décolle du plancher. Un moustique ou une punaise de lit signe autrement son passage ([comment distinguer les trois](/blog/piqures-punaise-puce-ou-moustique-difference)). Rougeur qui enfle, bouton qui suppure ? Montrez-le à votre pharmacien ou à un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe : à Valenton comme ailleurs, elles se regroupent sur les chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Valenton au quotidien : pavillons du Coteau, logements sociaux, logements neufs et retour de vacances',
    paras: [
      'Sur le plateau, le **Coteau** aligne des pavillons et quelques immeubles ; les **Tourelles**, sur son flanc, forment un quartier pavillonnaire qui touche Villeneuve-Saint-Georges ; à l’est, les **Polognes** regroupent des logements sociaux. Côté maisons, la vie déborde sur le jardin : terrasse, potager, abri, niche. Les chats du voisinage y cherchent les recoins ombragés pour dormir et y laissent des œufs de puces que le chien de la maison rapporte à l’intérieur. Exposées au soleil, les jeunes puces se dessèchent (NPIC) : dégager le dessous d’une terrasse ou le pied d’une haie complète l’antiparasitaire.',
      'Dans les immeubles de la Lutèce ou des Polognes, le coupable loge parfois sous vos pieds : une souris au fond d’un box, un matou qui a élu domicile près des compteurs. Résultat, un locataire du rez-de-chaussée se gratte sans avoir jamais eu d’animal. Désinsectiser son seul appartement ne mène nulle part tant que le sous-sol fournit de nouvelles puces ; nous alertons donc l’organisme logeur et suggérons, si besoin, une [dératisation à Valenton](/deratisation/valenton) des espaces partagés. Fauteuil acheté en brocante, occupant précédent : d’autres hypothèses figurent dans [des puces dans une maison sans animal](/blog/puces-maison-sans-animal).',
      'Avec les ZAC du **Val Pompadour** et du Colombier, la commune prévoyait environ **700 logements** neufs, rapporte Wikipédia. Dans du neuf, la thèse du précédent locataire s’effondre d’emblée. À l’inverse, un appartement ancien resté sans occupant plusieurs semaines peut receler des cocons au creux de la moquette ; d’après les entomologistes du Kentucky, les adultes retardent alors leur sortie jusqu’à ce que quelqu’un emménage. Un mois d’août loin de Valenton produit le même effet : le salon pique dès la première soirée ([puces après les congés ou dans un appartement inoccupé](/blog/puces-retour-de-vacances-logement-vide)).',
      'Dernier facteur, le thermostat. Selon la chaleur et l’humidité, l’insecte met de **12 à 174 jours** à devenir adulte. L’été, Plage bleue et jardins du Coteau voient défiler les chiens ; l’hiver, le radiateur prend le relais et maintient le plancher à bonne température. Ainsi, une infestation repérée en novembre réclame une riposte immédiate, pas un rendez-vous au printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Valenton (94460) : comment se passe notre venue',
    etapes: [
      { t: 'Trois minutes au téléphone', x: 'Chien, chat ou ni l’un ni l’autre ? Arrivée récente, retour de congés, meuble chiné ? Vos réponses dessinent déjà la piste. Un cliché de la bestiole ou de vos boutons, et nous confirmons le diagnostic tout en chiffrant : **dès 120 € TTC** pour un appartement ; maison, boutique ou bureau sur devis ([nos prix pour les puces](/tarifs/puces)).' },
      { t: 'Une inspection méthodique', x: 'Premier arrêt, le coin où dort l’animal ; ensuite, ses itinéraires (fauteuil, tapis, jointures du plancher, bas des murs, dessous de lit). Au Coteau ou aux Tourelles, le technicien descend au garage ou au sous-sol et grimpe sous le toit ; à la Lutèce ou aux Polognes, il guette près des caves crottes et passages de rongeurs.' },
      { t: 'Produit, vapeur et coordination', x: 'Planchers, bas de murs et tissus reçoivent un **insecticide pro couplé à un régulateur de croissance**, lequel interdit aux œufs et aux larves de devenir adultes. Assises, coussins et panier passent ensuite sous la **vapeur sèche**. Chien et chat ne relèvent pas de notre métier : leur vétérinaire les protège, à une date calée sur la nôtre.' },
      { t: 'Quinze jours de vigilance', x: 'De jeunes puces quittent encore leurs cocons une quinzaine durant. Votre part : aspirateur tous les jours (ou tous les deux), aucun lavage détrempé, sac aussitôt descendu. Un mois plus tard, toujours des piqûres ? Le technicien repasse **si besoin**, sous **garantie d’un an** ; le document pour le propriétaire ou la copropriété vous est remis dès la première visite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Valenton (94460) : cinq cas que nous rencontrons',
    cas: [
      { t: 'Le chien du Coteau qui revient du jardin', x: 'Pipette appliquée le mois dernier, et des puces malgré tout : sous la terrasse, à l’ombre, les chats du quartier ont semé leurs œufs. Le vétérinaire revoit la protection du chien ; nous traitons la maison, puis montrons quels recoins dégager.' },
      { t: 'Un rez-de-chaussée de la Lutèce piqué sans animal', x: 'Aucun compagnon à quatre pattes, des chevilles couvertes chaque matin. Dans un immeuble avec caves, on soupçonne en premier une souris ou un matou au sous-sol. Nous désinsectisons l’appartement et transmettons nos observations à l’organisme logeur ; une action contre les [souris à Valenton](/souris/valenton) tarit ensuite la source.' },
      { t: 'Un appartement repris après un locataire qui avait un chat', x: 'Ménage fait, état des lieux signé, piqûres dès la première semaine : les cocons patientaient dans la moquette. Le traitement couvre tout le logement, et notre attestation appuie votre demande de prise en charge auprès du propriétaire.' },
      { t: 'Trois semaines d’absence aux Tourelles', x: 'Chat confié à une pension, maison close, et dès la première nuit les démangeaisons repartent. Les adultes déjà formés avaient simplement patienté. Chaque pièce que le chat habitait avant le départ est traitée, et nous laissons un calendrier d’aspiration.' },
      { t: 'Des puces dans un local d’entreprise', x: 'Vestiaire ou salle de pause d’une zone d’activités, salariés piqués aux chevilles, souris aperçues dans les réserves. Nous traitons les locaux sur devis et coordonnons une dératisation pour supprimer la source.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Valenton : locataire, propriétaire, bailleur, qui paie ?',
    paras: [
      'Deux textes encadrent la question. D’abord la loi du 6 juillet 1989, dont l’article 6 exige un logement remis sans nuisibles ni parasites ; ensuite les critères de décence rappelés par service-public.fr, parmi lesquels l’absence d’animaux nuisibles. Conséquence : des piqûres constatées à l’emménagement sont, en principe, l’affaire du **propriétaire**. Écrivez-lui sans tarder, photos datées en pièce jointe.',
      'Votre propre chat a amené les insectes après un an de bail ? La note vous revient alors, en règle générale. Autre configuration : une cave peuplée de souris, un local à vélos où dorment des matous. Ici, l’organisme **bailleur** ou le **syndic** doit agir, et ce poste figure, selon service-public.fr, au rang des **charges récupérables**.',
      'À la Lutèce comme aux Polognes, prévenez d’un même élan gardien, gestionnaire et voisins de cage : à quoi bon assainir un logement quand la cave continue d’en approvisionner d’autres ? Le document remis après notre passage mentionne les pièces visitées et la provenance supposée ([nuisibles en location ou en copropriété : qui règle la note](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget pour un traitement anti-puces en appartement à Valenton ?', a: 'Prévoyez **120 € TTC** au minimum pour un appartement ; l’estimation, offerte, précède toujours notre venue. Pavillon, invasion étendue, bureaux : montant établi sur devis, à partir de vos clichés ou d’un échange téléphonique ([grille tarifaire](/tarifs/puces)).' },
    { q: 'Pouvez-vous intervenir en urgence à Valenton un soir de semaine ?', a: 'Oui, en soirée aussi, au départ de notre base de Saint-Maurice. Bébé couvert de boutons, aïeul épuisé, cartons à déballer demain : mentionnez-le d’emblée, l’horaire proposé s’ajuste.' },
    { q: 'J’habite la Lutèce, en bordure de la Plage bleue : le parc peut-il amener des puces chez moi ?', a: 'Les vastes pelouses exposées au soleil conviennent mal aux jeunes puces. Dans un immeuble, l’infestation vient plus probablement d’un animal de la maison, d’un occupant précédent ou d’une souris en cave. Piqué sans animal ? Alertez l’organisme logeur et montrez-nous une photo.' },
    { q: 'Ma maison du Coteau a un jardin où passent les chats du voisinage : faut-il s’inquiéter ?', a: 'Un matou qui fait la sieste sous votre terrasse y sème des œufs ; votre chien ou votre chat les ramène ensuite au salon. Supprimez ces coins d’ombre humide et demandez au vétérinaire une protection adaptée pour votre propre animal.' },
    { q: 'Je viens d’emménager dans un logement neuf du Val Pompadour et je me fais piquer : d’où viennent les puces ?', a: 'Personne n’a vécu là avant vous, donc oubliez l’ancien locataire. Restent un animal arrivé récemment, un tapis ou un canapé de seconde main, une souris dans un local technique. Commencez par photographier l’insecte : il faut d’abord s’assurer que ce sont bien des puces.' },
    { q: 'Aux Polognes, j’ai des puces sans avoir d’animal : que faire ?', a: 'Regardez vers le bas : souris et chats errants installés en cave transportent des puces (NPIC). Prévenez l’organisme logeur par écrit, photos jointes. De notre côté, nous assainissons votre logement et consignons les indices relevés.' },
    { q: 'Ma maison ancienne du centre a de vieux planchers : sont-ils un problème ?', a: 'Ils ménagent aux larves et aux cocons des rainures que la brosse ne touche pas. Le traitement s’y attarde, ainsi qu’au bas des plinthes ; par la suite, glissez l’embout étroit de l’aspirateur le long de chaque jointure un jour sur deux.' },
    { q: 'Je promène mon chien au parc Jacques-Duclos ou à la Plage bleue : risque-t-il des puces ?', a: 'Faible sur une pelouse rase en plein soleil, plus réel dans l’herbe haute, sous les arbres ou au contact d’autres animaux. Antiparasitaire prescrit par le vétérinaire, peigne passé dehors au retour : cela limite nettement le risque.' },
    { q: 'Je travaille dans une zone d’activités de Valenton et des collègues sont piqués : que faire ?', a: 'Prévenez votre employeur. Des souris dans les réserves peuvent expliquer les puces (NPIC). Vestiaires, bureaux et salle de pause se traitent sur devis, avec une dératisation coordonnée si nécessaire.' },
    { q: 'Les voies ferrées près de chez moi peuvent-elles expliquer des puces dans ma maison ?', a: 'Pas en elles-mêmes. Mais un chat errant ou un rongeur abrité sur un talus peut s’approcher de votre jardin ou de votre sous-sol et y abandonner des puces. Bouchez l’accès au vide sanitaire et éclaircissez les zones d’ombre.' },
    { q: 'Le vétérinaire doit-il voir mon chien à la date de votre passage ?', a: 'Le même jour ou à 48 heures près. Un chien protégé qui s’allonge sur un tapis encore infesté se recharge ; une maison assainie où rentre un chien non protégé aussi. Le produit destiné à l’animal, c’est le vétérinaire qui le prescrit.' },
    { q: 'Combien de temps sortir après le traitement ?', a: 'Jusqu’au séchage complet des sols ; l’heure exacte, qui dépend du produit, vous est indiquée sur place. Emmenez vos animaux, bâchez l’aquarium en coupant le bulleur, et gardez les tout-petits loin du sol encore humide.' },
    { q: 'Pourquoi passer l’aspirateur chaque jour après votre visite ?', a: 'Durant une quinzaine, les derniers cocons se vident (université de Californie). Chaque passage ramasse ces retardataires ainsi que neuf œufs sur dix pris dans la moquette. Videz aussitôt le bac dans le conteneur de la rue.' },
    { q: 'Les puces peuvent-elles donner des vers ?', a: 'Par ricochet, oui : avaler une puce porteuse transmet le ténia **Dipylidium caninum**, ce qui arrive au chat qui se toilette, rarement à un enfant. Montrez l’animal au vétérinaire ; pour l’enfant, voyez un médecin ou un pharmacien. Sans puces, la chaîne est rompue.' },
    { q: 'Les puces meurent-elles en hiver ?', a: 'Pas sous un toit chauffé : le plancher reste tiède, et le développement (12 à 174 jours selon chaleur et humidité) suit son cours. Le gel ralentit les puces du jardin, pas celles du salon.' },
    { q: 'Encore quelques puces après le passage : est-ce un échec ?', a: 'Non. Ces rescapées sortent de cocons déjà tissés lors de notre visite, et les spécialistes du Kentucky admettent leur présence plusieurs semaines. Un mois après, si les piqûres continuent, rappelez-nous : nouveau passage si besoin, sous garantie d’un an.' },
    { q: 'Comment savoir si mes boutons sont des piqûres de puces ?', a: 'Des boutons groupés aux chevilles orientent vers la puce, sans le prouver. Piégez l’insecte sur un morceau de scotch et photographiez-le, ou répondez aux questions de [identifier un nuisible](/identifier-nuisible) : votre **exterminateur** choisira ensuite le bon traitement.' },
    { q: 'Les fumigènes du commerce suffisent-ils contre les puces ?', a: 'Non, et l’université du Kentucky ne les recommande pas contre cet insecte. Larves et cocons vivent au fond des rainures, sous les meubles et dans l’épaisseur des tissus : un traitement ciblé de ces zones les atteint directement.' },
    { q: 'Intervenez-vous contre les puces dans les communes voisines de Valenton ?', a: 'Oui, dans les communes limitrophes : [Villeneuve-Saint-Georges](/puces/villeneuve-saint-georges), [Créteil](/puces/creteil), [Choisy-le-Roi](/puces/choisy-le-roi) et [Limeil-Brévannes](/puces/limeil-brevannes), comme partout dans le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos envoyer pour un devis ?', a: 'Envoyez ce que vous avez : un insecte coincé sous du scotch, des boutons sur la jambe, le panier, le sol de la pièce principale. Précisez aussi le nombre de mètres carrés et si vous habitez le Coteau, la Lutèce ou le centre. WhatsApp ou **07 68 07 72 19** : chiffrage gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Se débarrasser des puces à Valenton (94460) : l’essentiel en sept lignes',
      points: [
        '**Budget** : 120 € TTC au minimum en appartement ; maisons et commerces sur devis ([grille](/tarifs/puces)).',
        '**Où frapper** : le plancher, qui abrite dix-neuf puces sur vingt, bien plus que le pelage.',
        '**D’où viennent-elles** : chat, chien, précédent locataire, congés, souris en cave, matous du voisinage, mobilier chiné.',
        '**Avec quoi** : un insecticide professionnel qui bloque la croissance des larves, complété par la vapeur sèche.',
        '**Et l’animal** : protégé par son vétérinaire, en parallèle.',
        '**Ensuite** : aspirateur quotidien quinze jours durant, retour si besoin, garantie d’un an.',
        '**Urgence** : sept jours sur sept, y compris en soirée ; nos véhicules banalisés partent de Saint-Maurice sur simple demande.',
      ],
    },
    barometre: 'Les données sur l’insecte citées ici (taille, saut, ponte, cycle, répartition des stades) proviennent toutes de sources publiques, énumérées en bas de page. Pour creuser le sujet : [les puces, tout savoir](/blog/puces-tout-savoir), ou notre [traitement contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Pour visualiser l’œuf, la larve, le cocon et l’adulte, et comprendre ce que chaque produit atteint, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; l’outil [identifier un nuisible](/identifier-nuisible) lève les derniers doutes sur l’insecte.',
    methodes: {
      titre: 'Valenton : nos méthodes pour l’élimination des puces',
      intro: 'L’œuf tombe, la larve se terre, le cocon s’accroche, l’adulte saute : à chacun sa parade.',
      items: [
        { t: 'Le produit à régulateur de croissance', x: 'Notre applicateur certifié le dépose au sol, au pied des murs, sur le rembourrage. Il abat l’adulte et condamne la génération suivante, jusque dans les recoins invisibles : la colonne vertébrale du traitement.' },
        { t: 'La vapeur sèche', x: 'Une buse brûlante, presque sans eau, pour assises, coussins et couverture du chien, sans le moindre produit.' },
        { t: 'L’aspirateur', x: 'Redoutable contre les œufs, médiocre contre les larves cramponnées aux fibres : un allié à utiliser avant et après, jamais un remède à lui seul.' },
        { t: 'La machine à 60 °C', x: 'La veille de notre venue, programme chaud pour linge de lit, plaids, housses et coussin de l’animal.' },
        { t: 'Le fumigène, à oublier', x: 'L’université du Kentucky le juge inadapté face aux puces : mieux vaut un traitement localisé des sols et des tissus.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Valenton',
      items: [
        { t: 'Un montant annoncé', x: '120 € TTC minimum en appartement ; pour les autres cas, chiffrage offert sur photo, toujours avant la visite.' },
        { t: 'Une enquête sur l’origine', x: 'Animal, occupant précédent, été loin de chez soi, souris, matou errant, mobilier chiné : sans la porte d’entrée, la rechute guette.' },
        { t: 'Un logement traité en entier', x: 'Toutes les pièces où l’animal circule, ses tissus, son panier, pas seulement la chambre où l’on se gratte.' },
        { t: 'La certification Certibiocide', x: 'Obligatoire pour manipuler ces produits, assortie de consignes précises pour bébés, chats, chiens et poissons.' },
        { t: 'Un passage discret', x: 'Sur simple demande, une voiture sans inscription se gare devant chez vous.' },
        { t: 'Un engagement écrit', x: 'Garantie d’un an, retour si besoin, attestation transmissible au propriétaire ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Valenton : préparer son logement contre les puces',
      faire: [
        'Aspirer **chaque recoin**, jointures et dessous de lits compris, puis descendre le **sac noué** au conteneur.',
        'Lancer une machine à **60 °C** : couverture de l’animal, linge de lit, housses amovibles.',
        'Caler chez le **vétérinaire** un rendez-vous proche de notre date.',
        'Ramasser ce qui encombre **le sol** : jouets, chaussures, sacs, cartons.',
        'Prendre en photo **l’insecte**, **vos boutons** ou le coin de l’animal.',
      ],
      eviter: [
        'Vider une **bombe insecticide** de supermarché.',
        'Passer une serpillière **détrempée** la veille.',
        'Déplacer le panier vers **une autre pièce**.',
        'Négliger **la protection de l’animal**.',
        'Entasser coussins et plaids contaminés **au sous-sol**.',
      ],
      note: 'Ni chien ni chat chez vous ? L’article [des puces dans une maison sans animal](/blog/puces-maison-sans-animal) recense les sources possibles ; envoyez-nous ensuite une image.',
    },
    tarifsIntro: 'Surface à couvrir, nombre de pièces habitées par l’animal, carrelage ou moquette : voilà ce qui fait varier le tarif d’un traitement anti-puces à Valenton. Vous le connaissez avant notre arrivée, par téléphone ou d’après vos photos.',
    garantie: {
      titre: 'Encore des puces après le traitement à Valenton : ce que couvre la garantie',
      paras: [
        'Une puce aperçue la semaine suivante ? Pas de panique. Ce sont des adultes nés de cocons qui existaient déjà, et l’université du Kentucky précise que quelques individus peuvent subsister des semaines durant. L’aspirateur reste votre meilleur réflexe.',
        'Un mois s’est écoulé et les piqûres persistent ? Un second traitement devient envisageable. Pendant un an, le technicien revient **si besoin**, après avoir identifié ce qui entretient l’infestation : animal non protégé, rongeur au sous-sol, chat errant, pièce oubliée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et entreprises de Valenton : traiter les puces à plus grande échelle',
      intro: 'Logements sociaux de la Lutèce et des Polognes, résidences du Val Pompadour, onze zones d’activités : une infestation peut toucher plusieurs logements ou plusieurs locaux. Rapport écrit à chaque visite.',
      items: [
        { t: 'Organismes HLM et copropriétés', x: 'Tour des caves et locaux à vélos, recherche de l’animal responsable, traitement des espaces collectifs, puis des appartements piqués, avec une dératisation en parallèle si des rongeurs sont en cause.' },
        { t: 'Entreprises', x: 'Vestiaires, bureaux, salle de pause : élimination des puces sur devis, adossée à une dératisation quand des rongeurs sont en cause.' },
        { t: 'Établissements d’hébergement', x: 'Résidences et lieux de soins : un passage organisé avec l’équipe de direction, pièce après pièce, sur devis.' },
        { t: 'Propriétaires qui louent', x: 'Traitement d’un logement libre entre deux baux quand le sortant avait un animal, certificat à l’appui.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter que les puces reviennent à Valenton',
      items: [
        { t: 'Un animal protégé', x: 'Antiparasitaire prescrit par le vétérinaire, renouvelé sans retard.' },
        { t: 'Un aspirateur actif', x: 'Sols, plinthes et canapé chaque semaine, embout étroit dans les rainures.' },
        { t: 'Un panier propre', x: 'Coussin et plaid de l’animal en machine chaude à intervalles réguliers.' },
        { t: 'Un jardin lumineux', x: 'Dessous de terrasse, pied de haie, arrière de l’abri dégagés : le soleil dessèche les jeunes puces.' },
        { t: 'Des caves surveillées', x: 'Crottes de souris dans un box ? Prévenez sans attendre le gestionnaire.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Valenton (94460) : joignables 7j/7',
      paras: [
        'Nouveau-né criblé de boutons, emménagement suspendu, grand-parent privé de sommeil : de telles **urgences** passent devant le reste de l’agenda, y compris le dimanche ou tard le soir.',
        'Décrivez la situation par WhatsApp, photo à l’appui, ou au **07 68 07 72 19** : tarif et rendez-vous vous sont donnés dans la conversation. Sur place, votre **exterminateur de puces** déballe pulvérisateur et générateur de vapeur, et le traitement de l’ensemble des pièces commence aussitôt.',
      ],
    },
    mairieNote: 'Vos puces descendent d’une cave à souris ou d’un local où campent des chats ? Adressez-vous en priorité à l’organisme **bailleur** ou au **syndic** de la résidence. S’il ne bouge pas et que l’hygiène du bâtiment se détériore, la commune de Valenton, compétente en matière de salubrité, peut prendre le dossier en main.',
  },
}

export default fiche
