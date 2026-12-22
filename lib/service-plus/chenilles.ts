// Page service /services/chenilles-processionnaires (22/12/2026) : guide, tableau, chiffres clés, sources, questions.
// Faits repris uniquement de maquettes/outils/refonte-familles/faits-chenilles.md (lus le 18/12/2026 sur la page citée).
// Le Bacillus thuringiensis (Certiphyto) n'est pas proposé par l'entreprise : cité comme méthode existante seulement.
// À ne pas concurrencer : /tarifs/chenilles-processionnaires (prix) et les articles (cycle, prévention, nid du chêne).
// Seul chantier réel cité : Versailles. Aucune entreprise, aucun média, aucune personne.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'
import { WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES } from '@/lib/refonte-chenilles-commun'

export const TABLEAU_CHENILLES = {
  titre: 'Calendrier du traitement des chenilles processionnaires en Île-de-France',
  intro: 'La bonne méthode dépend de la saison et de l’arbre. Voici ce qui se passe mois par mois, et ce que nos techniciens peuvent faire.',
  head: ['Période', 'Processionnaire du pin', 'Processionnaire du chêne', 'Notre intervention'],
  rows: [
    ['Novembre à janvier', 'Nid d’hiver en soie blanche au bout des branches', 'Œufs sur les rameaux', 'Retrait des nids du pin, pose des écopièges'],
    ['Février à avril', 'Descente en procession, enfouissement dans le sol', 'Éclosion au printemps', 'Écopièges, retrait des derniers nids, zone balisée'],
    ['Mai à juillet', 'Chrysalides sous terre', 'Nids plaqués sur le tronc et les grosses branches', 'Retrait des nids du chêne en tenue complète'],
    ['Juillet à septembre', 'Vol des papillons, ponte, éclosion', 'Papillons et ponte', 'Pièges à phéromones, bilan de la saison'],
    ['Octobre', 'Jeunes colonies dans la cime', 'Œufs en attente', 'Repérage des arbres, devis pour l’hiver'],
  ],
}

export const GUIDE_PLUS_CHENILLES: SectionGuide[] = [
  {
    titre: 'Entreprise de traitement des chenilles processionnaires : comment nous intervenons en Île-de-France',
    texte: [
      'Le **traitement des chenilles processionnaires** commence par une photo : le nid, l’arbre entier et ce qui se trouve dessous. Elle nous dit s’il s’agit du pin ou du chêne, à quelle hauteur travailler et s’il faut une perche ou un autre accès. Le devis est gratuit.',
      'Sur place, le technicien balise le pied de l’arbre et demande que les enfants et les animaux restent à l’intérieur. En combinaison, gants, masque et lunettes, il coupe ou décroche le nid, le recueille sans l’ouvrir et l’évacue pour destruction. **Rien n’est laissé au sol**, car un nid vide reste urticant.',
      'La perche télescopique permet d’agir en hauteur depuis le sol. À **Versailles**, nous avons retiré ainsi des nids dans un pin, puis dans des cèdres, sans nacelle : la vidéo est en haut de cette page. Pour un très grand arbre, une résidence ou un parc, l’accès est étudié sur devis.',
    ],
    liste: [
      '**Nid accessible** : dès 89 € TTC, retrait et destruction compris.',
      '**Nid en hauteur** : 149 € TTC, à la perche télescopique.',
      '**Grand arbre, copropriété, espace vert** : devis gratuit selon la hauteur et le nombre de nids.',
    ],
  },
  {
    titre: 'Urgence chenilles processionnaires : que faire avant l’arrivée du technicien ?',
    texte: [
      'Une procession au sol ne se balaie pas, ne se tond pas et ne se déplace pas : l’ARS Auvergne-Rhône-Alpes le rappelle, chaque geste brusque libère des poils. **Fermez l’accès** à la zone, rentrez les animaux et laissez les fenêtres proches fermées.',
      'En cas de détresse respiratoire ou de réaction allergique grave, appelez le **15 ou le 112**. Pour les autres réactions, contactez votre médecin ou le centre antipoison de Paris au **01 40 05 48 48**. Si un chien a touché une chenille avec la gueule, manipulez-le avec des gants et partez aussitôt chez le vétérinaire, sans frotter sa langue.',
      'Notre équipe intervient ensuite rapidement, 7 jours sur 7. Dites-nous s’il y a une école, une crèche ou un passage public sous l’arbre : cela change le balisage et l’ordre des interventions.',
    ],
  },
  {
    titre: 'Pin ou chêne : deux chenilles, deux façons de travailler',
    texte: [
      'La **processionnaire du pin** vit sur les pins noirs, sylvestres et maritimes, parfois sur les cèdres. Son nid est une boule de soie blanche, placée **au bout d’une branche ensoleillée**. On le voit de loin en hiver, quand le reste du jardin est nu : c’est le meilleur moment pour l’enlever.',
      'La **processionnaire du chêne** ne vit que sur les chênes. Son nid est une plaque collée contre le **tronc ou les grosses branches**, de la couleur de l’écorce. Il abrite des centaines de chenilles. Comme elles ne descendent pas s’enterrer, un collier posé au pied ne sert à rien : il faut retirer le nid lui-même ([notre article sur le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel)).',
      'Une chenille velue isolée sur un rosier ou un nid de toile dans une haie ne sont pas forcément des processionnaires. Envoyez une photo avant de traiter ou de couper quoi que ce soit.',
    ],
  },
  {
    titre: 'Pourquoi ces chenilles sont dangereuses, même quand elles sont parties',
    texte: [
      'Le danger vient de **poils microscopiques** que la chenille porte du troisième au cinquième stade. Selon l’ARS Île-de-France, on les retrouve aussi dans les cocons, les nids et les endroits où les chenilles s’enterrent, et ils restent irritants **plusieurs années**, y compris dans un nid vide.',
      'Le vent suffit à les déplacer. On peut donc réagir **sans avoir touché la moindre chenille**, en tondant la pelouse, en étendant du linge ou en ramassant des aiguilles de pin. Santé.fr décrit une réaction de la peau dans les 8 heures et une atteinte des yeux entre 1 et 4 heures après l’exposition.',
      'Chez le chien, le chat et le cheval, la langue et les muqueuses sont les plus exposées, avec un risque de nécrose. C’est la raison pour laquelle nous conseillons de tenir le chien en laisse sous les pins de janvier à mai et sous les chênes d’avril à juillet.',
    ],
    liste: [
      '**Après une exposition** : douche, cheveux compris, et vêtements lavés à plus de 60 °C.',
      '**Sur la peau** : un ruban adhésif aide à décoller les poils, sans frotter.',
      '**Au jardin** : fruits et légumes rincés, linge séché à l’intérieur près d’un arbre infesté.',
    ],
  },
  {
    titre: 'Retrait du nid, écopiège, phéromones : ce que chaque méthode apporte',
    texte: [
      'Le **retrait du nid** supprime la colonie avant sa descente. C’est la solution la plus directe lorsque l’arbre est accessible, et la seule que nous retenons contre un nid de chêne déjà formé.',
      'L’**écopiège** est un collier fixé autour du tronc du pin. Les chenilles qui descendent y sont guidées vers un sac rempli de terre, où elles s’enfouissent. Il doit être en place **avant la première procession** et faire le tour complet du tronc, sans jour.',
      'Le **piège à phéromones** attire les papillons mâles en été. Il réduit les accouplements, donc le nombre de nids de l’hiver suivant, mais il ne remplace pas le retrait quand un nid est déjà là. Enfin, des **nichoirs à mésanges** aident sur la durée : la Ville de Paris indique qu’une mésange peut manger jusqu’à 500 chenilles par jour.',
      'Il existe aussi un traitement par pulvérisation à base de Bacillus thuringiensis, dirigé contre les jeunes chenilles. **Nous ne le proposons pas** : notre travail repose sur le retrait mécanique et le piégeage.',
    ],
  },
  {
    titre: 'Propriétaire, syndic, mairie : qui doit agir ?',
    texte: [
      'Depuis le **décret du 25 avril 2022**, les processionnaires du pin et du chêne figurent parmi les espèces dont la prolifération est nuisible à la santé humaine. Le préfet peut fixer par arrêté des mesures de prévention ou de lutte, et le maire les fait appliquer sur sa commune.',
      'Pour un **arbre privé**, l’ARS Île-de-France oriente vers une entreprise spécialisée ou un professionnel qualifié. Dans une copropriété, l’arbre de la résidence relève du syndic : signalez le nid par écrit, avec une photo et l’emplacement. Pour un **arbre de la rue, d’un parc ou d’une école**, prévenez la mairie.',
      'Certaines communes ont pris leur propre arrêté. À **Fresnes**, par exemple, un texte du 30 juin 2026 demande aux propriétaires, syndics et bailleurs une surveillance régulière et, en cas d’infestation à risque, un traitement par une entreprise spécialisée. Votre mairie vous dira si une règle semblable existe chez vous.',
    ],
  },
  {
    titre: 'Écoles, résidences, campings, parcs : protéger un lieu qui reçoit du public',
    texte: [
      'Dans un lieu ouvert au public, le premier travail est un **relevé des arbres** : essence, nombre de nids, hauteur, distance des bancs, des jeux et des entrées. Nous classons ensuite les interventions par risque : au-dessus d’une cour d’abord, en fond de parcelle ensuite.',
      'Le retrait est planifié à une heure sans passage, avec balisage et compte rendu d’intervention. Le gestionnaire reçoit aussi un **calendrier pour l’année suivante** : date de pose des colliers, période de surveillance des chênes, contrôle des pièges d’été.',
    ],
  },
  {
    titre: 'Les chenilles reviennent-elles chaque année ?',
    texte: [
      'Elles peuvent revenir, car les papillons viennent des arbres voisins. Une femelle peut parcourir **quelques kilomètres** pour pondre, et une chrysalide reste parfois un an de plus dans le sol. Aucune méthode sérieuse ne promet donc une disparition pour toujours.',
      'Les populations évoluent par vagues : le Département de la santé des forêts décrit des pics de **un à trois ans**, séparés par des périodes calmes de **cinq à huit ans**. Un jardin épargné depuis longtemps peut donc voir réapparaître un nid, et un hiver chargé ne signifie pas que tous les suivants le seront.',
      'Le plus efficace est de **regarder la cime des pins dès novembre**, quand la soie blanche devient visible, et de faire retirer le nid avant janvier. Notre article [traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention) détaille ce suivi.',
    ],
    encadre: {
      titre: 'Un nid dans votre arbre ? Envoyez une photo',
      texte: 'Au **07 68 07 72 19**, par téléphone ou sur WhatsApp. Prix annoncé avant le déplacement : **dès 89 € TTC** pour un nid accessible.',
    },
  },
]

const src = (s: { label: string; url: string }, org: string, titre: string) => ({ org, titre, href: s.url, date: 'consulté le 18/12/2026' })

export const CHIFFRES_CHENILLES: BlocChiffres = {
  titre: 'Chenilles processionnaires : 8 chiffres vérifiés',
  intro: 'Tailles, dates et délais utiles pour reconnaître la chenille, choisir le moment du traitement et réagir après un contact.',
  items: [
    { valeur: 'Janvier à mai', texte: 'la période à risque sous les pins en Île-de-France ; d’avril à juillet sous les chênes.', source: 'ARS Île-de-France', href: ARS_IDF_DEPLIANT.url },
    { valeur: '150 à 220', texte: 'œufs par ponte pour la processionnaire du pin, éclos 30 à 45 jours plus tard.', source: 'Wikipédia, Processionnaire du pin', href: WIKI_PIN.url },
    { valeur: '5 stades', texte: 'de développement ; les poils urticants apparaissent au troisième.', source: 'Santé.fr', href: SANTE_FR.url },
    { valeur: '40 mm', texte: 'au maximum pour la chenille du pin, 50 mm pour celle du chêne.', source: 'ARS Île-de-France', href: ARS_IDF_DEPLIANT.url },
    { valeur: '1 à 4 heures', texte: 'entre l’exposition et une conjonctivite ; jusqu’à 8 heures pour la peau.', source: 'Santé.fr', href: SANTE_FR.url },
    { valeur: '10 à 18 jours', texte: 'de symptômes possibles sur la peau après un contact.', source: 'ARS Auvergne-Rhône-Alpes', href: ARS_ARA.url },
    { valeur: '5 à 8 ans', texte: 'de calme entre deux pics de population, qui durent un à trois ans.', source: 'Département de la santé des forêts', href: DSF_PIN.url },
    { valeur: '500', texte: 'chenilles par jour : ce que peut manger une mésange, d’où l’intérêt des nichoirs.', source: 'Ville de Paris', href: PARIS_CHENILLES.url },
  ],
}

export const SOURCES_CHENILLES: BlocSources = {
  items: [
    src(ARS_IDF, 'Agence régionale de santé Île-de-France', 'Processionnaires du pin et du chêne : pourquoi ces chenilles sont dangereuses'),
    src(ARS_IDF_DEPLIANT, 'Agence régionale de santé Île-de-France', 'Dépliant « Chenilles processionnaires du chêne et du pin » (2025)'),
    src(SANTE_FR, 'Santé.fr', 'Chenilles processionnaires : gare aux poils urticants'),
    src(ARS_ARA, 'Agence régionale de santé Auvergne-Rhône-Alpes', 'Chenilles processionnaires : conduite à tenir'),
    src(DSF_PIN, 'Département de la santé des forêts', 'La processionnaire du pin'),
    src(PARIS_CHENILLES, 'Ville de Paris', 'Les chenilles processionnaires à Paris'),
    src(WIKI_PIN, 'Wikipédia', 'Processionnaire du pin'),
    src(WIKI_CHENE, 'Wikipédia', 'Processionnaire du chêne'),
  ],
}

export const FAQ_PLUS_CHENILLES: { q: string; a: string }[] = [
  { q: 'Combien coûte le retrait d’un nid de chenilles processionnaires ?', a: 'Dès 89 € TTC pour un nid accessible et 149 € TTC pour un nid en hauteur retiré à la perche télescopique. Un grand arbre, une copropriété ou un espace vert fait l’objet d’un devis gratuit.' },
  { q: 'Qui appeler pour enlever un nid de chenilles dans un pin ?', a: 'Une entreprise équipée contre les poils urticants. Allo Nuisible IDF, basée à Saint-Maurice (94), intervient dans toute l’Île-de-France, 7j/7, sur photo ou après visite.' },
  { q: 'Peut-on couper la branche soi-même et brûler le nid ?', a: 'Non. La branche tombe, le nid s’ouvre et les poils se dispersent ; la fumée peut aussi les emporter. Sans tenue complète, vous vous exposez, ainsi que vos voisins.' },
  { q: 'Le nid semble vide : faut-il quand même le retirer ?', a: 'Oui, s’il se trouve près d’un passage, d’une terrasse ou d’un jardin. L’ARS Île-de-France indique que les poils restent irritants plusieurs années, y compris dans les nids vides.' },
  { q: 'Mon chien a léché une chenille : quels sont les signes ?', a: 'Salivation abondante, langue gonflée, difficulté à respirer. Partez tout de suite chez le vétérinaire, sans frotter la gueule. Centres antipoison vétérinaires : 04 78 87 10 40 et 02 40 68 77 40.' },
  { q: 'Faut-il abattre un arbre infesté ?', a: 'Non, dans le cas courant. Une défoliation, même totale, ne tue pas un pin selon le Département de la santé des forêts. Le retrait des nids et les colliers suffisent à protéger les personnes.' },
  { q: 'Un écopiège est-il utile sur un chêne ?', a: 'Non : la processionnaire du chêne ne descend pas s’enterrer. Le collier est réservé aux pins et aux cèdres ; sur un chêne, on retire le nid.' },
  { q: 'Le nid est chez mon voisin : que puis-je faire ?', a: 'Parlez-lui d’abord, photo à l’appui, puis écrivez-lui. Si rien ne bouge et que la zone est à risque, signalez-le à la mairie, qui applique la réglementation sur la commune.' },
  { q: 'Intervenez-vous dans une école ou une résidence ?', a: 'Oui, avec un repérage des arbres, un balisage, un horaire sans passage et un compte rendu pour le gestionnaire ou le syndic.' },
  { q: 'Le retrait est-il garanti ?', a: 'Oui, notre intervention est garantie un an. De nouveaux papillons peuvent toutefois venir des arbres voisins : c’est pourquoi nous remettons un calendrier de surveillance.' },
  { q: 'Trouve-t-on des processionnaires à Paris ?', a: 'Oui. La Ville signale celle du pin dans tous les arrondissements, à des degrés variables, et celle du chêne dans les bois de Boulogne et de Vincennes.' },
  { q: 'Utilisez-vous un insecticide contre les chenilles ?', a: 'Non : nous retirons les nids à la main ou à la perche, puis nous posons des écopièges et des pièges à phéromones selon la saison.' },
]
