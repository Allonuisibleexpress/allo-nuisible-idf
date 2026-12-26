// Mites à Guyancourt (25/12/2026). Angle : deux circulations. Le quartier des Saules sépare les piétons des voitures ; chez les mites aussi, une circulation marche (la larve) et l’autre vole (l’adulte). On suit chacune sur sa voie, puis on ferme les deux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/guyancourt.txt et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78297', 'Guyancourt')
const INSEE = { label: 'Insee, dossier complet, Guyancourt (78297) : nombre de logements depuis 1968, périodes de construction, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78297' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Aux Saules, les urbanistes ont séparé les piétons et les voitures. Les mites font de même : une partie de la famille marche, l’autre vole. La larve à pied mange vos réserves ou vos lainages, l’adulte en l’air ne fait que pondre plus loin. À Guyancourt, nous coupons les deux voies, en commençant par celle que vous ne voyez pas.',
  societe: {
    titre: 'Société de désinsectisation à Guyancourt (78280) : deux voies de circulation, un seul carrefour',
    paras: [
      'Il y a la voie des airs : un petit papillon traverse la pièce, se pose, repart. Et il y a la voie du sol : une larve de quelques millimètres longe une couture ou une rainure d’étagère. La première se remarque, la seconde abîme. Le métier d’une **société de désinsectisation** consiste à trouver le carrefour où elles se rejoignent, c’est-à-dire l’aliment ou le textile dans lequel l’adulte pond et dont la larve se nourrit.',
      'Ce carrefour n’a pas la même adresse selon l’espèce. Celui de la **mite alimentaire** se situe dans une denrée sèche : semoule, noix, céréales, chocolat, croquettes. Celui de la **mite des vêtements** se situe dans une matière animale : laine, soie, fourrure, plume, cuir. À Guyancourt, bourg de fermes devenu ville nouvelle, on compte **13 293 logements** (Insee, 2023) contre 438 en 1968. Les cuisines et les penderies y sont plutôt jeunes ; leurs habitants à six pattes n’en ont que faire.',
      'Nos intervenants détiennent le **Certibiocide**. Basés à Saint-Maurice, ils passent en semaine, le soir, le samedi et le dimanche sans supplément. Précision utile, aucune des deux mites ne pique : si vous avez des marques sur la peau, voyez la page des [punaises de lit à Guyancourt](/punaises-de-lit/guyancourt). Et si un sac de graines a été percé par des dents, c’est celle de la [dératisation à Guyancourt](/deratisation/guyancourt) qu’il vous faut.',
    ],
  },
  chiffres: [
    { valeur: '13 293', texte: 'logements en 2023, contre 438 en 1968 : l’essentiel du parc est né avec la ville nouvelle, immeubles, pavillons et résidences.', source: INSEE },
    { valeur: '29 778', texte: 'habitants pour 13,20 km², ce qui laisse de la place aux jardins, donc aux abris, aux graines et aux nids.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'suffisent à un œuf de mite alimentaire pour éclore : la voie du sol se remplit très vite après la ponte.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte, dorée et amie de l’ombre : la voie des airs, chez elle, reste discrète.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Guyancourt : par où elles marchent, par où elles volent, selon le quartier',
    intro: 'Six quartiers et deux hameaux, d’après Wikipédia, et des formes d’habitat très diverses : petits immeubles, pavillons, bâti villageois, résidences récentes. Nous avons retenu cinq secteurs, chacun avec sa voie principale.',
    zones: [
      {
        nom: 'Les Saules, le Parc et les Garennes',
        texte: 'Dans le quartier des **Saules**, chaque lot a été confié à un architecte différent : les cuisines n’ont donc ni le même plan ni les mêmes recoins. Les **Garennes** associent de petits immeubles au nord et des pavillons au sud. En appartement, la voie des airs compte : porte ouverte, fenêtre d’été, un adulte de **mite alimentaire** change de cuisine en volant. En pavillon, la voie du sol domine, du garage au cellier. Nous réglons l’ordre de la visite sur cette différence.',
      },
      {
        nom: 'Le centre-ville et le Pont du Routoir',
        texte: 'C’est l’ancien village, avec sa mare et sa rigole de la rue de la Noël, auquel se sont ajoutés pavillons, logements en location et commerces. Les maisons les plus anciennes offrent des planchers et des placards muraux à interstices. La larve de la **mite des vêtements** y chemine à l’abri, d’une lame à la plinthe, sans jamais croiser la lumière. Elle sort pour manger, sur l’ourlet d’un rideau de laine ou le revers d’un tapis. Une lampe au ras du sol révèle ses fourreaux mieux qu’un contrôle debout.',
        photo: photoVille('guyancourt', 'rigole.jpg', 'La mare de Guyancourt et la rue de la Noël sur une carte postale ancienne', 'La **mare de l’ancien village** : dans les maisons anciennes, la larve chemine au ras du plancher, hors de vue.', 'Langladure', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_rigole_rue_de_La_No%C3%ABl.jpg'),
      },
      {
        nom: 'Autour de la ferme de Châteauneuf',
        texte: 'La **ferme fortifiée de Châteauneuf** rappelle un temps de granges et de greniers aux murs épais. Une maison avec comble garde un peu de cette organisation : en bas on vit, en haut on remise. Quand des moineaux ont quitté leur nid sous les tuiles, les **plumes** abandonnées peuvent nourrir des larves. L’adulte prend ensuite la voie des airs par la trappe et descend vers les chambres. Deux étages de circulation, un seul foyer, et il est au-dessus de votre tête.',
        photo: photoVille('guyancourt', 'chateauneuf.jpg', 'Les murs fortifiés de la ferme de Châteauneuf à Guyancourt sur une carte postale ancienne', 'La **ferme de Châteauneuf** autrefois : sous une toiture, un nid délaissé peut envoyer des mites vers les chambres.', 'Langladure', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Guyancourt-La_ferme_fortifi%C3%A9e_de_Ch%C3%A2teauneuf.jpg'),
      },
      {
        nom: 'Bel-Ébat, l’ancienne distillerie et les résidences voisines',
        texte: 'La ferme de **Bel-Ébat** avait sa distillerie ; le secteur est aujourd’hui en pleine ville. Dans une résidence, l’arrière d’un meuble de cuisine forme un couloir continu derrière tous les caissons. La larve de mite alimentaire l’emprunte à pied quand elle a fini de manger, puis grimpe vers le plafond. Trier la seule étagère où l’on a vu un ver revient à surveiller une sortie en oubliant les autres. Nous contrôlons la rangée entière.',
        photo: photoVille('guyancourt', 'bel-ebat.jpg', 'La distillerie de la ferme de Bel-Ébat et sa haute cheminée sur une carte postale ancienne', 'La **distillerie de Bel-Ébat** sur une carte ancienne : dans les résidences d’aujourd’hui, l’arrière des meubles sert de couloir aux larves.', 'Langladure', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_distillerie_de_Bel_Ebast.jpg'),
      },
      {
        nom: 'Bouviers, la Minière et la vallée de la Bièvre',
        texte: 'Au nord, la **Bièvre** prend sa source au hameau de **Bouviers** puis traverse les étangs de la **Minière**, sous les bois. Près d’un jardin, un abri peut contenir des graines pour oiseaux, des noix, une vieille couverture pour le chien. Voilà de quoi nourrir les deux espèces dans quatre mètres carrés. Si l’abri touche la maison, l’adulte n’a qu’une fenêtre à franchir. Pensez à l’ouvrir et à en faire l’inventaire avant de vider la cuisine.',
        photo: photoVille('guyancourt', 'la-miniere.jpg', 'Les étangs de la Minière à travers les arbres, vus depuis le ravin de Bouviers', 'Les **étangs de la Minière** vus du ravin de Bouviers : près des bois, un abri de jardin peut cumuler graines et vieux lainages.', 'Langladure', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Etangs_La_Mini%C3%A8re_depuis_plateau_Satory_(Ravin_de_Bouviers).JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Guyancourt : reconnaître qui vole et qui marche',
    intro: 'Un adulte se reconnaît à ses ailes, une larve à son chemin. Commencez par ce que vous avez sous la main, même un insecte mort. Une image transmise sur WhatsApp reçoit une réponse gratuite.',
    items: [
      {
        nom: 'En vol dans la cuisine : l’aile à deux couleurs',
        texte: 'C’est la **pyrale des fruits secs**. Posée, elle montre une moitié avant **claire et grisâtre**, puis une moitié arrière d’un **brun cuivré**. Sa mission est de pondre, **entre 100 et 300 œufs**. Elle ne touchera pas à votre goûter. Elle signale en revanche qu’un paquet a nourri toute une portée avant elle, et que ce paquet se trouve quelque part dans le logement.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** à l’arrêt : le contraste entre l’avant gris et l’arrière cuivré suffit à la nommer.' },
      },
      {
        nom: 'À l’arrêt définitif : l’adulte trouvé dans un luminaire',
        texte: 'Un insecte sec au fond d’un globe de lampe n’est pas un détail. Son aile garde sa **séparation de couleurs**. Il prouve que des adultes ont circulé, donc que des larves ont mangé. Suivez alors la voie du sol : filaments dans la farine, petits amas collés, chenille **pâle, parfois rosée**, de 12 à 14 mm en route vers un angle.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dernier point d’un trajet dont il faut retrouver le départ.' },
      },
      {
        nom: 'À couvert dans la penderie : la petite dorée',
        texte: 'La **mite des vêtements** porte un doré uniforme. Dérangée, elle préfère se faufiler dans un pli plutôt que de gagner la fenêtre, car elle **fuit la clarté**. L’adulte ne mange pas du tout. Vous la verrez peu, c’est normal. Un seul individu surpris entre deux vestes justifie donc de sortir toute la tringle.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle sait voler, mais choisit l’ombre d’une manche dès qu’on allume.' },
      },
      {
        nom: 'La trace de ceux qui marchent : le tissu mangé',
        texte: 'La larve avance dans un **tube de soie** ou sous une fine nappe tissée. Derrière elle, des poils coupés, des trous et des crottes qui imitent **la couleur du vêtement**. Le col, les revers et les coutures passent en premier, surtout s’ils gardent des traces de transpiration. Vous trouvez des dépouilles hérissées de poils, sans soie ? C’est la signature d’un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : la larve a coupé les fibres sur son passage et semé des grains sombres.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui fait circuler les mites dans un logement de Guyancourt',
    paras: [
      'Première voie, **l’arrivée par les courses**. Un sachet peut contenir des œufs avant même d’être payé. Une fois posé chez vous, il devient un point de départ. Les mélanges de graines, la polenta, les amandes, les lentilles, le cacao et le thé sont concernés comme la farine. Une boîte à couvercle étanche transforme ce départ en impasse ; un paquet replié laisse la route ouverte.',
      'Deuxième voie, **le passage par l’équipement intégré**. Près de **45 %** des résidences principales de la commune ont été achevées entre 1971 et 1990, et un tiers entre 1991 et 2005 (Insee). Les meubles y sont fixés au mur, avec des perçages, des joints et un vide derrière. Une larve y trouve des trottoirs protégés, inaccessibles au chiffon. C’est là qu’un **traitement anti-mites** professionnel fait la différence avec un grand ménage.',
      'Troisième voie, **la porte du jardin**. L’espace rural couvre 43 % du territoire selon Wikipédia. Ce voisinage n’apporte pas de mites par magie, mais il va de pair avec des garages, des remises et des toits où nichent des oiseaux. Une couverture oubliée sous un établi ou un nid déserté crée un foyer discret, puis un adulte profite d’une porte entrebâillée.',
      'Reste la circulation la plus banale : **vous**. Une écharpe rangée sale, un plaid prêté, un carton déplacé de la cave à la chambre transportent des œufs sans que personne ne les voie. Il ne s’agit pas de se méfier de tout. Regardez un textile avant de le changer de pièce, et lavez-le avant de l’enfermer : deux gestes, et cette voie est barrée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Guyancourt (78280) : fermer les voies une à une',
    etapes: [
      { t: 'Plan de circulation : votre photo, notre prix', x: 'Papillon, larve ou tissu troué, l’image nous dit quelle espèce est en cause. Vous recevez un tarif avant tout déplacement : **dès 120 € TTC** pour la cuisine ou la penderie. Logement complet et locaux d’activité passent par un devis gratuit ([comprendre le prix](/tarifs/mites)).' },
      { t: 'Repérage à pied : la piste des larves', x: 'Le technicien inspecte lentement, à la lampe, ce qui se longe : dessous de tablettes, dos de caissons, bordures de tapis, ourlets. Il ouvre aussi les réserves éloignées. Le foyer est l’endroit où toutes ces traces convergent.' },
      { t: 'Fermeture des deux voies', x: 'Au sol, **aspiration** puis **vapeur sèche** sur les surfaces compatibles et insecticide professionnel dans les fentes, uniquement si elles sont habitées. Dans l’armoire, tri entre lavage à chaud, pressing et **froid** pour les étoffes délicates. Vos aliments et votre linge ne reçoivent aucun produit.' },
      { t: 'Comptage : le piège, puis la garantie', x: 'Un piège à phéromones laissé en place enregistre les mâles encore en vol. S’il reste vide et qu’aucune larve ne se montre, la circulation est arrêtée. Vous êtes couvert pendant **un an**, et nous repassons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Guyancourt (78280) : cinq trajets types',
    cas: [
      { t: 'Du garage à la hotte', x: 'Situation type aux Garennes : les croquettes du chien sont au garage, les papillons autour de la hotte. Personne ne fait le lien. Nous ouvrons le sac, trouvons des fils, remplaçons le contenant et traitons les fentes des deux pièces, car le trajet passe par la porte de service.' },
      { t: 'Du comble au dressing', x: 'Imaginons une maison où chaque printemps apporte un trou de plus. Au-dessus du dressing, un nid vide sous la toiture. Une fois les débris retirés, le traitement du dressing a enfin un sens.' },
      { t: 'D’une étagère d’étudiant à l’autre', x: 'Dans une résidence de studios, un sac de riz passe de main en main à la fin d’un bail. S’il est infesté, il contamine la cuisine suivante. Le nouvel occupant aurait intérêt à refuser les restes et à faire aspirer les placards vides.' },
      { t: 'De la salle de pause au bureau', x: 'Guyancourt accueille près de neuf cents entreprises, d’après Wikipédia. Supposons une salle de pause où traînent des barres de céréales, puis des papillons dans l’open space. On vide les tiroirs personnels, on traite le meuble commun, on pose un piège de contrôle, le tout hors des horaires de travail.' },
      { t: 'Du tapis au canapé', x: 'Cas type d’un salon où le tapis de laine glisse sous un canapé lourd. La larve mange la partie cachée et rejoint la garniture. Le meuble est déplacé, le tapis aspiré sur ses deux faces, puis la vapeur sèche passe sur l’assise si le tissu l’accepte.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Guyancourt : locataire, bailleur, copropriété, qui prend en charge le traitement ?',
    paras: [
      'La réponse tient au point de départ. Un foyer né d’un achat ou d’un vêtement appartient à celui qui occupe le logement, et le **traitement** lui revient dans l’usage courant. Cela vaut pour un propriétaire comme pour un locataire du parc social ou privé.',
      'Un foyer antérieur au bail change la donne. Selon l’article 6 de la loi du 6 juillet 1989, le logement doit être délivré sans espèce nuisible ni parasite, et la notion de **logement décent** expliquée par service-public.fr va dans le même sens. Si vous découvrez des cocons ou des larves au moment d’emménager, ne nettoyez rien avant d’avoir des photos datées et d’avoir prévenu le bailleur par écrit.',
      'Un foyer situé dans une partie commune relève du **syndic** ou de l’organisme gestionnaire. Le coût de la désinsectisation de ces espaces peut être répercuté dans les charges. Notre attestation décrit l’insecte, le foyer et les zones de traitement, ce qui aide à trancher. Voir aussi [location et copropriété, la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des mites à Guyancourt ?', a: 'À partir de **120 € TTC** si une seule pièce est touchée. Au-delà, le devis est gratuit et tient compte du nombre de pièces, des textiles à protéger et des annexes ([tarifs des traitements anti-mites](/tarifs/mites)).' },
    { q: 'J’habite un petit immeuble des Garennes : les papillons peuvent-ils passer de palier en palier ?', a: 'Ceux de la cuisine volent, et une porte ouverte leur suffit. La mite des vêtements s’éloigne peu de son ombre. Avant de frapper chez le voisin, assurez-vous que votre propre stock est sain : c’est là que le problème se trouve le plus simplement.' },
    { q: 'Notre logement de Villaroy est récent : comment peut-il avoir des mites ?', a: 'Le bâtiment n’y est pour rien. Une denrée, un vêtement ou un tapis amené de l’extérieur suffit. La seule différence avec une maison ancienne est l’itinéraire : ici, les larves empruntent les perçages et l’arrière des meubles plutôt que les lames d’un parquet.' },
    { q: 'Dans mon pavillon du quartier de l’Europe, faut-il traiter aussi le garage ?', a: 'S’il abrite des graines, des croquettes, une vieille couverture ou un tapis, il doit être inspecté. Le traitement ne s’y impose que si des traces le justifient. On perd un temps précieux quand un garage n’est pas mentionné dès le premier appel.' },
    { q: 'La forêt et les étangs de la Minière attirent-ils les mites dans les maisons ?', a: 'Rien ne permet de l’affirmer. Ce qui les fait vivre se trouve à l’intérieur ou contre la maison : provisions sèches, fibres animales, nid vide. Un papillon entré du bois voisin et qui tourne sous une lampe n’est pas forcément une mite, une photo permet de trancher.' },
    { q: 'Je rends un appartement au Pont du Routoir : dois-je signaler des mites ?', a: 'Oui, c’est plus simple avant l’état des lieux qu’après. Jetez la denrée en cause, aspirez les placards vides et leurs trous, puis conservez l’attestation si un professionnel est passé. Le locataire suivant partira sur une base saine.' },
    { q: 'Mon entreprise du plateau a des papillons dans une salle de pause : qui appelle ?', a: 'La personne chargée des locaux. Nous avons besoin du plan, des horaires et de la liste des denrées stockées. L’intervention peut avoir lieu tôt, tard ou le week-end, sans majoration, et une attestation est remise.' },
    { q: 'Les résidences étudiantes demandent-elles un traitement particulier ?', a: 'Le principe reste le même dans un espace plus serré : la réserve, le lit et les vêtements se touchent. Nous commençons par la nourriture, puis nous vérifions la penderie. Le gestionnaire peut demander que plusieurs studios soient vus le même jour.' },
    { q: 'Une larve marche sur mon plan de travail : d’où vient-elle ?', a: 'D’une denrée proche, et elle en est sortie parce qu’elle a fini de grossir. Elle cherche un angle pour se transformer. Remontez vers les paquets situés au même niveau ou plus bas, et contrôlez en priorité ceux qui sont entamés.' },
    { q: 'Pourquoi en ai-je encore en hiver ?', a: 'Parce que votre chauffage fait office d’été. Le papillon de la mite alimentaire apparaît dès qu’il fait environ **20 °C** dans la pièce. Dans une cuisine tempérée, les générations peuvent se suivre sans pause.' },
    { q: 'Que vaut une bombe insecticide contre des mites de placard ?', a: 'Elle touche des adultes en vol et laisse les larves dans la nourriture, avec en plus un produit déposé là où vous rangez à manger. L’université du Kentucky insiste sur un point : c’est la denrée infestée qu’il faut trouver et détruire.' },
    { q: 'Comment inspecter mes provisions sans tout jeter ?', a: 'Videz chaque paquet ouvert sur un plateau clair. Fils, grumeaux, larves : sac noué et poubelle extérieure. Rien à signaler : bocal fermé. Les conserves ne risquent rien. Pour un petit sac de graines auquel vous tenez, quatre jours de congélateur à **−18 °C** règlent la question.' },
    { q: 'Les larves de mites peuvent-elles s’installer dans une moquette ?', a: 'Si elle contient de la laine, oui, surtout sous les meubles et le long des murs, où l’on ne marche pas. Sur une moquette synthétique, cherchez plutôt un tapis ou un coussin de plumes à proximité.' },
    { q: 'Un doudou ou une peluche en laine est troué : que faire ?', a: 'Isolez-le dans un sac fermé. Selon l’étiquette, passez-le en machine à chaud ou placez-le au froid pendant deux semaines au moins. N’y pulvérisez rien. Contrôlez ensuite le coffre à jouets et le tapis de la chambre.' },
    { q: 'La mite des vêtements provoque-t-elle des démangeaisons ?', a: 'Elle ne pique pas. Des réactions allergiques sont toutefois possibles chez certaines personnes. Si vos rougeurs sont alignées ou apparaissent la nuit, une autre piste mérite d’être étudiée, et un médecin reste le bon interlocuteur.' },
    { q: 'Les anciennes boules blanches du placard de mes parents sont-elles utilisables ?', a: 'Non. Le **paradichlorobenzène** qu’elles peuvent contenir a perdu son autorisation comme biocide dans l’Union européenne en 2008. Écartez-les, et comptez plutôt sur le lavage, la housse fermée et le traitement du foyer.' },
    { q: 'Au bout de combien de temps puis-je remettre mes affaires en place ?', a: 'Pour la penderie, dès que les textiles ont été lavés, nettoyés à sec ou passés au froid. Pour les placards, après le délai indiqué par le technicien si un insecticide a été appliqué dans les fentes. Avec la vapeur seule, il suffit que les surfaces soient sèches.' },
    { q: 'Combien de générations de mites peut-il y avoir dans une année ?', a: 'Tout dépend de la chaleur et de la nourriture. Un cycle complet de la mite alimentaire demande de **30 à 300 jours**, autour de cinquante en temps ordinaire, et peut descendre à vingt-cinq dans de bonnes conditions. Voilà pourquoi quelques semaines d’attente coûtent cher.' },
    { q: 'Allez-vous dans les communes proches de Guyancourt pour des mites ?', a: 'Oui, notamment à [Montigny-le-Bretonneux](/mites/montigny-le-bretonneux), [Saint-Cyr-l’École](/mites/saint-cyr-l-ecole) et [Versailles](/mites/versailles), ainsi qu’à Voisins-le-Bretonneux, Buc et Magny-les-Hameaux. Les étapes communes à toutes nos interventions sont sur la page [désinsectisation des mites](/services/mites).' },
    { q: 'Comment obtenir une réponse rapide ?', a: 'Envoyez sur WhatsApp la photo de l’insecte et celle de la pièce, ou appelez le **07 68 07 72 19**. Dites-nous si vous voyez surtout des bêtes qui volent ou des bêtes qui rampent : l’**exterminateur** saura déjà de quel côté chercher.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Guyancourt', 'quartiers, hameaux, occupation du territoire, Bièvre, entreprises, communes limitrophes'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Guyancourt (78280) : le plan de circulation en 7 points',
      points: [
        '**Voie des airs** : l’adulte pond et se disperse, il ne consomme rien.',
        '**Voie du sol** : la larve dévore, puis part se transformer dans un angle.',
        '**Carrefour** : la denrée ou la fibre animale où les deux se croisent.',
        '**Itinéraires cachés** : arrière des caissons, plinthes, ourlets, trappe de comble.',
        '**Budget** : une pièce dès 120 € TTC, le reste sur devis ([prix détaillés](/tarifs/mites)).',
        '**Barrière** : du verre pour les provisions, une housse close pour la laine lavée.',
        '**Urgence** mites traitée tous les jours, dimanche inclus, sans surcoût, garantie un an.',
      ],
    },
    barometre: 'Durées, tailles et températures citées ici sont vérifiables dans les références listées plus bas. Vous préférez lire par insecte ? Voyez [l’origine des mites alimentaires](/blog/mites-alimentaires-cuisine) ou [les mites des vêtements pas à pas](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ce qui marche chez vous a des pattes bien visibles et court vite ? Il ne s’agit sans doute pas d’une larve de mite. Notre page [reconnaître un nuisible](/identifier-nuisible) compare les insectes rampants de la maison.',
    methodes: {
      titre: 'Traitement anti-mites à Guyancourt : une technique par voie',
      intro: 'Arrêter un insecte qui marche et arrêter un insecte qui vole n’appelle pas les mêmes moyens. Voici ce que chaque traitement ferme, et ce qu’il laisse passer.',
      items: [
        { t: 'L’aspirateur, contre ce qui chemine', x: 'Une buse étroite parcourt les mêmes bordures que la larve : rainure, plinthe, couture de tapis, coulisse. On enlève le vivant sans chimie. Ce qui est logé trop profondément lui échappe.' },
        { t: 'La vapeur sèche, contre ce qui s’accroche', x: 'Passée lentement, elle atteint œufs et cocons fixés sur une tablette ou dans l’épaisseur d’un tapis résistant. Son action s’arrête avec la chaleur ; elle ne protège pas la surface pour la suite.' },
        { t: 'Le froid, contre ce qui se cache dans l’étoffe', x: 'Un vêtement délicat, bien emballé, séjourne au congélateur au lieu de subir l’eau chaude. La patience est obligatoire : une nuit n’a aucun intérêt.' },
        { t: 'L’insecticide de fente, contre ce qui s’est dispersé', x: 'Quand les larves ont quitté le foyer pour les interstices, un professionnel certifié y dépose un produit en quantité mesurée. Ni les tablettes à vaisselle ni les textiles ne sont visés.' },
        { t: 'Le piège, pour surveiller les airs', x: 'Il renseigne sur les mâles en activité. Placé après l’élimination du foyer, il dit si la voie aérienne est bien déserte. Placé seul, il n’empêche aucune ponte.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Guyancourt : ce que vous y gagnez face aux mites',
      items: [
        { t: 'Un diagnostic avant le rendez-vous', x: 'L’espèce est annoncée sur photo. Vous savez déjà si le traitement concerne la cuisine, l’armoire ou les deux.' },
        { t: 'Un tarif lisible', x: 'La pièce commence à 120 € TTC, sans ligne ajoutée pour un samedi soir.' },
        { t: 'Un œil sur les vides techniques', x: 'Dos de meubles, coulisses, gaines apparentes : nous regardons où un chiffon ne passe pas.' },
        { t: 'Des méthodes expliquées', x: 'Le technicien dit pourquoi il choisit la vapeur, le froid ou un produit, et vous pouvez en discuter.' },
        { t: 'De la discrétion', x: 'Vous pouvez demander un véhicule banalisé pour une résidence ou un site d’entreprise.' },
        { t: 'Un document et un suivi', x: 'Attestation pour le bailleur, le syndic ou l’employeur, et garantie d’un an sur le traitement.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement de vos mites à Guyancourt : ouvrir l’œil, fermer les voies',
      faire: [
        'Noter si l’insecte **vole ou rampe**, et dans quelle pièce.',
        'Photographier la **rangée de placards** entière, pas seulement l’étagère touchée.',
        'Enfermer la denrée suspecte dans un **sac noué** et la descendre.',
        'Garder **fermées** les portes entre la pièce atteinte et les chambres.',
        'Vérifier l’**abri** et le **garage** avant de nous répondre qu’il n’y a rien.',
      ],
      eviter: [
        'Transférer la nourriture douteuse vers un **autre placard**.',
        'Vaporiser un **aérosol** sur des vêtements ou sur un matelas.',
        'Traîner un **tapis suspect** à travers tout l’appartement.',
        'Compter les papillons sans jamais chercher la **larve**.',
        'Offrir un **reste de graines** ou de farine à un voisin.',
      ],
      note: 'Deux espèces, deux trajets : notre article [mite alimentaire ou mite des vêtements, les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les met en parallèle.',
    },
    tarifsIntro: 'À Guyancourt, le prix du traitement suit la longueur du trajet des mites : une pièce, un logement complet, ou une maison avec garage et comble. Il est fixé avec vous sur photos, avant le rendez-vous.',
    garantie: {
      titre: 'Un an de garantie : que faire si la circulation des mites reprend à Guyancourt ?',
      paras: [
        'Tout mouvement n’est pas une reprise. Un adulte sorti d’un cocon ancien peut voler quelques jours sans laisser de descendance, puisque la nourriture a disparu. Observez le piège et la surface des étagères avant de conclure.',
        'Une larve en marche, en revanche, signale un foyer actif. Prévenez-nous avec une photo. Durant **douze mois**, nous revenons si besoin : nous recherchons la voie restée ouverte ou la nouvelle source, et nous complétons le traitement.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces de Guyancourt : arrêter les mites sans arrêter l’activité',
      intro: 'La ville réunit des sièges, des commerces de quartier et des hébergements. Nous travaillons en horaires décalés et remettons un écrit après chaque visite ; tout est détaillé sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Restaurants d’entreprise et cuisines', x: 'Réserve sèche, chariots, étagères basses : chaque lot est ouvert ou écarté. Le règlement européen n° 852/2004 sur l’hygiène des denrées impose une maîtrise des nuisibles, notre compte rendu en garde la trace.' },
        { t: 'Bureaux et espaces de pause', x: 'Distributeurs, tiroirs personnels, coin café : une boîte de céréales oubliée peut entretenir un cycle. Nous traitons les meubles vides et donnons une règle de rangement simple aux équipes.' },
        { t: 'Hôtels et résidences de services', x: 'Moquette, plaids, coussins de plumes d’un côté, kitchenette de l’autre : les deux mites peuvent cohabiter dans une même chambre. L’inspection se fait entre deux occupations.' },
        { t: 'Commerces de proximité', x: 'Boulangerie, épicerie ou boutique de vêtements : nous isolons le rayon atteint, assainissons les fentes et surveillons ensuite avec des pièges, selon un devis.' },
      ],
    },
    prevention: {
      titre: 'Garder les voies fermées : cinq habitudes après l’élimination des mites',
      items: [
        { t: 'Un sas pour les courses', x: 'Avant de ranger, transvasez farines, riz, fruits secs et graines dans des bocaux. Le contrôle se fait à ce moment-là, en pleine lumière.' },
        { t: 'Des quantités raisonnables', x: 'Un paquet vite terminé a moins de chances d’abriter une génération complète. Le grand format convient à ce que vous cuisinez chaque semaine.' },
        { t: 'Une lessive avant le repos', x: 'Aucun lainage porté ne rejoint l’armoire pour l’été sans lavage ou pressing, puis housse fermée.' },
        { t: 'Un aspirateur sur les bordures', x: 'Le centre d’un tapis est piétiné, ses bords sont tranquilles. Insistez là où un meuble le recouvre.' },
        { t: 'Un tour dehors', x: 'Abri, garage, dessous de toit : une fois l’an, sortez les vieux textiles et retirez les nids vides quand la nidification est terminée.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Guyancourt (78280) : appelez, même un dimanche',
      paras: [
        'Des larves dans la réserve d’une cantine la veille d’un service, une invasion soudaine de papillons, un tapis précieux en train d’être mangé : nous classons ces appels en **urgence** et les traitons au tarif habituel, quels que soient le jour et l’heure du rendez-vous.',
        'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp. Un **exterminateur de mites** vous donne les premiers gestes, un prix et un créneau pour Guyancourt.',
      ],
    },
    mairieNote: 'La **mairie de Guyancourt** ne traite pas les mites d’un logement. Contactez d’abord votre **bailleur** ou votre **syndic**. Le recours aux services d’hygiène se justifie quand l’état d’un immeuble entier entretient les insectes.',
  },
}

export default fiche
