// Fourmis à Courbevoie (92400) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : la « voie courbe » (Curva Via) : retrouver l’étage de départ dans une ville d’immeubles, de tours et d’hôtels.
// Faits sur la ville : geo.api.gouv.fr (92026) ; Insee RP 2023 ; Wikipédia via maquettes/outils/derat-blocs/dossiers/courbevoie.txt.
// Écartés par prudence : faits divers, personnes, entreprises citées, logements sociaux et pénalités, distances absentes de l’extrait.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92026', 'Courbevoie')
const INSEE = { label: 'Insee, dossier complet, Courbevoie (92026) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92026' }
const WIKI_CB = wiki('Courbevoie', 'origine du nom (Curva Via), quartiers, La Défense, berges réaménagées en 2013, passé viticole, label Ville fleurie, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Courbevoie tire son nom de Curva Via, la voie courbe. C’est aussi une bonne image d’une file de fourmis dans un immeuble : elle contourne, monte, passe derrière un placard et ressort deux étages plus haut. Notre travail consiste à remonter ce trajet jusqu’à son point de départ, puis à confier aux ouvrières un appât destiné à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Courbevoie (92400) : trouver l’étage d’où partent les fourmis',
    paras: [
      'À Courbevoie, 95,9 % des logements sont des **appartements** (Insee, 2023). La commune réunit **82 902 habitants** sur **4,16 km²**, soit **19 926 habitants au km²** selon geo.api.gouv.fr. On y vit donc les uns au-dessus des autres, du Faubourg de l’Arche à Bécon, du Cœur de Ville à Gambetta. Une partie des tours de La Défense se dresse aussi sur son territoire.',
      'Dans ce décor, la question posée à une **société de désinsectisation** n’est pas « où est le jardin ? », mais « de quel étage viennent-elles ? ». Une colonne d’eau, une gaine de câbles ou un joint de façade relient des logements qui ne se connaissent pas. La cuisine où l’on voit les fourmis n’est qu’une étape du parcours. Nous la traitons, bien sûr, mais nous cherchons toujours les autres, avec l’aide des voisins, du gardien ou du syndic quand ils acceptent d’ouvrir une porte.',
      'Nous partons de **Saint-Maurice** pour rejoindre Courbevoie, sept jours sur sept, soirée et week-end inclus. Le **Certibiocide** est détenu par chacun de nos techniciens. L’équipe se charge également des [punaises de lit](/punaises-de-lit/courbevoie), des [puces](/puces/courbevoie), des [anthrènes](/anthrenes/courbevoie) et de la [dératisation à Courbevoie](/deratisation/courbevoie).',
    ],
  },
  chiffres: [
    { valeur: '46 852', texte: 'appartements à Courbevoie, contre 1 407 maisons (Insee, 2023). Le diagnostic suit donc les étages, les gaines et les paliers plus que les allées de jardin.', source: INSEE },
    { valeur: '42,5 %', texte: 'des résidences principales comptent une ou deux pièces, soit 17 082 logements (Insee, 2023). Dans un petit espace, chaque goutte d’appât doit être placée avec soin, loin des mains et des gamelles.', source: INSEE },
    { valeur: '2,5 mm', texte: 'c’est la taille maximale d’une ouvrière de fourmi pharaon. Une photo trop éloignée ne montre rien : approchez l’objectif et posez une pièce à côté.', source: WIKI_PHARAON },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière. Croisée sur un rebord de fenêtre au mois de mai ou de juin, elle surprend, mais une seule ne prouve pas qu’un nid existe chez vous.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Courbevoie : cinq vues de la ville, cinq façons de remonter la piste',
    intro: 'La mairie distingue quatre quartiers, l’Insee en retient sept, dont Les Fauvelles, Stade et La Défense. Pour une fourmi, seuls comptent la hauteur, la matière et le passage. Voici comment nous lisons cinq endroits très différents.',
    zones: [
      {
        nom: 'Le quai et l’horizon des tours : fleurir un rebord en hauteur',
        texte: 'Des pensées, une tulipe et un feuillage gris débordent d’un bac, avec la Seine et les tours au loin. Courbevoie aime les fleurs : elle porte le label « Ville fleurie » au plus haut niveau, quatre fleurs, renouvelé depuis 2006 d’après Wikipédia. Chez vous, une jardinière achetée en motte peut arriver avec quelques passagères. Avant de la poser au dixième étage, soulevez le pot et regardez les trous de drainage. Ce contrôle prend une minute et évite de chercher longtemps une file inexplicable.',
        photo: photoVille('courbevoie', 'courbevoie-la-defense-seine.jpg', 'Jardinière fleurie au premier plan, la Seine, les immeubles de Courbevoie et les tours de La Défense', 'Vers **La Défense** : en hauteur, le dessous d’une jardinière se contrôle avant de soupçonner tout l’immeuble.', 'Poissons1957', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Courbevoie_et_La_D%C3%A9fense_vus_du_pont_de_Levallois.jpg'),
      },
      {
        nom: 'Le parc du Millénaire : des immeubles en gradins',
        texte: 'Autour de la pelouse ronde du parc, au Faubourg de l’Arche, les façades reculent d’étage en étage et laissent la place à de larges terrasses. Certaines sont plantées. Sur ce type de bâtiment, la terrasse de l’un est le plafond de l’autre : une file qui tombe d’un luminaire peut venir du voisin du dessus. Nous demandons alors à voir la terrasse supérieure, ses bacs et ses évacuations d’eau. Le syndic connaît les accès, il faut l’associer dès le départ.',
        photo: photoVille('courbevoie', 'parc-du-millenaire.jpg', 'Les allées et la pelouse du parc du Millénaire à Courbevoie en hiver, entourées d’immeubles à terrasses en gradins', 'Le **parc du Millénaire** : avec des terrasses en gradins, on vérifie celle du dessus avant de traiter le plafond du dessous.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Mill%C3%A9naire_at_Courbevoie_-_2026-01-03.jpg'),
      },
      {
        nom: 'Les vignes de Bécon : la terre au milieu des immeubles',
        texte: 'Des rangs de vigne sous filet, une serre verte, des piquets de bois : ce coin de Bécon rappelle que Courbevoie fut un village de pêcheurs et de vignerons. La culture de la vigne y est longtemps restée une activité importante, d’après Wikipédia. Sur une parcelle cultivée, les fourmis travaillent le sol et n’appellent aucun traitement. Si vous jardinez en ville, retenez le geste du retour : brossez les semelles, secouez le panier dehors, et laissez les cagettes au sec plutôt que dans l’entrée.',
        photo: photoVille('courbevoie', 'vignes-de-becon.jpg', 'Rangs de vigne palissés sous filet, serre-tunnel verte et palmiers en bacs entourés d’immeubles, vignes de Bécon à Courbevoie', 'Les **vignes de Bécon** : au milieu des rangs, les fourmis ont leur place ; ce sont les cagettes rapportées à l’appartement qu’on inspecte.', 'patrick janicek from Courbevoie, France', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:LES_VIGNES_DE_BECON_(45144847112).jpg'),
      },
      {
        nom: 'Rue Jean-Moulin : la meulière et ses consoles de bois',
        texte: 'Il reste à Courbevoie de belles exceptions à la règle de l’immeuble. Rue Jean-Moulin, une demeure jumelée de meulière et de brique porte un grand toit d’ardoise, dont l’avancée repose sur des consoles de bois. Dans une maison de ce style, l’attention se porte sur l’avant-toit, les lucarnes et la gouttière. Une descente qui déborde mouille le bois sans que l’on s’en aperçoive depuis le trottoir. Une paire de jumelles, un jour de pluie, permet de repérer le bois que la fourmi charpentière pourrait choisir.',
        photo: photoVille('courbevoie', 'maison-rue-jean-moulin.jpg', 'Maison en moellons de meulière à chaînages de brique, toit d’ardoise à lucarnes et consoles de bois, derrière une clôture sur muret de pierre, rue Jean-Moulin à Courbevoie', '**Rue Jean-Moulin** : sous un avant-toit à consoles, l’état du bois et de la gouttière oriente le diagnostic.', 'Serge Oin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:IA00129965_maison_jumele%C3%A8rue_Jean_Moulin.jpg'),
      },
      {
        nom: 'Le parc Diderot : escaliers de brique et pentes dallées',
        texte: 'Un plan incliné couvert de dalles grises, des blocs sombres, des gradins de gazon et un escalier de brique : le parc Diderot marie la pierre et l’herbe. C’est le genre de décor, sec en surface et meuble dessous, où la fourmi des gazons peut se tenir sans déranger. Votre résidence reprend peut-être ces matériaux dans sa cour. Si une file quitte l’escalier et rejoint le hall, nous regardons le tapis encastré et la rainure de la porte, puis le local du gardien.',
        photo: photoVille('courbevoie', 'parc-diderot.jpg', 'Escaliers de brique, glacis de dalles grises à blocs d’ardoise et talus de gazon en gradins, immeubles au fond, parc Diderot à Courbevoie', 'Le **parc Diderot** : dans une cour bâtie avec ces matériaux, on surveille le passage entre la dalle et la porte du hall.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Diderot_(1),_Courbevoie.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi monte dans les étages de Courbevoie ? Quatre espèces et leur trajet',
    intro: 'Une même file ne raconte pas la même histoire selon l’espèce. L’une rentre chez elle dans la terre, l’autre n’a jamais quitté le bâtiment. Avant de choisir un traitement, il faut donc savoir laquelle vous avez sous les yeux.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Son trajet : dehors, dedans, dehors.** Elle a son nid dans la terre d’une cour, d’un massif ou d’un bac, et revient avec sa récolte. Foncée, longue de **3 à 5 mm**, elle appartient à une colonie de **5 000 à 15 000** individus selon la saison. Au rez-de-chaussée, cherchez le seuil. Au huitième étage, cherchez d’abord la terrasse et ses pots, la vôtre puis celle d’à côté.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : en étage à Courbevoie, on commence par les bacs de la terrasse.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Son trajet : dedans, toujours dedans.** Jaune pâle, elle mesure de **1,5 à 2,5 mm** et vit toute l’année dans les bâtiments chauffés, immeubles, hôpitaux ou résidences. Dans une ville faite presque entièrement d’appartements, mieux vaut savoir la reconnaître. On peut la voir derrière un robinet, le long d’un coffrage, dans un tiroir. Le réflexe à perdre est la bombe : elle supprime quelques ouvrières et laisse le nid en place.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : si une fourmi jaune se montre en plein hiver, interrogez les voisins de la même colonne.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Son trajet : de la pièce de bois à la nourriture, et retour.** Avec ses **7 à 15 mm**, c’est la plus grande des quatre. Elle a besoin d’un bois **humide ou abîmé** : coffre de volet, bardage de terrasse, avant-toit, fenêtre exposée à la pluie. Ses sexués s’envolent surtout en **mai et juin**, parfois jusqu’en août. Si de la sciure revient au même endroit après un coup de balai, prenez une photo et ne grattez pas.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sur une terrasse courbevoisienne, un habillage de bois qui noircit mérite un contrôle.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Son trajet : quelques pas entre deux dalles.** Cette petite fourmi brun foncé habite les pelouses, les pavés et les dallages. On peut la croiser dans une cour de résidence sans qu’elle entre jamais. Le seul endroit à surveiller est la porte du hall ou du logement en rez-de-chaussée. Tant qu’elle reste dehors, notre conseil est de ne rien dépenser.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : dans une cour dallée, elle ne concerne personne tant qu’elle ne franchit pas le hall.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Courbevoie : comment dresser la carte d’un immeuble en trois soirées',
    paras: [
      'Première soirée : **votre logement**. Éteignez la hotte et la télévision, prenez une lampe et suivez la file sans la toucher. Notez où elle entre dans le mur. L’université du Kentucky recommande exactement cela : suivre les ouvrières jusqu’à leur passage, puis fermer seuils, fenêtres et traversées de tuyaux ou de câbles. Fermer vient après le traitement, jamais avant, sinon la file risque de se déplacer et vous perdez sa trace.',
      'Deuxième soirée : **la colonne**. Sonnez au-dessus, au-dessous et sur le palier. Une seule question suffit : « avez-vous vu des fourmis, et de quelle couleur ? » Reportez les réponses sur un dessin de l’immeuble. Trois croix alignées désignent une gaine ; une croix isolée désigne plutôt une terrasse ou une plante. À Courbevoie, **24 222 résidences principales**, soit six sur dix parmi celles bâties avant 2021, ont été achevées entre 1971 et 2005 selon l’Insee. Demandez au syndic où passent les réseaux verticaux de votre bâtiment : le plan des colonnes vaut toutes les suppositions.',
      'Troisième soirée : **les communs**. Local à vélos, poubelles, hall, massif devant l’entrée. Le gardien ou le conseil syndical peut vous accompagner. Regardez le sol près d’un sac qui a coulé, le pied des distributeurs, le bac à plantes du hall. Ne déposez aucun produit dans ces lieux partagés : c’est au syndic de commander un traitement, avec un affichage pour les résidents.',
      'Votre carte est prête, et elle nous fait gagner un temps précieux. Avec trois photos et ce croquis, nous savons si le devis concerne un logement, une colonne ou une terrasse. Dehors, rien ne presse. Sur les berges de Seine, réaménagées en 2013 avec promenade et belvédère, comme dans les parcs, les fourmis resteront où elles sont, et c’est normal. Pour savoir ce qui se passe à l’intérieur du nid pendant ce temps, lisez [la vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Courbevoie (92400) : quatre moments, de l’interphone au dernier contrôle',
    etapes: [
      { t: 'Avant de venir : l’image et l’étage', x: 'Sur WhatsApp, donnez l’étage, le nombre d’étages du bâtiment et une photo rapprochée. L’appartement est traité **à partir de 120 € TTC**. Copropriété, maison, bureaux ou restaurant : le devis est gratuit et tient compte des accès ([voir les tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'En arrivant : la piste vivante', x: 'Le technicien observe la file en mouvement. Il éclaire le dessous d’évier, l’arrière du lave-vaisselle, la trappe de visite et le bas des fenêtres. Il note le sens de circulation, car la fourmi chargée de nourriture montre la direction du nid.' },
      { t: 'Pendant : un appât, pas un nuage', x: 'Le **gel appât professionnel** correspond à l’espèce reconnue. Déposé sur la piste, il est rapporté au nid et distribué, y compris à la reine. Un bac ou une pièce de bois qui abrite la fourmilière reçoit un traitement ciblé, sur place. Le technicien vous indique les endroits à ne pas nettoyer.' },
      { t: 'Après : fermer et vérifier', x: 'On observe en général un résultat sous **48 h**. Les passages sont colmatés, un contrôle est fait, un second passage a lieu si besoin. La **garantie d’un an** porte sur les zones traitées et une attestation est disponible pour le bailleur, le syndic ou le contrôle d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Courbevoie (92400) : cinq situations types, de l’hôtel à la meulière',
    cas: [
      { t: 'Situation type : la file du plafond', x: 'Des fourmis noires descendent le long d’un spot, dans un salon situé sous une terrasse. Le nid est peut-être dans un bac de l’étage supérieur. On prévient le voisin et le syndic, on traite l’arrivée côté salon et la source côté terrasse, puis on vérifie l’étanchéité du passage.' },
      { t: 'Situation type : le studio meublé', x: 'Vingt mètres carrés, une kitchenette, une poubelle sans couvercle. La file part de la plinthe et rejoint le micro-ondes. Dans si peu d’espace, trois points d’appât bien cachés suffisent parfois. Le technicien montre leur emplacement à l’occupant.' },
      { t: 'Situation type : la chambre d’hôtel', x: 'Un client montre des points jaunes autour du lavabo. La réception bloque la chambre, le personnel d’étage contrôle celles qui touchent la même gaine. Nous passons entre deux séjours, avec un appât sans brouillard, et la direction reçoit une attestation.' },
      { t: 'Situation type : la salle de pause', x: 'Machine à café, sucre en vrac, plantes grasses offertes par un collègue. Lundi matin, la file traverse la table. Notre exterminateur commence par les pots, puis suit la goulotte électrique. Le ménage évite la zone pendant que l’appât agit.' },
      { t: 'Situation type : la maison de meulière', x: 'Sous l’avant-toit, de grandes fourmis entrent dans une console noircie. La gouttière fuit à cet endroit. Les galeries sont traitées, le couvreur répare la descente, puis le bois est repris. Sans cette dernière étape, le nid suivant trouverait la place prête.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans une copropriété de Courbevoie : à qui revient la démarche, à qui revient la facture ?',
    paras: [
      'Séparez deux choses : prévenir et payer. Prévenir est l’affaire de celui qui voit les fourmis, tout de suite et par écrit. Payer dépend de leur origine. Dans un logement loué, l’article 6 de la loi du 6 juillet 1989 met à la charge du bailleur la remise d’un logement **décent**, donc exempt de nuisibles et de parasites d’après service-public.fr. Les **22 226 ménages locataires** de Courbevoie ont là un premier point d’appui.',
      'Quand la source se trouve dans une gaine, un hall ou un massif, la commande passe par le **syndic**. Demandez que le devis soit présenté au conseil syndical avec votre carte des étages : un vote est plus simple quand le problème est dessiné. Le coût de la désinsectisation des communs peut ensuite figurer dans les charges récupérables auprès des locataires.',
      'Il arrive que l’origine reste discutée, une plante chez l’un, un joint chez l’autre. L’avis du technicien aide alors à parler de faits. En cas de désaccord avec le propriétaire, prenez conseil auprès de l’**ADIL** ou saisissez un conciliateur de justice. Les principes sont résumés dans [qui paie le traitement des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous les fourmis dans un appartement de Courbevoie ?', a: 'À partir de **120 € TTC**. Pour une colonne entière, une terrasse, une maison ou un local professionnel, nous préparons un devis gratuit. Indiquez l’étage et le nombre de pièces touchées, et consultez [la page des tarifs](/tarifs/fourmis) pour comprendre ce qui fait varier le montant.' },
    { q: 'Au quinzième étage d’une tour, d’où peuvent venir des fourmis ?', a: 'De trois endroits à vérifier : une plante arrivée avec sa motte, une gaine qui relie les étages, ou une terrasse voisine garnie de bacs. Elles ne viennent pas forcément de la rue. La couleur aide à trancher : noire, cherchez la terre ; jaune et minuscule, cherchez les réseaux.' },
    { q: 'Comment savoir si mes voisins ont des fourmis sans créer de tension ?', a: 'Demandez leur aide plutôt qu’un aveu. Montrez votre photo et dites que vous cherchez le trajet. Un mot dans l’ascenseur, sans numéro d’appartement ni reproche, fonctionne bien. Précisez une adresse de réponse, car certains préféreront vous écrire.' },
    { q: 'Le gardien peut-il poser lui-même un produit contre les fourmis ?', a: 'Il peut surveiller, nettoyer et prévenir le syndic. Pour des parties communes où passent des enfants et des animaux, mieux vaut confier la pose à un technicien Certibiocide. Le gardien reste précieux : il sait quelles portes ouvrir et quels étages se sont déjà plaints.' },
    { q: 'Une cuisine ouverte sur le salon complique-t-elle le traitement ?', a: 'Un peu, car la file a plus de surface à explorer. Nous suivons surtout le socle des meubles et l’îlot central, qui cache des tuyaux et des câbles. L’appât se place sous ce socle ou à l’arrière. Retirez une plinthe de cuisine si elle se déclipse facilement, et passez une lampe rasante.' },
    { q: 'Le bloc de climatisation peut-il servir d’entrée aux fourmis ?', a: 'Le trou percé pour les tuyaux, oui, s’il est mal rebouché. Observez le mur autour du passage, dedans et dehors. Nous évitons de poser du gel près d’un flux d’air ou d’un point qui goutte. Une fois la file éteinte, un joint adapté ferme l’ouverture.' },
    { q: 'Je loue mon appartement en meublé de tourisme à Courbevoie : que faire entre deux voyageurs ?', a: 'Traitez dès le premier signalement et informez l’arrivant de l’emplacement des appâts. Demandez au ménage de ne pas laver ces points. Fournissez des boîtes fermées pour le sucre et une poubelle à couvercle. Si l’espèce est la pharaon, prévenez aussi le syndic.' },
    { q: 'Les fourmis abîment-elles les fenêtres en aluminium ou en PVC ?', a: 'Non, elles ne creusent pas ces matières. Elles se contentent de passer par un joint fatigué ou par les orifices d’évacuation de l’eau. Ne bouchez pas ces orifices, ils servent à drainer la fenêtre. Le bon traitement consiste à éteindre la colonie, pas à condamner le châssis.' },
    { q: 'Le ravalement de l’immeuble commence bientôt : faut-il attendre pour traiter ?', a: 'Non, si une file entre chez vous. Signalez-la même au syndic avant le chantier : les compagnons pourront reprendre le joint repéré. Demandez que les bacs déplacés pendant les travaux soient examinés avant d’être remis en place.' },
    { q: 'J’ai une maison à Courbevoie, êtes-vous équipés pour le toit et le jardin ?', a: 'Nous inspectons ce qui est accessible, combles, avant-toit visible, jardin et dépendances. Si la zone exige un échafaudage, le couvreur prend le relais pour ouvrir. Le traitement vient au moment où le bois est atteignable, et le devis précise ce qui dépend de chacun.' },
    { q: 'Faut-il quitter l’appartement pendant l’intervention contre les fourmis ?', a: 'Non, la pose d’un gel ne l’exige pas. Restez disponible pour montrer les endroits observés et ouvrir les placards. Si le technicien doit traiter un nid dans un bac ou un bois, il vous dira quelle zone laisser au calme et pendant combien de temps.' },
    { q: 'Un vinaigre blanc sur la piste suffit-il à les faire partir ?', a: 'Il nettoie la surface, rien de plus durable. La colonie reste en place et d’autres ouvrières peuvent prendre un nouveau chemin. Vous perdez au passage le tracé utile au diagnostic. Attendez que nous ayons vu la file, puis reprenez votre ménage habituel hors des points traités.' },
    { q: 'Combien de temps l’appât reste-t-il dans la cuisine ?', a: 'Jusqu’à ce que les ouvrières ne viennent plus. L’université de Californie parle de 5 à 10 jours pour une baisse nette, et de plusieurs semaines pour une colonie complète. Lors du contrôle, nous regardons ce qui a été consommé et nous renouvelons les gouttes si besoin. D’ici là, laissez ces points tranquilles, même s’ils semblent vides.' },
    { q: 'Des fourmis peuvent-elles arriver avec un colis ou un meuble livré ?', a: 'Oui, si l’objet a séjourné dehors ou dans un local infesté. Ouvrez les cartons sur la terrasse ou près de l’entrée et pliez-les aussitôt. Une dizaine de fourmis sans reine ni file régulière ne forme pas une colonie installée ; surveillez quelques jours.' },
    { q: 'Que faire en urgence si des fourmis ailées sortent d’une bouche d’aération ?', a: 'Fermez la porte de la pièce, gardez deux ou trois insectes dans un bocal et aspirez les autres. N’obstruez pas l’aération et n’y vaporisez rien. Envoyez la photo au **07 68 07 72 19** : ailés de fourmi et autres insectes volants se confondent facilement.' },
    { q: 'La garantie d’un an joue-t-elle si le voisin du dessus n’a pas fait traiter ?', a: 'Elle joue sur les zones traitées chez vous. Si la source se maintient à un autre étage, nous vous le disons clairement, car la solution durable passe alors par ce logement ou par le syndic. Notre attestation peut appuyer votre demande.' },
    { q: 'Intervenez-vous dans les bureaux de La Défense situés à Courbevoie ?', a: 'Oui, en horaires décalés si vous le souhaitez. Prévoyez un badge, un contact sur place et la liste des espaces de restauration. Une plante d’intérieur et une goulotte de câbles sont les deux premiers points contrôlés. Un véhicule sans marquage est possible sur demande.' },
    { q: 'Quelles villes autour de Courbevoie desservez-vous contre les fourmis ?', a: 'Toutes les communes voisines. Suivez les pages [Puteaux](/fourmis/puteaux), [Neuilly-sur-Seine](/fourmis/neuilly-sur-seine), [Levallois-Perret](/fourmis/levallois-perret), [La Garenne-Colombes](/fourmis/la-garenne-colombes), [Asnières-sur-Seine](/fourmis/asnieres-sur-seine) et [Nanterre](/fourmis/nanterre). Bois-Colombes, également limitrophe, est desservie de la même façon.' },
    { q: 'Mon syndic tarde à répondre : puis-je faire traiter mon seul logement ?', a: 'Oui, et cela soulage la cuisine. Dites-nous que d’autres étages sont touchés, afin que nous vous annoncions honnêtement ce qu’un traitement isolé peut obtenir. Continuez en parallèle à relancer le syndic par écrit, avec la carte des étages en pièce jointe.' },
    { q: 'Comment être sûr que ce n’est pas un autre petit insecte ?', a: 'Comparez-le aux photos de notre [aide à l’identification](/identifier-nuisible). Une fourmi a la taille marquée et des antennes coudées, et elle circule en file. Pour aller plus loin, la page [fourmis en Île-de-France](/fourmis) décrit chaque espèce en détail.' },
  ],
  faqComplete: true,
  sources: [
    GEO, INSEE, WIKI_CB, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS,
    KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Courbevoie (92400) : la marche à suivre en 7 étapes courtes',
      points: [
        '**Observer** : suivre la file à la lampe, sans la nettoyer.',
        '**Photographier** : de près, avec une pièce de monnaie pour l’échelle.',
        '**Demander** : le voisin du dessus, celui du dessous et le gardien.',
        '**Prévenir** : le bailleur ou le syndic, par un écrit daté.',
        '**Chiffrer** : appartement dès 120 € TTC, devis gratuit pour tout autre cas.',
        '**Traiter** : gel appât adapté à l’espèce, nid visé directement s’il est accessible.',
        '**Garder le résultat** : colmatage, contrôle et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Logements, hôtels et périodes de construction : chiffres Insee. Tailles, durée d’action d’un appât et conseils de colmatage : encyclopédies et universités. Chaque lien est donné en bas de page, pour que vous puissiez vérifier par vous-même.',
    interventionNote: 'Notre manière de travailler, commune à toute l’Île-de-France, est expliquée sur la page [traitement des fourmis](/services/fourmis). Un insecte brun qui file se cacher dès que vous allumez n’est probablement pas une fourmi : montrez-le-nous avant d’acheter quoi que ce soit.',
    methodes: {
      titre: 'Notre traitement anti-fourmis à Courbevoie : ce que l’on pose, où, et pourquoi',
      intro: 'En immeuble, la quantité de produit compte moins que son emplacement. Cinq choix expliquent notre façon de faire.',
      items: [
        { t: 'De petites gouttes, à couvert', x: 'Derrière une plinthe de cuisine, au dos d’une trappe, sous un rebord : le gel se trouve sur la route des fourmis et hors de celle des habitants.' },
        { t: 'Un appât par espèce', x: 'Celui qui convient à la fourmi noire ne sera pas forcément accepté par la pharaon. Si les ouvrières passent sans s’arrêter, nous changeons d’appât au lieu d’en rajouter.' },
        { t: 'Un traitement direct pour les bacs', x: 'Lorsque le nid est dans une jardinière, il est traité dans son pot, à l’écart des autres plantes, sans arroser de produit toute la terrasse.' },
        { t: 'Des joints posés à la fin', x: 'Fermer trop tôt risque de déplacer la file vers une autre pièce. Nous attendons que le passage soit désert pour reprendre le tour d’un tuyau ou d’un câble.' },
        { t: 'Aucun diffuseur automatique', x: 'D’après l’université du Kentucky, ces appareils n’atteignent pas les insectes abrités dans les cloisons. En immeuble, la fumée incommode les occupants et la colonie poursuit sa vie.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Courbevoie : ce que notre société de désinsectisation apporte à un immeuble',
      items: [
        { t: 'Une lecture verticale', x: 'Nous raisonnons par colonne et par façade, pas seulement par appartement.' },
        { t: 'Un appât réfléchi', x: 'Il vise l’élimination de la colonie, et non la disparition de la file pour le week-end.' },
        { t: 'Des mots pour le syndic', x: 'Étages, origine probable, travaux à prévoir : vous transmettez une information utilisable.' },
        { t: 'Des horaires souples', x: 'Le soir ou le samedi, quand les voisins sont chez eux et peuvent ouvrir.' },
        { t: 'Une offre lisible', x: 'Le devis distingue le logement, la terrasse et les communs.' },
        { t: 'Des professionnels certifiés', x: 'Le Certibiocide atteste de leur formation à l’usage des produits.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Courbevoie : préparer la piste sans la perdre',
      faire: [
        'Dessiner la **colonne** et cocher les étages concernés.',
        'Déclipser la **plinthe** de cuisine si elle vient sans forcer.',
        'Isoler les **plantes** visitées sur un plateau.',
        'Réserver un **code d’accès** ou prévenir le gardien.',
        'Mettre **café, sucre et fruits** hors de portée.',
      ],
      eviter: [
        'Passer du **vinaigre** sur la file.',
        'Descendre un **pot infesté** dans le hall.',
        'Vaporiser dans une **gaine** ou une bouche d’aération.',
        'Coller un **mot accusateur** dans l’ascenseur.',
        'Boucher les **trous d’évacuation** des fenêtres.',
      ],
      note: 'Pour tenir quelques jours avec une file dans la cuisine, suivez [nos conseils contre les fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Un appartement de Courbevoie avec une seule pièce touchée relève du tarif de départ. Le devis évolue si une terrasse, plusieurs étages ou des locaux communs sont concernés. Votre croquis de la colonne est donc le document le plus utile à joindre aux photos.',
    garantie: {
      titre: 'Un an de garantie à Courbevoie : ce qui est couvert, étage par étage',
      paras: [
        'La garantie dure **douze mois** et suit les zones traitées : votre cuisine, votre salle d’eau, votre terrasse si elle a fait partie de l’intervention. Quand la même fourmi y revient, vous nous adressez une photo et nous programmons un contrôle, avec un complément d’appât si besoin.',
        'Pour une copropriété, on raisonne zone par zone : tel palier, telle gaine, tels logements. Un étage qui n’a pas ouvert sa porte n’est pas couvert, et il peut relancer le problème. C’est pourquoi nous conseillons d’afficher la date de passage à l’avance et de prévoir une solution pour les absents.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et restaurants de Courbevoie : un traitement des fourmis calé sur votre activité',
      intro: 'La commune aligne **13 hôtels** et **2 465 chambres** d’après l’Insee, à côté des tours de bureaux et des restaurants. Dans ces lieux, quelques fourmis suffisent à inquiéter un client.',
      items: [
        { t: 'Hôtels', x: 'La femme ou le valet de chambre voit la file avant tout le monde. Un numéro à appeler et une photo type en office accélèrent le signalement. Nous traitons la chambre et vérifions celles qui partagent la gaine.' },
        { t: 'Restaurants d’entreprise et cafés', x: 'Nous intervenons cuisine arrêtée, en ciblant réserve, plonge et distributeurs de boissons. L’attestation s’ajoute aux documents attendus au titre du règlement (CE) 852/2004.' },
        { t: 'Plateaux de bureaux', x: 'Nous montrons où sont les appâts, afin que l’équipe de nettoyage les contourne. Les plantes livrées sont examinées à leur arrivée plutôt qu’après la première plainte.' },
        { t: 'Syndics et gestionnaires', x: 'Une visite unique des logements signalés et des communs évite les devis dispersés. Nous précisons ce qui relève du traitement et ce qui revient au plombier ou au façadier.' },
      ],
    },
    prevention: {
      titre: 'Garder les fourmis hors d’un appartement courbevoisien : cinq contrôles rapides',
      items: [
        { t: 'Le pot neuf', x: 'Regardez la motte et la soucoupe avant de rentrer une plante, même offerte.' },
        { t: 'La trappe', x: 'Ouvrez deux fois par an la trappe de visite de la salle d’eau, lampe en main.' },
        { t: 'Le socle', x: 'Aspirez les miettes sous les meubles de cuisine : c’est là qu’elles s’accumulent sans que personne les voie.' },
        { t: 'La terrasse', x: 'Surélevez les bacs pour voir dessous et laissez un vide entre le feuillage et le mur, comme le conseille l’université de Californie pour les plantations.' },
        { t: 'Le palier', x: 'Un voisin qui signale une file mérite une réponse le soir même : votre étage est peut-être le suivant.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Courbevoie (92400) : appeler, décrire, patienter utilement',
      paras: [
        'Un restaurant à ouvrir, une chambre d’hôtel occupée, un nourrisson dont le lit touche la file : l’**urgence** se juge à ce que les fourmis atteignent, pas à leur nombre. Appelez le **07 68 07 72 19**, tous les jours, y compris le soir et le week-end.',
        'Trois informations nous suffisent pour démarrer : l’étage, la couleur de la fourmi et le lieu exact. Nous vous donnons ensuite les gestes adaptés et un rendez-vous. Pour une fourmi isolée sur un rebord de fenêtre, une photo et deux jours d’observation font parfaitement l’affaire.',
      ],
    },
    mairieNote: 'Les fourmis d’un parc, d’un quai ou d’une rue de Courbevoie relèvent de la mairie. Celles d’un hall, d’une gaine ou d’une cour privée relèvent du syndic ou du bailleur : écrivez-leur en indiquant l’étage, la date et la couleur de l’insecte.',
  },
}

export default fiche
