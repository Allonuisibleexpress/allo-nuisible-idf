// Mites à Neuilly-sur-Seine (25/12/2026). Angle : grands appartements, tapis et pièces de valeur, longues absences, l’inventaire avant le traitement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/neuilly-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92051', 'Neuilly-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Tapis noués main, manteaux de fourrure, rideaux de soie, fauteuils garnis de crin et de laine : à Neuilly-sur-Seine, les mites trouvent des proies de valeur. Avant de traiter quoi que ce soit, nous faisons le tour des pièces avec vous et nous établissons ce qui est atteint, ce qui est menacé et ce qui est intact.',
  societe: {
    titre: 'Société de désinsectisation à Neuilly-sur-Seine (92200) : contre les mites, l’inventaire d’abord',
    paras: [
      'Dans un petit logement, on ouvre deux placards et l’on a tout vu. Dans un grand appartement de Neuilly, il y a un dressing par chambre, un tapis par pièce, une office à côté de la cuisine et une cave profonde. La **mite des vêtements** dispose alors d’une vingtaine d’endroits calmes. Notre **société de désinsectisation** commence donc par un inventaire : chaque textile en laine, en soie, en plume ou en fourrure est localisé, examiné et classé.',
      'Le même travail vaut pour les provisions. Thés rares, chocolats offerts, fruits secs, épices de voyage : ce sont des produits que l’on garde longtemps parce qu’ils sont bons, et la **mite alimentaire** s’y installe précisément parce qu’on n’y touche pas. Ses larves passent d’une boîte à l’autre sans que personne ne les remarque, jusqu’au soir où trois papillons volent sous les spots.',
      'L’équipe, **Certibiocide**, arrive de **Saint-Maurice** sans signe distinctif si vous le souhaitez, tous les jours, à l’heure qui convient à la maison. Elle vérifie aussi que le ravageur est bien une mite : dans les tapis anciens, l’**anthrène** est un suspect sérieux, décrit sur notre page [anthrènes à Neuilly-sur-Seine](/anthrenes/neuilly-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '59 538', texte: 'Neuilléens sur 3,72 km², soit 16 017 par km² : une ville dense, faite d’immeubles bourgeois où les volumes intérieurs sont grands.', source: GEO },
    { valeur: '≈ 28 °C', texte: 'la température à laquelle les larves de la mite des vêtements se développent le mieux : celle d’un tapis au soleil derrière une baie vitrée.', source: WIKI_TINEOLA },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C : la durée retenue pour assainir par le froid les textiles d’une collection.', source: EH_FROID },
    { valeur: '30 à 300 jours', texte: 'le cycle complet de la mite alimentaire selon les conditions ; une cinquantaine de jours dans le cas ordinaire.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Les mites à Neuilly-sur-Seine selon l’adresse : bois, avenue, marché, île ou boulevard',
    intro: 'Neuilly n’a pas de centre unique, plutôt une série de quartiers aux habitudes différentes. D’un secteur à l’autre, ce ne sont ni les mêmes pièces ni les mêmes objets que nous inspectons en premier.',
    zones: [
      {
        nom: 'Saint-James, Bagatelle et la lisière du bois',
        texte: 'Hôtels particuliers et villas entourent le parc de la **Folie Saint-James**. Une maison sur plusieurs niveaux multiplie les zones d’ombre : lingerie au sous-sol, salon d’apparat peu utilisé, chambre du dernier étage. Les larves de mites préfèrent la partie du tapis que **personne ne foule**, sous la commode ou le long du mur. Avant tout traitement, nous relevons les bords de chaque tapis et nous regardons les tentures par l’envers, à hauteur de plinthe, là où la soie s’abîme en silence.',
        photo: photoVille('neuilly-sur-seine', 'folie-saint-james.jpg', 'Le pavillon de la folie Saint-James à Neuilly-sur-Seine', 'La **Folie Saint-James** : dans les grandes demeures du quartier, les mites s’en prennent d’abord aux tapis sous les meubles.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Folie_Saint-James,_Neuilly-sur-Seine.jpg'),
      },
      {
        nom: 'L’avenue Charles-de-Gaulle et le quartier du Pont',
        texte: 'De la porte Maillot au **pont de Neuilly**, l’avenue aligne bureaux, commerces et logements. Dans les entreprises, la moquette et les fauteuils de réunion en laine sont exposés, tout comme la cuisine d’étage avec ses biscuits entamés. Dans les appartements, le double vitrage et le chauffage maintiennent une chaleur égale toute l’année, et la **mite alimentaire** continue de s’y reproduire en plein hiver. Nous intervenons ici tôt le matin ou en soirée.',
        photo: photoVille('neuilly-sur-seine', 'avenue-charles-de-gaulle.jpg', 'L’avenue Charles-de-Gaulle à Neuilly-sur-Seine en travaux, avec La Défense au fond', 'L’**avenue Charles-de-Gaulle** : bureaux et logements s’y mêlent, et les mites profitent des moquettes comme des cuisines d’étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Charles_Gaulle_-_Neuilly-sur-Seine_(FR92)_-_2023-07-01_-_1.jpg'),
      },
      {
        nom: 'Les Sablons, le marché et l’avenue du Roule',
        texte: 'C’est le secteur le plus recherché pour ses commerces de bouche et sa **place du Marché**. On y achète au poids noix, amandes, figues et abricots secs, c’est le menu favori de la pyrale. Le sachet en papier du marché n’est qu’un emballage de transport : laissé dans une corbeille sur la table, il ne retient aucune larve. Quand une infestation démarre, nous contrôlons la coupe à fruits secs, les bocaux décoratifs et les paquets cadeaux avant le placard principal.',
        photo: photoVille('neuilly-sur-seine', 'rue-parmentier.jpg', 'Immeubles de la rue Parmentier à Neuilly-sur-Seine', 'Des immeubles de la **rue Parmentier** : au retour du marché, les fruits secs doivent quitter leur sachet pour un bocal fermé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Parmentier_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
      {
        nom: 'L’île de la Jatte',
        texte: 'Ancien secteur industriel devenu résidentiel, l’**île de la Jatte** offre des appartements ouverts sur la Seine et ses arbres. Les fenêtres y restent ouvertes l’été, et des papillons du dehors entrent le soir : la confusion est facile. Un papillon attiré par la lampe du salon et venu du jardin n’a rien à voir avec vos lainages. Nous demandons une photo avant tout déplacement, car le mauvais diagnostic coûte ici plus cher que la visite.',
        photo: photoVille('neuilly-sur-seine', 'temple-amour.jpg', 'Le temple de l’Amour à la pointe de l’île de la Jatte, Neuilly-sur-Seine', 'Le **temple de l’Amour**, sur l’île de la Jatte : tous les papillons qui entrent par la fenêtre ne sont pas des mites.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Temple_de_l%27Amour,_%C3%AEle_de_la_Jatte,_Neuilly-sur-Seine_1.jpg'),
      },
      {
        nom: 'Le Parc, Charles-Laffitte et le boulevard Bineau',
        texte: 'Au nord, vers Levallois, les grands immeubles du **boulevard Bineau** ont des caves, des chambres de service et des halls garnis de tapis. Une ancienne chambre de bonne transformée en débarras est un cas d’école : vêtements d’enfants gardés pour plus tard, couvertures, malle de voyage. Les mites s’y multiplient à l’abri des regards et redescendent par l’escalier de service. Nous incluons ces pièces dans le devis dès le premier échange.',
        photo: photoVille('neuilly-sur-seine', 'boulevard-bineau.jpg', 'Immeubles et arbres du boulevard Bineau à Neuilly-sur-Seine', 'Le **boulevard Bineau** : la chambre de service devenue débarras est l’un des refuges favoris des mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Boulevard_Bineau_-_Neuilly-sur-Seine_(FR92)_-_2023-04-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Neuilly-sur-Seine : le papillon, la dépouille, le dégât',
    intro: 'Un expert regarde trois choses : le dessin de l’aile, la pièce de la maison et la matière abîmée. Vous pouvez faire de même avec ces images, puis nous écrire sur WhatsApp pour confirmation.',
    items: [
      {
        nom: 'La pyrale, celle de l’office et de la cuisine',
        texte: 'Une aile coupée en deux : l’avant **pâle**, l’arrière d’un **brun cuivré**. Elle se repose à la verticale, sur une porte laquée ou un mur clair, où elle se remarque bien. C’est la femelle qui inquiète, avec une ponte pouvant atteindre **300 œufs**. Repérez le meuble au-dessus duquel elle se tient plusieurs soirs de suite : il est le premier à ouvrir.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, moitié pâle, moitié cuivrée : posée près de l’office, elle désigne le meuble à ouvrir.' },
      },
      {
        nom: 'La pyrale à la loupe, une fois morte',
        texte: 'Trouvée dans une coupe, une vitrine ou un lustre, elle a perdu son éclat mais garde son **contraste**. Conservez-la dans une petite boîte plutôt que de la jeter : elle nous permet d’identifier l’espèce sans attendre. Autour, inspectez les boîtes de chocolats et les sachets de thé, la soie des larves y dessine un voile gris.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** en gros plan : gardée dans une boîte, elle suffit à confirmer l’espèce.' },
      },
      {
        nom: 'La teigne dorée des dressings',
        texte: 'Un éclat **jaune paille**, moins d’un centimètre, une course sur le côté dès que la lumière s’allume. On l’aperçoit en déplaçant une housse ou en ouvrant un tiroir à cachemires. Elle ne vole presque pas vers vous et ne s’approche d’aucune lampe. Une femelle laisse quarante à cinquante œufs, collés dans l’épaisseur de la maille.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : moins d’un centimètre, un reflet paille, et une fuite immédiate vers l’ombre.' },
      },
      {
        nom: 'Une étoffe rongée, vue de près',
        texte: 'Sur un tapis, le velours manque par **plaques** et la trame apparaît. Sur une fourrure, les poils se détachent par touffes quand on souffle dessus. Sur un costume, de petits trous nets se suivent le long d’un revers. Partout, des **grains** de la teinte du tissu et des tubes soyeux trahissent les larves de mites.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage clair entamé** : les surfaces rasées et les grains sombres distinguent la mite d’une usure ordinaire.' },
      },
    ],
  },
  local: {
    titre: 'Grands volumes, longues absences : ce qui favorise les mites à Neuilly',
    paras: [
      'Les mites n’ont pas besoin de désordre, elles ont besoin de **tranquillité**. Un appartement tenu avec soin peut très bien en héberger si certaines pièces ne sont ouvertes que pour y passer un chiffon. La poussière que l’on voit est enlevée, le dessous de la commode Louis XV jamais. L’insecte vit exactement à cet endroit, sur la bande de tapis que ni le pied ni l’aspirateur ne touchent.',
      'Les **absences** jouent aussi. Un mois d’été hors de la ville, volets baissés, chauffage coupé ou non, et la maison appartient aux larves. Les signes restent discrets : une mue sur une étagère, un fil au creux d’un coussin. Au retour, on range la valise de laine à côté des autres vêtements et l’on offre de nouvelles réserves à la colonie. Le bon réflexe consiste à faire le tour des armoires **avant** le départ, et pas après.',
      'Il y a ensuite la circulation des objets. Un tapis revient de restauration, un manteau ancien arrive d’une succession, un fauteuil est acheté en salle des ventes. Chaque pièce **ancienne en matière animale** peut transporter œufs et larves sans trace visible à l’œil nu. Une quarantaine sous housse étanche, le temps d’un examen, évite d’introduire dans un salon ce qui dormait dans un garde-meuble.',
      'Enfin, l’alimentation. Les cadeaux gourmands de fin d’année, les pistaches de l’apéritif et le sac de graines destiné aux mésanges de la terrasse s’empilent dans l’office. Les **farines grossières**, les fruits à coque et le chocolat y sont les plus visités. Dès qu’un paquet est touché, la pyrale circule dans toute la pièce, y compris dans des boîtes que l’on croyait bien fermées. Un traitement limité à une étagère ne l’arrête pas.',
    ],
  },
  intervention: {
    titre: 'Notre traitement des mites à Neuilly-sur-Seine (92200), du salon à la cave',
    etapes: [
      { t: 'Le premier échange', x: 'Pour préparer le traitement, il nous faut quelques photographies, la surface, la liste des pièces textiles auxquelles vous tenez. Une seule pièce à traiter : **dès 120 € TTC**. Un appartement familial, une villa ou des bureaux : devis détaillé et gratuit. Les repères figurent dans nos [tarifs contre les mites](/tarifs/mites).' },
      { t: 'La visite et le classement', x: 'Le technicien parcourt les pièces à la lampe, retourne, soulève, ouvre. Chaque objet reçoit une étiquette simple : sain, à surveiller, atteint. Rien n’est déplacé d’une pièce à l’autre pendant cette phase, pour ne pas transporter les larves.' },
      { t: 'Le soin adapté à chaque matière', x: 'Tapis et sièges : aspiration minutieuse puis **vapeur sèche** après essai. Fourrures, soies, cachemires : **froid** prolongé ou pressing. Meubles de cuisine : nettoyage des angles et des perçages. Plinthes et dessous de meubles fixes : **insecticide ciblé** si l’étendue l’exige. Textiles, lits et aliments n’en reçoivent jamais.' },
      { t: 'La remise en place et le contrôle', x: 'Nous vous indiquons l’ordre dans lequel regarnir les armoires et nous plaçons des **pièges à phéromones** par espèce. Leur relevé, quelques semaines plus tard, dit si la population a disparu. L’élimination est couverte un an, avec retour de l’équipe si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Neuilly-sur-Seine (92200) : cinq demandes auxquelles nous savons répondre',
    cas: [
      { t: 'Le manteau de fourrure hérité', x: 'Situation type : une pelisse de famille, gardée dans sa housse d’origine, perd ses poils quand on la sort. Nous l’isolons aussitôt, puis le traitement commence par la penderie qui l’abritait. Selon l’état du cuir, le froid prolongé est envisagé, ou l’avis d’un fourreur. La housse en tissu, elle, est remplacée.' },
      { t: 'Le retour de vacances', x: 'Imaginons un retour fin août : des papillons dorés dans le couloir, un tapis éclairci sous le canapé. L’absence a laissé le champ libre. Le traitement porte d’abord sur le tapis, puis sur les rideaux qui le touchent, enfin sur les armoires de la même pièce. Les bagages restent fermés dans l’entrée jusqu’à la fin.' },
      { t: 'Le salon où l’on ne va jamais', x: 'Un piano, des fauteuils, un tapis : l’insecte aime le **feutre** autant que la laine. Un feutre d’instrument ne se traite ni à la vapeur ni au pulvérisateur, nous vous orientons vers votre accordeur pour cette partie. Le reste de la pièce est à nous : sol, sièges, dessous de meubles.' },
      { t: 'Les papillons de l’office', x: 'Tout est rangé, étiqueté, et des adultes volent quand même chaque soir. Le foyer est parfois un présent oublié : coffret de thés, calisson, mélange de noix. Nous ouvrons l’ensemble sur une table claire, nous éliminons les denrées touchées et nous assainissons étagères et angles.' },
      { t: 'La cave à deux usages', x: 'D’un côté le vin, de l’autre les tapis roulés. Les bouteilles ne craignent rien, les tapis si. Nous les contrôlons à plat, sur une bâche, plutôt que de les remonter dans l’appartement. Ceux qui peuvent être sauvés partent au nettoyage, les autres en déchetterie, sous emballage fermé.' },
    ],
  },
  quiPaie: {
    titre: 'Mites et responsabilités à Neuilly-sur-Seine : occupant, bailleur, copropriété',
    paras: [
      'Vous êtes chez vous et l’infestation vient d’un vêtement ou d’une boîte de biscuits : le traitement est à **votre charge**, que vous soyez propriétaire occupant ou locataire. Une location meublée appelle une nuance, car tapis, rideaux et fauteuils appartiennent au bailleur. Relisez l’inventaire signé à l’entrée, il dira dans quel état ces pièces vous ont été confiées.',
      'Un bailleur ne peut pas louer un logement déjà infesté. Le texte de référence est l’**article 6 de la loi du 6 juillet 1989**, complété par les critères de décence publiés sur service-public.fr. Le locataire qui découvre des larves dans la moquette fournie ou les rideaux en place a intérêt à le signaler immédiatement, par un écrit qui garde une date.',
      'Le tapis du grand escalier, la loge, les couloirs du sous-sol sont l’affaire de la **copropriété**. Le syndic commande l’intervention et la dépense de désinsectisation des parties communes peut être répercutée dans les charges récupérables. Nous adressons alors un seul rapport au syndic, et un document distinct à chaque appartement traité. À lire : [le partage des frais expliqué](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien facturez-vous un traitement contre les mites à Neuilly-sur-Seine ?', a: 'Le tarif d’une pièce unique débute à **120 € TTC**. Pour plusieurs chambres, un salon avec tapis ou une villa, le devis est gratuit et tient compte des textiles à protéger. Les explications sont dans la rubrique [tarifs mites](/tarifs/mites).' },
    { q: 'Mon tapis d’Orient a des zones dégarnies : mites ou usure ?', a: 'L’usure suit les pas, au milieu. Les mites font l’inverse : elles dégarnissent les bords et les parties cachées sous un meuble. Retournez un coin et cherchez des tubes de soie ou des grains colorés. Sur WhatsApp, une photo de l’endroit et une de l’envers nous suffisent.' },
    { q: 'Pouvez-vous traiter un tapis de valeur sans l’abîmer ?', a: 'Nous procédons par étapes : aspiration sur les deux faces, essai de vapeur sur un angle, puis choix entre vapeur et froid. Si les teintures dégorgent ou si le tapis est fragile, nous le disons et nous vous conseillons un restaurateur. Aucun insecticide n’est pulvérisé sur la pièce elle-même.' },
    { q: 'Que faire de mes armoires avant de quitter Neuilly pour l’été ?', a: 'Faites nettoyer les lainages, fermez-les sous housse étanche, aspirez sous les meubles et videz la corbeille à fruits secs. Retirez aussi les fleurs séchées. Une heure de préparation en juin épargne des semaines de recherche en septembre.' },
    { q: 'Ma chambre de service sert de débarras : dois-je m’en inquiéter ?', a: 'Oui, si elle contient de la laine, des plumes ou du cuir. Peu visitée et sombre, elle réunit ce que les larves apprécient. Montez-y avec une lampe, ouvrez les malles, regardez sous les cartons. En cas de doute, mentionnez-la lors du devis pour qu’elle soit contrôlée.' },
    { q: 'Travaillez-vous avec les gardiens et les intendants d’immeuble à Neuilly ?', a: 'Bien sûr. Vous pouvez nous donner le nom de la personne qui ouvrira et nous convenons avec elle de l’heure et de l’accès. Le compte rendu vous est adressé, à vous seul, sauf si vous demandez une copie pour le syndic.' },
    { q: 'Puis-je demander une venue discrète, sans véhicule marqué ?', a: 'Oui, il suffit de le préciser au téléphone : nous venons alors avec un véhicule banalisé. Les mites touchent des logements parfaitement entretenus, mais nous comprenons que vous préfériez ne pas en parler aux voisins.' },
    { q: 'Je vis face au bois de Boulogne : les papillons du soir sont-ils des mites ?', a: 'Pas forcément. Beaux ou ternes, ceux qui foncent sur les lampes et viennent de la fenêtre sont des espèces d’extérieur. La mite des vêtements, elle, fuit l’ampoule. Celle des aliments naît dans la cuisine et y reste. Photographiez l’aile de près avant de conclure.' },
    { q: 'J’ai acheté un fauteuil ancien : comment vérifier qu’il n’est pas infesté ?', a: 'Laissez-le dans l’entrée, sous une bâche. Passez une lampe sous l’assise, dans les plis du dossier, sur la toile de fond. Fils, mues, poussière granuleuse : ne l’installez pas au salon. Une vapeur sèche avant son entrée est une bonne précaution.' },
    { q: 'Les mites s’attaquent-elles à la soie des rideaux ?', a: 'Oui, la soie fait partie des matières que les larves consomment, comme la laine et la fourrure. Elles se tiennent dans l’ourlet et derrière le pli, près du sol. Secouez les rideaux à l’extérieur puis aspirez l’ourlet ; si des trous sont visibles, faites contrôler toute la pièce.' },
    { q: 'Un dressing entièrement en cèdre est-il protégé ?', a: 'N’y comptez pas. Les entomologistes du Kentucky notent que les meubles en cèdre repoussent rarement les mites de façon efficace. L’étanchéité et la propreté des vêtements valent mieux que l’essence du bois. Un dressing en cèdre s’inspecte donc comme un autre.' },
    { q: 'Comment les mites alimentaires entrent-elles dans une boîte de chocolats fermée ?', a: 'Une larve jeune est minuscule et profite d’un rabat ou d’un pli du film. L’aliment peut aussi avoir été contaminé avant de vous être offert. Fils gris sur les bouchées, petits trous, poudre au fond : jetez la boîte et contrôlez celles du dessus et du dessous.' },
    { q: 'Le thé et les épices sont-ils vraiment concernés ?', a: 'Oui, ils figurent parmi les denrées où la pyrale peut se développer, avec le café, le cacao et les fruits à coque. Ce sont surtout les sachets gardés depuis longtemps qui posent problème. Transvasez dans du métal ou du verre, avec un vrai joint.' },
    { q: 'Un seul papillon dans la cuisine mérite-t-il un appel ?', a: 'Pas nécessairement. Ouvrez vos paquets, regardez les angles du plafond et attendez quelques jours. Si un deuxième apparaît, ou si vous trouvez de la soie, envoyez-nous une image : la réponse est gratuite et vous évite de laisser passer une génération.' },
    { q: 'Mes enfants ont mangé des biscuits où il y avait des vers : que risquent-ils ?', a: 'Ces larves ne transmettent pas de maladie connue. Le dégoût est le principal effet. Jetez le paquet, surveillez les enfants par prudence et parlez-en au pharmacien ou au médecin s’ils ont un terrain allergique ou le moindre symptôme.' },
    { q: 'Peut-on utiliser les anciennes boules à mites retrouvées dans une malle ?', a: 'Non. Celles qui contiennent du paradichlorobenzène ne sont plus autorisées comme biocide dans l’Union depuis 2008. Fermez-les dans un sachet, apportez-les en déchetterie et aérez la malle. Elles n’auraient de toute façon rien réglé.' },
    { q: 'Combien de temps dure une intervention dans un grand appartement ?', a: 'Tout dépend du nombre de pièces et de tapis. La recherche est l’étape la plus longue, et elle ne se raccourcit pas. Le devis vous donne une estimation, et nous pouvons répartir le traitement sur deux rendez-vous si la vie de la maison le demande.' },
    { q: 'Devrai-je jeter mes vêtements atteints ?', a: 'Rarement. Une fois les larves tuées par le lavage, le pressing ou le froid, un trou se reprise et un stoppeur fait des merveilles sur un costume. Seules les pièces rasées sur une grande surface sont perdues. La décision vous appartient toujours.' },
    { q: 'Intervenez-vous dans les villes qui touchent Neuilly-sur-Seine ?', a: 'Oui. Voyez nos pages pour les [mites à Levallois-Perret](/mites/levallois-perret), à [Courbevoie](/mites/courbevoie) et à [Puteaux](/mites/puteaux), ainsi que pour les arrondissements voisins, le [16e](/mites/paris-16) et le [17e](/mites/paris-17).' },
    { q: 'Qui aura-t-on au téléphone et que faut-il préparer ?', a: 'Une personne de l’équipe, au **07 68 07 72 19**. Préparez l’étage, le code d’accès ou le contact du gardien, le nombre de pièces et la liste des tapis et fourrures. Les images peuvent suivre par WhatsApp, avant ou après l’appel.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Neuilly-sur-Seine', 'quartiers, bois de Boulogne, île de la Jatte, avenue Charles-de-Gaulle'),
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
      titre: 'Mites à Neuilly-sur-Seine (92200) : sept repères pour décider vite',
      points: [
        '**Tapis, fourrures, soies, cachemires** : les cibles de la mite des vêtements, à contrôler en premier.',
        '**Thés, chocolats, fruits secs** : les réserves où la mite alimentaire passe inaperçue.',
        '**Inventaire pièce par pièce** avant tout traitement, chambres de service et caves comprises.',
        '**Dès 120 € TTC** pour une pièce, devis offert pour un appartement ou une villa ([grille de prix](/tarifs/mites)).',
        '**Vapeur sèche ou froid** pour les belles matières, insecticide réservé aux fentes.',
        '**Venue discrète**, à l’heure choisie, sans supplément le soir ni le dimanche.',
        '**Un an de garantie** et une réponse 7j/7 en cas d’urgence.',
      ],
    },
    barometre: 'Nous n’avançons aucune donnée sans son origine : recensement, université du Kentucky, institution patrimoniale britannique pour le froid. Et si le doute porte sur l’espèce, commencez par [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Une bête inconnue sur un tapis ou dans une vitrine ? Notre page [identifier un nuisible](/identifier-nuisible) aide à écarter les faux coupables avant de réserver une visite.',
    methodes: {
      titre: 'Élimination des mites : la méthode pour chaque matière, du cachemire à l’office',
      intro: 'La valeur d’un objet change la façon de le soigner, pas l’objectif. Un bon traitement ne laisse aucun œuf et ne fait souffrir aucune fibre.',
      items: [
        { t: 'L’aspiration de précision', x: 'Brosse douce pour les velours, embout fin pour les franges et les galons. Elle retire la matière vivante et prépare tous les autres soins. Nous la faisons aussi derrière les cadres et sous les commodes.' },
        { t: 'La vapeur sèche', x: 'Efficace sur les sièges capitonnés, les moquettes et les meubles de cuisine. Une laine feutrée ou une soie moirée peuvent réagir à la chaleur : l’essai préalable, à l’abri des regards, n’est jamais négociable.' },
        { t: 'Le froid prolongé', x: 'La voie retenue pour les pièces que l’on ne veut ni mouiller ni chauffer. English Heritage recommande au moins deux semaines entre −18 et −20 °C pour ses propres textiles, en emballage scellé.' },
        { t: 'L’insecticide en points précis', x: 'Appliqué au ras des plinthes, sous un meuble encastré, dans un perçage. Le technicien détaille le produit, la zone et le temps d’aération. Il s’en passe quand la mécanique et la température suffisent.' },
        { t: 'Les pièges, comme témoins', x: 'Posés dans le dressing, le salon et l’office, ils ne capturent que des mâles. Leur silence confirme la fin de l’épisode ; une capture isolée nous dit dans quelle pièce regarder encore.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation à Neuilly-sur-Seine qui prend soin de vos intérieurs',
      items: [
        { t: 'Un regard sur les matières', x: 'Laine, soie, plume, cuir, feutre : la bonne technique dépend de la fibre, et nous la vérifions avant d’agir.' },
        { t: 'Un devis sans surprise', x: 'Pièces et textiles sont listés noir sur blanc. Un créneau du soir ou du dimanche n’ajoute rien.' },
        { t: 'Des horaires souples', x: 'Avant le bureau, après le dîner, pendant votre absence avec le gardien : c’est vous qui choisissez.' },
        { t: 'Une réelle discrétion', x: 'Camionnette sans marquage sur simple demande et compte rendu adressé à la seule personne désignée.' },
        { t: 'Une équipe certifiée', x: 'Chaque technicien détient le Certibiocide, exigé pour employer des produits professionnels.' },
        { t: 'Un engagement dans la durée', x: 'Garantie d’un an, conseils pour la prochaine absence, attestation pour le bailleur ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Vous attendez notre venue à Neuilly ? Protégez d’abord ce qui a de la valeur',
      faire: [
        'Mettre les **pièces saines les plus précieuses** sous housse étanche, à part.',
        'Photographier l’**état des tapis**, bords et envers compris.',
        'Noter les objets **arrivés récemment** : achats, héritages, retours de garde-meuble.',
        'Baisser le chauffage des **chambres inoccupées**.',
        'Regrouper thés, chocolats et fruits secs sur une **table claire** pour l’examen.',
      ],
      eviter: [
        'Rouler un tapis atteint pour le ranger dans une **autre pièce**.',
        'Confier un manteau infesté **sans prévenir** le teinturier.',
        'Brosser une fourrure abîmée dans le **dressing**.',
        'Employer une **bombe du commerce** sur de la soie ou un siège ancien.',
        'Jeter le **papillon mort** qui permettrait de reconnaître l’espèce.',
      ],
      note: 'Le ravageur laisse des mues velues et aucun fil de soie ? Notre dossier sur [l’anthrène des tapis](/blog/anthrenes-origine-traitement) décrit cet autre amateur de belles laines.',
    },
    tarifsIntro: 'Le coût d’un traitement anti-mites à Neuilly tient surtout au nombre de pièces et de tapis à traiter. Une penderie isolée reste au tarif de base ; une villa sur trois niveaux fait l’objet d’un devis ligne par ligne.',
    garantie: {
      titre: 'Une garantie d’un an pour vos textiles et votre cuisine',
      paras: [
        'Nous vous laissons un document qui décrit l’état constaté de chaque pièce le jour du traitement. C’est la référence : si un tapis noté sain présente des larves trois mois plus tard, la comparaison est immédiate et la garantie s’applique.',
        'Nous revenons alors examiner la pièce concernée et celles qui la jouxtent, et nous traitons de nouveau si besoin. Seule réserve : une pièce infestée apportée de l’extérieur après notre passage constitue un nouveau départ. D’où l’intérêt de nous montrer les achats anciens avant de les installer.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et maisons de décoration à Neuilly-sur-Seine : les mites côté professionnels',
      intro: 'Une clientèle exigeante remarque un trou dans un plaid ou un papillon au buffet. Nous planifions la visite aux heures creuses et tenons un dossier par site.',
      items: [
        { t: 'Hôtellerie', x: 'Têtes de lit garnies, plaids en laine, moquettes de couloir : contrôle par étage, vapeur entre deux occupations, vérification de la lingerie.' },
        { t: 'Décorateurs, tapissiers, antiquaires', x: 'Le stock mélange des origines différentes. Nous mettons en place une zone d’attente pour les arrivages et traitons les pièces suspectes à part.' },
        { t: 'Traiteurs et épiceries fines', x: 'Fruits secs, cacao, farines : la maîtrise des nuisibles relève du règlement (CE) n° 852/2004. Inspection de la réserve, traitement des fentes, pièges relevés et consignés.' },
        { t: 'Cabinets et sièges sociaux', x: 'Salles de réunion capitonnées, vestiaire, cuisine d’étage : traitement hors présence du personnel et attestation remise aux services généraux.' },
      ],
    },
    prevention: {
      titre: 'Vivre sans mites à Neuilly : cinq règles pour les pièces que l’on ouvre peu',
      items: [
        { t: 'Un tour de maison par saison', x: 'Quatre fois par an, chaque pièce est ouverte, éclairée et aspirée sous les meubles, même le salon d’apparat.' },
        { t: 'Tourner les tapis', x: 'Un demi-tour tous les six mois expose à la lumière la partie cachée. Les larves perdent leur abri.' },
        { t: 'Isoler les nouveaux venus', x: 'Tout objet ancien passe d’abord par une housse, une lampe et une quinzaine de jours d’observation.' },
        { t: 'Confier les beaux lainages au nettoyage', x: 'Au moins une fois avant l’été, puis housse fermée. Une étoffe sans trace de transpiration attire moins.' },
        { t: 'Dater les gourmandises', x: 'Une étiquette avec le mois d’ouverture sur chaque bocal : ce qui dépasse la saison est mangé ou donné, pas oublié.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Neuilly-sur-Seine (92200) : protéger une pièce menacée',
      paras: [
        'Quand des larves sont actives sur un tapis de prix ou dans la fourrure que l’on doit porter samedi, chaque journée compte. Nous traitons ces appels en **urgence**, y compris un dimanche ou un soir de fête, au tarif ordinaire.',
        'Le **07 68 07 72 19** vous met en relation avec un **exterminateur** qui vous explique comment isoler la pièce sans propager les larves, puis organise la visite depuis Saint-Maurice. Vous n’avez rien à déplacer avant son arrivée.',
      ],
    },
    mairieNote: 'Une penderie ou une office infestée reste une affaire privée, dans laquelle les services de la **mairie** de Neuilly-sur-Seine n’interviennent pas. Le **syndic** est à prévenir pour les tapis d’escalier et les caves, le **bailleur** pour un défaut présent à l’entrée. Le service d’hygiène intervient en dernier recours, en cas d’insalubrité.',
  },
}

export default fiche
