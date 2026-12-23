// Cafards à Savigny-le-Temple (77176) : page écrite le 23/12/2026 pour la ville. Fil conducteur : la cuisine familiale, heure par heure.
// Faits : geo.api.gouv.fr (77445), Insee RP 2023, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/savigny-le-temple.txt).
// Écartés par prudence : zone de sécurité prioritaire, quartier exact de l’étang de la Justice, marché public de dératisation de l’agglomération.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('77445', 'Savigny-le-Temple')
const INSEE = { label: 'Insee, dossier complet, Savigny-le-Temple (77445) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77445' }
const WIKI_SAVIGNY = wiki('Savigny-le-Temple', 'sept quartiers, morphologie urbaine, ru de Balory, gare')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Sept heures, les bols. Seize heures trente, le goûter. Vingt-deux heures, un dernier verre d’eau. À Savigny-le-Temple, ville de familles, la cuisine travaille du matin au soir, et les cafards prennent le relais la nuit. Nous réglons le traitement sur vos horaires, pour qu’il tienne au milieu des cartables et des lessives.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-le-Temple (77176) : traiter les cafards sans arrêter la vie de famille',
    paras: [
      'Un Savignien sur quatre, ou presque, a moins de quinze ans : **7 468 enfants**, soit 24,0 % des 31 148 habitants (Insee, 2023). Les couples avec enfants forment **40,5 % des ménages**. Dans une maison pleine, une miette ne reste pas longtemps seule, un robinet n’a guère le temps de sécher et le lave-vaisselle tourne en soirée. Ce n’est pas un défaut d’hygiène. C’est une maison qui sert.',
      'Le rôle de notre **société de désinsectisation** est de composer avec cette réalité. Demander à cinq personnes de ne plus cuisiner pendant huit jours n’aurait aucun sens. Nous choisissons des appâts cachés, des endroits que les petits n’atteignent pas, des gestes que chacun peut retenir. Un bon **traitement** doit survivre à un mercredi après-midi.',
      'L’équipe se déplace depuis **Saint-Maurice** sept jours sur sept, y compris après le coucher des enfants, au tarif de la journée. Un autre insecte vous préoccupe ? Nous avons aussi une page [puces à Savigny-le-Temple](/puces/savigny-le-temple), une page [fourmis à Savigny-le-Temple](/fourmis/savigny-le-temple), une page [acariens à Savigny-le-Temple](/acariens/savigny-le-temple) et une page [punaises de lit à Savigny-le-Temple](/punaises-de-lit/savigny-le-temple).',
    ],
  },
  chiffres: [
    { valeur: '4 pièces', texte: 'par logement en moyenne à Savigny-le-Temple. Les blattes n’en occupent en général qu’une ou deux ; tout l’enjeu est de trouver lesquelles.', source: INSEE },
    { valeur: '5 093', texte: 'résidences principales achevées entre 1971 et 1990, soit 48,6 % de celles bâties avant 2021. L’âge du logement nous aide à poser de bonnes questions sur la cuisine, il ne prédit aucune infestation.', source: INSEE },
    { valeur: '3 mm', texte: 'environ pour une jeune blatte germanique, moins qu’un grain de riz. Les enfants, qui jouent près du sol, la voient parfois avant leurs parents.', source: WIKI_GERMANIQUE },
    { valeur: '30 jours', texte: 'à peu près séparent la formation d’un étui de l’éclosion chez la germanique. Une famille doit donc tenir ses nouvelles habitudes un peu plus d’un mois.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Sept quartiers, une même heure du dîner : où guetter les cafards à Savigny-le-Temple',
    intro: 'Bourg, Centre-Ville, Plessis-le-Roi, Plessis-la-Forêt, Grange du Bois, Cités-Unies, Noisement : la ville nouvelle s’est construite par morceaux, et plusieurs quartiers ont leur propre petit centre. Voici cinq arrêts, avec le moment de la journée où chacun mérite un coup d’œil.',
    zones: [
      {
        nom: 'Le Centre-Ville et la gare, au retour du RER',
        texte: 'La gare routière touche presque la **gare de Savigny-le-Temple-Nandy** ; commerces, mairie et poste sont à deux pas. En 1995, 85 % des logements de ce quartier étaient collectifs, d’après Wikipédia. On rentre tard, on réchauffe, on laisse la poêle sur la plaque. Regardez à ce moment-là le mur derrière la cuisson et le tuyau qui descend chez le voisin. Une blatte aperçue vers vingt et une heures, lumière allumée, justifie un message au gestionnaire dès le lendemain.',
        photo: photoVille('savigny-le-temple', 'residence-centre.jpg', 'Long immeuble de briques roses à balcons arrondis, avec une haie et des jardinets au pied, dans le centre de Savigny-le-Temple', 'Un **immeuble du centre** : le soir, on contrôle le mur de cuisson et le passage du tuyau.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Avenuejeanjaures.jpg'),
      },
      {
        nom: 'Plessis-le-Roi, à l’heure du goûter',
        texte: 'Sciences et Techniques, les Arcades, le Mistral, la Tramontane : ce quartier mêlait en 1995 **45 % de logements individuels et 55 % de collectifs**. Même goûter, deux décors. En maison, les biscuits voyagent jusqu’à la salle de jeux ; en appartement, ils finissent sous le canapé. Nous demandons donc où les enfants mangent vraiment, pas où ils sont censés manger. La réponse vaut une demi-heure de recherche.',
        photo: photoVille('savigny-le-temple', 'sciences-techniques.jpg', 'Résidences à toits d’ardoise et enduits pastel autour d’un rond-point fleuri, quartier Sciences et Techniques à Savigny-le-Temple', '**Sciences et Techniques** : l’enquête suit le paquet de biscuits, de la cuisine au tapis.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_sctech.jpg'),
      },
      {
        nom: 'Grange du Bois et Cités-Unies, le jour des courses',
        texte: 'La Résistance, le Clocher, les Droits-de-l’Homme d’un côté ; de l’autre, les **Cités-Unies**, quartier plus jeune, doté de commerces et d’une médiathèque. Le samedi, les sacs s’empilent sur le plan de travail et les packs restent dans l’entrée. C’est le bon moment pour un tri : le carton dehors, le vrac en boîte, le sac isotherme retourné et secoué. Une blatte transportée entre par la porte, comme tout le monde.',
        photo: photoVille('savigny-le-temple', 'cites-unies-chantier.jpg', 'Trottoir neuf le long d’une avenue, avec une résidence à balcons et des grues de chantier, dans le quartier des Cités-Unies à Savigny-le-Temple', 'Les **Cités-Unies** pendant leur construction : un bâtiment récent n’arrête pas un insecte caché dans un carton de courses.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9s-unies_SLT.jpg'),
      },
      {
        nom: 'Le Bourg, Noisement et Plessis-la-Forêt, un dimanche de rangement',
        texte: 'Autour de l’**église Saint-Germain**, à **Noisement** ou à **Plessis-la-Forêt**, l’habitat individuel dominait déjà en 1995. Une maison laisse de la place aux réserves : deuxième congélateur, bouteilles, vélos, croquettes. Prenez un dimanche pour regarder le bas du bâtiment, avec une lampe et de bonnes chaussures. Bonde de sol, dessous de chaudière, étagère du fond : notez ce qui est humide et ce qui est tiède, puis envoyez-nous deux photos.',
        photo: photoVille('savigny-le-temple', 'sg-2.jpg', 'L’église Saint-Germain de Savigny-le-Temple, son clocher et sa flèche d’ardoise', 'L’**église Saint-Germain**, au Bourg : dans une maison, la tournée du dimanche commence par le point le plus bas.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:SLT_stGermain.jpg'),
      },
      {
        nom: 'Près des étangs et du Balory, les soirs d’été',
        texte: 'Lacs artificiels, parcs, **ru de Balory** : l’eau est partout dans le paysage savignien. Les fenêtres restent ouvertes tard et toutes sortes d’insectes viennent tourner autour des lampes. Une blatte germanique n’en fait pas partie, elle vit dans les bâtiments. Avant de vous inquiéter, éteignez, attendez cinq minutes et rallumez. Ce qui tournait au plafond venait du dehors ; ce qui fuit sous le meuble habite chez vous.',
        photo: photoVille('savigny-le-temple', 'etang-justice.jpg', 'Un immeuble au bord de l’étang de la Justice à Savigny-le-Temple', 'L’**étang de la Justice** : l’insecte attiré par la lampe n’est pas celui qui fuit sous le réfrigérateur.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Slt3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les cafards en famille à Savigny-le-Temple : quatre fiches à montrer aux enfants',
    intro: 'Un enfant de sept ans décrit très bien une bête, si on lui pose les bonnes questions : quelle couleur, quelle taille, est-ce qu’elle courait ? Ces quatre portraits l’aideront à répondre, et vous aideront à nous envoyer une description utile.',
    items: [
      {
        nom: 'La petite caramel : blatte germanique',
        texte: 'Elle tient sur une pièce de dix centimes : **13 à 16 mm**, brun clair, deux rayures sombres derrière la tête. Elle court vite et se cache dès que l’on allume. Cherchez-la près du grille-pain, sous l’évier, au dos du lave-vaisselle. Si votre enfant dit « il y en avait plusieurs », prenez-le au mot et posez un piège dans l’heure.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux rayures derrière la tête, le détail qu’un enfant repère très bien.' },
      },
      {
        nom: 'La grande noire : blatte orientale',
        texte: 'Entre **18 et 29 mm**, brillante, presque noire, plutôt lente. Elle ne vole pas. On la rencontre au sous-sol, près d’une canalisation ou d’un regard. Elle impressionne davantage que sa petite cousine. Demandez aux enfants de ne pas la toucher, retournez un verre dessus et prenez votre photo à travers ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : un verre retourné suffit pour l’immobiliser et la photographier.' },
      },
      {
        nom: 'La gélule rayée : l’étui à œufs',
        texte: 'Les petites mains ramassent tout, y compris cette capsule brune de **6 mm**. On y trouve une trentaine d’œufs en général chez la germanique, et 12 à 18 chez l’orientale. Lavez les mains, mettez l’étui dans un sachet fermé et indiquez-nous le tiroir. Ne l’écrasez pas sur le tapis.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par la femelle : tombée au sol, elle passe pour une gélule ou une graine.' },
      },
      {
        nom: 'La puce qui n’en est pas une : le bébé cafard',
        texte: 'Trois millimètres, foncé, sans ailes, rapide. On le confond avec une fourmi ou une puce. Une puce saute, une fourmi suit ses sœurs, un bébé cafard file vers la fente la plus proche. En voir près du chauffe-biberon ou de la bouilloire est un signal sérieux ([identifier un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : elles ne sautent pas, elles filent vers la fente voisine.' },
      },
    ],
  },
  local: {
    titre: 'Une journée savignienne vue par un cafard : quatre heures qui comptent',
    paras: [
      '**7 h 15, le départ.** Tout le monde sort en même temps, les bols restent. Avec **8 040 ménages familiaux** sur 10 778 à Savigny-le-Temple (Insee), cette scène n’a rien d’exceptionnel. Ce n’est pas la vaisselle qui crée une colonie, c’est la régularité : la même nourriture, au même endroit, chaque jour. Une bassine d’eau savonneuse dans l’évier et un plateau unique pour les tartines suppriment déjà cette rente.',
      '**16 h 30, le goûter.** Les miettes se déplacent avec les enfants : canapé, chambre, siège auto, cartable. Un cartable oublié avec une compote ouverte peut nourrir des insectes tout un week-end. Choisissez une pièce à goûter, posez-y une petite poubelle à couvercle et videz les sacs le vendredi. Si une blatte apparaît malgré tout dans une chambre, regardez d’abord sous le lit et dans le sac de sport.',
      '**22 h, le calme.** Le lave-vaisselle finit son cycle, le moteur du réfrigérateur ronronne, la pièce est tiède. Pour une blatte germanique, la journée commence. C’est l’heure de la vérification la plus simple : entrez sans bruit, allumez d’un coup, comptez. Dix secondes, trois soirs de suite, toujours à la même heure. Notez aussi zéro : un résultat nul est un renseignement.',
      '**3 h du matin, l’eau.** Une goutte sous le siphon, la gamelle du chien, le bac d’égouttage : voilà ce que les insectes viennent chercher quand la nourriture manque. La ville a grandi d’un coup, passant de **238 résidences principales en 1968 à 10 788 en 2023**. Des équipements installés à la même époque peuvent aussi vieillir ensemble. Faites vérifier un joint fatigué ; un plombier et un essuie-tout sec sont d’excellents alliés du traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Savigny-le-Temple (77176) : quatre rendez-vous dans l’agenda familial',
    etapes: [
      { t: 'Le soir du signalement', x: 'Vous envoyez une photo une fois les enfants couchés. Nous répondons par un premier avis et un budget : **dès 120 € TTC pour un T1 ou un T2**, devis gratuit pour un quatre-pièces, une maison ou un commerce ([prix d’un traitement](/tarifs/cafards)). Signalez un bébé, une grossesse, un asthme, un chat curieux.' },
      { t: 'Le jour de la visite', x: 'Nous convenons d’une heure compatible avec l’école. Le technicien inspecte la cuisine, l’endroit du goûter et les points d’eau. Un enfant peut montrer où il a vu la bête ; il ressort ensuite de la pièce pendant la pose.' },
      { t: 'La pose', x: 'Le **gel appât** est réparti en points discrets, hauts ou enfermés. Une **vapeur sèche** nettoie les cachettes accessibles. L’insecticide en pulvérisation, appliqué par un titulaire du **Certibiocide**, reste réservé aux foyers qui l’exigent, avec une pièce fermée et un délai de retour annoncé.' },
      { t: 'Le mois qui suit', x: 'La famille garde trois règles et regarde les pièges le même soir chaque semaine. Si un contrôle est prévu au devis, nous comparons. Quand tout est vide, nous rebouchons, nous remettons l’attestation et la **garantie d’un an** suit son cours.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Savigny-le-Temple (77176) : cinq situations types, du biberon à la chambre d’adolescent',
    cas: [
      { t: 'Situation type : le chauffe-biberon', x: 'De jeunes parents trouvent deux minuscules insectes bruns près de l’appareil. La bouilloire, le stérilisateur et la prise sont inspectés, puis déplacés sur une table propre. L’appât irait derrière la crédence, dans un vide inaccessible. Les biberons seraient lavés et rangés dans une boîte fermée pendant tout le suivi.' },
      { t: 'Situation type : deux maisons pour les mêmes enfants', x: 'Un week-end sur deux, les valises changent d’adresse. Un parent signale des blattes, l’autre n’a rien vu. On inspecterait les deux cuisines, avec un petit piège sous chaque évier. Les sacs seraient vidés dans la baignoire à l’arrivée. Pas de reproche, un simple protocole partagé.' },
      { t: 'Situation type : l’assistante maternelle', x: 'Elle accueille trois petits et découvre une blatte sous la chaise haute. Son premier souci est de savoir si elle peut ouvrir lundi. Nous privilégierions le gel en boîte fermée, le soir, hors de la pièce d’éveil, puis elle préviendrait les parents avec notre fiche. Le service de protection maternelle reste son interlocuteur pour l’agrément.' },
      { t: 'Situation type : l’atelier de traiteur', x: 'Une société installée dans la zone d’activités prépare des plateaux-repas dès cinq heures. Un piège du vestiaire se remplit, ceux de la cuisine restent vides. Le traitement viserait les casiers et le distributeur, et le dossier de suivi montrerait que la zone de préparation a été contrôlée.' },
      { t: 'Situation type : l’adolescent et son mini-réfrigérateur', x: 'Une chambre au premier étage, un petit frigo, un tapis, des emballages. Les parents ne descendent plus le linge sans grimacer. Le moteur tiède abrite un début de colonie. On traiterait l’appareil, on viderait la chambre de toute nourriture et l’on passerait un accord écrit avec l’intéressé.' },
    ],
  },
  quiPaie: {
    titre: 'Famille locataire ou propriétaire à Savigny-le-Temple : qui prend en charge les cafards ?',
    paras: [
      'Parlons d’abord des locataires, **4 216 ménages** à Savigny-le-Temple, dont 2 630 en logement HLM loué vide (Insee, 2023). L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement décent et **exempt de toute infestation d’espèces nuisibles et parasites**. Avoir trois enfants et une cuisine animée n’efface pas cette obligation. Un défaut d’entretien manifeste peut en revanche être discuté.',
      'La marche à suivre rentre dans une pause café : un courrier daté, deux photos, la liste des pièces concernées, la mention des personnes fragiles du foyer. Gardez une copie et l’accusé de réception. L’**ADIL** répond gratuitement aux questions de logement. Si la discussion s’enlise, un **conciliateur de justice** peut proposer un terrain d’entente, sans décider à votre place.',
      'Les **6 449 ménages propriétaires** paient le traitement de leur logement. En copropriété, le **syndic** se charge de la gaine, du local à poussettes ou de la cave ; pour un immeuble locatif, le bailleur organise cette partie, et son coût de désinsectisation entre dans les charges récupérables, selon service-public.fr. Pour une maison individuelle, le propriétaire décide seul du calendrier.',
    ],
  },
  faq: [
    { q: 'Nous avons un nourrisson : peut-on traiter les cafards sans quitter la maison ?', a: 'Oui dans le cas d’un traitement au gel, puisque l’appât est posé en points cachés et ne se diffuse pas en nuage. Prévenez-nous avant la visite. Une pulvérisation oblige au contraire à libérer la pièce pour la durée indiquée. Le lit, les jouets et les biberons restent en dehors des zones traitées.' },
    { q: 'Mon fils a ramené une blatte dans son cartable : est-ce possible ?', a: 'Oui, un insecte peut se glisser dans un sac, surtout s’il contient un goûter entamé. Cela ne désigne pas l’école pour autant : le sac est aussi passé par la voiture et par votre entrée. Videz-le dehors, aspirez les coutures, jetez le sachet, puis surveillez l’évier avec un piège.' },
    { q: 'Quel budget pour une maison de quatre ou cinq pièces à Savigny-le-Temple ?', a: 'Un devis gratuit vous le dira, après examen des photos ou une visite. Nous ne multiplions pas un tarif par le nombre de chambres : une maison de cinq pièces peut n’avoir qu’un seul foyer. La base de **120 € TTC** s’applique aux T1 et T2 ([nos tarifs](/tarifs/cafards)).' },
    { q: 'La forêt de Rougeau ou les étangs peuvent-ils envoyer des cafards chez nous ?', a: 'Pas la blatte germanique, celle des cuisines, qui vit exclusivement en intérieur. Des insectes forestiers ou aquatiques peuvent en revanche entrer par une fenêtre. La forme du corps et la façon de fuir font la différence. Une photo prise de près évite un traitement inutile et une soirée d’angoisse.' },
    { q: 'Nous vivons au Centre-Ville au-dessus d’un commerce : qui prévenir en premier ?', a: 'Votre bailleur ou votre syndic, par écrit, puis le commerçant avec tact. Notez l’étage et la pièce. Le gestionnaire peut demander un contrôle de la gaine et du local à déchets. Si la boutique vend de l’alimentaire, elle doit déjà disposer de procédures contre les nuisibles, au titre du règlement (CE) 852/2004.' },
    { q: 'Les croquettes du chien entretiennent-elles la colonie ?', a: 'Oui, une gamelle pleine la nuit est un repas servi. Pendant le traitement, donnez les portions à heure fixe, rangez le sac dans un seau à couvercle et videz l’eau au coucher, sauf avis contraire du vétérinaire. Nous placerons l’appât loin de la gamelle, dans une fente que le museau n’atteint pas.' },
    { q: 'Faut-il traiter la salle de jeux ou seulement la cuisine ?', a: 'Seulement la cuisine, si la salle de jeux ne livre aucun indice. Un piège placé sous un meuble bas, hors de portée des petits, le dira en quelques nuits. Quand on y mange chaque jour, nous l’inspectons tout de même : console, multiprise et canapé offrent chaleur et miettes.' },
    { q: 'Notre maison a été construite avec la ville nouvelle, dans les années 1980 : est-ce un inconvénient ?', a: 'Non, l’année ne condamne pas un logement. Près de la moitié des résidences principales savigniennes datent de 1971 à 1990, et cela ne nous renseigne pas sur les insectes. Regardez plutôt l’état des joints, l’arrière des meubles de cuisine et les percements ajoutés au fil des équipements.' },
    { q: 'Je suis assistante maternelle agréée : dois-je suspendre l’accueil des enfants ?', a: 'Cela dépend de la situation et de la méthode. Demandez l’avis du service de protection maternelle et infantile, qui suit votre agrément. De notre côté, nous proposons une pose le soir ou le week-end, dans des endroits fermés, et un document précisant le produit, les emplacements et les délais.' },
    { q: 'Combien de semaines avant de retrouver une cuisine normale ?', a: 'La cuisine reste utilisable dès la pose du gel. La baisse nette demande une semaine ou davantage. Comme un étui peut éclore au bout d’un mois environ, nous conseillons de garder les pièges et les bonnes habitudes pendant au moins cinq semaines, même si plus rien ne bouge au dixième jour.' },
    { q: 'Mon adolescent garde de la nourriture dans sa chambre, que risque-t-on ?', a: 'Un second lieu de ravitaillement, donc un traitement moins efficace dans la cuisine. Fixez une règle simple : boîte fermée ou rien. S’il possède un petit réfrigérateur, tirez-le, regardez le moteur et videz le bac. L’article [cafard dans la chambre](/blog/cafard-dans-la-chambre) l’aidera à comprendre l’enjeu.' },
    { q: 'Les cafards sont-ils dangereux pour un enfant asthmatique ?', a: 'Oui, leurs allergènes peuvent aggraver l’asthme. Éloignez l’enfant de la pièce infestée pendant le nettoyage, évitez balai et aérosol, préférez l’aspirateur et le linge humide. Parlez-en à son médecin. Indiquez-le aussi au téléphone, pour que nous choisissions une méthode sans nuage de produit.' },
    { q: 'Peut-on laisser les cafards mourir de froid dans le garage ?', a: 'Non, n’y comptez pas. Selon l’université Rutgers, les jeunes de la blatte germanique ne deviennent plus adultes sous 15 °C, mais ce ralentissement n’est pas une élimination. Et le dessous d’un congélateur reste tiède en janvier. Le froid vous donne du temps pour ranger, rien de plus.' },
    { q: 'Quels gestes confier aux enfants sans leur faire peur ?', a: 'Rapporter les bols à l’évier, fermer le paquet de céréales, prévenir un adulte sans toucher la bête. Trois missions, pas davantage. Vous pouvez en faire un tableau avec des croix. Ne leur confiez jamais les pièges ni les boîtes d’appât, même vides : ces objets restent l’affaire des grands.' },
    { q: 'Le fumigène vendu en grande surface convient-il à une maison familiale ?', a: 'Nous vous le déconseillons. Il disperse les blattes, se dépose sur les surfaces et peut gâcher l’appât posé ensuite. Il faudrait aussi vider la maison, laver la vaisselle et protéger les jouets. Notre page sur [les fumigènes anti-cafards](/blog/fumigene-anti-cafard) explique ce qu’ils touchent et ce qu’ils laissent.' },
    { q: 'Les travaux de cuisine peuvent-ils régler le problème ?', a: 'Pas à eux seuls. Démonter des meubles occupés envoie les insectes dans la pièce d’à côté. Traitez d’abord, attendez des pièges vides, puis changez la cuisine en rebouchant les murs. Demandez au poseur de laisser une plinthe amovible : vous pourrez passer la lampe chaque trimestre.' },
    { q: 'Peut-on obtenir un créneau en urgence, ou calé sur les heures d’école ?', a: 'Oui, nous intervenons en journée, en soirée et le week-end sans supplément. Signalez une **urgence** dès le début de l’appel, nous vous dirons le premier créneau possible. Le plus confortable, pour une famille, est de prévoir la pose quand les enfants sont en classe ou chez un proche. Comptez aussi un moment tranquille avec le technicien pour noter les consignes de la semaine.' },
    { q: 'Où intervenez-vous autour de Savigny-le-Temple ?', a: 'À Cesson, Nandy, Lieusaint, Moissy-Cramayel, Réau ou Seine-Port, qui sont limitrophes : passez par la page [cafards en Seine-et-Marne](/cafards/seine-et-marne). Sans toucher la commune, [Melun](/cafards/melun), [Combs-la-Ville](/cafards/combs-la-ville) et [Dammarie-les-Lys](/cafards/dammarie-les-lys) disposent chacune d’une page dédiée.' },
    { q: 'Un remède de grand-mère peut-il suffire avec des enfants à la maison ?', a: 'Nous ne le conseillons pas. Une recette maison n’est pas forcément anodine, l’acide borique en est un bon exemple, et une poudre au sol se retrouve vite sur des doigts. Une éponge, des boîtes et des pièges hors d’atteinte sont plus utiles en attendant le devis ([remèdes maison, le point](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Que faut-il dire au téléphone pour gagner du temps ?', a: 'La pièce, l’heure, le nombre d’insectes vus, l’âge des enfants et les produits déjà essayés. Ajoutez si vous louez ou si vous êtes propriétaire. Avec une photo envoyée au **07 68 07 72 19**, nous préparons le matériel adapté et nous vous évitons une visite à blanc.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_SAVIGNY,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Savigny-le-Temple (77176) : le mémo familial en sept lignes',
      points: [
        '**Matin** : les bols trempent, le plan de travail est essuyé, le paquet de céréales fermé.',
        '**Goûter** : une seule pièce, une seule poubelle à couvercle.',
        '**Coucher** : évier sec, gamelle vidée, lumière éteinte, puis contrôle surprise.',
        '**Produits** : aucun aérosol, le gel est posé par un professionnel et caché.',
        '**Budget** : à partir de 120 € TTC pour un T1 ou un T2, sinon devis gratuit ([voir les tarifs](/tarifs/cafards)).',
        '**Durée** : une semaine au moins pour une baisse nette, cinq semaines de vigilance.',
        '**Papiers** : attestation à garder, garantie d’un an.',
      ],
    },
    barometre: 'Nous savons combien d’enfants, de maisons et de grandes cuisines compte Savigny-le-Temple grâce au recensement de l’Insee. Nous ignorons combien abritent des cafards, et personne ne le publie. Quant aux scènes de famille racontées ici, elles sont imaginées pour vous aider à reconnaître la vôtre.',
    interventionNote: 'Un mot sur les images ci-dessous : elles proviennent de nos chantiers en Île-de-France et montrent de vraies cachettes. Regardez-les sans les plus jeunes si elles impressionnent. La page [désinsectisation des cafards et blattes](/services/cafards-blattes) décrit ensuite notre méthode entière.',
    methodes: {
      titre: 'Quel traitement anti-cafards avec des enfants et des animaux à Savigny-le-Temple ?',
      intro: 'Toutes les méthodes n’ont pas leur place à toute heure dans une maison habitée. Nous les classons selon une question simple : que devient la pièce après notre départ ?',
      items: [
        { t: 'La pièce reste ouverte : gel appât', x: 'On cuisine le soir venu. Les points sont cachés, notés, hors d’atteinte. Cette méthode obtient de meilleurs résultats que les pulvérisations, d’après l’université de Californie. Une consigne : ne pas passer l’éponge aux endroits indiqués.' },
        { t: 'La pièce reste ouverte : pièges', x: 'Une plaque collante sous un meuble bas ou dans un placard fermé à clé. Elle ne vide pas une colonie, mais elle répond à la question du dimanche soir : est-ce que cela diminue ?' },
        { t: 'La pièce se libère un moment : vapeur sèche', x: 'Enfants et animaux s’éloignent à cause de la chaleur. Joints, roulettes et dessous de four sont traités, puis tout sèche. L’effet s’arrête avec l’appareil, un appât prend donc la suite.' },
        { t: 'La pièce se ferme : insecticide ciblé', x: 'En cas de foyer étendu, un technicien **Certibiocide** traite des lignes précises. Jouets, vaisselle et couchages sortent avant. Vous connaissez l’heure de retour et la durée d’aération avant que la porte ne se ferme.' },
        { t: 'La pièce se répare : colmatage', x: 'Joint, mastic, collerette. Une réparation propre autour d’un tuyau ne demande aucun entretien et ne craint ni les petits doigts, ni le chat, ni les lundis pressés.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que les parents peuvent attendre de nos techniciens à Savigny-le-Temple',
      items: [
        { t: 'Des explications sans jargon', x: 'Nous montrons l’insecte, l’abri et le point de gel. Vous pourrez tout raconter au dîner sans rien inventer.' },
        { t: 'Aucun jugement', x: 'Une corbeille de linge et une table collante ne nous choquent pas. Nous cherchons un moteur tiède, pas une maison témoin.' },
        { t: 'Des emplacements réfléchis', x: 'Hauteur d’un enfant de trois ans, longueur d’une patte de chat : nous posons en pensant à ces mesures-là.' },
        { t: 'Un certificat obligatoire', x: 'Le **Certibiocide** encadre l’usage des insecticides professionnels, et nos applicateurs en sont titulaires.' },
        { t: 'Une feuille pour le réfrigérateur', x: 'Trois consignes, une date de contrôle, un numéro. Grands-parents et baby-sitter s’y retrouvent.' },
        { t: 'Un prix connu avant la visite de traitement', x: 'Le devis est gratuit et détaillé. Vous l’étudiez au calme, une fois la maison endormie.' },
      ],
    },
    attente: {
      titre: 'La veille du passage à Savigny-le-Temple : préparer la cuisine, rassurer les enfants',
      faire: [
        'Vider le **placard sous l’évier** dans deux bacs.',
        'Ranger **biberons, tétines et vaisselle** dans une caisse fermée.',
        'Secouer **cartables et sacs de sport** à l’extérieur.',
        'Prévoir où iront le **chat ou le chien** pendant la visite.',
        'Faire décrire l’insecte par celui qui **l’a vu**.',
      ],
      eviter: [
        'Raconter des **histoires effrayantes** avant le coucher.',
        'Répandre de la **poudre** sur un sol où l’on joue.',
        'Transporter la **réserve de goûters** dans une chambre.',
        'Laver au jet le **dos du four** ou le bloc moteur.',
        'Acheter un **second produit** pour accélérer le premier.',
      ],
      note: 'Pour expliquer aux plus grands comment une blatte passe de l’œuf à l’adulte, ouvrez avec eux notre article sur [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    },
    tarifsIntro: 'Le tarif d’un traitement ne grimpe pas avec le nombre d’enfants, et le nombre de chambres ne suffit pas à le fixer. Il dépend du nombre de foyers, de leur accès et des contrôles à prévoir. Une cuisine et un cellier infestés font un devis ; six pièces dont une seule touchée en font un autre, plus léger. Dans tous les cas, le montant est écrit et le devis gratuit.',
    garantie: {
      titre: 'Douze mois de garantie contre les cafards à Savigny-le-Temple : d’une rentrée à la suivante',
      paras: [
        'Une année couvre un cycle complet de la maison : vacances, sorties scolaires, anniversaires, travaux du printemps. Si des blattes réapparaissent dans la zone traitée pendant cette période, envoyez une photo. Nous vérifions l’appât, l’accès rebouché et ce qui a changé, puis nous reprenons le **traitement** au besoin.',
        'La garantie marche mieux quand la famille garde ses pièges. Un sous l’évier, un derrière le réfrigérateur, remplacés avant l’été et avant la rentrée. Datez-les au feutre. Trois mois de plaques vides valent mieux que tous les discours, et vous permettent de repérer une nouvelle arrivée au tout début.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces, foyers et bureaux savigniens : l’heure creuse est la bonne heure contre les cafards',
      intro: 'À l’est de la voie ferrée, une zone d’activités réunit usines et commerces ; au centre et dans les quartiers, des boutiques vivent au rythme des écoles. Chaque établissement a son moment calme. C’est celui que nous retenons.',
      items: [
        { t: 'Entre quinze et dix-sept heures : les restaurants', x: 'Le service est fini, le suivant n’a pas commencé. On relève les pièges, on ouvre les plinthes, on complète le registre, utile aux procédures prévues par le règlement 852/2004 ([organiser la lutte dans un restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Le soir : les commerces de quartier', x: 'Rideau baissé, nous contrôlons la réserve, le meuble froid et le coin repas du personnel. La fiche attend le gérant sur le comptoir.' },
        { t: 'Le week-end : bureaux et locaux d’activité', x: 'Personne aux postes de travail, moteurs accessibles. Les machines à boissons et les vestiaires passent en premier.' },
        { t: 'Selon le planning des soins : foyers et Ehpad', x: 'L’encadrement nous indique les chambres, les repas, les personnes fragiles. Nous adaptons la méthode et le créneau, office après office.' },
      ],
    },
    prevention: {
      titre: 'Tenir les cafards à distance toute l’année scolaire à Savigny-le-Temple',
      items: [
        { t: 'À la rentrée', x: 'On lave les boîtes à goûter, on aspire les sacs, on remplace les plaques collantes. Dix minutes avant le premier cours de danse.' },
        { t: 'Aux vacances d’automne', x: 'On tire le réfrigérateur et la cuisinière. Les enfants cherchent le trésor perdu, vous cherchez les petits points noirs.' },
        { t: 'Avant les fêtes', x: 'Appareil à raclette prêté, cartons de décoration, colis : on ouvre dans l’entrée, on regarde dessous, on range ensuite.' },
        { t: 'Au printemps', x: 'On fait le tour des joints, évier, douche, machine. Un joint noirci se remplace avant l’été.' },
        { t: 'La veille du grand départ', x: 'Poubelle vidée, fruits donnés, évier essuyé, siphons remplis. Au retour, les valises s’ouvrent dans la salle de bains.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Savigny-le-Temple (77176) : que faire avant le prochain biberon ?',
      paras: [
        'Respirez, puis libérez une surface. Une table lavée, loin des murs, devient votre cuisine de secours : eau, lait, vaisselle propre sous un torchon, rien d’autre. Fermez la porte de la pièce infestée si vous le pouvez. Une **urgence** se gère d’abord avec de l’espace propre, pas avec un spray.',
        'Notre numéro, le **07 68 07 72 19**, fonctionne aussi le samedi et le dimanche. Dites tout de suite s’il y a un nourrisson, une personne asthmatique ou une cuisine professionnelle : l’**exterminateur** classera sa tournée en conséquence. Vous recevrez une réponse honnête sur l’heure possible et les gestes à faire entre-temps.',
      ],
    },
    mairieNote: 'La mairie de Savigny-le-Temple n’intervient pas contre les cafards dans les logements privés. Une famille locataire écrit à son **bailleur**, un copropriétaire au **syndic**, un propriétaire de maison appelle l’entreprise de son choix. Si l’état d’un logement loué met la santé d’enfants en jeu et que le bailleur ne répond pas, demandez conseil aux services communaux ou à l’ADIL.',
  },
}

export default fiche
