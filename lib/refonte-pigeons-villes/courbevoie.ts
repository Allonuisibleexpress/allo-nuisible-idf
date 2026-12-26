// Dépigeonnage à Courbevoie (26/12/2026). Angle : les heures de calme, bureaux déserts le week-end et balcons déserts en semaine.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/courbevoie.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92026', 'Courbevoie')
const INSEE = { label: 'Insee, dossier complet, Courbevoie (92026) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92026' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Samedi, 8 heures : la terrasse technique d’un immeuble de bureaux est vide. Mardi, 15 heures : c’est un balcon d’habitation qui n’a personne. Les pigeons, eux, ont tout leur temps. À Courbevoie, nous cherchons à quel moment votre façade devient tranquille, puis nous la nettoyons et la fermons, sans blesser un seul oiseau.',
  societe: {
    titre: 'Société de dépigeonnage à Courbevoie (92400) : repérer l’heure creuse avant le perchoir',
    paras: [
      'Demandez-vous quand votre façade est déserte. La réponse n’est pas la même pour un plateau de bureaux, qui se vide le vendredi soir, et pour une résidence familiale, qui se vide le matin. Or un pigeon ne s’installe pas là où l’on passe, il s’installe là où l’on ne passe plus. Notre **société de dépigeonnage** commence donc par une question d’horaire, et seulement après par une question de matériel.',
      'Courbevoie réunit les deux rythmes sur un petit territoire. Au sud, une partie du quartier d’affaires de **La Défense** ; au centre, au nord et le long de la Seine, des immeubles d’habitation serrés, un ancien port devenu promenade, le parc de Bécon. Une tour, une résidence à balcons superposés et un petit immeuble de rue ne se protègent ni avec les mêmes attaches, ni avec le même interlocuteur : gestionnaire dans le premier cas, **syndic** dans le deuxième, vous-même dans le troisième s’il s’agit de votre rebord.',
      'Balcons, fenêtres et cours, mais aussi **façades et toitures** : l’équipe réalise ces travaux elle-même, au départ de Saint-Maurice, tous les jours de la semaine, soirée et dimanche compris, sans supplément. Si des restes de repas traînent au pied de l’immeuble, d’autres animaux en profitent : voyez alors notre page [dératisation à Courbevoie](/deratisation/courbevoie).',
    ],
  },
  chiffres: [
    { valeur: '95,9 %', texte: 'des logements de Courbevoie sont des appartements. Ici, un problème de pigeons a presque forcément un étage au-dessus et un autre au-dessous.', source: INSEE },
    { valeur: '4 656', texte: 'logements vacants recensés en 2023, auxquels s’ajoutent 3 981 résidences secondaires ou occasionnelles : des balcons que personne n’ouvre chaque matin.', source: INSEE },
    { valeur: '16 à 19 jours', texte: 'de couvaison pour le biset. Un couple installé au début des vacances peut avoir des petits à votre retour.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes au plus par pigeon et par an, selon la Ville de Paris, qui rappelle aussi qu’elles sont acides et abîment la pierre.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Pigeons à Courbevoie : à chaque quartier son moment de solitude',
    intro: 'Un même oiseau peut manger au sol, se reposer sur un toit et dormir sur une loggia. Pour chaque secteur, voici l’heure à surveiller et la partie du bâtiment à regarder.',
    zones: [
      {
        nom: 'La Défense, côté Courbevoie : le calme du week-end',
        texte: 'Une fois les badges rangés, un immeuble de bureaux garde ses **terrasses techniques**, ses retraits de façade et ses dessous d’auvent, mais plus grand monde pour y passer. Un tel décor peut offrir deux jours de paix par semaine à un couple décidé. Nous relevons d’abord les points hauts où l’on trouve des dépôts, puis nous proposons des pics sur les arêtes, un filet devant les renfoncements, et un chantier calé avec le gestionnaire. La hauteur se discute au devis, nacelle si besoin.',
        photo: photoVille('courbevoie', 'courbevoie-la-defense-seine.jpg', 'La Seine bordée d’arbres et d’immeubles de Courbevoie, avec les tours de La Défense à l’horizon', '**Courbevoie et La Défense** depuis le fleuve : au fond les tours de bureaux, à droite les immeubles habités, deux calendriers pour un même ciel.', 'Poissons1957', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Courbevoie_et_La_D%C3%A9fense_vus_du_pont_de_Levallois.jpg'),
      },
      {
        nom: 'Le Faubourg de l’Arche et le parc du Millénaire',
        texte: 'Dans ce quartier né de l’ancienne ZAC Danton, des immeubles récents aux **longs balcons superposés** bordent un parc. Quand un étage reste fermé tout l’été, la dalle du dessus lui sert de toit et le garde-corps de paravent. Le bon réflexe est de traiter le balcon silencieux, même si c’est celui du voisin qui récolte les plumes. Un filet tendu sur câble épouse la courbe d’une façade, à condition de prendre les cotes sur place et non sur un plan.',
        photo: photoVille('courbevoie', 'parc-du-millenaire.jpg', 'Le parc du Millénaire à Courbevoie sous une fine neige, devant des immeubles courbes à longs balcons', 'Autour du **parc du Millénaire**, les balcons se superposent en longues bandes : celui qui reste vide est le premier à surveiller.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Mill%C3%A9naire_at_Courbevoie_-_2026-01-03.jpg'),
      },
      {
        nom: 'Bécon, ses maisons et ses toits',
        texte: 'Au nord, vers Asnières, la ville change d’échelle : maisons, immeubles anciens, jardins, et un parc en terrasses au-dessus de la Seine. Le point calme n’est plus un balcon mais un **toit que l’on ne voit jamais de près**. Un appui de lucarne, une souche de cheminée ou l’angle d’un chéneau suffisent. Nous montons voir ce qui se passe là-haut, nous dégageons l’écoulement, puis nous protégeons la ligne où l’oiseau se tient.',
        photo: photoVille('courbevoie', 'musee-roybet-fould.jpg', 'La façade claire, les lucarnes et le toit d’ardoise du musée Roybet-Fould à Courbevoie', 'Le **musée Roybet-Fould** : lucarnes, corniche et cheminées, trois reliefs que partagent aussi des toits plus modestes.', 'Parisette', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Roybet_Fould_(devant).jpg'),
      },
      {
        nom: 'Cœur de Ville et Gambetta, la pause de midi',
        texte: 'Commerces, marchés et restaurants animent ce secteur. L’activité y dérange l’oiseau à hauteur d’homme, mais pas trois mètres plus haut, sur l’enseigne ou le bandeau. Après le service, une table non débarrassée fait le reste. Nous conseillons un double geste : **ramasser tout de suite en bas, équiper en haut**. Sur une façade à moulures, un fil tendu ou des pics étroits suivent le relief sans le masquer.',
        photo: photoVille('courbevoie', 'hotel-de-ville.jpg', 'L’hôtel de ville de Courbevoie, son fronton, ses grandes fenêtres cintrées et ses portes en ferronnerie, derrière deux platanes', 'L’**hôtel de ville de Courbevoie** : appuis de fenêtre, bandeau et fronton montrent où se glisse une protection sur une façade classique.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Courbevoie_1.jpg'),
      },
      {
        nom: 'Les bords de Seine et l’ancien port',
        texte: 'L’ancien port accueille aujourd’hui des promenades, une pelouse et un belvédère. Au-dessus, de hautes résidences regardent l’eau. Côté fleuve, aucun vis-à-vis ne vient troubler un oiseau posé sur une rambarde, et la vue dégagée lui permet de voir arriver le danger. Pour une loggia ouverte sur la Seine, nous vérifions avant tout la **solidité des points d’attache** : un filet qui bat au vent s’use et finit par bâiller.',
        photo: photoVille('courbevoie', 'ancien-port-promenade.jpg', 'La promenade de l’ancien port de Courbevoie, son belvédère sur la Seine et les résidences à balcons en arrière-plan', 'L’**ancien port de Courbevoie** : les promeneurs restent en bas, les balcons tournés vers l’eau n’ont que le ciel en face.', 'Agfrbr', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27ancien_port_de_Courbevoie_transform%C3%A9_en_promenade_pi%C3%A9tonne.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Biset, ramier, nid ou simple dépôt : que voyez-vous depuis votre fenêtre de Courbevoie ?',
    intro: 'Observez à l’heure où l’appartement ou le bureau est calme, derrière la vitre et sans bouger. Dix minutes en disent plus long qu’une semaine de suppositions.',
    items: [
      {
        nom: 'Le biset, fidèle à son créneau',
        texte: 'Corps gris, cou irisé, pas de blanc sur les côtés : le pigeon des rues descend d’un oiseau de **falaise**. Une loggia de béton vaut pour lui une cavité rocheuse. S’il arrive toujours au même moment, ce n’est pas un visiteur de passage. Notez l’heure, elle nous aide à trouver l’endroit où il dort.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** : au sol pendant que la ville s’agite, sur votre loggia dès qu’elle se tait.' },
      },
      {
        nom: 'Le ramier, attiré par la verdure',
        texte: 'Plus massif, la gorge rosée, il porte une **marque blanche sur les côtés du cou** à l’âge adulte. C’est un oiseau des arbres, à l’aise dans un parc, qui niche aussi en jardinière. Au-dessus des pelouses du Millénaire ou des terrasses de Bécon, un bac touffu a de quoi le tenter. Contre lui, des pics sur la rambarde ne servent à rien si le bac reste accessible.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier avec ses jeunes** : le blanc du cou n’existe que chez le parent, regardez le bon oiseau.' },
      },
      {
        nom: 'Le nid, un chantier qui commence en silence',
        texte: 'Trois tiges le lundi, une dizaine le jeudi, et la ponte peut arriver : deux œufs en général. À ce stade, la règle est stricte. L’article L. 424-10 du code de l’environnement interdit d’enlever les œufs comme d’abîmer le nid. **On n’y touche pas**, on limite les allées et venues et l’on programme la fermeture pour l’après.',
        photo: { ...PH_NID, legende: 'Deux **œufs dans une jardinière** : la pose est repoussée, pas abandonnée.' },
      },
      {
        nom: 'La salissure, une horloge à elle seule',
        texte: 'Une goutte brillante date de quelques heures. Une croûte grise et friable, elle, s’est formée au fil des semaines et indique une place occupée dans la durée. C’est cette matière sèche qui réclame des précautions : remuée, elle envoie dans l’air des **poussières** pouvant transmettre l’ornithose, une infection des poumons.',
        photo: { ...PH_FIENTES, legende: 'Une **couche ancienne** sur un rebord : elle se mouille avant tout geste, et se ramasse protégé.' },
      },
    ],
  },
  local: {
    titre: 'Sept jours d’observation : la méthode simple pour comprendre vos pigeons à Courbevoie',
    paras: [
      'Prenez une feuille et tracez deux colonnes, semaine et week-end. Chaque fois que vous voyez l’oiseau, inscrivez l’heure et ce qu’il fait : il mange, il se repose, il roucoule, il transporte une brindille. Au bout de sept jours, un dessin apparaît. Un pigeon présent **à la tombée du jour** dort chez vous. Un pigeon présent à midi seulement cherche à manger dans les parages, et votre rebord n’est qu’une étape.',
      'Cette différence change tout au devis. Le traitement non plus n’est pas le même. Pour un simple reposoir, quelques pics bien placés peuvent suffire. Pour un dortoir, il faut fermer l’espace. Pour un nid, il faut d’abord attendre. Dans un ensemble construit entre 1971 et 2005, période qui concentre **plus de six résidences principales sur dix** à Courbevoie, la même loggia peut se répéter d’un étage à l’autre : l’oiseau dérangé change alors de niveau sans changer d’habitude.',
      'Pensez aussi au bruit que vous ne faites plus. Un volet électrique toujours baissé, un climatiseur arrêté, un store qui ne bouge pas : l’oiseau lit ces signes comme nous lirions une pancarte « chambre libre ». À l’inverse, un logement où l’on ouvre, où l’on étend le linge et où l’on arrose décourage les premières visites. Ce n’est pas une protection, c’est un **frein**, qui vaut surtout tant que rien n’est construit.',
      'Dans les bureaux, la même logique mène à d’autres gestes. Si la terrasse sert de coin déjeuner, vider les corbeilles avant le week-end retire une raison de venir. Si personne n’y accède, un contrôle visuel prévu au calendrier d’entretien évite de découvrir trop tard un nid contre une bouche d’air. Le dépigeonnage intervient ensuite, sur **les bords et les creux** que la liste a révélés.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Courbevoie (92400) : le chantier, de votre photo au dernier câble',
    etapes: [
      { t: 'Vous décrivez, nous chiffrons', x: 'Une image du dépôt, une image de la façade, l’étage et l’heure des visites. Le dépigeonnage d’un balcon ou d’un rebord se fait **à partir de 150 € TTC**, fourniture et pose comprises. Un toit, une façade ou une terrasse d’immeuble font l’objet d’un devis gratuit, comme l’explique notre page [prix d’un dépigeonnage](/tarifs/pigeons).' },
      { t: 'On fixe le bon moment', x: 'Jour de fermeture pour un commerce, heures creuses pour des bureaux, présence d’un occupant pour un appartement. S’il y a une nichée, la date se cale sur l’envol. Rien n’est posé devant des jeunes encore au nid.' },
      { t: 'On remet le support à nu', x: 'Pulvérisation d’eau, ramassage, emballage des déchets, lavage puis **désinfection**. L’opérateur est ganté, vêtu d’une combinaison et équipé d’une protection respiratoire. On ne colle ni ne visse sur une surface grasse.' },
      { t: 'On ferme, puis on regarde de loin', x: 'Pics, filet, fil ou grillage selon le relief. Nous inspectons ensuite les angles et les raccords, là où un oiseau têtu essaiera de passer. S’il y parvient au cours des **douze mois de garantie**, nous revenons corriger.' },
    ],
  },
  cas: {
    titre: 'Inutile de chercher un exterminateur à Courbevoie : cinq situations qui se règlent autrement',
    cas: [
      { t: 'Le patio du siège social', x: 'Situation type : le lundi matin, les tables extérieures sont tachées, le mardi elles sont propres, le vendredi on n’y pense plus. L’oiseau vient le week-end. Nous équiperions les rebords qui dominent les tables, et le service d’entretien viderait les poubelles avant de partir. Un seul des deux gestes laisserait la porte entrouverte.' },
      { t: 'Le deux-pièces d’un voyageur', x: 'Imaginons un occupant absent dix jours sur quinze. Il retrouve des tiges sous l’étendoir, sans œuf. C’est le moment idéal : on retire, on lave, on pose le filet dans la même intervention. Une semaine plus tard, une ponte aurait imposé d’attendre.' },
      { t: 'La bouche d’air encombrée', x: 'Dans ce scénario, un nid sec dépasse d’un renfoncement technique en toiture. Nous vérifions qu’il est vide, nous l’enlevons à l’humide, puis un grillage ferme le creux sans gêner le passage de l’air. Le gestionnaire reste maître de ses équipements : nous ne démontons pas une machine.' },
      { t: 'La maison de Bécon et sa gouttière', x: 'Exemple imaginé : l’eau déborde au-dessus de la porte à chaque averse. Là-haut, des brindilles et des plumes bouchent la descente. Nous dégageons l’écoulement, puis nous protégeons l’endroit où l’oiseau s’appuyait. Le plafond de l’entrée échappe à l’auréole.' },
      { t: 'La boulangerie à l’heure de la livraison', x: 'Cas type : des miettes au sol, un auvent plat, des fientes sur le pas de la porte. Des pics empêchent la halte sur l’auvent. Un coup de balai mouillé après la livraison retire l’appât. Le client du matin ne remarque rien, et c’est bien le but.' },
    ],
  },
  quiPaie: {
    titre: 'Bureaux, copropriété, location : à qui revient la facture des pigeons à Courbevoie ?',
    paras: [
      '**Dans un logement loué**, l’entretien courant du balcon, donc son nettoyage régulier, appartient à l’occupant : Service-public.fr le range parmi les réparations locatives, avec le dégorgement des gouttières. Un filet vissé sort de ce cadre. Écrivez au propriétaire, joignez le devis, et mettez-vous d’accord sur la dépense avant toute fixation.',
      '**Dans un immeuble en copropriété**, tout ce qui touche au toit, à la façade ou à la cour se décide avec le syndic. Votre relevé d’heures et vos clichés pèsent plus lourd qu’un message agacé : ils prouvent que l’oiseau dort sur une partie commune. Notre guide [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille la marche à suivre.',
      '**Dans un immeuble de bureaux**, le bail et le règlement intérieur disent qui entretient la façade et les terrasses. Avant de demander un prix de dépigeonnage, vérifiez si l’entreprise occupante peut commander seule ou si l’accord du bailleur est nécessaire. Nous adressons le devis à la personne qui a le pouvoir de le signer, ce qui épargne bien des allers-retours.',
    ],
  },
  faq: [
    { q: 'Pourquoi les pigeons viennent-ils sur ma terrasse de bureau surtout le week-end ?', a: 'Parce que le lieu devient calme et que des restes peuvent y traîner. Notez ce que vous trouvez le lundi, videz les corbeilles le vendredi et faites protéger les rebords salis. Le constat de deux ou trois semaines suffit à préparer un devis.' },
    { q: 'Combien coûte un dépigeonnage à Courbevoie ?', a: 'Comptez **150 € TTC au minimum** pour un balcon ou un rebord, matériel et pose compris. Au-delà, pour une terrasse, une toiture ou une façade, le montant figure sur un devis gratuit. Les cas courants sont décrits dans nos [tarifs pigeons](/tarifs/pigeons).' },
    { q: 'Intervenez-vous sur les tours de La Défense situées à Courbevoie ?', a: 'Nous étudions les demandes sur façade, terrasse ou toiture. Le gestionnaire nous transmet des photos et les règles d’accès du site ; le moyen d’atteindre la zone, nacelle si besoin, est défini dans le devis. Aucun prix n’est donné avant cet examen.' },
    { q: 'J’habite face au parc du Millénaire et mon balcon est arrondi : un filet est-il possible ?', a: 'Oui. Le câble suit la courbe grâce à des points d’attache rapprochés, et le filet est coupé d’après les mesures prises chez vous. L’important est d’éviter les plis aux extrémités, car c’est par là qu’un oiseau insiste.' },
    { q: 'Ma loggia donne sur la Seine et prend le vent : la protection tiendra-t-elle ?', a: 'Elle tient si l’ancrage est adapté au support et si la toile reste tendue. Après un coup de vent, un regard sur les attaches suffit. Une pose que l’oiseau contourne est reprise pendant un an, au titre de notre garantie.' },
    { q: 'Qui prévenir quand les pigeons nichent dans le logement inoccupé d’à côté ?', a: 'Le syndic, ou l’agence si vous la connaissez, avec une photo datée. Eux seuls peuvent joindre le propriétaire et faire ouvrir. Dans l’intervalle, protégez votre propre balcon : c’est la partie du problème que vous maîtrisez.' },
    { q: 'La gouttière de ma maison de Bécon est bouchée par un nid : que faire ?', a: 'Ne montez pas à l’échelle pour vérifier. Envoyez une photo prise d’une fenêtre ou de la rue. Nous intervenons en toiture sur devis : contrôle du nid, dégagement s’il est abandonné, protection du point d’appui. Avec des œufs, on attend.' },
    { q: 'Mon commerce du Cœur de Ville est ouvert six jours sur sept : quand poser des pics ?', a: 'Le jour restant, ou hors des heures d’affluence : l’équipe travaille aussi le dimanche au même tarif. Prévoyez les clés et l’accord du propriétaire des murs si l’enseigne ou le bandeau ne vous appartient pas.' },
    { q: 'Je m’absente un mois de Courbevoie : comment éviter une mauvaise surprise ?', a: 'Rentrez les objets qui forment des cachettes, retournez les bacs vides et demandez à quelqu’un d’ouvrir la porte-fenêtre une ou deux fois par semaine. Si vous aviez déjà vu des brindilles, faites poser la protection avant de partir.' },
    { q: 'Des pigeons sont-ils plus actifs à certaines saisons ?', a: 'Le biset peut mener jusqu’à 7 ou 8 couvées dans l’année, d’après les encyclopédies. Mieux vaut donc ne compter sur aucune trêve. La période favorable à une pose n’est pas une saison : c’est l’intervalle où le nid est vide.' },
    { q: 'Que risque-t-on à retirer des œufs de pigeon ?', a: 'Vous enfreindriez l’article L. 424-10 du code de l’environnement, qui interdit d’enlever intentionnellement les œufs. Laissez la nichée aller à son terme. Notre article explique [quand et comment retirer un nid de pigeon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Le nettoyage est-il compris avec la pose sur un balcon ?', a: 'Les fientes sont ramassées à l’humide et la surface désinfectée avant de fixer quoi que ce soit : c’est une condition de tenue. Un dépôt très épais ou un balcon encombré est signalé dès les photos, afin que le devis en tienne compte.' },
    { q: 'Puis-je passer l’aspirateur sur des fientes sèches ?', a: 'Non. Un appareil ménager rejette des poussières fines dans la pièce. Humidifiez, ramassez avec du papier ou une spatule, fermez le sac, lavez-vous les mains. Si le dépôt est ancien ou étendu, lisez d’abord [les précautions face aux fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Une personne immunodéprimée vit chez moi : quelles précautions ?', a: 'Elle ne doit pas nettoyer, ni rester à côté pendant le nettoyage. Gardez la fenêtre voisine fermée jusqu’au passage d’une équipe protégée. En cas de fièvre ou de toux après une exposition, parlez-en au médecin en mentionnant les oiseaux.' },
    { q: 'Les ultrasons ou les faux rapaces règlent-ils le problème ?', a: 'Nous n’en posons pas. Un oiseau qui a choisi une place tranquille finit par ignorer un objet immobile. Une barrière matérielle, elle, continue d’agir quand il n’a plus peur. C’est cette logique que nous appliquons.' },
    { q: 'L’animal peut-il se blesser sur vos installations ?', a: 'Le but est qu’il renonce à se poser, pas qu’il se fasse mal. Une toile bien tendue ne forme pas de poche et des pics droits se voient. Ce sont les bricolages détendus qui piègent les oiseaux, raison de plus pour les faire remplacer.' },
    { q: 'Un voisin jette du pain depuis sa fenêtre : que dit le règlement ?', a: 'L’article 120 du règlement sanitaire départemental interdit de déposer des graines ou de la nourriture qui attirent les pigeons. Parlez-en calmement, puis saisissez le syndic si cela continue. Ce pain sert aussi de repas [aux rats du quartier](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
    { q: 'J’ai trouvé des petites larves poilues près d’un vieux nid : est-ce lié ?', a: 'C’est possible : les plumes nourrissent certaines larves de coléoptères, dont l’anthrène. Retirer le nid abandonné supprime la réserve de nourriture, mais l’intérieur du logement peut être touché. Voyez la page [anthrènes à Courbevoie](/anthrenes/courbevoie).' },
    { q: 'Allez-vous aussi dans les communes voisines ?', a: 'Oui, dans tous les Hauts-de-Seine, à commencer par les limitrophes : [Levallois-Perret](/depigeonnage/levallois-perret), [Asnières-sur-Seine](/depigeonnage/asnieres-sur-seine), [Nanterre](/depigeonnage/nanterre), Puteaux, Neuilly-sur-Seine, La Garenne-Colombes et Bois-Colombes.' },
    { q: 'Comment vous joindre pour une urgence pigeons à Courbevoie ?', a: 'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp en commençant par le mot « urgence » et le motif : passage glissant, écoulement bouché, oiseau coincé. Joignez une photo. Nous répondons tous les jours, week-end inclus.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Courbevoie', 'quartiers, La Défense, ancien port aménagé en promenade'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des pigeons à Courbevoie (92400) : le résumé en sept lignes',
      points: [
        '**Notez l’heure** des visites : le soir, l’oiseau dort chez vous ; à midi, il ne fait que passer.',
        '**Bureaux** : le week-end est le moment à surveiller. **Logements** : les journées et les vacances.',
        '**Brindilles seules** : agissez vite, la ponte n’a pas eu lieu.',
        '**Œufs ou jeunes** : la loi impose d’attendre leur départ.',
        '**Dépôt sec** : on mouille, on ne balaie pas, on se protège.',
        '**Toits et façades** : nous les faisons aussi, sur devis, accès étudié au cas par cas.',
        '**Balcon ou rebord** : à partir de 150 € TTC, pose comprise et garantie un an.',
      ],
    },
    barometre: 'Les données sur les logements viennent de l’Insee, celles sur les oiseaux de la Ville de Paris et d’articles encyclopédiques, toutes listées en fin de page. Un exemple concret, du dépôt au filet terminé : [un balcon rendu à ses occupants](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un petit oiseau brun, un nid de boue sous un avant-toit, des cris aigus en vol ? Moineaux, hirondelles et martinets sont protégés et leur nid aussi : nous ne fermons pas. En cas de doute, passez par [notre aide à l’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-pigeons choisir selon l’usage du lieu à Courbevoie ?',
      intro: 'Le matériel découle de ce que l’oiseau vient faire. Il se pose, il dort ou il niche : à chaque verbe correspond une réponse.',
      items: [
        { t: 'Il se pose : des pics en inox', x: 'Un auvent, une arête de terrasse, un appui étroit. Les tiges occupent la surface d’atterrissage. On les installe bord à bord, sans oublier les retours, sinon l’oiseau se contente du dernier empan libre.' },
        { t: 'Il dort : un filet sur câble', x: 'Une loggia, un renfoncement, un balcon profond. La maille ferme le volume entier et laisse entrer la lumière. C’est la réponse la plus sûre dès que les traces s’accumulent au même endroit chaque nuit.' },
        { t: 'Il s’appuie : un fil tendu', x: 'Une rambarde fine, une moulure, un bandeau que l’on veut laisser visible. L’équilibre devient impossible. Le fil demande un support sain et convient aux petites haltes plutôt qu’aux dortoirs.' },
        { t: 'Il entre : un grillage', x: 'Une ouverture de combles, un vide sous toiture. Le grillage se découpe à la forme du passage, une fois l’absence d’oiseau confirmée. L’air continue de circuler, l’animal non.' },
        { t: 'Il est parti : nettoyage et désinfection', x: 'Un ancien dortoir garde ses traces longtemps. Nous proposons ce traitement seul quand la place est abandonnée, par exemple avant de remettre un appartement en location ou de rouvrir une terrasse.' },
      ],
    },
    pourquoi: {
      titre: 'Confier son dépigeonnage à notre équipe à Courbevoie : six engagements concrets',
      items: [
        { t: 'Nous écoutons votre emploi du temps', x: 'Le chantier s’adapte aux horaires d’un bureau, d’une boutique ou d’une famille, y compris le samedi et le dimanche.' },
        { t: 'Nous montons là où il faut', x: 'Toitures et façades font partie du métier de l’équipe. L’accès est défini avant de chiffrer, jamais improvisé le matin même.' },
        { t: 'Nous disons quand il faut patienter', x: 'Une nichée présente repousse la pose. Vous le savez dès la photo, avec une estimation de l’envol.' },
        { t: 'Nous écrivons ce que nous ferons', x: 'Zone, matériel, nettoyage : le devis se lit sans dictionnaire et peut être transmis tel quel à un gestionnaire.' },
        { t: 'Nous laissons l’oiseau en vie', x: 'Ni piège, ni poison, ni colle. Un pigeon privé d’une place en cherche une autre, voilà tout.' },
        { t: 'Nous revenons si besoin', x: 'Un passage oublié, un angle franchi ? La pose est couverte pendant un an et nous rectifions.' },
      ],
    },
    attente: {
      titre: 'Avant le dépigeonnage à Courbevoie : dix consignes pour la semaine',
      faire: [
        'Tenir la **liste des heures** où l’oiseau se montre.',
        'Enlever chaque jour les **tiges sèches**, tant qu’il n’y a pas d’œuf.',
        'Ranger à l’intérieur **cartons, housses et pots inutilisés**.',
        'Vider les **corbeilles extérieures** avant une fermeture de bureau.',
        'Avertir le **gestionnaire ou le syndic** si la trace vient d’une partie commune.',
      ],
      eviter: [
        'Remuer une **croûte sèche**, même avec un masque en tissu.',
        'Bloquer un accès derrière lequel se trouvent des **jeunes oiseaux**.',
        'Laver au **jet puissant**, qui projette les saletés dans l’air.',
        'Grimper sur une **rambarde ou une chaise** pour atteindre un rebord.',
        'Répandre un **produit irritant** ou des graines empoisonnées.',
      ],
      note: 'Vous entendez marcher au-dessus du plafond sans rien voir dehors ? Notre article [reconnaître un animal à ses bruits](/blog/bruits-faux-plafond-quel-animal) aide à séparer l’oiseau du rongeur.',
    },
    tarifsIntro: 'À Courbevoie, le devis dépend de ce que l’on protège et de la façon d’y accéder. Une loggia se traite depuis le logement, une arête de toit demande de monter. Le dimanche ne coûte pas plus cher que le mardi.',
    garantie: {
      titre: 'Après la pose : une année de garantie, et quelques heures à surveiller',
      paras: [
        'Reprenez votre feuille d’observation pendant une semaine. L’oiseau va revenir à son heure habituelle, tourner, se poser à côté, repartir. S’il renonce, tout va bien. S’il insiste **toujours au même endroit**, photographiez ce coin : c’est l’indice d’un jour à resserrer ou d’un rebord voisin à équiper.',
        'La garantie d’un an concerne la zone que nous avons équipée. Si l’oiseau choisit le balcon du dessus, resté ouvert, il faudra convaincre son occupant. Un filet se dépoussière à l’eau claire, sans tirer dessus. Pour le reste, un appel suffit, et nous regardons ensemble si l’oiseau a trouvé un contournement.',
      ],
    },
    pros: {
      titre: 'Entreprises et gestionnaires de Courbevoie : le dépigeonnage par type de bâtiment',
      intro: 'Un site professionnel se vide à heure fixe. Cette régularité, qui arrange l’oiseau, nous arrange aussi : elle donne un créneau pour travailler.',
      items: [
        { t: 'Immeubles de bureaux', x: 'Terrasses, auvents d’entrée, retraits de façade et toitures. Nous établissons la liste des points salis avec les services généraux, puis un devis par zone pour étaler la dépense si nécessaire.' },
        { t: 'Hôtels et résidences de tourisme', x: 'La ville en compte plusieurs, selon l’Insee. Une chambre inoccupée quelques nuits, et l’appui de fenêtre trouve preneur. On traite les façades concernées en priorité, au rythme du taux d’occupation.' },
        { t: 'Syndics et bailleurs', x: 'Loggias répétées, logements vacants, toits-terrasses : un relevé étage par étage évite de déplacer le problème. Voir notre page [copropriétés](/professionnels/coproprietes).' },
        { t: 'Commerces et restauration', x: 'Stores, enseignes, coin des poubelles. Le travail se fait hors service. Les autres nuisibles d’un local alimentaire sont traités sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq façons de rendre un balcon de Courbevoie moins tranquille pour les pigeons',
      items: [
        { t: 'Casser la routine', x: 'Ouvrez la porte-fenêtre à des moments variés. Un lieu imprévisible perd son intérêt avant même que les premières brindilles n’arrivent.' },
        { t: 'Alléger le décor', x: 'Une table pliée contre le mur, un sac de terreau, une étagère : chaque objet crée un recoin. Gardez dehors ce qui sert, rentrez le reste.' },
        { t: 'Couvrir la terre des bacs', x: 'Des plantes serrées ou un paillage lourd laissent moins de place pour un nid. Un bac nu au soleil, à l’abri du vent, ressemble à une invitation.' },
        { t: 'Penser aux jours fériés', x: 'Un pont de quatre jours suffit à prendre des habitudes. Avant de fermer un bureau ou de partir, faites un tour des rebords et videz les poubelles.' },
        { t: 'Regarder au-dessus', x: 'La source se trouve parfois un étage plus haut. Des gouttes régulières sur votre garde-corps désignent le balcon à signaler au syndic.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Courbevoie (92400) : ce qui ne peut pas attendre lundi',
      paras: [
        'Un hall rendu glissant, une évacuation de terrasse obstruée avant la pluie, un pigeon emmêlé dans une vieille toile, une prise d’air souillée : appelez sans délai, même un dimanche. Le reste relève du confort et peut suivre un calendrier normal. Dans tous les cas, éloignez les enfants et **ne touchez pas l’animal à mains nues**.',
        'Une photo envoyée au **07 68 07 72 19** nous permet de dire si l’on peut agir maintenant ou si une nichée oblige à différer. L’urgence ne change pas le tarif : pas de supplément pour le soir, le samedi ou un jour férié. Un oiseau blessé doit être orienté vers un centre de soins de la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie de Courbevoie** gère les rues, les parcs et ses propres bâtiments. Pour un balcon, un toit privé ou une terrasse de bureau, adressez-vous au **propriétaire**, au **syndic** ou au **gestionnaire**. Un nourrissage répété sur l’espace public peut, lui, être signalé à la commune.',
  },
}

export default fiche
