// Mites à Verneuil-sur-Seine (25/12/2026). Angle : la médiathèque. On traite le logement comme un fonds de médiathèque : chaque chose reçoit une cote (pièce, meuble, étagère), on contrôle les retours de prêt, on désherbe les rayons, on ferme la réserve.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/verneuil-sur-seine.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78642', 'Verneuil-sur-Seine')
const INSEE = { label: 'Insee, comparateur de territoires, Verneuil-sur-Seine (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78642' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dans une médiathèque, on retrouve un titre parmi des milliers grâce à sa cote. Chez vous, à Verneuil-sur-Seine, les mites occupent elles aussi une adresse précise : cuisine, meuble de gauche, deuxième étagère, paquet du fond. Nous établissons cette cote, nous retirons l’exemplaire abîmé et nous traitons le rayon, pas la bibliothèque entière.',
  societe: {
    titre: 'Société de désinsectisation à Verneuil-sur-Seine (78480) : donner une cote au foyer de mites',
    paras: [
      '« J’en ai partout » : c’est ainsi que l’on décrit une infestation, et c’est rarement exact. Les adultes se dispersent, les larves restent près de ce qu’elles mangent. Le métier d’une **société de désinsectisation** consiste donc à passer du « partout » à une ligne d’adresse. Une fois la cote connue, le **traitement** devient court, ciblé, et l’on sait à quoi s’attendre.',
      'Le catalogue tient en deux sections. **Section alimentaire** : farines grossières, fruits secs, légumineuses, chocolat, thé, croquettes, graines, tout ce que visite la pyrale des fruits secs. **Section textile** : laine, soie, plume, fourrure, feutre, cuir, domaine réservé de la mite des vêtements. À Verneuil-sur-Seine, **36,6 %** des résidences principales ont cinq pièces ou plus (Insee, 2023), ce qui laisse de la place pour bien des rayonnages.',
      'Les techniciens **Certibiocide** arrivent de Saint-Maurice, du lundi au dimanche. D’autres sections existent chez nous : les rongeurs, avec la [dératisation à Verneuil-sur-Seine](/deratisation/verneuil-sur-seine), et les insectes piqueurs du lit, avec les [punaises de lit à Verneuil-sur-Seine](/punaises-de-lit/verneuil-sur-seine). Les mites ne figurent dans aucune des deux.',
    ],
  },
  chiffres: [
    { valeur: '33 %', texte: 'du territoire est bâti, le reste se partage entre cultures, forêt et étangs : à Verneuil, le jardin, le garage et l’abri ajoutent des rayons à la maison.', source: wiki('Verneuil-sur-Seine', 'occupation des sols') },
    { valeur: '40,7 %', texte: 'des résidences principales datent de 1971 à 1990 : assez pour avoir constitué, étagère après étagère, un fonds ancien de provisions et de lainages.', source: INSEE },
    { valeur: '−18 °C', texte: 'pendant quatre jours : la mise au froid conseillée pour un petit sac de graines suspect.', source: UKY_612 },
    { valeur: '40 à 50 œufs', texte: 'par mite des vêtements femelle, déposés à même la fibre : un exemplaire oublié peut infester toute une étagère.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Verneuil-sur-Seine : le plan de classement, secteur par secteur',
    intro: 'Entre la Seine, la forêt et la route départementale, la ville a ses rayons bien distincts. À chacun, nous associons les cotes à vérifier en premier.',
    zones: [
      {
        nom: 'Le centre et la médiathèque',
        texte: 'Autour de la **médiathèque**, logements, commerces et équipements voisinent. Dans un appartement, une seule colonne de placard regroupe parfois l’épicerie, les torchons et les sacs réutilisables. La cote à examiner ? Le haut, où l’on range ce qui sert le moins. Un sachet d’amandes y vieillit sans témoin, et les larves de la **mite alimentaire** n’ont plus que quelques centimètres à parcourir pour tisser au plafond.',
        photo: photoVille('verneuil-sur-seine', 'mediatheque.jpg', 'La façade de la médiathèque de Verneuil-sur-Seine', 'La **médiathèque de Verneuil** : comme un livre, un foyer de mites se retrouve grâce à une adresse exacte.', 'Comverneuil', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:M%C3%A9diath%C3%A8que_de_Verneuil-sur-Seine.jpg'),
      },
      {
        nom: 'Le Champclos et les demeures anciennes',
        texte: 'Un **manoir**, un parc, des bâtiments d’un autre âge : ce coin de Verneuil rappelle que certaines maisons ont un fonds patrimonial. Tapis noués, chaises garnies, robes dans une malle, voilà des volumes rares pour la **mite des vêtements**. Leur cote est simple à deviner : là où la lumière n’entre pas et où l’on ne déplace rien. Nous les manipulons avec précaution, nous notons leur état, puis nous nettoyons leur emplacement.',
        photo: photoVille('verneuil-sur-seine', 'champclos.jpg', 'Le manoir du Champclos dans son parc à Verneuil-sur-Seine', 'Le **manoir du Champclos** : dans une maison ancienne, tapis et malles forment une réserve que les mites consultent sans permission.', 'Cathy78480', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Manoir_du_Champclos.JPG'),
      },
      {
        nom: 'Le Talweg et les rues pavillonnaires',
        texte: 'Des **maisons individuelles** entourent les jardins du Talweg. Un pavillon a l’avantage d’offrir une pièce à chaque usage et l’inconvénient d’en offrir une à chaque oubli. Nous dressons la liste : cellier, buanderie, garage, combles, abri. À côté de chaque nom, une question : aliment sec, ou fibre animale ? Les pièces qui répondent « les deux » passent en tête, car elles peuvent loger les deux espèces.',
        photo: photoVille('verneuil-sur-seine', 'talweg.jpg', 'Les jardins du Talweg à Verneuil-sur-Seine', 'Les **jardins du Talweg** : dans les pavillons proches, le garage mérite sa propre cote au moment de l’inspection.', 'Comverneuil', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Talweg.jpg'),
      },
      {
        nom: 'Les étangs et l’île de loisirs',
        texte: 'Les plans d’eau du **Val-de-Seine** occupent d’anciennes sablières. Qui dit loisirs dit matériel : panier de pique-nique, plaids, duvets, gilets, sacs à dos. Si vous rangez tout cela en septembre sans rien vider, un reste de fruits secs peut côtoyer une couverture de laine jusqu’au printemps. Cote : garage, caisse « été ». Nous l’ouvrons systématiquement lorsque l’origine des papillons reste introuvable en cuisine.',
        photo: photoVille('verneuil-sur-seine', 'base-loisirs.jpg', 'Un étang de l’île de loisirs du Val-de-Seine à Verneuil', 'L’**île de loisirs** : un panier de pique-nique rangé avec ses restes peut devenir un foyer de mites.', 'frederic masson', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Base_loisirs_verneuil.jpg'),
      },
      {
        nom: 'La gare des Clairières, la forêt et les immeubles',
        texte: 'À l’ouest, la **gare des Clairières** touche la forêt régionale. La commune compte aussi des résidences collectives. Une cave y ressemble à sa voisine : une porte, un cadenas, des cartons. Pour un tapis descendu là, l’étiquette est vite perdue. Donnez-lui une date et un nom, et remontez-le au moins une fois par an pour l’examiner. Si les larves l’ont précédé, nous traitons le box et prévenons le gestionnaire avec votre accord.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Verneuil-sur-Seine : quatre notices illustrées',
    intro: 'Une bonne notice dit l’essentiel : à quoi l’insecte ressemble, où il se trouve, ce qu’il abîme. Voici celles des deux mites et de leurs traces.',
    items: [
      {
        nom: 'Notice 1. Pyrale des fruits secs, vivante',
        texte: '**Signalement** : ailes gris clair vers la tête, cuivrées à l’autre bout. **Emplacement** : cuisine, cellier, garage. **Particularité** : l’adulte ne détruit rien, il assure la suite, avec **100 à 300 œufs** par femelle. **À rapprocher de** : un paquet ouvert depuis longtemps, une boîte de thé, un sac de croquettes.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs**, notice alimentaire : deux couleurs d’aile, une source toujours sèche.' },
      },
      {
        nom: 'Notice 2. Pyrale des fruits secs, morte',
        texte: '**Signalement** : le même dessin, en plus terne. **Emplacement** : rebord de fenêtre, fond de boîte, plafonnier. **Ce qu’elle apprend** : l’espèce, et rien d’autre. Pour l’adresse du foyer, fiez-vous aux **filaments** dans un aliment et aux larves **blanc sale ou rosées** qui en partent.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : à photographier avant de la jeter, elle vaut une fiche d’identité.' },
      },
      {
        nom: 'Notice 3. Mite des vêtements',
        texte: '**Signalement** : petit papillon **doré**, sept à dix millimètres. **Emplacement** : penderie, commode, dessous de tapis, toujours à l’écart du jour. **Particularité** : adulte, elle jeûne ; larve, elle dévore pendant un temps très variable, d’**un mois à deux ans**. **À rapprocher de** : un lainage rangé sans lavage.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, notice textile : une teinte unie et une préférence marquée pour l’ombre.' },
      },
      {
        nom: 'Notice 4. Textile endommagé',
        texte: '**État** : trous aux contours inégaux, duvet disparu, trame à nu. **Pièces jointes** : tubes de soie, crottes de la teinte de l’étoffe. **Zones** : col, revers, couture, ourlet. **À ne pas confondre** avec les dégâts de l’anthrène, dont la larve laisse des peaux velues et ne file pas.',
        photo: { ...PH_DEGATS, legende: 'Un **textile rongé**, notice de dégâts : la soie et les crottes désignent la mite des vêtements.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites profitent d’un logement mal classé, à Verneuil comme ailleurs',
    paras: [
      'Une bibliothèque pratique le **désherbage** : elle retire des rayons ce qui est abîmé, périmé, jamais emprunté. Une maison le fait plus rarement. Or les larves s’installent précisément dans ce fonds dormant. Plus de **la moitié** des ménages vernoliens occupent leur logement depuis dix ans ou davantage (Insee, 2023) : si vous en faites partie, commencez par ce qui n’a pas bougé depuis cinq ans.',
      'Vient la question des **prêts et retours**. Un siège auto recouvert d’une peau de mouton, une tente, un pull qui revient d’un cousin, un sac de farine partagé entre voisins : ces objets passent de maison en maison. Une médiathèque inspecte ce qu’on lui rend. Faites de même, à la lumière du jour, avant de remettre en rayon. Trente secondes d’attention évitent des mois de recherches.',
      'Troisième point, les **doublons**. Deux paquets de semoule ouverts, trois de riz, quatre boîtes de tisane : personne ne sait lequel est le plus ancien. L’insecte, lui, choisit celui qui reste au fond. Un exemplaire de chaque, dans un bocal daté, suffit au quotidien. Le reste demeure fermé, à part, et se contrôle avant d’être versé.',
      'Enfin, les **mauvais rayons**. Des croquettes sous l’évier, un manteau de laine à côté de la chaudière, des graines dans la penderie de l’entrée : les adresses se brouillent, la recherche s’allonge. La chaleur s’en mêle, puisque les larves de la mite des vêtements se développent au mieux vers **28 °C**. Remettre chaque matière dans sa section, c’est déjà préparer la réussite du traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Verneuil-sur-Seine (78480) : de la recherche au rayon propre',
    etapes: [
      { t: 'La demande de recherche', x: 'Décrivez ce que vous avez vu et joignez une image. Vous recevez un nom d’espèce et un coût, **à partir de 120 € TTC** lorsqu’une cuisine ou une penderie est seule touchée. Un pavillon complet ou un établissement reçoit un devis détaillé, gratuit ([liste des prix](/tarifs/mites)).' },
      { t: 'Le récolement', x: 'C’est ainsi que l’on nomme la vérification d’un fonds, pièce par pièce. Le technicien compare chaque rayon à ce qu’il devrait être : un grain qui coule, une laine sans fil, un angle de plafond net. Tout écart est marqué, jusqu’à obtenir l’adresse du foyer.' },
      { t: 'La restauration du rayon', x: 'Les denrées perdues sortent emballées, les textiles récupérables partent au lavage, au nettoyage ou au **froid**. L’étagère, vide, passe à l’**aspirateur**, puis à la **vapeur sèche**. Un **insecticide** peut être posé dans les perforations et les fentes ; il ne touche ni vêtement, ni matelas, ni nourriture.' },
      { t: 'La remise en service', x: 'Le rayon sec est regarni avec des contenants fermés. Des **pièges à phéromones** assurent la veille, et vous disposez d’un mode d’emploi simple. Une attestation est fournie sur demande. Pendant **un an**, la garantie prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Verneuil-sur-Seine (78480) : cinq fiches types',
    cas: [
      { t: 'Fiche « cuisine, étagère haute, pot de pignons »', x: 'Papillons depuis plusieurs semaines, toutes les farines déjà jetées. Dans cette fiche type, un petit pot de pignons de pin, acheté pour une recette, abrite la toile. Retrait du pot, vapeur sur l’étagère, traitement des perforations : le reste de la cuisine n’a pas besoin d’être vidé.' },
      { t: 'Fiche « chambre, commode, tiroir du bas »', x: 'Imaginons des gilets de naissance conservés dans du papier. Trois sont percés. Nous emballons le tiroir entier pour le froid, puis nous contrôlons l’arrière du meuble, où des fourreaux ont pu tomber. La commode est aspirée, les gilets sains reviennent dans une boîte étanche.' },
      { t: 'Fiche « garage, caisse des vacances »', x: 'Un duvet de plumes, un plaid, des barres de céréales : deux sections dans une seule caisse. Pour ce scénario, chaque objet part dans une direction différente, puis le sol et le mur derrière la caisse sont nettoyés et traités. La caisse suivante ne contiendra qu’une matière.' },
      { t: 'Fiche « salon, tapis, côté mur »', x: 'Sous la bibliothèque du salon, le tapis n’a jamais vu l’aspirateur. Les larves y ont suivi la bordure. Supposons que la laine tienne encore : deux faces aspirées, vapeur après essai, plinthe traitée. Le meuble reprend sa place sur un sol propre, avec un peu de jeu pour y passer l’embout.' },
      { t: 'Fiche « école ou centre de loisirs, placard d’atelier »', x: 'Feutrine, plumes, pâtes sèches, graines pour mosaïques : un placard d’activités manuelles nourrit aussi bien l’une que l’autre mite. Dans ce cas type, nous intervenons hors présence des enfants, avec aspiration et vapeur en priorité, et le matériel est reclassé en boîtes étiquetées.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Verneuil-sur-Seine : quel service réclamer, quel service payer ?',
    paras: [
      'Rangeons les cas par origine. **Origine : vos achats ou vos textiles.** Le traitement vous incombe en règle générale, que vous soyez propriétaire, locataire du parc privé ou, comme plus d’un ménage vernolien sur quatre (Insee, 2023), locataire d’un logement HLM.',
      '**Origine : l’état du logement à votre entrée.** La charge bascule vers le bailleur. Le logement loué doit être exempt de toute infestation d’espèces nuisibles et parasites, d’après l’article 6 de la loi du 6 juillet 1989, et cette absence conditionne aussi la décence. Constituez une petite archive : état des lieux, photos datées, copie du courrier.',
      '**Origine : un espace partagé.** Cave commune, combles, local de résidence : saisissez le **syndic** ou l’organisme gestionnaire, seul à pouvoir y faire intervenir une entreprise. La dépense peut rejoindre les charges récupérables. Pour les situations mixtes, notre article sur [les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne des exemples.',
    ],
  },
  faq: [
    { q: 'Comment trouver l’adresse exacte des mites dans une grande maison de Verneuil ?', a: 'Dressez une liste de pièces et, pour chacune, notez : papillon, larve, toile, trou, rien. Les **toiles** et les larves comptent plus que les papillons, qui volent. La pièce qui cumule deux indices est à fouiller en premier. Envoyez-nous la liste, elle sert de plan à la visite.' },
    { q: 'Combien coûte l’élimination des mites à Verneuil-sur-Seine ?', a: 'Une cuisine ou une penderie est traitée **dès 120 € TTC**. Au-delà, le devis gratuit tient compte des pièces, des tapis et des annexes. La page [tarifs du traitement anti-mites](/tarifs/mites) donne les critères.' },
    { q: 'Les mites des vêtements mangent-elles les livres ?', a: 'Les pages, non. Une reliure en **cuir** ou un signet de soie peuvent en revanche les intéresser, puisqu’il s’agit de matières animales. Si le papier lui-même est percé, un autre insecte est en cause. Une photo nous permet de vous orienter. Regardez aussi derrière la bibliothèque : un tapis de laine coincé sous le meuble les attire bien davantage que vos romans.' },
    { q: 'J’ai une parcelle aux jardins familiaux : puis-je garder ma récolte sèche dans la cabane ?', a: 'Haricots secs, noix et graines s’y conservent si le contenant ferme vraiment. Un sac de toile ou un cageot, non. Avant de rapporter la récolte en cuisine, versez-la sur un plateau clair et cherchez des fils. Un petit volume peut passer quatre jours à −18 °C.' },
    { q: 'Mon matériel de camping peut-il contenir des mites ?', a: 'Les duvets de plumes, les plaids en laine et les restes de provisions, oui. Une tente synthétique ne les nourrit pas. Videz chaque poche au retour, lavez ce qui a touché la peau, puis séparez textiles et vaisselle. Contrôlez de nouveau avant la saison suivante.' },
    { q: 'Je vis près de la gare des Clairières, en lisière de forêt : dois-je fermer mes fenêtres ?', a: 'Pas à cause des mites. Celles de nos maisons arrivent bien plus sûrement dans un sac de courses que par les bois. Vérifiez en revanche qu’aucun **nid abandonné** ne subsiste sous vos tuiles : les plumes qu’il contient nourrissent la mite des vêtements.' },
    { q: 'Le bailleur de ma résidence peut-il m’imposer la date de traitement ?', a: 'S’il fait traiter l’immeuble, un rendez-vous est fixé et votre présence est utile. Demandez par écrit ce qui doit être vidé et combien de temps la pièce reste fermée. Si vous nous mandatez vous-même pour votre appartement, nous choisissons la date avec vous.' },
    { q: 'Que faire des vêtements d’enfants gardés pour plus tard ?', a: 'Lavez-les, même s’ils semblent propres, puis séchez-les entièrement. Une boîte à couvercle étanche remplace le carton. Glissez-y une étiquette avec la taille et l’année : vous n’aurez plus à tout ouvrir, et vous saurez lesquels contrôler en premier.' },
    { q: 'Faut-il vider toute la cuisine si un seul paquet est touché ?', a: 'Contrôler tout, oui ; tout jeter, non. Commencez par les voisins directs, puis élargissez étagère par étagère. Les conserves, bouteilles et bocaux étanches restent en service. Si aucun autre paquet ne présente de soie, le foyer est sans doute unique.' },
    { q: 'La mite alimentaire et le charançon laissent-ils les mêmes traces ?', a: 'Non. La mite laisse de la **soie**, des grumeaux et une larve qui grimpe. Un insecte qui marche dans le riz, sans fil autour, oriente vers le charançon. Dans les deux cas, l’aliment est perdu, mais la recherche de cocons au plafond ne concerne que la mite.' },
    { q: 'Où la larve de mite alimentaire se cache-t-elle pour se transformer ?', a: 'En hauteur, de préférence : angle du mur et du plafond, dessus de meuble, corniche. Elle utilise aussi les trous d’étagère et les plis d’un emballage. Lorsqu’une cuisine a été vidée et que des papillons sortent encore, ces cotes-là sont les premières à visiter. Une lampe tenue presque à plat contre le mur aide à repérer le voile de soie.' },
    { q: 'Combien de temps un pull infesté doit-il rester au froid ?', a: 'Au minimum **deux semaines entre −18 et −20 °C**, sous plastique étanche, d’après English Heritage. À la sortie, attendez le retour à température ambiante avant d’ouvrir, puis brossez et lavez selon l’étiquette. Pendant ce temps, videz et aspirez l’étagère d’où il vient : un pull soigné remis dans un rayon infesté serait vite repris.' },
    { q: 'Les larves peuvent-elles vivre dans mes chaussures ou mes sacs en cuir ?', a: 'Le **cuir** fait partie de leur alimentation possible, tout comme le feutre d’une semelle. Les articles portés régulièrement sont peu exposés. Ceux du fond, en revanche, se sortent, se brossent et s’examinent une ou deux fois par an.' },
    { q: 'À quoi servent les pièges à phéromones que vous posez ?', a: 'À vérifier. Ils attirent les mâles d’une espèce donnée, ce qui renseigne sur la présence de l’insecte, pas sur l’adresse du foyer. Sans retrait de la source, une plaquette se remplit et la ponte continue. Nous les plaçons donc après le traitement, comme témoins.' },
    { q: 'Vos produits sont-ils compatibles avec une chambre d’enfant ?', a: 'Nous commençons par l’aspiration et la vapeur sèche, qui n’en laissent aucun. Si un insecticide se justifie, il est déposé dans une fente, hors de portée, et la chambre reste fermée pendant le délai indiqué. Prévenez-nous de l’âge des enfants au moment de l’appel.' },
    { q: 'Les boules antimites et sachets parfumés servent-ils à quelque chose ?', a: 'Ils n’atteignent pas les larves installées. Le cèdre est qualifié de **rarement efficace** par l’université du Kentucky, et le paradichlorobenzène de certaines vieilles boules est interdit comme biocide en Europe depuis 2008. Une boîte fermée et un vêtement propre défendent mieux vos lainages.' },
    { q: 'Et si je retrouve un papillon une semaine après votre passage ?', a: 'Classez-le parmi les retardataires : il sort d’un cocon plus ancien que le traitement. Notez la date, gardez le piège. En revanche, une larve ou de la soie fraîche dans un bocal contrôlé doit nous être signalée, la garantie d’un an est là pour cela.' },
    { q: 'Assurez-vous les urgences mites à Verneuil-sur-Seine le dimanche ?', a: 'Oui, au tarif de la semaine. Une cuisine collective, un commerce alimentaire, un textile de grande valeur sont traités en priorité. Pour un foyer limité, nous vous aidons à l’isoler par téléphone, puis nous fixons un rendez-vous.' },
    { q: 'Intervenez-vous dans les villes autour de Verneuil-sur-Seine ?', a: 'Oui. La commune limitrophe des Mureaux a sa propre page : [mites aux Mureaux](/mites/les-mureaux). Pour les autres villes des Yvelines et de la région, la page [nos traitements contre les mites](/services/mites) sert d’index.' },
    { q: 'Quelles informations vous donner lors du premier contact ?', a: 'L’adresse du problème, à l’étagère près si possible, une photo et la liste de ce que vous avez déjà retiré. Un **exterminateur** vous répond au téléphone ou sur WhatsApp au **07 68 07 72 19**, avec un premier avis et un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Verneuil-sur-Seine', 'occupation des sols, Champclos, jardins, île de loisirs, gares, forêt régionale'),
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
      titre: 'Se débarrasser des mites à Verneuil-sur-Seine (78480) : l’index en sept entrées',
      points: [
        '**Adresse** : une infestation a un foyer précis, à l’étagère ou au tapis près.',
        '**Budget** : 120 € TTC pour la première pièce, devis gratuit ensuite ([détails](/tarifs/mites)).',
        '**Cocons** : regardez en haut pour la mite alimentaire, dans les plis du tissu pour celle des vêtements.',
        '**Désherbage** : ce qui n’a pas servi depuis des années se vérifie en premier.',
        '**Emprunts** : tout objet prêté ou donné s’inspecte avant d’entrer.',
        '**Fentes** : seul endroit où nous plaçons un insecticide, si la situation l’exige.',
        '**Urgence** : réponse sept jours sur sept, suivi garanti pendant un an.',
      ],
    },
    barometre: 'Nos références sont consultables : universités, Insee, service public, encyclopédie, toutes listées en fin de page avec leur lien. En complément, deux ouvrages de notre rayon : [mites de cuisine](/blog/mites-alimentaires-cuisine) et [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Insecte non catalogué ? L’outil [identifier un nuisible](/identifier-nuisible) propose un tri par ressemblance. Pour départager les deux mites, ouvrez [notre tableau des sept différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Élimination des mites : cinq outils, classés du plus courant au plus spécialisé',
      intro: 'Aucun n’est imposé, aucun ne suffit seul. Nous les combinons en fonction de l’adresse du foyer et de la matière à protéger.',
      items: [
        { t: 'A. L’aspirateur à embout fin', x: 'Pour les perforations, les rainures, les bordures. Il enlève l’insecte à tous ses stades et la poussière qui l’entretient. Le contenu quitte la maison sous sac noué.' },
        { t: 'B. La vapeur sèche', x: 'Pour une étagère, un matériel rembourré, un tapis stable. Elle agit par la chaleur seule, sans rien déposer sur la surface, et permet de remettre le rayon en service une fois sec.' },
        { t: 'C. Le grand froid', x: 'Pour la laine fine, la soie, la plume, un jouet ancien en feutre. Il demande un emballage soigné et un calendrier d’au moins deux semaines.' },
        { t: 'D. L’insecticide de fissure', x: 'Pour des larves passées derrière une plinthe ou sous un parquet. Appliqué par un technicien Certibiocide, à dose mesurée, avec un délai de retour expliqué.' },
        { t: 'E. Le piège à phéromones', x: 'Pour la veille. Daté, posé hors des courants d’air, relevé à intervalles réguliers : il dit si l’insecte vole encore, et rien de plus.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société apporte face aux mites à Verneuil-sur-Seine',
      items: [
        { t: 'Une recherche méthodique', x: 'Rayon après rayon, sans sauter le garage ni l’abri. Vous savez à la fin ce qui a été contrôlé.' },
        { t: 'Un devis lisible', x: 'La pièce démarre à 120 € TTC. Le reste est écrit poste par poste, avant toute intervention.' },
        { t: 'Une main légère', x: 'Les objets anciens sont manipulés avec soin, et rien n’est jeté dans votre dos.' },
        { t: 'Un savoir-faire certifié', x: 'Le Certibiocide atteste la formation de celui qui dose et applique les produits.' },
        { t: 'Des horaires larges', x: 'Soirée, samedi, dimanche : le traitement s’ajuste à votre semaine, au même prix.' },
        { t: 'La confidentialité', x: 'Le véhicule peut être banalisé. Votre demande, elle, reste entre vous et nous.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite à Verneuil-sur-Seine : préparer le catalogue, sans déranger les rayons',
      faire: [
        'Écrire la **liste des pièces** et ce que vous y avez observé.',
        'Isoler l’**exemplaire suspect**, denrée ou lainage, sous sac fermé.',
        'Examiner la **caisse de vacances** et le matériel de pique-nique.',
        'Prévoir un accès au **garage**, aux combles et à la cave.',
        'Relever les **étiquettes d’entretien** des textiles à sauver.',
      ],
      eviter: [
        'Intervertir le contenu des **placards** pour faire de la place.',
        'Rendre à son propriétaire un objet **emprunté** qui porte des fils.',
        'Pulvériser un produit dans une **boîte de souvenirs**.',
        'Laver à grande eau une **étagère percée**, sans aspirer ses trous.',
        'Verser un paquet neuf dans un **bocal non lavé**.',
      ],
      note: 'Votre indice est une petite larve hérissée de poils, sans soie autour ? Consultez la notice voisine : [anthrènes, origine et traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Verneuil-sur-Seine, une étagère de cuisine et une maison de cinq pièces ne figurent pas à la même ligne. Donnez-nous l’adresse du foyer, même approximative, et vous aurez le prix du traitement.',
    garantie: {
      titre: 'Mites de retour en rayon à Verneuil-sur-Seine : comment joue la garantie d’un an',
      paras: [
        'Après un traitement, on ne remet pas tout en place le soir même. Laissez le meuble respirer, regarnissez-le par petites quantités, observez. Les papillons issus de vieux cocons se comptent sur quelques semaines et se font de plus en plus rares.',
        'Si un indice frais apparaît, dites-nous à quelle adresse : même étagère, même pièce, ou nouvel endroit. L’information change tout. Durant l’**année couverte**, le technicien vérifie, complète la recherche et revient traiter si besoin.',
      ],
    },
    pros: {
      titre: 'Collectivités, commerces et associations de Verneuil-sur-Seine : protéger un fonds, un stock, une réserve',
      intro: 'Des équipements culturels, des établissements scolaires, des commerces et des zones d’activités : dans chacun, des placards partagés. Nous travaillons sur devis, avec un compte rendu par local ([pour les professionnels](/professionnels)).',
      items: [
        { t: 'Établissements scolaires et de loisirs', x: 'Réserve de cuisine, coin déguisements, matériel créatif : contrôle pendant les congés, méthodes sans produit privilégiées, étiquetage des boîtes.' },
        { t: 'Lieux culturels et compagnies', x: 'Rideaux, costumes, tapis de scène, reliures en cuir : nous examinons les réserves et proposons le froid pour les pièces qui le supportent.' },
        { t: 'Restauration et métiers de bouche', x: 'Un plan de rangement et une rotation des denrées soutiennent les obligations du règlement (CE) n° 852/2004. Nous traitons les fentes et documentons les contrôles.' },
        { t: 'Ressourceries et ventes solidaires', x: 'Ce qui arrive en don n’a pas de passé connu. Une zone d’examen à part, un tri des lainages, un traitement régulier du local si nécessaire.' },
      ],
    },
    prevention: {
      titre: 'Tenir ses rayons après le traitement : cinq règles anti-mites à Verneuil-sur-Seine',
      items: [
        { t: 'Un seul exemplaire ouvert', x: 'Finissez la semoule en cours avant d’entamer la suivante. Moins de paquets entrouverts, moins d’adresses possibles.' },
        { t: 'Une étiquette sur chaque boîte', x: 'Contenu et année. Au premier doute, vous savez où regarder et depuis quand le produit est là.' },
        { t: 'Un désherbage au printemps', x: 'Sortez les lainages, lavez-les, donnez ceux qui ne servent plus. Les autres se rangent propres, à l’abri de l’air.' },
        { t: 'Un guichet de retour', x: 'Un crochet dans l’entrée ou une caisse au garage, pour ce qui revient d’ailleurs. Rien ne gagne la chambre sans examen.' },
        { t: 'Des sections étanches', x: 'Les vivres avec les vivres, les textiles avec les textiles. Les graines des oiseaux et les croquettes disposent de leur propre bidon.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Verneuil-sur-Seine (78480) : appelez, nous cherchons avec vous',
      paras: [
        'Une cantine qui découvre des larves avant le service, un tapis ancien en train de céder, une cuisine envahie la veille d’une réception : la demande passe en **urgence**, tous les jours de la semaine, soirée comprise et sans supplément.',
        'Composez le **07 68 07 72 19** ou envoyez l’image par WhatsApp. En retour : le nom de l’insecte, les objets à isoler, le prix. Nous réservons ensuite un créneau pour Verneuil-sur-Seine.',
      ],
    },
    mairieNote: 'La **mairie** de Verneuil-sur-Seine s’occupe de ses propres bâtiments, pas des mites d’un domicile. Pour un logement loué, adressez-vous au **bailleur** ; pour une cave ou des combles partagés, au **syndic**. Le service d’hygiène reste compétent en cas d’insalubrité.',
  },
}

export default fiche
