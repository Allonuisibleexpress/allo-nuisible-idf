// Puces à Paris 11e (75011) : page refondue le 24/12/2026. Angle : petites surfaces, parquets à fentes, voisins du dessus et
// du dessous, locations qui tournent. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-11.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75111', 'Paris 11e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 11e Arrondissement (75111) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75111' }
const WIKI_P11 = wiki('11e arrondissement de Paris', 'limites, quatre quartiers administratifs, stations de métro, espaces verts, passé artisanal')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un studio, un chat, un parquet dont les lames ont pris du jeu : il n’en faut pas plus pour que des puces s’installent à Paris 11e. Et quand le bail change de mains, elles restent. Nous cherchons si elles viennent de votre animal, du locataire précédent ou de l’immeuble, puis nous traitons le sol jusque dans ses fentes.',
  societe: {
    titre: 'Société de désinsectisation à Paris 11e (75011) : des puces dans vingt mètres carrés, c’est tout le logement qui est touché',
    paras: [
      'Ici, on vit petit et on vit serré. L’arrondissement loge **138 170 personnes** sur **3,65 km²**, et plus de six résidences principales sur dix ne comptent qu’une ou deux pièces. Dans un espace pareil, le chat mange, dort et joue au même endroit que vous. Le lit touche le canapé, le canapé touche la gamelle. Quand des œufs de puces tombent de son pelage, ils tombent forcément là où vous marchez pieds nus.',
      'Voilà pourquoi peigner l’animal ne règle rien à lui seul. Il ne porte qu’une petite part des insectes, environ **5 %** ; tout le reste, œufs, larves et cocons, se trouve autour de vous, dans le logement. Une **société de désinsectisation** travaille sur cette part cachée, pendant que votre vétérinaire s’occupe du chat ou du chien. Les deux démarches se préparent ensemble, à quelques jours près, sinon l’une défait le travail de l’autre.',
      'Nos techniciens titulaires du **Certibiocide** viennent de Saint-Maurice, dans le Val-de-Marne, tous les jours, soirées, samedis et dimanches compris. Si la petite bête sur votre drap n’est pas une puce, nous avons aussi des pages dédiées aux [punaises de lit à Paris 11e](/punaises-de-lit/paris-11), aux [cafards](/cafards/paris-11) et aux [anthrènes](/anthrenes/paris-11), dont les larves velues trompent parfois les locataires inquiets.',
    ],
  },
  chiffres: [
    { valeur: '61,7 %', texte: 'des résidences principales du 11e ont une ou deux pièces (50 070 logements sur 81 200). Dans un si petit volume, il n’existe pas de « pièce sans puces » : on traite l’ensemble ou on recommence.', source: INSEE },
    { valeur: '13 888', texte: 'ménages de l’arrondissement occupaient leur logement depuis moins de deux ans en 2023. Emménager, c’est parfois hériter d’un parquet sans connaître l’animal qui y dormait.', source: INSEE },
    { valeur: '12 mois', texte: 'au plus : c’est la durée pendant laquelle une puce déjà formée peut patienter au frais dans son cocon, avant qu’un passage ne la réveille.', source: UC_IPM_PUCES },
    { valeur: '33 cm', texte: 'de longueur pour un saut de puce, et 18 cm de hauteur. De quoi atteindre une cheville depuis une fente du plancher, pas de quoi franchir un plafond.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Paris 11e : cinq façons d’habiter l’arrondissement, cinq pistes à suivre',
    intro: 'Folie-Méricourt et Saint-Ambroise au nord, Roquette et Sainte-Marguerite au sud : voilà les quatre quartiers administratifs, et rien ne permet d’en désigner un comme plus exposé aux puces. Ce qui change, c’est la manière d’y loger, et donc l’endroit où nous posons d’abord la lampe.',
    zones: [
      {
        nom: 'Cours et passages côté Bastille : le rez-de-chaussée sur pavés',
        texte: 'Une arche, des pavés, une porte qui ouvre presque de plain-pied : l’habitat sur cour a du charme et peu d’étanchéité. Un chat libre peut se reposer sur un paillasson, un rongeur passer sous un seuil usé, et l’un comme l’autre peuvent porter des puces. Si vous êtes piqué au rez-de-chaussée sans posséder d’animal, nous examinons le bas de la porte, le tapis d’entrée, puis les recoins abrités de la cour, avec l’accord de la copropriété. Les pavés en plein soleil nous préoccupent peu ; le dessous d’un escalier sec et sombre, davantage.',
        photo: photoVille('paris-11', 'cour-damoye-arche.jpg', 'Arche en pierre, plante grimpante, lanterne et persienne d’aération dans la cour Damoye pavée', 'La **cour Damoye** et son porche : dans un logement de ce type, le seuil et le paillasson passent à la loupe avant le salon.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1300709_Paris_XI_cour_Damoye_rwk.jpg'),
      },
      {
        nom: 'Faubourg Saint-Antoine : l’ancien atelier devenu logement',
        texte: 'Le faubourg était connu pour ses ébénistes, et certaines de ses cours accueillent aujourd’hui des appartements. Un local de travail transformé en habitation peut garder une mezzanine en bois, un plancher brut, des plinthes ajoutées après coup, avec un vide derrière. Dans ces replis, la poussière s’amasse et une larve trouve de quoi vivre. Nous demandons aux occupants depuis quand le lieu est habité, si un animal y circulait auparavant et si des tapis ont été laissés sur place. La réponse décide du matériel que nous montons.',
        photo: photoVille('paris-11', 'cour-etoile-or.jpg', 'Les façades, les verrières d’ateliers et les arbres de la cour de l’Étoile-d’Or à Paris', 'La **cour de l’Étoile-d’Or**, entre verrières et façades d’habitation : dans un atelier reconverti, nous sondons surtout les bords du plancher.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_de_l%27%C3%A9toile_d%27or_au_fond.jpg'),
      },
      {
        nom: 'Folie-Méricourt et Oberkampf : louer, partir, relouer',
        texte: 'Bars, salles de concert, stations de métro rapprochées : la vie du quartier se passe dehors autant que dedans. Comme ailleurs dans l’arrondissement, un deux-pièces loué peut y changer d’occupants plusieurs fois en quelques années. Le nouveau venu apporte ses meubles ; il ne sait rien du chien qui dormait sous la fenêtre. Quand les premières piqûres arrivent dans la semaine de l’emménagement, nous considérons d’abord ce que le logement contenait déjà. L’état des lieux, la date de remise des clés et une photo des boutons deviennent alors des pièces utiles.',
        photo: photoVille('paris-11', 'maison-metallos.jpg', 'La cour et la façade ocre du bâtiment principal de la Maison des métallos à Paris', 'La **Maison des métallos**, établissement culturel du 11e : dans un logement loué du quartier, demandez toujours qui vivait là avant vous.', 'Maisondesmetallos', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maison_des_m%C3%A9tallos,_la_fa%C3%A7ade_du_b%C3%A2timent_principal.jpg'),
      },
      {
        nom: 'Le long du boulevard Richard-Lenoir : la promenade du chien des villes',
        texte: 'Au-dessus du canal Saint-Martin couvert, une longue promenade plantée sert de jardin à ceux qui n’en ont pas. Le chien y rencontre ses congénères, renifle les bordures, s’allonge à l’ombre. C’est la rencontre qui compte, plus que le gazon : rien ne permet de dire qu’une allée précise abrite des puces. De retour à la maison, l’animal s’ébroue dans une entrée d’un mètre carré. Un tapis lavable à cet endroit, secoué dehors et passé en machine, facilite la surveillance entre deux visites chez le vétérinaire.',
        photo: photoVille('paris-11', 'promenade-richard-lenoir.jpg', 'Une allée, des grilles basses et de grands arbres sur la promenade Richard-Lenoir à Paris', 'La **promenade Richard-Lenoir** : le chien d’appartement y prend l’air, puis se secoue dans l’entrée, premier endroit à aspirer.', 'Patrick Nouhailler', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Richard-Lenoir_(7514438046).jpg'),
      },
      {
        nom: 'Vers Nation : les étages, le palier et les voisins',
        texte: 'À l’approche de la place de la Nation, comme dans tout l’arrondissement, on habite au-dessus et au-dessous de quelqu’un : les maisons ne sont que 352 sur plus de cent mille logements. Un chat qui visite le palier, un voisin qui garde le chien de sa sœur, un fauteuil descendu dans le hall avec un mot « servez-vous » : ces échanges ordinaires suffisent à déplacer quelques œufs. Nous vous proposons donc de poser une question simple aux deux logements les plus proches avant de conclure que tout vient de chez vous.',
        photo: photoVille('paris-11', 'jardin-marianne.jpg', 'Une allée sablée, un bassin, la pelouse et les arbres du jardin de Marianne, place de la Nation', 'Le **jardin de Marianne**, place de la Nation : pelouse ouverte et soleil, un milieu qui dessèche les jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Marianne_-_Paris_XI_(FR75)_-_2026-09-04_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puce, larve, cocon, bouton : ce que vous pouvez trouver dans un studio du 11e',
    intro: 'Avant d’accuser le matelas, prenez une lampe, une feuille blanche et dix minutes. Chacune de ces quatre images correspond à un endroit précis du logement. Si un doute persiste, photographiez ce que vous avez trouvé à côté d’une pièce de monnaie et envoyez-nous le cliché.',
    items: [
      {
        nom: 'Sur la chaussette : la puce adulte',
        texte: 'Un point brun foncé qui disparaît quand on approche le doigt. L’adulte mesure **entre 1 et 3 mm**, n’a pas d’ailes et semble avoir été pincé de profil, ce qui l’aide à se faufiler entre les poils. L’espèce en cause est presque à coup sûr la puce du chat, y compris quand c’est un chien qui se gratte : elle représente plus de **90 %** des puces relevées sur ces deux animaux. Des chaussettes claires, portées en traversant lentement la pièce, rendent l’insecte bien plus facile à voir.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** vue de profil : dans un petit logement parisien, elle se remarque d’abord sur un tissu clair.' },
      },
      {
        nom: 'Entre deux lames : la larve',
        texte: 'Dépliez un trombone et passez-le doucement dans une rainure du plancher, au-dessus de la feuille blanche. Vous ramènerez des miettes, des cheveux et peut-être un filament pâle, **sans pattes**, qui se tortille. Les larves forment environ **35 %** d’une population de puces, sept fois la part des adultes. Elles ne piquent personne et ne sautent pas, ce qui les rend faciles à oublier. Le traitement anti-puces du sol les vise pourtant au premier rang, puisqu’elles préparent les piqûres du mois suivant.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** : invisible depuis la hauteur d’un canapé, elle vit dans la poussière des rainures.' },
      },
      {
        nom: 'Derrière la plinthe : le cocon',
        texte: 'C’est un petit étui de soie couvert de poussière, que l’on confond avec une peluche. Il représente un dixième environ de la population, mais il commande le calendrier : la puce achevée peut y rester enfermée tant que rien ne se passe autour d’elle. Dans un logement vide, l’université du Kentucky signale que la sortie des adultes peut être retardée jusqu’à l’arrivée des occupants. L’histoire classique du studio « impeccable à la visite, invivable le premier soir » s’explique ainsi.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** au pied d’un mur : dans une location du 11e, ils attendent le prochain trousseau de clés.' },
      },
      {
        nom: 'Sur la cheville : la piqûre',
        texte: 'De petits boutons rouges, rapprochés, sur le pied, la cheville ou le bas du mollet. Une forme ne suffit pas à désigner un coupable, et la peau réagit différemment d’une personne à l’autre : dans un couple, l’un peut se gratter toute la nuit et l’autre ne rien sentir. Cherchez donc l’insecte en plus du bouton. Notre comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trier. En cas de forte réaction, adressez-vous à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : leur emplacement, au ras du sol, renseigne autant que leur aspect.' },
      },
    ],
  },
  local: {
    titre: 'Paris 11e, un plancher pour deux : ce que les étages, les baux et les lames racontent',
    paras: [
      '**Commençons par le bois.** Dans l’arrondissement, 27 401 résidences principales ont été achevées avant 1919, soit **33,9 %** de celles construites avant 2021. L’Insee ne dit rien de leur sol, bien sûr. Mais chez ceux qui ont gardé un parquet d’époque, les lames ont travaillé, les joints se sont creusés, et chaque fente est devenue une gouttière à poussière. L’embout large de l’aspirateur passe au-dessus. Il faut un suceur plat, un éclairage rasant et du temps, pièce par pièce, le long de chaque lame et jusqu’aux angles.',
      '**Passons aux voisins.** Des puces chez vous signifient-elles des puces chez celui du dessous ? Pas automatiquement. Un insecte qui bondit à dix-huit centimètres ne perce pas un plancher. En revanche, un passage de tuyau mal rebouché peut relier deux pièces, un chat peut avoir deux maisons, et une souris circuler entre deux étages avec ses propres parasites. Nous regardons ces trois voies avant de recommander quoi que ce soit au palier. Prévenir ses voisins avec un mot courtois coûte peu et évite que chacun traite dans son coin, à deux mois d’intervalle.',
      '**Venons-en aux baux.** En 2023, **59,0 %** des ménages du 11e étaient locataires, et 17,1 % avaient emménagé depuis moins de deux ans. À la même date, 12 319 logements étaient vacants. Un appartement peut donc rester fermé entre deux occupants, avec ce que le précédent y a laissé. Nous conseillons aux bailleurs dont l’ancien locataire avait un animal de faire vérifier le sol avant la remise des clés, et aux entrants de regarder sous les radiateurs le jour de l’état des lieux ([puces et logement vide](/blog/puces-retour-de-vacances-logement-vide)).',
      '**Finissons par le trottoir.** Une table de chevet abandonnée, un tapis roulé contre une poubelle, un arbre à chat donné par une inconnue : la récupération fait partie de la vie du quartier, et elle a du bon. Un objet dur se nettoie et s’inspecte en cinq minutes. Un tapis, un coussin ou un fauteuil capitonné, non. Si vous y tenez, examinez les coutures dehors, en plein jour, et lavez à 60 °C ce qui passe en machine. Le reste mérite que l’on s’en prive, surtout quand on dort à deux mètres de l’endroit où il finirait.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 11e (75011) : comment nous procédons dans un petit logement',
    etapes: [
      { t: 'Reconstituer l’histoire du logement', x: 'Depuis quand y habitez-vous ? Qui était là avant ? Un animal vit-il chez vous, ou y passe-t-il le week-end ? Quel objet est entré récemment ? Avec ces réponses et deux photos envoyées sur WhatsApp, nous établissons un devis gratuit. Le traitement d’un appartement commence à **120 € TTC** ; ce qui le fait varier est expliqué sur la page [prix d’un traitement contre les puces](/tarifs/puces).' },
      { t: 'Inspecter à quatre pattes', x: 'Le technicien travaille au niveau de l’insecte. Il suit les rainures du parquet à la lampe, soulève les tapis, sonde l’arrière des plinthes disjointes, retourne les coussins, regarde sous l’évier et dans le placard de l’entrée. La cave est visitée si vous y rangez des textiles. Dans une mezzanine, il vérifie aussi l’échelle et le dessous du sommier, deux endroits que l’aspirateur oublie.' },
      { t: 'Traiter le sol, puis le tissu', x: 'Un **insecticide professionnel associé à un régulateur de croissance** est appliqué au sol, dans les fentes, contre les plinthes et sur les textiles concernés. Le canapé, le panier et le matelas de l’animal reçoivent en complément une **vapeur sèche**. Dans une seule pièce, l’ordre compte : nous commençons par le fond et finissons à la porte, pour ne pas marcher sur une surface traitée.' },
      { t: 'Vous laisser un mode d’emploi', x: 'Vous rentrez à l’heure fixée par le technicien. Ensuite, l’aspirateur passe chaque jour et le sac part aussitôt dehors. Des puces peuvent encore sortir de leur cocon durant environ deux semaines ; ce n’est pas une rechute. Si leur présence dure, un second passage est organisé **si besoin**. La **garantie d’un an** et une attestation destinée au bailleur ou au syndic accompagnent l’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 11e (75011) : cinq situations types, de la chambre sous les toits à la cour',
    cas: [
      { t: 'Situation type : le studio repris au 1er du mois', x: 'Les cartons sont encore fermés que les chevilles démangent déjà. Aucun animal, aucun voyage récent. Imaginons un ancien occupant avec deux chats : leurs cocons sont restés contre la plinthe et vos pas les ont réveillés. On photographie, on date, on prévient le propriétaire, puis on traite avant de monter les meubles. Un sol nu se traite mieux qu’un sol encombré, c’est le bon moment.' },
      { t: 'Situation type : la mezzanine et le chat', x: 'Lui dort en haut avec vous, mange en bas et surveille la rue depuis le rebord. Trois couchages dans vingt-cinq mètres carrés, trois foyers possibles. Le linge de lit et la couverture partent en machine, le matelas est passé à la vapeur, le sol est traité sous l’échelle. Le chat, lui, a rendez-vous chez le vétérinaire dans la même semaine.' },
      { t: 'Situation type : la colocation où un seul est piqué', x: 'Trois chambres, un chien de passage le dimanche, et des boutons chez une seule personne. Les autres pensent à des moustiques. Avant tout traitement, nous cherchons l’insecte dans la chambre concernée et sur le canapé commun. Si la puce est confirmée, tout l’appartement est inclus, y compris la chambre de celui qui « n’a rien ».' },
      { t: 'Situation type : le voisin du dessous s’en mêle', x: 'Il sonne parce qu’il est piqué et que vous avez un chien. Peut-être a-t-il raison, peut-être ses puces viennent-elles d’un tapis acheté la semaine passée. Nous examinons les deux logements quand chacun est d’accord, comparons les traces, et proposons un traitement commun si les deux sont touchés. L’attestation aide à refermer la discussion.' },
      { t: 'Situation type : la location meublée entre deux voyageurs', x: 'Un hôte signale des piqûres le jour de son départ, le suivant arrive demain. Nous conseillons de bloquer le calendrier, de garder la literie sur place dans des sacs fermés et de nous envoyer les photos. Un traitement bâclé entre deux ménages ne laisserait pas au sol le temps de sécher ni aux occupants celui d’aspirer.' },
    ],
  },
  quiPaie: {
    titre: 'Bail récent, voisin ou parties communes : qui règle la facture des puces à Paris 11e ?',
    paras: [
      'Tout part d’une date. Si les piqûres commencent dans les jours suivant l’entrée dans les lieux, sans animal ni meuble suspect, l’origine antérieure au bail est l’hypothèse la plus sérieuse. La loi du 6 juillet 1989, à son article 6, impose au bailleur de remettre un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Écrivez-lui sans attendre : une photo des boutons, une de l’insecte, une de l’état des lieux, et la demande précise d’une désinsectisation.',
      'Si votre chat ou votre chien a rapporté les puces en cours de bail, le traitement est généralement pour vous. La discussion se complique dans une colocation ou lorsque deux logements voisins sont atteints. Personne n’a intérêt à attendre un verdict pendant que les larves grandissent : gardez les preuves, échangez par écrit, et demandez conseil à l’ADIL de Paris si le ton monte. Un conciliateur de justice peut aussi aider à trouver un accord sans procès.',
      'Restent les lieux partagés. Une cave, une cour ou un dessous d’escalier dépendent de la copropriété et de son **syndic** ; la désinsectisation des parties communes figure parmi les charges que le bailleur peut récupérer auprès du locataire. Locataire ou propriétaire, signalez donc l’origine supposée en même temps que la gêne. Nous détaillons plusieurs cas dans l’article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager dans le 11e et je me fais piquer sans avoir d’animal : pourquoi ?', a: 'Le logement contenait sans doute des cocons avant votre arrivée. Une puce formée peut attendre des mois au frais, puis sortir quand quelqu’un marche à côté d’elle. Vérifiez aussi vos achats d’occasion récents. Faites une photo des piqûres, notez le jour où elles ont débuté et prévenez votre bailleur par écrit avant même de choisir une date de traitement.' },
    { q: 'Les puces de mon voisin du dessus peuvent-elles descendre chez moi ?', a: 'Pas en traversant le plafond. Elles arrivent plutôt avec un animal qui circule, un objet échangé ou, plus rarement, un passage de tuyau. Si vous êtes piqué et qu’il l’est aussi, parlez-en ensemble : une origine commune, comme un chat de palier ou une cave, se trouve plus vite à deux.' },
    { q: 'Faut-il poncer ou vitrifier un vieux parquet pour se débarrasser des puces ?', a: 'Non, pas pour les éliminer. Poncer remue la poussière sans atteindre le fond des joints. Le traitement passe d’abord, l’aspiration quotidienne ensuite. Une fois le problème réglé, reboucher les rainures les plus larges supprime des cachettes ; parlez-en au propriétaire si vous louez, car il s’agit de travaux sur son bien.' },
    { q: 'Combien coûte le traitement d’un studio infesté de puces à Paris 11e ?', a: 'Comptez à partir de **120 € TTC** pour un appartement. L’encombrement, la présence d’une mezzanine, la quantité de textiles et une cave touchée peuvent faire évoluer le devis. Il est gratuit et se prépare sur photo ([le détail des tarifs](/tarifs/puces)).' },
    { q: 'Je dors sur un canapé-lit : est-ce un problème pour le traitement ?', a: 'C’est un point à nous signaler. Un canapé-lit cumule les plis, un mécanisme, un matelas mince et un dessous rarement nettoyé. Ouvrez-le avant notre arrivée, retirez draps et housses, et laissez-le accessible sur ses quatre côtés. Nous traitons le tissu à la vapeur sèche et le sol qui se trouve dessous.' },
    { q: 'Où aller pendant que l’on traite mon unique pièce ?', a: 'Prévoyez de sortir, avec votre animal, jusqu’à l’heure que le technicien vous aura indiquée. Dans une seule pièce, on ne peut pas se replier à côté. Un café, un parc ou une visite chez un proche font l’affaire. Prenez le nécessaire avant l’intervention, pour ne pas devoir revenir marcher sur un sol humide.' },
    { q: 'J’ai récupéré un fauteuil rue de la Roquette : comment savoir s’il a des puces ?', a: 'Regardez les coutures, le dessous et le jeu entre l’assise et le dossier. Des grains noirs qui rougissent sur un coton humide sont suspects. Un résultat négatif ne prouve pas grand-chose, car un cocon ressemble à une peluche. En cas de doute, laissez le meuble dehors ou dans un local fermé et envoyez-nous des photos.' },
    { q: 'Mon chat ne sort jamais du deux-pièces : qui a apporté les puces ?', a: 'Peut-être vous. Un vêtement posé chez un ami qui possède un animal, un sac, un coussin de seconde main ou un visiteur à quatre pattes peuvent suffire. L’ancien occupant est l’autre grande piste. Le vétérinaire traite le chat d’intérieur comme les autres, et nous traitons les pièces où il vit.' },
    { q: 'Pouvez-vous venir un dimanche en urgence à Paris 11e ?', a: 'Oui. Nous travaillons sept jours sur sept, soir et week-end inclus. Au téléphone, dites-nous s’il y a un nourrisson, un emménagement en cours ou une personne qui réagit fortement : nous cherchons avec vous le premier créneau compatible avec la préparation du logement. Le numéro est le **07 68 07 72 19**.' },
    { q: 'La promenade Richard-Lenoir peut-elle donner des puces à mon chien ?', a: 'Un contact avec un animal porteur le peut, où qu’il ait lieu. L’allée elle-même n’est pas plus coupable qu’une autre. La lumière directe dessèche les jeunes puces, tandis que l’ombre humide leur convient mieux. Un antiparasitaire choisi avec votre vétérinaire reste la vraie protection d’un chien qui sort tous les jours.' },
    { q: 'Nous sommes trois colocataires : tout le monde doit-il préparer sa chambre ?', a: 'Oui, même celui qui ne se plaint de rien. Une chambre non dégagée devient un refuge et relance tout l’appartement. Répartissez-vous les tâches : l’un lave les textiles, l’autre aspire, le troisième libère le sol. Désignez aussi une seule personne pour nous répondre, cela évite trois versions différentes de l’histoire.' },
    { q: 'Pourquoi suis-je encore piqué une semaine après votre passage ?', a: 'Des adultes continuent de quitter leur cocon pendant une quinzaine de jours environ. Ils rencontrent alors le sol traité. Continuez d’aspirer, marchez normalement dans toutes les pièces et ne lavez pas le parquet à grande eau. Au-delà de quatre semaines, la présence de puces peut justifier un nouveau traitement : appelez-nous.' },
    { q: 'Des souris dans l’immeuble peuvent-elles expliquer mes piqûres ?', a: 'C’est possible : les rongeurs peuvent transporter des puces. Des crottes, des emballages grignotés ou des bruits nocturnes dans une cloison renforcent la piste. Il faut alors agir sur les deux fronts, car traiter le sol sans s’occuper des rongeurs laisserait la porte ouverte. Voyez notre page [dératisation à Paris 11e](/deratisation/paris-11).' },
    { q: 'Les punaises de lit et les puces laissent-elles les mêmes traces ?', a: 'Non. La punaise se cache près du lit et tache le matelas de points noirs ; la puce, elle, saute et vise plutôt le bas des jambes. Dans un studio où l’on vit autour du lit, la confusion est compréhensible. Capturez un spécimen avec un ruban adhésif et montrez-le-nous avant de jeter le moindre meuble.' },
    { q: 'Un fumigène acheté en magasin réglera-t-il le problème ?', a: 'L’université du Kentucky ne recommande pas les fumigènes contre les puces. Dans un logement à parquet, l’essentiel de la population se trouve justement dans les joints, sous les meubles et derrière les plinthes. Nous appliquons le produit à ces endroits, après inspection, au lieu de remplir l’air de la pièce.' },
    { q: 'Mon ruban de LED et mes câbles courent au sol : dois-je tout débrancher ?', a: 'Débranchez et relevez ce qui traîne sur le parquet, multiprises en premier. Le technicien pourra ainsi traiter les bords sans mouiller d’équipement électrique. Dans une petite pièce, un simple bac en plastique posé sur la table permet de regrouper chargeurs, box et rallonges le temps de l’intervention.' },
    { q: 'Comment prouver à mon bailleur que les puces étaient là avant moi ?', a: 'Une preuve absolue est rare, mais un faisceau d’indices parle : piqûres dès les premiers jours, absence d’animal, cocons trouvés sous un meuble qui appartient au logement, témoignage d’un voisin sur l’ancien occupant. Rassemblez photos datées et état des lieux. Notre attestation décrira l’intervention réalisée, sans désigner de responsable.' },
    { q: 'Les puces présentent-elles un risque pour mon chat ou mon enfant ?', a: 'Un animal qui avale une puce porteuse peut attraper un ténia, **Dipylidium caninum** ; l’enfant est touché plus rarement, de la même manière. Le vétérinaire et le médecin sont les bons interlocuteurs. De notre côté, réduire le nombre d’insectes au sol diminue les occasions de contact pour toute la famille.' },
    { q: 'Je pars un mois en laissant le studio vide : les puces vont-elles mourir de faim ?', a: 'N’y comptez pas. Les adultes qui n’ont pas encore quitté leur cocon peuvent attendre votre retour. Si vous avez déjà vu des puces, faites traiter avant le départ ou organisez l’intervention dès que vous rentrez. Laisser passer quatre semaines de vide ne remplace ni l’aspiration ni le traitement.' },
    { q: 'Intervenez-vous dans les arrondissements voisins du 11e ?', a: 'Oui : le [10e](/puces/paris-10), le [12e](/puces/paris-12) et le [20e](/puces/paris-20) touchent l’arrondissement, et vous trouverez toutes nos pages parisiennes depuis [puces à Paris](/puces/paris). Si votre voisin de l’autre côté de la rue du Faubourg-du-Temple est concerné, il dépend du 10e, mais la méthode et l’équipe sont les mêmes.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P11, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 11e (75011) : l’essentiel avant de déplacer le canapé',
      points: [
        '**Où elles sont** : pour 95 % d’entre elles, dans le logement, à l’état d’œufs, de larves et de cocons.',
        '**Ce qui les a amenées** : un animal, un occupant précédent, un meuble récupéré ou des rongeurs dans l’immeuble.',
        '**Ce que nous traitons** : toutes les pièces, les fentes du sol, les plinthes, le canapé et le panier.',
        '**Ce que fait le vétérinaire** : soigner le chat ou le chien, dans la même période.',
        '**Ce que cela coûte** : dès 120 € TTC en appartement, devis gratuit sur photo ([tarifs puces](/tarifs/puces)).',
        '**Ce qui suit** : quelques sorties tardives pendant deux semaines environ, aspirateur tous les jours, garantie d’un an.',
        '**En cas d’urgence** : 07 68 07 72 19, tous les jours, y compris le soir et le week-end.',
      ],
    },
    barometre: 'Les données sur l’insecte viennent d’universités et d’articles encyclopédiques, celles sur les logements de l’Insee ; toutes sont listées en bas de page. Aucune ne compte les appartements infestés du 11e. Pour suivre l’insecte de l’œuf à la piqûre, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Pas de chat, pas de chien, et des boutons quand même ? Notre article [puces dans une maison sans animal](/blog/puces-maison-sans-animal) passe les origines en revue. La méthode générale est décrite sur la page [traitement des puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Paris 11e : cinq gestes qui ne se remplacent pas l’un l’autre',
      intro: 'Une fente de parquet, une housse de futon et un sac d’aspirateur ne réclament pas le même outil. Nous vous disons à quoi sert chacun, et ce qu’il ne sait pas faire.',
      items: [
        { t: 'Le produit au sol, avec régulateur de croissance', x: 'L’insecticide atteint les adultes, le régulateur empêche les œufs et les larves d’arriver à maturité. Nous l’appliquons lame après lame dans les pièces de vie, sous le lit et au fond des placards bas.' },
        { t: 'La vapeur sèche sur les textiles', x: 'Coussins, assise du futon, matelas de mezzanine : la chaleur agit en profondeur sans détremper le tissu. Elle convient aux housses qui ne se retirent pas et aux couchages dont vous avez besoin le soir venu.' },
        { t: 'L’aspirateur, avec le bon embout', x: 'Sur une moquette, il enlève environ 90 % des œufs, mais seulement 15 à 27 % des larves. Sur un plancher, c’est le suceur plat qui travaille. Sac fermé, descendu au local à poubelles, jamais laissé dans le placard.' },
        { t: 'La laverie ou la machine à 60 °C', x: 'Draps, plaids, coussin du chat, tapis de bain. Si vous n’avez pas de lave-linge, transportez le tout dans des sacs clos jusqu’à la laverie, puis jetez les sacs sur place au lieu de les réutiliser au retour.' },
        { t: 'La recherche de l’origine', x: 'Sans elle, on risque de tout recommencer. Le chat du palier, la cave, le précédent bail ou le fauteuil trouvé : une seule de ces portes laissée ouverte peut ramener des puces dans un logement bien traité.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation habituée aux logements où rien ne se perd, pas même l’espace',
      items: [
        { t: 'Un devis sur photos', x: 'Deux vues de la pièce et une de l’insecte évitent un déplacement pour rien. Le prix est annoncé avant l’intervention.' },
        { t: 'Des techniciens Certibiocide', x: 'Les produits professionnels sont manipulés par des personnes formées, qui vous donnent des consignes de retour adaptées à votre logement.' },
        { t: 'Un travail jusque dans les rainures', x: 'Le milieu de la pièce est facile. Les bords, les seuils et le dessous des meubles font la différence.' },
        { t: 'Une parole franche', x: 'Si l’insecte n’est pas une puce, nous vous le disons et le traitement prévu est abandonné ou changé.' },
        { t: 'De la discrétion', x: 'Un véhicule banalisé est possible sur demande. Votre palier n’a pas besoin d’être informé par un logo.' },
        { t: 'Une garantie d’un an', x: 'Elle est jointe à une attestation, utile auprès d’un propriétaire, d’une agence ou d’un syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer un petit logement du 11e quand on ne peut rien pousser dans la pièce d’à côté',
      faire: [
        '**Monter** sur la table, l’évier ou la baignoire tout ce qui est au sol : chaussures, sacs, livres, caisses.',
        '**Aspirer** au suceur plat les joints du parquet, puis sortir le sac de l’immeuble.',
        '**Laver** à 60 °C le linge de lit et les textiles de l’animal, puis les garder dans un sac propre et fermé.',
        '**Ouvrir** le canapé-lit et décoller les meubles légers du mur de la largeur d’une main.',
        '**Réserver** la consultation du vétérinaire et une solution pour sortir pendant le traitement.',
      ],
      eviter: [
        'Diffuser un **fumigène** la veille : il ne remplace pas un traitement du sol et complique la visite.',
        'Entreposer le tapis suspect sur le **palier** ou dans la cave de l’immeuble.',
        'Changer le chat de place, vers la **mezzanine** ou la salle de bains, sans surveiller ce nouveau couchage.',
        'Donner ou déposer sur le trottoir un **textile infesté** qui repartira chez quelqu’un d’autre.',
        'Lessiver le plancher **après** le passage du technicien sans lui avoir demandé quand reprendre.',
      ],
      note: 'Vous hésitez encore sur le nom de l’insecte ? L’outil [identifier un nuisible](/identifier-nuisible) pose les bonnes questions en quelques clics.',
    },
    tarifsIntro: 'Studio, deux-pièces, duplex sous les toits : à surface égale, un logement vide et un logement plein ne demandent pas le même temps. Nous regardons le sol, les textiles, l’animal et l’éventuelle cave avant d’annoncer un prix. Le devis est gratuit et se fait à partir de photos.',
    garantie: {
      titre: 'Puces revenues à Paris 11e : distinguer le retardataire de la vraie reprise',
      paras: [
        'Une puce le quatrième jour, deux le neuvième, puis plus rien : ce scénario est attendu. Les cocons s’ouvrent à leur rythme, sans se soucier de votre agenda. Notez la date, la pièce et le nombre d’insectes sur un papier collé au frigo. Une courbe qui baisse rassure ; une courbe qui remonte après un mois nous alerte et nous aide à décider.',
        'Pendant **un an**, la garantie vous permet de nous rappeler. Nous reprenons alors l’enquête : l’animal a-t-il été soigné, un visiteur est-il venu avec son chien, un meuble est-il arrivé, le voisin est-il touché ? Un nouveau traitement est effectué si la situation le demande. Conservez l’attestation avec votre bail : elle porte la trace de ce qui a été fait.',
      ],
    },
    pros: {
      titre: 'Bailleurs, hôtels et bureaux de Paris 11e : reprendre un lieu où des puces ont été signalées',
      intro: 'L’arrondissement compte 72 hôtels au dernier recensement de l’Insee, des immeubles de rapport et des bureaux au fond des cours. Pour ces lieux, le prix se fixe sur devis et l’horaire se discute.',
      items: [
        { t: 'Propriétaires et agences', x: 'Entre deux baux, le logement est vide : c’est le moment idéal pour inspecter et traiter le sol. L’attestation rejoint le dossier du prochain locataire.' },
        { t: 'Hôtels et locations meublées', x: 'Une chambre signalée est fermée à la réservation, inspectée, puis traitée. Moquette, tête de lit et fauteuil sont examinés pour ne pas confondre puce et punaise.' },
        { t: 'Bureaux et ateliers', x: 'Moquette ancienne, canapé de la salle de pause, chien autorisé le vendredi : nous intervenons hors présence des équipes, à un horaire fixé avec vous.' },
        { t: 'Syndics', x: 'Cour, cave, dessous d’escalier : nous cherchons si un animal ou des rongeurs s’y abritent, et nous traitons les zones retenues avec votre accord.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination : cinq habitudes pour un logement où l’on marche pieds nus',
      items: [
        { t: 'Le lundi, les bords', x: 'Une fois par semaine, passez le suceur plat contre les plinthes et dans les joints. Cinq minutes suffisent dans une petite surface.' },
        { t: 'Un seul coin pour l’animal', x: 'Un couchage lavable, à place fixe, se surveille mieux que quatre coussins répartis dans la pièce. Faites-le tourner en machine.' },
        { t: 'Le calendrier du vétérinaire', x: 'Demandez-lui quel antiparasitaire choisir et à quel rythme le renouveler, même pour un chat qui ne franchit jamais la porte.' },
        { t: 'Un sas pour l’occasion', x: 'Avant d’entrer, tout textile de seconde main est lavé, et tout meuble rembourré inspecté à la lumière du jour, couture par couture.' },
        { t: 'Les fentes rebouchées', x: 'Une fois les puces parties, un joint adapté au parquet retire du terrain aux larves. Le bailleur doit donner son avis si vous louez.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 11e (75011) : quand on ne peut plus poser un pied par terre',
      paras: [
        'Dans un grand appartement, on ferme une porte. Dans un studio, on dort au milieu du problème. Nous connaissons cette **urgence**-là, et nos équipes sont joignables tous les jours, soirs et week-ends compris, au **07 68 07 72 19** ou par photo sur WhatsApp.',
        'En attendant notre venue, isolez la literie propre, relevez les pans de couette qui touchent le sol, aspirez et sortez le sac. N’ajoutez aucun produit. Si une piqûre gonfle, s’infecte ou s’accompagne d’un malaise, c’est un médecin qu’il faut appeler, pas un **exterminateur**.',
      ],
    },
    mairieNote: 'La mairie du 11e se trouve place Léon-Blum. Elle ne traite pas les puces d’un logement privé : pour une cave, une cour ou un escalier, la demande se fait auprès du syndic. Un problème de rongeurs dans la rue ou un square se signale à la Ville de Paris avec l’application DansMaRue.',
  },
}

export default fiche
