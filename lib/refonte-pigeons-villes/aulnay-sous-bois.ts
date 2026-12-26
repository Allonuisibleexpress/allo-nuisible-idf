// Dépigeonnage à Aulnay-sous-Bois (26/12/2026). Angle : le pavillon et son jardin ; le ramier dans l’arbre, le biset sur le toit, deux oiseaux et deux réponses.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/aulnay-sous-bois.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('93005', 'Aulnay-sous-Bois')
const INSEE: Source = { label: 'Insee, dossier complet, Aulnay-sous-Bois (93005) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93005' }
const WIKI_AULNAY = wiki('Aulnay-sous-Bois', 'occupation des sols, quartiers, parcs, canal de l’Ourcq')

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Celui du cerisier ne vous gêne pas, celui du faîtage vous réveille à l’aube. À Aulnay-sous-Bois, ville de maisons et de jardins, tous les pigeons n’appellent pas la même réaction. Nous vous aidons à faire le tri, puis nous protégeons ce qui doit l’être : le toit, la gouttière, la lucarne, la terrasse.',
  societe: {
    titre: 'Société de dépigeonnage à Aulnay-sous-Bois (93600) : du portail au faîtage',
    paras: [
      'Une maison se visite de l’extérieur. On part du portail, on longe la façade, on regarde sous le débord du toit, on termine au fond du jardin, d’où l’on voit enfin l’autre versant. C’est le trajet que notre **société de dépigeonnage** suit ou vous demande de suivre, téléphone à la main. En dix photos, on sait si l’oiseau vient pour l’arbre, pour la mangeoire ou pour les combles.',
      'D’après Wikipédia, les zones pavillonnaires couvrent **44 %** du territoire, les zones industrielles 30 % et les parcs 15 %. Un particulier y a donc un avantage sur celui qui vit en grand immeuble : il décide seul de ce que l’on pose chez lui. Il a aussi un inconvénient. Personne d’autre ne surveille son toit, et un nid peut y rester ignoré une saison entière.',
      'Nous venons de **Saint-Maurice** par l’A86 et l’A3, tous les jours de la semaine, sans majoration le soir. Le jardin réserve d’autres surprises ? Les fourmilières sous la terrasse sont traitées dans [fourmis à Aulnay-sous-Bois](/fourmis/aulnay-sous-bois), les terriers dans [dératisation à Aulnay-sous-Bois](/deratisation/aulnay-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '13 095', texte: 'maisons à Aulnay-sous-Bois, soit 39,4 % des logements : près de quatre foyers sur dix ont un toit rien qu’à eux, qu’ils sont seuls à surveiller.', source: INSEE },
    { valeur: '153 hectares', texte: 'd’espaces verts dans la commune. Les arbres peuvent y héberger des ramiers, qui n’ont aucune raison de quitter leur branche pour votre gouttière.', source: WIKI_AULNAY },
    { valeur: '7 à 8 couvées', texte: 'par an, au plus, pour un couple de bisets. Un grenier resté ouvert peut donc servir plusieurs fois dans la même année.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes annuelles pour un oiseau, au maximum. La Ville de Paris signale aussi leur acidité et les conduits bouchés par les débris.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Aulnay-sous-Bois : la bonne protection selon la maison et son quartier',
    intro: 'Le chemin de fer sépare un sud résidentiel d’un nord de grands ensembles, avec le Vieux Pays au milieu. Le profil des toits raconte cette géographie.',
    zones: [
      {
        nom: 'Le Vieux Pays et la demeure Gainville',
        texte: 'La **demeure Gainville**, dans le parc des Cygnes, passe pour la doyenne des maisons de la ville. Autour d’elle, l’ancien village conserve des murs et des dépendances d’un autre temps. Une grange, un grenier à lucarne, un pignon percé d’un jour d’aération : ces volumes hauts et secs ont de quoi plaire. Avant de grillager, on ouvre, on éclaire, on vérifie. Un grenier de village sert parfois de logis à un moineau, qui est protégé.',
        photo: photoVille('aulnay-sous-bois', 'gainville.jpg', 'La demeure Gainville dans le parc des Cygnes à Aulnay-sous-Bois', 'La **demeure Gainville** : les vieux toits demandent une inspection avant la moindre fermeture.', 'Suaudeau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aulnay-sous-Bois,_Demeure_Gainville.jpg'),
      },
      {
        nom: 'La gare et le quartier du Parc',
        texte: 'Ouverte en **1875**, la gare a fait pousser autour d’elle un quartier de maisons, puis des commerces et de petits immeubles. Ici, le balcon du premier étage côtoie la lucarne du pavillon voisin. Une boutique à enseigne plate peut subir les mêmes salissures qu’un particulier, avec des clients dessous. Des **pics** traitent la ligne de l’enseigne ; pour un store, on vérifie que le mécanisme garde sa course.',
        photo: photoVille('aulnay-sous-bois', 'gare.jpg', 'Le bâtiment de la gare d’Aulnay-sous-Bois', 'La **gare**, point de départ des quartiers de maisons : autour, commerces et pavillons partagent les mêmes rebords.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Aulnay_Bois_-_Aulnay-sous-Bois_(FR93)_-_2022-08-20_-_1.jpg'),
      },
      {
        nom: 'Le parc Dumont et ses grandes maisons',
        texte: 'La **villa Dumont** associe pierre claire, corniche et toit d’ardoise, au milieu de grands chênes. Des arbres adultes, un toit pentu, une ligne de corniche. Le ramier garde les branches, le biset préfère la pierre. Quand une maison possède les deux, on évite de tailler dans la panique : c’est la corniche que l’on équipe. Un **fil tendu** y reste discret et respecte le dessin de la façade.',
        photo: photoVille('aulnay-sous-bois', 'villa-dumont.jpg', 'Maison de pierre claire à corniche et toit d’ardoise, aile moderne à escalier métallique, massifs denses et grands chênes, villa Dumont', 'La **villa Dumont** : l’arbre et la corniche se touchent presque, mais ils n’attirent pas le même pigeon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Dumont_-_Aulnay_Bois_-_2020-08-22_-_1.jpg'),
      },
      {
        nom: 'Nonneville, Chanteloup et le canal de l’Ourcq',
        texte: 'Au sud-est, des rangées de pavillons s’étirent jusqu’au **canal de l’Ourcq** et à ses talus plantés. Le jardin y prolonge la maison : véranda, appentis, garage au fond. Le pigeon s’installe rarement dans l’herbe, il observe depuis un point haut. Cherchez donc la **panne faîtière** du garage ou le bord de la véranda. Un petit toit oublié, à trois mètres du sol, peut suffire à salir toute une terrasse.',
        photo: photoVille('aulnay-sous-bois', 'canal-ourcq-berges.jpg', 'Le canal de l’Ourcq rectiligne entre deux talus herbeux et des rangées d’arbres sans feuilles, pavillons à droite, à Aulnay-sous-Bois', 'Le **canal de l’Ourcq** et les pavillons qui le bordent : au jardin, on surveille d’abord les petits toits.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_Aulnay_Bois_3.jpg'),
      },
      {
        nom: 'La Rose-des-Vents, les Mille-Mille et les parcs du nord',
        texte: 'Depuis les vallons du **parc Robert-Ballanger**, on aperçoit des tours au loin. Au nord, l’habitat collectif reprend la main et les toits-terrasses remplacent les tuiles. Les Perrières et les Ormes y forment cependant des îlots de pavillons. Un occupant en étage protège sa loggia par un **filet** ; pour la toiture, l’acrotère ou la façade, la demande remonte au bailleur, qui peut nous solliciter pour un devis.',
        photo: photoVille('aulnay-sous-bois', 'parc-ballanger-2.jpg', 'Les vallons du parc Robert-Ballanger à Aulnay-sous-Bois, des pelouses, un plan d’eau et des tours au loin', 'Le **parc Robert-Ballanger** : prairies devant, immeubles derrière, et deux façons de se protéger.', 'Hervé Suaudeau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aulnay-sous-Bois,_Parc_Robert_Ballanger.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Le pigeon de l’arbre et le pigeon du toit : le face-à-face d’Aulnay-sous-Bois',
    intro: 'Avant de nous appeler, posez-vous à la fenêtre dix minutes. Où se pose-t-il en arrivant ? Cette seule observation peut vous épargner une dépense inutile.',
    items: [
      {
        nom: 'Sur la tuile : le biset',
        texte: 'Il arrive droit sur le faîte, marche, roucoule, puis se glisse sous une avancée. Sa taille est moyenne, sa gorge **chatoyante**, son dos gris. À l’origine, c’est un oiseau de falaise ; une charpente sèche derrière une tuile cassée fait un bon substitut. S’il transporte des brins, il ne passe plus, il s’installe.',
        photo: { ...PH_BISET, legende: 'Un couple de **bisets**. Vus à deux sur votre faîtage plusieurs matins de suite, ils cherchent un logement.' },
      },
      {
        nom: 'Dans le feuillage : le ramier',
        texte: 'Il décolle d’un arbre dans un claquement d’ailes sonore. Il est **corpulent**, vineux au poitrail, avec deux taches claires au cou chez l’adulte. S’il niche dans votre haie, aucun traitement n’a lieu d’être : l’arbre est sa maison habituelle. S’il s’aventure dans la jardinière d’une terrasse, on peut fermer cette terrasse une fois le nid quitté.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** et deux jeunes. Dans un arbre de jardin, la meilleure intervention est de ne pas intervenir.' },
      },
      {
        nom: 'Le nid de haie, le nid de grenier',
        texte: 'Même aspect négligé, conséquences opposées. Celui de la haie se respecte jusqu’à ce qu’il soit vide, ce qui oblige à **reporter la taille**. Celui du grenier se respecte aussi tant qu’il contient des œufs ou des jeunes. Ensuite seulement, on débarrasse, on nettoie et l’on grillage l’entrée.',
        photo: { ...PH_NID, legende: 'Un **nid garni** : l’article L. 424-10 du code de l’environnement interdit de l’enlever ou de l’abîmer.' },
      },
      {
        nom: 'Les traces sur la terrasse et dans la gouttière',
        texte: 'Des taches en ligne sous la gouttière accusent le **chéneau**. Des taches rondes sous une branche accusent l’arbre. La différence saute aux yeux quand on marque les emplacements à la craie. Un amas sec sous les tuiles demande des précautions, car sa poussière peut véhiculer l’ornithose.',
        photo: { ...PH_FIENTES, legende: 'Un **tas de fientes sèches** : dans un grenier, on n’y touche pas sans masque ni eau.' },
      },
    ],
  },
  local: {
    titre: 'Un pavillon, ses quatre versants : l’enquête que chacun peut mener à Aulnay-sous-Bois',
    paras: [
      'Commencez par **le côté rue**. C’est le plus propre, celui que l’on repeint. Un appui de fenêtre sali y saute aux yeux. Levez le regard jusqu’au bord du toit : une tuile de travers, une planche de rive disjointe ou un trou de la taille d’un poing sont des entrées possibles. Notez-les, même si vous n’avez vu aucun oiseau.',
      'Passez ensuite **le long du mitoyen**, l’endroit que l’on ne traverse que pour sortir les bacs. La descente d’eau s’y trouve, avec ses plumes au pied. Si la gouttière déborde à cet endroit alors qu’il a peu plu, un bouchon s’est formé. Tiges et débris y retiennent les feuilles, et l’eau cherche un autre chemin, vers la façade.',
      'Arrive **le jardin**, vu depuis la clôture du fond. De là, on découvre enfin le versant arrière, la souche de cheminée, la verrière de la véranda. Profitez-en pour regarder votre pelouse comme un oiseau la verrait : table laissée sale, seau de graines, compost ouvert. Rien n’oblige à renoncer aux oiseaux, il s’agit de ne pas dresser le couvert sur le toit.',
      'Terminez par **l’intérieur**. En plein jour, sous les combles, éteignez la lampe. Le moindre rai de soleil révèle une ouverture. Approchez sans marcher sur l’isolant ni sur les dépôts, observez, puis ressortez. Ces quatre étapes prennent une demi-heure et nous permettent d’établir un devis bien plus juste que « il y a des pigeons sur ma maison ».',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’un pavillon à Aulnay-sous-Bois (93600) : le déroulement',
    etapes: [
      { t: 'Le tri des oiseaux', x: 'Avec vos photos, nous distinguons le ramier de passage du couple qui niche sous les tuiles. Un rebord ou un balcon simple est traité **pour 150 € TTC et plus, protection installée**. Combles, faîtage, façade et toiture reçoivent un devis gratuit ([nos prix en détail](/tarifs/pigeons)).' },
      { t: 'La visite des combles', x: 'On cherche l’entrée, le nid, l’épaisseur du dépôt. S’il reste une couvée, on referme la trappe et l’on attend. Sinon, la zone est préparée : accès libre, objets déplacés par vos soins, fenêtre de toit entrouverte.' },
      { t: 'Le ramassage humide', x: 'Fientes, plumes et tiges sont mouillées, ramassées et mises en sac fermé. Une **désinfection** suit. L’isolant très souillé, lui, peut demander un remplacement, travail qui revient à un artisan spécialisé en isolation.' },
      { t: 'La fermeture du toit', x: 'Grillage sur l’ouverture, pics ou fil sur la ligne de perchage, filet sur une terrasse couverte. L’accès au toit est étudié au devis, nacelle si besoin. Pendant **un an**, nous revenons reprendre la pose si les oiseaux trouvent un passage.' },
    ],
  },
  cas: {
    titre: 'Pas besoin d’exterminateur dans un jardin d’Aulnay-sous-Bois : cinq exemples pour s’en convaincre',
    cas: [
      { t: 'Le ramier du cerisier', x: 'Exemple imaginé : un propriétaire veut couper l’arbre parce qu’un pigeon y couve. Notre réponse serait simple. Ne coupez pas, n’approchez pas, bâchez la table dessous. Dans quelques semaines, le nid sera vide, et vous n’aurez rien dépensé.' },
      { t: 'La tuile envolée', x: 'Prenons une maison après un coup de vent. Une tuile manque, un couple s’engouffre. Le couvreur doit la remplacer, mais seulement après contrôle, sous peine d’enfermer les oiseaux. Nous nettoyons, il répare, et l’ordre des deux passages compte.' },
      { t: 'La véranda tachée', x: 'Une famille fictive lave son toit vitré tous les dimanches. Le perchoir se trouve deux mètres plus haut, sur la gouttière. En équipant ce bord, on épargne le vitrage. Laver sans protéger, c’est offrir une piste propre.' },
      { t: 'Le garage du fond', x: 'Porte fermée mais imposte cassée, des plumes sur la voiture qui ne roule plus. Dans cette situation type, l’inspection précède tout. Si le lieu est vide, un grillage sur l’imposte et un nettoyage humide règlent l’affaire en un chantier.' },
      { t: 'La maison en vente', x: 'Supposons des combles souillés découverts juste avant une visite d’acheteur. Le vendeur cherche une solution propre, pas un cache-misère. Un devis de dépigeonnage montre ce qui sera nettoyé, ce qui sera fermé et ce qui attend l’avis d’un couvreur. L’acheteur, lui, voit que la question a été prise au sérieux.' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon loué, maison en propriété, appartement : qui règle les frais de pigeons ?',
    paras: [
      '**Propriétaire occupant**, vous commandez et vous payez, sans assemblée ni délai de vote. C’est la situation de **45,1 %** des ménages de la commune, d’après l’Insee, appartements compris. Interrogez votre assureur si une infiltration a suivi un engorgement : nous ne pouvons pas répondre à sa place, mais les photos du nid seront utiles.',
      '**Locataire d’une maison**, vous entretenez ce qui est accessible. Le dégorgement des gouttières et le nettoyage des terrasses sont cités dans les réparations locatives par Service-public.fr. Une tuile manquante, une lucarne pourrie ou un filet à fixer concernent le **bailleur**. Prévenez-le sans attendre : plus le nid est jeune, plus la discussion est simple.',
      '**Entre voisins**, le toit d’à côté peut être à l’origine de vos salissures. Rien ne vous autorise à y monter. Montrez la photo, puis proposez de demander un devis commun si les deux maisons sont accolées. Un voisin prévenu calmement aide plus qu’un voisin accusé. Pour un logement collectif, suivez notre mode d’emploi [syndic, bailleur, locataire](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Des pigeons dorment sur mon toit à Aulnay-sous-Bois : sont-ils aussi dans les combles ?', a: 'Pas nécessairement. Regardez, en journée, si l’un d’eux disparaît sous une tuile, puis inspectez l’intérieur lampe éteinte. Des plumes au sol, un roucoulement proche ou un jour dans la couverture justifient une visite.' },
    { q: 'Un ramier niche dans mon arbre, pouvez-vous l’enlever ?', a: 'Non, et ce n’est pas souhaitable. Les nids et les œufs ne doivent être ni enlevés ni détruits intentionnellement. Repoussez la taille, protégez le mobilier de jardin, et l’arbre vous sera rendu quand les jeunes auront pris leur envol.' },
    { q: 'Quel est le tarif du dépigeonnage d’une maison à Aulnay ?', a: 'Un élément simple, rebord ou balcon, commence à **150 € TTC avec sa pose**. Un faîtage, une façade ou un grenier dépend de l’accès et du nettoyage : le devis est gratuit. La page [prix d’un dépigeonnage](/tarifs/pigeons) donne les repères.' },
    { q: 'Faites-vous vous-mêmes le dépigeonnage des toitures ?', a: 'Oui. Notre équipe traite les toitures et les façades, en plus des balcons, fenêtres et cours. Tout passe par un devis, où l’accès est étudié, avec une nacelle si besoin. En revanche, remplacer des tuiles reste l’affaire d’un couvreur.' },
    { q: 'Ma maison est près du canal de l’Ourcq : dois-je prendre des précautions particulières ?', a: 'Les mêmes qu’ailleurs, en regardant davantage les annexes. Un garage ou un abri au fond d’une parcelle se contrôle moins que la maison. Deux tours du jardin par an, jumelles en main, donnent déjà une bonne image de la situation.' },
    { q: 'Le parc du Sausset amène-t-il des pigeons dans les maisons voisines ?', a: 'Ses 200 hectares, partagés avec Villepinte, offrent aux oiseaux des bosquets et des prairies bien plus tentants qu’un appui de fenêtre. Ce qui les retient chez vous, c’est une ouverture, un bac vide ou de la nourriture.' },
    { q: 'Comment protéger une souche de cheminée ?', a: 'Le couronnement et le solin peuvent recevoir des pics ou un fil, si la maçonnerie est saine. Le conduit lui-même obéit à des règles de sécurité : demandez l’avis de votre ramoneur avant d’y ajouter quoi que ce soit.' },
    { q: 'Les oiseaux picorent mes semis : est-ce de votre ressort ?', a: 'Un potager se protège avec un voile ou un filet de culture bien tendu, que vous installez au moment des semailles. Nous intervenons sur la maison et ses annexes, pas sur les plates-bandes. Évitez juste les mailles lâches.' },
    { q: 'Mes poules attirent des pigeons au grain : que changer ?', a: 'Distribuez la ration sous abri, retirez les restes le soir et rangez le sac dans un bidon fermé. Le grain au sol est le premier motif de visite. Il intéresse aussi les rats, qui eux ne repartent pas avec le jour.' },
    { q: 'Ma gouttière est pleine de brindilles : puis-je la vider ?', a: 'Vérifiez d’abord qu’aucune ponte ne s’y trouve. Si elle est vide, humidifiez avant de retirer, avec gants et masque, et seulement si une échelle stable le permet. Un étage élevé ou une pente glissante sont pour nous.' },
    { q: 'Dans combien de temps le grenier sera-t-il libre ?', a: 'Comptez la fin de la couvaison, qui dure 16 à 19 jours, puis environ cinq semaines avant les premiers vols. Une photo datée des œufs ou des petits permet d’estimer la fenêtre de travail.' },
    { q: 'La fiente abîme-t-elle les tuiles et l’ardoise ?', a: 'Elle les salit et retient l’humidité. La Ville de Paris insiste sur l’acidité pour la pierre : seuils, corniches et souches y sont exposés. Sur un toit, le souci immédiat vient surtout des évacuations bouchées.' },
    { q: 'Peut-on nettoyer un grenier sans masque si l’on aère bien ?', a: 'Non. L’aération déplace la poussière au lieu de la fixer. Il faut mouiller, porter un FFP2 au minimum, des gants, une combinaison. Une personne immunodéprimée doit s’abstenir. Tout est expliqué dans [fientes, dangers et nettoyage](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Un faux rapace sur le faîtage peut-il régler le problème ?', a: 'Il décore. Au bout de quelques jours, le couple a compris qu’il ne bouge pas. Nous préférons consacrer l’effort au passage sous la tuile, puisque c’est ce passage qui donne envie de rester.' },
    { q: 'Mon chien a trouvé un jeune pigeon dans l’herbe : que faire ?', a: 'Attachez le chien et observez. Un jeune qui a ses plumes apprend peut-être à voler, ses parents peuvent être proches. S’il saigne ou ne tient pas debout, appelez un centre de soins de la faune sauvage. Ne lui donnez pas de pain.' },
    { q: 'Que risquent mes panneaux ou ma fenêtre de toit ?', a: 'Une vitre salie laisse passer moins de lumière, et le grattage à sec la raye. Mouillez, laissez ramollir, essuyez si vous y accédez depuis l’intérieur. Pour un perchoir situé au-dessus, demandez un devis de protection.' },
    { q: 'Des guêpes entrent aussi sous le toit : traitez-vous les deux ?', a: 'Oui, mais séparément. On s’occupe d’abord des insectes, pour travailler en sécurité, puis de la fermeture. Les signes et les tarifs sont décrits dans [nid de guêpes à Aulnay-sous-Bois](/destruction-nid-guepes/aulnay-sous-bois).' },
    { q: 'Assurez-vous le dépigeonnage dans les villes qui entourent Aulnay ?', a: 'Oui : Sevran, Villepinte, Le Blanc-Mesnil, Livry-Gargan, Bondy, Les Pavillons-sous-Bois et Gonesse. Nos méthodes et nos zones sont présentées sur la page [pigeons en Île-de-France](/services/pigeons).' },
    { q: 'Est-il permis de lancer du pain aux canards et aux pigeons du parc ?', a: 'Pour les pigeons, non. L’article 120 du règlement sanitaire départemental vise les graines et la nourriture qui les font venir. Les restes profitent en plus aux rongeurs, voir [nourrir les oiseaux attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'Comment vous transmettre les photos de ma maison ?', a: 'Par WhatsApp au **07 68 07 72 19** : une image par côté, plus une de l’endroit sali. Ajoutez la hauteur approximative et la largeur de l’allée latérale. Un appel convient aussi, surtout en cas d’**urgence**, par exemple si l’eau s’infiltre.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_AULNAY,
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Aulnay-sous-Bois (93600) : sept réflexes de propriétaire',
      points: [
        '**Dans l’arbre** : on laisse faire, on reporte la taille.',
        '**Sur le faîte** : on surveille s’il disparaît sous une tuile.',
        '**Dans le grenier** : on inspecte avant de boucher.',
        '**Dans la gouttière** : on vérifie l’absence d’œufs, puis on dégage à l’humide.',
        '**Au jardin** : aucun grain au sol, compost couvert.',
        '**Toiture, façade, combles** : notre équipe s’en charge, sur devis gratuit.',
        '**Rebord ou balcon** : 150 € TTC pour commencer, installation comprise, garantie un an ([barème pigeons](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Le nombre de maisons est celui de l’Insee, la surface des espaces verts celle donnée par Wikipédia. Un chantier raconté en images vaut mieux qu’un chiffre : découvrez [la remise en état d’un balcon](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Sous un toit de pavillon, un moineau ou un martinet peut occuper la même fente qu’un pigeon. Leur nid est protégé et l’ouverture doit leur rester accessible. L’outil [identifier un nuisible](/identifier-nuisible) vous donne une première piste.',
    methodes: {
      titre: 'Protection anti-pigeons d’une maison d’Aulnay-sous-Bois : pièce par pièce',
      intro: 'Une maison se protège comme on ferme les volets : en faisant le tour. Chaque niveau a son traitement, et nous les passons en revue du plus haut au plus bas.',
      items: [
        { t: 'Le faîtage et les rives', x: 'Pics ou fil tendu sur la ligne où l’oiseau atterrit. Le modèle dépend de la tuile faîtière et de son scellement, que l’on contrôle avant de fixer.' },
        { t: 'Le débord et les ouvertures de combles', x: 'Un grillage découpé à la forme, rigide, qui laisse la charpente respirer. C’est la mesure la plus utile quand un couple vise l’intérieur.' },
        { t: 'La gouttière et la corniche', x: 'On dégage, on rince en douceur, puis on équipe le bord. L’écoulement reste libre et l’entretien possible.' },
        { t: 'La terrasse couverte et le balcon', x: 'Le filet sur mesure les transforme en espace réservé à la famille. Il se tend sur un câble discret, dans la teinte la mieux assortie.' },
        { t: 'Le sol et les murs salis', x: 'Un traitement humide enlève les dépôts, la désinfection conclut. Pour la pierre, on évite le grattoir dur et le jet puissant.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage à Aulnay-sous-Bois : ce que nous faisons, et ce que nous vous déconseillons',
      items: [
        { t: 'Vous dire non, parfois', x: 'Si votre visiteur est un ramier dans une haie, aucun chantier n’est utile. Nous vous l’expliquons dès l’échange de photos, sans vous vendre de dépigeonnage.' },
        { t: 'Laisser l’arbre debout', x: 'Abattre un tilleul pour trois taches est une erreur coûteuse. Un parasol déplacé d’un mètre règle parfois la question.' },
        { t: 'Traiter la cause en hauteur', x: 'Nous montons au toit ou nous étudions comment y accéder. Laver la terrasse sans regarder au-dessus n’aurait pas de sens.' },
        { t: 'Respecter les couvées', x: 'Aucune capture, aucun appât, aucune destruction de nid garni. L’attente est annoncée dès le premier échange.' },
        { t: 'Annoncer un montant écrit', x: 'La somme inscrite au devis couvre les travaux listés. Le dimanche coûte comme le mardi.' },
        { t: 'Rester dans notre métier', x: 'Tuile cassée, zinc percé ou isolation à changer : nous vous orientons vers l’artisan compétent, et nous fermons derrière lui.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Aulnay-sous-Bois : préparer la maison et le jardin',
      faire: [
        'Suivre l’oiseau du regard et noter **où il entre**.',
        'Libérer la **trappe des combles** et le couloir qui y mène.',
        'Mettre un **seau** sous la fuite si la gouttière déborde.',
        'Rentrer **graines, croquettes et restes** du déjeuner.',
        'Avertir le voisin si l’équipe doit **longer sa clôture**.',
      ],
      eviter: [
        'Monter sur le **toit** pour jeter un coup d’œil.',
        'Tailler une haie où un **nid est occupé**.',
        'Replacer une **tuile** sans avoir inspecté dessous.',
        'Brasser l’**isolant** ou les dépôts des combles.',
        'Tirer des **pétards** ou viser l’oiseau avec un projectile.',
      ],
      note: 'Loir, rat, fouine ou pigeon ? Le grenier brouille les sons. Écoutez à deux moments différents, puis consultez [le guide des bruits au plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Pour une maison d’Aulnay-sous-Bois, le coût du dépigeonnage se calcule selon trois points : la hauteur du bord à traiter, l’état des combles et la place disponible pour travailler au pied du mur.',
    garantie: {
      titre: 'La garantie d’un an sur un pavillon : ce que vous vérifiez, ce que nous reprenons',
      paras: [
        'Prenez l’habitude d’une ronde au début de chaque saison. Le grillage est-il toujours plaqué ? Une branche appuie-t-elle sur le filet ? Des feuilles se sont-elles prises entre deux pics ? Coupez la branche si rien n’y niche, retirez les feuilles si elles sont à portée de main. Pour le reste, une photo zoomée vaut mieux qu’une échelle.',
        'Notre engagement couvre la **pose pendant un an**. Un oiseau qui se faufile là où nous avons fermé, et nous revenons ajuster. Une nouvelle tuile cassée à l’autre bout du toit constitue une entrée différente : elle demande un réparateur, puis, si nécessaire, une protection complémentaire.',
      ],
    },
    pros: {
      titre: 'Zones d’activité, commerces, bailleurs : le dépigeonnage professionnel à Aulnay',
      intro: 'Les zones industrielles occupent près d’un tiers de la surface communale. Entre un toit d’usine et une boulangerie du centre, seul l’oiseau est identique.',
      items: [
        { t: 'Bâtiments d’activité', x: 'Bardages, auvents de livraison, acrotères : la longueur à protéger prime. Le devis détaille chaque façade et la manière d’y accéder.' },
        { t: 'Commerces de centre-ville', x: 'Enseigne, appui de vitrine, local arrière. Nous cherchons d’abord la source de nourriture, puis nous équipons la ligne de perchage.' },
        { t: 'Bailleurs de pavillons et de collectifs', x: 'Un même gestionnaire peut avoir des toits en pente et des terrasses. Nous séparons les deux programmes. Voir la page [copropriétés](/professionnels/coproprietes).' },
        { t: 'Établissements avec jardin', x: 'Préau, cour plantée, terrasse de repas : on distingue l’arbre, que l’on garde, et l’avancée, que l’on ferme. L’espace [professionnels](/professionnels) réunit les autres secteurs.' },
      ],
    },
    prevention: {
      titre: 'Une maison sans pigeons à Aulnay-sous-Bois : l’entretien au fil des saisons',
      items: [
        { t: 'À la sortie de l’hiver', x: 'Contrôlez tuiles, rives et grilles avant que les couples ne cherchent une place. Un trou réparé à ce moment évite des semaines de patience.' },
        { t: 'Au printemps', x: 'Regardez avant de tailler, bac par bac et branche par branche. Garnissez les jardinières jusqu’au bord.' },
        { t: 'En été', x: 'Débarrassez la table dès la fin du repas. Avant les vacances, demandez à un proche de lever les yeux de temps en temps.' },
        { t: 'À l’automne', x: 'Feuilles et plumes finissent dans la même descente d’eau. Dégagez-la lorsqu’elle est accessible, à l’eau et avec des gants.' },
        { t: 'Toute l’année', x: 'Grain sous clé, compost couvert, gamelle rentrée. Un jardin sans restes attire moins de visiteurs, à plumes comme à poils.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Aulnay-sous-Bois (93600) : quand la maison ne peut pas attendre',
      paras: [
        'L’eau coule le long d’une cloison parce qu’un nid bouche la descente. Un oiseau tourne dans la chambre. Les combles s’ouvrent sur un tas de fientes au-dessus d’un lit d’enfant. Dans ces cas, l’**urgence** est réelle : fermez la pièce, coupez l’électricité si l’eau approche d’une prise, puis appelez.',
        'Au **07 68 07 72 19**, sept jours sur sept, nous distinguons ce que vous pouvez faire sans grimper et ce qui attend l’équipe. Une fuite de toiture peut réclamer aussi un couvreur. Pour un oiseau blessé, adressez-vous à un centre de sauvegarde de la faune.',
      ],
    },
    mairieNote: 'La **mairie d’Aulnay-sous-Bois** entretient les rues et les parcs communaux. Elle ne nettoie pas un toit privé. Pour une maison louée, écrivez au **bailleur** ; pour un immeuble, au **syndic** ; pour un arbre en limite, parlez d’abord au **voisin**.',
  },
}

export default fiche
