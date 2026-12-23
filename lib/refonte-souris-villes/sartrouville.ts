import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Sartrouville, refonte du 23/12/2026. Angle : l’enquête à l’oreille (d’où vient le bruit, à quelle heure, dans quel bâti).
// Faits : infos.py (Insee 78586), Insee RP 2023 (logements, périodes, statut, ménages), dossier derat-blocs/dossiers/sartrouville.txt
// (Wikipédia : ensemble pavillonnaire, quartiers, Plateau, 3 km de Seine, zones inondables, zones d’activités, cultures, vigne, limitrophes).
// Écartés : classement des villes où il fait bon vivre, population de la Cité des Indes en 1970, démolitions et rénovation (dates
// manquantes), tram T11, marché public de dératisation de la ville (rats, réseaux). Péniche et rues photographiées : rien d’affirmé.
const GEO = geo('78586', 'Sartrouville')
const WIKI_VILLE = wiki('Sartrouville', 'ensemble pavillonnaire, quartiers du Vieux-Pays et du Plateau, Seine et zones inondables, zones d’activités, vigne, communes limitrophes')
const INSEE_SAR = { label: 'Insee, dossier complet, Sartrouville (78586) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78586' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Il est tard, la maison se tait, et quelque chose gratte. Sous le plancher ? Dans le plafond du garage ? Derrière la baignoire ? À Sartrouville, entre les villas du quai, les rues de pavillons et les immeubles du Plateau, le même bruit n’a pas la même origine. Racontez-nous ce que vous entendez : c’est là que commence l’élimination des souris.',
  societe: {
    titre: 'Société de dératisation à Sartrouville (78500) : un bruit la nuit, une adresse à trouver',
    paras: [
      'Avec **52 763 habitants** (Insee), Sartrouville est la deuxième ville des Yvelines. Wikipédia lui attribue le **plus important ensemble pavillonnaire** du département, étiré de Montesson à Houilles et à Maisons-Laffitte. Mais les appartements pèsent lourd eux aussi : **64,7 %** des logements en 2023. Une souris peut donc se manifester dans un garage individuel comme au sixième étage, et l’on ne la cherche pas de la même manière.',
      'L’oreille donne le premier indice. Un animal d’une vingtaine de grammes gratte, grignote, trottine ; il ne cogne pas. Notez la pièce, la hauteur et l’heure : trois réponses qui orientent déjà notre **société de dératisation** vers un vide sanitaire, une gaine ou un faux plafond. L’université du Nebraska situe les pics d’activité après la tombée du jour et avant l’aube. Une maison silencieuse à midi n’est donc pas une maison sans souris.',
      'Nos techniciens possèdent le **Certibiocide** et viennent de Saint-Maurice, en journée, en soirée ou le week-end. Un pas lourd, un trou dans la berge ou dans la pelouse font plutôt penser au rat : la page [dératisation à Sartrouville](/deratisation/sartrouville) lui est consacrée. Et si la gêne vient de piqûres au réveil et non de bruits, regardez du côté des [punaises de lit à Sartrouville](/punaises-de-lit/sartrouville).',
    ],
  },
  chiffres: [
    { valeur: '37,3 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990 (Insee, 2023). Cloisons creuses, gaines et doublages isolants : des volumes vides où un petit bruit porte loin et trompe sur sa provenance.', source: INSEE_SAR },
    { valeur: '34,9 %', texte: 'des ménages comptent une seule personne (Insee, 2023). Seul le soir, on entend mieux, on s’inquiète aussi davantage : un enregistrement au téléphone nous aide à trancher.', source: INSEE_SAR },
    { valeur: '40 sorties', texte: 'en une journée, voilà jusqu’où peut aller une souris (université du Nebraska). Des grattements brefs et répétés correspondent bien à ce va-et-vient.', source: NEBRASKA_G1105 },
    { valeur: '3 m', texte: 'd’écart au maximum entre deux postes de piégeage, conseille l’université de Californie. Un seul piège posé là où l’on croit entendre le bruit a peu de chances de suffire.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Sartrouville : ce que l’on entend, du quai de Seine au Plateau',
    intro: 'D’après les surfaces citées par Wikipédia, l’habitat individuel occupe ici près de **cinq fois plus de terrain** que l’habitat collectif. Le reste est affaire de bâti : un plancher de bois résonne, une dalle étouffe, une gaine transporte. Cinq secteurs, cinq façons d’écouter.',
    zones: [
      {
        nom: 'Le Vieux-Pays : un grattement derrière le doublage',
        texte: 'Le village historique s’étendait autour de l’**église Saint-Martin** et de la place Nationale, dans le quartier du **Vieux-Pays**, avant que le chemin de fer ne déplace le centre vers la gare (Wikipédia). Dans une maison ancienne que l’on a isolée par l’intérieur, un vide de quelques centimètres sépare la pierre de la plaque. Le bruit y court d’une fenêtre à l’autre. Nous ne perçons pas au hasard : nous cherchons les sorties, au niveau des prises, des coffres de volets et du bas des plinthes.',
        photo: photoVille('sartrouville', 'presbytere.jpg', 'L’église Saint-Martin de Sartrouville et le presbytère voisin, maison haute aux volets gris', 'L’**église Saint-Martin** et son presbytère, au Vieux-Pays : dans une maison ancienne du quartier, nous nous fions aux traces plus qu’au bruit, qui voyage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_%26_Presbyt%C3%A8re_-_Sartrouville_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les quais de Seine : un trottinement sous les pieds',
        texte: 'Sartrouville longe la **rive droite** du fleuve sur environ **trois kilomètres**, et une frange de 200 mètres et plus figure en zone inondable (Wikipédia). Dans une villa du bord de l’eau, il faut vérifier ce qu’il y a sous le rez-de-chaussée : cave, vide sanitaire, simple dalle. Un bruit au ras du sol peut venir d’une souris comme d’un rat, amateur de berges. La taille des crottes décide. Nous contrôlons les grilles basses, les clapets et le tour des canalisations avant de choisir le traitement.',
        photo: photoVille('sartrouville', 'quai-piste.jpg', 'Le quai de Seine à Sartrouville avec sa piste cyclable, la Seine derrière les arbres et des villas à droite', 'Le **quai de Seine**, sa piste cyclable et ses villas : pour une maison tournée vers le fleuve, l’inspection débute par les ouvertures les plus basses.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Seine_avec_piste_cyclable_%C3%A0_Sartrouville.jpg'),
      },
      {
        nom: 'Dix-Arpents, Plaine, Richebourgs, Union : des pas dans le plafond du garage',
        texte: 'Ces quartiers, avec la **Croix Blanche** et la **Vaudoire**, forment le grand ensemble pavillonnaire de la ville. Le scénario à envisager est simple : une porte de garage dont le joint bâille, un plafond isolé, une chambre au-dessus. La souris monte par l’angle ou par la gaine électrique, fait son nid dans l’isolant et trottine sous le parquet. Nous commençons par le garage, même si la plainte vient de l’étage, et nous regardons ensuite les combles.',
        photo: photoVille('sartrouville', 'pavillons-murets.jpg', 'Rue large bordée de pavillons récents derrière des murets crépis et des grilles grises, à Sartrouville', 'Pavillons récents derrière leurs **murets** : une construction neuve a aussi ses entrées, à commencer par le bas de la porte de garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Colonel_Fabien_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La gare et l’avenue Maurice-Berteaux : un froissement dans la gaine',
        texte: 'Le centre actuel s’est formé autour de la **gare** et de la place des Fusillés, et l’avenue **Maurice-Berteaux** a vu s’élever des immeubles de part et d’autre (Wikipédia). Dans un bâtiment récent, les sons circulent surtout par les gaines techniques, les faux plafonds et le parking, s’il y en a un. Un froissement près du tableau électrique ou derrière les toilettes mérite une photo de la trappe ouverte. Pour un commerce en rez-de-chaussée, nous examinons aussi la réserve et l’accès aux livraisons.',
        photo: photoVille('sartrouville', 'gare.jpg', 'Le bâtiment de la gare de Sartrouville', 'La **gare de Sartrouville** : dans les logements des alentours, le passage d’un train couvre un grattement. Écoutez plutôt entre deux, tard le soir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sartrouville_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Le Plateau et le nord : un grignotement que le voisin entend aussi',
        texte: 'Les **Indes**, la **Marinière**, les **Champs-Thiboux**, les **Quatre-Chemins** et les **Trembleaux** composent le Plateau : des pavillons et plusieurs groupes d’immeubles, HLM ou résidences privées (Wikipédia). En étage, posez une question simple au palier : l’entendez-vous aussi ? Si la réponse est oui au-dessus et au-dessous, la colonne technique est à regarder avec le bailleur ou le syndic. Plus au nord, les zones d’activités du **Prunay** et des **Perriers** relèvent d’une autre logique, celle des locaux professionnels.',
        photo: photoVille('sartrouville', 'voie-verte.jpg', 'La voie verte de Sartrouville, chemin bitumé entre deux clôtures de châtaignier bordées d’arbustes', 'La **voie verte** de Sartrouville et ses arbustes : un petit rongeur aime longer ce genre de bordure. Près d’une façade, une bande dégagée le prive de couvert.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_entre_Sartrouville_et_Seine_parisii.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris ou autre chose ? Quatre preuves pour confirmer ce que vous entendez à Sartrouville',
    intro: 'Un tuyau qui se dilate, un loir au grenier, un volet mal fermé : tous les bruits de nuit ne viennent pas d’une souris. Avant de lancer un traitement, on cherche une preuve que l’on peut voir, photographier ou sentir.',
    items: [
      {
        nom: 'La silhouette, aperçue une seconde',
        texte: 'La souris domestique pèse entre **11 et 30 g** (Wikipédia), l’équivalent de quelques morceaux de sucre. Elle mesure **13 à 18 cm** en comptant une queue de **7,5 à 10 cm** (université de Californie). Elle file le long du mur, jamais au centre de la pièce si elle peut l’éviter. Vous avez entendu un bruit de chute ou vu une bête plus massive ? Prenez le temps de lire [comment distinguer un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** vue d’en haut : si légère que l’on entend ses griffes et ses dents, pas ses pas.' },
      },
      {
        nom: 'La traînée de crottes, sous le bruit',
        texte: 'Placez-vous à l’aplomb du grattement et cherchez au sol. Une souris laisse **50 à 75 crottes** par jour, longues de **3 à 6 mm** (université du Nebraska) : il est rare qu’un trajet actif n’en porte aucune. L’animal est associé à la **salmonellose** et à la **chorioméningite lymphocytaire** (université de Californie), et il figure parmi les réservoirs de la **leptospirose** (Santé publique France). Photographiez, puis consultez [nos repères sur la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces : si vous en trouvez de cette taille sous l’endroit du bruit, le doute est presque levé.' },
      },
      {
        nom: 'Le fond du placard, dans la pièce muette',
        texte: 'Le bruit s’entend dans la chambre, le repas se prend ailleurs. Ouvrez les placards de la cuisine, même si elle semble calme. Un paquet percé au coin, une **odeur musquée**, des grains sombres au pied de la cloison : la souris dort dans l’isolant et dîne chez vous. Elle ne va pas loin, moins de **9 mètres** en règle générale. Son nid mêle papier, tissu et laine d’isolation réduits en charpie.',
        photo: { ...PH_PLACARD, legende: 'Des **crottes au pied d’une cloison** de placard : la paroi sonne creux ? Il y a peut-être un passage derrière.' },
      },
      {
        nom: 'Le trou par lequel le bruit est entré',
        texte: 'Suivez les tuyaux, les câbles et les seuils. Une fente de **6 mm** suffit. Dans un garage, éteignez la lumière et regardez si le jour passe sous la porte : là où l’on voit clair, une souris peut tenter sa chance. L’université du Nebraska recommande de fermer avec du **mortier**, un **grillage** à mailles de 6 mm, un **treillis de cuivre** ou de la **fibre d’inox**. Pour les bruits de paroi, voyez [souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_FENTE, legende: 'Une **souris au creux d’une fente** : dehors, au ras de la maison, on ne l’entend pas, et c’est là que tout commence.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Sartrouville ? La Seine, la plaine et les cartons, remis à leur place',
    paras: [
      'Le fleuve d’abord, puisqu’on lui attribue tous les rongeurs de la ville. La souris domestique tire son eau de ses aliments (université de Californie) : la Seine ne lui apporte rien de décisif. Une crue, en revanche, peut chasser les animaux des niveaux bas. La commune est concernée par un plan de prévention des risques d’inondation sur sa frange ouest (Wikipédia). Près du quai, une cave remise en service après une montée des eaux appelle un vrai tour d’inspection.',
      'La plaine ensuite. Moins de **8 %** du territoire reste rural, avec des cultures rattachées à la **plaine de Montesson** au sud et des bois au nord (Wikipédia). Un jardin voisin d’un champ peut recevoir des mulots, qui ressemblent à la souris sans se comporter comme elle. Avant de conclure, nous regardons la photo de l’animal ou des traces. Le traitement d’une remise visitée par un mulot n’a pas l’ampleur de celui d’une cuisine habitée par des souris.',
      'Les zones d’activités, enfin. Un local attire si l’on y stocke de l’alimentaire ou des emballages, comme n’importe quelle réserve de magasin. Mais un carton livré peut aussi transporter l’animal jusque chez vous. Déballez les colis volumineux dans le garage ou sur le balcon, repliez les emballages le jour de la réception et ne les gardez pas en cave : cette habitude vaut autant pour un pavillon que pour un appartement.',
      'Il reste un facteur plus discret, le temps passé au même endroit : **51,6 %** des ménages habitent leur logement depuis dix ans ou plus (Insee, 2023). Les greniers se remplissent, les cartons s’empilent, les joints vieillissent sans que personne ne les regarde. Une femelle peut avoir **5 à 10 portées** par an et ses petits sont adultes à **5 ou 6 semaines** (université de Californie). Un grenier jamais ouvert lui laisse tout le loisir de s’installer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Sartrouville (78500) : écouter, prouver, capturer, fermer',
    etapes: [
      { t: 'Votre témoignage', x: 'Au **07 68 07 72 19** ou par WhatsApp, dites-nous l’heure, la pièce et la hauteur du bruit. Un court enregistrement est bienvenu, une photo de crottes encore plus. Nous établissons un devis gratuit, **dès 120 € TTC** pour un appartement et sur mesure pour une maison ou un local ([détail des tarifs](/tarifs/deratisation)).' },
      { t: 'La vérification sur place', x: 'Le technicien part du bruit et remonte vers sa source : trappes, gaines, dessous de baignoire, plafond de garage, combles. Il cherche les crottes, les emballages mordus et le passage. S’il s’agit d’un autre animal, il vous le dit avant de poser quoi que ce soit.' },
      { t: 'Les prises', x: 'Le matériel se répartit sur le trajet, contre les parois : pièges mécaniques ou connectés deux par deux, plaques engluées dans les passages serrés. Le raticide professionnel, si la situation l’exige, reste dans un **poste fermé à clé** et agit en plusieurs jours.' },
      { t: 'Le retour du silence', x: 'Quand les captures cessent et que le bruit a disparu, nous scellons les accès. Un contrôle vérifie le résultat ; un second passage se décide si besoin, dans le cadre prévu au devis. L’attestation vous est remise et la garantie d’**un an** court.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Sartrouville (78500) : cinq cas types, classés par bruit',
    cas: [
      { t: '« Ça court au-dessus de ma tête »', x: 'Cas type du pavillon avec garage en dessous ou combles perdus au-dessus. Le traitement porte sur les deux niveaux à la fois, sinon l’animal change simplement d’étage. Nous vérifions la liaison entre le garage et la toiture, réduite parfois à une gaine ou à un angle de cloison.' },
      { t: '« Ça ronge derrière la baignoire »', x: 'La trappe de visite est l’accès le plus direct. Nous l’ouvrons, éclairons l’évacuation et le percement de la dalle, puis plaçons une plaque ou un piège contre la paroi. En immeuble, le même point est à contrôler chez le voisin du dessous, avec son accord.' },
      { t: '« J’entends du papier que l’on froisse »', x: 'Un sac de croquettes, un paquet de biscuits ou un vieux journal servant de nid. La cuisine se vide étagère par étagère, les denrées touchées partent à la poubelle, et les pièges se posent derrière le socle des meubles, hors de vue et hors de portée.' },
      { t: '« Il y a du bruit dans ma péniche »', x: 'Un bateau habité a ses cloisons, ses coffres et ses gaines, comme une maison, avec en plus des amarres et une passerelle. Nous intervenons sur les **péniches habitées** : inspection des fonds accessibles, piégeage, fermeture des passages intérieurs. L’étanchéité de la coque, elle, ne nous regarde pas.' },
      { t: '« Mon commerce est calme, mais je trouve des crottes »', x: 'Dans la journée, le client et la radio couvrent tout. Le règlement (CE) 852/2004 demande aux exploitants du secteur alimentaire des procédures contre les nuisibles. Nous traitons réserve et arrière-boutique en dehors de l’ouverture, puis nous remettons l’attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Un bruit de souris à Sartrouville : qui doit agir, qui doit payer ?',
    paras: [
      'Tout dépend de l’endroit où le bruit prend naissance. Dans une maison occupée par son propriétaire, il n’y a pas de débat : il commande et règle. **58 %** des ménages sartrouvillois sont propriétaires de leur logement (Insee, 2023), en pavillon ou en copropriété. Dans le second cas, la réponse change dès que la souris vient d’une gaine, d’une cave ou d’un local partagé : c’est alors au syndic d’être prévenu.',
      'Les locataires d’un logement HLM loué vide représentent **20,8 %** des ménages (Insee, 2023). Leur interlocuteur est l’organisme bailleur, par écrit, en précisant la cage d’escalier, l’étage et les dates. Chez un bailleur privé, même démarche. La loi du 6 juillet 1989, à son article 6, vise un logement **sans infestation** d’espèces nuisibles et parasites, et Service-public.fr reprend ce critère dans sa définition du logement décent.',
      'Le coût de la dératisation des parties communes entre dans les **charges récupérables** (Service-public.fr) : il peut donc figurer sur votre décompte. Si le bailleur et vous n’êtes pas d’accord, gardez vos courriers et vos photos, puis demandez conseil à l’ADIL ou au conciliateur de justice. Notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas courants.',
    ],
  },
  faq: [
    { q: 'Comment savoir si le bruit vient d’une souris ou de la tuyauterie ?', a: 'Un tuyau craque ou claque, à peu près au même endroit, quand l’eau chaude coule ou que le chauffage démarre. Une souris gratte, s’arrête, reprend un peu plus loin. Écoutez dans le noir, eau coupée. Cherchez ensuite des crottes à l’aplomb du bruit : elles seules apportent une preuve.' },
    { q: 'J’habite une villa du quai de Seine : dois-je craindre les souris ou les rats ?', a: 'Les deux sont possibles, mais la berge convient surtout au rat. Une crotte de moins de 6 mm désigne la souris, une crotte d’un à deux centimètres le rat. Dans le second cas, la page [dératisation à Sartrouville](/deratisation/sartrouville) est la bonne. Une photo suffit à faire la différence.' },
    { q: 'Intervenez-vous sur une péniche habitée amarrée à Sartrouville ?', a: 'Oui, les péniches habitées font partie des logements que nous traitons. Indiquez-nous l’accès depuis le quai, la longueur du bateau et les volumes que l’on peut ouvrir. Le devis se prépare sur photos. Les passerelles et les câbles doivent être regardés comme des chemins possibles.' },
    { q: 'Au Plateau, mon voisin entend le même grattement : qui appelle ?', a: 'Celui qui veut, mais prévenez ensemble le bailleur ou le syndic. Deux témoignages datés sur deux étages montrent que la gaine est à contrôler. Nous pouvons traiter votre appartement sans attendre ; le traitement sera plus solide si la colonne est ouverte dans la même période.' },
    { q: 'Mon pavillon des années 1980 a des cloisons creuses : faut-il les casser ?', a: 'Non, ce n’est pas la première solution. La souris doit sortir pour manger : nous l’attendons aux points de passage, près des prises, des plinthes et des trappes. Ouvrir une cloison ne se justifie que dans des cas particuliers, par exemple une odeur persistante, et cela se discute avec vous.' },
    { q: 'La zone d’activités du Prunay est proche : faut-il protéger mon jardin ?', a: 'Protégez plutôt la maison. Aucun dispositif ne ferme un jardin à un animal aussi petit. Vérifiez la porte de garage, les aérations et les arrivées de câbles, puis rangez les graines et le bois à distance du mur. Cela vaut quelle que soit l’origine de la souris.' },
    { q: 'Les bruits ont commencé après le remplissage de mes combles en laine isolante : est-ce lié ?', a: 'La laine n’attire pas l’animal, mais elle lui fournit de quoi faire un nid chaud. Il est possible aussi que le bruit soit mieux perçu depuis les travaux. Regardez la surface de l’isolant à la lampe : des galeries, des creux ou des crottes signalent une présence.' },
    { q: 'La vigne près de l’église Saint-Martin nourrit-elle les souris du quartier ?', a: 'Nous n’avons aucune raison de le penser. Quelques plants subsistent en souvenir du passé viticole de la ville (Wikipédia). Dans une maison du Vieux-Pays, une boîte de céréales ouverte compte bien plus qu’un rang de vigne. Traitons ce qui se trouve à l’intérieur.' },
    { q: 'Quel est le prix d’un traitement contre les souris à Sartrouville ?', a: 'Il démarre à **120 € TTC** pour un appartement. Pour un pavillon, une péniche ou un commerce, nous établissons un devis gratuit selon la surface, les niveaux et les accès à fermer. Vous le recevez avant tout engagement, à partir de photos ou après une visite.' },
    { q: 'Je n’entends rien, mais mon chat fixe la plinthe : dois-je m’inquiéter ?', a: 'C’est un indice à prendre au sérieux, car il perçoit des sons qui nous échappent. Regardez sous le meuble et derrière l’appareil le plus proche. Un chat attrape parfois une souris, mais il n’ira pas chercher celles qui vivent dans un mur, et sa gamelle peut les nourrir.' },
    { q: 'Le bruit s’est arrêté depuis deux jours, puis-je annuler ?', a: 'Attendez d’avoir vérifié les crottes. Nettoyez une zone à l’humide, laissez-la libre et revenez la voir le lendemain et le surlendemain. Rien de neuf partout ? Bonne nouvelle. Des grains frais ? La souris a seulement changé de chemin, et le traitement garde tout son sens.' },
    { q: 'Taper sur le mur ou mettre la radio fait-il fuir une souris ?', a: 'Le bruit la fait taire un moment, sans la déloger. L’université de Californie juge d’ailleurs les appareils à ultrasons d’une utilité très limitée. Tant qu’il reste de la nourriture et un abri, elle reprend ses habitudes. Un traitement utile repose sur la capture et le rebouchage.' },
    { q: 'Une odeur forte est apparue après le dernier bruit : que s’est-il passé ?', a: 'Un animal est peut-être mort dans un endroit inaccessible, surtout si quelqu’un a déposé du raticide en vrac. Aérez, repérez la pièce où l’odeur est la plus vive et signalez-le-nous. C’est l’un des motifs pour lesquels nous préférons des pièges que l’on peut relever dans les logements.' },
    { q: 'Les plaques engluées sont-elles utilisables avec des enfants ?', a: 'Oui, à condition de les placer hors d’atteinte, derrière un socle de meuble ou dans une gaine, toujours contre le mur. Nous évitons les zones de jeu et vous montrons chaque emplacement. Pour comprendre leur usage dans un logement loué, lisez [souris et piège à glu en location](/blog/souris-piege-glu-gite-location).' },
    { q: 'Comment enlever les crottes sous un meuble de cuisine ?', a: 'Aérez la pièce une demi-heure, mettez des gants, mouillez le sol avec de l’eau de Javel diluée (un volume pour neuf volumes d’eau) et laissez agir cinq minutes. Ramassez avec de l’essuie-tout. Balai et aspirateur sont à proscrire : c’est la consigne des CDC américains.' },
    { q: 'Ma location est vide depuis l’été et j’entends gratter en la visitant : que faire avant le nouveau locataire ?', a: 'Prévoyez le traitement pendant que le logement est vide : les placards sont accessibles et personne n’est gêné. Coupez l’électricité si un câble paraît mordu et faites-le contrôler. L’attestation que nous remettons pourra rejoindre le dossier du logement avec l’état des lieux.' },
    { q: 'Faut-il traiter toute la maison si le bruit vient d’une seule pièce ?', a: 'Pas forcément, mais il faut l’inspecter en entier. La souris peut dormir d’un côté et manger de l’autre. Nous équipons ensuite les pièces où des traces existent et celles qui les relient. Le devis précise les zones comprises dans le traitement, vous savez donc ce qui est couvert.' },
    { q: 'Peut-on vous appeler à 21 heures parce que ça gratte ?', a: 'Oui, nous répondons aussi le soir et le week-end. Décrivez ce que vous entendez et envoyez l’enregistrement. S’il y a une urgence, comme une gaine électrique attaquée, nous vous indiquons les gestes à faire tout de suite et nous convenons d’un créneau.' },
    { q: 'Couvrez-vous les villes qui entourent Sartrouville ?', a: 'Oui. Au sud-est, consultez [souris à Houilles](/souris/houilles). Pour Montesson, Carrières-sur-Seine ou Maisons-Laffitte, de l’autre côté du pont, voyez [souris dans les Yvelines](/souris/yvelines). Au nord et à l’est, Cormeilles-en-Parisis, Argenteuil et Bezons relèvent de la page [Val-d’Oise](/souris/val-d-oise).' },
    { q: 'Que se passe-t-il si le grattement recommence six mois plus tard ?', a: 'Vous êtes encore sous garantie, puisqu’elle dure **un an** sur les zones traitées. Rappelez-nous en précisant si le bruit vient du même endroit. Nous comparons avec les accès déjà fermés et reprenons le traitement si des souris sont revenues.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_SAR, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Sartrouville (78500) : l’essentiel pour qui entend gratter ce soir',
      points: [
        '**Écoutez** après la tombée du jour, lumière éteinte, eau coupée.',
        '**Cherchez** des crottes de 3 à 6 mm sous l’endroit du bruit.',
        '**Comparez** : un pas lourd ou un trou en terre orientent vers le rat.',
        '**Prévenez** le voisin, le syndic ou le bailleur si le son vient d’une gaine.',
        '**Chiffrez** : dès 120 € TTC pour un appartement, devis gratuit pour le reste ([tarifs](/tarifs/deratisation)).',
        '**Traitez** avec des pièges, des plaques ou des postes sous clé, avec ou sans raticide.',
        '**Fermez** chaque passage : la garantie d’un an s’appuie sur ce travail.',
      ],
    },
    barometre: 'Les données de Sartrouville sont tirées de l’Insee et de Wikipédia. Pour la biologie et les gestes d’hygiène, nous suivons les universités de Californie et du Nebraska, les CDC américains et Santé publique France. La prestation complète est décrite dans [notre service contre les souris](/services/souris).',
    interventionNote: 'Un exemple vécu : [la souris attrapée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Pour vérifier vous-même les entrées probables avant notre venue, servez-vous de la liste [par où passent les souris](/blog/souris-par-ou-entrent-elles).',
    methodes: {
      titre: 'Plafond, gaine, cave ou cale : l’outil contre les souris selon l’endroit à Sartrouville',
      intro: 'On n’équipe pas un faux plafond comme un dessous d’évier. Le bon dispositif est celui que l’on peut poser sur le passage, relever ensuite et tenir loin des mains curieuses.',
      items: [
        { t: 'Au-dessus d’un plafond', x: 'Un piège connecté, posé près de la trappe, évite de grimper chaque matin. Il avertit dès qu’il s’est déclenché.' },
        { t: 'Dans une gaine technique', x: 'La plaque engluée tient peu de place. Elle se fixe à plat contre la paroi, là où des crottes marquent le trajet.' },
        { t: 'Dans un garage ou une cave', x: 'Le piège mécanique ne craint ni le froid ni la poussière. Deux appareils côte à côte limitent les échecs.' },
        { t: 'Dans un sous-sol où les traces abondent', x: 'Des postes d’appâtage verrouillés, avec un biocide destiné aux professionnels, sous la responsabilité d’un technicien Certibiocide.' },
        { t: 'Là où aucun raticide n’est souhaité', x: 'Pièges seuls ou [Ekomille, l’appareil multicapture](/services/deratisation-ecologique), par exemple près de l’eau, d’un potager ou d’animaux domestiques.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Sartrouville : ce que change une société de dératisation qui sait écouter',
      items: [
        { t: 'Vos observations comptent', x: 'Heure, pièce, durée : ces détails raccourcissent l’inspection et évitent de tout démonter.' },
        { t: 'Pas de traitement sans preuve', x: 'Si rien ne confirme la souris, nous le disons. Poser des appâts pour un tuyau qui claque n’aurait aucun sens.' },
        { t: 'Un traitement adapté à chaque bâti', x: 'Pavillon, tour, péniche ou boutique : la liste des points à contrôler n’est pas la même.' },
        { t: 'Une qualification vérifiable', x: 'Le Certibiocide de nos techniciens encadre l’usage des produits professionnels.' },
        { t: 'Un devis lisible', x: 'Gratuit, avec les zones concernées et le nombre de passages prévus.' },
        { t: 'Une arrivée discrète', x: 'Véhicule banalisé sur demande, si vous préférez ne pas alerter toute la rue.' },
      ],
    },
    attente: {
      titre: 'Ça gratte à Sartrouville : les bons gestes jusqu’à notre arrivée',
      faire: [
        '**Enregistrer** le bruit avec votre téléphone, puis noter l’heure.',
        '**Saupoudrer** un voile de talc dans un passage : de petites empreintes confirment le trajet.',
        '**Dégager** la trappe de baignoire, celle des combles et l’accès à la gaine.',
        '**Isoler** les denrées dans des contenants que l’on ne peut pas ronger.',
        '**Demander** aux voisins s’ils ont remarqué quelque chose.',
      ],
      eviter: [
        '**Boucher** le trou dans l’élan : l’animal cherchera une autre sortie, parfois vers la chambre.',
        '**Glisser** du poison sous une cloison : une souris morte y resterait.',
        '**Percer** le mur pour voir : vous offrez une ouverture de plus.',
        '**Balayer** les crottes à sec.',
        '**Attraper** l’animal à mains nues, même s’il semble affaibli.',
      ],
      note: 'La nuit vous paraît longue ? Un ou deux pièges le long de la plinthe, hors de portée des enfants, peuvent déjà donner un résultat. Voyez [où les placer](/blog/ou-poser-piege-a-souris) avant de vous coucher.',
    },
    tarifsIntro: 'Le premier prix est de 120 € TTC pour un appartement sartrouvillois. En maison, le devis gratuit dépend surtout des volumes cachés à contrôler, du garage aux combles. Sur une péniche ou dans un commerce, nous chiffrons à partir de vos photos et de vos horaires.',
    garantie: {
      titre: 'Garantie d’un an à Sartrouville : si le bruit revient, nous aussi',
      paras: [
        'Une nuit, dans quelques mois, vous croirez réentendre un grattement. Ce sera peut-être un volet. Si ce sont des souris dans les pièces traitées, la garantie prend le relais pendant un an : nous revenons, nous cherchons si un joint a lâché ou si un nouvel accès s’est ouvert, et nous reprenons le traitement.',
        'Pour nous aider, conservez l’attestation et vos photos des points rebouchés. Refaites le même enregistrement qu’au premier jour et notez la pièce : comparer les deux situations évite de repartir de zéro.',
      ],
    },
    pros: {
      titre: 'Bureaux, copropriétés, Ehpad et commerces de Sartrouville : des souris sans témoin',
      intro: 'Un local professionnel est vide la nuit, à l’heure où les souris circulent. Personne ne les entend, on ne découvre que les dégâts. D’où l’intérêt d’un contrôle avant la plainte d’un client, d’un résident ou d’un salarié.',
      items: [
        { t: 'Bureaux et magasins avec réserve', x: 'Bas de porte côté livraison, zone de cartons, coin repas : nous plaçons les dispositifs le long des murs et repérons les ouvertures à fermer.' },
        { t: 'Syndics et bailleurs', x: 'Un même traitement pour les gaines, les caves et les locaux à déchets d’une cage d’escalier, une fois les occupants prévenus par vos soins.' },
        { t: 'Ehpad et foyers', x: 'Matériel fermé, posé hors des espaces de circulation des résidents, et passage calé avec la direction selon les horaires de vie de l’établissement.' },
        { t: 'Restaurants et alimentation', x: 'Réserve, dessous de plonge, faux plafond : les trois endroits à ouvrir, puis une attestation à conserver avec les documents d’hygiène.' },
      ],
    },
    prevention: {
      titre: 'Garder des nuits calmes à Sartrouville : cinq réflexes contre les souris',
      items: [
        { t: 'Le test de lumière', x: 'Une fois par saison, enfermez-vous dans le garage éteint. Chaque rai de jour au sol se corrige avec un joint ou une barre de seuil.' },
        { t: 'Le tour des trappes', x: 'Baignoire, gaine, combles : une trappe bien ajustée prive la souris d’une porte vers les pièces de vie.' },
        { t: 'La cuisine fermée', x: 'Miettes ramassées le soir, gamelle vidée, poubelle à couvercle : sans repas, une exploratrice repart plus facilement.' },
        { t: 'Le colis ouvert dehors', x: 'Déballez au garage ou sur le palier et évacuez le carton, qui sert à la fois de cachette et de matériau à nid.' },
        { t: 'La cave après la crue', x: 'Près du fleuve, laissez sécher, videz, examinez les murs, puis remontez les affaires sur des étagères.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Sartrouville (78500) : joignables même quand la maison dort',
      paras: [
        'Tous les grattements n’exigent pas un appel nocturne. Trois situations le justifient : un bruit près du tableau électrique, une souris dans la chambre d’un tout-petit, une cuisine professionnelle qui sert le lendemain. L’université de Californie signale que des fils rongés peuvent déclencher un incendie. Dans ce cas, coupez le courant et faites vérifier l’installation par un électricien.',
        'Le numéro est le **07 68 07 72 19**, sept jours sur sept, soir compris. Dites « ça gratte », puis où et depuis quand. L’exterminateur vous indique si l’**urgence** se confirme, ce que vous pouvez faire tout de suite et comment nous allons vous aider à **vous débarrasser des souris**.',
      ],
    },
    mairieNote: 'Pour des rongeurs aperçus sur une berge, dans un parc ou sur un trottoir de Sartrouville, adressez-vous à la mairie, qui a la charge de l’espace public. À l’intérieur d’un logement ou d’une copropriété, c’est au propriétaire, au bailleur ou au syndic d’organiser le traitement.',
  },
}
export default fiche
