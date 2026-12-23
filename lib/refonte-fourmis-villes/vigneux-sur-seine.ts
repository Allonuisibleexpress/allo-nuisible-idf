// Fourmis à Vigneux-sur-Seine (91270), refonte du 23/12/2026. Fil de la page : la photo (du plan large à l’insecte près d’une pièce),
// ce que chaque cadrage apprend sur la fourmi, sa porte d’entrée et le devis. La page souris de la ville suit l’époque du bâti.
// Faits sur la ville : geo.api (91657 : 31 466 habitants, 8,97 km²), Insee RP 2023 (12 746 logements, 7 034 appartements, 5 431 maisons,
// 52,0 % des ménages présents depuis dix ans ou plus, 4 108 HLM loués vides soit 35,0 %) et article Wikipédia du dossier derat-blocs
// (lacs, quais, lotissements, Castors de 1955, Croix-Blanche de 1963, Port Premier, zones d’activités, marché, occupation des sols, climat).
// Limitrophes avec page fourmis : Villeneuve-le-Roi, Ablon-sur-Seine, Athis-Mons, Villeneuve-Saint-Georges. Page /fourmis/essonne absente.
// Écartés : emplacement de la chapelle et des dépendances Dorgère (non précisé), acheteur du château Dorgère (société), nom de la tour
// visible du ciel, fourmis dans un lieu nommé, photos déjà prises par la page souris.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('91657', 'Vigneux-sur-Seine')
const INSEE_VIG = { label: 'Insee, dossier complet, Vigneux-sur-Seine (91657) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91657' }
const WIKI_VILLE = wiki('Vigneux-sur-Seine', 'occupation des sols, lac Frayé et lac Montalbot, sablières, lotissements, cité des Castors, Croix-Blanche, Port Premier, chapelle Notre-Dame-des-Sables, zones d’activités, climat, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un point noir et flou sur un carrelage blanc : voilà ce que donne une fourmi photographiée trop vite. Reprenez l’appareil. À Vigneux-sur-Seine, quelques images bien cadrées, de la façade entière jusqu’à l’insecte posé près d’une pièce de monnaie, nous indiquent l’espèce probable, la porte à surveiller et de quoi préparer votre devis gratuit.',
  societe: {
    titre: 'Société de désinsectisation à Vigneux-sur-Seine (91270) : tout commence par une bonne photo',
    paras: [
      'Une fourmi se décrit mal au téléphone. « Petite », « noire », « il y en a plein » : trois personnes diront la même chose de trois insectes différents. Une image, elle, garde la couleur, la silhouette et le décor. C’est pourquoi notre **société de désinsectisation** vous demande d’abord d’ouvrir l’appareil de votre téléphone. Vous n’avez besoin ni d’un objectif spécial ni d’un talent particulier : une lampe, une pièce de monnaie et trente secondes de patience suffisent.',
      'La ville elle-même change d’allure selon la distance. De loin, Vigneux-sur-Seine réunit **31 466 habitants** sur **8,97 km²**, avec des lacs, un fleuve et une forêt. De plus près, on compte **7 034 appartements** et **5 431 maisons** (Insee, 2023), soit un partage assez équilibré. De tout près, il reste votre logement : un seuil, une plinthe, un joint ouvert. C’est à cette dernière échelle que se joue le traitement, mais les deux premières aident à le préparer.',
      'Nos techniciens possèdent le **Certibiocide** et partent de Saint-Maurice tous les jours, soirées et week-ends inclus. Votre photo montre un insecte plat, brun, à longues antennes ? Passez à la page [cafards à Vigneux-sur-Seine](/cafards/vigneux-sur-seine). Il saute quand vous approchez le doigt ? Ce sera plutôt celle des [puces à Vigneux-sur-Seine](/puces/vigneux-sur-seine). Et si vous hésitez, envoyez quand même : le doute fait partie de notre métier.',
    ],
  },
  chiffres: [
    { valeur: '5 431', texte: 'logements de Vigneux-sur-Seine sont des maisons, soit 42,6 % du total (Insee, 2023). Dans ce cas, la série de photos doit sortir de la cuisine : le pied du mur, la terrasse et le seuil en font partie.', source: INSEE_VIG },
    { valeur: '52,0 %', texte: 'des ménages vigneusiens occupent leur logement depuis dix ans ou plus (Insee, 2023). Ils peuvent comparer : cette fente existait-elle l’été dernier ? Un ancien cliché de vacances sur la terrasse répond parfois mieux que la mémoire.', source: INSEE_VIG },
    { valeur: '3 à 5 mm', texte: 'pour l’ouvrière de la fourmi noire des jardins. À cette taille, une photo prise debout ne montre qu’un trait. Il faut poser le téléphone presque au sol et laisser l’appareil faire la mise au point.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour l’ouvrière de la fourmi charpentière, la seule des quatre espèces que l’on peut reconnaître sur un cliché moyen. Pensez alors à photographier aussi ce qui se trouve sous la boiserie.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Vigneux-sur-Seine : cinq cadrages pour apprendre à regarder',
    intro: 'Voici cinq images de la ville, de la plus lointaine à la plus proche. Aucune ne montre une fourmi, et aucune ne dit qu’un lieu serait infesté. Elles servent d’exercice : à chaque distance, un œil habitué remarque autre chose. Refaites ensuite le même chemin autour de votre logement, téléphone en main.',
    zones: [
      {
        nom: 'Vue du ciel : lacs, champs et toits serrés',
        texte: 'D’avion, on comprend la commune d’un coup. Les surfaces construites occupent **51,02 %** du territoire, tandis que les champs, les bois et les autres espaces non bâtis en couvrent **38,87 %** (Wikipédia, 2017). Pour votre maison, l’équivalent est une photo prise depuis le fond du jardin ou depuis le trottoir d’en face. Elle nous montre la distance entre la terre et les murs, la place de la terrasse, l’arbre qui touche la gouttière. On oublie facilement de l’envoyer, alors qu’elle nous épargne trois questions.',
        photo: photoVille('vigneux-sur-seine', 'vue-aerienne.jpg', 'Vue aérienne de Vigneux-sur-Seine, la Seine, les lacs et la forêt de Sénart', 'Vigneux-sur-Seine **vue du ciel** : le plan large situe la maison entre la terre, l’eau et les voisins, avant de chercher la fourmi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_A%C3%A9rienne_Vigneux_Seine_-_Vigneux-sur-Seine_%28FR91%29_-_2021-08-25_-_1.jpg'),
      },
      {
        nom: 'Les rues pavillonnaires, avant et maintenant',
        texte: 'Sur cette carte postale, un chemin de terre, des clôtures basses et de petites maisons isolées. Les grands domaines ont été lotis pendant l’entre-deux-guerres, puis d’autres maisons sont venues combler les vides (Wikipédia). Aujourd’hui, de part et d’autre du boulevard Henri-Barbusse, une allée, un garage ou une véranda occupent la place de l’herbe. Comparez vos propres images : une photo ancienne de la façade révèle où passait le massif, ce que recouvre la dalle et quel mur donnait dehors avant l’extension.',
        photo: photoVille('vigneux-sur-seine', 'panorama-ancien.jpg', 'Carte postale ancienne des premiers pavillons de Vigneux-sur-Seine le long d’un chemin de terre', 'De **petites maisons au milieu des parcelles** : sur une image ancienne, on voit la terre que les dalles cachent à présent.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Vigneux-sur-Seine.Panorama.jpg'),
      },
      {
        nom: 'Une façade de l’ancien domaine Dorgère',
        texte: 'Reculez de dix pas et prenez une façade entière, comme ici : le toit, la descente d’eau, les appuis de fenêtre, le soubassement. Le domaine Dorgère a été loti après la guerre, et ses dépendances abritent des services municipaux. Chez vous, ce cadrage intermédiaire est le plus utile de tous. Nous y cherchons l’endroit où une descente finit trop court, la fissure qui part d’un angle, l’herbe collée à l’enduit. Rien de tout cela ne prouve la présence d’une colonie ; cela dit où poser les yeux.',
        photo: photoVille('vigneux-sur-seine', 'dependances-dorgere.jpg', 'Bâtisse à toit d’ardoise et façades blanches à panneaux rouges où se trouvent des services municipaux, à Vigneux-sur-Seine', 'Les **dépendances du château Dorgère** : descente d’eau, appuis, pied de mur, tout ce qu’une bonne photo de façade doit contenir.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Services_municipaux,_d%C3%A9pendances_du_ch%C3%A2teau_Dorg%C3%A8re,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Une charpente apparente à Notre-Dame-des-Sables',
        texte: 'La chapelle bâtie en **1932** a été reconstruite en **1999** (Wikipédia), avec une charpente de bois que l’on voit depuis la rue. Le bois visible a un avantage : on peut le photographier. Un auvent, une pergola, un balcon ou un abri de jardin se surveillent de la même façon, d’une saison à l’autre, toujours depuis le même point. Visez le bas des poteaux et les assemblages. Si un petit tas clair apparaît au sol, prenez-le en gros plan avant de balayer : la fourmi charpentière laisse de la sciure sous le bois humide qu’elle creuse.',
        photo: photoVille('vigneux-sur-seine', 'notre-dame-des-sables.jpg', 'La chapelle Notre-Dame-des-Sables de Vigneux-sur-Seine, sa charpente de bois et son signal blanc', 'La charpente de **Notre-Dame-des-Sables** se lit depuis la rue : chez vous, photographiez de même poteaux et assemblages.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vigneux-sur-Seine_Chapelle_N-D-des-Sables.JPG'),
      },
      {
        nom: 'Une pelouse près du lac Montalbot',
        texte: 'Le **lac Montalbot** est une ancienne sablière, inondée puis reliée au fleuve (Wikipédia). Autour, de l’herbe, des bornes et de grands arbres. Accroupissez-vous dans un décor pareil et la photo change de nature : on distingue des brins, des grains, un passage. C’est l’école idéale pour apprendre à viser petit. Des fourmis dans une pelouse n’appellent aucun traitement. En revanche, si vous réussissez cette image dans l’herbe, vous réussirez celle de votre carrelage.',
        photo: photoVille('vigneux-sur-seine', 'chenes-marechal-leclerc.jpg', 'Grand arbre isolé sur une vaste pelouse, bornes de pierre et piste cyclable rouge, près du lac Montalbot à Vigneux-sur-Seine', 'Une **grande pelouse près du lac Montalbot** : on s’y entraîne à photographier de près, et on laisse les fourmis tranquilles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mar%C3%A9chal_Leclerc_-_Vigneux-sur-Seine_(FR91)_-_2023-10-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre portraits de fourmis à comparer avec votre photo prise à Vigneux-sur-Seine',
    intro: 'Agrandissez votre image à l’écran, puis descendez cette galerie. Ne vous arrêtez pas à la couleur, que l’éclairage déforme : une lampe jaune blondit tout, le flash noircit tout. La pièce de monnaie donne l’échelle, le lieu donne l’indice suivant, et nous confirmons le reste.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Portrait type : une file d’insectes brun noir, tous semblables, de **3 à 5 mm**, sur un fond de dalle ou de plinthe. Elle arrive en général du dehors. Sa colonie compte de **5 000 à 15 000** individus selon la saison, et une seule reine peut vivre une vingtaine d’années. Votre cliché ne montrera donc jamais qu’une toute petite partie de la famille. Le but du traitement est d’atteindre celle qui ne posera pas pour vous.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans un pavillon de Vigneux, elle se laisse photographier entre la terrasse et l’évier.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Portrait difficile. Jaune pâle, longue de **1,5 à 2,5 mm**, elle disparaît sur un carrelage clair et ressemble à un défaut de l’image. Posez une feuille de papier foncé près de son passage : le contraste fera le travail. Elle vit toute l’année dans les bâtiments chauffés, immeubles, résidences ou hôpitaux. Un point pâle qui se déplace en plein mois de janvier vaut une photo, même médiocre, plutôt qu’un coup d’éponge.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un appartement chauffé de Vigneux-sur-Seine, on la photographie sur un fond sombre.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Portrait facile, car le sujet est grand : **7 à 15 mm** pour l’ouvrière, environ **19 mm** pour la reine. On la remarque près d’un bois humide ou abîmé. La deuxième image compte plus que la première : le cadre de porte, le poteau, le dessous de l’appui. Une sciure fine au pied de la boiserie, prise avec une règle, nous permet de vous dire si une visite s’impose.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : prenez aussi en photo le bois de la pergola ou du volet, c’est lui qui explique sa présence.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Portrait trompeur. Brun foncé, trapue, elle passe pour une noire des jardins sur un écran de téléphone. Le décor aide : une pelouse, une dalle, des pavés, un joint sableux. Montrez-nous l’endroit d’où elle sort plutôt qu’un dixième gros plan. Si toutes vos images sont prises dehors, notre réponse sera simple : laissez-la vivre. Si l’une d’elles montre un seuil franchi, nous parlerons d’appât et de joint.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : le pavé ou la dalle en arrière-plan aide à la distinguer de sa cousine noire.' },
      },
    ],
  },
  local: {
    titre: 'Ce que l’arrière-plan raconte : quatre décors de fourmis à Vigneux-sur-Seine',
    paras: [
      '**Derrière la fourmi, un sol sableux.** Des carrières de sable ont été exploitées en bord de Seine à partir de **1870**, et le sous-sol mêle meulière, limon, argile et calcaire (Wikipédia). Ne cherchez pas là une explication toute faite : aucune mesure ne relie cette géologie aux cuisines du quartier. Retenez un détail pratique. Quand vous photographiez de la terre fine entre deux dalles, dites-nous si elle est arrivée en une nuit ou si elle a toujours été là.',
      '**Derrière la fourmi, un mur d’immeuble.** La Croix-Blanche est sortie de terre en **1963**, puis sont venus l’Oly et les Bergeries, enfin des résidences plus récentes en lisière de la forêt de Sénart (Wikipédia). À l’étage, il n’y a pas de jardin à montrer. Photographiez donc l’envers du décor : le balcon et ses pots, la trappe des tuyaux, le bas de la gaine. Le même insecte vu sur le palier mérite aussi son image, avec l’étage noté dans le message.',
      '**Derrière la fourmi, une saison.** Vigneux connaît un climat océanique altéré, avec un hiver froid et un printemps peu arrosé (Wikipédia). Votre téléphone enregistre la date sans que vous y pensiez. Une file noire en avril et une file jaune en décembre ne racontent pas la même histoire. Gardez les images d’une année sur l’autre dans un dossier à part : au deuxième printemps, il vous dira si la colonie revient au même endroit ou si une nouvelle venue tente sa chance.',
      '**Derrière la fourmi, rien du tout.** C’est l’image que nous recevons avec plaisir : une ouvrière sur une feuille, dans l’herbe, au bord d’un massif. Au jardin, ces insectes aèrent le sol et recyclent les débris, rappelle l’université du Kentucky, qui réserve le traitement aux colonies qui entrent ou abîment. Dans ce cas, nous vous le disons franchement et vous gardez votre argent. Une belle photo de fourmi reste une belle photo.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Vigneux-sur-Seine (91270) : de votre écran à la reine, en quatre images',
    etapes: [
      { t: 'L’image que vous envoyez', x: 'La fourmi près d’une pièce de monnaie, puis le lieu en plan large : deux photos par WhatsApp nous mettent sur la voie. Pas de téléphone adapté ? Décrivez la scène au **07 68 07 72 19**. Le traitement d’un appartement commence **à 120 € TTC** ; pour une maison ou un local, nous établissons un devis gratuit. Tout est expliqué sur la page [prix d’un traitement des fourmis](/tarifs/fourmis).' },
      { t: 'L’image que nous complétons', x: 'Un cliché s’arrête au bord du cadre, le technicien non. Il reprend la file là où votre photo la perd, éclaire l’arrière des meubles, longe la terrasse et cherche le nid. Il compare l’insecte vivant à l’espèce supposée. Si la première idée était fausse, c’est à ce moment qu’elle se corrige, avant qu’une seule goutte soit posée.' },
      { t: 'L’image que l’on ne voit pas', x: 'Le **gel appât professionnel**, adapté à l’espèce, se dépose en points minuscules sur le trajet des ouvrières. Elles le rapportent au nid et le partagent, jusqu’à la reine : l’élimination de la colonie se passe donc hors champ. Lorsque le nid est accessible, sous une dalle ou dans un bois, il reçoit en plus un traitement ciblé.' },
      { t: 'L’image d’après', x: 'Moins de fourmis se montrent en général sous **48 h**. Reprenez alors la même vue, du même endroit, et envoyez-la-nous. Nous contrôlons, avec un second passage si besoin, puis nous fermons l’accès ou vous indiquons qui doit le faire. Une attestation vous est remise et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Vigneux-sur-Seine (91270) : cinq situations types, cinq photos à décoder',
    cas: [
      { t: 'Photo type n° 1 : un trait noir sous une baie', x: 'On devine une file entre le rail de la baie et le pied du canapé. L’insecte est trop petit, mais le décor parle : terrasse dallée, seuil bas, joint absent sur dix centimètres. L’hypothèse de la fourmi noire des jardins tient la route. L’appât se place au bord du rail, et le joint se refait quand plus rien ne passe.' },
      { t: 'Photo type n° 2 : un bac de douche sans insecte', x: 'Le message dit « elles étaient là il y a une minute ». L’image montre un joint noirci et une trappe mal fermée. Nous demandons une seconde photo, le soir, sur papier foncé. De minuscules points jaunes apparaissent. On pense alors à la pharaon, et la question suivante concerne les logements qui partagent la même colonne.' },
      { t: 'Photo type n° 3 : une grosse fourmi sur un volet', x: 'Le sujet remplit la moitié de la pièce de deux euros posée à côté. Derrière lui, la peinture du volet s’écaille et le bas de la lame a gonflé. La taille et le bois mouillé orientent vers la charpentière. Le technicien sonde la pièce, traite les galeries s’il y en a, puis conseille le remplacement de la partie abîmée.' },
      { t: 'Photo type n° 4 : des ailes sur un rebord de fenêtre', x: 'Une dizaine d’ailes transparentes, aucun insecte vivant. Dedans ou dehors ? La question change tout, et le cadrage serré ne le dit pas. Des ailées sorties de la pelouse finissent sur un rebord extérieur sans conséquence. Des ailes au pied d’une plinthe, à l’intérieur, invitent à chercher un nid dans la maison.' },
      { t: 'Photo type n° 5 : le rayon d’un petit commerce', x: 'Le long d’une étagère, une file passe derrière des bocaux. Avant de déplacer la marchandise, le commerçant a pris trois vues, et c’est une excellente idée. Le technicien vient en dehors des heures de vente, retrouve le trajet d’après les images et pose des appâts protégés, loin des denrées, avec une attestation pour le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Vigneux-sur-Seine : des photos datées pour savoir qui paie',
    paras: [
      'Dans un désaccord, une image datée vaut mieux qu’un souvenir. À Vigneux-sur-Seine, **35,0 %** des résidences principales sont des logements HLM loués vides, soit **4 108** (Insee, 2023). Le bailleur, public ou privé, doit remettre un logement décent : c’est le sens de la **loi du 6 juillet 1989**, et service-public.fr range l’absence de nuisibles et de parasites parmi les critères. Écrivez-lui, joignez vos vues et précisez la pièce concernée.',
      'Le contenu de la photo pèse dans la discussion. Une fissure sous un appui, une gaine ouverte ou un montant pourri relèvent du bâtiment. Un pot de miel qui a coulé dans un placard relève plutôt de la vie courante. Entre les deux, il existe une zone grise, et mieux vaut chercher un accord écrit. L’ADIL conseille gratuitement les deux parties ; le conciliateur de justice peut ensuite les réunir.',
      'En copropriété, photographiez aussi le palier, le local commun et la jardinière du hall : si les fourmis y circulent, le **syndic** est l’interlocuteur. Service-public.fr cite la désinsectisation des parties communes parmi les charges récupérables auprès du locataire. Les cas particuliers sont traités dans notre article [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie). Quant au propriétaire qui vit chez lui, ses images lui servent surtout à obtenir un devis juste.',
    ],
  },
  faq: [
    { q: 'Comment photographier une fourmi avec un simple téléphone ?', a: 'Posez l’appareil à une dizaine de centimètres, touchez l’insecte sur l’écran pour faire la mise au point et prenez plusieurs vues à la suite. Éclairez de côté avec une lampe plutôt qu’au flash. Si l’image reste floue, reculez un peu et agrandissez ensuite. Une vidéo de cinq secondes fait aussi très bien l’affaire.' },
    { q: 'Pourquoi demandez-vous une pièce de monnaie sur l’image ?', a: 'Parce qu’une fourmi seule n’a pas d’échelle. Sur un écran, un insecte de deux millimètres et un autre de douze occupent la même place. La pièce, dont nous connaissons le diamètre, tranche tout de suite. À défaut, un bouton, une allumette ou le bord d’une règle conviennent.' },
    { q: 'Quel est le prix d’un traitement contre les fourmis à Vigneux-sur-Seine ?', a: 'Il démarre à **120 € TTC** en appartement. Pour une maison, un commerce ou une péniche habitée, le devis est gratuit et se prépare sur photos quand elles suffisent, sinon après une visite. L’espèce, la surface concernée et l’accès au nid entrent dans le calcul, comme le montre la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Je n’ai qu’une photo ratée et plus aucune fourmi : puis-je quand même vous écrire ?', a: 'Oui, l’endroit nous renseigne presque aussi bien que l’insecte. Montrez-nous la pièce, le dernier point où vous les avez vues et ce qui se trouve de l’autre côté du mur. Notez l’heure. Si elles repassent, une nouvelle image complétera le dossier ; si elles ne reviennent pas, il n’y aura rien à traiter.' },
    { q: 'J’habite une tour de la Croix-Blanche : que faut-il montrer en photo ?', a: 'Le balcon et ses pots, la trappe des tuyaux, le bas de la gaine et l’insecte lui-même. Ajoutez votre étage dans le message. Si vos voisins voient les mêmes fourmis, demandez-leur une image : deux clichés identiques à deux étages différents justifient d’écrire au gestionnaire plutôt que de traiter une seule cuisine.' },
    { q: 'Mon pavillon a été bâti par mes grands-parents, dans l’esprit des Castors : que regarder ?', a: 'Les ajouts faits au fil des années, car chacun a pu laisser une ouverture. La cité des Castors date de **1955** (Wikipédia), et une maison de cette génération a pu recevoir depuis un garage, une dalle ou une véranda. Photographiez chaque angle où deux constructions se rejoignent, puis la file, si elle passe par là.' },
    { q: 'Nous vivons sur une péniche au Port Premier : des fourmis peuvent-elles s’y installer ?', a: 'C’est possible, et nous traitons les péniches habitées. Une amarre, une passerelle, un pot de fleurs ou un sac de terreau peuvent amener des ouvrières à bord. Dans un bateau, le bois humide mérite aussi un regard. Envoyez une vue du pont, une vue du point de passage et une troisième de l’insecte : le traitement se règle sur ces trois éléments.' },
    { q: 'Notre résidence récente touche la forêt de Sénart : la charpentière vient-elle des arbres ?', a: 'Elle peut vivre dehors, dans du bois mort, sans jamais s’intéresser à votre logement. Elle ne devient un sujet que si une pièce de bois humide ou abîmée l’accueille chez vous : lame de terrasse, bac en planches, cadre de porte. Un bois sain et sec ne lui convient pas. Surveillez ces éléments plutôt que la lisière.' },
    { q: 'De petits tas de terre apparaissent entre mes dalles, semaine après semaine : est-ce une invasion ?', a: 'Non, il s’agit probablement de fourmis qui travaillent dessous, dehors, à leur place. Prenez une vue d’ensemble de la terrasse et une autre du seuil. S’il n’y a aucun passage vers l’intérieur, aucun traitement ne se justifie. S’il y en a un, nous visons cette entrée et la colonie qui l’utilise.' },
    { q: 'Je tiens un commerce près du marché Anatole-France : puis-je photographier ma réserve ?', a: 'Oui, et cela vous fera gagner du temps. Prenez les étagères, le bas des murs, la porte de livraison et l’endroit où la file disparaît, sans déplacer la marchandise. Nous intervenons hors des heures d’ouverture, avec des appâts protégés, et vous remettons une attestation utile lors d’un contrôle d’hygiène.' },
    { q: 'Les crues de la Seine peuvent-elles déplacer des fourmis vers les maisons basses ?', a: 'C’est envisageable, mais rien ne permet d’en faire une règle. Une partie de Vigneux se trouve en zone inondable, et l’effet le plus concret d’une montée des eaux concerne le bois : bas de porte, planchers, pieds de poteaux. Une fois la maison sèche, photographiez les boiseries touchées, puis surveillez l’apparition de sciure.' },
    { q: 'Faut-il que je laisse les fourmis en place pour que le technicien les voie ?', a: 'Oui, dans la mesure du supportable. Protégez les aliments, écartez le chat, mais ne lavez pas le trajet. Si vous devez vraiment nettoyer, filmez d’abord la file sur toute sa longueur : ces images remplaceront en partie ce que l’éponge aura effacé.' },
    { q: 'Une application de reconnaissance m’a donné un nom latin : est-ce fiable ?', a: 'C’est une piste, pas une identification. Un tel outil peut confondre deux petites fourmis sombres, et il ignore où vous avez pris la photo. Transmettez-nous le nom proposé avec l’image. Vous pouvez aussi vérifier par vous-même grâce à notre page sur les [espèces de fourmis d’Île-de-France](/fourmis).' },
    { q: 'La fourmi de ma photo est-elle dangereuse pour mes enfants ?', a: 'Les quatre fourmis présentées ici gênent surtout parce qu’elles touchent à la nourriture ou, pour l’une d’elles, au bois. Jetez les aliments parcourus et couvrez les autres. En cas de piqûre ou de réaction qui vous inquiète, montrez-la à un médecin ou à un pharmacien : nous identifions des insectes, pas des symptômes.' },
    { q: 'Où posez-vous le gel si mon chien suit tout ce qui sent bon ?', a: 'Dans des endroits où son museau ne passe pas : une fente, l’arrière d’un meuble fixe, une boîte fermée. Envoyez-nous une photo du coin où il mange et où il dort, avant la visite. Nous choisissons les emplacements en conséquence et nous vous les montrons un par un.' },
    { q: 'Combien de temps après la pose dois-je reprendre une photo ?', a: 'Au bout de deux jours, puis chaque semaine, à la même heure et sous le même angle. La baisse est en général visible sous **48 h**. L’université de Californie parle de 5 à 10 jours pour un net recul avec un appât, et de plusieurs semaines pour la colonie entière. Cette petite série vous évitera de juger à l’humeur du jour.' },
    { q: 'J’ai vaporisé un insecticide avant de penser à la photo : que faire maintenant ?', a: 'Arrêtez là, aérez et notez où le produit a été appliqué. Une pulvérisation tue les ouvrières visibles sans toucher le nid. Attendez qu’une nouvelle file se montre, photographiez-la sans l’asperger et signalez-nous l’endroit aspergé : nous poserons l’appât ailleurs, sur un passage propre.' },
    { q: 'Peut-on obtenir une intervention en urgence un samedi à Vigneux-sur-Seine ?', a: 'Oui, nous travaillons 7 jours sur 7, y compris le soir et le week-end. Appelez le **07 68 07 72 19** en précisant ce qui presse : un berceau, un étal, une sortie d’insectes ailés dans une chambre. Envoyez une image pendant l’appel, même mauvaise, et nous cherchons le créneau disponible avec vous.' },
    { q: 'Comment savoir si une fourmi revue plus tard relève de la garantie ?', a: 'En la comparant à l’attestation, où figurent l’espèce identifiée et les zones traitées. Joignez ce document à votre nouvelle photo : nous verrons aussitôt s’il s’agit de la même et si l’endroit est couvert pendant l’année de garantie.' },
    { q: 'Quelles villes proches de Vigneux-sur-Seine avez-vous dans votre objectif ?', a: 'Sur l’autre rive, les [fourmis à Athis-Mons](/fourmis/athis-mons), à [Ablon-sur-Seine](/fourmis/ablon-sur-seine) et à [Villeneuve-le-Roi](/fourmis/villeneuve-le-roi) ; de ce côté du fleuve, celles de [Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges). Draveil et Montgeron touchent aussi la commune et nous nous y rendons. La méthode est détaillée dans notre [service contre les fourmis](/services/fourmis).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VIG, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Vigneux-sur-Seine (91270) : 7 légendes à lire avant d’agir',
      points: [
        '**Une image avant l’éponge** : l’insecte près d’une pièce, puis la pièce de la maison en plan large.',
        '**Un prix annoncé d’avance** : à partir de 120 € TTC en appartement, devis gratuit pour une maison ou un commerce ([tarifs](/tarifs/fourmis)).',
        '**Quatre portraits possibles** : noire des jardins, pharaon, charpentière, fourmi des gazons.',
        '**Un appât, pas un nuage** : les ouvrières portent le gel jusqu’à la reine, ce qu’un aérosol ne sait pas faire.',
        '**Une photo d’après** : la file s’éclaircit en général sous 48 h, la colonie peut demander plusieurs semaines.',
        '**Un an de garantie** sur les zones traitées, avec une attestation à conserver.',
        '**Une réponse chaque jour** : Certibiocide, 7j/7, au 07 68 07 72 19 ou sur WhatsApp.',
      ],
    },
    barometre: 'Les dimensions des insectes, la durée de vie des reines et les délais de l’appât viennent d’universités et d’encyclopédies, listées en fin de page. Les données de logement sont celles de l’Insee : elles décrivent l’habitat de Vigneux-sur-Seine et ne disent rien du nombre de fourmis.',
    interventionNote: 'Votre photo ressemble à autre chose qu’une fourmi ? Notre [guide d’identification](/identifier-nuisible) compare les insectes de la maison. Et si l’image montre un guêpier sous une tuile, rendez-vous sur [nids de guêpes à Vigneux-sur-Seine](/destruction-nid-guepes/vigneux-sur-seine).',
    methodes: {
      titre: 'Traitement anti-fourmis à Vigneux-sur-Seine : ce que chaque image nous fait choisir',
      intro: 'Une même file peut appeler cinq réponses. Voici laquelle nous retenons, selon ce que montrent vos clichés et ce que confirme la visite.',
      items: [
        { t: 'On voit une file bien nette : le gel', x: 'C’est la situation la plus favorable. Des gouttes d’appât, choisies pour l’espèce, prennent place au bord du trajet. Les ouvrières s’en chargent et font la distribution elles-mêmes.' },
        { t: 'On voit le trou du nid : l’action directe', x: 'Une ouverture dans un muret, sous une dalle ou dans un montant permet de traiter à la source. Ce geste complète l’appât quand la fourmilière est vraiment à portée.' },
        { t: 'On voit une fente : le joint, mais plus tard', x: 'L’université du Kentucky conseille de calfeutrer seuils, fenêtres et passages de tuyaux ou de câbles. Nous fermons après la disparition de la file, jamais pendant que l’appât circule.' },
        { t: 'On voit des feuilles contre le mur : le sécateur', x: 'Une branche ou un paillis collé à l’enduit offre un pont. L’université de Californie recommande d’éloigner la végétation des façades. C’est gratuit, et la photo suivante montrera déjà la différence.' },
        { t: 'On voit une bombe sur l’étagère : on la range', x: 'Un aérosol abat ce qui est dans le cadre, le reste continue hors champ. Les fumigènes automatiques, eux, n’atteignent pas les insectes cachés, selon l’université du Kentucky.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Vigneux-sur-Seine : pourquoi confier vos photos à notre société de désinsectisation ?',
      items: [
        { t: 'Quelqu’un les regarde vraiment', x: 'Un professionnel ouvre vos images, vous répond et vous demande un autre angle si le premier ne suffit pas.' },
        { t: 'La réponse peut être « ne faites rien »', x: 'Une fourmi au milieu de la pelouse ne justifie pas une facture. Nous l’écrivons noir sur blanc.' },
        { t: 'Un devis à l’image du traitement', x: 'Surface, espèce, accès au nid : il est établi pour votre logement, et il est gratuit.' },
        { t: 'Le terrain garde le dernier mot', x: 'La visite confirme ou corrige l’idée née de l’écran. Aucun produit n’est posé sur une supposition.' },
        { t: 'Des produits réservés aux professionnels', x: 'L’équipe détient le Certibiocide et vous explique ce qu’elle utilise, à quel endroit et pour quelle raison.' },
        { t: 'Aucune publicité devant chez vous', x: 'Demandez un véhicule banalisé : la rue n’a pas à connaître le contenu de vos photos.' },
      ],
    },
    attente: {
      titre: 'Vos fourmis en images à Vigneux-sur-Seine : le reportage à faire avant notre visite',
      faire: [
        'Prenez la **file entière**, du mur jusqu’au dernier insecte.',
        'Ajoutez le **décor** : fenêtre, tuyau, terrasse ou balcon.',
        'Posez une **pièce de monnaie** à côté d’une ouvrière.',
        'Photographiez la **sciure ou les ailes** avant de les ramasser.',
        'Écrivez **l’étage et l’heure** sous chaque envoi.',
      ],
      eviter: [
        'Vaporiser un **insecticide**, puis chercher quoi montrer.',
        'Écraser la fourmi pour **mieux la voir** : il ne reste rien à identifier.',
        'Démonter une **plinthe ou un carreau** pour suivre la file.',
        'Recadrer si serré que le **lieu** devient impossible à comprendre.',
        'Déposer du **sucre** pour les faire venir devant l’objectif.',
      ],
      note: 'Votre reportage se passe dans la cuisine ? Lisez en complément nos conseils pour [chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Pour une maison de Vigneux-sur-Seine, quatre ou cinq photos du dedans et du dehors permettent en général de préparer le devis. S’il manque un élément, par exemple l’accès au vide sous une terrasse, nous convenons d’une visite avant de fixer le montant.',
    garantie: {
      titre: 'Une nouvelle photo de fourmi à Vigneux-sur-Seine ? La garantie d’un an, image à l’appui',
      paras: [
        'La garantie porte sur les **zones traitées** et court pendant **un an**. Si la même fourmi reparaît dans l’une d’elles, prenez-la en photo au même endroit que la première fois, puis envoyez-nous les deux vues. Nous comparons, nous revenons si nécessaire et nous reprenons le traitement à cet endroit.',
        'Une autre fourmi, dans une autre pièce, demande un nouvel examen, car son nid n’est pas le même. Pour garder toutes vos chances, évitez les aérosols sur les emplacements d’appât et tenez les seuils en bon état. Votre dossier d’images reste précieux : il montre ce qui a changé entre deux étés.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et copropriétés de Vigneux-sur-Seine : des fourmis documentées, un traitement discret',
      intro: 'Dans un cadre professionnel, la photo sert deux fois : à préparer l’intervention, puis à garder une trace de l’état des lieux.',
      items: [
        { t: 'Alimentation et restauration', x: 'Le règlement (CE) 852/2004 impose des procédures contre les nuisibles. Vos images de la réserve, notre attestation et la date de passage alimentent le dossier présenté lors d’un contrôle.' },
        { t: 'Syndics et bailleurs', x: 'Une vue par logement et par partie commune concernée permet de repérer une même colonne. Le traitement porte ensuite sur l’ensemble utile, sans multiplier les visites isolées.' },
        { t: 'Zones d’activités de la Pierre à Mousseaux et de la Fosse Montalbot', x: 'Coin repas, baie vitrée, vestiaire : ce sont les trois cadrages à nous envoyer. Le passage se cale sur vos horaires.' },
        { t: 'Foyers et Ehpad', x: 'Aucune photo de résident n’est nécessaire : le mur, la plinthe et l’insecte suffisent. L’appât est placé en boîtes, hors de portée, après accord avec la direction.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les fourmis de revenir à Vigneux-sur-Seine : cinq photos à refaire chaque printemps',
      items: [
        { t: 'Le seuil de la terrasse', x: 'Comparez-le avec l’image de l’an dernier. Un joint qui s’ouvre se reprend en quelques minutes, tant que la fente reste fine.' },
        { t: 'Le massif contre la façade', x: 'Si les feuilles touchent le mur sur la photo, taillez. Laissez une bande dégagée au pied de l’enduit.' },
        { t: 'Le bois du dehors', x: 'Poteaux, volets, abri : visez le bas, là où l’eau stagne. Une lame ramollie se remplace avant d’intéresser une charpentière.' },
        { t: 'Le dessous de l’évier', x: 'Une vue avec la lampe du téléphone montre la goutte sur le siphon, l’auréole et la miette tombée derrière la poubelle.' },
        { t: 'L’étagère du sucre', x: 'Bocaux fermés, confitures essuyées, croquettes en boîte. Si l’image est ennuyeuse, c’est réussi.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Vigneux-sur-Seine (91270) : envoyez l’image, gardez la ligne libre',
      paras: [
        'Des insectes ailés qui sortent d’une plinthe, une file dans le lit d’un bébé, un comptoir envahi avant l’ouverture : dans ces cas d’**urgence**, inutile de soigner le cadrage. Une seule photo prise à bout de bras, le nom de la rue et l’étage nous permettent déjà de préparer le matériel.',
        'Envoyez-la sur WhatsApp ou appelez le **07 68 07 72 19**, tous les jours, soir et week-end compris. Notre **exterminateur** vous propose le créneau disponible et vous dit quoi protéger en attendant. Laissez la file intacte si vous le pouvez : elle reste le meilleur guide jusqu’au nid.',
      ],
    },
    mairieNote: 'Pour des fourmis dans un parc, une école ou sur un trottoir de Vigneux-sur-Seine, signalez le lieu à la mairie, photo à l’appui. Dans une copropriété, adressez-vous au syndic ; dans un logement loué, au bailleur, par écrit et en gardant une copie.',
  },
}

export default fiche
