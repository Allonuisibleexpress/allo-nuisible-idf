// Puces à Paris 10e (75010) : page refondue le 24/12/2026. Angle : valises, hôtels, meublés autour des gares, ce qui arrive avec
// les textiles et les objets d’occasion. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-10.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75110', 'Paris 10e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 10e Arrondissement (75110) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75110' }
const WIKI_P10 = wiki('10e arrondissement de Paris', 'limites, quartiers administratifs, gares, stations de métro, canal Saint-Martin')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Une couverture achetée d’occasion, un canapé déjà en place dans le meublé, un coussin rapporté de vacances : autour des gares de Paris 10e, les objets changent de mains plus vite que les baux. Certains arrivent avec des puces. Nous cherchons lequel, puis nous traitons le logement avant que tout le reste soit touché.',
  societe: {
    titre: 'Société de désinsectisation à Paris 10e (75010) : quand les puces arrivent dans les bagages plutôt que sur un animal',
    paras: [
      'Deux grandes gares, des lignes de métro qui se croisent, des trottoirs où roulent les valises : on passe dans le 10e autant qu’on y habite. L’arrondissement réunit **83 873 habitants** sur **2,89 km²** et, selon l’Insee, **5 818** logements y servent de résidence secondaire ou de pied-à-terre occasionnel. À cela s’ajoutent les meublés, les colocations et les hôtels. Dans ces lieux, on dort sur un matelas que l’on n’a pas choisi et l’on s’assoit sur un tissu dont on ignore le passé.',
      'La puce profite de cette ignorance. Ses œufs ne collent pas aux poils : ils tombent dans les plis d’une housse, sous un coussin, au creux d’un tapis roulé. L’objet part, change de propriétaire, monte trois étages. Votre logement n’a jamais vu un chien et le voilà piqué. Une **société de désinsectisation** doit alors raisonner comme un douanier : qu’est-ce qui est entré, quand, et où l’a-t-on posé ? Cette question fait gagner plus de temps que le meilleur des insecticides.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de Saint-Maurice, à l’est de Paris, et travaillent sept jours sur sept. Une précision d’emblée : la valise est surtout connue pour transporter des punaises de lit. Si vos piqûres ont commencé après une nuit d’hôtel, lisez aussi notre page [punaises de lit à Paris 10e](/punaises-de-lit/paris-10). Les deux insectes se traitent différemment et nous vérifions lequel est chez vous avant de sortir le matériel.',
    ],
  },
  chiffres: [
    { valeur: '117', texte: 'hôtels et 5 794 chambres recensés dans l’arrondissement. Ce chiffre mesure un accueil, pas une infestation ; il rappelle seulement combien de bagages se croisent ici.', source: INSEE },
    { valeur: '7 741', texte: 'ménages du 10e vivaient dans leur logement depuis moins de deux ans en 2023, soit 17,0 %. Chaque installation est une occasion de recevoir un canapé, un lit ou un tapis d’inconnu.', source: INSEE },
    { valeur: '25', texte: 'œufs pondus par jour, environ, pour une seule femelle de puce du chat. Un animal qui fait la sieste sur un plaid peut donc en garnir les plis sans que personne le voie.', source: WIKI_FELIS },
    { valeur: '90 %', texte: 'des puces relevées sur les chiens et les chats, et même davantage, sont des puces du chat. Un fauteuil de chien peut très bien livrer des puces de chat.', source: WIKI_CATFLEA },
  ],
  quartiers: {
    titre: 'Puces à Paris 10e : cinq adresses types, cinq façons de faire entrer un objet',
    intro: 'Entrepôt, faubourgs, canal, grands boulevards : le décor change vite d’une rue à l’autre. Nous n’avons aucune raison de dire qu’un secteur a plus de puces que son voisin. En revanche, la façon dont on se meuble, se loge et se croise y est différente, et nos questions aussi.',
    zones: [
      {
        nom: 'Gare du Nord et gare de l’Est : la chambre d’une nuit',
        texte: 'On pose le sac sur le lit, on s’assoit pour retirer ses chaussures, on repart à l’aube. Dans une chambre, le client ne connaît ni l’occupant précédent, ni l’animal qui l’accompagnait. S’il se découvre des boutons au pied, il pense à la literie et n’a pas toujours raison. L’hôtelier gagne à demander où se trouvent les piqûres et à garder l’insecte, s’il y en a un. Puce au sol ou punaise au sommier : la réponse décide de la suite.',
        photo: photoVille('paris-10', 'gare-du-nord.jpg', 'La grande baie vitrée cintrée, l’horloge et les statues de la façade de la gare du Nord', 'La **gare du Nord** : entre deux trains, le bagage se pose sur un porte-bagages plutôt que sur un tapis de chambre.', 'Velvet', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_gare_nord_face_1.jpg'),
      },
      {
        nom: 'Faubourg Saint-Denis : le coup de cœur textile',
        texte: 'Commerces à touche-à-touche, rideaux métalliques, marchandises en mouvement : le faubourg donne envie de fouiller. Un manteau de seconde main ne pose guère de difficulté s’il passe en machine ou au nettoyage. Un coussin garni, une peau de mouton, une couverture en laine lourde demandent plus de prudence, parce qu’ils ne se lavent pas facilement et qu’un animal a pu y dormir. La règle tient en une phrase : ce qui ne se lave pas s’inspecte, ce qui ne s’inspecte pas ne monte pas.',
        photo: photoVille('paris-10', 'faubourg-saint-denis.jpg', 'Des vêtements étendus sur une palissade de chantier devant un immeuble à volets blancs, à l’angle de la rue du Faubourg-Saint-Denis', 'Des vêtements sur une palissade, à l’angle de la **rue du Faubourg-Saint-Denis** : un textile trouvé passe d’abord par la machine.', 'Greg Wolf', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Ch%C3%A2teau_d%27Eau,_Rue_du_Faubourg_Saint-Denis,_Paris_May_2015.jpg'),
      },
      {
        nom: 'Passages et cours : le meuble qui attend au pied de l’escalier',
        texte: 'Derrière un porche, il y a une cour, parfois un deuxième escalier, parfois un recoin où l’on entrepose « en attendant ». Une banquette y reste deux semaines, un chat s’y installe, puis quelqu’un la monte chez lui. Le problème n’est pas le passage, c’est l’attente. Quand un meuble a séjourné dehors, retournez l’assise et regardez le tissu tendu dessous. Des poils, des grains sombres ou des fils blancs en mouvement suffisent à renoncer.',
        photo: photoVille('paris-10', 'passage-du-desir.jpg', 'La voûte peinte en rouge et jaune, la tête sculptée et la grille à pointes du passage du Désir', 'Le **passage du Désir** et sa grille : un siège laissé quelque temps sous un porche se retourne avant d’être adopté.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1210518_Paris_X_passage_du_Desir_rwk.jpg'),
      },
      {
        nom: 'Le long du canal Saint-Martin : l’appartement partagé',
        texte: 'Sur les quais, un même immeuble peut réunir des propriétaires de longue date, des colocataires et des hôtes de passage. On se prête une clé, un lit d’appoint, le chat pendant les vacances. Ces services rendus font voyager les œufs aussi sûrement qu’un déménagement. En cas de doute, dressez la liste de ce qui a circulé depuis un mois, sans oublier le panier de transport de l’animal. Le quai lui-même n’est pour rien dans l’affaire.',
        photo: photoVille('paris-10', 'guepes-quai-jemmapes.jpg', 'Une façade blanche à toit de zinc derrière les arbres du quai de Jemmapes', 'Le **quai de Jemmapes** : lits d’appoint et chats gardés entre voisins font partie des pistes à noter.', 'Mbzt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:F9153_Paris_10e_quai_de_Jemmapes_n56_a_64_rwk.jpg'),
      },
      {
        nom: 'Portes Saint-Denis et Saint-Martin : le deux-pièces loué équipé',
        texte: 'Près des boulevards et des théâtres, un logement peut se louer avec tout ce qu’il contient. C’est pratique, et c’est aussi hériter du canapé d’autrui. Dans un meublé, l’inventaire mentionne « canapé, bon état » ; il ne dit pas qui a dormi dessus. Le jour de l’entrée, retirez les coussins, passez la main dans les plis et photographiez. Ces images serviront si des piqûres apparaissent, parce qu’elles montreront ce que vous avez trouvé et à quelle date.',
        photo: photoVille('paris-10', 'porte-saint-martin.jpg', 'L’arc de pierre à bossages de la porte Saint-Martin, ses bas-reliefs et une rue d’immeubles visible sous l’arche', 'La **porte Saint-Martin** : dans un meublé, le dessous des coussins se photographie le jour de l’état des lieux.', 'Gzen92', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Porte_Saint-Martin_(Paris).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces ou passagers clandestins ? Quatre indices à chercher dans un textile du 10e',
    intro: 'Étalez l’objet suspect sur un drap clair, près d’une fenêtre, et travaillez avec une lampe de téléphone. Coutures, ourlets, fermeture à glissière : commencez par ce qui fait un creux. Les images ci-dessous vous disent ce que vous risquez d’y voir.',
    items: [
      {
        nom: 'Dans le pli : une puce adulte',
        texte: 'Elle est petite, **1 à 3 mm**, brun foncé, et si mince qu’elle disparaît entre deux fils. Écartez le tissu : elle bondit. La punaise, elle, marche, se laisse voir de dessus comme une lentille plate, et reste dans la couture. Ce simple contraste règle bien des hésitations. Un adulte isolé dans un vêtement ne condamne pas la garde-robe, mais il impose de contrôler le sol à l’endroit où ce vêtement était posé.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : si l’insecte trouvé dans vos bagages saute, ce n’est pas une punaise de lit.' },
      },
      {
        nom: 'Sous le tapis roulé : la larve',
        texte: 'Un tapis stocké debout dans une réserve, puis déroulé dans un salon : au milieu tombent des brins, du sable et parfois de fins vers clairs, longs de quelques millimètres. **Ils n’ont pas de pattes** et cherchent aussitôt l’ombre. Leur présence signifie qu’un animal a côtoyé l’objet assez longtemps. Ne balayez pas la pièce en dispersant tout : aspirez, videz le bac dehors et refermez le tapis dans un film plastique le temps de décider.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : trouvée au cœur d’un tapis déroulé, elle raconte la vie d’avant de l’objet.' },
      },
      {
        nom: 'Au dos du canapé : le cocon',
        texte: 'Il est la raison pour laquelle un meuble « propre » pose un problème trois semaines après son arrivée. Sa soie retient fibres et poussières et le rend presque invisible contre une toile de jute. La puce qu’il contient sort lorsqu’elle perçoit une présence. Un canapé resté en garde-meuble peut donc sembler tranquille, puis s’animer dès que l’on s’y assoit chaque soir. Ces cocons forment environ **10 %** d’une population, la part la plus patiente.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au ras d’une plinthe : les mêmes se glissent sous la toile d’un canapé d’occasion.' },
      },
      {
        nom: 'Sur vous : les boutons',
        texte: 'La puce pique où elle atterrit, en général au bas de la jambe. Pour un voyageur, le raisonnement par dates aide davantage que la forme du bouton : piqué à l’hôtel, dans le train du retour, ou seulement chez soi ? Si tout commence deux jours après la livraison d’un objet, regardez l’objet. Notre article sur les [piqûres de punaise, de puce et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) détaille les différences. Pour la peau elle-même, demandez conseil à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : notez la date du premier bouton et celle du dernier objet entré chez vous.' },
      },
    ],
  },
  local: {
    titre: 'Le trajet d’un objet dans le 10e : ce qu’il peut transporter, ce qu’il ne transporte pas',
    paras: [
      '**La valise rigide** est presque innocente. Ses parois lisses n’offrent ni chaleur ni cachette, et une puce n’a aucune raison de quitter un animal pour s’y installer. C’est son contenu qui interroge : le pull sur lequel le chien des hôtes a dormi, la serviette de plage, la doublure d’un sac souple. Au retour, ouvrez le bagage dans la salle de bains, triez, lancez la machine, puis passez l’aspirateur dans la doublure. Quatre gestes, et le sujet est clos pour cette fois.',
      '**Le canapé, le futon et le matelas** forment le haut de la liste. Épais, cousus, difficiles à laver, ils gardent ce qu’ils ont reçu. Dans l’arrondissement, les logements d’une ou deux pièces sont **26 168**, soit 57,3 % des résidences principales, si bien qu’un canapé d’occasion se retrouve à portée du lit, de la table et des enfants. Demandez au vendeur s’il a un animal ; il n’y a là rien d’indiscret. Et refusez poliment la livraison à l’intérieur tant que vous n’avez pas vu l’envers.',
      '**Le panier, la caisse de transport et l’arbre à chat** sont offerts de bon cœur et constituent pourtant le pire cadeau possible. Un accessoire d’animal a reçu, par définition, tout ce qui tombait de lui. Une caisse en plastique se lave et se sèche. Un griffoir en corde ou un coussin moussu, non. Si l’ancien propriétaire vous assure que son chat n’a jamais eu de puces, il est sûrement sincère, mais les œufs ne se voient pas à l’œil d’un ami.',
      '**La table, la lampe et la bibliothèque** ne méritent pas votre méfiance. Le bois, le métal et le verre s’essuient, et une puce n’y trouve rien. Regardez tout de même sous un meuble à socle, où la poussière s’est accumulée pendant des années. Cette hiérarchie vous évite de renoncer à la seconde main, qui fait vivre des boutiques et soulage bien des budgets. Il s’agit seulement de savoir quel objet peut franchir la porte aujourd’hui, et lequel attendra une inspection.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 10e (75010) : quatre temps, de l’objet suspect au sol assaini',
    etapes: [
      { t: 'Retracer les entrées', x: 'Nous commençons par une conversation : achats, dons, déménagement, voyage, invités, animal gardé, ancien locataire. Envoyez sur WhatsApp la photo de l’objet, celle du sol et, si possible, celle de l’insecte. Le devis est gratuit. Pour un appartement, le prix démarre **à 120 € TTC**, et la page [tarifs du traitement des puces](/tarifs/puces) explique ce qui l’influence.' },
      { t: 'Isoler puis inspecter', x: 'Sur place, le technicien examine d’abord ce que vous soupçonnez, puis ce que vous ne soupçonnez pas : dessous de lit, plinthes, placard à chaussures, coin où la valise est restée ouverte. Il compare les traces trouvées dans chaque zone. Un objet très atteint à côté d’un sol encore propre raconte une arrivée récente ; l’inverse indique une présence plus ancienne.' },
      { t: 'Traiter les surfaces et les tissus', x: 'Le sol, les bords et les textiles concernés reçoivent un **insecticide professionnel couplé à un régulateur de croissance**, qui empêche les œufs et les larves de devenir adultes. La **vapeur sèche** s’emploie sur le canapé, le matelas ou le fauteuil. Si un meuble ne vaut pas la peine d’être sauvé, nous vous le disons, et vous choisissez.' },
      { t: 'Accompagner la sortie de crise', x: 'Vous recevez des consignes simples : quand rentrer, quand aspirer, quoi laver. Pendant deux semaines environ, de jeunes adultes peuvent encore quitter leur cocon. Un second passage a lieu **si besoin**. L’attestation remise peut être transmise au propriétaire, à l’agence ou à la direction de l’hôtel, et la **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 10e (75010) : cinq situations types où l’objet en dit plus que l’animal',
    cas: [
      { t: 'Le canapé livré samedi', x: 'Situation type : trois places, tissu gris, une affaire. Le vendeur précise qu’il s’en sépare parce que son chien a grandi. Le mercredi, les deux acheteurs ont les mollets marqués. Le meuble est resté contre le radiateur, au chaud, et les cocons ont fait le reste. Nous examinons l’envers et le sol autour ; si vous tenez au canapé, la vapeur et le traitement sont envisagés ensemble.' },
      { t: 'Le retour d’une location de vacances', x: 'Situation type : dix jours dans une maison où circulaient deux chats, puis le train et le métro. Les affaires sont vidées en tas sur le lit. Une semaine plus tard, on retrouve des puces près de ce lit, et nulle part ailleurs. Prise à ce stade, l’infestation est limitée. Laver tout le contenu du voyage et traiter la chambre avant de se replier sur le canapé du salon évite d’élargir le problème.' },
      { t: 'Le meublé entre deux baux', x: 'Situation type : l’ancien locataire part avec son chat, l’agence fait passer un ménage, le suivant emménage quinze jours après. Le parquet brille, mais personne n’a retourné la banquette. Nous conseillons au bailleur de traiter pendant que le logement est libre : pas d’affaires à déplacer, pas d’occupant à loger, et un inventaire repris sur de bonnes bases.' },
      { t: 'La chambre d’hôtel au tapis épais', x: 'Situation type : un client accompagné d’un petit chien, puis une plainte trois jours plus tard. La direction ferme la chambre, garde le linge dans un sac et nous appelle. Nous vérifions qu’il s’agit bien de puces, inspectons le couloir et la pièce de service où le chariot est rangé, et traitons les zones atteintes.' },
      { t: 'La penderie de friperie', x: 'Situation type : une passionnée rapporte chaque semaine des manteaux qu’elle suspend sans les laver. Des piqûres ? Quelques-unes. En réalité, des larves velues mangent la laine : ce sont des anthrènes. Pas de traitement anti-puces dans ce cas, mais un autre diagnostic. Une photo nette aurait évité la confusion.' },
    ],
  },
  quiPaie: {
    titre: 'Meublé, vente entre particuliers, hôtel : qui supporte le coût des puces à Paris 10e ?',
    paras: [
      'Dans une location, meublée ou vide, le bailleur doit remettre un logement décent et sans infestation d’espèces nuisibles et parasites : c’est l’article 6 de la loi du 6 juillet 1989. Quand le canapé infesté figure à l’inventaire, l’argument est solide, car il appartient au propriétaire et se trouvait là avant vous. Joignez à votre courrier l’inventaire, une photo de l’envers du meuble et la date des premières piqûres.',
      'Quand l’objet vient de vous, la réponse change. Acheté en brocante, reçu d’un cousin ou ramassé sur le trottoir, il engage en principe celui qui l’a fait entrer. Reprocher ses puces à un vendeur particulier reste possible, mais il faudrait montrer qu’elles étaient dans le meuble au moment de la vente. Conservez l’annonce et vos échanges, puis demandez un avis à l’ADIL ou à un conciliateur avant d’engager des frais.',
      'Dans un hôtel, l’établissement gère son traitement, sans que le client ait à s’en mêler. En copropriété, le **syndic** s’occupe des parties communes : une cour encombrée de vieux matelas ou un local à poussettes, par exemple. La dépense de désinsectisation correspondante peut être répercutée sur les locataires au titre des charges. D’autres situations sont décrites dans [location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Peut-on rapporter des puces dans sa valise après un voyage ?', a: 'Oui, mais par le linge plus que par la valise. Un textile sur lequel un animal infesté s’est couché peut contenir des œufs ou un adulte. Le bagage le plus suspect est donc souple, resté ouvert au sol et rempli de vêtements non lavés. Lavez son contenu à 60 °C quand le tissu le permet et aspirez les doublures.' },
    { q: 'J’ai dormi dans un hôtel près de la gare de l’Est et je suis piqué : puce ou punaise ?', a: 'Impossible de trancher sur le seul bouton. Des piqûres groupées au bas des jambes, apparues après avoir marché pieds nus, évoquent une puce ; des marques sur les bras, le cou ou le dos au réveil font penser à une punaise. Regardez vos affaires avant de les ranger, et conservez tout insecte sous un ruban adhésif.' },
    { q: 'Comment vérifier un canapé d’occasion avant de l’acheter ?', a: 'Retournez-le et ouvrez toutes les fermetures. Passez une feuille blanche sous les coutures en tapotant le tissu, puis observez ce qui tombe. Interrogez le vendeur sur ses animaux et sur le lieu de stockage. S’il refuse que vous regardiez dessous, passez votre chemin : un beau canapé se trouve toutes les semaines.' },
    { q: 'Les vêtements de friperie donnent-ils des puces ?', a: 'Très rarement. Un vêtement suspendu, manipulé et aéré ne convient guère à cet insecte, qui préfère le lieu de repos d’un animal. Le lavage à l’arrivée règle la question. Méfiez-vous davantage des couvertures, des coussins, des tapis et des peaux, surtout quand ils sont vendus en vrac dans un carton posé par terre.' },
    { q: 'Mon meublé avait déjà un tapis : ai-je le droit de demander qu’il soit retiré ?', a: 'Vous pouvez le demander, par écrit, en expliquant pourquoi. Le tapis appartient au bailleur ; ne le jetez pas de votre propre initiative. S’il est infesté, photographiez-le et proposez une date d’intervention. Un accord sur le sort de l’objet, conservé par les deux parties, évite une retenue contestée au moment du départ.' },
    { q: 'Quel est le prix d’une désinsectisation contre les puces dans le 10e ?', a: 'Le traitement d’un appartement commence à **120 € TTC**. Nous précisons le montant sur devis gratuit, après avoir vu vos photos et la liste des textiles touchés. Pour un hôtel, un commerce ou des bureaux, tout se chiffre au cas par cas. Voici [les explications sur nos prix](/tarifs/puces).' },
    { q: 'Faut-il jeter un matelas acheté d’occasion si des puces y sont ?', a: 'Pas systématiquement. Un bon matelas peut être traité, à la vapeur notamment ; un modèle taché, affaissé ou acquis pour presque rien ne le mérite pas toujours. Si vous l’abandonnez, emballez-le hermétiquement et indiquez son état. Laissé nu sur le trottoir, il risque de repartir vers la chambre d’un autre.' },
    { q: 'Je loue mon appartement à des voyageurs : que faire d’un signalement de puces ?', a: 'Suspendez les arrivées et demandez une photo au voyageur, sans contester d’emblée. Vérifiez s’il est venu avec un animal, ou si le précédent en avait un. Le ménage habituel ne suffit pas à traiter un sol infesté. Notre attestation pourra servir de justificatif, et vous rouvrirez le calendrier une fois l’appartement prêt.' },
    { q: 'Les puces peuvent-elles sauter d’un voyageur à l’autre dans le métro ?', a: 'Ce n’est pas la voie habituelle. La puce du chat vit près de l’animal et de son couchage, pas sur les sièges d’une rame. Mettez plutôt de l’ordre dans les événements des dernières semaines : visite chez un ami, meuble livré, linge partagé. Ce sont ces contacts prolongés avec un tissu qui comptent.' },
    { q: 'J’ai gardé le chien d’un ami trois jours : combien de temps surveiller ?', a: 'Restez attentif plusieurs semaines. Selon la température et l’humidité, le développement complet va de douze jours à près de six mois. Lavez tout de suite ce que le chien a touché, aspirez son coin de sieste et demandez à votre ami si l’animal est suivi par un vétérinaire. Aucun traitement n’est utile sans indice réel.' },
    { q: 'Un garde-meuble ou un box peut-il conserver des puces ?', a: 'Oui, dans un tissu qui en contenait déjà. Une puce formée est capable de rester au frais dans son cocon jusqu’à douze mois. Avant de rapatrier vos affaires, triez ce qui a côtoyé un animal. Les textiles vont dans des sacs fermés puis à la machine, les meubles rembourrés se regardent à la lumière avant de franchir la porte.' },
    { q: 'Que faire d’un tapis berbère ou d’un kilim impossible à laver ?', a: 'Montrez-le-nous avant de l’envoyer où que ce soit. Selon la fibre et les teintures, une vapeur maîtrisée ou un nettoyage confié à un spécialiste du tapis peuvent convenir. En attendant, roulez-le, emballez-le et inspectez le sol qu’il couvrait : c’est là que se joue le reste du traitement.' },
    { q: 'Faut-il mettre les bagages au congélateur ou au soleil ?', a: 'Ne comptez pas sur ces astuces pour régler une infestation. Le soleil dessèche bien les jeunes puces, mais seulement celles qu’il atteint, et une couture reste à l’ombre. Pour un petit textile, la machine à 60 °C est plus simple. Pour le logement, il faut traiter le sol et les meubles où l’insecte se développe.' },
    { q: 'Mon colocataire a des puces dans sa chambre, suis-je concerné ?', a: 'Oui, dès lors que vous partagez un couloir, un canapé ou un chat. Fermer une porte ralentit les choses, sans les arrêter. Le bon réflexe est d’annoncer l’intervention à tout le monde, de préparer aussi les espaces communs et de convenir que plus aucun objet d’occasion n’entre avant la fin du traitement.' },
    { q: 'Les immeubles proches du canal ont-ils davantage de puces ?', a: 'Rien ne permet de l’affirmer. L’eau du canal ne produit pas de puces, et un quai pavé n’est pas un couchage. L’humidité intérieure peut toutefois favoriser le développement des jeunes stades quand ils sont déjà présents. Si votre rez-de-chaussée est humide, aérez-le et signalez-le lors du diagnostic.' },
    { q: 'Des souris dans mon immeuble peuvent-elles apporter des puces ?', a: 'Oui, les rongeurs font partie des animaux qui peuvent en introduire. Un emballage percé, des crottes sous l’évier ou un frottement derrière le four orientent vers eux. Nous traitons alors les deux sujets, car le premier entretient le second. La page [dératisation à Paris 10e](/deratisation/paris-10) présente cette partie du travail.' },
    { q: 'Acceptez-vous d’intervenir en urgence avant un départ en train ou en avion ?', a: 'Nous étudions toute demande, tous les jours de la semaine, soir compris. Soyez toutefois réaliste : traiter une pièce exige de la préparer et de la laisser au repos le temps indiqué. Appelez dès que vous avez un doute, pas la veille du départ. Et ne partez pas avec les textiles suspects dans votre sac.' },
    { q: 'Une bombe insecticide dans la valise ou le placard suffit-elle ?', a: 'Non. Les fumigènes ne sont pas conseillés contre les puces par l’université du Kentucky, et pulvériser un bagage ne change rien au sol où des œufs ont pu tomber. Videz, lavez, aspirez. Si des piqûres apparaissent malgré cela, il faut chercher le foyer véritable au lieu de multiplier les produits.' },
    { q: 'Mon animal voyage avec moi : quelles précautions prendre ?', a: 'Consultez le vétérinaire avant le départ, il adaptera la protection à la destination. Emportez son propre couchage, plutôt que d’emprunter un panier sur place, et lavez-le au retour. Un animal qui avale une puce porteuse peut attraper un ténia, **Dipylidium caninum**, ce qui donne une raison de plus de ne pas improviser.' },
    { q: 'Quels secteurs autour du 10e couvrez-vous contre les puces ?', a: 'Tout Paris et l’Île-de-France. Pour les arrondissements qui bordent celui-ci, consultez nos pages [Paris 11e](/puces/paris-11), [Paris 18e](/puces/paris-18), [Paris 19e](/puces/paris-19) et [Paris 20e](/puces/paris-20). L’entrée générale est la page [puces à Paris](/puces/paris), utile si votre second logement se trouve ailleurs dans la capitale.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P10, WIKI_FELIS, WIKI_CATFLEA, WIKI_FLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 10e (75010) : le résumé pour ceux qui ont un train à prendre',
      points: [
        '**Premier réflexe** : lister ce qui est entré chez vous depuis un mois, meubles, textiles, animaux, invités.',
        '**À surveiller de près** : canapé, matelas, tapis, coussin, panier et arbre à chat de seconde main.',
        '**À ne pas redouter** : table, lampe, étagère, valise rigide vide.',
        '**À ne pas confondre** : la puce saute et vise les jambes ; la punaise marche et reste près du lit.',
        '**Notre traitement** : sols, bords et tissus, insecticide avec régulateur de croissance, vapeur sèche.',
        '**Le budget** : à partir de 120 € TTC pour un appartement, sur devis gratuit ([page tarifs](/tarifs/puces)).',
        '**Une urgence ?** Nous sommes joignables chaque jour au 07 68 07 72 19.',
      ],
    },
    barometre: 'Le nombre d’hôtels, de baux récents ou de résidences occasionnelles vient de l’Insee ; il décrit la vie de l’arrondissement et ne mesure pas ses nuisibles. Les chiffres sur l’insecte sont tirés des sources données au bas de la page. À lire ensuite : [des puces dans la maison sans animal](/blog/puces-maison-sans-animal).',
    interventionNote: 'Vous êtes rentré de voyage et le logement était resté vide ? L’article [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide) complète ces étapes. Pour la description générale du service, voyez [notre traitement des puces](/services/puces).',
    methodes: {
      titre: 'Se débarrasser des puces à Paris 10e : à chaque objet son sort',
      intro: 'Laver, chauffer, traiter, jeter : la question se pose pour chaque chose qui touche le sol. Voici comment nous la tranchons avec vous.',
      items: [
        { t: 'Ce qui se lave', x: 'Draps, housses, vêtements, peluches : 60 °C lorsque l’étiquette l’autorise. Le trajet se fait dans un sac noué, vidé directement dans le tambour, puis jeté.' },
        { t: 'Ce qui se passe à la vapeur', x: 'Assises, matelas, têtes de lit capitonnées. La vapeur sèche apporte de la chaleur au cœur du tissu et laisse peu d’humidité derrière elle.' },
        { t: 'Ce qui reçoit le produit', x: 'Plinthes, sols, dessous des meubles, tapis. L’insecticide vise les adultes ; le régulateur de croissance coupe la relève en bloquant œufs et larves.' },
        { t: 'Ce qui s’aspire', x: 'Tout le reste, et surtout l’intérieur des sacs de voyage, les rails de portes coulissantes, le bas des rideaux. Le sac de l’aspirateur ne reste pas dans l’appartement.' },
        { t: 'Ce dont on se sépare', x: 'Un objet sans valeur et très atteint coûte plus à sauver qu’à remplacer. Il part emballé, fermé, et jamais proposé à un voisin.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation quand on vit entre deux gares',
      items: [
        { t: 'L’insecte avant le devis final', x: 'Puce, punaise ou anthrène, nous l’identifions d’abord. Un traitement qui se trompe d’adversaire ne fait que reporter le problème.' },
        { t: 'Une réponse à distance', x: 'Vous êtes en déplacement et votre voisin a les clés ? Photos et explications par WhatsApp permettent de préparer l’intervention.' },
        { t: 'Des horaires de citadins', x: 'Soir, samedi, dimanche : nous travaillons aussi quand les bureaux sont fermés et que vous êtes chez vous.' },
        { t: 'Des professionnels formés', x: 'Chaque technicien détient le Certibiocide et vous précise où le produit est posé, et quand revenir.' },
        { t: 'Une présence sans enseigne', x: 'Hôtelier, hôte ou simple locataire, demandez un véhicule banalisé : il se fera oublier devant la porte.' },
        { t: 'Des papiers en ordre', x: 'Devis, facture, attestation et garantie d’un an : de quoi répondre à une agence, à une plateforme ou à un propriétaire éloigné.' },
      ],
    },
    attente: {
      titre: 'Avant l’intervention dans le 10e : trier un logement où les affaires vont et viennent',
      faire: [
        '**Regrouper** les objets arrivés récemment dans une seule zone, sans les promener de pièce en pièce.',
        '**Photographier** l’envers des coussins, le dessous du lit et l’étiquette du meuble acheté.',
        '**Fermer** dans un sac le linge du dernier voyage, puis le laver en une seule fois.',
        '**Aspirer** les valises, leurs roulettes et le sol du placard où elles sont rangées.',
        '**Joindre** l’ami dont vous avez gardé l’animal, pour savoir si celui-ci se gratte aussi.',
      ],
      eviter: [
        'Revendre ou donner le **meuble en cause** avant le diagnostic.',
        'Dormir au **salon** pour fuir la chambre : les puces suivront vos allées et venues.',
        'Pulvériser un **répulsif** sur les bagages en pensant assainir la pièce.',
        'Entasser les sacs suspects dans un **local commun**, à la portée d’un chat ou d’un voisin.',
        'Remettre en rayon ou dans l’armoire un **textile de friperie** non lavé.',
      ],
      note: 'Vous avez capturé quelque chose sans savoir le nommer ? Comparez avec les fiches de [notre outil d’identification](/identifier-nuisible), puis envoyez-nous l’image.',
    },
    tarifsIntro: 'Un sac de linge oublié près du lit et un canapé infesté depuis deux mois ne donnent pas le même chantier. Pour établir le devis, gratuit, nous avons besoin de trois informations : l’objet que vous soupçonnez, la date de son arrivée et les pièces où quelqu’un a été piqué. Une série de photos fait gagner du temps à tout le monde.',
    garantie: {
      titre: 'Puces à Paris 10e : éviter qu’un nouvel objet relance l’histoire',
      paras: [
        'Un traitement réussi assainit le logement ; il ne le protège pas du prochain colis. Pendant les semaines qui suivent, laissez à la porte les achats rembourrés et contrôlez les bagages des invités qui vivent avec un animal. Des adultes tardifs peuvent se montrer encore quelque temps. Ils ne signifient pas que le traitement a échoué.',
        'Si des piqûres reprennent alors que tout était calme, la **garantie d’un an** vous permet de nous solliciter. Préparez la même liste qu’au premier jour : qu’est-ce qui est entré depuis ? Le technicien vérifie les zones traitées et l’élément nouveau, puis intervient de nouveau si l’activité est confirmée. Votre attestation reste le point de départ de cet échange.',
      ],
    },
    pros: {
      titre: 'Hôtels, meublés et commerces textiles de Paris 10e : agir sans affoler la clientèle',
      intro: 'L’arrondissement propose aussi 1 536 places en auberges de jeunesse et centres sportifs, d’après l’Insee, et une foule de boutiques. Un signalement s’y gère calmement, avec des faits, et le traitement se décide après l’inspection. Tous nos prix professionnels sont établis sur devis.',
      items: [
        { t: 'Réception d’hôtel', x: 'Notez la chambre, la date, la présence d’un animal et l’endroit des piqûres. Bloquez la pièce, laissez le linge en place dans un sac : l’inspection sera plus parlante que sur une chambre déjà refaite.' },
        { t: 'Gestionnaires de meublés', x: 'Ajoutez une ligne à la fiche de ménage : coussins retirés, dessous de canapé regardé, tapis soulevé. Le jour où quelque chose cloche, vous saurez depuis quand.' },
        { t: 'Boutiques de vêtements et de meubles anciens', x: 'Un arrivage douteux se met à part, emballé, loin des rayons. Nous examinons la réserve et le sol, puis traitons ce qui doit l’être en dehors des heures d’ouverture.' },
        { t: 'Bureaux et espaces partagés', x: 'Canapé de récupération dans l’entrée, moquette, chien de l’équipe : les ingrédients d’une petite infestation y sont réunis. Le traitement se cale quand les postes sont libres.' },
      ],
    },
    prevention: {
      titre: 'Continuer à chiner et à voyager sans rapporter de puces : cinq habitudes',
      items: [
        { t: 'Le quart d’heure du retour', x: 'Bagage ouvert sur du carrelage, linge en machine, doublure aspirée, sac rangé vide. La routine tient en quinze minutes et protège toute la maison.' },
        { t: 'La question au vendeur', x: '« Aviez-vous un animal ? » Trois secondes suffisent. S’il répond oui, un meuble en bois reste une bonne affaire, un fauteuil devient un pari.' },
        { t: 'Le tapis d’abord dehors', x: 'Déroulez, battez, regardez, puis décidez. Un appartement parisien n’est pas le bon endroit pour découvrir le contenu d’un tapis.' },
        { t: 'Le couchage personnel de l’animal', x: 'Chez des amis comme en location, il dort sur sa propre couverture, qui revient dans un sac et passe en machine.' },
        { t: 'L’état des lieux par en dessous', x: 'À l’entrée d’un meublé, on photographie aussi l’envers des sièges et du sommier. On y pense rarement avant d’avoir un problème.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 10e (75010) : le prochain occupant arrive bientôt',
      paras: [
        'Voyageur attendu, déménagement fixé, enfant qui se gratte : chacun a sa raison d’être pressé. Expliquez-nous la vôtre au **07 68 07 72 19** ou sur WhatsApp, tous les jours, soirée comprise. Nous vous dirons franchement ce qui est possible avec la date que vous avez en tête, et ce qui ne l’est pas.',
        'D’ici là, ne déplacez plus rien. Le canapé suspect reste où il est, le linge dort dans son sac et l’aspirateur passe autour du lit. Contre les puces, un **exterminateur** ne peut pas compenser une semaine d’objets semés dans toutes les pièces. En cas de réaction inquiétante de la peau, consultez un médecin.',
      ],
    },
    mairieNote: 'Avant de vous séparer d’un vieux canapé, renseignez-vous auprès de la Ville de Paris sur l’enlèvement des encombrants, et emballez-le s’il est infesté. La mairie du 10e n’assure pas le traitement des puces dans un logement privé. Les parties communes relèvent du syndic, et les rats vus dans la rue se signalent sur DansMaRue.',
  },
}

export default fiche
