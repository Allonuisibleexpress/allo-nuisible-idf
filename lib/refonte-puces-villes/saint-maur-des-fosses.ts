// Puces à Saint-Maur-des-Fossés : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-maur-des-fosses.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94068', 'Saint-Maur-des-Fossés')
const WIKI_S = wiki('Saint-Maur-des-Fossés', 'boucle de la Marne, huit quartiers, deux codes postaux, logement en 2021, ponts, gares du RER A, abbaye, toponymie')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un logement sur trois est une maison à Saint-Maur-des-Fossés, presqu’île enserrée par la dernière boucle de la Marne. Chien qui rentre du jardin, chat qui passe ses nuits dehors, sous-sol frais où dort le panier, maison rachetée à des propriétaires qui avaient un animal : nous trouvons par où les puces sont entrées, puis nous traitons la maison du rez-de-jardin aux chambres.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Maur-des-Fossés (94100) : des puces de jardin, de sous-sol et de salon',
    paras: [
      'Saint-Maur compte **76 572 habitants** sur **11,26 km²** (Insee) et deux codes postaux : **94100** pour Saint-Maur proprement dit, **94210** pour **La Varenne-Saint-Hilaire**, ancien village distinct jusqu’en 1791. Toute la commune tient dans le dernier méandre de la Marne. D’après Wikipédia, **33,7 %** des logements étaient des maisons individuelles en 2021 : une proportion qui change la façon dont les puces arrivent et se répartissent.',
      'Dans une maison avec jardin, le chien ou le chat fait la navette entre dehors et dedans, et chaque passage peut ramener des puces. Mais c’est à l’intérieur que se joue l’infestation : environ **95 %** des puces d’un foyer vivent dans l’habitat, en œufs, larves et cocons, contre **5 %** sur l’animal (Wikipédia, puce du chat). C’est ce réservoir que notre **société de désinsectisation** traite, du sous-sol aux chambres, pendant que le vétérinaire soigne l’animal.',
      'Notre base de **Saint-Maurice** est voisine de la presqu’île : nos techniciens **Certibiocide** viennent 7 jours sur 7, en soirée et le week-end compris, à Saint-Maur comme à La Varenne. Si des rongeurs remontés des berges sont à l’origine des puces, nous nous en occupons aussi ([souris à Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), [dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses)). Des boutons qui ne ressemblent pas à des piqûres de puces ? Voyez aussi les [punaises de lit à Saint-Maur-des-Fossés](/punaises-de-lit/saint-maur-des-fosses).',
    ],
  },
  chiffres: [
    { valeur: '33,7 %', texte: 'des logements saint-mauriens étaient des maisons individuelles en 2021, d’après Wikipédia : jardins, terrasses et sous-sols ajoutent des cachettes que l’appartement ne connaît pas.', source: WIKI_S },
    { valeur: '6 803 hab/km²', texte: 'à Saint-Maur-des-Fossés (76 572 habitants sur 11,26 km²) : des rues de pavillons où les chats du voisinage passent d’un jardin à l’autre.', source: GEO },
    { valeur: '12 à 174 jours', texte: 'pour boucler le cycle de la puce, de l’œuf à l’adulte, selon la température et l’humidité : plus court dans une maison chauffée, plus long dans un garage froid.', source: WIKI_FELIS },
    { valeur: '18 cm', texte: 'de hauteur de saut pour une puce adulte, et 33 cm en longueur : de quoi atteindre les chevilles depuis le gazon ou le tapis du séjour.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Saint-Maur-des-Fossés : cinq « villages » de la presqu’île, cinq décors',
    intro: 'Saint-Maur se partage en **huit quartiers**, parfois appelés « villages » : **Vieux Saint-Maur**, **Saint-Maur-Créteil**, **le Parc**, **Adamville**, **Champignol**, **La Varenne**, **les Mûriers** et **La Pie**. Pour les puces, la différence se fait entre maison et immeuble, jardin et cour, berge et centre commerçant : voici ce que nous regardons dans cinq d’entre eux.',
    zones: [
      {
        nom: 'Les vestiges de l’abbaye et la place d’Armes',
        texte: 'Fondée en **639** sous le nom de Saint-Pierre du Fossé (le « fossé » désignant la pente raide vers la Marne), l’abbaye prit le nom de Saint-Maur-des-Fossés après avoir recueilli les reliques du saint, et le transmit à la ville. Ses vestiges se trouvent dans le **Vieux Saint-Maur**, autour de la **place d’Armes**, l’ancien carrefour à l’Avoine. Dans ce quartier historique, nous suivons deux pistes : l’animal de la maison, et les rongeurs qui remontent du bas de la pente vers les sous-sols.',
        photo: photoVille('saint-maur-des-fosses', 'abbaye-vieux-saint-maur.jpg', 'Pans de murs et arcades, vestiges de l’ancienne abbaye de Saint-Maur', 'Les **vestiges de l’abbaye** du Vieux Saint-Maur : sur ce versant tourné vers la Marne, les caves sont à inspecter quand des puces apparaissent sans animal.', 'Melusane', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Abbaye_de_Saint-Maur-des-Foss%C3%A9s.jpg'),
      },
      {
        nom: 'Adamville : mairie, théâtre et immeubles à commerces',
        texte: 'La **place d’Adamville-Kennedy** concentre la mairie, le théâtre, le conservatoire, la bibliothèque et le cinéma **Le Lido**. Autour, commerces et logements partagent caves, cours et réseaux. C’est dans ce type d’immeuble qu’un logement bas peut être piqué sans chien ni chat : une souris ou un rat installé au sous-sol suffit à y apporter des puces (NPIC). Dans les étages, on pense d’abord à l’animal ou à l’ancien occupant.',
        photo: photoVille('saint-maur-des-fosses', 'adamville-cinema-lido.jpg', 'Façade du cinéma Le Lido dans le quartier d’Adamville', 'Le **cinéma Le Lido**, à Adamville : dans les immeubles à commerces du quartier, caves et cours partagées sont à vérifier quand le rez-de-chaussée est piqué.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Lido_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-23_-_2.jpg'),
      },
      {
        nom: 'Le Parc de Saint-Maur, du stade Chéron aux places plantées',
        texte: 'Autour de la gare du **Parc de Saint-Maur**, le quartier réunit le **stade Adolphe-Chéron**, le centre sportif Brossolette et deux places au nom d’arbres, la **place des Marronniers** et la **place des Tilleuls**. Pour un chien du secteur, c’est un parcours de promenade tout trouvé. Les grandes surfaces engazonnées et ensoleillées conviennent mal aux jeunes puces ; les pieds d’arbres, les haies et les talus à l’ombre conviennent mieux. Au retour, paillasson et panier recueillent les œufs.',
        photo: photoVille('saint-maur-des-fosses', 'stade-adolphe-cheron.jpg', 'Tribune couverte du stade Adolphe-Chéron derrière une clôture', 'Le **stade Adolphe-Chéron**, au Parc de Saint-Maur : le gazon en plein soleil est peu propice aux puces, l’ombre des haies voisines davantage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Stade_Adolphe_Ch%C3%A9ron_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_3.jpg'),
      },
      {
        nom: 'Champignol, son quai et sa gare du RER A',
        texte: 'Côté Champigny, **Champignol** s’organise autour de la gare **Saint-Maur-Champigny**, appelée à devenir Saint-Maur-Champignol. Le long du **quai de Champignol**, la Marne déborde parfois sur les pelouses. Quand l’eau monte, les rongeurs des berges cherchent refuge plus haut, vers les jardins, les soupiraux et les garages, et ils transportent des puces. Près du quai, nous inspectons donc aussi le sous-sol et les abords.',
        photo: photoVille('saint-maur-des-fosses', 'quai-de-champignol.jpg', 'Pelouses du quai de Champignol bordées par la Marne en hautes eaux', 'Le **quai de Champignol** quand la Marne monte : les rongeurs chassés des berges peuvent porter leurs puces jusqu’aux sous-sols des maisons voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Quai_Champignol_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'De la place du Marché à la place des Molènes : le Saint-Maur des jardins',
        texte: 'La **Varenne**, avec sa gare La Varenne-Chennevières et sa **place du Marché**, et **les Mûriers**, autour de la **place des Molènes**, forment l’est de la boucle, sous le code postal **94210**. Le hameau de Saint-Hilaire y occupait autrefois la plaine de la Varenne ; au XIXe siècle, le chemin de fer et les lotissements ont remplacé bois et champs. Maisons, jardins, terrasses, abris : chaque recoin ombragé peut accueillir un chat du voisinage, et avec lui des œufs de puces.',
        photo: photoVille('saint-maur-des-fosses', 'rue-des-pavillons.jpg', 'Maisons alignées le long d’une rue résidentielle de Saint-Maur', 'Une **rue de pavillons** saint-maurienne : derrière les clôtures, terrasses, haies et abris offrent aux chats du quartier des coins d’ombre où tombent les œufs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pavillons_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-03-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Saint-Maur-des-Fossés : quatre images pour savoir à quoi vous avez affaire',
    intro: 'Animal qui se gratte, boutons aux chevilles après le jardin : comparez avec ces photos. Pour lever le doute, envoyez-nous la vôtre par WhatsApp : nous identifions l’insecte sans frais.',
    items: [
      {
        nom: 'La puce adulte : petite, plate et sauteuse',
        texte: 'Longue de **1 à 3 mm**, brun foncé, sans ailes, elle a le corps **aplati sur les côtés**. Neuf puces sur dix au moins, sur un chien comme sur un chat, sont des **puces du chat** (plus de **90 %**). Les adultes ne pèsent que **5 %** d’une population : si vous en voyez sur le chien, la maison en abrite bien davantage sous d’autres formes.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : celle que le chien saint-maurien rapporte du jardin, même sans chat à la maison.' },
      },
      {
        nom: 'La larve : sous le tapis et dans les recoins du sous-sol',
        texte: 'Blanche, allongée, **sans pattes**, la larve reste au sol, à l’abri : franges des tapis, joints du parquet, couverture de la niche, coin du garage où dort le chien. Elle forme **35 %** d’une population. Sur une moquette, l’aspirateur emporte près de **90 %** des œufs, mais les larves ne partent qu’à raison de **15 à 27 %** : le régulateur de croissance prend le relais.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison de Saint-Maur, elle se loge dans le tapis du séjour ou la couverture du chien au sous-sol.' },
      },
      {
        nom: 'Le cocon : discret et patient',
        texte: 'Avant de devenir adulte, la larve se protège dans un **cocon**, contre les plinthes, sous les meubles ou dans un recoin du sous-sol. Par temps frais, l’adulte formé peut y patienter **jusqu’à 12 mois** (université de Californie). D’où les puces qui sautent encore pendant environ deux semaines après le traitement : elles sortent de cocons formés avant notre venue.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** le long d’une plinthe : dans un sous-sol saint-maurien resté frais, ils peuvent patienter des mois.' },
      },
      {
        nom: 'Les piqûres : la marque du jardin et du séjour',
        texte: 'Des boutons rouges en petits groupes, qui démangent, sur les chevilles et les mollets : la hauteur que la puce atteint d’un bond depuis le sol. Pour ne pas confondre avec un moustique ou une punaise, voyez [les différences entre les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) ; en cas de réaction importante, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées sur le bas des jambes, souvenir d’un jardin ou d’un tapis infesté.' },
      },
    ],
  },
  local: {
    titre: 'Saint-Maur-des-Fossés au quotidien : jardins, berges, sous-sols et maisons qui changent de mains',
    paras: [
      'Le jardin, d’abord. Un tiers des logements sont des maisons, et avec elles viennent jardins et terrasses ; les chats du voisinage y circulent librement d’une clôture à l’autre. Ils se couchent sous les terrasses, derrière les abris, au pied des haies, et y laissent des œufs de puces. Le NPIC le rappelle : le soleil dessèche les jeunes puces, si bien qu’une pelouse dégagée leur convient mal, alors que les coins ombragés et humides leur conviennent bien. Le chien s’y charge avant de rentrer.',
      'La Marne, ensuite. Elle entoure la presqu’île, et ses berges, son chemin de halage et sa promenade des Anglais (l’ancien quai Saint-Hilaire) attirent les promeneurs de chiens. Rongeurs et animaux sauvages peuvent porter des puces (NPIC), et les talus ombragés du bord de l’eau leur offrent un abri. Si l’antiparasitaire du chien a été oublié, la maison se charge d’œufs, et il faut traiter les deux pour se débarrasser des puces.',
      'Le sous-sol, enfin. Dans une maison, garage, buanderie ou cave servent à tout : on y installe le panier du chien l’hiver, on y range les coussins du salon de jardin. Au frais, une puce formée peut attendre jusqu’à 12 mois dans son cocon (université de Californie), et le cycle complet s’étire de **12 à 174 jours**, au gré de la chaleur et de l’humidité. Un sous-sol oublié peut relancer l’infestation des mois plus tard.',
      'Reste la vie des maisons. En 2021, **6,1 %** des logements de la ville étaient vacants (Wikipédia) ; une maison vendue ou louée reste parfois vide entre deux occupants. Dans un logement inoccupé, la sortie des puces peut attendre l’arrivée des nouveaux habitants (université du Kentucky). Si un animal y vivait, aspirez tout avant d’installer les meubles ([puces dans un logement vide ou au retour de vacances](/blog/puces-retour-de-vacances-logement-vide)).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Saint-Maur-des-Fossés (94100) : notre passage, étape par étape',
    etapes: [
      { t: 'Le diagnostic au téléphone', x: 'Avez-vous un chien, un chat, et sort-il au jardin ? La maison était-elle fermée cet été ? Venez-vous d’emménager ? Avez-vous rapporté un meuble d’occasion ? Ces réponses, plus un cliché de l’insecte ou des boutons, suffisent pour confirmer le diagnostic et chiffrer : **dès 120 € TTC** pour un appartement ; une maison fait l’objet d’un devis ([tarifs du traitement des puces](/tarifs/puces)).' },
      { t: 'La visite de la maison', x: 'Le technicien commence là où dort l’animal, puis suit ses trajets : séjour, canapé, tapis, chambres, escalier, joints du parquet, plinthes. Il descend au sous-sol, au garage et à la cave, et repère au jardin les recoins où se couchent les chats. En appartement, il contrôle les abords des caves quand le logement est bas.' },
      { t: 'Le traitement des sols et des tissus', x: 'Pulvérisation d’un **insecticide professionnel avec régulateur de croissance** sur tous les sols concernés, le long des plinthes, dans le sous-sol et sur les textiles d’ameublement ; **vapeur sèche** sur les assises, les coussins et le panier. L’animal est soigné par votre vétérinaire, pas par nous : nous calons notre venue sur son rendez-vous.' },
      { t: 'Après le passage', x: 'Une quinzaine de jours durant, de nouveaux adultes quittent leurs cocons. Un coup d’aspirateur quotidien, ou au moins un jour sur deux, sous-sol inclus, avec le sac vidé à l’extérieur. Pas de lavage des sols à grande eau. Des puces toujours présentes **au bout de 4 semaines** justifient parfois un nouveau traitement : la **garantie 1 an** couvre alors notre retour, **si besoin**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Saint-Maur-des-Fossés (94100) : cinq histoires de la boucle',
    cas: [
      { t: 'La maison achetée à des propriétaires qui avaient un chien', x: 'Signature, déménagement, et des piqûres dès la première semaine dans une maison vide d’animaux. Les anciens propriétaires avaient un chien ; les cocons attendaient dans le parquet du séjour et sous l’escalier. Nous traitons tous les niveaux, sous-sol compris. Propriétaire, vous réglez le traitement : d’où l’intérêt de demander, avant l’achat, si un animal vivait sur place.' },
      { t: 'Le chien qui dort au sous-sol', x: 'L’hiver, le panier descend au garage ou à la buanderie. Au printemps, la famille est piquée dans le séjour : les puces se sont multipliées en bas sans que personne ne les voie, puis sont montées. Nous traitons le sous-sol, l’escalier et chaque pièce où il passe ; le vétérinaire soigne le chien.' },
      { t: 'Le chat qui chasse dans les jardins', x: 'Il sort la nuit, croise les chats du voisinage, chasse sous les haies et rentre au matin sur le lit. Malgré un traitement donné de temps en temps, les puces reviennent. Nous traitons la maison, puis nous conseillons de régulariser l’antiparasitaire avec le vétérinaire et de dégager les recoins du jardin où il se couche.' },
      { t: 'Le rez-de-chaussée près de la gare de Saint-Maur-Créteil', x: 'Un appartement sans animal dans un immeuble du sud de la ville, des piqûres aux chevilles. Nous cherchons des traces de rongeurs dans les caves et les locaux communs. Le logement est traité, et le syndic ou le bailleur reçoit nos constats pour faire intervenir sur les parties communes, avec si besoin une lutte contre les [souris à Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses).' },
      { t: 'La maison rouverte après deux mois d’été', x: 'Chien en pension, maison fermée de juillet à fin août, et un premier soir de retour sous les piqûres. Les puces formées étaient restées au cocon pendant l’absence ; le passage des occupants les a réveillées. Nous traitons toutes les pièces où le chien vivait avant le départ, sous-sol compris.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Saint-Maur-des-Fossés : propriétaire, locataire, syndic, qui règle la facture ?',
    paras: [
      'Dans une ville où un logement sur trois est une maison, le cas le plus simple est celui du propriétaire occupant : le traitement de sa maison est à sa charge, y compris lorsqu’il hérite des puces des occupants précédents. Pour un locataire, la loi du 6 juillet 1989 (article 6) impose au bailleur un logement remis sans **aucune infestation d’espèces nuisibles ni de parasites**, et le logement décent exclut les animaux nuisibles (service-public.fr).',
      'Des piqûres dès l’emménagement dans une maison ou un appartement loué, quand l’occupant précédent avait un animal ou que le logement est resté vide, engagent donc en principe le **propriétaire**. Prévenez-le par écrit, photos et date d’entrée à l’appui. Si vos propres animaux ont apporté les puces en cours de bail, la facture vous revient en général.',
      'En immeuble, à Saint-Maur-Créteil comme à Adamville, une source située dans les caves ou les cours relève du **syndic** ou du bailleur, qui fait traiter les parties communes ; le coût de cette désinsectisation peut ensuite être réparti sur les loyers au titre des **charges récupérables**. Notre attestation détaille les pièces traitées et l’origine probable ([nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-puces pour une maison à Saint-Maur ?', a: 'Pour une maison, le prix dépend du nombre de niveaux, de la surface et du sous-sol : il est fixé sur devis gratuit. Pour un appartement, le traitement commence à **120 € TTC** ([prix du traitement des puces](/tarifs/puces)).' },
    { q: 'Intervenez-vous aussi à La Varenne-Saint-Hilaire (94210) ?', a: 'Oui : La Varenne fait partie de Saint-Maur-des-Fossés : même équipe, mêmes prix, même garantie, des Mûriers à la place du Marché.' },
    { q: 'Pouvez-vous venir en urgence un dimanche à Saint-Maur ?', a: 'Oui, tous les jours, soirées et week-ends compris : notre base de Saint-Maurice est voisine de la presqu’île. Précisez dès l’appel s’il y a un nourrisson, une personne fragile ou un déménagement imminent.' },
    { q: 'Mon chien se promène tous les jours sur le chemin de halage : faut-il craindre les puces ?', a: 'Le risque existe surtout dans les talus ombragés et humides, où passent rongeurs et animaux sauvages porteurs de puces. Un antiparasitaire renouvelé à temps, choisi avec le vétérinaire, reste la protection de base.' },
    { q: 'Les chats du voisinage dorment sous notre terrasse : peuvent-ils infester la maison ?', a: 'Oui. Ils y laissent des œufs, que votre chien ou votre chat ramasse et rapporte à l’intérieur. Fermez ou dégagez le dessous de la terrasse, faites entrer la lumière, rentrez les vieux coussins : un coin sec et ensoleillé convient mal aux jeunes puces.' },
    { q: 'Notre chien dort au garage l’hiver : faut-il traiter le sous-sol ?', a: 'Oui : c’est là que les puces se multiplient sans être vues. Au frais, une puce formée peut rester jusqu’à 12 mois dans son cocon. Nous traitons le garage, la buanderie et l’escalier en plus des pièces de vie.' },
    { q: 'Nous venons d’acheter une maison à Saint-Maur et nous sommes piqués : qui paie ?', a: 'Propriétaires, vous prenez en charge le traitement, même si les puces viennent de l’animal des vendeurs. Les cocons laissés dans le parquet attendaient de nouveaux occupants. Nous traitons tous les niveaux et vous remettons une attestation pour votre dossier.' },
    { q: 'Près du quai de Champignol, la Marne en crue peut-elle nous amener des puces ?', a: 'Indirectement : quand l’eau monte, les rongeurs des berges cherchent refuge vers les jardins, les soupiraux et les garages, et ils portent des puces. Si des traces de rats ou de souris accompagnent les piqûres, une [dératisation à Saint-Maur-des-Fossés](/deratisation/saint-maur-des-fosses) complète notre traitement.' },
    { q: 'J’habite un immeuble près de la gare de Saint-Maur-Créteil, sans animal : d’où viennent ces piqûres ?', a: 'Trois pistes : un ancien occupant qui avait un animal, un meuble ou un tapis d’occasion, ou des rongeurs dans les caves. Prévenez le syndic ou le bailleur par écrit et envoyez-nous une photo ; le blog en parle dans [puces à la maison sans animal](/blog/puces-maison-sans-animal).' },
    { q: 'Les coussins du salon de jardin peuvent-ils garder des puces ?', a: 'Oui, surtout s’ils restent dehors ou dans un abri où un chat a dormi. Lavez les housses à 60 °C, laissez sécher les mousses au soleil et ne les rangez pas au sous-sol sans les avoir nettoyées : les puces y poursuivraient leur cycle.' },
    { q: 'Traitez-vous aussi le jardin ?', a: 'Notre traitement porte sur la maison : sols, textiles, sous-sol, garage. Dehors, l’essentiel consiste à rendre les recoins moins accueillants : dégager le dessous des terrasses, tailler le pied des haies, laisser entrer le soleil, qui dessèche les jeunes puces.' },
    { q: 'Pourquoi les puces semblent-elles revenir dix jours après votre passage ?', a: 'Ce sont des adultes qui sortent de cocons formés avant le traitement : l’émergence dure environ deux semaines (université de Californie). Continuez d’aspirer. Si les piqûres durent au-delà de 4 semaines, rappelez-nous.' },
    { q: 'Le chien et le chat doivent-ils quitter la maison pendant le traitement ?', a: 'Oui, ils sortent pendant l’application et ne rentrent qu’après le séchage des sols, à l’horaire fixé par le technicien. Prévoyez une solution pour eux pendant ce temps (jardin clos, promenade, proche), et pensez à couvrir l’aquarium.' },
    { q: 'Un robot aspirateur suffit-il après le traitement ?', a: 'Il aide sur les grandes surfaces, mais il passe mal le long des plinthes, dans les angles et les joints du parquet, là où se cachent larves et cocons. Complétez avec un aspirateur classique muni d’un embout fin, et videz le bac dans une poubelle extérieure.' },
    { q: 'Mon enfant joue dans le jardin et rentre couvert de piqûres : que faire ?', a: 'Côté santé, consultez un médecin ou un pharmacien. Pour la source, cherchez les recoins ombragés où se couchent les animaux, et faites traiter la maison si des puces y sont entrées.' },
    { q: 'Mon chat peut-il attraper des vers à cause des puces ?', a: 'Oui : le ténia **Dipylidium caninum** se transmet quand l’animal avale une puce en faisant sa toilette, et plus rarement à un enfant. Votre vétérinaire saura le traiter ; de notre côté, éliminer les puces de la maison coupe la transmission.' },
    { q: 'Les puces sont-elles plus actives en été dans les maisons saint-mauriennes ?', a: 'Dehors, la belle saison leur est plus favorable, et les animaux passent plus de temps au jardin. Mais dans une maison chauffée, le cycle continue l’hiver : une infestation de novembre se traite comme une infestation de juillet, sous-sol compris.' },
    { q: 'Votre véhicule est-il reconnaissable devant chez nous ?', a: 'Sur demande, notre technicien vient en véhicule banalisé. L’attestation n’est remise qu’à vous, et à votre bailleur ou syndic si vous le souhaitez.' },
    { q: 'Intervenez-vous contre les puces autour de Saint-Maur ?', a: 'Oui, dans toutes les communes qui bordent la boucle : [Joinville-le-Pont](/puces/joinville-le-pont), [Champigny-sur-Marne](/puces/champigny-sur-marne), [Chennevières-sur-Marne](/puces/chennevieres-sur-marne), [Sucy-en-Brie](/puces/sucy-en-brie), [Bonneuil-sur-Marne](/puces/bonneuil-sur-marne), [Créteil](/puces/creteil), [Maisons-Alfort](/puces/maisons-alfort) et [Saint-Maurice](/puces/saint-maurice), ainsi que partout dans le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que faut-il envoyer à votre exterminateur pour un devis rapide ?', a: 'Un cliché de l’insecte capturé s’il y en a un, des boutons, du couchage de l’animal et des sols ; précisez maison ou appartement, nombre de niveaux, sous-sol et jardin. Notre **exterminateur** vous répond sur WhatsApp, ou au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_S,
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
      titre: 'Se débarrasser des puces à Saint-Maur-des-Fossés (94100) : sept repères',
      points: [
        '**Prix** : 120 € TTC minimum en appartement ; devis gratuit pour une maison avec sous-sol ou jardin ([tarifs](/tarifs/puces)).',
        '**La maison d’abord** : 95 % des puces d’un foyer vivent dans les sols et les textiles, 5 % sur l’animal.',
        '**L’origine recherchée** : chats du voisinage, berges de la Marne, sous-sol, anciens occupants, rongeurs.',
        '**Tous les niveaux traités** : séjour, chambres, escalier, sous-sol et garage, avec un insecticide professionnel à régulateur de croissance et la vapeur sèche.',
        '**L’animal** relève du vétérinaire, en parallèle de notre passage.',
        '**Ensuite** : deux semaines d’aspirateur chaque jour, retour possible au titre de la garantie 1 an.',
        '**Urgence** ? Tous les jours, soirées et week-ends compris, à Saint-Maur comme à La Varenne ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Taille, saut, ponte, durée du cycle, survie au cocon : chaque chiffre de cette page vient d’une source publique citée en bas. Pour une présentation complète de notre méthode : [le traitement des puces en Île-de-France](/services/puces).',
    interventionNote: 'Pour savoir à quel stade s’attaque chaque étape, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; pour reconnaître un insecte avant d’appeler, essayez notre outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Saint-Maur-des-Fossés : ce que nous utilisons, de la cave aux chambres',
      intro: 'Une maison saint-maurienne multiplie les supports : parquet, tapis, carrelage du sous-sol, couverture de niche, canapé. Chaque outil a son rôle, et aucun ne suffit seul.',
      items: [
        { t: 'Insecticide et régulateur de croissance', x: 'Nos techniciens Certibiocide le déposent sur les sols, l’escalier, les plinthes et le sous-sol : les adultes meurent, et œufs comme larves cessent de se développer, jusque dans les recoins que l’aspirateur ne touche pas.' },
        { t: 'Vapeur sèche', x: 'Pour le canapé, les fauteuils, les coussins, le matelas de l’animal : une vapeur très chaude et peu humide qui traite les tissus sans produit supplémentaire.' },
        { t: 'Aspiration quotidienne', x: 'Près de neuf œufs sur dix partent à l’aspiration sur une moquette, contre une larve sur quatre au mieux. Indispensable pendant les deux semaines qui suivent, sous-sol compris, elle complète le traitement sans le remplacer.' },
        { t: 'Lavage à 60 °C', x: 'Couchage de l’animal, couvertures de la niche, plaids, housses de coussins de jardin : tout va à 60 °C en machine avant notre arrivée.' },
        { t: 'Pas de fumigène', x: 'L’université du Kentucky ne les recommande pas contre les puces. Une application ciblée sur les sols et les textiles, là où se trouvent larves et cocons, reste notre choix.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation contre les puces à Saint-Maur-des-Fossés',
      items: [
        { t: 'Une base voisine', x: 'Saint-Maurice touche la presqu’île : nous connaissons ses maisons, ses berges et ses sous-sols.' },
        { t: 'Un prix connu avant la visite', x: '120 € TTC minimum en appartement ; pour une maison, un devis gratuit établi sur photos.' },
        { t: 'La maison entière', x: 'Tous les niveaux, sous-sol et garage compris, et pas seulement la pièce où l’on est piqué.' },
        { t: 'La source identifiée', x: 'Chats du voisinage, rongeurs des berges, anciens occupants, logement fermé : sans cause trouvée, les puces reviennent.' },
        { t: 'Des techniciens Certibiocide', x: 'Nos techniciens sont certifiés pour manipuler des biocides professionnels, et ils vous expliquent quoi faire avec enfants et animaux.' },
        { t: 'Garantie et attestation', x: 'Un an de garantie, un retour quand c’est nécessaire, et un document écrit pour un bailleur, un syndic ou vos archives.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Saint-Maur : préparer la maison contre les puces',
      faire: [
        'Aspirer tous les niveaux, **sous-sol et escalier** compris, puis jeter le sac fermé dehors.',
        'Laver à **60 °C** le panier, les couvertures de la niche, les plaids et les draps.',
        'Faire soigner l’animal par le **vétérinaire** dans les mêmes jours.',
        'Dégager les **sols** du séjour, des chambres et du garage.',
        'Noter les **recoins du jardin** où se couchent les animaux, pour nous les montrer.',
      ],
      eviter: [
        'Les **fumigènes** et bombes du commerce.',
        'Le lavage des sols **à grande eau** juste avant le traitement.',
        'Descendre le panier au **sous-sol** en attendant notre venue.',
        'Négliger le **chat qui sort** : sans antiparasitaire, il ramènera des puces.',
        'Stocker les coussins de jardin infestés dans un **abri fermé** sans les laver.',
      ],
      note: 'Des piqûres alors qu’aucun animal ne vit chez vous ? L’article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) fait le tour des causes ; écrivez-nous ensuite avec une photo.',
    },
    tarifsIntro: 'À Saint-Maur-des-Fossés, le tarif d’un traitement anti-puces tient compte du type de logement (appartement ou maison), du nombre de niveaux, de la présence d’un sous-sol et des pièces où vit l’animal. Il est annoncé sur photo ou par téléphone, avant tout déplacement.',
    garantie: {
      titre: 'Puces encore présentes après le traitement à Saint-Maur-des-Fossés : notre garantie d’un an',
      paras: [
        'Les cocons continuent de libérer des adultes une quinzaine de jours, et selon l’université du Kentucky, en croiser quelques-uns durant plusieurs semaines reste dans l’ordre des choses. L’aspiration régulière, sous-sol compris, et le produit déposé sur les sols en viennent à bout.',
        'Passé **4 semaines**, des piqûres persistantes peuvent demander un nouveau traitement. Durant **un an**, nous revenons voir et retraitons au besoin, en cherchant ce qui a relancé l’infestation : chat non traité, coin du sous-sol oublié, rongeurs, chats du voisinage.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs et professionnels de Saint-Maur-des-Fossés : les puces hors des maisons',
      intro: 'Immeubles du sud de la ville, commerces d’Adamville, logements loués : quand plusieurs occupants sont touchés, il faut traiter la source commune. Compte rendu et attestation à chaque passage.',
      items: [
        { t: 'Syndics et bailleurs', x: 'Caves, locaux et cours : recherche de rongeurs ou de chats installés, traitement des parties communes et des logements touchés, lien avec la dératisation.' },
        { t: 'Propriétaires de logements loués', x: 'Logement remis en état entre deux baux lorsqu’un animal y vivait, document écrit à l’appui.' },
        { t: 'Agences et vendeurs', x: 'Traitement d’une maison vide avant sa remise aux acquéreurs ou aux nouveaux locataires, quand un animal y vivait.' },
        { t: 'Toilettage, pension, cabinet vétérinaire', x: 'Suivi régulier des sols et des textiles des locaux qui reçoivent des animaux, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des puces dans votre maison de Saint-Maur',
      items: [
        { t: 'Un antiparasitaire sans trou', x: 'Renouvelé à la date prévue avec le vétérinaire, surtout pour un chat qui sort ou un chien promené sur les berges.' },
        { t: 'Des recoins de jardin dégagés', x: 'Dessous de terrasse fermé, pieds de haies taillés, abri rangé : le soleil dessèche les jeunes puces.' },
        { t: 'Un sous-sol entretenu', x: 'Si le panier y passe l’hiver, aspirez-le comme le reste de la maison et lavez la couverture à 60 °C.' },
        { t: 'Des rongeurs surveillés', x: 'Terriers au jardin, traces au garage : un rongeur installé peut ramener des puces. Signalez-le sans attendre.' },
        { t: 'Un aspirateur régulier', x: 'Une fois par semaine sur les sols, les tapis et le canapé, pour ramasser les œufs à mesure qu’ils tombent.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Saint-Maur-des-Fossés (94100) : une société de désinsectisation sur place 7j/7',
      paras: [
        'Un bébé piqué dans son lit, une maison où l’on vient d’emménager et où l’on ne peut plus dormir, un chien qui se gratte sans relâche : ces **urgences** passent en priorité, y compris le soir et le week-end, à Saint-Maur comme à La Varenne.',
        'Écrivez-nous sur WhatsApp avec une photo, ou téléphonez au **07 68 07 72 19** : nous donnons le prix et l’heure de passage. Notre **exterminateur de puces** part de Saint-Maurice avec son pulvérisateur et son générateur de vapeur sèche, pour traiter toute la maison, sous-sol inclus, lors de sa venue.',
      ],
    },
    mairieNote: 'À Saint-Maur-des-Fossés, quand des rongeurs ou des chats logés dans les parties communes d’un immeuble amènent des puces, le premier interlocuteur est le **syndic** ou le **bailleur**. Si rien ne bouge et que l’hygiène du bâtiment se dégrade, la mairie peut être saisie au titre de la salubrité.',
  },
}

export default fiche
