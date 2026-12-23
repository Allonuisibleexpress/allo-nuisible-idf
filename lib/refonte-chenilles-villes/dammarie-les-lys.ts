// Chenilles processionnaires à Dammarie-les-Lys : refonte des pages chenilles par ville (23/12/2026).
// Angle de la page : la ville adossée au massif de Fontainebleau ; le cèdre (hôte oublié), les parcs de châteaux, la promenade en lisière et le
// long de la Seine, les propriétaires installés de longue date.
// Faits sur la ville : geo.api.gouv.fr (77152, 23 559 habitants, 10,25 km²), dossier maquettes/outils/derat-blocs/dossiers/dammarie-les-lys.txt
// (extrait Wikipédia : communes proches, Seine au nord-ouest, massif de Fontainebleau, occupation des sols 2018, quartiers, hameaux, abbaye,
// gare de Vosves), Insee RP 2023, OpenStreetMap (parcs), IGN BD Forêt V2 (0 ha à Dammarie, 4 461 ha à Fontainebleau), photos Commons
// (deux grands cèdres visibles derrière la fontaine).
// Écartés : forêt « à l’ouest » et Seine « à l’est » (texte de l’ancienne page, contredit par Wikipédia), usines et entreprises nommées,
// emplacement de la fontaine aux cèdres et des parcs, essences de la partie dammarienne du massif (inconnues), distances absentes.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77152', 'Dammarie-les-Lys')
const WIKI_DLL = wiki('Dammarie-les-Lys', 'communes proches, Seine, massif de Fontainebleau, occupation des sols, quartiers, abbaye du Lys')
const INSEE_DLL: Source = { label: 'Insee, dossier complet, Dammarie-les-Lys (77152) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77152' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Près d’un tiers de la commune est boisé, et le massif de Fontainebleau commence ici. Pourtant, à Dammarie-les-Lys, le premier arbre à regarder se trouve peut-être devant votre fenêtre : un vieux cèdre de parc, un pin de jardin, un chêne de lisière. Allo Nuisible IDF identifie les chenilles processionnaires, retire leurs nids à la perche et vous dit comment aborder la saison suivante.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Dammarie-les-Lys (77190) : aux portes du massif de Fontainebleau',
    paras: [
      'La forêt fait partie de la ville, au sens propre. En 2018, les bois couvraient **31,16 %** du territoire de Dammarie-les-Lys, d’après Wikipédia, contre 43,31 % pour les zones urbanisées. Le reste se partage entre activités, voies, eau de Seine, parcs et quelques champs. Sur **10,25 km²** vivent **23 559 habitants** (Insee). La lisière, ce lieu que recherche la processionnaire du pin, n’est donc pas un décor lointain.',
      'Une nuance s’impose. La BD Forêt de l’IGN **ne recense pas de forêt de pins à Dammarie-les-Lys** même. En revanche, la commune de Fontainebleau arrive en tête de notre relevé francilien fait sur cette base, avec **4 461 hectares** de pins. Un papillon femelle franchit quelques kilomètres si nécessaire (ministère de l’Agriculture). Cela n’annonce pas une invasion ; cela justifie un contrôle régulier des pins et des cèdres isolés de la ville.',
      'Installée à Saint-Maurice (94), notre **société de lutte contre les chenilles processionnaires** intervient à Dammarie tous les jours. Un **traitement** commence à **89 € TTC** pour un nid accessible. Particulier ou gestionnaire, vous obtenez un prix sur photo avant le rendez-vous ; les techniques sont décrites sur la page [service chenilles](/services/chenilles-processionnaires). En lisière, un autre insecte vit dans les arbres creux et les cimes : voyez notre page [frelons à Dammarie-les-Lys](/destruction-nid-frelon/dammarie-les-lys).',
    ],
  },
  chiffres: [
    { valeur: '31,16 %', texte: 'de forêts dans l’occupation des sols de 2018. Ces essences ne nourrissent pas toutes des processionnaires, mais les bords de bois et les arbres détachés du massif méritent un regard.', source: WIKI_DLL },
    { valeur: '19,2 ans', texte: 'c’est l’ancienneté moyenne des propriétaires dammariens dans leur logement. Après deux décennies, on connaît ses arbres par cœur : assez pour remarquer une boule de soie inhabituelle, à condition de lever la tête.', source: INSEE_DLL },
    { valeur: '3 582', texte: 'maisons, 34,7 % des logements en 2023. L’Insee ne compte ni leurs jardins ni leurs cèdres ; il indique seulement combien de foyers peuvent avoir à décider sans syndic.', source: INSEE_DLL },
    { valeur: '40 mm', texte: 'au plus pour la chenille du pin, 50 mm pour celle du chêne. Si petite soit-elle, une chenille très velue en file ne se ramasse pas.', source: ARS_IDF_DEPLIANT },
  ],
  quartiers: {
    titre: 'Cèdres, parcs et lisières : cinq lieux pour comprendre les chenilles processionnaires à Dammarie-les-Lys',
    intro: 'La Justice, Farcy, la Plaine-du-Lys, la Croix-Saint-Jacques, Vosves : la ville s’est formée à partir de plusieurs hameaux. Plutôt que de les énumérer, suivons les arbres, du plus urbain au plus forestier.',
    zones: [
      {
        nom: 'La fontaine aux deux cèdres, l’hôte que l’on oublie',
        texte: 'Une photographie prise à Dammarie montre une fontaine contemporaine devant **deux grands cèdres**. L’image est utile, car le cèdre passe pour étranger aux processionnaires. L’ARS Île-de-France précise pourtant qu’il porte parfois des nids. Ses étages de branches peuvent les dissimuler. Faites le tour complet de l’arbre, en reculant, un matin d’hiver clair : la soie brille, le givre fond.',
        photo: photoVille('dammarie-les-lys', 'fontaine-cedres.jpg', 'Fontaine contemporaine à mur d’inox et motifs bleus, devant deux grands cèdres, à Dammarie-les-Lys', 'Deux **grands cèdres** derrière une fontaine dammarienne : cette essence figure parmi les hôtes occasionnels de la processionnaire du pin.', 'Acquamarina', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mon_113630s.jpg'),
      },
      {
        nom: 'Le parc Soubiran, son étang et ses hauts houppiers',
        texte: 'Château de pierre et de brique, étang, grands arbres : le parc du **château Soubiran** est l’un des cinq parcs dammariens nommés par OpenStreetMap, avec ceux de Farcy, de Bel Ombre, du Château Gaillard et de l’abbaye. Un parc ancien se lit à deux hauteurs. En bas, l’écorce des chênes au printemps ; en haut, les extrémités des conifères l’hiver. Un détail suspect se signale à la commune, sans quitter l’allée ni nourrir la curiosité des enfants.',
        photo: photoVille('dammarie-les-lys', 'parc-etang.jpg', 'L’étang du parc Soubiran et le château entre les arbres', 'L’**étang du parc Soubiran** sous ses grands arbres : on observe depuis la berge, puis on signale au besoin à la mairie.', 'Mairie de Dammarie-lès-Lys', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Ch%C3%A2teau_Soubiran.jpg'),
      },
      {
        nom: 'L’abbaye du Lys et la Plaine-du-Lys',
        texte: 'Fondée au milieu du XIIIe siècle, l’**abbaye du Lys** n’a gardé que des murs, des baies et un jardin. De son côté, la **Plaine-du-Lys** a poussé entre 1965 et 1973, avec 2 359 logements d’après Wikipédia. D’un côté des ruines que l’on visite, de l’autre des immeubles où l’on vit : dans les deux cas, l’arbre se trouve au-dessus d’un lieu de passage. Au pied d’un chêne, évitez de poser un sac ou un manteau entre avril et juillet.',
        photo: photoVille('dammarie-les-lys', 'abbaye-fenetre-gothique.jpg', 'Le chevet de l’abbatiale du Lys avec sa grande fenêtre gothique, entre des arbres sans feuilles', 'Le chevet de l’**abbaye du Lys** entre des arbres nus : hors feuillage, une plaque de soie sur un tronc se distingue bien mieux.', 'GO69', 'CC0', 'https://commons.wikimedia.org/wiki/File:Dammarie-l%C3%A8s-Lys_(77)_Abbaye_du_Lys_1_b.jpg'),
      },
      {
        nom: 'Vosves et la route du bord de Seine',
        texte: 'La Seine borde la commune au nord-ouest, la voie ferrée la longe et la gare de **Vosves** dessert l’ancien hameau. Entre l’eau et les clôtures, une piste cyclable passe sous une voûte d’arbres. Le cycliste a un avantage : il file. Le risque naît surtout à l’arrêt, quand on appuie le vélo contre un tronc. Choisissez un poteau ou un banc isolé, et contournez largement toute file de chenilles : une roue suffit à disperser des poils.',
        photo: photoVille('dammarie-les-lys', 'halage-sous-bois.jpg', 'Une piste cyclable sous une voûte d’arbres le long de la Seine à Dammarie-lès-Lys', 'La **piste du bord de Seine** sous les arbres : au printemps, on ne s’adosse pas aux troncs et l’on descend de vélo avant une procession.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Route_du_bord_de_Seine_%C3%A0_Dammarie-les-Lys_avec_piste_cyclable.jpg'),
      },
      {
        nom: 'La lisière du massif de Fontainebleau',
        texte: 'La commune porte une part du site Natura 2000 du **massif de Fontainebleau** et appartient à la réserve de biosphère « Fontainebleau et Gâtinais ». Buttes de grès, vallées sèches, sols variés : la forêt a ses propres équilibres et son gestionnaire. Nous n’y intervenons pas à la demande d’un promeneur. Notre place commence à la clôture : le jardin adossé au bois, la résidence de lisière, le chêne qui déborde au-dessus d’une terrasse.',
        photo: photoVille('dammarie-les-lys', 'massif-vieux-arbres.jpg', 'Vieux arbres aux troncs énormes dans le massif de Fontainebleau, au sud de Dammarie-les-Lys', 'De **vieux arbres du massif de Fontainebleau** : en forêt, on admire de loin et l’on reste sur les sentiers balisés.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bouquet_des_Longues_Vall%C3%A9es_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les chenilles processionnaires de Dammarie-les-Lys : deux insectes, trois arbres possibles',
    intro: 'Pin, cèdre, chêne : si votre arbre n’est aucun des trois, l’hypothèse s’éloigne. S’il en fait partie, comparez avec les images ci-dessous. Une forêt abrite bien d’autres chenilles, qui ne marchent pas toutes en convoi ; vérifiez avec [l’outil d’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Le cortège du pin, de l’arbre vers la terre',
        texte: 'C’est l’image la plus connue : un ruban brun qui traverse une allée. Le ministère de l’Agriculture explique qu’à la fin du cinquième stade, la colonie cherche un sol chaud et meuble, puis s’y enfouit. Certaines chrysalides y restent un an de plus. L’ARS Île-de-France rappelle que les lieux d’enfouissement contiennent eux aussi des poils. Marquez donc l’endroit et ne le bêchez pas.',
        photo: { ...PH_PROCESSION, legende: 'Un **cortège de chenilles du pin** : sur une allée de Dammarie-les-Lys, repérez son point de départ, c’est l’arbre à traiter.' },
      },
      {
        nom: 'Le nid d’hiver, sur le pin et parfois sur le cèdre',
        texte: 'La colonie bâtit son abri définitif aux premiers froids, sur une branche bien exposée. Le ministère de l’Agriculture le compare à un radiateur solaire. Sur un pin, il coiffe l’extrémité d’un rameau ; dans un cèdre, il peut se cacher entre deux plateaux de branches. Notre article sur [la processionnaire du pin](/blog/chenille-processionnaire-du-pin) suit sa construction, de l’été à la descente.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver de processionnaires** : à Dammarie, inspectez les cèdres aussi soigneusement que les pins.' },
      },
      {
        nom: 'La plaque de soie du chêne',
        texte: 'Jamais sur un résineux, toujours sur un chêne. Les chenilles, gris argenté à la fin de leur croissance selon Wikipédia, y vivent en groupe dans un nid de soie plaqué au bois. La toile peut se trouver en hauteur ou, plus gênant dans un jardin de lisière, à portée de main. C’est cette proximité qui rend l’intervention pressante.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur toile** : si l’arbre domine une terrasse dammarienne, on déplace la table avant de téléphoner.' },
      },
      {
        nom: 'Les rangs du chêne, en route sur l’écorce',
        texte: 'Le même tronc sert de route et de maison. Les chenilles y circulent sans descendre s’enterrer, puis se transforment dans leur nid, en juin. D’après Wikipédia, une pullulation peut durer quatre ou cinq années de suite. Un chêne touché ce printemps doit donc être revu au suivant, même s’il a retrouvé toutes ses feuilles.',
        photo: { ...PH_CHENE_TRONC, legende: 'Une **file sur un tronc de chêne** : en promenade près du massif, passez votre chemin et tenez le chien de l’autre côté.' },
      },
    ],
  },
  local: {
    titre: 'Vivre à la lisière : promenade, chien, jardin et chenilles processionnaires à Dammarie-les-Lys',
    paras: [
      'Une sortie en forêt se prépare selon la saison. De janvier à mai, l’ARS Île-de-France appelle à la prudence sous les pins ; d’avril à juillet, sous les chênes. En avril et en mai, les deux périodes se chevauchent. Manches longues, pantalon, halte dans une clairière, mains lavées au retour : ces gestes suffisent à réduire l’exposition. Les consignes préfectorales prises dans les Yvelines ajoutent de ne toucher ni chenilles, ni nids, ni cocons, même morts.',
      'Cette préfecture a donné un exemple marquant. Le **29 mai 2026**, elle a fermé au public une partie de la **forêt de Rambouillet**, jusqu’au 1er juin inclus, à cause d’une prolifération exceptionnelle de processionnaires du chêne. Le massif de Fontainebleau n’était pas concerné par ce texte. Il montre seulement qu’un accès peut être suspendu : avant une randonnée au printemps, consultez les avis de la préfecture et les panneaux.',
      'Le chien découvre la forêt par la truffe. Près d’arbres touchés, la laisse n’est pas une contrainte mais une protection. De retour à la voiture, regardez la gueule et les pattes. Salivation, langue gonflée, souffle court : manipulez-le avec des gants, sans frotter sa langue, et partez en consultation. Les chevaux et les chats sont également exposés, rappelle l’ARS Île-de-France. Les centres antipoison vétérinaires prennent les appels au 04 78 87 10 40 et au 02 40 68 77 40, tous les jours, de 8 h 30 à minuit.',
      'Au jardin, la lisière impose une hygiène simple. Laissez une bande dégagée entre le bois et la terrasse, rangez le salon d’été loin des chênes et des résineux, rincez les salades. Si une clôture sépare votre terrain d’une parcelle boisée, cherchez à qui appartient l’arbre avant d’imaginer un traitement. Le plan cadastral donne la limite ; la mairie peut vous aider à trouver le propriétaire.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Dammarie-les-Lys (77190) : pin, cèdre ou chêne, notre façon de faire',
    etapes: [
      { t: 'Reconnaître l’arbre et la hauteur', x: 'Photographiez l’écorce, une branche et le nid. Pour un cèdre, ajoutez deux vues prises de côtés opposés. À partir de là, nous situons votre cas : **89 € TTC** si le nid est accessible, **149 € TTC** à la perche en hauteur, devis gratuit pour un grand sujet qui demande une nacelle ou pour un ensemble d’arbres.' },
      { t: 'Choisir la bonne fenêtre', x: 'En hiver pour les pins et les cèdres, tant que la colonie reste au nid. Au printemps et en été pour les chênes. Une file déjà au sol change le programme : on protège d’abord le passage, puis on revient à l’arbre.' },
      { t: 'Atteindre le nid sans l’éventrer', x: 'Équipé d’une combinaison, de gants, d’un masque et de lunettes, le technicien engage la perche entre les branches. Il détache la soie, puis assure sa destruction sécurisée. Dans un cèdre, il change de place autour du tronc pour vérifier chaque étage.' },
      { t: 'Préparer l’hiver suivant', x: 'Écopiège pour les résineux, piège à phéromones l’été, nichoirs à mésanges : nous conseillons ce qui convient au terrain. Le **traitement** est garanti **un an**, avec attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Dammarie-les-Lys (77190) : cinq situations types entre ville et forêt',
    cas: [
      { t: 'Un vieux cèdre et trois nids discrets', x: 'Situation type : on appelait cela « de la mousse » depuis Noël. Le zoom montre des poches de soie à trois niveaux. La perche atteint les deux premières ; la dernière demande une nacelle ou un collier au printemps. Le devis présente les deux voies, avec leurs limites.' },
      { t: 'Une terrasse au bord du bois', x: 'Une toile apparaît en mai sur un chêne à l’intérieur de la clôture. La famille condamne la terrasse. Pendant le traitement, le nid est retiré du tronc puis détruit ; coussins et vêtements exposés passent en machine au-dessus de 60 °C.' },
      { t: 'Un chêne de l’autre côté de la clôture', x: 'Ici, nous ne coupons rien et n’entrons pas. Le propriétaire de la parcelle doit être identifié et d’accord. En attendant, l’habitant recule ses meubles, garde les fenêtres closes par vent portant et prévient la mairie si un lieu public se trouve à côté.' },
      { t: 'Une pelouse de résidence à la Plaine-du-Lys', x: 'Un habitant photographie une file près de l’entrée. Le gestionnaire interdit le passage et cherche le résineux d’origine. Il reçoit un devis de traitement pour le retrait des nids restants et la pose d’écopièges avant l’hiver suivant.' },
      { t: 'Un retour de promenade qui démange', x: 'Rougeurs aux poignets après une pause contre un tronc : c’est l’avis d’un médecin qu’il faut, pas celui d’un exterminateur. Nous prenons le relais si un arbre du jardin est en cause. Sinon, l’emplacement se signale au gestionnaire de la forêt ou à la commune.' },
    ],
  },
  quiPaie: {
    titre: 'Jardin, résidence ou forêt : qui doit traiter les chenilles processionnaires à Dammarie-les-Lys ?',
    paras: [
      'Pour un jardin, la réponse tient en un mot : son propriétaire. L’Insee en recense **4 232** qui occupent leur logement à Dammarie, soit 43,3 % des ménages. Ils choisissent l’entreprise, reçoivent un devis et règlent les arbres de leur parcelle. L’ARS Île-de-France recommande une entreprise spécialisée sur les terrains privés. Le propriétaire d’une maison louée doit être prévenu par écrit avant toute commande passée par l’occupant.',
      'Les locataires représentent **5 393 ménages**, 55,2 % du total, dont 3 183 dans le parc HLM. Sur les espaces verts d’une résidence, le bailleur ou le syndic fait intervenir. Un courrier daté avec photos ouvre le dossier. Si l’échange se bloque, l’ADIL informe sur vos droits et le conciliateur de justice tente de rapprocher les points de vue. Aucune de ces démarches ne vous oblige à vous approcher du nid.',
      'Une forêt, un parc municipal et un bord de fleuve ont chacun leur gestionnaire. Le maire fait appliquer les règles sanitaires sur la commune ; le préfet peut prendre un arrêté depuis que le **décret n° 2022-686** a classé les deux espèces parmi celles qui nuisent à la santé humaine. Le ministère de la Santé évoque même la fermeture temporaire de lieux fortement infestés. En mairie, demandez simplement quel service suit l’arbre que vous avez vu.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un nid dans un cèdre à Dammarie-les-Lys ?', a: 'Si le nid est accessible, le prix commence à **89 € TTC**. À la perche, en hauteur, il est de **149 € TTC**. Un très grand cèdre peut nécessiter une nacelle : le devis de traitement est alors gratuit. Les critères sont expliqués sur la page [tarifs des chenilles processionnaires](/tarifs/chenilles-processionnaires).' },
    { q: 'Les cèdres attirent-ils vraiment les processionnaires du pin ?', a: 'Oui, parfois. Ils arrivent après les pins noirs, maritimes et sylvestres dans les préférences décrites par le ministère de l’Agriculture. Un cèdre isolé n’est donc pas à écarter du contrôle d’hiver. Regardez entre les étages de branches, là où la soie se voit mal.' },
    { q: 'Le massif de Fontainebleau est-il rempli de pins ?', a: 'Il en compte de grandes surfaces : **4 461 hectares** de forêts de pins sur la seule commune de Fontainebleau, selon notre relevé de la BD Forêt de l’IGN. À Dammarie-les-Lys, cette base n’en recense pas. Les deux informations sont compatibles, car le massif couvre plusieurs communes.' },
    { q: 'Habiter près de la forêt augmente-t-il le risque dans mon jardin ?', a: 'La proximité peut faciliter l’arrivée d’un papillon, mais elle ne suffit pas. Sans pin, cèdre ni chêne, les chenilles n’ont rien à manger chez vous. Avec l’un de ces arbres, prévoyez deux contrôles par an : en décembre pour les résineux, au printemps pour les chênes.' },
    { q: 'Peut-on se promener à Dammarie en mai avec un chien ?', a: 'Oui, en laisse près des arbres sensibles et sur les sentiers. Évitez les pauses au pied des chênes et des pins. Emportez de l’eau pour vous, un numéro de vétérinaire et des gants : ils servent à tenir l’animal si vous soupçonnez un contact.' },
    { q: 'Une procession coupe la piste du bord de Seine : comment passer ?', a: 'Descendez de vélo et contournez-la à bonne distance, ou faites demi-tour si le chemin est étroit. Ne roulez pas dessus et ne la repoussez pas du pied. Prenez un repère, un pont ou un panneau, et transmettez-le à la mairie.' },
    { q: 'Le parc Soubiran est-il surveillé contre les chenilles ?', a: 'Nous ne connaissons pas le programme de la commune et ne pouvons pas l’affirmer. La mairie vous répondra. Si vous y voyez une soie suspecte, transmettez une photo et l’endroit précis : près de l’étang, du château ou d’une entrée.' },
    { q: 'Mon chêne a perdu ses feuilles au printemps : sont-ce des processionnaires ?', a: 'Pas forcément : d’autres chenilles mangent aussi le feuillage du chêne. Cherchez l’indice décisif, une plaque de soie sur le tronc ou les grosses branches avec des chenilles en groupe. Sans elle, envoyez-nous une photo avant d’envisager un traitement.' },
    { q: 'L’abbaye du Lys se visite-t-elle au printemps malgré les chenilles ?', a: 'Nous n’avons connaissance d’aucune restriction liée aux processionnaires sur ce site. Les conseils habituels suffisent : lever les yeux avant de s’asseoir sous un arbre, ne pas toucher une chenille velue et signaler un nid au gestionnaire du lieu.' },
    { q: 'Je loue une maison à Farcy : puis-je appeler directement ?', a: 'Vous pouvez nous envoyer des photos pour savoir de quoi il s’agit. Pour l’intervention, demandez l’accord écrit du propriétaire, car l’arbre lui appartient. Le devis peut être établi à son nom. En cas de danger pour un enfant, isolez l’arbre sans attendre sa réponse.' },
    { q: 'Un arbre de la forêt surplombe mon jardin : pouvez-vous retirer le nid ?', a: 'Seulement avec l’accord de celui à qui appartient cet arbre. Commencez par identifier la parcelle, puis contactez son gestionnaire. De votre côté, déplacez les jeux, le potager en pots et le linge. Le traitement des arbres situés chez vous peut se faire dans l’intervalle.' },
    { q: 'Les chenilles enterrées peuvent-elles ressortir l’année suivante ?', a: 'Oui, sous forme de papillons. Le ministère de l’Agriculture indique que la chrysalide peut même rester au repos une année supplémentaire. Le sol garde aussi des poils. Couvrez la zone d’un repère, évitez d’y creuser et surveillez les arbres voisins dès l’hiver.' },
    { q: 'Pourquoi une année sans nid ne suffit-elle pas à se rassurer ?', a: 'Parce que les populations du pin varient. Le ministère de l’Agriculture décrit des pics de un à trois ans, séparés par cinq à huit années calmes. Un hiver vide est une bonne nouvelle, pas une promesse. Le contrôle suivant ne prend que quelques minutes et permet de programmer le traitement à temps.' },
    { q: 'Peut-on abattre un vieux cèdre pour régler le problème ?', a: 'Rien n’y oblige, et vous perdriez un bel arbre sans éloigner les papillons du quartier. L’échenillage retire les nids, l’écopiège bloque la descente et l’arbre reste en place. Avant toute coupe, renseignez-vous en mairie : certains arbres ou certains secteurs peuvent être protégés.' },
    { q: 'Le retrait à la perche risque-t-il de disperser des poils ?', a: 'Oui, si l’on frappe le nid, d’où notre façon de procéder. Le technicien travaille lentement, à l’écart des personnes, et détache le nid sans le secouer. Restez à l’intérieur jusqu’à la fin du retrait.' },
    { q: 'Des nichoirs suffisent-ils dans un jardin proche des bois ?', a: 'Non, ils apportent une aide. Selon la Ville de Paris, une mésange peut avaler jusqu’à **500 chenilles en un jour**. Mais elle ne détruit pas les nids de soie et leurs poils. Associez le nichoir au retrait hivernal et au contrôle des chênes.' },
    { q: 'Quels vêtements mettre pour jardiner près d’un arbre touché ?', a: 'La bonne tenue est de ne pas y aller. Reportez la tonte, la taille et le bêchage jusqu’au traitement. Si vous devez traverser le jardin, couvrez bras et jambes, passez au large et changez de vêtements en rentrant. Seul le technicien équipé approche du nid.' },
    { q: 'Que faire si un enfant a porté une chenille à la bouche ?', a: 'Appelez immédiatement le 15 ou le centre antipoison au 01 40 05 48 48 et suivez leurs consignes. Santé.fr cite l’hypersalivation, les vomissements et les douleurs abdominales parmi les signes. S’il respire mal, dites-le dès le début de l’appel.' },
    { q: 'Allez-vous aussi à Melun, à La Rochette ou à Villiers-en-Bière ?', a: 'Oui. Pour la préfecture voisine, lisez la page [chenilles processionnaires à Melun](/chenilles-processionnaires/melun). Nous nous rendons aussi à La Rochette, à Villiers-en-Bière, à Boissettes et au Mée-sur-Seine, toutes proches de Dammarie-les-Lys.' },
    { q: 'Répondez-vous le soir quand un nid tombe dans le jardin ?', a: 'Oui, sept jours sur sept, au 07 68 07 72 19 ou sur WhatsApp. Laissez le nid au sol sans le recouvrir avec les mains, fermez l’accès au jardin et rentrez les animaux. Nous évaluons l’**urgence** sur photo et confirmons le prix avant de venir.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_DLL, WIKI_DLL, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, DSF_PIN, WIKI_PIN, WIKI_CHENE, SANTE_FR, ARS_ARA, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Dammarie-les-Lys (77190) : 7 repères entre jardin et forêt',
      points: [
        '**Trois arbres à connaître** : pin, cèdre et chêne.',
        '**Forêt et pins** : aucune forêt de pins recensée par l’IGN dans la commune, mais de vastes surfaces à Fontainebleau.',
        '**Hiver** : chercher les nids des résineux. **Printemps** : examiner les troncs des chênes.',
        '**Promenade** : sentiers balisés, chien en laisse, pause à découvert.',
        '**Prix** : dès 89 € TTC, 149 € TTC à la perche, devis pour une nacelle ([détail des tarifs](/tarifs/chenilles-processionnaires)).',
        '**Arbre hors de chez vous** : on cherche son gestionnaire, on ne le traite pas sans accord.',
        '**Traitement garanti un an**, sans pulvérisation d’insecticide.',
      ],
    },
    barometre: 'La surface boisée vient de Wikipédia, les surfaces de pins de l’IGN, l’ancienneté des ménages de l’Insee. Mis bout à bout, ces chiffres décrivent un cadre ; ils ne mesurent pas une infestation à Dammarie-les-Lys. Pour relier les saisons aux précautions, lisez [le cycle des chenilles processionnaires et leurs dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Des nids dans des **cèdres**, nous en avons retiré à Versailles, après ceux d’un pin. La vidéo montre la perche télescopique au travail, sans nacelle. Elle parle directement aux propriétaires dammariens de grands conifères.',
    methodes: {
      titre: 'Échenillage d’un cèdre, collier, retrait sur chêne : les méthodes adaptées à Dammarie-les-Lys',
      intro: 'Une forêt ne se traite pas comme un jardin. Nous agissons sur des arbres précis, là où des personnes ou des animaux passent tous les jours, avec des moyens mécaniques.',
      items: [
        { t: 'Le retrait des nids à la perche', x: 'La perche télescopique évite d’appuyer une échelle contre un tronc touché. Elle convient aux pins de jardin et à une partie des cèdres. La hauteur, la pente et l’épaisseur des branches fixent sa limite.' },
        { t: 'L’écopiège, contre la descente', x: 'Utile sur un grand résineux dont la cime reste hors d’atteinte. Le collier intercepte les chenilles du pin et les retient dans un sac. Il se contrôle sans le toucher à mains nues.' },
        { t: 'L’élimination des nids sur un chêne de lisière', x: 'La saison court du printemps à l’été. Tout se joue dans la manière de décoller la toile, comme le raconte notre article [nid du chêne, le retrait manuel](/blog/nid-processionnaire-du-chene-retrait-manuel).' },
        { t: 'Les phéromones, contre la ponte', x: 'Le piège attire les mâles du pin pendant l’été. En bord de massif, il ne vide pas la forêt de ses papillons ; il complète la surveillance d’un arbre déjà touché.' },
        { t: 'Le choix des plantations', x: 'Avant de prolonger le bois par un pin ou un chêne au ras de la terrasse, demandez-nous conseil. Quelques mètres de recul ou une autre essence changent tout.' },
      ],
    },
    pourquoi: {
      titre: 'Les raisons de nous confier un pin, un cèdre ou un chêne à Dammarie-les-Lys',
      items: [
        { t: 'Une expérience filmée sur des cèdres', x: 'Notre chantier de Versailles concernait précisément un pin et des cèdres.' },
        { t: 'Un avis avant la dépense', x: 'Vos photos disent si l’arbre est un hôte possible et si la soie correspond.' },
        { t: 'Des tarifs de départ connus', x: '89 € TTC pour un nid accessible, 149 € TTC à la perche, devis ailleurs.' },
        { t: 'Le respect des limites', x: 'Aucun travail sur l’arbre d’un voisin, d’une commune ou d’une forêt sans accord.' },
        { t: 'Un traitement sans insecticide', x: 'Perche, colliers, pièges et nichoirs : des moyens ciblés sur l’arbre concerné.' },
        { t: 'Une équipe joignable', x: 'Soirs et week-ends compris, par téléphone ou par message avec photo.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Dammarie-les-Lys : les bons gestes au jardin et en lisière',
      faire: [
        'Prendre une photo avec un **élément d’échelle** (portail, abri, fenêtre).',
        'Reculer **table et transats** de plusieurs mètres.',
        'Placer **chien et chat** à l’intérieur, gamelles comprises.',
        'Repérer le **sens du vent** avant d’ouvrir une fenêtre.',
        'Se **doucher** après un passage sous l’arbre.',
      ],
      eviter: [
        'Dresser une **échelle** contre le tronc.',
        'Utiliser un **taille-haie** ou une tronçonneuse près de la soie.',
        'Creuser là où les chenilles se sont **enfouies**.',
        'Ramasser les **aiguilles de pin** tombées sous un nid.',
        'S’adosser au **tronc**, même quelques secondes.',
      ],
      note: 'Pour organiser l’année entière, gardez sous la main [nos conseils de traitement et de prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Dammarie-les-Lys, un cèdre de parc et un pin de jardinet n’entrent pas dans la même catégorie. Le prix évolue avec la hauteur du nid, le nombre d’arbres et la facilité d’accès au tronc. En lisière, nous vérifions aussi que l’arbre se trouve bien de votre côté avant d’établir le devis.',
    garantie: {
      titre: 'La garantie d’un an sur vos arbres dammariens, forêt voisine comprise ?',
      paras: [
        'Non, et mieux vaut le dire clairement. Nous garantissons pendant **un an** les arbres traités chez vous, pas ceux du massif. Un nouveau nid sur le cèdre de votre devis donne lieu à un examen, puis à la suite prévue. Un nid découvert dans la parcelle d’à côté relève de son propriétaire.',
        'Gardez le devis, la photo d’avant et celle d’après. Au premier froid, reprenez l’image depuis le même endroit. Cette comparaison évite de prendre une vieille soie oubliée pour une nouvelle colonie, ou l’inverse.',
      ],
    },
    pros: {
      titre: 'Résidences, hôtels, entreprises : prévoir le traitement des chenilles processionnaires à Dammarie-les-Lys',
      intro: 'Une allée de cèdres devant un siège, des chênes derrière un parking, une pelouse d’habitat collectif : pour un gestionnaire, la question porte sur les gens qui passent dessous. Le traitement se cale sur leurs horaires.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Repérage sur photo des résineux et des chênes, retrait des nids, attestation versée au dossier de la résidence.' },
        { t: 'Hôtels et restaurants', x: 'Une terrasse arborée se contrôle avant la saison. En cas de nid, nous convenons d’une plage sans clients.' },
        { t: 'Entreprises', x: 'Accès piéton, abri à vélos, aire de repas : ces trois points passent avant les arbres du fond de terrain.' },
        { t: 'Gestionnaires d’écoles privées', x: 'Le contrôle a lieu avant janvier pour les résineux et avant avril pour les chênes ; l’intervention se fait sans élèves.' },
      ],
    },
    prevention: {
      titre: 'Après le retrait : protéger durablement un jardin de Dammarie-les-Lys contre les chenilles',
      items: [
        { t: 'Une fiche par arbre', x: 'Essence, hauteur, date du dernier nid : trois lignes qui serviront aussi au futur occupant.' },
        { t: 'Un tour complet des cèdres', x: 'Une vue de face ne suffit pas. Regardez-les de deux côtés opposés, de préférence en hiver.' },
        { t: 'Une zone de repos loin du bois', x: 'Hamac, niche et bac à sable gagnent à rester dans la partie ouverte du jardin.' },
        { t: 'Un collier posé à temps', x: 'En janvier, il attend les chenilles. En mars, il peut arriver trop tard.' },
        { t: 'Des abris pour les prédateurs', x: 'Un nichoir à mésanges et un gîte à chauves-souris complètent la surveillance, sans la remplacer.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles à Dammarie-les-Lys (77190) : jardin, terrasse ou retour de forêt',
      paras: [
        'Difficulté à respirer, malaise, gonflement rapide : appelez le **15** ou le **112** avant toute autre démarche. L’animal qui salive et dont la langue enfle doit être vu par un vétérinaire sans délai. Aucune entreprise ne remplace ces deux secours, et l’arbre peut attendre quelques minutes.',
        'Pour le nid, contactez Allo Nuisible IDF au **07 68 07 72 19**. Décrivez le lieu, l’essence si vous la connaissez et le nombre de personnes exposées. Une toile au-dessus d’une terrasse habitée est une vraie **urgence** ; un nid inaccessible au fond d’un bois appelle plutôt un signalement. Dans le premier cas, un exterminateur vient rapidement, 7j/7.',
      ],
    },
    mairieNote: 'La mairie de Dammarie-les-Lys est le bon contact pour un parc municipal, une rue ou une école publique. Pour la forêt, elle peut vous orienter vers le gestionnaire compétent. Donnez toujours un repère : nom du parc, numéro de rue ou croisement de sentiers.',
  },
}
export default fiche
