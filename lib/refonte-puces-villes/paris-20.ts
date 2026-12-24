// Puces à Paris 20e (75020) : page refondue le 24/12/2026. Angle : budget et priorités du ménage, quoi laver, quoi garder,
// quoi jeter. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-20.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75120', 'Paris 20e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 20e Arrondissement (75120) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75120' }
const WIKI_P20 = wiki('20e arrondissement de Paris', 'quartiers administratifs, limites, passé industriel, parcs et jardins')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Quand des puces s’invitent, le premier réflexe coûte cher : on remplit des sacs, on jette le tapis, on rêve d’un canapé neuf. Stop. Presque tout peut être sauvé, à condition de savoir par où commencer. Pour les foyers du 20e, voici comment ranger ses affaires en trois piles, dépenser au bon endroit et garder son salon.',
  societe: {
    titre: 'Société de désinsectisation à Paris 20e (75020) : dépenser moins en meubles, mieux en traitement',
    paras: [
      'Un matelas, un canapé, deux tapis et la literie des enfants : remplacer tout cela pour des puces, c’est payer très cher une erreur de diagnostic. L’insecte ne vit pas dans la valeur des objets, il vit dans la poussière qu’ils retiennent. Notre **société de désinsectisation** vous aide à faire la différence entre un textile qui se lave, un meuble qui se traite et une vieille mousse qui n’en vaut plus la peine. La dernière catégorie est en général plus petite qu’on ne le craint.',
      'Le budget compte, et il n’y a aucune honte à le dire au téléphone. Dans l’arrondissement, **53,5 %** des ménages se composent d’une seule personne et **10,8 %** sont des familles monoparentales : une dépense imprévue y repose sur un seul adulte. Raison de plus pour ne pas l’éparpiller en achats inutiles. Vous nous dites ce que vous pouvez préparer vous-même, nous vous disons ce qui demande un professionnel, et le devis, gratuit, arrive avant toute décision.',
      'L’équipe se déplace depuis **Saint-Maurice**, tout près de l’est parisien, chaque jour de la semaine, le soir et le week-end aussi. Les techniciens ont le **Certibiocide**. Un même budget ne doit pas servir à combattre le mauvais insecte : en cas de doute, comparez avec nos pages du 20e sur les [punaises de lit](/punaises-de-lit/paris-20), les [cafards](/cafards/paris-20) ou les [rats et souris](/deratisation/paris-20).',
    ],
  },
  chiffres: [
    { valeur: '90 %', texte: 'environ des œufs d’une moquette partent à l’aspirateur. C’est le geste le plus rentable de toute la liste, et vous possédez sans doute déjà l’appareil.', source: WIKI_FELIS },
    { valeur: '55,2 %', texte: 'des résidences principales du 20e ont une ou deux pièces, soit 53 702 logements. Trier dans un petit espace demande un ordre précis, faute de pièce tampon.', source: INSEE },
    { valeur: '47 884', texte: 'ménages y occupent leur logement depuis dix ans ou plus. En dix ans, on accumule des couvertures, des tapis et des cartons : le tri fait partie de la préparation.', source: INSEE },
    { valeur: '50 %', texte: 'des puces d’un foyer sont encore à l’état d’œufs, selon la répartition courante. Un achat dirigé contre les seuls adultes laisse passer la génération suivante.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Paris 20e : ce que l’on garde et ce que l’on jette, de Belleville à Charonne',
    intro: 'Belleville, Saint-Fargeau, Père-Lachaise, Charonne : quatre quartiers administratifs et des logements très différents. À chaque adresse, nous avons associé une décision de tri que l’on repousse trop facilement.',
    zones: [
      {
        nom: 'Rue de Belleville : le canapé trouvé au coin de la rue',
        texte: 'Dans une rue animée, un meuble déposé sur le trottoir trouve preneur en une heure. Gratuit ? Pas s’il abrite des cocons. Avant de le monter, retournez-le en plein jour, ouvrez les fermetures, passez une feuille blanche dans les plis. Au moindre doute sur son passé, laissez-le. Et si vous l’avez déjà chez vous, ne le remettez pas dehors sans l’emballer : le suivant ferait la même mauvaise affaire. La réponse dépend de son état, pas de son prix. Une structure saine avec des housses lavables mérite une inspection avant toute condamnation.',
        photo: photoVille('paris-20', 'rue-de-belleville.jpg', 'La rue de Belleville, ses commerces et ses immeubles', 'La **rue de Belleville** : un meuble récupéré dehors s’inspecte avant l’escalier, pas une fois au salon.', 'Aleksandr Zykov', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Belleville_June_2010.jpg'),
      },
      {
        nom: 'Rue de la Mare et alentours : la chambre des enfants d’abord',
        texte: 'Un petit appartement familial, des lits superposés, une montagne de peluches : par quoi commencer ? Par le sol. Tapis de jeu, descente de lit, coussins et doudous tombés sous le sommier passent avant les étagères. On lave une première machine avec ce qui sert chaque nuit, on range le reste dans des sacs fermés étiquetés « à laver ». Inutile de tourner dix machines le même soir. Les jouets en plastique s’essuient et se déposent dans une caisse à couvercle. Les livres restent où ils sont.',
        photo: photoVille('paris-20', 'rue-de-la-mare.jpg', 'La rue de la Mare à Paris 20e, immeubles à balcons et marquage école sur la chaussée', 'La **rue de la Mare** et son marquage d’école : chez une famille, le tapis de jeu passe avant les étagères.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mare_-_Paris_XX_(FR75)_-_2024-11-17_-_1.jpg'),
      },
      {
        nom: 'La Campagne à Paris : le cabanon où l’on met « tout ce qui peut servir »',
        texte: 'Quelques rues de maisons avec jardinet donnent à l’arrondissement un air de village. L’Insee y compte 1 279 maisons en tout. Une maison permet de stocker, et c’est son piège : coussins d’extérieur, vieille niche, tapis roulés, couverture du chien précédent. Ouvrez le cabanon et posez une question à chaque textile : « T’ai-je utilisé depuis deux ans ? » Un non le condamne, un oui le conduit à la machine. Moins il reste de choses au sol, plus l’inspection va vite. Une maison se chiffre sur devis, d’après ses niveaux et ses dépendances.',
        photo: photoVille('paris-20', 'campagne-a-paris.jpg', 'Les maisons de ville à un étage, leurs grilles et leurs jardinets dans une rue de la Campagne à Paris', 'À la **Campagne à Paris**, les maisons ont de quoi stocker : la vieille niche et les coussins oubliés se trient en premier.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_20e_La_Campagne_%C3%A0_Paris_289.jpg'),
      },
      {
        nom: 'Cours et passages pavés : l’atelier devenu logement',
        texte: 'Le 20e a été une terre d’ateliers, de fonderies et de fabriques. Un local transformé en habitation peut garder un sol brut, une mezzanine, de grandes hauteurs. Là, la bonne dépense n’est pas le remplacement du tapis, c’est la chasse aux recoins : joints larges, dessous d’escalier, estrade en bois. Regardez aussi ce qui sépare l’espace de travail de l’espace de nuit. Un rouleau de tissu professionnel ne se lave pas comme une couette ; montrez-le-nous avant de décider de son sort.',
        photo: photoVille('paris-20', 'cite-aubry.jpg', 'La cité Aubry à Paris 20e, voie pavée en pente entre des façades à volets et un mur végétalisé', 'La **cité Aubry** et ses pavés : dans un ancien local, on traite les recoins avant de songer à racheter des meubles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Aubry_-_Paris_XX_(FR75)_-_2021-05-28_-_1.jpg'),
      },
      {
        nom: 'Les grandes résidences : la cave, le balcon et les encombrants',
        texte: 'En résidence, on déplace facilement le problème : du salon au balcon, du balcon à la cave, de la cave au local commun. Chaque étape disperse des œufs. Décidez une seule fois, là où se trouve l’objet. S’il part, il est emballé dans la pièce et sort le jour de l’enlèvement. S’il reste, il attend le technicien. Le 20e compte 30 876 ménages dans un logement HLM loué vide : si votre immeuble en fait partie, demandez à l’agence les règles pour les encombrants et prévenez-la si un local collectif est touché.',
        photo: photoVille('paris-20', 'jardin-casque-d-or.jpg', 'La pelouse et l’aire de jeux du jardin Casque-d’Or à Paris 20e, devant des immeubles à balcons', 'Des immeubles à balcons derrière le **jardin Casque-d’Or** : un balcon n’est pas une salle d’attente pour tapis infesté.', 'Guilhem Vellut from Paris, France', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Casque_d%27or_@_Paris_(32553972274).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant d’acheter quoi que ce soit : vérifier que ce sont bien des puces',
    intro: 'La dépense la plus inutile est celle que l’on fait contre un autre insecte. Une feuille blanche, un ruban adhésif et la lampe du téléphone suffisent pour chercher ces quatre signes. Coût de l’opération : dix minutes.',
    items: [
      {
        nom: 'L’adulte : à attraper avant de sortir la carte bancaire',
        texte: 'Un corps brun et étroit de **1 à 3 millimètres**, pas d’ailes, une détente surprenante. Il se prend au ruban adhésif, collé sur une feuille avec la date. L’espèce la plus répandue sur les animaux domestiques est la puce du chat, à plus de 90 %, chez les chiens aussi. Si l’insecte capturé marche lentement et ressemble à une lentille, arrêtez tout : la méthode et le budget ne seront pas les mêmes.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : l’avoir identifiée évite d’acheter contre un insecte qui n’est pas là.' },
      },
      {
        nom: 'La larve : elle désigne ce qui doit être traité',
        texte: 'Fil pâle et mobile, sans pattes, caché à la base des fibres. Là où elle se trouve, l’objet et le sol voisin entrent dans la pile « à traiter ». Là où l’on n’en voit pas, on évite de jeter par principe. L’aspirateur a du mal avec elle : il n’en retire qu’entre **15 et 27 %** dans une moquette. Voilà ce que paie une intervention : le régulateur de croissance qui l’empêche de devenir adulte.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : elle sépare l’objet à traiter de l’objet que l’on allait jeter pour rien.' },
      },
      {
        nom: 'Le cocon : la raison pour laquelle on ne s’arrête pas trop tôt',
        texte: 'Enveloppe de soie et de poussière, difficile à voir, solidement fixée. L’adulte peut mettre longtemps à en sortir, jusqu’à **douze mois** au frais. Un carton de linge oublié en contient peut-être un. C’est pour cette raison qu’un objet rangé à la cave n’est pas « réglé », et qu’une pièce calme depuis une semaine demande encore quelques passages d’aspirateur. Le temps coûte peu, l’arrêt prématuré coûte davantage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** contre une plinthe : ce que l’on oublie derrière un meuble finit par ressortir.' },
      },
      {
        nom: 'Les piqûres : une alerte gratuite, pas une facture',
        texte: 'Boutons rouges rapprochés, aux chevilles ou sous le genou : l’alerte est sérieuse. Elle ne justifie pas de tout remplacer. Écrivez la pièce, l’heure, la personne touchée ; cette petite enquête oriente mieux qu’une liste d’achats. Si la peau s’enflamme ou si un enfant se gratte jusqu’au sang, voyez un pharmacien ou un médecin. L’outil [identifier un nuisible](/identifier-nuisible) aide à trier les insectes possibles.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : on note où et quand, on ne court pas acheter un nouveau matelas.' },
      },
    ],
  },
  local: {
    titre: 'Laver, garder, jeter : les trois piles d’un foyer du 20e, dans le bon ordre',
    paras: [
      '**Pile 1 : ce qui se lave, et vite.** Le couchage de l’animal ouvre la liste, suivi des plaids du canapé, des draps en contact avec le sol, des housses, des tapis de bain et des vêtements restés par terre. La température visée est de 60 °C, si l’étiquette l’accepte. Portez le linge jusqu’à la machine dans un sac fermé, à la laverie comme chez vous. Une fois sec, rangez-le hors de la zone touchée. Les vêtements suspendus et propres n’ont pas à repasser en machine : vous économisez de l’eau, du courant et une journée.',
      '**Pile 2 : ce qui se garde, sans se laver.** Matelas, canapé, sommier, parquet, tapis trop grand : leur place est chez vous. On les aspire lentement, coutures et dessous compris, puis on les laisse au technicien. La vapeur sèche et le traitement ciblé sont faits pour eux. Ajoutez à cette pile les meubles en bois, les appareils, les livres et la vaisselle, qui ne posent pas de problème particulier. En pratique, l’essentiel d’un logement se trouve ici. Répétez-le-vous à vingt-trois heures, quand l’envie de tout sortir devient forte.',
      '**Pile 3 : ce qui se jette, à trois conditions.** L’objet est usé, il a servi de couchage ou a été infesté, il ne peut être ni lavé ni traité correctement. Si les trois sont réunies, partez sans regret : un vieux coussin en mousse, un tapis effiloché, un panier en miettes. Emballez dans la pièce, scellez, écrivez « infesté, ne pas récupérer » et demandez l’enlèvement prévu pour les encombrants. Un objet qui appartient au bailleur ne va jamais dans cette pile sans son accord écrit.',
      '**Et l’argent, on le met où ?** D’abord dans la santé de l’animal, chez le vétérinaire, faute de quoi tout recommence. Ensuite dans le traitement du logement, là où les larves ont été trouvées. Puis, si nécessaire, dans une housse ou un panier lavable. Le canapé neuf arrive en dernier, une fois le calme revenu : le livrer au milieu de l’infestation reviendrait à offrir une nouvelle adresse aux puces. Vos bras font le reste, avec un aspirateur et des sacs.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 20e (75020) : où va votre argent, étape par étape',
    etapes: [
      { t: 'Avant : une estimation gratuite', x: 'Décrivez les pièces, les sols, l’animal et ce que vous pensiez jeter. Joignez des photos par WhatsApp. Pour un appartement, l’intervention commence à **120 € TTC**. Maison, atelier, commerce ou résidence : le prix se calcule sur devis. Pour comprendre ce qui le compose, parcourez la page [combien coûte un traitement anti-puces](/tarifs/puces).' },
      { t: 'Pendant : une inspection qui évite des achats', x: 'Le technicien contrôle les trois piles avec vous. Un matelas promis à la benne peut revenir du bon côté, un joli tapis peut demander une décision. Il repère les larves, les joints, les plinthes, et délimite ce qui doit être traité. Rien n’est ajouté pour gonfler la surface.' },
      { t: 'Ensuite : deux actions sur les surfaces utiles', x: 'L’**insecticide professionnel** agit sur les adultes ; le **régulateur de croissance** empêche œufs et larves d’assurer la relève. La vapeur sèche traite les textiles que l’on garde et qui la supportent. Vous sortez avec l’animal pendant l’application et rentrez à l’heure fixée.' },
      { t: 'Après : votre part du travail', x: 'Aspirez tous les jours ou un jour sur deux, videz dehors, relavez le panier. Des puces peuvent encore apparaître pendant deux semaines environ. Un autre passage n’est programmé que **si besoin**. L’attestation et la **garantie d’un an** complètent l’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 20e (75020) : cinq budgets types, cinq arbitrages',
    cas: [
      { t: 'Le canapé condamné trop tôt', x: 'Exemple type : une locataire veut descendre son convertible au local à encombrants. L’inspection trouve des larves sous le tapis, pas dans la structure. Le tapis, usé, est jeté ; le canapé reçoit la vapeur sur ses tissus et reste. Le sol est traité. La dépense la plus lourde n’a pas eu lieu.' },
      { t: 'Le studio qui déborde', x: 'Exemple type : vingt mètres carrés, dix ans de vie, des sacs jusqu’au plafond. Avant tout traitement, on dégage un passage le long des murs et l’on vide le dessous du lit. Un ami garde deux caisses fermées et saines. Si l’encombrement dépasse ce que l’on peut trier seul, notre page [nettoyage Diogène à Paris 20e](/nettoyage-diogene/paris-20) présente une autre forme d’aide.' },
      { t: 'La famille et ses six machines', x: 'Exemple type : une mère et deux enfants comptent leurs lessives. On réduit la liste aux draps, au plaid, au tapis de jeu et au couchage du chat. Six machines deviennent trois. Les manteaux et le linge plié dans l’armoire restent en paix. Le budget gagné sert à la consultation du vétérinaire.' },
      { t: 'Le bric-à-brac de la remise', x: 'Exemple type : dans une petite maison, le chien dort dans la remise au milieu de tapis récupérés. Deux sont lavables, quatre partent. Le reste de la pièce est vidé, inspecté puis traité. Le chien reçoit un seul couchage, facile à passer en machine. Le devis couvre les zones touchées, pas les trois niveaux.' },
      { t: 'La boutique de vêtements d’occasion', x: 'Exemple type : une commerçante découvre des puces dans son arrière-boutique après l’arrivée d’un lot. Elle isole les cartons, suspend les ventes concernées et photographie. Le sol et la réserve sont inspectés, les pièces lavables traitées à la machine. Jeter tout le stock aurait coûté bien plus que d’en trier un lot.' },
    ],
  },
  quiPaie: {
    titre: 'Frais de puces dans le 20e : ne pas payer ce qui ne vous revient pas, ne pas attendre ce qui vous revient',
    paras: [
      'Avant de sortir votre argent, demandez-vous d’où viennent les puces. Vous venez d’arriver, sans animal, et elles étaient là ? Écrivez au propriétaire ou au bailleur social. La loi du 6 juillet 1989 lui demande de remettre un logement décent, sans infestation d’espèces nuisibles et parasites. Avec **67,7 %** de locataires parmi les ménages du 20e, ce courrier est un réflexe utile. Photos, date d’entrée, copie de l’état des lieux : trois pièces jointes qui ne coûtent rien.',
      'Vos puces sont arrivées avec votre chat ou avec le canapé de la rue ? La note est pour vous, en principe. La bonne économie consiste alors à agir tant qu’une seule pièce est touchée. Si l’infestation vient d’une cave ou d’un escalier, c’est au syndic ou au bailleur de faire traiter ces espaces ; la désinsectisation des parties communes entre dans les charges récupérables. Ne réglez pas pour l’immeuble en espérant vous faire rembourser : demandez d’abord un accord écrit.',
      'Un désaccord ne doit pas vous coûter plus que le problème. L’ADIL de Paris répond gratuitement aux questions de logement, et le recours à un conciliateur de justice est sans frais. Si la dépense déséquilibre votre mois, parlez-en aussi au service social dont vous dépendez, qui connaît les aides possibles. Nous ne pouvons rien promettre à sa place. Pour rassembler vos arguments, partez de [qui paie les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Faut-il jeter son matelas à cause des puces ?', a: 'Rarement. Les puces se développent surtout au sol et dans les couchages d’animaux. Un matelas en bon état s’aspire, coutures et côtés compris, et peut recevoir la vapeur sèche si sa matière la supporte. On s’en sépare lorsqu’il est déchiré, très usé ou impossible à nettoyer, pas parce qu’une puce a sauté dessus.' },
    { q: 'Je n’ai pas les moyens de tout faire d’un coup : par quoi commencer ?', a: 'Par la source : l’animal chez le vétérinaire et son couchage à la machine. Le même jour, aspirez la pièce la plus active et sortez le sac. Puis demandez-nous un devis pour cette zone. En procédant dans cet ordre, vous évitez de payer deux fois un nettoyage que l’animal viendrait défaire.' },
    { q: 'Combien coûte un traitement anti-puces dans le 20e ?', a: 'Il commence à **120 € TTC pour un appartement**. Le nombre de pièces touchées, l’encombrement, les sols et les textiles font évoluer le montant. Le devis est gratuit, chiffré avant l’intervention. Une maison, un local ou des parties communes sont étudiés à part, sur devis également.' },
    { q: 'Puis-je faire baisser le prix en préparant mieux le logement ?', a: 'Une bonne préparation rend la visite plus efficace, mais nous ne vous promettons pas une réduction automatique. Elle évite surtout de refaire le travail. Dégagez les sols, videz sous les lits, triez les textiles. Envoyez des photos du résultat : le devis reposera sur l’état réel des pièces, pas sur le pire scénario.' },
    { q: 'Le lavage à 40 °C suffit-il pour les vêtements délicats ?', a: 'La consigne que nous donnons pour les couchages est 60 °C, quand le tissu le permet. Pour un vêtement fragile qui n’a pas traîné au sol, un lavage selon son étiquette et un rangement à l’écart suffisent en général. S’il a servi de coussin au chat, montrez-le-nous ou confiez-le à un pressing prévenu.' },
    { q: 'Peut-on donner à une association des affaires venant d’un logement infesté ?', a: 'Pas maintenant. Attendez que le logement soit redevenu calme, puis lavez et contrôlez chaque pièce. Un don fait en pleine infestation peut contaminer un local de tri et d’autres familles. Notez la date sur les sacs, gardez-les fermés, et prévenez l’association si vous avez le moindre doute.' },
    { q: 'Un tapis acheté aux puces peut-il vraiment contenir des puces ?', a: 'Le jeu de mots est tentant, et la réponse est oui, comme tout textile ayant vécu près d’un animal. Aspirez l’envers et l’endroit à l’extérieur du logement si possible, puis posez-le quelque temps sur un sol dur et clair. Une larve ou un petit saut suspect vous dira de ne pas aller plus loin.' },
    { q: 'Comment faire partir un canapé infesté d’un quatrième étage à Ménilmontant ?', a: 'Enveloppez-le entièrement avant de franchir la porte, ruban sur les ouvertures. Collez une affichette lisible. Prenez rendez-vous pour l’enlèvement et ne le descendez qu’à la date fixée. Dans l’escalier, évitez de le poser à chaque palier. Aspirez ensuite l’emplacement, qui contient peut-être plus de larves que le meuble.' },
    { q: 'Je vis près du Père-Lachaise : les chats du cimetière peuvent-ils être en cause ?', a: 'Une proximité n’est pas une preuve. Il faudrait qu’un animal entre chez vous ou que le vôtre soit en contact avec lui. Vérifiez votre rez-de-chaussée, votre cour et les fenêtres basses. Sans accès, cherchez plutôt un objet récupéré, un visiteur à quatre pattes ou un ancien occupant.' },
    { q: 'Combien de sacs d’aspirateur vais-je utiliser ?', a: 'Moins que vous ne le pensez si vous ciblez les bonnes zones. Le sac doit sortir après le passage, fermé dans un second sac. Avec un modèle à bac, videz-le dehors et rincez les pièces lavables. Mieux vaut quinze minutes sur le tapis et les plinthes qu’une heure sur un carrelage sain.' },
    { q: 'Est-il utile d’acheter un déshumidificateur contre les puces ?', a: 'Ce n’est pas une priorité d’achat. L’humidité et la température influencent bien la vitesse du cycle, qui varie de 12 à 174 jours, mais un appareil ne retire ni œufs ni cocons. Aérez, chauffez comme d’habitude et consacrez votre budget au traitement des sols et à l’animal.' },
    { q: 'Pouvez-vous venir en urgence à Belleville ou à Gambetta ce week-end ?', a: 'Nous travaillons le samedi et le dimanche, ainsi qu’en soirée, dans tout le 20e. Appelez le **07 68 07 72 19** pour connaître les disponibilités. Ne videz pas l’appartement en attendant : le technicien doit voir les objets en place. Une pièce aspirée et un lit propre suffisent pour tenir jusque-là.' },
    { q: 'Mes économies partent dans les produits du supermarché : je continue ?', a: 'Non, arrêtons-nous là. Ces achats successifs ne remplacent pas un traitement professionnel, et les fumigènes ne sont pas recommandés contre les puces par l’université du Kentucky. Gardez les emballages pour nous dire ce qui a été appliqué. Ne mélangez rien, aérez, et repartons d’une inspection.' },
    { q: 'Le traitement risque-t-il d’abîmer les meubles que je veux garder ?', a: 'Dites-nous lesquels et montrez leur matière. Un bois ou un plastique n’a pas à être vaporisé sans raison. Les textiles sont choisis selon leur résistance à la chaleur. Dégagez les objets sentimentaux avant la visite, dans une caisse fermée. Mieux vaut signaler un détail inutile qu’en découvrir un important trop tard.' },
    { q: 'Je garde des enfants à domicile dans le 20e : dois-je arrêter ?', a: 'Informez les parents et suspendez l’accueil dans la pièce touchée jusqu’au traitement et au retour autorisé. Lavez le linge de sieste et les tapis d’éveil. Demandez au service dont dépend votre agrément ce qu’il attend de vous. La transparence protège votre travail bien mieux qu’un nettoyage fait en secret.' },
    { q: 'Que risque un chat qui avale des puces ?', a: 'Il peut attraper un ténia, **Dipylidium caninum**, en faisant sa toilette. Cela peut arriver à un enfant, mais c’est rare. Le vétérinaire décidera d’un vermifuge si nécessaire. Côté dépenses, protéger l’animal toute l’année revient à éviter que le logement et la santé ne soient touchés ensemble.' },
    { q: 'Des souris et des puces en même temps : faut-il payer deux fois ?', a: 'Ce sont deux sujets reliés, avec des techniques différentes. Si l’inspection confirme que des rongeurs transportent les puces, traiter seulement le sol serait une fausse économie. La [dératisation à Paris 20e](/deratisation/paris-20) et la fermeture des passages doivent être prévues aussi. Décrivez tout dès le premier appel, le devis en tiendra compte.' },
    { q: 'Combien de temps attendre avant de racheter un tapis ?', a: 'Attendez plusieurs semaines sans aucune puce, au-delà des deux semaines d’émergence habituelles. Un mois est une prudence raisonnable, puisque quatre semaines servent de repère pour juger le résultat. Choisissez alors un modèle lavable et facile à soulever. Un sol nu pendant ce temps vous aide aussi à surveiller.' },
    { q: 'Mon propriétaire dit que mon ménage est en cause : que répondre ?', a: 'Que la poussière aide les larves, mais que la propreté n’empêche pas une puce d’arriver. Répondez avec des dates, des photos et l’avis issu de l’inspection. Évitez les échanges oraux tendus. Si la question des frais reste bloquée, l’ADIL de Paris vous expliquera la règle qui correspond à votre bail.' },
    { q: 'Intervenez-vous aussi autour du 20e, vers Les Lilas ou Saint-Mandé ?', a: 'Oui, aux [Lilas](/puces/les-lilas), à [Saint-Mandé](/puces/saint-mande), dans le [19e](/puces/paris-19), le [11e](/puces/paris-11) et le [12e](/puces/paris-12). Pour Bagnolet et Montreuil, notre page [puces en Seine-Saint-Denis](/puces/seine-saint-denis) vous renseigne. Vous cherchez un autre quartier ? Voici [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P20, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 20e (75020) : la fiche à aimanter sur le frigo',
      points: [
        '**À laver** : couchages, plaids, housses, linge resté au sol, à 60 °C si possible.',
        '**À garder** : canapé, matelas, bois, livres et tout ce qui peut être aspiré ou traité.',
        '**À jeter** : ce qui est usé, infesté et impossible à nettoyer, toujours emballé.',
        '**À payer en premier** : le vétérinaire, puis le traitement des sols et textiles touchés.',
        '**À prévoir** : dès 120 € TTC pour un appartement, devis gratuit ([page des prix](/tarifs/puces)).',
        '**À repousser** : l’achat d’un canapé ou d’un tapis, jusqu’au retour du calme.',
        '**À conserver** : l’attestation et la garantie d’un an.',
      ],
    },
    barometre: 'Les proportions données ici ne mesurent pas le nombre de foyers infestés dans le 20e : aucun organisme cité ne le publie. Le recensement éclaire la taille et l’occupation des logements, la biologie explique le reste. Pour savoir pourquoi un aspirateur seul ne termine pas le travail, voyez [les étapes de la vie d’une puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Pas d’animal et déjà trois sacs prêts pour la benne ? Lisez d’abord [comment des puces arrivent sans chien ni chat](/blog/puces-maison-sans-animal). Vous trouverez aussi le détail de la prestation sur la page [service anti-puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces dans le 20e : ce qui dépend de vous, ce qui demande un professionnel',
      intro: 'Une dépense bien placée complète votre travail, elle ne le remplace pas. Voici la frontière entre les deux, sans mystère.',
      items: [
        { t: 'Vous : l’aspiration ciblée', x: 'Tapis, plinthes, dessous de canapé, fissures. Lentement, en croisant les passages. Ce geste réduit les œufs et facilite le traitement qui suit.' },
        { t: 'Vous : le tri et la lessive', x: 'Une machine utile plutôt que cinq pour se rassurer. Commencez par ce qui a touché l’animal ou le sol.' },
        { t: 'Nous : le traitement des surfaces', x: 'Un insecticide réservé à l’usage professionnel et un régulateur de croissance, appliqués où l’inspection a trouvé l’activité.' },
        { t: 'Nous : la vapeur sur ce qui reste', x: 'Elle permet de conserver des textiles encombrants qui n’entrent pas en machine, à condition que leur matière le permette.' },
        { t: 'Le vétérinaire : l’animal', x: 'Ni nous ni vous ne devons improviser une dose. Son ordonnance fait partie du budget au même titre que le logement.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à notre société de désinsectisation dans le 20e : six bonnes raisons, sans dépense inutile',
      items: [
        { t: 'On vérifie avant de vendre', x: 'Si la photo montre un autre insecte, nous vous le disons. Un traitement contre des puces absentes n’a aucun sens.' },
        { t: 'On sauve ce qui peut l’être', x: 'L’avis du technicien porte aussi sur les objets que vous étiez prêt à sacrifier.' },
        { t: 'On écrit le prix', x: 'Le devis est gratuit et précède l’intervention. Prenez le temps de le lire.' },
        { t: 'On travaille proprement', x: 'Des techniciens certifiés **Certibiocide**, des consignes d’absence et de retour, des surfaces choisies.' },
        { t: 'On s’adapte à la semaine', x: 'Soir, samedi ou dimanche : une visite n’a pas à vous coûter une journée de travail si un autre moment convient.' },
        { t: 'On ne disparaît pas', x: 'La garantie est d’un an. L’attestation peut être montrée au bailleur en cas de discussion sur les frais.' },
      ],
    },
    attente: {
      titre: 'Préparer le traitement dans le 20e sans se ruiner : cinq oui, cinq non',
      faire: [
        'Écrire **laver, garder, jeter** sur trois feuilles et classer pièce par pièce.',
        'Réunir des **sacs solides**, du ruban et un marqueur avant de déplacer un seul coussin.',
        'Lancer une **première machine** avec le couchage de l’animal.',
        'Prendre en **photo** les meubles dont vous hésitez à vous séparer.',
        'Dégager **cinquante centimètres** le long des murs, même dans une pièce encombrée.',
      ],
      eviter: [
        'Commander un **matelas** avant que l’insecte ait été identifié.',
        'Empiler des **sacs ouverts** dans l’entrée, sur le passage de tous.',
        'Vendre en ligne un **fauteuil suspect** sans rien dire à l’acheteur.',
        'Laver l’**armoire entière** quand seul le tapis du salon est touché.',
        'Multiplier les **bombes et poudres** : la dépense s’ajoute, l’infestation reste à traiter.',
      ],
      note: 'Boutons au réveil et budget serré : assurez-vous d’abord du coupable grâce à [notre comparaison des piqûres](/blog/piqures-punaise-puce-ou-moustique-difference).',
    },
    tarifsIntro: 'Un prix honnête commence par une question honnête : qu’est-ce qui est vraiment touché ? Une chambre et un panier ne demandent pas le même travail qu’un trois-pièces encombré. Décrivez la situation comme elle est, sans vous excuser. Le devis est gratuit.',
    garantie: {
      titre: 'Garantie d’un an contre les puces à Paris 20e : protéger ce que vous avez dépensé',
      paras: [
        'Votre meilleur placement après l’intervention tient en quinze minutes : aspirer, tous les jours ou un jour sur deux, les bords, les tapis et le dessous du canapé. Les adultes tardifs sortent des cocons et rencontrent les surfaces traitées. Pendant deux semaines environ, en voir quelques-uns ne signifie pas que l’argent a été perdu. Laissez les objets jetés dehors et les achats au magasin.',
        'Au bout de quatre semaines, si les puces sont encore bien présentes, il faut réexaminer la situation ; un nouveau traitement peut être utile. La **garantie d’un an** vous permet de nous solliciter. Préparez trois informations : la pièce, le nombre d’insectes vus, les objets revenus à la maison. Un sac « à laver » oublié dans un placard explique parfois ce que l’on croyait inexplicable.',
      ],
    },
    pros: {
      titre: 'Commerces, foyers, hôtels et bailleurs du 20e : traiter les puces sans sacrifier le stock',
      intro: 'Pour une petite structure, une journée de fermeture pèse autant que la facture. Nous travaillons sur devis et cherchons avec vous un créneau qui limite l’arrêt de l’activité.',
      items: [
        { t: 'Commerces de quartier', x: 'Séparez ce qui est emballé, ce qui est textile et ce qui touche le sol. Le contrôle va plus vite et les marchandises intactes ne sont pas immobilisées pour rien.' },
        { t: 'Ateliers et petites entreprises', x: 'Rouleaux, mousses et chutes stockés au sol attirent la poussière. Un rayonnage dégagé facilite l’inspection et évite de condamner un lot entier.' },
        { t: 'Hôtels et hébergements', x: 'Le 20e compte 27 hôtels selon l’Insee. Avant de remplacer moquette ou literie, faites examiner la chambre signalée et celles qui partagent le même chariot.' },
        { t: 'Bailleurs et foyers', x: 'Entre deux occupants, un logement vide se contrôle plus simplement. Vérifiez les sols et les meubles laissés avant de décider d’un débarras complet.' },
      ],
    },
    prevention: {
      titre: 'Après le grand tri : cinq habitudes économiques pour un foyer du 20e sans puces',
      items: [
        { t: 'Un seul panier, deux housses', x: 'L’une sèche, l’autre sert. L’animal garde sa place, vous gardez le contrôle des lessives.' },
        { t: 'Le meuble gratuit sous conditions', x: 'On vérifie, on aspire, on lave, puis on installe. Au moindre doute, il reste dehors.' },
        { t: 'Le rendez-vous vétérinaire annuel', x: 'Notez-le dans le budget comme une dépense prévue. La protection du chat ou du chien se décide à ce moment-là.' },
        { t: 'Le dessous du lit libéré', x: 'Des caisses fermées à la place des sacs mous. Vous retrouvez vos affaires et la poussière n’a plus où s’installer.' },
        { t: 'Le quart d’heure du dimanche', x: 'Une zone oubliée par semaine : seuil de porte, dessous de radiateur, placard à chaussures. Au bout de deux mois, tout le logement y est passé.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 20e (75020) : ce soir, on ne jette rien',
      paras: [
        'La fatigue est mauvaise conseillère. Ce soir, mettez des draps propres sur un lit écarté du tapis, aspirez autour, fermez le sac, dormez. Demain, vous trierez. Si la situation ne peut pas attendre, notre ligne d’**urgence** est le **07 68 07 72 19**, sept jours sur sept, soirée comprise. Une photo de l’insecte et une vue de la pièce, envoyées par WhatsApp, permettent de préparer le devis.',
        'Dites clairement si vous avez un bébé, une allergie connue ou un budget à ne pas dépasser : ces informations comptent dès le départ. L’**exterminateur** s’occupe du logement, le médecin des réactions fortes. Si quelqu’un respire mal ou gonfle rapidement, appelez les secours sans attendre. Aucun canapé ne mérite que l’on hésite.',
      ],
    },
    mairieNote: 'Parc de Belleville, squares, trottoirs : la Ville de Paris est votre interlocuteur, avec l’application DansMaRue, y compris pour un dépôt d’objets sur la voie publique. Une cave ou une cour privée concerne le syndic ou le bailleur. L’intérieur du logement concerne son occupant ou son propriétaire, selon l’origine des puces.',
  },
}

export default fiche
