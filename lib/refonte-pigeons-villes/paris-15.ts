// Dépigeonnage à Paris 15e (26/12/2026). Angle : grands ensembles et copropriétés, réussir le vote puis la pose groupée.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-15.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75115', 'Paris 15e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 15e (75115), RP 2023 : types de logement et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75115' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Au cinquième, on a mis un filet. Le couple est monté au sixième. Au sixième, on a mis des pics. Il est passé chez la voisine. Dans les résidences du 15e, un dépigeonnage réussi ressemble moins à une bataille de balcon qu’à une décision d’immeuble : un relevé, un devis lisible, un vote, une pose groupée. Nous préparons les quatre avec vous.',
  societe: {
    titre: 'Société de dépigeonnage à Paris 15e (75015) : du balcon isolé à la décision commune',
    paras: [
      'Le 15e est l’arrondissement **le plus peuplé de Paris**, et l’on y vit presque exclusivement en appartement. Cela change la nature du problème. Un pigeon ne lit pas les numéros de lots ; il compare des balcons identiques et prend le plus calme. Tant que la résidence répond étage par étage, il garde une case d’avance. Dès qu’elle répond ensemble, il n’a plus de case.',
      'Une **société de dépigeonnage** peut donc vous rendre deux services distincts. Le premier est classique : équiper votre balcon, tout de suite, à vos frais, avec les autorisations nécessaires. Le second est moins connu : fournir au conseil syndical de quoi trancher, c’est-à-dire un état des lieux, un modèle unique de protection et un prix par type de balcon. Le tout doit tenir sur une page.',
      'Notre base est à Saint-Maurice ; nous intervenons dans le 15e 7 jours sur 7, soirs et week-ends compris, sans majoration. Un immeuble qui se penche sur ses pigeons en profite parfois pour regarder ses sous-sols : la page [dératisation à Paris 15e](/deratisation/paris-15) traite de la partie que les oiseaux ne voient jamais.',
    ],
  },
  chiffres: [
    { valeur: '229 713', texte: 'habitants, le record parmi les arrondissements parisiens. Dans une grande résidence, un même couple d’oiseaux peut gêner dix foyers.', source: GEO },
    { valeur: '149 389', texte: 'appartements sur 152 709 logements en 2023 : dans le 15e, une affaire de pigeons devient vite une affaire de copropriété ou de bailleur.', source: INSEE },
    { valeur: '12 kg', texte: 'de fientes par oiseau et par an, dans l’hypothèse haute. Multipliez par une colonne de balcons, et la ligne « nettoyage » des charges prend un autre sens.', source: PARIS_PIGEONS },
    { valeur: '135 €', texte: 'd’amende pour qui nourrit les pigeons, rappelle la Ville : un argument simple à inscrire dans le compte rendu d’assemblée.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Copropriétés du 15e et pigeons : cinq types d’immeubles, cinq votes différents',
    intro: 'On ne présente pas le même dossier à une tour, à une barre ou à un immeuble de la rue du Commerce. Pour chacun, voici l’argument qui fait avancer la discussion.',
    zones: [
      {
        nom: 'Le Front de Seine et Beaugrenelle',
        texte: 'Des tours posées sur une dalle, une galerie de passages, des locaux techniques : ici, plusieurs gestionnaires se partagent l’espace. Avant de parler filet, il faut savoir **qui décide de quoi**. Le dessous d’un auvent n’appartient pas au même budget que la terrasse d’un étage élevé. Nous découpons le relevé selon ces limites, ce qui évite de faire voter une assemblée sur la partie d’une autre.',
        photo: photoVille('paris-15', 'front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Le **Front de Seine** : des tours, une dalle, plusieurs gestionnaires, donc un relevé découpé par propriétaire.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: 'Les barres du sud, vers les Périchaux',
        texte: 'Une longue façade, des balcons qui filent, des stores de même couleur : la barre est le lieu idéal d’une **pose groupée**. Tout y est standard, donc mesuré une seule fois. L’argument à faire valoir est la cohérence visuelle. Dix filets de dix teintes choqueront davantage qu’une ligne entière d’un même gris, et le bailleur ou le syndic le sait mieux que personne.',
        photo: photoVille('paris-15', 'square-des-perichaux.jpg', 'Des allées qui se séparent entre des massifs d’arbustes, devant une longue barre d’immeubles à balcons et stores orange, au square des Périchaux', 'Le **square des Périchaux** et sa longue barre : un balcon type, donc un modèle de filet unique.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_P%C3%A9richaux_-_Paris_XV_(FR75)_-_2026-07-11_-_1.jpg'),
      },
      {
        nom: 'Saint-Lambert et ses immeubles des années 1930',
        texte: 'Autour du square Saint-Lambert, brique, façades claires et derniers étages en retrait dessinent un paysage à part. Ces **gradins** au sommet créent des terrasses étroites, à l’abri des regards. La copropriété découvre parfois le problème par une descente d’eau obstruée. L’argument, cette fois, est technique : mieux vaut protéger les terrasses hautes que réparer un plafond.',
        photo: photoVille('paris-15', 'square-saint-lambert.jpg', 'La grande pelouse, les allées et les bancs du square Saint-Lambert, bordés d’immeubles des années 1930', 'Le **square Saint-Lambert** : regardez les derniers étages, c’est là que se cachent les terrasses oubliées.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_Saint-Lambert_@_Paris_15_(32270539244).jpg'),
      },
      {
        nom: 'La rue du Commerce et Grenelle',
        texte: 'Boutiques en bas, appartements au-dessus : deux intérêts sous le même toit. Le commerçant veut une enseigne propre, l’habitant une nuit calme. La bonne démarche consiste à présenter un **chantier commun**, avec la marquise d’un côté et les balcons du premier étage de l’autre. Le partage des frais se discute plus sereinement quand chacun voit sa ligne sur le papier.',
        photo: photoVille('paris-15', 'rue-du-commerce.jpg', 'La rue du Commerce, ses commerces et ses immeubles anciens', 'La **rue du Commerce** : marquise au rez-de-chaussée, balcon au premier, un seul chantier pour les deux.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Commerce_@_Paris_(31540644226).jpg'),
      },
      {
        nom: 'Le long de la Petite Ceinture',
        texte: 'L’ancienne voie ferrée, ouverte aux promeneurs en 2013, passe au pied de façades à balcons. D’un côté les arbres, de l’autre le béton : ramiers et bisets peuvent s’y croiser. Pour une assemblée, l’essentiel est de **ne pas confondre les deux** dans la résolution. Des pics votés contre des oiseaux qui nichent en jardinière seraient de l’argent jeté par la fenêtre.',
        photo: photoVille('paris-15', 'petite-ceinture.jpg', 'Les rails de la Petite Ceinture devenue promenade, au pied des immeubles du 15e', 'La **Petite Ceinture** : des balcons au-dessus des arbres, donc deux espèces à distinguer avant le vote.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_15e_Petite_Ceinture_promenade.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Pigeons du 15e : ce qu’il faut avoir identifié avant l’assemblée générale',
    intro: 'Une résolution précise commence par un constat précis. Demandez aux occupants de photographier ces quatre éléments, et vous éviterez une heure de débat.',
    items: [
      {
        nom: 'Le biset, dossier principal',
        texte: 'C’est lui qui passe d’un balcon au suivant. Gris, cou irisé, démarche affairée sur le trottoir. Il **reste attaché à son lieu de ponte** et peut utiliser plusieurs fois le même nid, ce qui explique que certains lots reviennent à chaque réunion. Notez le numéro des balcons où il entre, et non de ceux où il se contente de passer.',
        photo: { ...PH_BISET, legende: 'Le **pigeon biset**, à inscrire en tête du relevé : c’est lui qui circule d’un étage à l’autre.' },
      },
      {
        nom: 'Le ramier, l’exception des étages verts',
        texte: 'Les logements qui donnent sur un parc ou un jardin de résidence peuvent recevoir un visiteur plus gros, au **collier blanc incomplet**. Il bâtit dans les arbres et se risque dans les bacs. Sur le relevé, signalez-le à part : la solution ne sera pas la même que pour le reste de la façade.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** et sa nichée. Une croix à part sur le plan de façade évite une erreur de matériel.' },
      },
      {
        nom: 'Le nid occupé, qui fixe le calendrier',
        texte: 'Un vote ne suspend pas la loi. Si une ponte est en cours sur l’un des balcons, celui-ci sera équipé **plus tard que les autres**. Mieux vaut l’écrire dans la résolution : pose en deux temps, avec un passage de rattrapage. Le code de l’environnement protège nids et œufs, quelle que soit la date retenue par l’assemblée.',
        photo: { ...PH_NID, legende: 'Une **ponte** en jardinière : ce lot passera au second tour de la pose groupée.' },
      },
      {
        nom: 'Le dépôt, argument de santé et de charges',
        texte: 'Montrez l’épaisseur, pas seulement la couleur. Un amas ancien intéresse à deux titres : son retrait demande une **méthode humide** et des protections, à cause de l’ornithose ; et il finit dans les évacuations communes. C’est l’image qui fait comprendre à un copropriétaire du deuxième pourquoi il est concerné par le huitième.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes tassées** : la photo la plus convaincante à projeter pendant une réunion.' },
      },
    ],
  },
  local: {
    titre: 'Dépigeonnage dans le 15e : pourquoi un vote réussi vaut mieux que dix filets isolés',
    paras: [
      'Imaginons une résidence de quatre-vingts lots. Une plainte, puis une autre, un mot dans l’ascenseur, une réponse vague. L’année suivante, quelqu’un installe un grillage de jardin ; le syndic demande de l’enlever. **Le pigeon, lui, a déjà déménagé deux fois.** Ce n’est la faute de personne. Il manque simplement un moment où tout le monde regarde la même chose au même endroit.',
      'Ce moment se prépare. Les chiffres du recensement le montrent : dans le 15e, un peu moins d’un ménage sur trois est propriétaire de son logement, et 63 % sont locataires. Autrement dit, ceux qui subissent ne sont pas forcément ceux qui votent. Le premier travail consiste à **faire remonter les signalements** des locataires vers leurs bailleurs, afin que ces derniers arrivent en réunion en sachant de quoi il s’agit.',
      'Vient ensuite la question du périmètre. Vouloir tout équiper d’un coup fait peur, ne rien décider lasse. Une voie médiane fonctionne bien sur le papier : traiter d’abord la **colonne la plus touchée**, avec les balcons qui la bordent, puis prévoir une extension si les oiseaux se reportent plus loin. L’assemblée vote une règle et un modèle, pas un chèque en blanc.',
      'Dernier ingrédient, la discrétion. Une façade du Front de Seine, un immeuble de brique des années 1930 et une maison de la villa Santos-Dumont n’acceptent pas la même teinte. Un premier balcon équipé avec l’accord du syndic, qui sert d’exemple, répond mieux aux inquiétudes qu’un long discours. On lève la tête, on cherche le filet, et si l’on doit le chercher longtemps, c’est gagné.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage d’une résidence à Paris 15e (75015) : avant, pendant et après le vote',
    etapes: [
      { t: 'Le relevé de façade', x: 'Chaque occupant concerné envoie une photo et son étage. Nous plaçons ces points sur un schéma : nids, perchoirs, balcons vides. Le devis distingue les cas simples, **balcon ou rebord dès 150 € TTC pose comprise**, et ce qui réclame un chiffrage particulier, comme une terrasse haute ou une corniche ([référence des tarifs](/tarifs/pigeons)).' },
      { t: 'Le dossier pour l’assemblée', x: 'Une page : le constat, le modèle proposé, la teinte, le mode de fixation, l’accès, le prix. Le syndic l’inscrit à l’ordre du jour et vous indique la règle de vote applicable. Nous répondons aux questions en amont, par écrit, pour ne pas les découvrir en séance.' },
      { t: 'La pose groupée', x: 'Une affichette annonce les dates, les balcons sont dégagés, les logements s’enchaînent par colonne. Chaque sol est mouillé, nettoyé et désinfecté **avant** la fixation. Les nids occupés sont sautés et notés pour le second passage. Personne ne reste avec un sac de fientes devant sa porte.' },
      { t: 'La tournée de contrôle', x: 'Vue du trottoir, la ligne doit être régulière ; vue du balcon, elle doit être fermée. Nous corrigeons sur place ce qui baille. Ensuite court une **année de garantie** de pose : le conseil syndical centralise les remarques, nous revenons ajuster.' },
    ],
  },
  cas: {
    titre: 'Copropriétés du 15e : cinq cas types, et aucun exterminateur au programme',
    cas: [
      { t: 'La colonne des balcons côté cour', x: 'Situation type : huit étages, trois nids, deux appartements vides. Les propriétaires absents acceptent par courrier que le gardien ouvre. La pose est regroupée, sauf pour un balcon où des jeunes grandissent encore. Il rejoint ses voisins un mois plus tard, avec le même filet.' },
      { t: 'Le vote repoussé deux fois', x: 'Imaginons une assemblée qui bute sur l’esthétique. On reprend le dossier à zéro : un seul modèle, une photo prise depuis la rue, une seule teinte. La question posée n’est plus « voulons-nous des filets ? » mais « acceptons-nous **celui-ci** ? ». Elle appelle une réponse plus simple.' },
      { t: 'La terrasse du dernier étage', x: 'Cas fictif : le propriétaire profite d’une vue magnifique et d’un défilé d’oiseaux. Sa terrasse est un usage privé, mais l’étanchéité et l’évacuation intéressent toute la maison. Le traitement se partage alors entre lui, pour le volume abrité, et la copropriété, pour l’acrotère.' },
      { t: 'La supérette au pied de la résidence', x: 'Des cagettes sur le trottoir, un auvent, des moineaux et des pigeons mêlés. Dans cette hypothèse, on protège l’auvent sans piéger les petits oiseaux, on ferme les bacs, on fixe une heure de sortie des cartons. Les balcons situés juste au-dessus sont examinés le même jour.' },
      { t: 'Le bailleur aux trois adresses', x: 'Supposons un propriétaire institutionnel et trois bâtiments voisins. Un modèle commun, des dimensions relevées une fois, une priorité donnée aux logements en attente de relocation : la répétition devient un avantage. Le gardien garde un exemplaire du schéma, utile à chaque changement d’occupant.' },
    ],
  },
  quiPaie: {
    titre: 'Pose groupée dans le 15e : comment se répartit la dépense ?',
    paras: [
      '**Chacun son balcon, un seul modèle.** C’est la formule la plus simple à expliquer : l’assemblée choisit la protection, chaque propriétaire finance la sienne, et ceux qui n’ont pas d’oiseaux ne sont obligés à rien. Le locataire, de son côté, continue d’assurer le nettoyage courant de la terrasse qu’il occupe, conformément à la liste des réparations locatives.',
      '**Un budget commun** se justifie quand le perchoir appartient à tous : corniche, toit, pignon, cour, dessous d’auvent. La dépense entre alors dans les charges selon les règles de l’immeuble, que votre syndic connaît. Nous isolons ces postes sur le devis pour qu’aucune ligne privée ne se glisse dans le lot commun.',
      '**Un nourrisseur identifié** peut ruiner le meilleur projet. Rappelez l’interdiction posée par l’article 120 du règlement sanitaire départemental, d’abord avec courtoisie, puis par courrier du syndic. Les droits et devoirs de chacun sont détaillés dans [notre article sur les frais en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment faire voter un dépigeonnage en assemblée générale ?', a: 'Demandez au syndic, assez tôt, d’inscrire la question à l’ordre du jour avec le devis en pièce jointe. Présentez un modèle, une teinte et un périmètre. C’est lui qui vous précisera la règle de vote selon la nature des travaux.' },
    { q: 'Puis-je équiper mon balcon sans attendre le vote ?', a: 'Tout dépend du règlement de copropriété. Un filet visible de la rue peut nécessiter un accord. Interrogez le syndic par écrit et proposez la teinte la plus neutre : si un modèle est adopté plus tard, le vôtre ne détonnera pas.' },
    { q: 'Un dépigeonnage groupé revient-il moins cher ?', a: 'Il évite surtout que les oiseaux passent d’un balcon à l’autre, et la façade garde le même aspect partout. Le tarif de départ d’un balcon seul reste **150 € TTC**, pose comprise ; pour une résidence, demandez un [chiffrage global](/tarifs/pigeons).' },
    { q: 'Que se passe-t-il si un copropriétaire refuse le filet chez lui ?', a: 'Son balcon peut devenir le prochain refuge, mieux vaut le lui dire calmement. Un fil discret ou un balcon simplement dégagé peut constituer un compromis. Nous portons aussi une attention particulière aux deux logements qui l’encadrent.' },
    { q: 'Dans une tour du Front de Seine, qui est mon interlocuteur ?', a: 'Commencez par le gardien, qui connaît les limites entre la tour, la dalle et les locaux. Le gestionnaire compétent dépend de l’endroit exact. Une photo légendée, avec niveau et orientation, fait gagner plusieurs échanges.' },
    { q: 'Mon immeuble des années 1930 a des terrasses en gradins : quel est le point sensible ?', a: 'L’angle entre le mur et le sol du retrait, abrité et peu visité. L’évacuation d’eau vient juste après. On nettoie, on protège l’angle et le bord, puis on vérifie l’écoulement. L’accès détermine s’il faut un devis particulier.' },
    { q: 'Le bruit du métro aérien fait-il fuir les pigeons ?', a: 'Ne comptez pas dessus. Un bruit régulier devient un décor, pour l’oiseau comme pour vous. Près de la ligne 6 comme ailleurs, c’est la forme du support et la tranquillité du balcon qui décident.' },
    { q: 'Je suis locataire dans une grande résidence du 15e : par où commencer ?', a: 'Écrivez à votre propriétaire ou à votre bailleur avec deux photos, puis demandez au gardien s’il existe d’autres signalements. Vous ne votez pas en assemblée, mais votre dossier peut y entrer par l’intermédiaire du propriétaire.' },
    { q: 'Ma boutique est rue du Commerce, le syndic peut-il participer ?', a: 'Si l’oiseau se tient sur un élément commun, comme une corniche, la question se pose. Si c’est votre enseigne ou votre store, la dépense vous revient. Notre devis sépare les deux pour que la discussion reste simple.' },
    { q: 'Le gardien peut-il nettoyer lui-même les balcons souillés ?', a: 'Un dépôt important ne se traite pas avec un seau et un balai. L’INRS recommande d’humidifier et de se protéger contre l’inhalation. Renseignez-vous sur ses missions et son équipement avant de lui confier cette tâche.' },
    { q: 'Que faire d’un balcon dont le propriétaire est introuvable ?', a: 'Le syndic dispose de ses coordonnées et peut lui écrire. En attendant, nous équipons les voisins et surveillons le point faible. Personne ne peut entrer chez lui sans accord, même pour une bonne raison.' },
    { q: 'Combien de temps un couple de pigeons reste-t-il fidèle à un balcon ?', a: 'Aussi longtemps que l’endroit reste accessible, puisque le biset peut réemployer le même nid et couver plusieurs fois dans l’année. On ne gagne donc pas à attendre. Repérez une période sans œufs et fermez l’accès.' },
    { q: 'Des œufs ont été trouvés la veille de la pose groupée, tout est annulé ?', a: 'Non. Les autres balcons sont équipés comme prévu, celui-ci attend l’envol. Les règles sont rappelées dans [que faire quand un pigeon niche chez vous](/blog/nid-de-pigeon-balcon-enlever). Le second passage est prévu dès le départ.' },
    { q: 'Un filet peut-il être retiré plus tard, pour un ravalement ?', a: 'Oui. Prévenez-nous dès que la date du ravalement est connue : une protection fixée sur la façade gêne les travaux. Ce qu’il faut retirer puis reposer se chiffre sur devis.' },
    { q: 'Faut-il se protéger pour ramasser quelques fientes fraîches ?', a: 'Des gants, un chiffon mouillé, un lavage des mains : pour une trace isolée, cela reste un geste ménager. Pour une couche sèche, masque FFP2 et méthode humide sont nécessaires, comme l’explique [notre fiche sur les dangers des fientes](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Pourquoi ne pas placer des boîtes à piège ou des appâts ?', a: 'Parce que nous ne capturons ni n’empoisonnons d’animaux, et qu’une place libérée serait reprise par d’autres. Une barrière règle la cause : l’endroit n’est plus disponible. C’est aussi plus facile à défendre devant une assemblée.' },
    { q: 'Et si nous avons aussi des punaises de lit dans la résidence ?', a: 'Le sujet est différent, l’organisation se ressemble : signaler, relever, agir ensemble. Ne mélangez pas les deux dans une seule résolution. Notre page [punaises de lit à Paris 15e](/punaises-de-lit/paris-15) explique la marche à suivre.' },
    { q: 'Le filet gêne-t-il l’accès des pompiers ?', a: 'La question mérite d’être posée au syndic, surtout pour une cour ou une façade accessible aux échelles. Mieux vaut le savoir avant la pose. Nous respectons les prescriptions de sécurité propres à l’immeuble quand elles existent.' },
    { q: 'Allez-vous aussi dans les secteurs limitrophes ?', a: 'Oui : le [6e](/depigeonnage/paris-6), le [7e](/depigeonnage/paris-7), le [14e](/depigeonnage/paris-14) et le [16e](/depigeonnage/paris-16), ainsi qu’Issy-les-Moulineaux, Vanves, Malakoff et Boulogne-Billancourt. Toutes nos méthodes figurent sur la page [pigeons en Île-de-France](/services/pigeons).' },
    { q: 'Qui appeler en urgence quand le syndic est fermé ?', a: 'Nous répondons 7 jours sur 7 au **07 68 07 72 19**. Pour une partie commune, il nous faudra l’accord du syndic, mais nous pouvons déjà vous dire comment sécuriser le passage. Pour votre propre balcon, une photo suffit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('15e arrondissement de Paris', 'arrondissement le plus peuplé, Front de Seine, Petite Ceinture, ligne 6'),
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
      titre: 'Copropriété et pigeons à Paris 15e (75015) : la liste à garder avant l’assemblée',
      points: [
        '**Recenser** : un schéma de façade, un point par balcon touché.',
        '**Trier** : perchoir, nid vide, nid occupé.',
        '**Choisir** : un modèle, une teinte, un mode de fixation.',
        '**Séparer** : ce qui est privé, ce qui est commun.',
        '**Voter** : demander tôt l’inscription à l’ordre du jour.',
        '**Poser ensemble**, avec un second passage pour les nids occupés.',
        '**Repère de prix : dès 150 € TTC** pour un balcon ou un rebord, pose incluse, garantie un an ([consulter les tarifs](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Population, appartements et statut des occupants : Insee. Poids des fientes et amende : Ville de Paris. Vous trouverez les adresses de ces pages plus bas, utiles pour un dossier d’assemblée. Et pour montrer un résultat concret, imprimez [ce balcon avant et après filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Un relevé de façade révèle parfois des nids de martinets, d’hirondelles ou de moineaux. Ces espèces et leurs nids sont protégés : la zone est exclue du chantier, vote ou pas vote. L’outil [reconnaître un nuisible](/identifier-nuisible) aide les occupants à répondre au questionnaire.',
    methodes: {
      titre: 'Quelle protection anti-pigeons soumettre au vote dans le 15e ?',
      intro: 'Une assemblée choisit mieux entre quelques options bien décrites que dans un catalogue. Résumez chaque solution par ce qu’elle change pour l’occupant et pour la façade.',
      items: [
        { t: 'Le filet uniforme', x: 'Pour les balcons et les loggias d’une même colonne. Effet visuel régulier si la teinte est commune. L’occupant conserve tout l’espace du balcon, moins l’épaisseur d’un câble.' },
        { t: 'Le fil sur garde-corps', x: 'Pour des oiseaux qui se posent sans nicher. Presque rien à voir depuis la rue. À réserver aux balcons dégagés et occupés, car il n’empêche pas d’entrer par le côté.' },
        { t: 'Les pics sur éléments communs', x: 'Pour corniches, appuis de cage d’escalier, auvents et enseignes. L’entretien se limite à ôter ce qui s’y accroche. Aucun effet sur la vie des occupants.' },
        { t: 'Le grillage des vides techniques', x: 'Pour trappes, gaines ouvertes, combles et locaux de toiture. La pose est invisible d’en bas. Elle exige un contrôle préalable et le maintien de la ventilation.' },
        { t: 'Le grand nettoyage préalable', x: 'Il figure sur toute proposition sérieuse. Dépôts humidifiés, enlevés, surfaces désinfectées : sans ce traitement des salissures, comparez les devis avec prudence, il manque une moitié du travail.' },
      ],
    },
    pourquoi: {
      titre: 'Conseils syndicaux du 15e : ce que nous apportons au dossier pigeons',
      items: [
        { t: 'Un vocabulaire commun', x: 'Balcon type A, terrasse type B, corniche nord : nommer les choses évite les malentendus entre étages.' },
        { t: 'Un devis qui se lit en réunion', x: 'Peu de lignes, des mots simples, une photo par situation. Les questions portent alors sur le choix et non sur le jargon.' },
        { t: 'Une pose qui respecte le voisinage', x: 'Dates affichées, horaires annoncés, parties communes rendues propres. Un chantier discret prépare un bon vote pour le suivant.' },
        { t: 'La loi expliquée sans détour', x: 'Un nid occupé ne se négocie pas. Nous l’écrivons noir sur blanc, ce qui protège aussi le syndic.' },
        { t: 'Des soirs et des samedis possibles', x: 'Le repérage peut se faire quand les occupants sont chez eux. Notre tarif ne bouge pas en dehors des heures de bureau.' },
        { t: 'Un traitement respectueux des oiseaux', x: 'Ni poison, ni capture, ni stérilisation : l’argument rassure ceux qui aiment les animaux, et ils ont eux aussi une voix.' },
      ],
    },
    attente: {
      titre: 'En attendant l’assemblée : limiter les pigeons sans se fâcher avec l’immeuble',
      faire: [
        'Créer un **fil de messages** ou un cahier chez le gardien.',
        'Photographier la **façade entière** au zoom, depuis le trottoir.',
        'Désencombrer son balcon **avant** de parler de celui des autres.',
        'Lister les logements **vides ou en travaux**.',
        'Demander au syndic la **date limite** pour proposer une résolution.',
      ],
      eviter: [
        'Désigner un **coupable** sur une affiche.',
        'Fixer un **grillage de jardinerie** visible de la rue.',
        'Évacuer un nid dans le **vide-ordures** ou la cour.',
        'Laver à grande eau **au-dessus du voisin**.',
        'Décrocher le nid du voisin **depuis son propre balcon**.',
      ],
      note: 'Un bruit persiste au dernier étage alors que les balcons sont vides ? L’explication est peut-être sous le toit : consultez [les animaux qui font du bruit au plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Une résidence du 15e se chiffre par familles : balcons identiques, terrasses hautes, éléments communs. Ce découpage rend le devis de dépigeonnage comparable à un autre.',
    garantie: {
      titre: 'Dépigeonnage garanti un an pour toute la colonne : qui surveille quoi ?',
      paras: [
        'Dans un immeuble, la surveillance se dilue vite : chacun croit que l’autre a prévenu. Désignez une personne, membre du conseil ou gardien, qui rassemble les observations. Un filet décroché au quatrième, un visiteur insistant au septième ? Un seul message, et nous venons **régler les points signalés**, pendant l’année qui suit la pose.',
        'À la première date anniversaire, refaites le tour du bâtiment avec la photo d’origine. Les colonnes équipées sont-elles restées calmes ? Les oiseaux se sont-ils reportés sur le pignon ? Ces deux réponses suffisent pour décider d’une extension, ou pour classer le dossier avec satisfaction.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, commerces du 15e : organiser un dépigeonnage à plusieurs',
      intro: 'La technique est la même que pour un particulier. Ce qui change, c’est le nombre de portes à ouvrir et de personnes à prévenir.',
      items: [
        { t: 'Syndics', x: 'Relevé, proposition, réponses écrites avant la réunion, puis planning d’accès aux lots. Notre page [copropriétés](/professionnels/coproprietes) présente l’ensemble de nos services aux immeubles.' },
        { t: 'Bailleurs', x: 'Les logements vacants sont équipés entre deux occupants, et le modèle retenu est consigné pour les relocations suivantes.' },
        { t: 'Sièges et bureaux', x: 'Terrasses de réunion, brise-soleil et entrées vitrées : l’intervention se cale hors de vos réceptions, avec badge et consignes d’accès.' },
        { t: 'Commerces de rez-de-chaussée', x: 'Marquise, store, enseigne et bacs : un passage avant l’ouverture remet la vitrine au propre et coupe l’accès aux perchoirs.' },
      ],
    },
    prevention: {
      titre: 'Après le vote : les règles de vie qui tiennent les pigeons à distance',
      items: [
        { t: 'Une note dans le livret d’accueil', x: 'Tout nouvel arrivant reçoit la consigne : pas de graines, pas de stockage au sol, un numéro à prévenir.' },
        { t: 'Des poubelles qui ferment', x: 'Un couvercle cassé nourrit la cour entière. Signalez-le au gardien le jour où vous le voyez, et les [rats y perdront aussi](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Un œil sur les ravalements', x: 'Un échafaudage crée des perchoirs provisoires. Faites inspecter les balcons dès son démontage.' },
        { t: 'Une clé pour les absents', x: 'Un logement fermé longtemps mérite une visite de temps en temps, avec l’accord du propriétaire. Il suffit d’ouvrir et de regarder les angles.' },
        { t: 'Un modèle conservé', x: 'Devis, photos, teinte choisie : rangez-les avec les plans de l’immeuble, pour que la prochaine pose ressemble à la première.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Paris 15e (75015) : agir sans attendre le vote',
      paras: [
        'Il y a des cas où l’assemblée peut attendre, mais pas les habitants : un hall glissant, une évacuation de terrasse bouchée qui inonde un appartement, un filet décroché au-dessus d’une aire de jeux, un oiseau enfermé dans une gaine. Cette **urgence** se signale au syndic et au gardien, avec une photo, en même temps qu’à nous.',
        'Le **07 68 07 72 19** fonctionne soirs, week-ends et jours fériés, sans supplément. Nous aidons à délimiter la zone et indiquons ce qui peut être fait avec l’accord disponible. Un pigeon blessé doit rejoindre un centre spécialisé dans la faune sauvage ; ne tentez pas de le soigner sur le palier.',
      ],
    },
    mairieNote: 'La **mairie du 15e** ne peut ni voter ni payer pour votre immeuble. Elle reste utile pour un nourrissage sur la voie publique ou dans un parc. Pour la façade, tout passe par le **syndic** ou le **bailleur**.',
  },
}

export default fiche
