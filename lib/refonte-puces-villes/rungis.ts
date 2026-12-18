// Puces à Rungis : page refondue sur le modèle de Créteil (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/rungis.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94065', 'Rungis')
const WIKI = wiki('Rungis', 'village, logement, plaine de Montjean, Colline Cacao, climat, transports, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Maison du vieux village avec sa cave, pavillon des années 1990 entouré de haies, appartement d’un immeuble collectif, logement acheté à des propriétaires qui avaient un chat : à Rungis, les puces vivent au sol bien plus que sur l’animal. Nous cherchons par où elles sont entrées, puis nous traitons chaque pièce concernée, tapis et canapé compris.',
  societe: {
    titre: 'Société de désinsectisation à Rungis (94150) : une petite commune où les puces se cachent au ras du sol',
    paras: [
      'Face à un chien qui se gratte, on achète une pipette, qui laisse en place l’essentiel : d’après les données réunies sur la puce du chat, environ **95 %** d’une population infestante occupe l’habitation (œufs pondus au sol, larves enfouies, cocons immobiles), contre **5 %** sur le pelage. Notre **société de désinsectisation** se déplace à Rungis pour atteindre cette réserve cachée dans les lames du plancher, les tapis, les coussins et le panier.',
      'La commune, **4,20 km²** pour **5 611 habitants** selon l’Insee, s’étend à sept kilomètres au sud de Paris. Wikipédia y recensait en 2018 **41,7 %** de maisons individuelles et **57,9 %** d’appartements : des immeubles collectifs bâtis dans les années 1960 et 1970, des pavillons ajoutés dans les années 1990, et un centre ancien attesté depuis 1124. Jardins, garages et sous-sols comptent donc dans notre inspection.',
      'Depuis notre base de **Saint-Maurice**, des techniciens **Certibiocide** rejoignent Rungis sept jours sur sept, y compris en fin de journée, le samedi et le dimanche. Sur la commune, nous prenons aussi en charge les rongeurs dont les puces peuvent passer dans une maison ([souris à Rungis](/souris/rungis), [dératisation à Rungis](/deratisation/rungis)) et les [punaises de lit à Rungis](/punaises-de-lit/rungis), que l’on confond parfois avec les puces quand seules les piqûres sont visibles.',
    ],
  },
  chiffres: [
    { valeur: '1 337 hab/km²', texte: 'à Rungis, pour 5 611 habitants répartis sur 4,20 km² : de la place pour les jardins, les terrasses et les cabanes où chats et chiens du voisinage viennent se coucher.', source: GEO },
    { valeur: '41,7 %', texte: 'des logements rungissois étaient des maisons individuelles en 2018 (Wikipédia) : niche, dessous de terrasse, abri à outils et sous-sol entrent dans le périmètre à contrôler.', source: WIKI },
    { valeur: '25 œufs par jour', texte: 'c’est la ponte d’une femelle de puce du chat, qui en déposera entre 1 000 et 2 000 sur toute sa vie : quelques puces rapportées du jardin ont de quoi repeupler un salon.', source: WIKI_FELIS },
    { valeur: '15 à 27 %', texte: 'des larves seulement disparaissent dans le sac de l’aspirateur quand on passe sur une moquette, alors que neuf œufs sur dix y partent : aspirer aide, sans dispenser de traiter les sols.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Rungis : du vieux village à la plaine de Montjean, cinq terrains à part',
    intro: 'Rungis rassemble des paysages très différents : un **centre ancien**, des rues de **pavillons**, des **immeubles collectifs** des années 1960 et 1970, le parc de la **Colline Cacao**, la **plaine de Montjean** et le pôle du **marché d’intérêt national**. D’un secteur à l’autre, les puces n’empruntent pas les mêmes chemins.',
    zones: [
      {
        nom: 'Le vieux village et ses maisons anciennes',
        texte: 'Attesté dès **1124**, le village a relevé de l’abbaye Sainte-Geneviève de Paris jusqu’à la Révolution. Son église paroissiale, détruite pendant les combats de 1870, a été remplacée par **Notre-Dame-de-l’Assomption**, et la **place Louis-XIII** marque toujours le centre du bourg. Dans une demeure ancienne, lames disjointes, escalier de bois et cave offrent aux jeunes puces des refuges hors de portée de l’aspirateur. Notre traitement anti-puces suit ces joints, le pied des murs et le coin de l’animal, jusqu’au sous-sol s’il y descend.',
        photo: photoVille('rungis', 'eglise.jpg', 'Façade et clocher de l’église Notre-Dame-de-l’Assomption, à Rungis', 'L’**église Notre-Dame-de-l’Assomption** : autour du vieux centre, les jeunes puces trouvent refuge dans les interstices des anciens planchers.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Assomption_Rungis_1.jpg'),
      },
      {
        nom: 'Les pavillons, leurs haies et leurs terrasses',
        texte: 'Les années 1990 ont apporté à Rungis des **pavillons** (Wikipédia). Chaque parcelle a ses recoins : dessous de terrasse en bois, pied de haie, cabane à outils, niche. Le NPIC rappelle que le soleil dessèche les jeunes puces, alors que les endroits **ombragés et humides** leur conviennent. C’est là qu’un chat du quartier laisse des œufs, et que le chien de la famille se recharge avant de rentrer.',
        photo: photoVille('rungis', 'parc-grange.jpg', 'Une allée du parc de la Grange à Rungis, bordée de haies', 'Une **allée du parc de la Grange**, entre deux haies : au jardin comme au parc, les puces évitent le plein soleil et s’accommodent de l’ombre humide des massifs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Grange_-_Rungis_(FR94)_-_2022-06-03_-_1.jpg'),
      },
      {
        nom: 'La Colline Cacao et la naissance du ru de Rungis',
        texte: 'Aménagé sur une **ancienne carrière d’argile**, le parc de la **Colline Cacao** devrait son nom, selon Wikipédia, aux coques de cacao qu’une usine pharmaceutique y déposait dans les années 1930 ; c’est aussi là que naît le **ru de Rungis**. Pelouses dégagées et chemins clairs se prêtent mal aux puces, que la lumière assèche ; talus ombragés et abords humides de la source, davantage. Le chien qui renifle au pied des arbustes risque d’en rapporter : au retour, le tapis de l’entrée, le panier et le canapé recueillent les œufs, et nous commençons toujours par eux.',
        photo: photoVille('rungis', 'colline-cacao-allee.jpg', 'Chemin clair entre des pelouses en pente et des arbres, au parc de la Colline Cacao', 'Les **pelouses vallonnées de la Colline Cacao** : en plein soleil, le sol sèche trop pour les jeunes puces ; sous les arbres, la situation change.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_Colline_cacao_(4),_Rungis.jpg'),
      },
      {
        nom: 'La plaine de Montjean, entre champs et logements neufs',
        texte: 'Côté Wissous, au-delà du **bois de Monjean** qui marque la limite communale, s’étend la **plaine de Montjean**, longtemps cultivée. Un quartier, annoncé début 2016, y prend forme au bord des terres (Wikipédia). Dans un logement qui sort de terre, aucune réserve de cocons ne vous attend ; en revanche, le NPIC range les **rongeurs** et les **animaux sauvages** parmi les porteurs possibles, et un chat qui chasse dans les herbes peut amener des puces jusqu’au seuil. Si des souris sont en cause, nous associons une [dératisation à Rungis](/deratisation/rungis) au traitement des pièces.',
        photo: photoVille('rungis', 'champs-voie-jumeaux.jpg', 'Prairie parsemée de coquelicots et lisière d’arbres près de la voie des Jumeaux à Rungis', 'Des **champs près de la voie des Jumeaux** : un chat qui chasse dans les hautes herbes peut ramener des puces jusqu’à la porte de la maison.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Champs_pr%C3%A8s_de_la_voie_des_Jumeaux,_Rungis_(1).jpg'),
      },
      {
        nom: 'Le marché d’intérêt national, les entreprises et le centre horticole',
        texte: 'Le **marché d’intérêt national**, né du départ des anciennes halles du centre de Paris et qui déborde sur Chevilly-Larue, voisine avec une zone d’activités desservie par le tramway **T7**, une zone hôtelière liée à l’aéroport d’Orly et le **centre horticole de la Ville de Paris**. Ici, la puce devient une affaire de locaux : hôtel qui accepte les chiens, vestiaire visité par des rongeurs. Nous passons quand le public est absent, rapport écrit à l’appui.',
        photo: photoVille('rungis', 'centre-horticole.jpg', 'Allée entre deux longues serres vitrées, pelouses et arbres au centre horticole de Rungis', 'Les **serres du centre horticole** : dans un local professionnel de Rungis, des puces signalées font d’abord rechercher un animal ou un rongeur de passage.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Centre_de_production_horticole_de_la_ville_de_Paris_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Rungis : l’insecte, ses jeunes stades et ses traces en images',
    intro: 'Comparez ces quatre photos avec ce que vous trouvez sur le pelage, au sol ou sur votre peau ; une image envoyée sur WhatsApp nous suffit pour confirmer, sans frais.',
    items: [
      {
        nom: 'L’adulte, entre 1 et 3 mm',
        texte: 'Sans ailes, brun foncé, le corps **comprimé sur les côtés**, l’adulte file entre les poils et bondit jusqu’à **18 cm** de hauteur pour **33 cm** de longueur. Plus de neuf puces sur dix prélevées sur chiens et chats sont des **puces du chat**. Dans une infestation, seule une puce sur vingt a atteint l’âge adulte (**5 %**) : en apercevoir trois ou quatre sur le carrelage signifie que les stades invisibles occupent déjà le terrain.',
        photo: { ...PH_PUCE, legende: 'Vue de près, la **puce du chat** au stade adulte : c’est elle qui saute sur les chevilles, dans un pavillon de Rungis comme dans un appartement.' },
      },
      {
        nom: 'La larve, au ras du sol',
        texte: 'Sans pattes, blanchâtre et allongée, la larve se tient loin de l’animal : fibres du tapis, rainures du plancher, fond du panier. Elle forme environ **35 %** de la population. Un passage d’aspirateur sur une moquette retire neuf œufs sur dix, mais il laisse sur place entre **73 et 85 % des larves** : c’est pour elles que nous pulvérisons les sols au lieu de nous contenter d’aspirer.',
        photo: { ...PH_LARVE, legende: 'Au stade larvaire, la puce ne quitte pas le sol : dans une maison de Rungis, on la trouve sous le canapé, dans le tapis ou entre deux lattes.' },
      },
      {
        nom: 'Le cocon, collé aux plinthes',
        texte: 'La larve s’entoure ensuite d’un **cocon** qui se confond avec la poussière, en pied de mur, sous un meuble, dans un angle. À ce stade, la puce formée peut patienter **jusqu’à un an** au frais, d’après l’université de Californie. Voilà d’où viennent les adultes encore visibles pendant **une quinzaine de jours** après un traitement associé à un régulateur de croissance : ils quittent des cocons tissés avant notre venue.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** en pied de plinthe : dans une maison du village restée close, ils libéreront leurs adultes au retour de la famille.' },
      },
      {
        nom: 'Les piqûres, sous le genou',
        texte: 'Boutons rouges serrés les uns contre les autres, démangeaisons, chevilles et mollets touchés en priorité : partie du sol, la puce ne dépasse guère ses 18 cm de saut. Une punaise de lit ou un moustique laisse un autre dessin sur la peau ([comparer les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference)). Devant une piqûre qui s’infecte ou une réaction marquée, demandez l’avis d’un pharmacien ou d’un médecin.',
        photo: { ...PH_PIQURES, legende: 'Plusieurs **piqûres de puces** rapprochées : à Rungis comme ailleurs, le bas des jambes concentre les boutons.' },
      },
    ],
  },
  local: {
    titre: 'Rungis au fil de l’année : achats de maison, départs par Orly, rongeurs et chats du quartier',
    paras: [
      'Près des deux tiers des Rungissois sont **propriétaires** de leur logement (**65,3 %** selon Wikipédia), et une maison vendue reste parfois vide quelques semaines. Si les vendeurs avaient un chat ou un chien, des cocons peuvent subsister dans le parquet, sous les radiateurs ou dans la moquette d’une chambre. Les entomologistes de l’université du Kentucky l’ont constaté : quand un logement reste inoccupé, les adultes peuvent rester au cocon jusqu’à ce que des habitants s’y installent ([logement fermé ou retour de congés : les puces qui attendent](/blog/puces-retour-de-vacances-logement-vide)).',
      'L’aéroport d’Orly est à deux kilomètres, et le retour de congés réserve parfois une surprise. L’animal était confié à des proches, les adultes déjà formés n’ont pas quitté leur enveloppe, et la première soirée tourne aux démangeaisons. À l’arrivée : aspirateur dans toutes les pièces, sac jeté dans la poubelle extérieure, et un appel si les piqûres reprennent les jours suivants.',
      'Troisième piste, la plus déroutante : des puces sans aucun animal au foyer. Le NPIC cite les **rongeurs** et la faune sauvage parmi les sources ; une souris installée dans un garage, une cave ou un vide sanitaire, ou un chat errant qui dort sous un abri, peut suffire. Traiter les pièces sans régler l’origine ne tient pas : nous vérifions la présence de [souris à Rungis](/souris/rungis) et vous orientons si nécessaire. D’autres origines, du fauteuil d’occasion au tapis chiné, sont détaillées dans [notre article sur les puces sans animal](/blog/puces-maison-sans-animal).',
      'Le calendrier joue aussi. De l’œuf à l’adulte, il faut entre **12 et 174 jours**, l’écart tenant à la chaleur et à l’humidité. Le climat local, classé par Wikipédia comme océanique altéré avec des hivers froids, freine ce cycle à l’extérieur pendant la mauvaise saison. Dans une maison chauffée, rien de tel : les sols restent tièdes et le développement suit son cours.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Rungis (94150) : quatre temps, de l’appel au suivi',
    etapes: [
      { t: 'Comprendre avant de chiffrer', x: 'Y a-t-il un chien ou un chat sous votre toit ? La maison vient-elle d’être achetée ou louée ? Revenez-vous de voyage ? Un meuble chiné est-il arrivé récemment ? Ces réponses dessinent l’origine probable. Un cliché de l’insecte ou des boutons suffit pour valider qu’il s’agit de puces et vous donner le prix : le tarif part de **120 € TTC** pour un appartement, une maison ou un local faisant l’objet d’un devis ([grille des tarifs puces](/tarifs/puces)).' },
      { t: 'Le tour des cachettes', x: 'Notre technicien commence là où dort l’animal, puis remonte ses trajets quotidiens : assises, tapis, sommiers, lames du parquet, bas des murs. Dans un pavillon, il ouvre le garage, l’abri de jardin et le sous-sol, et regarde sous la terrasse ; dans un immeuble, il relève les indices de rongeurs près des caves. Quand aucun animal ne vit au foyer, c’est cette étape qui désigne la source.' },
      { t: 'Sols et textiles traités', x: 'Plancher, carrelage, moquette, bas des murs et tissus d’ameublement reçoivent un **insecticide à usage professionnel additionné d’un régulateur de croissance**, qui bloque le passage des œufs et des larves à l’âge adulte ; la **vapeur sèche** passe ensuite sur les assises et le couchage. L’animal relève de votre vétérinaire, pas de nous : nous fixons notre visite d’après son rendez-vous, pour que les deux traitements se rejoignent.' },
      { t: 'Après notre départ', x: 'Pendant environ **deux semaines**, quelques adultes émergent encore. Aspirez quotidiennement, ou au pire tous les deux jours, gardez la serpillière au placard et videz le sac hors de la maison. Passé un mois (**4 semaines**), l’université du Kentucky envisage un second traitement : nous revenons dans ce cas, **si besoin**, sous couvert de la **garantie 1 an**, et fournissons une attestation pour votre propriétaire ou votre copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Rungis (94150) : ce que nous rencontrons d’un quartier à l’autre',
    cas: [
      { t: 'La maison achetée dans le village', x: 'Signature au printemps, quelques travaux, emménagement en été, et des piqûres dès la première semaine. Quand les vendeurs vivaient avec des chats, les cocons peuvent attendre sous le parquet de l’étage. Nous traitons chaque pièce où circulaient les animaux, escalier compris, et remettons un compte rendu des zones traitées.' },
      { t: 'Le chien du pavillon, malgré son antiparasitaire', x: 'Traitement à jour, et pourtant le chien se gratte après chaque passage au jardin. Sous la terrasse, derrière l’abri ou au pied de la haie, un chat du voisinage a pris ses habitudes à l’ombre. Nous traitons la maison et vous montrons les recoins à dégager pour y faire entrer la lumière.' },
      { t: 'Le retour d’un voyage par Orly', x: 'Trois semaines d’absence, un animal en garde chez des proches, aucun signe à l’ouverture de la porte, puis des démangeaisons dès le dîner. Les adultes, formés avant le départ, n’attendaient que du mouvement. Notre passage couvre l’ensemble des pièces où vivait l’animal, au-delà de la seule chambre qui concentre les boutons.' },
      { t: 'Des puces sans animal, près d’un garage ou d’une cave', x: 'Aucun chien, aucun chat, mais des boutons aux chevilles au rez-de-chaussée. Une souris dans le sous-sol, un chat errant sous un escalier extérieur ou un fauteuil chiné sont les pistes à vérifier. Nous traitons le logement et, si des rongeurs sont en cause, une intervention contre les [souris à Rungis](/souris/rungis) évite que les puces reviennent.' },
      { t: 'Un local professionnel près de la zone d’activités', x: 'Hôtel qui accueille des chiens, vestiaire, commerce : des puces y sont signalées. Nous venons quand l’établissement est fermé, recherchons l’origine (animal, rongeurs) et remettons une attestation pour le registre d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Rungis : propriétaire, locataire, syndic, qui règle le traitement ?',
    paras: [
      'Pour les locataires, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à louer un logement qui ne soit infesté par aucune espèce nuisible ni aucun parasite, et service-public.fr range l’absence d’animaux nuisibles parmi les conditions de la décence. Piqué dès les premiers jours sans posséder le moindre animal ? La facture incombe en principe au **propriétaire bailleur**. Prévenez-le sans tarder, avec photos datées et copie de l’état des lieux.',
      'Quand votre chien ou votre chat a introduit les puces pendant la location, c’est à vous de payer, dans le cas ordinaire. L’analyse change si l’origine est collective (rongeurs des caves, chats réfugiés dans une cour). Les communs relèvent alors du **bailleur** ou du **syndic**, et les frais de désinsectisation de ces espaces peuvent ensuite être répercutés sur les locataires, au titre des **charges récupérables**.',
      'Propriétaire occupant, vous réglez votre traitement ; notre attestation, qui mentionne les pièces couvertes et la source vraisemblable, servira si vous louez un jour le bien. Pour les cas complexes, voyez [notre article sur la prise en charge en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour traiter un appartement de Rungis contre les puces ?', a: 'Pour un appartement, comptez **120 € TTC** au minimum, chiffrés gratuitement avant que nous nous déplacions. Une maison avec jardin, un sous-sol à inclure ou un local professionnel font l’objet d’un devis personnalisé ([prix détaillés](/tarifs/puces)).' },
    { q: 'Un soir de semaine ou un dimanche, venez-vous en urgence à Rungis ?', a: 'Oui : notre planning couvre la semaine entière, soirées et week-end inclus, au départ de Saint-Maurice. Signalez un nourrisson piqué ou une remise de clés imminente : le créneau en tiendra compte.' },
    { q: 'Nous venons d’acheter une maison dans le vieux village et nous nous faisons piquer : d’où viennent ces puces ?', a: 'Si les anciens propriétaires avaient un animal, des cocons ont pu attendre votre arrivée dans les planchers (université du Kentucky). Prenez des photos datées et faites traiter toutes les pièces où vivait l’animal, pas seulement votre chambre.' },
    { q: 'Mon pavillon a une terrasse en bois et des chats du quartier passent dessous : est-ce un risque ?', a: 'Oui. Le chat qui fait la sieste à l’ombre des lames sème des œufs, que votre animal rapporte au salon. Dégagez cet espace et faites protéger votre animal par le vétérinaire.' },
    { q: 'Je promène mon chien au parc de la Colline Cacao : peut-il y attraper des puces ?', a: 'Sur les pelouses en plein soleil, c’est peu probable, car la lumière dessèche les jeunes puces (NPIC). Les talus ombragés, les buissons et les abords humides présentent un peu plus de risque. Un antiparasitaire choisi avec le vétérinaire et une inspection rapide du poil après la balade suffisent en général.' },
    { q: 'Un logement neuf de la plaine de Montjean peut-il déjà abriter des puces ?', a: 'Sans occupant précédent, la piste des cocons hérités tombe. Restent votre animal, les chats du voisinage, les rongeurs et les animaux sauvages des terres alentour, ou un meuble d’occasion. Si des piqûres apparaissent, une photo nous permet de vous dire gratuitement de quel insecte il s’agit.' },
    { q: 'J’habite un immeuble collectif des années 1960 à Rungis et j’ai des puces sans animal : que faire ?', a: 'Pensez aux caves : une souris ou un chat errant peut y laisser des puces qui gagnent les logements bas. Écrivez au syndic ou au bailleur. Si des rongeurs sont confirmés, une [dératisation à Rungis](/deratisation/rungis) des sous-sols évite la rechute.' },
    { q: 'Ma maison ancienne près de la place Louis-XIII possède une cave : doit-elle entrer dans le traitement ?', a: 'Oui dès que votre animal y descend, que des textiles y sont stockés ou que des rongeurs y laissent des traces. Une cave fraîche peut abriter des cocons pendant des mois. Le technicien décide sur place, après inspection, s’il faut l’inclure.' },
    { q: 'Nous rentrons d’un voyage par Orly et la maison est pleine de puces : comment est-ce possible ?', a: 'Formées avant votre départ, les puces ont patienté dans leur enveloppe (jusqu’à douze mois au frais, selon l’université de Californie). Aspirez chaque pièce dès l’arrivée et contactez-nous si les boutons se multiplient ([les puces, tout savoir](/blog/puces-tout-savoir)).' },
    { q: 'Mon abri de jardin ou mon garage peut-il garder des puces ?', a: 'Oui, si un chat, un rongeur ou votre chien y a dormi : les cocons y patientent au frais. Aérez, aspirez le sol et ne rapportez pas les vieux coussins dans la maison.' },
    { q: 'Traitez-vous les hôtels et les locaux professionnels de Rungis ?', a: 'Oui, sur devis : hôtel qui accepte les animaux, vestiaire, commerce, local d’accueil. Nous venons pendant la fermeture au public, cherchons l’origine (animal, rongeurs) et remettons une attestation pour vos dossiers.' },
    { q: 'Nos enfants jouent sur la pelouse du jardin : faut-il traiter l’extérieur ?', a: 'Rarement : une pelouse ensoleillée convient mal aux puces. Dégagez plutôt les coins d’ombre humides ; notre traitement porte sur la maison, où vivent œufs, larves et cocons.' },
    { q: 'L’animal et la maison doivent-ils être traités ensemble ?', a: 'Oui, idéalement le même jour, sinon à quarante-huit heures près. Un chien ou un chat traité seul reprend des puces en se couchant sur des sols infestés ; une maison traitée seule voit l’animal en réintroduire. Le choix du produit pour votre compagnon revient au vétérinaire.' },
    { q: 'Combien de temps faut-il quitter la maison après votre passage ?', a: 'Le temps que les sols sèchent : notre technicien vous donne un horaire de retour adapté au produit employé. Faites sortir l’animal, posez un couvercle sur l’aquarium après avoir arrêté le bulleur, et gardez un enfant en bas âge loin du sol jusqu’au séchage complet.' },
    { q: 'Je vois encore quelques puces dix jours après le traitement : est-ce normal ?', a: 'Oui : sur une quinzaine de jours, des adultes sortent encore de cocons tissés avant notre visite (université de Californie). Gardez le rythme d’aspiration ; au-delà de quatre semaines, appelez-nous.' },
    { q: 'En attendant votre venue, une bombe fumigène du supermarché peut-elle dépanner ?', a: 'Mieux vaut s’en passer : les entomologistes du Kentucky déconseillent ce type de produit contre les puces. Larves et cocons restent cachés dans les fibres et les fentes, là où une application dirigée vers le plancher et les tissus va les chercher.' },
    { q: 'Une puce avalée peut-elle donner un ver à mon chien ou à mon enfant ?', a: 'Oui : c’est ainsi que se transmet le ténia **Dipylidium caninum**, à l’animal surtout, et plus rarement à un enfant qui avale une puce par accident. Le vétérinaire s’occupe du chien ou du chat ; pour l’enfant, adressez-vous à un médecin ou à un pharmacien. Supprimer les puces de la maison interrompt la chaîne.' },
    { q: 'Je n’arrive pas à attraper l’insecte : à quoi reconnaître une infestation de puces ?', a: 'Des boutons groupés aux chevilles, un animal qui se gratte, de minuscules insectes sombres qui sautent sur un carrelage clair sont de bons indices. Pour trancher, posez un ruban adhésif sur la puce ou photographiez les piqûres : votre **exterminateur** confirme l’insecte avant de prévoir le traitement ([cycle de vie de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Venez-vous aussi dans les communes limitrophes de Rungis ?', a: 'Oui : au nord, [Chevilly-Larue](/puces/chevilly-larue) ; au nord-est, de l’autre côté de la RN 7, [Thiais](/puces/thiais) ; à l’ouest, au-delà de la voie des Laitières, [Fresnes](/puces/fresnes). Au sud, Wissous et Paray-Vieille-Poste relèvent de notre page [Essonne](/puces/essonne), et tout le département est couvert par la page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles informations transmettre pour recevoir un devis ?', a: 'Si vous avez pu en capturer une, la puce elle-même en photo, puis vos boutons, le panier de l’animal et le type de sol. Précisez la surface, maison ou appartement, la présence d’un animal, et contactez-nous par WhatsApp ou au **07 68 07 72 19** : l’estimation ne coûte rien.' },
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
      titre: 'Se débarrasser des puces à Rungis (94150) : ce qu’il faut retenir',
      points: [
        '**Budget** : à partir de 120 € TTC le traitement anti-puces d’un appartement ; devis gratuit pour une maison ou un local ([tous nos prix](/tarifs/puces)).',
        '**La maison d’abord** : 95 % des puces se trouvent dans les sols et les tissus, 5 % sur l’animal.',
        '**L’origine recherchée** : animal, anciens occupants, retour de voyage, rongeurs du sous-sol, chats du voisinage.',
        '**Insecticide professionnel et régulateur de croissance** sur les sols et les textiles, vapeur sèche sur les assises et le couchage.',
        '**Le vétérinaire soigne l’animal** ; notre visite se cale sur son rendez-vous.',
        '**Deux semaines d’aspiration** quotidienne après notre visite, nouveau passage si besoin, garantie 1 an.',
        '**Urgence** : disponibles sept jours sur sept, tard le soir compris, au départ de Saint-Maurice ; voiture banalisée sur demande.',
      ],
    },
    barometre: 'Du millimètre de l’adulte aux 174 jours du cycle le plus lent, les chiffres de cette page proviennent tous de sources publiques, réunies en pied de page. Pour une vue d’ensemble, consultez [notre service de traitement contre les puces](/services/puces) ou [notre guide complet sur les puces](/blog/puces-tout-savoir).',
    interventionNote: 'Œuf, larve, cocon, adulte : [l’article sur le cycle de vie de la puce](/blog/cycle-de-vie-puce) montre quel stade chaque geste atteint. Un doute sur l’insecte lui-même ? [Notre questionnaire d’identification](/identifier-nuisible) vous oriente.',
    methodes: {
      titre: 'Régulateur de croissance, vapeur, aspirateur : comment se passe l’élimination des puces à Rungis',
      intro: 'À chaque stade sa cachette, donc ses outils. Voici le rôle de chacun.',
      items: [
        { t: 'Insecticide et régulateur de croissance', x: 'Notre technicien Certibiocide en couvre le plancher, les bas de murs et les tissus. Le mélange vise les adultes et interdit aux œufs comme aux larves d’atteindre la maturité : il constitue le cœur de l’intervention, puisqu’il touche ce que personne ne voit.' },
        { t: 'Vapeur sèche', x: 'Très chaude, peu chargée en eau, elle complète l’insecticide sur les coussins, les sièges rembourrés et le matelas de l’animal, sans ajout de produit.' },
        { t: 'Aspirateur', x: 'Neuf œufs sur dix partent avec lui, mais à peine plus d’une larve sur quatre dans le meilleur des cas : précieux avant notre visite et pendant les semaines suivantes, il ne suffit jamais à lui seul.' },
        { t: 'Lavage chaud', x: 'La veille, tout ce qui supporte la machine tourne à 60 °C : couverture du panier, linge de lit, plaids, housses amovibles. Les tissus qui ne se lavent pas passent à la vapeur.' },
        { t: 'Pas de fumigène', x: 'Les spécialistes du Kentucky ne les recommandent pas contre les puces : mieux vaut viser les fentes et les tissus, où se tiennent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier les puces de votre maison de Rungis à notre société de désinsectisation',
      items: [
        { t: 'Le tarif connu d’avance', x: 'Appartement à partir de 120 € TTC, maison chiffrée gratuitement sur photo : vous savez ce que vous payez avant notre arrivée.' },
        { t: 'Une origine identifiée', x: 'Anciens occupants, voyage, rongeurs, chat du voisinage, meuble chiné : tant que la source demeure, les puces reviennent. Nous la traquons à chaque intervention.' },
        { t: 'Toutes les pièces concernées', x: 'Chaque sol où passe l’animal, ses couchages et les tissus, sous-sol et garage compris quand il y a accès.' },
        { t: 'Une certification à jour', x: 'Le Certibiocide de nos techniciens encadre l’emploi des produits professionnels ; avant de partir, ils vous expliquent quand enfants et animaux peuvent revenir.' },
        { t: 'Une venue discrète', x: 'Voiture banalisée sur simple demande, devant un pavillon comme au pied d’un immeuble.' },
        { t: 'Des engagements écrits', x: 'Un an de garantie, retour en cas de besoin, et un document signé pour votre propriétaire, votre syndic ou votre dossier personnel.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Rungis : préparer la maison au traitement contre les puces',
      faire: [
        'Aspirer chaque pièce, y compris les **bas de murs**, les assises et le dessous des sommiers, puis sortir le **sac noué** de la maison.',
        'Passer en machine à **60 °C** la couverture de l’animal, le linge de lit, les plaids et les housses.',
        'Fixer avec le **vétérinaire** une date de traitement de l’animal proche de la nôtre.',
        'Dégager le **plancher** : chaussures, jouets, piles de vêtements, cartons.',
        'Prendre en photo un **insecte**, des **boutons** ou le couchage de l’animal pour le devis.',
      ],
      eviter: [
        'Déclencher un **fumigène** ou vider une bombe insecticide la veille.',
        'Laver les sols à la **serpillière mouillée** juste avant notre arrivée.',
        'Déplacer le couchage de l’animal vers une **autre pièce**, qui deviendrait à son tour une zone à traiter.',
        'Laisser le chien ou le chat **sans antiparasitaire** en misant sur le seul traitement de la maison.',
        'Remiser des textiles infestés dans le **garage** ou l’abri de jardin : les puces y patienteront.',
      ],
      note: 'Piqué sans avoir d’animal ? [Notre article consacré aux puces dans une maison sans animal](/blog/puces-maison-sans-animal) passe en revue les origines possibles ; envoyez-nous ensuite une photo.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les puces à Rungis varie avec la surface, le nombre de pièces où vit l’animal, la nature des sols et l’éventuel sous-sol à inclure. Vous le connaissez avant notre venue, par téléphone ou après envoi de photos.',
    garantie: {
      titre: 'Des puces encore présentes après le traitement à Rungis : ce que couvre la garantie',
      paras: [
        'Croiser quelques puces dans les semaines qui suivent fait partie du processus : des adultes quittent encore leurs cocons durant une quinzaine de jours, et selon l’université du Kentucky, il arrive d’en observer pendant plusieurs semaines. Poursuivez l’aspiration sans relâcher.',
        'Au bout de **4 semaines**, des puces toujours actives peuvent justifier un second traitement. Notre garantie d’**un an** prévoit alors un retour, après examen de la cause : animal non protégé, rongeurs, chat du voisinage, pièce négligée.',
      ],
    },
    pros: {
      titre: 'Entreprises, hôtels, bailleurs et syndics de Rungis : les puces au-delà d’un logement',
      intro: 'Une seule source peut infester plusieurs locaux ; chaque visite donne lieu à un rapport et à une attestation.',
      items: [
        { t: 'Hôtels et hébergements', x: 'Chambres qui reçoivent des animaux, traitement entre deux séjours, compte rendu par chambre, passage hors des périodes d’affluence.' },
        { t: 'Bailleurs et syndics', x: 'Enquête dans les sous-sols et les cours (rongeurs, chats sédentarisés), désinsectisation des communs et des appartements signalés, coordination avec la dératisation.' },
        { t: 'Entreprises et commerces', x: 'Vestiaires, locaux d’accueil, commerces qui reçoivent des animaux : passage hors des heures d’ouverture et attestation pour le registre d’hygiène.' },
        { t: 'Propriétaires qui louent', x: 'Désinsectisation du bien entre deux baux lorsque l’occupant sortant vivait avec un animal ; un justificatif accompagne votre dossier locatif.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder une maison sans puces à Rungis',
      items: [
        { t: 'Un animal protégé', x: 'Le vétérinaire fixe le produit et le rythme de l’antiparasitaire ; en le respectant, vous protégez aussi la maison.' },
        { t: 'Un aspirateur régulier', x: 'Sols, plinthes et canapé aspirés chaque semaine emportent les œufs avant leur éclosion.' },
        { t: 'Un couchage lavé', x: 'Coussin et couverture de l’animal repassent en machine chaude chaque mois ou presque.' },
        { t: 'Un jardin éclairci', x: 'Ouvrez à la lumière les zones où se couchent les chats du voisinage (dessous de terrasse, base des haies, arrière de l’abri) : le soleil assèche les jeunes puces.' },
        { t: 'Un sous-sol surveillé', x: 'Toute trace de souris dans un garage, une cave ou un vide sanitaire se traite vite : les rongeurs peuvent apporter des puces dans la maison.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Rungis (94150) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé criblé de boutons, vente ou emménagement bloqué, parent âgé privé de sommeil : nous considérons ces situations comme des **urgences** et leur réservons les premiers créneaux, y compris le soir et le week-end.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19**, et vous recevez un prix ainsi qu’une heure de passage. Votre **exterminateur de puces** quitte Saint-Maurice équipé du pulvérisateur et de l’appareil à vapeur sèche, de quoi traiter l’ensemble de la maison en une seule visite.',
      ],
    },
    mairieNote: 'Dans un immeuble de Rungis, des puces apportées par des rongeurs ou des chats errants installés dans les communs relèvent d’abord du **syndic** ou du **bailleur**, à prévenir par écrit. Faute de réaction, et si l’hygiène du bâtiment est menacée, la mairie peut être sollicitée.',
  },
}

export default fiche
