// Mites à Montrouge (25/12/2026). Angle : le jour du traitement vu par l’occupant ; préparer un appartement où la place manque, vivre la visite, remettre en ordre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montrouge.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92049', 'Montrouge')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Où poser le contenu des placards quand la cuisine fait trois pas de long ? Faut-il vider la penderie la veille ? Peut-on dîner chez soi le soir même ? À Montrouge, où presque tout le monde vit en appartement, nous vous expliquons comment se déroule un traitement contre les mites, avant, pendant et après.',
  societe: {
    titre: 'Une société de désinsectisation à Montrouge (92120) qui prépare la visite avec vous',
    paras: [
      'Appeler un professionnel pour des mites, c’est accepter qu’il ouvre vos placards. Dans une ville de **2,07 km²** où l’on compte plus de **22 000 habitants au km²**, chaque mètre de rangement compte, et la question pratique arrive avant toutes les autres. Notre **société de désinsectisation** y répond au téléphone : ce qu’il faut sortir, ce qui peut rester, où tout poser. Un logement bien préparé se traite mieux et retrouve plus vite sa place.',
      'La préparation dépend de l’insecte. Pour la **mite alimentaire**, le travail se concentre sur la cuisine et ses denrées sèches. Pour la **mite des vêtements**, il se déplace vers la penderie, le dessous du lit et les tapis. Inutile de retourner les deux pièces dans le doute : une photo du papillon ou du dégât, envoyée sur WhatsApp, nous indique laquelle ouvrir.',
      'Le technicien **Certibiocide** se déplace depuis **Saint-Maurice**, sept jours sur sept, à l’heure qui vous arrange, soirée et dimanche compris, sans majoration. Si les trous de vos lainages s’accompagnent de petites mues velues, parcourez avant l’appel notre page [anthrènes à Montrouge](/anthrenes/montrouge) : la visite se prépare un peu différemment.',
    ],
  },
  chiffres: [
    { valeur: '94,9 %', texte: 'des logements montrougiens étaient des appartements en 2018 : le traitement se pense donc pour des pièces petites, meublées et habitées.', source: wiki('Montrouge', 'logement en 2018 : 94,9 % d’appartements, 3,3 % de maisons') },
    { valeur: '46 324', texte: 'habitants à Montrouge sur 2,07 km² : une cuisine peut en côtoyer une autre derrière le mur, et cela se vérifie pendant la visite.', source: GEO },
    { valeur: '50 jours', texte: 'c’est la durée typique d’un cycle de mite alimentaire. La surveillance après notre passage se cale sur ce rythme.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'de congélation au moins, entre −18 et −20 °C, pour un textile fragile : à prévoir avant de promettre une robe pour samedi.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Préparer un traitement anti-mites à Montrouge : cinq logements, cinq organisations',
    intro: 'Montrouge est une ville compacte, sans grande coupure. Ce qui change d’une adresse à l’autre, c’est la place disponible, l’âge des murs et l’accès. Trouvez le cas qui ressemble au vôtre.',
    zones: [
      {
        nom: 'Autour de la place Émile-Cresp : libérer une petite cuisine',
        texte: 'Mairie, **beffroi**, église **Saint-Jacques-le-Majeur**, commerces et marché : le centre rassemble des immeubles où la cuisine peut se réduire à un couloir équipé. **Avant la visite**, dégagez la table du séjour, c’est elle qui recevra les paquets à contrôler. Un drap clair dessus fait ressortir les larves et les fils. Le technicien travaille meuble par meuble, si bien que la pièce ne se retrouve jamais entièrement vidée d’un coup.',
        photo: photoVille('montrouge', 'place-emile-cresp.jpg', 'La place Émile-Cresp à Montrouge, avec le beffroi et la mairie en arrière-plan', 'La **place Émile-Cresp** : dans les appartements du centre, la table du séjour sert de poste de tri contre les mites.', 'Ibex73', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Emile_Cresp,_Montrouge.jpg'),
      },
      {
        nom: 'Le métro Mairie-de-Montrouge : caler le rendez-vous',
        texte: 'Près de la **ligne 4**, les immeubles anciens se dressent au-dessus de cafés et de commerces de bouche. Si vous partez tôt et rentrez tard, choisissez le soir ou le samedi : le tarif reste le même. **Pendant la visite**, votre présence est utile au début, pour montrer où vous avez vu les papillons, puis à la fin, pour les consignes. Entre les deux, vous pouvez vous installer dans une autre pièce.',
        photo: photoVille('montrouge', 'metro-mairie-de-montrouge.jpg', 'L’accès à la station de métro Mairie de Montrouge et un immeuble ancien', 'La station **Mairie-de-Montrouge** : un rendez-vous contre les mites peut se fixer le soir, après le retour du travail.', 'Fmjwiki', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:M%C3%A9tro_Mairie_de_Montrouge_acc%C3%A8s_sud(1).JPG'),
      },
      {
        nom: 'La résidence Buffalo et les grands ensembles : prévenir autour de soi',
        texte: 'Dans une résidence comme **Buffalo**, avec ses immeubles autour d’un square, un papillon peut circuler par les fenêtres et les parties communes. **Avant la visite**, un mot simple aux voisins de palier rend service : ont-ils vu des mites, dans quelle pièce, depuis quand ? Personne n’est mis en cause, et le technicien sait s’il doit regarder au-delà de votre porte.',
        photo: photoVille('montrouge', 'square-buffalo.jpg', 'Le square Buffalo entre les immeubles à Montrouge', 'Le **square Buffalo** : en résidence, interroger ses voisins de palier fait partie de la préparation contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Buffalo_-_Montrouge_(FR92)_-_2023-04-10_-_1.jpg'),
      },
      {
        nom: 'Avenue Verdier et rues voisines : protéger parquets et moulures',
        texte: 'Une bonne partie de la ville date de la fin du **XIXe** et du début du **XXe siècle**, comme cet immeuble de **1897** au tympan sculpté. **Avant la visite**, signalez un parquet ciré, un tapis noué ou une boiserie ancienne : la vapeur sèche ne se règle pas de la même façon partout. **Pendant**, le technicien passe l’embout étroit entre les lames, où la laine s’accumule en poussière et nourrit les larves.',
        photo: photoVille('montrouge', 'immeuble-avenue-verdier.jpg', 'Tympan sculpté d’un immeuble de 1897, avenue Verdier à Montrouge', 'Un **immeuble de 1897**, avenue Verdier : signalez les parquets anciens, ils changent le réglage du traitement contre les mites.', 'Ralf.treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montrouge_av_verdier_30_tymphan.jpg'),
      },
      {
        nom: 'Les rares pavillons : ouvrir la cave et les combles',
        texte: 'Avec **3,3 % de maisons**, le pavillon est ici une exception, serrée entre deux immeubles. Il ajoute deux étapes à la préparation : dégager la trappe des combles et l’escalier de la cave. **Pendant la visite**, nous y cherchons un nid d’oiseau abandonné, un vieux tapis ou un carton de lainages. **Après**, ces deux lieux restent sur la liste des endroits à revoir, au même titre que la cuisine et les chambres.',
        photo: photoVille('montrouge', 'maison-avenue-gambetta.jpg', 'Un pavillon en pierre à encadrements de brique entre deux immeubles à Montrouge', 'Un **pavillon de l’avenue Léon-Gambetta** : pour une maison, l’accès aux combles se prépare avant l’arrivée du technicien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_26_Avenue_L%C3%A9on_Gambetta_-_Montrouge_(FR92)_-_2026-11-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cuisine ou penderie : quelle mite, donc quelle pièce préparer à Montrouge ?',
    intro: 'Mettez un nom sur l’insecte avant de déplacer quoi que ce soit. Vous ne viderez qu’une pièce au lieu de deux, et c’est appréciable dans un deux-pièces.',
    items: [
      {
        nom: 'Ailes à deux couleurs : préparez la cuisine',
        texte: 'Le papillon qui tourne sous le plafonnier de la cuisine a l’avant de l’aile **gris clair** et l’arrière **cuivré** : c’est la **pyrale des fruits secs**, dite mite alimentaire. Il ne s’éloigne guère du placard dont il est sorti. Repérez l’endroit où vous en voyez le plus, collez-y un bout de papier, et laissez la penderie tranquille.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses ailes en deux tons : sa présence désigne la cuisine comme pièce à préparer.' },
      },
      {
        nom: 'Un insecte sec dans le luminaire : regardez plus loin',
        texte: 'Avant la visite, dévissez le plafonnier et passez la main derrière le micro-ondes. Des papillons desséchés, même en petit nombre, prouvent que le problème ne date pas d’hier. Conservez-les dans une boîte transparente. Ils nous évitent une hésitation sur l’espèce et donnent une idée de l’**ancienneté** du foyer, puisque leur accumulation augmente avec le temps.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : rangée dans une petite boîte, elle fait gagner du temps le jour de la visite.' },
      },
      {
        nom: 'Un petit papillon doré : préparez la chambre',
        texte: 'Un reflet **doré**, moins d’un centimètre, une fuite rapide vers le fond de l’armoire : voici la **mite des vêtements**. Elle évite la lumière et l’adulte **ne se nourrit pas**. La pièce à dégager est celle où se trouvent les lainages, ainsi que le tour du lit. Si vous la voyez au salon, regardez plutôt du côté du tapis et des coussins de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si vous l’apercevez, préparez la penderie et les tapis, pas le placard à riz.' },
      },
      {
        nom: 'Un trou et des grains colorés : ne lavez pas tout de suite',
        texte: 'Le réflexe est de mettre la pièce abîmée à la machine. Photographiez-la d’abord, à l’endroit puis à l’envers. Les **tubes de soie** et les crottes, teintées comme la laine, disent quel insecte est en cause et si l’attaque est active. Après le lavage, la preuve a disparu. Isolez ensuite le vêtement dans un sac, il sera traité avec les autres.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine rongé par des mites** : prenez la photo avant le lavage, la soie et les crottes y sont encore.' },
      },
    ],
  },
  local: {
    titre: 'Vivre avec un chantier de mites dans un appartement montrougien',
    paras: [
      '**La veille.** Rien d’héroïque : faites la vaisselle, libérez une table et un coin de sol, préparez des sacs solides. Ne videz pas tout, car l’emplacement de chaque paquet aide le technicien à remonter au foyer. Une farine rangée à côté d’un sachet de noix grouillant de larves n’a pas le même statut qu’une farine trouvée à l’autre bout de la pièce.',
      '**Le jour dit.** La visite commence par vos observations, puis les meubles s’ouvrent un par un. Vous verrez sans doute des choses peu agréables : un **cocon** dans une charnière, une larve dans un pli d’emballage. C’est bon signe, puisque cela localise le problème. Le tri se décide à deux. Un aliment sain dans une boîte étanche reste chez vous ; un paquet souillé descend dans un sac noué.',
      '**Le soir même.** Après l’aspiration et la vapeur sèche, la cuisine redevient utilisable une fois sèche. Si un insecticide a été placé dans des fentes, le technicien vous donne l’heure à partir de laquelle ranger. Dans l’intervalle, les denrées contrôlées attendent dans des caisses fermées. Dormir chez soi ne pose pas de difficulté lorsque seule la cuisine a été traitée et que les consignes sont suivies.',
      '**Les semaines suivantes.** Un papillon peut encore sortir d’un cocon qui avait échappé au passage, d’où l’intérêt des pièges de surveillance. Notez la date et la pièce. Une courbe qui descend est rassurante, une courbe qui stagne nous fait revenir. Le grand rangement définitif, avec bocaux et housses, se fait à ce moment-là, sans précipitation.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montrouge (92120) : le déroulé, porte ouverte puis porte refermée',
    etapes: [
      { t: 'Au téléphone', x: 'Vous décrivez l’insecte, la surface et la place dont vous disposez. Nous annonçons un prix, **dès 120 € TTC** pour la cuisine ou la penderie, ou un devis gratuit pour l’appartement entier, et nous vous envoyons les consignes de préparation ([détail des tarifs](/tarifs/mites)).' },
      { t: 'À l’arrivée', x: 'Le technicien fait le tour avec vous, une lampe à la main : plafond, dessus de meubles, étagères, plinthes, tapis. Il délimite la zone et vous montre ce qu’il a repéré avant de toucher à quoi que ce soit.' },
      { t: 'Pendant le traitement', x: '**Aspiration** des fentes, **vapeur sèche** sur les surfaces compatibles, mise à part des textiles destinés au **froid**, puis **insecticide ciblé** dans les interstices si la situation l’exige. Vos aliments, votre linge et votre literie sont tenus à l’écart.' },
      { t: 'Avant de repartir', x: 'Les **pièges à phéromones** sont posés, les consignes écrites, l’attestation remise si vous en avez besoin. Vous savez quand ranger, quoi surveiller et comment activer la **garantie 1 an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montrouge (92120) : cinq visites types racontées de l’intérieur',
    cas: [
      { t: 'Le deux-pièces sans la moindre place libre', x: 'Imaginons une cuisine ouverte sur un séjour encombré. Le technicien procède par tiers : un meuble vidé, contrôlé, traité, rempli de boîtes fermées, puis le suivant. La table basse suffit comme plan de tri. La méthode est plus lente, mais personne ne campe au milieu des paquets.' },
      { t: 'Le télétravail dans la pièce d’à côté', x: 'Situation type d’un occupant en réunion à distance. La vapeur et l’aspirateur font du bruit, mieux vaut nous donner vos créneaux. La partie sonore se groupe, et l’inspection silencieuse occupe le reste. Seule la pièce traitée doit rester libre.' },
      { t: 'Le nourrisson et la penderie de laine', x: 'Des larves trouvées dans une couverture, un tout-petit dans la chambre voisine : on privilégie dans ce cas l’aspiration, la vapeur sèche et le froid. Les textiles sortent en sacs fermés, le lit est tenu à distance, et la discussion sur un éventuel produit a lieu avant, jamais après.' },
      { t: 'L’appartement occupé quelques semaines par an', x: 'Une résidence secondaire peut offrir plusieurs mois de calme à des larves de mites des vêtements. Une personne munie des clés nous ouvre, nous montrons l’état des placards à l’occupant en photos, puis nous traitons les textiles restés sur place et laissons des pièges.' },
      { t: 'Le café au rez-de-chaussée, l’habitant au-dessus', x: 'Supposons des papillons à la fois dans la réserve d’un café et au premier logement. Deux visites coordonnées valent mieux qu’une. L’exploitant prépare ses sacs de sucre et de farine, l’habitant ses placards, et les traitements se suivent sans laisser à l’insecte le temps de changer d’étage.' },
    ],
  },
  quiPaie: {
    titre: 'Avant de réserver un traitement à Montrouge : qui signe le devis ?',
    paras: [
      'Il vaut mieux trancher la question avant la visite. Si l’infestation est née de vos provisions ou de vos lainages, le devis est en principe au nom de **l’occupant**. Propriétaire ou locataire, la logique est identique : l’origine se trouve dans l’usage des lieux.',
      'Un **locataire** qui découvre des cocons en emménageant prévient son propriétaire avant toute commande. La **loi du 6 juillet 1989** (article 6) exige un logement exempt d’infestation de nuisibles, et la notion de **logement décent** va dans le même sens. Envoyez des photos datées et attendez la réponse écrite, sauf si des denrées d’un jeune enfant sont menacées.',
      'Lorsque plusieurs cuisines d’une même cage d’escalier sont touchées, le **syndic** peut coordonner l’inspection des parties communes, dont la désinsectisation est une charge récupérable. Notre article sur [le partage des frais en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) contient les démarches à suivre.',
    ],
  },
  faq: [
    { q: 'Dois-je vider tous mes placards avant votre visite à Montrouge ?', a: 'Non. Laissez les denrées à leur place, l’ordre des paquets nous renseigne sur le foyer. Libérez seulement une table et le devant des meubles. Le technicien vide au fur et à mesure et vous rend une étagère avant de passer à la suivante.' },
    { q: 'Combien coûte un traitement de mites dans un appartement de Montrouge ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou une penderie. Un appartement entier, plusieurs chambres ou un commerce demandent un devis, toujours gratuit. Consultez les [tarifs contre les mites](/tarifs/mites) pour savoir ce qui fait varier la somme.' },
    { q: 'Je n’ai pas de place pour poser mes vêtements : comment traiter la penderie ?', a: 'Par moitiés. Les vêtements d’un côté vont sur le lit, dans des sacs fermés, le temps d’assainir l’espace libéré, puis on inverse. Le matelas est protégé par les sacs et n’est jamais traité avec un insecticide.' },
    { q: 'Pouvez-vous venir à Montrouge après 19 heures ?', a: 'Oui, les soirs et les week-ends font partie de nos horaires habituels, sans majoration. Pensez au voisinage si votre immeuble est sonore : l’aspiration se fait en début de visite, l’inspection et la pose des pièges ensuite.' },
    { q: 'Des papillons arrivent dans ma cuisine de la résidence Buffalo alors que tout est en bocaux : que préparer ?', a: 'Un relevé simple : jour, heure, fenêtre ouverte ou fermée, pièce concernée. Demandez aux voisins de palier s’ils ont le même souci. Nous inspectons d’abord chez vous, pour écarter un cocon oublié, puis les abords de la porte et des gaines.' },
    { q: 'Mon parquet ancien, avenue Verdier, supporte-t-il la vapeur sèche ?', a: 'Elle apporte peu d’humidité, mais une cire ou un vernis fragile mérite de la prudence. Le technicien examine le sol et choisit. L’aspiration minutieuse des rainures reste possible sur tous les parquets, et le tapis peut être traité séparément.' },
    { q: 'Mes achats au marché du centre de Montrouge risquent-ils d’apporter des mites ?', a: 'Tout aliment sec peut en contenir, où qu’il soit acheté, car la contamination précède parfois la vente. L’habitude utile consiste à le transférer dans une boîte étanche dès le retour, plutôt qu’à changer de fournisseur. Si des larves apparaissent, elles y restent enfermées.' },
    { q: 'Peut-on laisser les clés de mon logement de Montrouge à un proche pour la visite ?', a: 'Oui, si ce proche connaît les pièces touchées ou peut vous joindre. Il nous faut un accord pour jeter une denrée ou décider du sort d’un vêtement. Nous vous adressons ensuite les consignes et les photos du foyer trouvé.' },
    { q: 'Combien de temps faut-il attendre avant de ranger la nourriture ?', a: 'Après une aspiration et un passage de vapeur, le temps que l’étagère sèche. Après un insecticide appliqué dans des fentes, le délai dépend du produit et vous est donné sur place. Ne remettez que des aliments contrôlés, dans des boîtes fermées.' },
    { q: 'Mes enfants peuvent-ils rester pendant le traitement ?', a: 'Dans une autre pièce, oui, quand nous travaillons par aspiration et vapeur sèche. La pièce où un produit est appliqué reste fermée jusqu’à l’heure convenue. Signalez une allergie, un asthme ou une grossesse au moment du rendez-vous : la méthode peut être adaptée.' },
    { q: 'Que faire de mon chat ou de mon oiseau le jour de la visite ?', a: 'Installez-le dans une pièce non concernée, avec sa gamelle. Emportez aussi ses croquettes ou ses graines sur la table de tri : elles font partie des aliments où la mite alimentaire se plaît. L’animal retrouve sa place habituelle quand le technicien le confirme.' },
    { q: 'Faut-il laver les étagères au vinaigre avant votre arrivée ?', a: 'Ce n’est pas nécessaire, et cela peut effacer les traces qui mènent au foyer. Un lavage n’atteint ni les cocons des charnières ni ceux du plafond. Gardez votre énergie pour le nettoyage d’après traitement, une fois l’étagère sèche et la consigne donnée.' },
    { q: 'Dois-je envoyer mes manteaux au pressing avant ou après le traitement ?', a: 'Dans la foulée, en prévenant que la pièce a été exposée aux mites, et en sac fermé. Le nettoyage à sec convient aux lainages selon leur étiquette. Ne les remettez dans la penderie qu’après le traitement de celle-ci, sinon ils y retrouveraient les larves.' },
    { q: 'La bombe insecticide achetée en attendant est-elle une bonne idée ?', a: 'Non. Elle touche les papillons en vol, pas les larves dans les denrées ni les cocons dans les fentes, et elle peut souiller vos aliments. Elle disperse aussi votre attention. Un sac noué et une photo font avancer les choses bien davantage.' },
    { q: 'À quoi servent les pièges que vous laissez derrière vous ?', a: 'À compter. Ils attirent les **mâles** et montrent si l’activité baisse. Ils n’arrêtent ni les pontes ni les larves, c’est pourquoi nous les posons après le traitement et non à sa place. Une photo du piège, prise de temps en temps, nous suffit pour suivre la tendance.' },
    { q: 'Combien de temps des larves peuvent-elles survivre dans ma penderie ?', a: 'Le cycle de la mite des vêtements s’étend d’**un mois à deux ans**, selon la chaleur et la nourriture. Une penderie intacte depuis l’hiver dernier peut donc en héberger encore. C’est la raison pour laquelle nous contrôlons aussi les pièces sans trou visible.' },
    { q: 'Les mites risquent-elles de nous piquer pendant que nous préparons la pièce ?', a: 'Non, aucune des deux espèces ne pique. Des gants et un sac suffisent pour manipuler un aliment infesté. Si vous avez des marques sur la peau, cherchez un autre responsable, par exemple du côté des [puces à Montrouge](/puces/montrouge).' },
    { q: 'Que se passe-t-il si vous trouvez deux infestations, cuisine et penderie ?', a: 'Cela arrive, sans lien entre elles, puisque les deux insectes n’ont pas la même nourriture. Nous vous montrons les deux foyers et adaptons le devis avant de continuer. Rien n’est ajouté sans votre accord.' },
    { q: 'Intervenez-vous contre les mites de l’autre côté des limites de Montrouge ?', a: 'Oui : dans le [14e arrondissement de Paris](/mites/paris-14), à [Malakoff](/mites/malakoff), [Châtillon](/mites/chatillon), [Bagneux](/mites/bagneux), [Arcueil](/mites/arcueil) et [Gentilly](/mites/gentilly). Le déroulé est partout celui de notre page [service mites](/services/mites).' },
    { q: 'Comment réserver une visite contre les mites à Montrouge ?', a: 'Composez le **07 68 07 72 19** ou écrivez sur WhatsApp, avec une photo et vos disponibilités. L’**exterminateur** confirme l’espèce, le prix, le créneau et la courte liste de ce que vous aurez à préparer. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Montrouge', 'superficie, bâti, résidence, métro, logement en 2018'),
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
      titre: 'Se débarrasser des mites à Montrouge (92120) : le programme en 7 repères',
      points: [
        '**J moins quelques jours** : une photo, un prix, une liste courte de préparation.',
        '**La veille** : une table libre, des sacs solides, les paquets laissés en place.',
        '**L’arrivée** : tour du logement et recherche du foyer avec vous.',
        '**Le traitement** : aspiration, vapeur sèche, froid, insecticide dans les seules fentes.',
        '**Le prix** : dès 120 € TTC la pièce, sur devis au-delà ([tarifs](/tarifs/mites)).',
        '**L’après** : rangement en boîtes, pièges de contrôle, garantie d’un an.',
        '**L’urgence** : 7 jours sur 7, soir et week-end au tarif habituel.',
      ],
    },
    barometre: 'Les durées qui rythment cette page, cycle, éclosion, congélation, proviennent des sources indiquées en fin de page. Lecture utile avant la visite : [les mites alimentaires, du paquet au plafond](/blog/mites-alimentaires-cuisine) ou [les mites des vêtements et leurs traitements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous hésitez entre deux pièces à préparer ? Notre article [mite alimentaire ou mite des vêtements, les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous évitera de vider la mauvaise.',
    methodes: {
      titre: 'Élimination des mites en appartement à Montrouge : bruit, délai, place, ce que chaque méthode demande',
      intro: 'Sur le papier, toutes les méthodes se valent. Dans quarante mètres carrés, elles n’ont pas les mêmes conséquences pratiques. Voici ce que chacune implique pour vous.',
      items: [
        { t: 'L’aspiration', x: 'Bruyante mais rapide, sans délai de retour. Elle demande un accès aux angles et aux plinthes. Le sac plein, bien fermé, quitte l’appartement à la fin.' },
        { t: 'La vapeur sèche', x: 'Elle laisse une surface tiède et légèrement humide, vite sèche. Idéale pour une étagère, une moquette ou un canapé qui la tolère. La pièce est utilisable dans la foulée, fenêtre ouverte.' },
        { t: 'Le froid', x: 'Silencieux et doux pour la fibre, mais long. Il faut un volume de congélation suffisant et accepter de se passer du vêtement. Nous le réservons aux pièces qui ne supportent rien d’autre.' },
        { t: 'L’insecticide en fente', x: 'Discret, posé en petite quantité par un titulaire du Certibiocide. Il impose des placards vides et un délai avant rangement. Nous ne l’employons pas quand les autres moyens règlent le foyer.' },
        { t: 'Le piège à phéromones', x: 'Il ne prend aucune place et ne demande rien, sinon de ne pas le déplacer. Son rôle s’arrête à la surveillance : il dit si le calme est revenu.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Montrouge pour un logement occupé',
      items: [
        { t: 'Des consignes courtes', x: 'Quelques lignes par message, propres à votre logement, et non une liste standard de deux pages.' },
        { t: 'Un chantier par petites zones', x: 'Nous rendons une étagère avant d’en vider une autre. Le séjour reste praticable.' },
        { t: 'Des horaires de ville', x: 'Tôt, tard, samedi ou dimanche : le calendrier s’adapte et le prix ne bouge pas.' },
        { t: 'Un voisinage épargné', x: 'Véhicule banalisé si vous le demandez, bruit regroupé, paliers laissés propres.' },
        { t: 'Des choix expliqués', x: 'Vous savez pourquoi une étagère reçoit de la vapeur et une autre un produit, avant que cela commence.' },
        { t: 'Un après-vente réel', x: 'La garantie court pendant un an et l’attestation sert auprès du bailleur comme du syndic.' },
      ],
    },
    attente: {
      titre: 'La veille du passage à Montrouge : préparer sans tout bouleverser',
      faire: [
        'Dégager une **table** et la couvrir d’un drap clair.',
        'Prévoir des **sacs épais** et du ruban adhésif.',
        'Repérer par un **papier** les endroits où volent les papillons.',
        'Écarter du mur les **meubles légers**, si vous le pouvez.',
        'Vérifier que la **cave** est accessible et sa clé disponible.',
      ],
      eviter: [
        'Vider et **mélanger** toutes les denrées dans un même carton.',
        'Laver l’étagère **suspecte** juste avant l’inspection.',
        'Déplacer un **tapis atteint** d’une pièce à l’autre.',
        'Vaporiser un **parfum d’ambiance** ou un aérosol dans l’armoire.',
        'Poser les vêtements sains sur la **pile à contrôler**.',
      ],
      note: 'Pendant le rangement, vous tombez sur des mues velues au pied d’une plinthe ? Mettez-les dans une boîte et consultez notre article sur [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Montrouge, deux choses pèsent sur le prix : le nombre de pièces à traiter et l’accès aux rangements. Un petit appartement encombré peut demander plus de soin qu’un grand logement vide. Nous vous donnons le prix avant la visite, sur photos.',
    garantie: {
      titre: 'Après la visite à Montrouge : comment fonctionne la garantie d’un an',
      paras: [
        'Le lendemain, un papillon traverse la cuisine. Faut-il s’alarmer ? Non : il avait probablement déjà quitté sa nourriture au moment du passage. Laissez le piège faire son relevé et continuez à fermer vos boîtes. C’est la répétition qui compte, pas l’apparition isolée.',
        'Si les captures se maintiennent ou si une larve toute fraîche se montre, prévenez-nous avec une photo. La **garantie** couvre une année : nous reprenons l’inspection, élargissons la zone et appliquons un nouveau traitement si besoin. La préparation sera plus simple, puisque vous connaîtrez déjà la marche à suivre.',
      ],
    },
    pros: {
      titre: 'Commerces et bureaux de Montrouge : une visite contre les mites sans baisser le rideau',
      intro: 'De l’avenue **Aristide-Briand**, l’ancienne route d’Orléans, aux rues du centre, la ville travaille autant qu’elle habite. La préparation d’un local professionnel suit la même idée : gêner le moins possible.',
      items: [
        { t: 'Cafés, restaurants, traiteurs', x: 'Nous venons entre deux services ou après la fermeture. Les sacs ouverts sont isolés, les rayonnages traités sans contact avec les denrées, conformément au souci d’hygiène du règlement (CE) n° 852/2004.' },
        { t: 'Boulangeries et pâtisseries', x: 'Farine, noix, chocolat : tout le menu de la mite alimentaire. Nous contrôlons par zones, au moment où le fournil est arrêté, et laissons des pièges de suivi.' },
        { t: 'Bureaux et espaces partagés', x: 'Le placard à café et la moquette de la salle de réunion se vérifient le soir. Les salariés trouvent le lendemain une consigne affichée et des étagères sèches.' },
        { t: 'Retouches et pressings', x: 'Des vêtements de laine arrivent chaque jour de l’extérieur. Un portant réservé aux arrivées et un contrôle visuel limitent l’entrée des larves ; nous traitons le local sur devis.' },
      ],
    },
    prevention: {
      titre: 'Remettre en ordre après les mites : cinq idées pour les petits espaces de Montrouge',
      items: [
        { t: 'Des boîtes qui s’empilent', x: 'Rectangulaires, à joint, transparentes : elles gagnent de la place et laissent voir ce qui bouge.' },
        { t: 'Des achats plus courts', x: 'Dans une petite cuisine, un kilo fini vaut mieux que trois kilos oubliés. La mite profite de la durée.' },
        { t: 'Une housse par lainage', x: 'Propre, sec, fermé : le trio à respecter avant de glisser un pull sous le lit.' },
        { t: 'Un tapis que l’on soulève', x: 'Choisissez un jour fixe pour aspirer dessous. Les larves évitent les endroits que l’on dérange.' },
        { t: 'Une cave sans laine', x: 'Les couvertures y sont hors de vue, donc hors de contrôle. Donnez-les propres, ou remontez-les.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montrouge (92120) : quand il n’est plus temps de préparer',
      paras: [
        'Des larves dans l’alimentation d’un bébé, un café qui ouvre dans quelques heures, un costume de cérémonie rongé : on oublie alors la table libre et les sacs prêts. En cas d’**urgence**, nous venons dans le logement tel qu’il est et nous organisons le tri sur place.',
        'Joignez-nous au **07 68 07 72 19**, tous les jours, ou envoyez une vidéo sur WhatsApp. L’**exterminateur** vous dicte les deux gestes prioritaires, vous donne le prix et vous dit quand il peut être à Montrouge.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement, la **mairie** de Montrouge vous renverra vers votre **propriétaire** ou votre **syndic**. Elle peut toutefois être saisie, par son service d’hygiène, si un logement insalubre ou un local délaissé entretient des insectes dans l’immeuble.',
  },
}

export default fiche
