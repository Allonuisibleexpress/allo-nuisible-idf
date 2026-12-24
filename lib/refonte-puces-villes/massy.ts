// Puces à Massy (91300), refonte du 24/12/2026. Fil de la page : départs et retours de voyage, le logement qui se réveille au retour.
// Faits : geo.api (91377), Insee RP 2023 (25 297 logements, 728 résidences secondaires et logements occasionnels, 1 041 vacants,
// 88,7 % d’appartements, 2 423 maisons, 40,3 % de ménages d’une personne, 14,0 % installés depuis moins de 2 ans, 2 760 logements d’une
// pièce contre 1 246 en 2012, 5 hôtels et 575 chambres), article Wikipédia (dossier derat-blocs). Limitrophe avec page puces : Palaiseau.
// Écartés : entreprises, personnes, tuilerie, quartier exact du mail de Vilmorin, travaux de la Tuilerie.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91377', 'Massy')
const WIKI_VILLE = wiki('Massy (Essonne)', 'gares, tramway T12, grand ensemble, relief, Bièvre, communes limitrophes')
const INSEE_MAS = { label: 'Insee, dossier complet, Massy (91377) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91377' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'La valise est encore dans l’entrée, les volets à demi levés, et vos chevilles vous démangent déjà. Rien n’a bougé chez vous pendant trois semaines, sauf que des puces y attendaient quelqu’un. À Massy, ville de gares et de départs, nous traitons ces logements qui se réveillent au retour, et nous vous aidons à préparer le prochain voyage.',
  societe: {
    titre: 'Société de désinsectisation à Massy (91300) : des puces au retour, un logement à reprendre en main',
    paras: [
      'On part facilement de Massy. Deux lignes de RER, une gare TGV ouverte en 1991, un tram-train vers Évry-Courcouronnes : Wikipédia en fait le second carrefour ferroviaire de la région hors de Paris. Pour les **51 729 habitants** de la commune, une semaine à Rennes ou un mois à Marseille commence au bout de la rue. Et pendant que la famille est loin, l’appartement reste fermé, tiède, silencieux.',
      'C’est là que la puce du chat montre son meilleur tour. Dans un foyer infesté, l’animal ne porte qu’environ **5 %** des puces ; les **95 %** restants sont des œufs, des larves et des cocons posés dans le logement (Wikipédia). Emmener le chat chez les grands-parents ne vide donc pas la maison. Certaines puces, déjà formées, patientent dans leur cocon et ne se montrent qu’une fois la maison de nouveau habitée.',
      'Notre **société de désinsectisation** part de Saint-Maurice, sept jours sur sept, soirs et week-ends compris, avec des techniciens titulaires du **Certibiocide**. Le chiffrage est gratuit et se fait sur photo, ce qui permet de nous écrire depuis le train du retour. Si vos boutons datent plutôt d’une nuit d’hôtel, regardez aussi notre page [punaises de lit à Massy](/punaises-de-lit/massy) : les deux insectes se traitent très différemment.',
    ],
  },
  chiffres: [
    { valeur: '728', texte: 'résidences secondaires et logements occasionnels recensés à Massy par l’Insee. Ce sont des adresses où l’on n’habite pas toute l’année : le chiffre parle de logements, pas de puces, mais il rappelle qu’une porte close pendant des semaines n’a rien d’exceptionnel ici.', source: INSEE_MAS },
    { valeur: '3 300', texte: 'ménages massicois avaient emménagé depuis moins de deux ans au recensement de 2023, soit 14,0 % du total. Reprendre un logement, c’est aussi reprendre ses sols, avec ce que l’animal du précédent occupant a pu y laisser.', source: INSEE_MAS },
    { valeur: '12 mois', texte: 'c’est le temps qu’une puce déjà formée peut passer à l’abri de son cocon quand il fait frais, selon l’université de Californie. Aucune absence ordinaire n’est assez longue pour compter sur leur départ.', source: UC_IPM_PUCES },
    { valeur: '12 à 174 jours', texte: 'séparent l’œuf de l’adulte, suivant la chaleur et l’humidité. Des œufs tombés la veille du départ peuvent donc avoir fait leur chemin avant la fin de vos congés d’été.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Massy (91300) : cinq secteurs, cinq façons de partir et de revenir',
    intro: 'Une tour de Massy-Opéra, un studio près du RER, un pavillon avec jardin : l’absence n’y a pas les mêmes effets. Voici ce que nous demandons et ce que nous regardons dans chaque secteur. Aucun de ces lieux n’est présenté comme infesté ; ils nous servent à parler de types de logements.',
    zones: [
      {
        nom: 'Autour des gares de Massy-Verrières et de Massy - Palaiseau',
        texte: 'La gare de **Massy-Verrières** remonte à 1854, celle de **Massy - Palaiseau** à 1883, et la gare TGV est venue s’y ajouter en 1991. Quand on vit près d’un quai, on peut partir le vendredi soir et rentrer le dimanche, ou louer pour une mission de quelques mois. Ces logements changent de rythme et parfois d’occupant. Nous posons alors une question précise : qui vivait là avant vous, et avec quel animal ? Un chat parti avec son maître n’emporte pas les cocons collés au bas du mur.',
        photo: photoVille('massy', 'gare-massy-verrieres.jpg', 'Panneau bleu Massy Verrières au premier plan, quai désert, voies et abris couverts de la gare', 'Un quai de **Massy-Verrières** : avant de le rejoindre avec vos bagages, dix minutes d’aspirateur sur les tapis valent mieux qu’une surprise au retour.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Massy_-_Verri%C3%A8res_Ligne_C-02.jpg'),
      },
      {
        nom: 'Massy-Opéra et les grands immeubles du plateau',
        texte: 'Le grand ensemble bâti sur le plateau, commun avec Antony, date du début des années 1960. En étage élevé, un appartement clos en juillet reste tiède jour et nuit : pour des larves cachées dans un tapis, la vie continue sans vous. Au retour, commencez par la pièce où dort l’animal, puis par le couloir. Si vous n’avez ni chien ni chat, parlez-en au voisin de palier et au gardien, car un local commun où circulent des rongeurs peut aussi être en cause ([dératisation à Massy](/deratisation/massy)).',
        photo: photoVille('massy', 'massy-opera.jpg', 'Façade claire d’un immeuble de grande hauteur aux petites fenêtres, balcons en pignon et arbre sans feuilles', 'Un immeuble de la **rue des États-Unis** : derrière une fenêtre fermée tout l’été, un tapis reste à bonne température pour des larves de puces.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_des_Etats-Unis_Massy.jpg'),
      },
      {
        nom: 'Les résidences récentes, du mail de Vilmorin aux studios',
        texte: 'Près de trois résidences principales sur dix ont été achevées entre 2006 et 2020 (**29,6 %** selon l’Insee), et la commune compte désormais **2 760** logements d’une seule pièce, contre 1 246 en 2012. Un sol neuf et lisse ne met personne à l’abri : dans un studio, le tapis, le canapé-lit et le panier du chat occupent le même espace que l’oreiller. L’avantage, c’est la surface. Peu de recoins, un plan de traitement court, et une préparation que l’on boucle en une soirée.',
        photo: photoVille('massy', 'mail-vilmorin.jpg', 'Allée piétonne entre une haie taillée, des massifs et des arbres en fleurs, immeubles en arrière-plan', 'Le **mail de Vilmorin** au printemps : dans une résidence récente aussi, l’animal rapporte ses puces par la porte, et le tapis les garde.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vilmorin_mail_Vilmorin_3.jpg'),
      },
      {
        nom: 'La coulée verte et les promenades du chien',
        texte: 'Chemin sablé, haies épaisses, jeux d’enfants : la **coulée verte** est de ces endroits où l’on sort le chien avant de charger la voiture. Le soleil dessèche les jeunes puces, si bien qu’une pelouse dégagée leur convient mal ; les pieds de haies ombragés et humides leur vont mieux (NPIC). Un chien peut en rapporter la veille d’un départ. S’il voyage avec vous, il les emmène ; s’il reste, il les dépose. Dans les deux cas, un mot au vétérinaire avant de partir peut vous éviter une rentrée à vous gratter.',
        photo: photoVille('massy', 'coulee-verte-jeux.jpg', 'Petite structure de jeux en bois sur un sol de copeaux, chemin clair et grande haie en automne', 'La **coulée verte** en automne : c’est l’ombre au pied des haies, plus que l’herbe au soleil, qui peut convenir à de jeunes puces.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coul%C3%A9e_verte_%C3%A0_Massy_partie_haute_Jeux_d%27enfants.jpg'),
      },
      {
        nom: 'Les pavillons, de la rue de Versailles aux hauteurs du sud-ouest',
        texte: 'Avec **2 423 maisons** pour 25 297 logements, l’habitat individuel massicois est minoritaire, mais il pose sa propre question : que se passe-t-il au jardin quand personne n’est là ? Un chat du quartier peut s’installer sous la terrasse, dans l’abri resté entrouvert ou sur le coussin du salon d’été. À votre retour, votre animal reprend sa place et récupère les puces du visiteur. En pavillon, l’inspection commence donc dehors, puis suit le trajet jusqu’au salon, à l’escalier et aux chambres.',
        photo: photoVille('massy', 'pavillon-meuliere.jpg', 'Maison en meulière à deux fenêtres rondes cerclées de brique, portillon noir et grands arbustes', 'Un pavillon en **meulière**, rue de Versailles : avant de fermer pour l’été, fermez aussi l’abri de jardin et rentrez les coussins.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pavillon_en_meuli%C3%A8re_rue_de_Versailles_%C3%A0_Massy.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ce qui attend derrière la porte : les quatre visages de la puce dans un logement de Massy',
    intro: 'Pendant vos vacances, l’infestation ne s’est pas arrêtée, elle a changé d’âge. Selon la durée de l’absence, vous ne retrouverez pas la même chose. Ces quatre photos vous aident à savoir où vous en êtes ; envoyez-nous la vôtre si vous hésitez.',
    items: [
      {
        nom: 'L’adulte qui saute dès le premier soir',
        texte: 'Brun foncé, sans ailes, long de **1 à 3 mm** et comprimé sur les côtés : c’est lui que l’on aperçoit sur une chaussette claire. Il saute jusqu’à 18 cm de haut et 33 cm de long, ce qui suffit pour passer du tapis à votre jambe. À lui seul, il pèse environ **5 %** d’une population de puces. Trois adultes sur la chaussette, ce n’est donc pas « trois puces dans l’appartement ». L’espèce, elle, varie peu : plus de **90 %** des puces relevées sur les chiens et les chats sont des puces du chat.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : à Massy comme ailleurs, c’est le seul stade que l’on remarque en posant ses valises.' },
      },
      {
        nom: 'La larve, restée au travail pendant l’absence',
        texte: 'Un petit ver pâle, sans pattes, qui fuit le regard dans l’épaisseur des fibres. Les larves représentent autour de **35 %** de l’effectif. Votre aspirateur en attrape peu : entre **15 et 27 %** de celles d’une moquette, alors qu’il enlève à peu près **90 %** des œufs. Voilà pourquoi un grand ménage de rentrée soulage sans régler l’affaire, et pourquoi notre produit contient un régulateur de croissance.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : elle n’a pas besoin que vous soyez là pour grandir dans un tapis massicois.' },
      },
      {
        nom: 'Le cocon, la salle d’attente',
        texte: 'C’est le stade qui explique les retours pénibles. À l’intérieur, la puce est prête. Si le logement est inoccupé, sa sortie peut être retardée jusqu’à l’arrivée d’habitants (université du Kentucky). Les cocons ne forment qu’environ **10 %** du total, mais ils peuvent livrer de nouveaux adultes plusieurs jours de suite. Ils se cachent le long des plinthes, sous un meuble bas, au fond d’un placard à chaussures.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au pied d’une plinthe : fermés pendant votre séjour, ils peuvent s’ouvrir quand la maison se remplit.' },
      },
      {
        nom: 'La piqûre, et la question du souvenir de voyage',
        texte: 'De petits boutons rouges rapprochés, au bas des jambes, dans les jours qui suivent le retour. Le doute est normal : moustiques de la côte, lit d’hôtel, ou salon ? Notez où vous étiez quand la démangeaison a commencé et qui, dans la famille, est touché. L’article [piqûre de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) compare les trois. En cas de réaction forte, voyez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **boutons groupés** sur la peau : s’ils apparaissent après votre retour à Massy, cherchez du côté du salon avant d’accuser les vacances.' },
      },
    ],
  },
  local: {
    titre: 'Avant, pendant, après : le calendrier d’un voyage quand on habite Massy avec un chat ou un chien',
    paras: [
      '**Quinze jours avant.** C’est le bon moment pour regarder. L’animal se gratte ? Passez un peigne fin dans son pelage et posez les débris sur un essuie-tout blanc. Si vous trouvez des puces, n’attendez pas la rentrée. Après un traitement, des adultes sortent encore durant environ deux semaines et il faut aspirer tous les jours ou tous les deux jours : quelqu’un doit donc être là. Traiter la veille d’un départ, puis fermer la porte, prive le traitement de cette seconde moitié du travail.',
      '**La veille.** Aspirez les tapis, le dessous du canapé et le coin où dort l’animal, puis jetez le sac dehors avant de donner le dernier tour de clé. Lavez son couchage à 60 °C. Ces gestes n’éliminent pas une infestation installée, mais l’aspirateur retire l’essentiel des œufs déposés dans une moquette. Si l’animal part en pension ou chez un proche, prévenez la personne qui l’accueille et demandez au vétérinaire quelle protection prévoir.',
      '**Pendant.** Votre voisine monte nourrir le chat ? Demandez-lui de vous signaler toute piqûre aux chevilles, même une seule. Un message reçu à mi-séjour nous laisse le temps de préparer le devis et de caler une date. Si le logement est vraiment vide, il ne se passera rien de visible, et c’est le piège : l’absence de signe ne prouve pas l’absence de puces. Notre article [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide) détaille ce sommeil trompeur.',
      '**Le jour du retour.** Entrez en chaussures fermées, chaussettes claires, et faites le tour des pièces avant d’y lâcher les enfants et le chien. Des points bruns sautent sur le tissu ? Laissez les bagages dans l’entrée ou la salle de bains, prenez une photo, aspirez sans attendre et sortez le sac. Ne videz pas une armoire entière sur le tapis du salon. Et si une bombe traîne dans un placard, qu’elle y reste : les fumigènes ne sont pas recommandés contre les puces par l’université du Kentucky.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Massy (91300) : quatre étapes, de votre message au dernier coup d’aspirateur',
    etapes: [
      { t: 'Raconter l’absence', x: 'Combien de temps le logement est-il resté fermé ? Où était l’animal ? Quelqu’un est-il passé ? Depuis quand êtes-vous rentré ? Ces quatre réponses, avec une photo sur WhatsApp ou un appel au **07 68 07 72 19**, orientent notre diagnostic. Pour un appartement, le traitement commence **dès 120 € TTC** ; pour une maison, nous établissons un devis gratuit ([tarifs puces](/tarifs/puces)).' },
      { t: 'Retrouver les lieux de sommeil', x: 'Sur place, nous cherchons où l’animal dormait avant le départ : panier, bord du lit, fauteuil, tapis au soleil. C’est là que les œufs sont tombés. Le technicien inspecte ensuite les fentes du parquet, les plinthes, les textiles, puis la cave ou les combles si l’animal y avait accès. Dans un foyer sans animal, il remonte vers l’ancien occupant, un meuble d’occasion ou des rongeurs.' },
      { t: 'Traiter toutes les pièces parcourues', x: 'Un **insecticide professionnel avec régulateur de croissance** est appliqué sur les sols et les textiles concernés : il vise les adultes et empêche les jeunes stades d’arriver à maturité. La **vapeur sèche** complète le travail sur le canapé, les coussins et la literie. En parallèle, votre vétérinaire s’occupe du chien ou du chat, car nous ne traitons pas les animaux.' },
      { t: 'Rester un peu chez soi', x: 'Les deux semaines suivantes comptent autant que la visite. Des puces achèvent de sortir : aspirez chaque jour ou un jour sur deux, videz l’appareil dehors, évitez de laver à grande eau les surfaces traitées. Si un nouveau voyage est prévu dans l’intervalle, dites-le-nous, et nous choisirons la date avec vous. Un second passage a lieu si besoin, dans le cadre de la garantie d’un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Massy (91300) : cinq retours types et ce que nous en ferions',
    cas: [
      { t: 'Situation type : trois semaines en août, chat compris', x: 'La famille part avec le chat, le deux-pièces reste clos. Au retour, tout le monde est piqué, y compris le chat. Notre lecture : l’infestation existait avant le départ, sous une forme discrète. Nous traiterions les deux pièces, le canapé et le coussin de transport, avec un rendez-vous vétérinaire à la même période.' },
      { t: 'Situation type : le chat resté seul, nourri par une voisine', x: 'Ici, l’animal n’a jamais quitté l’appartement. Il a continué à semer des œufs, à raison d’environ 25 par jour et par puce femelle. La voisine s’est fait piquer la première. Avant toute chose, prévenez-la, pour qu’elle surveille son propre tapis. Puis nous traitons votre logement, et nous regardons avec elle si le sien mérite une inspection.' },
      { t: 'Situation type : le studio pris pour une mission', x: 'Un salarié loue un meublé pour quelques mois. Pas d’animal, premières piqûres au bout de deux nuits. Le logement avait été vide entre deux locataires. Le bon réflexe est d’écrire au propriétaire avant de déballer, avec photos et date d’entrée. Un seul espace à traiter, mais tous ses textiles, du canapé-lit au rideau qui touche le sol.' },
      { t: 'Situation type : le pavillon rouvert à la Toussaint', x: 'Maison peu occupée depuis l’été, abri de jardin mal fermé, traces d’un chat inconnu sur les coussins de la terrasse. On traite l’intérieur selon ce que montre l’inspection, mais on condamne aussi l’accès à l’abri et on lave les coussins. Sans cela, le visiteur reviendrait, et ses puces avec lui.' },
      { t: 'Situation type : le chien rentré de pension', x: 'Le chien a passé dix jours en collectivité, la maison était saine. Il se gratte dans la voiture. Appelez le vétérinaire avant même d’arriver, cantonnez l’animal à une pièce facile à nettoyer et aspirez-la chaque jour. Pris à ce stade, le problème peut rester limité ; si des piqûres apparaissent chez vous, l’inspection du logement s’impose.' },
    ],
  },
  quiPaie: {
    titre: 'Puces au retour ou à l’entrée dans les lieux : qui règle le traitement à Massy ?',
    paras: [
      'Une date fait la différence : celle de l’apparition des puces. Dans un logement que vous venez de louer, la loi du 6 juillet 1989 veut que le bailleur remette un bien exempt de toute infestation d’espèces nuisibles et parasites, et service-public.fr inscrit l’absence de nuisibles parmi les critères du logement décent. Avec **59,7 %** de résidences principales occupées par des locataires (Insee), la question revient dans la commune à chaque remise de clés. Écrivez au propriétaire dès les premières piqûres, avec des photos datées.',
      'Au retour de vacances, dans un logement que vous occupez depuis longtemps avec un animal, l’origine se trouve en général chez vous, et la dépense aussi. Ne tirez pas de conclusion trop vite pour autant : si vous n’avez pas d’animal, si plusieurs voisins sont touchés, si des rongeurs circulent au sous-sol, la cause peut être commune. Dans ce cas, le syndic ou le bailleur doit être prévenu. La désinsectisation des parties communes compte parmi les charges que le propriétaire peut récupérer.',
      'En cas de désaccord, gardez les choses simples : un courrier daté, l’état des lieux, vos photos, notre attestation d’intervention. L’ADIL renseigne gratuitement les deux parties, et un conciliateur de justice peut aider à trouver un accord. Tant que la discussion dure, continuez à payer votre loyer. Notre article [qui paie en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie) reprend les cas un par un.',
    ],
  },
  faq: [
    { q: 'Nous rentrons ce soir à Massy et des puces sautent dans l’entrée : que faire avant de se coucher ?', a: 'Aspirez l’entrée, la chambre et le tour des lits, puis jetez le sac dans un conteneur extérieur. Dormez dans la pièce la moins touchée, lits écartés du mur, bagages fermés. Envoyez-nous une photo sans attendre : nous répondons aussi en soirée et le week-end.' },
    { q: 'L’appartement était vide, sans animal : de quoi ces puces ont-elles vécu ?', a: 'Elles n’avaient pas besoin de se nourrir de vous : une puce formée peut attendre dans son cocon, jusqu’à douze mois si l’endroit est frais (université de Californie). L’infestation ne date donc sans doute pas de votre première nuit : elle dormait, et votre arrivée l’a remise en marche.' },
    { q: 'Peut-on rapporter des puces dans une valise après un séjour ?', a: 'C’est possible si un textile a servi de couchage à un animal, mais ce n’est pas la première piste. La puce vit surtout là où dort un chien ou un chat. Pour un insecte qui voyage dans les bagages après une nuit d’hôtel, pensez plutôt à la punaise de lit et lisez [punaises de lit à Massy](/punaises-de-lit/massy).' },
    { q: 'Je pars dans trois jours et je viens de voir une puce : traitement avant ou après le voyage ?', a: 'Après, sauf si quelqu’un reste au logement pour aspirer pendant deux semaines. En attendant, faites voir l’animal au vétérinaire, passez l’aspirateur partout, lavez son couchage et sortez le sac. Appelez-nous dès maintenant malgré tout : nous fixons la date pour votre retour, et vous partez avec un devis en poche.' },
    { q: 'Mon chat reste à la maison pendant mes congés : que demander à la personne qui passe ?', a: 'Trois choses : aspirer le coin du chat à chaque visite, vous signaler la moindre piqûre aux chevilles, et vous envoyer une photo de tout insecte brun qui saute. Laissez-lui aussi les coordonnées de votre vétérinaire.' },
    { q: 'Combien coûte un traitement anti-puces à Massy ?', a: 'Pour un appartement, les prix commencent **dès 120 € TTC**. Une maison, un local ou une situation étendue font l’objet d’un devis gratuit, établi d’après vos photos et la surface. Le détail figure sur la page [prix du traitement des puces](/tarifs/puces).' },
    { q: 'Je vis dans une tour de Massy-Opéra sans animal et je suis piqué : d’où cela peut-il venir ?', a: 'De l’occupant précédent, d’un meuble récupéré ou d’un animal, rongeur compris, qui passe par les parties communes. Demandez à vos voisins de palier s’ils sont concernés et prévenez le gardien par écrit. Notre article [puces sans animal à la maison](/blog/puces-maison-sans-animal) propose un ordre de recherche.' },
    { q: 'Mon studio près de la gare n’a qu’un tapis : le jeter suffit-il ?', a: 'Non. Des œufs et des cocons se logent aussi sous les plinthes, dans le canapé-lit et dans les joints du sol. Jeter le tapis en le traînant dans le couloir risque même de semer des œufs jusqu’à l’ascenseur. Laissez-le en place, roulé si vous devez passer, jusqu’à l’inspection.' },
    { q: 'Faut-il baisser le chauffage pendant l’absence pour gêner les puces ?', a: 'Ce n’est pas une solution. Le froid ralentit leur développement, mais c’est justement au frais qu’une puce peut patienter le plus longtemps dans son cocon. Réglez votre chauffage pour vos économies et la protection du logement, pas contre les insectes.' },
    { q: 'Au bout de combien de semaines un logement fermé est-il débarrassé tout seul ?', a: 'Aucune durée de vacances ne le garantit. Le passage de l’œuf à l’adulte prend de 12 à 174 jours, et l’attente dans le cocon peut s’y ajouter. Comptez sur une inspection, pas sur le calendrier.' },
    { q: 'Pouvez-vous intervenir pendant que nous sommes encore en voyage ?', a: 'C’est à étudier au cas par cas, si une personne de confiance ouvre et reste joignable. Nous préférons toutefois votre présence dans les jours qui suivent, car l’aspirateur doit passer régulièrement pendant deux semaines. Dites-nous votre date de retour, nous proposerons un créneau adapté.' },
    { q: 'Le jardin de notre pavillon, au sud-ouest de Massy, peut-il héberger des puces pendant l’été ?', a: 'Une pelouse au soleil leur réussit mal. Vérifiez plutôt l’ombre : dessous de terrasse, abri entrouvert, pied de haie, coussins oubliés où un chat a pu dormir. Avant de partir, fermez, rangez et dégagez ces recoins.' },
    { q: 'Nous louons notre appartement à des voyageurs : que faire si l’un d’eux signale des piqûres ?', a: 'Demandez-lui une photo de l’insecte ou des boutons, suspendez l’arrivée suivante et faites inspecter. Puce, punaise ou moustique : la réponse change le traitement. Pour vos échanges avec le voyageur, conservez les messages et l’attestation que nous remettons après l’intervention.' },
    { q: 'Où dormir la nuit qui suit l’intervention ?', a: 'Chez vous, une fois les surfaces sèches et les pièces aérées, selon l’heure de retour donnée par le technicien. Enfants et animaux attendent eux aussi ce feu vert. Prévoyez de recouvrir l’aquarium et d’arrêter sa pompe pendant l’application.' },
    { q: 'Je vois encore des puces une semaine après le traitement : est-ce un échec ?', a: 'Non, c’est attendu. Des adultes sortent de cocons formés auparavant pendant environ deux semaines. Continuez l’aspirateur. Si l’activité dépasse quatre semaines, contactez-nous : un nouveau traitement peut alors être utile.' },
    { q: 'Une puce peut-elle transmettre un ver à mon chien ou à mon enfant ?', a: 'Oui pour l’animal, rarement pour l’enfant : le ténia Dipylidium caninum passe par une puce avalée. Le vétérinaire suit le chien ou le chat ; pour un enfant, demandez l’avis d’un médecin. Se débarrasser des puces du logement réduit cette exposition.' },
    { q: 'Le même produit peut-il traiter le chat et le tapis ?', a: 'Surtout pas. Ce que nous appliquons au sol n’est pas destiné à un animal, et inversement. Le choix, la dose et la fréquence pour le chat relèvent du vétérinaire. De notre côté, nous vous demandons simplement la date de son traitement pour coordonner la nôtre.' },
    { q: 'Quelles informations noter dans le train du retour pour gagner du temps ?', a: 'La surface, le type de sol de chaque pièce, le nombre de tapis, la durée de l’absence, l’endroit où l’animal a séjourné et l’heure à laquelle vous arrivez. Ajoutez une photo d’ensemble du salon si un proche peut la prendre. Avec cela, le devis est rapide à établir.' },
    { q: 'Traitez-vous aussi les hôtels et les résidences meublées de Massy ?', a: 'Oui, sur devis. Nous traitons la chambre concernée, ses textiles et, selon l’inspection, les espaces voisins. Un véhicule sans marquage est possible sur demande, et une attestation d’intervention est remise à l’exploitant.' },
    { q: 'Dans quelles communes autour de Massy vous déplacez-vous pour des puces ?', a: '[Palaiseau](/puces/palaiseau), limitrophe au sud-ouest, a sa propre page. Nous allons aussi à Igny, Verrières-le-Buisson, Champlan, Chilly-Mazarin et Wissous, comme dans le reste de l’[Essonne](/puces/essonne). Antony, au nord-est, dépend des [Hauts-de-Seine](/puces/hauts-de-seine), également desservis.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MAS, WIKI_VILLE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Massy (91300) : l’essentiel à lire sur le quai',
      points: [
        '**Le vide ne tue pas les puces** : elles peuvent attendre votre retour, enfermées dans leur cocon.',
        '**Le premier geste** : aspirer partout, sortir le sac, garder les bagages hors des chambres.',
        '**Dès 120 € TTC** pour un appartement, devis gratuit sur photo pour une maison ou un local.',
        '**L’animal chez le vétérinaire**, le logement avec nous, à des dates rapprochées.',
        '**Deux semaines de présence** après le traitement, pour passer l’aspirateur au bon rythme.',
        '**Garantie 1 an**, avec un second passage si besoin, et une attestation pour votre bailleur ou votre syndic.',
        '**Une urgence un dimanche soir de retour ?** Nous répondons sept jours sur sept.',
      ],
    },
    barometre: 'Chaque nombre de cette page a son origine : le recensement de l’Insee pour les logements de Massy, des universités américaines et Wikipédia pour la vie des puces. Aucun ne mesure une infestation locale. Pour suivre l’insecte semaine après semaine, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Un départ approche et vous n’êtes sûr de rien ? Commencez par nommer l’insecte avec notre outil [identifier un nuisible](/identifier-nuisible). La page [traitement des puces en Île-de-France](/services/puces) présente ensuite la méthode commune à toutes nos interventions.',
    methodes: {
      titre: 'Élimination des puces à Massy : ce que chaque moyen fait, et ce qu’il ne fait pas',
      intro: 'Au retour d’un voyage, on voudrait un geste unique et immédiat. Il n’existe pas : l’œuf, la larve, le cocon et l’adulte ne réagissent pas aux mêmes moyens. Voici le rôle de chacun, limites comprises.',
      items: [
        { t: 'Attendre', x: 'C’est la seule méthode qui ne fait rien, et parfois la plus tentante quand on repart bientôt. Un logement refermé conserve ses cocons.' },
        { t: 'Aspirer', x: 'Excellent sur les œufs, faible sur les larves, peu sûr contre un cocon bien collé à la plinthe. Indispensable avant et après le traitement, insuffisant seul.' },
        { t: 'Laver à 60 °C', x: 'Pour la couverture du panier, les plaids, les draps et le linge resté au sol. Transportez-le dans un sac fermé jusqu’à la machine, sans le secouer dans le couloir.' },
        { t: 'Appliquer un insecticide avec régulateur', x: 'C’est le cœur de notre traitement anti-puces : sols, bas de murs et textiles qui le permettent. Le régulateur de croissance s’adresse aux stades que l’on ne voit pas.' },
        { t: 'Passer la vapeur sèche', x: 'Réservée aux textiles : canapé, coussins, matelas. Elle prend le relais là où l’on se couche et où l’on pose le visage.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à notre société de désinsectisation quand on vit à Massy',
      items: [
        { t: 'Un devis à distance', x: 'Vous nous écrivez de l’autre bout du pays, avec des photos : le prix est connu avant que vous n’ayez remis la clé dans la serrure.' },
        { t: 'Des horaires de voyageurs', x: 'Soirs, samedis et dimanches font partie de nos créneaux habituels, puisque c’est là que l’on rentre chez soi.' },
        { t: 'Une date choisie avec vous', x: 'Nous tenons compte de vos prochains départs, parce que les deux semaines d’après demandent quelqu’un à la maison.' },
        { t: 'La cause recherchée', x: 'Animal, occupant d’avant, voisinage, rongeurs, coussin de jardin : un traitement sans explication laisse la porte ouverte.' },
        { t: 'Un métier encadré', x: 'Nos techniciens détiennent le Certibiocide, exigé pour manier les biocides professionnels, et vous expliquent les précautions à suivre.' },
        { t: 'Une trace écrite', x: 'L’attestation d’intervention sert au bailleur, au syndic ou à la prochaine personne qui louera le logement.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Massy : cinq gestes utiles, cinq à éviter',
      faire: [
        'Garder les **valises fermées** et surélevées, loin des tapis et des lits.',
        '**Aspirer lentement** les tapis, le canapé, le dessous des lits et le bord des plinthes.',
        'Sortir le **sac d’aspirateur** de l’immeuble dès la fin du ménage.',
        'Prendre **rendez-vous chez le vétérinaire**, même si l’animal ne se gratte pas.',
        '**Dégager le sol** : jouets, chaussures, paniers et câbles qui traînent.',
      ],
      eviter: [
        'Déclencher une **bombe ou un fumigène** en rentrant, puis ressortir dîner.',
        'Installer le chien dans une **chambre épargnée** jusque-là.',
        '**Secouer les plaids** au balcon ou dans la cage d’escalier.',
        'Repartir en se disant que les puces **mourront de faim**.',
        'Entasser le **linge des vacances** sur le tapis où l’on s’est fait piquer.',
      ],
      note: 'Sur place, le technicien aura besoin d’accéder aux plinthes et au dessous des meubles légers. Inutile de vider les placards hauts : la puce vit près du sol. Notre dossier [puces, tout savoir](/blog/puces-tout-savoir) vous occupera utilement en attendant.',
    },
    tarifsIntro: 'À Massy, le prix dépend de la surface, du nombre de pièces où l’animal dormait avant votre départ, des tapis et des textiles à traiter. Un appartement est traité à partir de 120 € TTC ; pour un pavillon, un hôtel ou un local, nous préparons un devis gratuit à partir de vos photos.',
    garantie: {
      titre: 'Garantie d’un an contre les puces à Massy : que se passe-t-il si vous repartez en voyage ?',
      paras: [
        'Notre garantie dure un an à compter du traitement et prévoit un nouveau passage si besoin. Repartir n’est pas interdit, mais essayez d’être présent les deux premières semaines. Si votre logement reste vide aussitôt après, des puces peuvent retarder leur sortie, et vous croiserez les dernières plus tard que prévu.',
        'À votre retour, faites la différence entre quelques adultes isolés et une activité qui dure. Au-delà de **quatre semaines**, l’université du Kentucky estime qu’un nouveau traitement peut être nécessaire. Appelez-nous avec les dates de votre absence, celle du dernier rendez-vous vétérinaire et une photo : nous saurons où reprendre.',
      ],
    },
    pros: {
      titre: 'Hôteliers, loueurs et gestionnaires de Massy : quand vos occupants ne restent que quelques nuits',
      intro: 'L’Insee recense **5 hôtels** et **575 chambres** dans la commune, auxquels s’ajoutent trois résidences de tourisme et assimilées (858 places). Là où les occupants se succèdent, le témoin des piqûres est parfois déjà reparti. Mieux vaut un signalement précis qu’un souvenir vague.',
      items: [
        { t: 'Hôtels', x: 'Notez la chambre, la date et l’endroit des boutons, conservez l’insecte sous un ruban adhésif, bloquez la chambre. Nous inspectons ses textiles et ses plinthes, puis traitons sur devis.' },
        { t: 'Résidences meublées', x: 'Un séjour avec animal vient de se terminer ? Faites aspirer à fond et regardez les bas de mur avant l’arrivée suivante. Au moindre doute, une photo suffit à commencer.' },
        { t: 'Bureaux', x: 'Une moquette de bureau peut recevoir des puces apportées par un chien ou par des rongeurs. Nous intervenons en dehors des heures d’occupation lorsque l’accès le permet.' },
        { t: 'Syndics et bailleurs', x: 'Quand plusieurs logements se plaignent, regroupez les signalements par étage. La carte des piqûres aide à décider entre un appartement isolé et une source dans les communs.' },
      ],
    },
    prevention: {
      titre: 'Prochain départ de Massy : cinq habitudes pour ne pas retrouver de puces',
      items: [
        { t: 'Un point vétérinaire avant l’été', x: 'La protection antiparasitaire doit couvrir le séjour entier, y compris en pension ou chez des amis qui ont eux-mêmes un animal.' },
        { t: 'Une liste collée sur la porte', x: 'Tapis aspirés, sac sorti, couchage lavé, abri de jardin fermé, coussins rentrés. Cinq lignes cochées en partant.' },
        { t: 'Un couchage de voyage à part', x: 'Réservez une couverture à l’animal pour les trajets et lavez-la dès l’arrivée, avant qu’elle ne touche le canapé.' },
        { t: 'Un retour en deux temps', x: 'Quelques minutes d’observation en chaussettes claires avant d’ouvrir les sacs, puis un passage d’aspirateur avant la première nuit.' },
        { t: 'Un œil sur les seconds logements', x: 'Maison de famille ou pied-à-terre peu occupé : aspirez en arrivant et en partant, surtout si un animal y vient.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Massy (91300) : on rentre, on est piqué, et demain on travaille',
      paras: [
        'Un retour gâché n’attend pas toujours le lundi. Un nourrisson piqué, une chambre inutilisable, un locataire qui arrive le lendemain : décrivez l’**urgence** en deux phrases et ajoutez une photo. Nous vous disons quoi faire pour la première nuit, puis nous convenons du premier créneau possible, soir et week-end compris.',
        'Un seul numéro, le **07 68 07 72 19**, pour l’appel comme pour WhatsApp. Notre **exterminateur** vient de Saint-Maurice avec le matériel pour les sols et la vapeur pour les textiles ; véhicule banalisé sur demande, si vous préférez que le palier reste en dehors de l’histoire.',
      ],
    },
    mairieNote: 'La mairie de Massy n’intervient pas dans votre salon : un logement privé relève de son occupant, du propriétaire ou du syndic. En revanche, un animal errant qui s’est installé dans le quartier pendant l’été peut lui être signalé, elle vous indiquera le bon interlocuteur.',
  },
}

export default fiche
