// Puces à Villeneuve-le-Roi : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villeneuve-le-roi.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94077', 'Villeneuve-le-Roi')
const WIKI = wiki('Villeneuve-le-Roi', 'coteau, Seine, aéroport d’Orly, pavillons, Haut-Pays, Faisanderie, darses, bas de la ville, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillon du coteau avec chien et jardin, vieille maison du Haut-Pays, appartement neuf du bas de la ville, balade du soir le long du fleuve : chaque foyer villeneuvois a sa propre histoire de puces. Nous la reconstituons d’abord ; le traitement suit, dans chaque pièce où passe l’animal, jusqu’au dernier coussin.',
  societe: {
    titre: 'Société de désinsectisation à Villeneuve-le-Roi (94290) : chasser les puces là où elles grandissent, dans les sols',
    paras: [
      'Le réflexe habituel consiste à acheter une pipette pour le chien et à s’arrêter là. Or, sur cent puces logées dans une maison infestée, cinq à peine se tiennent sur l’animal : les **95 %** restantes, en œufs, en larves et en cocons, peuplent les joints du carrelage, les tapis, le panier et le dessous du canapé. Notre **société de désinsectisation** intervient à Villeneuve-le-Roi pour atteindre cette réserve, que seul un traitement des sols peut toucher.',
      'Avec ses **21 000 habitants** répartis sur **8,44 km²** (Insee), la ville glisse à flanc de coteau depuis le plateau de l’**aéroport d’Orly** vers la **Seine**, en contrebas. Wikipédia y voit une commune de **pavillons**, avec un **Haut-Pays** fidèle à son passé agricole, le lotissement de la **Faisanderie**, ouvert à la fin du XIXe siècle, et un bas de la ville rebâti entre 2008 et 2012.',
      'Nos équipes **Certibiocide** rayonnent depuis **Saint-Maurice**, du lundi au dimanche, tard dans la journée s’il le faut. Si un rongeur se cache derrière l’infestation, nous enchaînons avec la [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi) ou la lutte contre les [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi). Boutons en ligne sur les bras ? Pensez aussi aux [punaises de lit à Villeneuve-le-Roi](/punaises-de-lit/villeneuve-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '2 489 hab/km²', texte: 'soit 21 000 Villeneuvois pour 8,44 km², dans un tissu de pavillons flanqués d’un jardin, d’un garage ou d’une cave : une foule de refuges pour les puces.', source: GEO },
    { valeur: '102 hectares', texte: 'lotis dès 1898 dans l’ancien parc de la Faisanderie, d’après Wikipédia : des rues entières de maisons avec jardin, que chats et chiens parcourent d’une clôture à l’autre.', source: WIKI },
    { valeur: '50 %', texte: 'des puces d’un foyer ne sont encore que des œufs ; suivent les larves (35 %), les cocons (10 %) et, loin derrière, les adultes (5 %), seuls à se montrer.', source: WIKI_FLEA },
    { valeur: '1 000 à 2 000', texte: 'œufs : la descendance d’une femelle de puce du chat sur toute sa vie, à environ 25 œufs quotidiens : un chat errant qui dort sous la terrasse suffit pour amorcer le cycle.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Villeneuve-le-Roi : du plateau d’Orly aux berges, où regarder selon votre adresse',
    intro: 'Entre les pistes et le fleuve, la commune juxtapose des secteurs bien distincts : le coteau couvert de pavillons, les berges et leurs anciennes darses, les abords du kiosque et de la mairie, les vieilles maisons rurales du **Haut-Pays**, le bas de la ville reconstruit. Les cachettes changent avec l’adresse.',
    zones: [
      {
        nom: 'Coteau pavillonnaire et ancien parc de la Faisanderie',
        texte: 'Sur la pente entre plateau et vallée, les rues de maisons s’enchaînent, issues en bonne part du lotissement de **102 hectares** lancé dès **1898** dans l’ancien **parc de la Faisanderie**. Chaque parcelle a sa haie, sa pelouse, parfois une niche ou un cabanon. Les chats passent d’un terrain à l’autre et s’allongent à l’ombre, là où les jeunes puces tiennent le mieux. Le chien y renifle, rentre, et sème les œufs sur son coussin et dans le salon : notre inspection démarre par ces deux points.',
        photo: photoVille('villeneuve-le-roi', 'vue-aerienne-seine-coteau.jpg', 'Toits de tuiles des pavillons de Villeneuve-le-Roi vus d’avion, avec les voies ferrées sur la droite', 'Le **coteau vu du ciel** : derrière chaque toit, une pelouse ou une haie où les chats des alentours peuvent semer des œufs de puces.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_de_Villeneuve_le_Roi_IMG_9996.JPG'),
      },
      {
        nom: 'Berges de Seine, promenade et darses retournées à l’état sauvage',
        texte: 'À l’est, la ville borde la **Seine** : une longue **promenade**, en cours de requalification paysagère, longe l’eau, et les anciennes **darses** des chantiers fluviaux, livrées à la végétation, abritent hérons, cormorans, canards et cygnes. Côté puces, c’est l’humidité qui pèse : talus à l’ombre, herbes hautes et sous-bois gardent en vie les stades jeunes que le soleil grillerait ailleurs.',
        photo: photoVille('villeneuve-le-roi', 'promenade-des-mariniers.jpg', 'Portail en arche marquant l’accès à une allée plantée qui longe la Seine, Villeneuve-le-Roi', 'L’**arche de la promenade des Mariniers** : sous les arbres, dans l’herbe fraîche, une larve de puce survit plus longtemps qu’au soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Portail_Acc%C3%A8s_Promenade_Mariniers_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Autour du kiosque et du parc de la mairie',
        texte: 'Au centre-ville, le kiosque de la place **Amédée-Soupault**, de style Art nouveau, reste l’emblème de la commune. La **mairie** occupe un ancien château ; dans son **parc** se dresse le **menhir de la Pierre-Fitte**, vestige du Néolithique classé monument historique. Chez les familles qui gardent leur chat à l’intérieur, la piste numéro un reste l’animal : une escapade dans un jardin, quelques jours chez des proches, et il rapporte des puces qui pondent dans le panier et la moquette.',
        photo: photoVille('villeneuve-le-roi', 'parc-mairie.jpg', 'Grands arbres et pelouse vallonnée du parc situé au nord de la mairie, Villeneuve-le-Roi', 'Le **parc nord de la mairie** : la pelouse ensoleillée gêne les larves de puces ; l’ombre des vieux arbres, elle, les protège.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Nord_Mairie_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Haut-Pays : l’ancien village et ses maisons rurales',
        texte: 'Le **Haut-Pays**, où s’élève l’église **Saint-Pierre-Saint-Paul**, protégée au titre des monuments historiques, conserve des maisons typiques du village agricole d’avant les lotissements. Ailleurs dans la commune, d’autres demeures anciennes, telle celle de la **rue Saint-Martin**, appellent la même vigilance. Un vieux plancher de bois, une cave : les larves y trouvent l’obscurité, un peu d’humidité et la poussière nichée entre les lames. Le traitement anti-puces vise alors ces interstices, le bas des murs et le sous-sol, où un chat errant ou une souris a pu dormir.',
        photo: photoVille('villeneuve-le-roi', 'maison-rue-saint-martin.jpg', 'Maison de Villeneuve-le-Roi aux persiennes blanches, rue Saint-Martin', 'Une **maison de la rue Saint-Martin** : sous un plancher ancien, les larves de puces se faufilent dans chaque rainure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_18_Rue_Saint_Martin_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Bas de la ville : logements récents et cité Paul-Bert',
        texte: 'Sur huit hectares longtemps à l’abandon, le **bas de la ville** a accueilli entre **2008 et 2012** une crèche, une résidence services pour seniors, des copropriétés et des pavillons ; l’opération jouxte la **cité Paul-Bert**, inscrite au programme de rénovation urbaine (ANRU). Récent ne veut pas dire à l’abri : il suffit qu’un animal porteur emménage pour qu’un appartement neuf se peuple de puces, et dans un immeuble, des souris au sous-sol ou un chat réfugié près des locaux techniques visent d’abord les rez-de-chaussée. Le traitement porte alors sur le logement, et nous alertons le syndic ou le bailleur quand la source est commune.',
        photo: photoVille('villeneuve-le-roi', 'groupe-scolaire-paul-bert.jpg', 'Façade en brique sur base de pierre du groupe scolaire Paul-Bert, Villeneuve-le-Roi', 'Le **groupe scolaire Paul-Bert** : un écolier piqué aux chevilles oriente les recherches vers la maison, panier, tapis et canapé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Groupe_Scolaire_Paul_Bert_-_Villeneuve-le-Roi_(FR94)_-_2022-06-07_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Villeneuve-le-Roi : les reconnaître en quatre images',
    intro: 'Une puce file avant qu’on ait pu la détailler ; ses traces, elles, restent. Comparez avec ces quatre images ; au moindre doute, envoyez votre cliché par WhatsApp, notre avis est gratuit.',
    items: [
      {
        nom: 'Puce adulte : un grain brun de 1 à 3 mm qui bondit',
        texte: 'Sans ailes, le corps écrasé de chaque côté, elle se glisse entre les poils et peut s’élever de **18 cm** tout en avançant de **33 cm** d’un seul bond. L’espèce dite « du chat » fournit plus de **90 %** des puces prélevées sur chiens et chats. Et puisque les adultes ne forment que **5 %** de l’effectif, trois ou quatre individus repérés sur le carrelage en annoncent des dizaines d’autres, invisibles.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : celle qui saute aux mollets dans un pavillon villeneuvois, chien, chat ou pas d’animal du tout.' },
      },
      {
        nom: 'Larve : un minuscule ver blanc dans la poussière',
        texte: 'Blanchâtre, allongée, sans pattes, elle reste au sol et ne grimpe jamais sur l’animal. Elle se nourrit dans la poussière du tapis, au fond du panier ou entre les lames du parquet, et pèse **35 %** d’une population. L’aspirateur enlève neuf œufs sur dix d’une moquette ; face aux larves, accrochées aux fibres, son rendement chute entre **15 et 27 %** : sans traitement des sols, elles poursuivent leur croissance.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : sur le coteau, elle vit sous la corbeille du chien ou dans la poussière d’un sous-sol.' },
      },
      {
        nom: 'Cocon : le stade le plus coriace',
        texte: 'Au bout de sa croissance, la larve file un **cocon** qu’on remarque à peine, calé le long des plinthes ou sous les meubles bas. La puce formée à l’intérieur peut y rester **jusqu’à 12 mois** si la pièce demeure fraîche. Ce stade explique la quinzaine de jours pendant laquelle des puces surgissent encore après un traitement avec régulateur de croissance : elles étaient déjà enfermées avant notre arrivée.',
        photo: { ...PH_COCONS, legende: 'Cocons alignés au bas d’un mur : dans une maison de Villeneuve-le-Roi close pendant l’été, ils guettent le retour des habitants.' },
      },
      {
        nom: 'Morsures : en bouquet, au ras des chaussettes',
        texte: 'Trois, quatre, cinq points rouges côte à côte, qui grattent, entre la cheville et le genou : un saut plafonné à 18 cm explique cette géographie. Moustiques et punaises de lit marquent la peau autrement ([puce, punaise ou moustique : comparer les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference)). Si l’une d’elles enfle ou suinte, faites-la voir en officine ou chez votre médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** réunies en bouquet : à Villeneuve-le-Roi aussi, l’insecte vise d’abord le bas des jambes.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-le-Roi au fil de l’année : jardins, retours de congés, sous-sols et chats du quartier',
    paras: [
      'Dans une ville de pavillons, la première source de puces se trouve dehors. Les chats du voisinage franchissent les clôtures du coteau, se couchent sous une terrasse, dans une remise ou derrière une pile de bûches, et y abandonnent des œufs. Les jeunes puces supportent mal le soleil, qui les dessèche (NPIC, université d’État de l’Oregon) : une pelouse exposée leur réussit peu, un recoin sombre et humide leur va très bien. Le chien qui fouille ces coins rentre avec des passagers.',
      'Deuxième scénario : la maison fermée en juillet ou en août. L’animal part en pension ou suit la famille, les puces déjà formées patientent dans leurs cocons, et tout reprend au retour des occupants. Même mécanique pour une maison achetée ou louée après le départ de gens qui avaient un chat : selon l’université du Kentucky, un logement inhabité peut retarder l’émergence des adultes jusqu’à ce que quelqu’un s’y installe. Lisez [ce qu’il faut faire au retour de vacances ou dans un logement resté vide](/blog/puces-retour-de-vacances-logement-vide) avant de défaire les valises.',
      'Troisième piste, celle des maisons sans animal : les **rongeurs**. Rats et souris figurent, avec les animaux sauvages, parmi les porteurs possibles de puces cités par le NPIC. Un sous-sol, un garage, un vide sous plancher où trotte une souris, et les pièces du bas se mettent à piquer sans le moindre chien. Le traitement de la maison s’accompagne alors d’une [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi) pour tarir la source ; un tapis ou un fauteuil chiné reste l’autre suspect à examiner.',
      'Reste la saison. D’après Wikipédia, la commune connaît un climat océanique altéré, aux pluies plutôt faibles et aux hivers froids. Au jardin, la mauvaise saison freine donc les puces. Sous un toit chauffé, en revanche, les sols restent tièdes et le cycle, bouclé en **12 à 174 jours** au gré de la température et de l’humidité, ne s’interrompt pas : une infestation née en octobre grossit jusqu’au printemps sans traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Villeneuve-le-Roi (94290) : notre intervention en quatre temps',
    etapes: [
      { t: 'Quelques questions, puis le prix', x: 'Avez-vous un chien, un chat ? Depuis combien de temps occupez-vous la maison ? Une absence prolongée, un fauteuil chiné récemment ? Vos réponses orientent le traitement. Sur une photo de l’insecte ou des boutons, nous confirmons le diagnostic et chiffrons l’intervention : **dès 120 € TTC** pour un appartement, sur devis pour une maison avec jardin ou un local ([ce que coûte un traitement anti-puces](/tarifs/puces)).' },
      { t: 'Le tour complet de la maison', x: 'Le technicien part du coin où dort l’animal, puis suit ses habitudes : canapé, tapis, chambres, escalier. Dans un pavillon, il descend aussi au sous-sol et au garage et, quand la maison en possède, monte voir les combles, car un rongeur ou un chat entré par une ouverture peut y avoir laissé des puces. Rainures du plancher et bas des plinthes passent sous la lampe torche.' },
      { t: 'Pulvérisation et vapeur', x: 'Il applique un **insecticide professionnel associé à un régulateur de croissance**, qui empêche œufs et larves d’arriver au stade adulte, sur tous les sols parcourus par l’animal et sur les textiles d’ameublement, puis passe la **vapeur sèche** sur canapé, coussins et literie du panier. L’animal, lui, se soigne chez le vétérinaire : nous ne le traitons pas, mais notre venue s’accorde avec son rendez-vous, pour frapper sur les deux fronts.' },
      { t: 'Les semaines d’après', x: 'Une quinzaine de jours durant, des puces vont encore quitter leurs cocons : un coup d’aspirateur quotidien, ou tous les deux jours, sans lessiver les sols à grande eau, et le sac part à la poubelle extérieure. Des puces encore présentes après **4 semaines** justifient parfois un second traitement : la **garantie 1 an** nous ramène alors chez vous **si besoin**, et le certificat de passage reste à votre disposition pour le propriétaire ou la copropriété.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Villeneuve-le-Roi (94290) : cinq situations, cinq réponses',
    cas: [
      { t: 'Le chien qui rentre du jardin en se grattant', x: 'Il porte un collier, et pourtant il se gratte sans relâche. Sous la terrasse ou dans le cabanon, un matou du quartier a pris ses aises et a semé des œufs à l’ombre. Nous intervenons dans la maison, indiquons quoi débroussailler pour faire entrer la lumière, et le vétérinaire revoit la protection du chien.' },
      { t: 'Des boutons dès la première semaine après l’achat', x: 'Les vendeurs avaient un chat, la maison est restée inoccupée pendant les semaines de la vente. Les cartons arrivent, les cocons s’ouvrent. Nous traitons tous les sols, pièces vides comprises, avant l’arrivée des meubles.' },
      { t: 'Un sous-sol squatté par un chat errant', x: 'Soupirail entrouvert, porte de garage mal ajustée : un chat sans maître s’installe pour l’hiver, puis s’en va. Au printemps, la buanderie et l’entrée deviennent des zones de piqûres. Produit et vapeur au sous-sol et dans les pièces du bas ; reste à fermer l’ouverture.' },
      { t: 'Le retour après un mois d’absence', x: 'Maison close en août, chat confié à des proches. Le soir même du retour, les enfants se grattent les chevilles dans le séjour : les puces attendaient, prêtes, au fond de leurs cocons. Chaque pièce où le chat circulait avant le départ reçoit le produit, puis l’aspirateur tourne chaque jour pendant deux semaines.' },
      { t: 'Un rez-de-chaussée du bas de la ville piqué sans animal', x: 'Copropriété récente, aucun chat dans le logement, et pourtant les boutons se multiplient. Les indices mènent au local technique ou à la cave, où des souris ont été repérées. Nous traitons l’appartement, transmettons nos constats au syndic et proposons une intervention contre les [souris à Villeneuve-le-Roi](/souris/villeneuve-le-roi) dans les parties communes.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Villeneuve-le-Roi : locataire, propriétaire ou syndic, à qui revient la dépense ?',
    paras: [
      'En location, la référence reste la loi du 6 juillet 1989 : son article 6 proscrit toute présence de parasites ou d’espèces nuisibles à l’entrée du locataire, et Service-public.fr en fait un critère du logement décent. Concrètement, des piqûres qui surgissent juste après la remise des clés désignent en principe le **propriétaire bailleur** comme payeur : écrivez-lui sans tarder, état des lieux et photos datées à l’appui.',
      'À l’inverse, des puces apportées en cours de bail par votre propre chien ou chat restent en règle générale à votre charge. La donne change quand la source se loge dans les espaces partagés d’un immeuble : cave occupée par des souris, local à vélos où dort un chat. C’est alors au **syndic** ou au bailleur de commander le traitement de ces parties communes, une dépense que la réglementation classe parmi les **charges récupérables** sur les locataires.',
      'Propriétaire occupant ? La maison est à votre charge, jardin compris. Dans tous les cas, notre attestation mentionne les pièces traitées et la cause retenue ([location, copropriété : qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget pour l’élimination des puces dans une maison de Villeneuve-le-Roi ?', a: 'Le traitement d’un appartement démarre **à 120 € TTC**. Pour une maison avec jardin, sous-sol ou étages, nous établissons un devis gratuit, sur photo ou par téléphone, sans nous déplacer ([grille des tarifs puces](/tarifs/puces)).' },
    { q: 'Pouvez-vous venir d’urgence un soir ou un samedi à Villeneuve-le-Roi ?', a: 'Oui, tous les jours de la semaine, en soirée comme le week-end, depuis Saint-Maurice. Un nourrisson piqué passe en priorité.' },
    { q: 'Les chats qui traversent les jardins du coteau peuvent-ils infester ma maison ?', a: 'Oui. Un chat qui se couche sous votre terrasse, dans la remise ou au pied d’une haie y laisse des œufs, que votre chien ou votre propre chat ramène à l’intérieur. Dégagez ces recoins sombres et humides, prisés des jeunes puces.' },
    { q: 'Ma maison du Haut-Pays a un plancher ancien : le traitement est-il différent ?', a: 'Le principe ne change pas, mais le technicien insiste sur les fentes entre les lames et le bas des murs, où larves et cocons échappent à la brosse. Après sa venue, passez l’embout fin de l’aspirateur dans ces rainures quotidiennement, ou un jour sur deux.' },
    { q: 'Mon chien se promène au bord de la Seine : peut-il y ramasser des puces ?', a: 'Le danger se situe plutôt dans les herbes hautes, sur les talus à l’ombre et au contact d’autres bêtes ; les surfaces exposées au soleil dessèchent les jeunes puces. Une protection prescrite par le vétérinaire, renouvelée au bon rythme, reste la meilleure parade.' },
    { q: 'Nous venons d’acheter dans l’ancien lotissement de la Faisanderie et nous sommes piqués : pourquoi ?', a: 'Si les anciens occupants avaient un chien ou un chat, des cocons ont pu rester dans les sols : dans une maison vide, les adultes attendent parfois de nouveaux habitants pour sortir (université du Kentucky). Mieux vaut traiter avant de poser tapis et meubles.' },
    { q: 'Pas d’animal, mais des piqûres dans les pièces du sous-sol : que faut-il soupçonner ?', a: 'Un rongeur ou un chat errant qui a trouvé un passage : soupirail, porte de garage, jour autour d’une canalisation. Nous traitons les pièces touchées et, si des traces de souris ou de rats apparaissent, vous proposons une [dératisation à Villeneuve-le-Roi](/deratisation/villeneuve-le-roi).' },
    { q: 'J’habite une copropriété neuve du bas de la ville : le syndic doit-il agir ?', a: 'Oui, si l’origine se trouve dans les espaces communs (caves, local poubelles, local à vélos) : prévenez-le par courrier, clichés joints. Votre appartement, lui, se traite séparément si les puces y sont montées. Le neuf n’immunise de rien.' },
    { q: 'Nous logeons à la cité Paul-Bert : à qui signaler des puces ?', a: 'Au bailleur, par écrit, avec des photos et votre numéro de logement. Si plusieurs familles du même escalier se font piquer, réclamez une recherche d’origine dans les caves et les halls.' },
    { q: 'Notre maison est restée fermée pendant les vacances : d’où sortent ces puces ?', a: 'Une puce déjà formée peut rester **jusqu’à 12 mois** à l’abri de son cocon quand il fait frais (université de Californie), puis en sortir dès que la maison revit. Aspirez chaque pièce le premier jour, sortez le sac, et appelez-nous si les boutons persistent ([le cycle de vie de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Mon chat ne met jamais le nez dehors : comment a-t-il eu des puces ?', a: 'Elles ont pu venir à lui : par un chien de la maison qui sort, un rongeur dans le bâtiment, l’animal d’un ancien occupant, un coussin récupéré. Pendant que le vétérinaire s’occupe du chat, nous traitons le logement, faute de quoi les puces du sol le recolonisent.' },
    { q: 'Le traitement doit-il inclure le cabanon et la niche du jardin ?', a: 'Oui si le chien y dort ou si un chat y a pris ses quartiers ; nous les ajoutons au devis. Sortez les vieux coussins et couvertures, aérez, laissez entrer le jour : un abri sombre et humide convient aux jeunes puces, un espace sec et lumineux nettement moins.' },
    { q: 'Combien de temps rester dehors après votre passage, avec un bébé ou un chat ?', a: 'Jusqu’à ce que les sols aient fini de sécher ; le technicien vous indique l’heure du retour en fonction du produit. Éloignez l’animal, couvrez l’aquarium pompe arrêtée, et gardez le bébé hors du sol jusqu’au séchage.' },
    { q: 'Pourquoi vois-je encore des puces une semaine après le traitement ?', a: 'C’est prévu : pendant une quinzaine de jours, des adultes émergent de cocons qui existaient déjà (université de Californie), et quelques retardataires peuvent apparaître plusieurs semaines. Poursuivez l’aspiration ; passé **4 semaines**, prévenez-nous, la **garantie 1 an** prévoit un retour si besoin.' },
    { q: 'Les puces peuvent-elles transmettre des vers à la famille ?', a: 'Elles portent le ténia **Dipylidium caninum**, qu’attrape le chien ou le chat qui avale une puce, et un enfant dans de rares cas. En cas de doute, voyez le vétérinaire ou le médecin. Sans puces dans la maison, la chaîne de transmission se rompt.' },
    { q: 'Les fumigènes vendus en magasin suffisent-ils contre les puces ?', a: 'L’université du Kentucky les déconseille face à ces insectes. Larves et cocons vivent au fond des fibres et dans les fentes du sol : c’est là que vise la pulvérisation ciblée de votre **exterminateur**, complétée par l’aspiration.' },
    { q: 'Faut-il jeter le panier ou le tapis infesté ?', a: 'Pas forcément : tout ce qui tolère un lavage à 60 °C passe en machine, le reste reçoit vapeur et produit. Un coussin en lambeaux part à la déchetterie dans un sac fermé.' },
    { q: 'Les puces disparaissent-elles avec le froid à Villeneuve-le-Roi ?', a: 'Pas sous votre toit. Les hivers froids que Wikipédia attribue à la commune ralentissent les puces au jardin, mais une maison chauffée garde des sols tièdes où le cycle (12 à 174 jours) continue.' },
    { q: 'Travaillez-vous aussi dans les villes limitrophes de Villeneuve-le-Roi ?', a: 'Oui : à [Orly](/puces/orly), à [Ablon-sur-Seine](/puces/ablon-sur-seine), à [Athis-Mons](/puces/athis-mons), côté Essonne, ainsi qu’à [Villeneuve-Saint-Georges](/puces/villeneuve-saint-georges) et à [Vigneux-sur-Seine](/puces/vigneux-sur-seine), sur la rive opposée du fleuve. Le reste du département figure sur notre page [puces dans le Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos envoyer pour un devis rapide à Villeneuve-le-Roi ?', a: 'Une puce posée sur une feuille blanche si vous réussissez à en attraper une, les boutons, la corbeille de l’animal et vos sols (carrelage, parquet, moquette). Précisez la surface, le nombre de niveaux et la présence d’un jardin, puis expédiez le tout par WhatsApp, ou composez le **07 68 07 72 19** : estimation gratuite.' },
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
      titre: 'Se débarrasser des puces à Villeneuve-le-Roi (94290) : sept points à retenir',
      points: [
        '**Coût** : à partir de 120 € TTC en appartement, devis offert pour une maison avec jardin ou un local ([prix détaillés](/tarifs/puces)).',
        '**Cible principale** : les sols et les tissus, refuge de 95 % des puces, loin devant le pelage de l’animal.',
        '**Origine recherchée** : animal de la maison, chat du voisinage, maison reprise, retour de congés, rongeur au sous-sol.',
        '**Méthode** : traitement par produit professionnel et régulateur de croissance, vapeur sèche sur canapé et couchage.',
        '**Le vétérinaire en parallèle** : il soigne l’animal pendant que nous nous occupons de la maison.',
        '**Ensuite** : l’aspirateur tourne chaque jour ou presque pendant quinze jours ; retour si besoin, garantie 1 an.',
        '**Urgence** : 7j/7, soirées et week-ends inclus, au départ de Saint-Maurice ; voiture banalisée sur simple demande.',
      ],
    },
    barometre: 'Taille de l’insecte, hauteur de bond, ponte, durée du cycle : nos chiffres proviennent d’universités et d’encyclopédies publiques, listées en fin de page. La méthode complète figure sur notre page [puces : traitement en Île-de-France](/services/puces).',
    interventionNote: 'Vous hésitez encore sur le coupable ? Le questionnaire [identifier un nuisible](/identifier-nuisible) tranche en quelques clics, et le dossier [les puces, tout savoir](/blog/puces-tout-savoir) détaille le rôle de chaque étape de notre intervention.',
    methodes: {
      titre: 'Élimination des puces à Villeneuve-le-Roi : ce que fait chaque outil',
      intro: 'Œufs, larves, cocons et adultes n’occupent pas les mêmes endroits et ne cèdent pas aux mêmes moyens : un outil isolé oublie forcément un stade.',
      items: [
        { t: 'Le produit et son régulateur de croissance', x: 'Appliqué par un technicien Certibiocide sur le sol, le pied des murs et les textiles, il tue les adultes et bloque la maturation des jeunes stades. C’est la pièce maîtresse, car il agit sur ce qui échappe au regard.' },
        { t: 'La vapeur sèche', x: 'Très chaude, elle s’occupe sans produit du canapé, du fauteuil, du coussin du chien ou du matelas d’un panier, en renfort du traitement.' },
        { t: 'L’aspirateur, avant et après', x: 'Redoutable sur les œufs (neuf sur dix ôtés d’une moquette), il peine sur les larves (15 à 27 %) : utile pour préparer et entretenir, insuffisant à lui seul.' },
        { t: 'La machine à laver à 60 °C', x: 'Couvertures, housses, draps et coussin de l’animal y tournent la veille ; le reste attend la vapeur.' },
        { t: 'Ce que nous déconseillons', x: 'Les diffuseurs fumigènes de grande surface, écartés par l’université du Kentucky pour les puces : le traitement doit viser les zones de vie de l’animal, là où se cachent les larves.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos puces à notre société de désinsectisation à Villeneuve-le-Roi',
      items: [
        { t: 'Pas de surprise sur la facture', x: 'Le seuil de 120 € TTC vaut pour un appartement ; une maison du coteau se chiffre gratuitement d’après vos photos.' },
        { t: 'Une enquête sur l’origine', x: 'Chat du voisinage, rongeur, maison reprise, meuble chiné : tant que la cause reste active, les puces reviennent ; nous la cherchons.' },
        { t: 'Le logement dans son ensemble', x: 'Le traitement s’étend à chaque pièce où l’animal se promène, sous-sol et cabanon compris quand c’est utile, pas à la seule chambre des piqûres.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, ils emploient des produits professionnels autorisés et laissent des consignes écrites pour les petits et les bêtes.' },
        { t: 'Une venue discrète', x: 'Sur demande, une voiture banalisée se gare devant chez vous : le voisinage n’a pas à connaître l’objet de notre visite.' },
        { t: 'Un suivi d’un an', x: 'Douze mois de garantie, retour si besoin, attestation pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement avant notre arrivée à Villeneuve-le-Roi',
      faire: [
        'Passer l’aspirateur dans chaque recoin, canapé et dessous des lits compris, et déposer le **sac noué** dehors.',
        'Mettre en machine à **60 °C** la corbeille de l’animal, ses couvertures, les housses et le linge de lit.',
        'Prendre rendez-vous chez le **vétérinaire** pour que l’animal reçoive son soin en même temps.',
        'Ranger tout ce qui traîne au **sol** : chaussures, jouets, cartons, vêtements.',
        'Laisser libre l’accès au **sous-sol**, au garage et au cabanon si l’animal y va.',
      ],
      eviter: [
        'Déclencher un **fumigène** ou vider un aérosol insecticide la veille.',
        'Laver les sols à **la serpillière** juste avant notre venue.',
        'Installer la corbeille dans une **autre pièce** : la surface à traiter s’étend.',
        'Oublier de **soigner l’animal** en comptant sur la seule maison.',
        'Entasser coussins et couvertures au **garage** ou à la cave, où les puces vous attendraient.',
      ],
      note: 'Piqué sans chien ni chat à la maison ? L’article [des puces chez soi sans animal](/blog/puces-maison-sans-animal) recense les causes à vérifier ; une photo nous suffira ensuite.',
    },
    tarifsIntro: 'À Villeneuve-le-Roi, le coût d’un traitement anti-puces varie avec la surface, les étages, un éventuel sous-sol ou cabanon et les pièces où vit l’animal. Nous le chiffrons à distance, sur photo ou au téléphone.',
    garantie: {
      titre: 'Des puces encore là après notre passage à Villeneuve-le-Roi ? Le rôle de la garantie',
      paras: [
        'Une puce aperçue la semaine suivante ne signe pas un échec : les cocons se vident pendant une quinzaine de jours, et l’université du Kentucky tolère quelques retardataires sur plusieurs semaines. Aspirez sans relâche, le produit continue d’agir au sol.',
        'Si l’infestation persiste après **4 semaines**, un nouveau traitement peut s’imposer, couvert par notre **garantie d’un an** : nous revenons, recherchons ce qui l’entretient (animal non soigné, chat du jardin, rongeur, pièce oubliée), puis traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels de Villeneuve-le-Roi : les puces à l’échelle d’un bâtiment',
      intro: 'Copropriété du bas de la ville, cité, local recevant des animaux : quand la source est partagée, plusieurs foyers trinquent. Rapport écrit et attestation à chaque visite.',
      items: [
        { t: 'Copropriétés et syndics', x: 'Enquête dans les caves, les locaux et les cours, pulvérisation dans les espaces communs comme dans les appartements atteints, relais avec la dératisation si des rongeurs sont en cause.' },
        { t: 'Bailleurs sociaux', x: 'Intervention par escalier ou par bâtiment, avec un relevé logement par logement pour suivre l’évolution.' },
        { t: 'Résidences pour seniors et crèches', x: 'Horaires adaptés aux résidents et aux enfants, consignes claires sur le séchage, attestation pour le dossier de l’établissement.' },
        { t: 'Toiletteurs, pensions et propriétaires bailleurs', x: 'Suivi d’un local qui reçoit des animaux, ou d’une maison vacante entre deux locataires, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder la maison sans puces à Villeneuve-le-Roi, une fois notre travail terminé',
      items: [
        { t: 'La protection de l’animal', x: 'Renouvelée au rythme fixé par le vétérinaire, elle reste la première barrière, pour lui comme pour la maison.' },
        { t: 'Les coins d’ombre du jardin', x: 'Débroussaillez sous la terrasse, au pied des haies et derrière le cabanon : baignés de lumière, ces recoins deviennent hostiles aux jeunes puces.' },
        { t: 'Les accès du sous-sol', x: 'Grille au soupirail, bas de porte au garage : un chat errant ou une souris tenu dehors ne dépose plus de puces.' },
        { t: 'Un aspirateur régulier', x: 'Chaque semaine, sols, plinthes et canapé : les œufs disparaissent avant d’éclore.' },
        { t: 'Le linge de l’animal', x: 'Coussin, plaid et housse de la corbeille passent en machine à 60 °C de temps à autre.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Villeneuve-le-Roi (94290) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Un nourrisson criblé de boutons, des nuits blanches à répétition, une maison à relouer sous huitaine : ces **urgences** remontent en tête de notre agenda, soirs et week-ends compris.',
        'Envoyez un cliché par WhatsApp ou composez le **07 68 07 72 19** : vous obtenez un prix et une date. Notre **exterminateur de puces** quitte Saint-Maurice avec pulvérisateur et générateur de vapeur, de quoi venir à bout de toute la maison en une seule visite.',
      ],
    },
    mairieNote: 'À Villeneuve-le-Roi, des puces dues à des chats errants ou à des rongeurs installés dans les espaces communs d’un immeuble regardent en premier lieu le **syndic** ou le **bailleur**. Faute de réponse, et si l’immeuble devient insalubre, la **mairie** peut intervenir au titre de l’hygiène publique dont elle a la charge.',
  },
}

export default fiche
