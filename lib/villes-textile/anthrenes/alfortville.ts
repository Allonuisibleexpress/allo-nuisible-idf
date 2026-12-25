import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "En appartement à Alfortville, les anthrènes arrivent souvent avec un objet : tapis de seconde main, fauteuil récupéré, carton de vêtements ou bouquet.",
    "La larve, brune et poilue, abîme laine, soie, plume et cuir ; l’adulte, lui, ne mange que du pollen.",
    "Traitement dès 120 € TTC, avec garantie 1 an et devis gratuit établi d’après vos photos.",
    "Nous retirons d’abord la nourriture des larves, puis nous employons la chaleur ou le froid, et un insecticide ciblé quand plusieurs pièces sont prises.",
    "Point local : la commune étant inondable, beaucoup de textiles sont rangés dans le logement plutôt qu’en sous-sol, ce qui remplit les hauts de placard.",
  ],
  blocs: [
    { t: "h2", x: "Comment les anthrènes entrent dans un appartement d’Alfortville : quatre portes d’entrée" },
    { t: "p", x: "On imagine un insecte qui se faufile sous la porte. La réalité est plus banale : la plupart du temps, **quelqu’un l’a apporté**. À Alfortville, 85,4 % des logements sont des appartements (Wikipédia, 2020), et dans un étage élevé sans jardin ni grenier, l’objet transporté devient la piste la plus sérieuse. Reprenez les douze à vingt-quatre derniers mois : la larve grandit si lentement que le coupable est rarement l’achat de la semaine." },
    { t: "table", head: ["Porte d’entrée", "Exemple", "Vérification"], rows: [
      ["Un achat d’occasion", "Tapis, manteau, fauteuil en laine", "Envers, coutures, dessous de l’assise"],
      ["Un déménagement", "Cartons restés fermés, couvertures de protection", "Fond des cartons, plis des couvertures"],
      ["Une fenêtre au printemps", "Adulte posé sur la vitre", "Présence ou non de larves autour"],
      ["Des fleurs coupées", "Bouquet de jardin", "Secouer dehors avant de rentrer"],
    ] },
    { t: "p", x: "Une fois à l’intérieur, la femelle pond près de ce que mangeront ses petits. Une étagère de pulls, un sac de couchage en duvet, l’arrière d’un canapé couvert de poils de chat lui conviennent. Elle ne fait **aucune différence** entre un studio et un grand logement : c’est la quantité de fibres animales au repos qui compte." },

    { t: "h2", x: "Seconde main et récupération : le contrôle de cinq minutes avant de monter l’objet" },
    { t: "p", x: "Acheter d’occasion est une bonne idée, à condition d’inspecter avant de franchir le palier. Faites-le dehors, dans la cour ou près de la voiture, avec la lampe du téléphone. Un vendeur honnête comprendra. Si vous avez un doute, laissez l’objet dans un grand sac fermé le temps de nous envoyer une photo." },
    { t: "ul", items: [
      "**Tapis** : pliez un coin pour ouvrir le velours, regardez la racine des fils et les bords.",
      "**Fauteuil ou canapé** : retournez-le, écartez la toile du dessous, passez un doigt dans la jonction de l’assise.",
      "**Manteau** : examinez le dessous du col, les revers et les poches.",
      "**Meuble** : tirez les tiroirs jusqu’au bout, l’espace derrière garde poussières et mues.",
      "**Coffre ou valise** : aspirez la doublure et les coins avant d’y mettre quoi que ce soit.",
    ] },
    { t: "p", x: "Ce contrôle sert aussi contre un autre passager, plus pénible encore : la punaise de lit. Si vous trouvez un insecte plat et lisse au lieu d’une larve velue, stoppez tout et consultez [punaises de lit à Alfortville](/punaises-de-lit/alfortville)." },

    { t: "h3", x: "Vous quittez un logement infesté : ne déménagez pas les larves" },
    { t: "p", x: "Un camion mélange tout en une matinée. Triez avant : textiles lavés d’un côté, textiles douteux de l’autre, dans des sacs **fermés et marqués**. Faites traiter le tapis avant le départ, pas après l’arrivée. Aspirez l’intérieur des meubles une fois vides, y compris le dessous des tiroirs. Les couvertures prêtées pour protéger les armoires méritent un coup d’œil, car elles passent d’un foyer à l’autre. Dans le nouveau logement, contrôlez les plinthes et la moquette avant de poser vos cartons." },
    { t: "p", x: "Un état des lieux d’entrée est aussi le bon moment pour noter une moquette rongée ou des peaux brunes au fond d’un placard. Une photo datée ce jour-là vous évitera d’être tenu pour responsable d’un problème plus ancien que votre bail." },

    { t: "h2", x: "Haut de placard, dessous de lit, palier : là où les textiles s’endorment" },
    { t: "p", x: "Quand la cave est petite, humide ou absente, tout ce qui sert peu finit dans l’appartement. La couverture de la grand-mère monte sur l’armoire, le duvet passe sous le lit, le sac de laine à tricoter reste derrière la porte. Ces emplacements réunissent trois conditions idéales pour l’anthrène : **ombre, calme et fibres animales**. Un vêtement porté chaque semaine, au contraire, est très rarement attaqué, constate l’université du Kentucky." },
    { t: "h3", x: "Dans les maisons de brique et les anciens ateliers" },
    { t: "p", x: "La ville garde un tissu ouvrier, avec des cours communes et des ateliers devenus logements. On y rencontre des plafonds hauts, des mezzanines, des gaines apparentes, des planchers doublés. Le technicien contrôle les surfaces horizontales que l’on ne voit pas d’en bas : dessus de poutre, coffrage, rail de verrière. La poussière y contient des insectes morts, que les larves **mangent aussi**." },
    { t: "h3", x: "Dans une tour ou une résidence" },
    { t: "p", x: "Les pièces sont chaudes toute l’année, donc les larves ne font pas de pause en hiver. Les points à voir sont la moquette d’une chambre, la plinthe électrique, la grille d’aération garnie de peluches et le dessous du lit coffre. Le foyer reste en général limité à un logement. Il n’y a pas lieu d’alarmer tout l’étage, contrairement à ce qu’exige une invasion de blattes." },

    { t: "h2", x: "Trous dans la laine : anthrène, mite ou simple usure ?" },
    { t: "p", x: "Regardez autour du trou, pas seulement le trou. L’anthrène laisse une zone **rasée ou élimée**, souvent large, avec des peaux brunes hérissées de poils et des grains fins comme du sel. La mite laisse des trous plus dispersés, des fils de soie, parfois un petit fourreau. L’usure se trouve aux coudes, aux poignets, à l’entrejambe, sans aucun débris. Un accroc de fermeture a des bords nets." },
    { t: "p", x: "Posez une bande de ruban adhésif à l’endroit suspect et photographiez ce qui s’y colle : c’est souvent plus parlant que le vêtement. La comparaison détaillée se trouve dans [mites des vêtements : origine et prévention](/blog/mites-vetements-origine-traitement-prevention)." },

    { t: "h2", x: "Notre méthode en appartement : vider, aspirer, chauffer ou refroidir" },
    { t: "p", x: "Le technicien vous demande de ne rien déplacer avant sa venue, car la position des objets raconte l’histoire. Il établit la carte du logement, marque l’endroit où les mues sont les plus nombreuses et commence là. L’aspiration dure plus longtemps qu’on ne l’attend : **c’est elle qui enlève à la fois les larves et leur nourriture**. Il traite ensuite les textiles qui restent, puis les bords de pièce." },
    { t: "table", head: ["Situation", "Réponse", "Votre part"], rows: [
      ["Un tapis ou un placard", "Vapeur sèche ou froid, sans produit", "Laver le reste à chaud"],
      ["Deux pièces et des plinthes", "Aspiration, vapeur, fentes traitées", "Dégager les murs"],
      ["Moquette collée infestée", "Traitement des bords et du dessous", "Accepter un second contrôle"],
      ["Vêtements délicats", "Pressing ou congélateur", "Emballer, étiqueter"],
    ] },
    { t: "p", x: "La vapeur et la neige carbonique permettent un traitement écologique, c’est-à-dire sans biocide. Un produit professionnel n’a d’intérêt que dans les fissures et derrière les éléments fixes, et seul un détenteur du Certibiocide l’applique chez nous. Notre entreprise de désinsectisation ne vous vendra pas une pulvérisation générale : l’université du Kentucky rappelle que les larves se logent souvent **là où un spray n’atteint pas**. Les prix sont sur la page [tarif du traitement des anthrènes](/tarifs/anthrenes)." },

    { t: "h3", x: "Que contient le devis ?" },
    { t: "p", x: "Le devis mentionne le nombre de pièces, les objets à traiter, la méthode et l’éventuelle seconde visite. Il part de 120 € TTC et il est établi **avant** toute intervention. Pour un studio avec un seul tapis atteint, on reste proche de ce seuil. Un grand logement moquetté demande plus de temps, et nous préférons l’annoncer d’emblée. Vous pouvez aussi nous demander simplement une identification sur photo, sans engagement." },
    { t: "p", x: "Le jour du passage, comptez un peu de désordre : sacs dans l’entrée, meubles décalés, tapis retourné. Tout est remis en place à la fin, sauf ce que vous avez décidé de jeter." },

    { t: "h2", x: "Ce soir, puis dans un an : agir vite et tenir dans la durée" },
    { t: "p", x: "Ce soir, mettez les lainages atteints dans des sacs fermés, passez l’aspirateur le long des murs et sortez le sac tout de suite. Ne vaporisez pas de bombe sur le linge. Si l’objet touché a de la valeur, appelez-nous sans attendre lundi : l’**urgence** est traitée 7j/7, jour et nuit, sans majoration. Sinon, un rendez-vous dans la semaine suffit." },
    { t: "p", x: "Ensuite, comptez en trimestres. **Trimestre 1** : contrôle des zones traitées à la lampe. **Trimestre 2** : tri des hauts de placard, un sac donné pour un sac gardé. **Trimestre 3** : aération et brossage des couvertures au soleil. **Trimestre 4** : inspection de tout ce qui est arrivé dans l’année. Un seul exterminateur, le plus soigneux soit-il, ne peut rien contre un fauteuil infesté monté le mois suivant." },

    { t: "h2", x: "Écoles, scène, clubs : les textiles collectifs alfortvillais" },
    { t: "p", x: "Costumes de fête d’école, rideaux de salle de spectacle, tapis de sport en feutre, réserve d’une association d’entraide : ces stocks dorment d’une saison à l’autre. Un dépôt de vêtements reçoit en plus des sacs de toutes provenances. Nous conseillons une **zone de quarantaine**, quelques étagères ouvertes plutôt que des cartons au sol, et des pièges de surveillance. Intervention sur devis, avec rapport ; pour un établissement scolaire, voir [nuisibles dans les écoles](/professionnels/ecoles). Les logements de la rive opposée ont leur page : [anthrènes à Maisons-Alfort](/anthrenes/maisons-alfort)." },
  ],
  faq: [
    { q: "J’ai acheté un tapis sur un vide-grenier et je vois des larves : que faire dans l’heure ?", a: "Roulez-le, emballez-le dans un film ou de grands sacs scotchés, et sortez-le des pièces de vie si vous le pouvez. Aspirez l’endroit où il était posé, plinthes comprises, puis jetez le sac dehors. Envoyez-nous une photo du tapis et des larves. Selon son état, nous vous dirons s’il vaut mieux le traiter ou s’en séparer. Lavez aussi les couvertures qui l’ont touché." },
    { q: "Je vis au quinzième étage : un anthrène peut-il voler jusque-là ?", a: "Les adultes volent, mais à cette hauteur l’hypothèse d’un objet rapporté reste plus plausible. Un rebord où se posent des oiseaux peut aussi jouer, tout comme un bouquet. Ne perdez pas de temps à chercher par où il est passé : cherchez ce qui le nourrit. Si vous découvrez un foyer dans un textile, son traitement règle la situation, quel que soit l’étage." },
    { q: "Mon local vélo contient de vieux tapis de la copropriété : est-ce un risque ?", a: "Oui, un tapis d’escalier roulé dans un local tranquille est une réserve de nourriture. Demandez au syndic s’il doit resservir. Si la réponse est non, faites-le évacuer emballé, sans le traîner dans les couloirs. S’il doit être reposé, il faut le contrôler des deux côtés et le nettoyer avant. Le traitement des parties communes se commande par le syndic, sur devis." },
    { q: "Peut-on traiter un canapé dont la garniture contient des plumes ou du crin ?", a: "C’est plus délicat, car les larves peuvent se trouver au cœur du rembourrage. La vapeur et le froid traitent bien la surface et les premiers centimètres, moins le centre d’une assise épaisse. Le technicien ouvre les housses, examine la garniture et vous donne un avis franc. Remplacer les coussins par des modèles synthétiques est quelquefois la solution la plus économique et la plus sûre." },
    { q: "Les anthrènes se plaisent-ils davantage dans un logement humide ?", a: "Beaucoup moins que d’autres nuisibles. Une étude résumée par Wikipédia montre que l’humidité influe peu sur le développement de l’anthrène bigarré, alors que la chaleur l’accélère. Un appartement sec et bien chauffé peut donc être touché. Contre l’humidité, il existe de bonnes raisons d’agir, à commencer par les moisissures et les acariens, mais cela ne fera pas partir ces larves." },
    { q: "Je tricote et je garde beaucoup de pelotes : comment les protéger ?", a: "Rangez-les dans des boîtes transparentes à couvercle qui ferme bien, par petites quantités, avec la date d’achat. Une pelote de laine brute ou récupérée doit passer par une phase de contrôle avant de rejoindre les autres. En cas de doute, le congélateur domestique, une à deux semaines dans un sac étanche, est une bonne précaution. Videz aussi le panier à ouvrage deux fois par an." },
    { q: "Mon bailleur doit-il intervenir pour des anthrènes ?", a: "Cela dépend de la cause. Un foyer dans votre tapis ou votre penderie relève de votre entretien. Si les larves viennent d’une moquette posée par le bailleur, d’une gaine ou d’un nid sous la toiture, signalez-le par courrier avec photos et demandez une réponse écrite. Nous pouvons décrire l’origine probable dans le rapport, sans nous substituer à un expert ou à une décision de justice." },
    { q: "Combien de passages faut-il prévoir ?", a: "Un passage bien préparé règle beaucoup de foyers limités à un placard ou à un tapis. Quand plusieurs pièces sont concernées ou qu’une moquette collée est atteinte, un contrôle ultérieur est utile, car des œufs peuvent éclore après coup. Le nombre de visites est écrit dans le devis avant de commencer. La garantie de 1 an couvre le traitement réalisé." },
    { q: "Un aspirateur robot aide-t-il à les éviter ?", a: "Il ralentit l’accumulation de poils et de fibres au milieu des pièces, ce qui est déjà bien. Mais les larves vivent sur les bords, sous les meubles bas et dans les placards, là où il ne passe pas ou mal. Gardez un aspirateur classique avec un suceur étroit pour les plinthes, une fois par mois, et videz le bac du robot à l’extérieur." },
    { q: "Je pars trois mois : que faire de mes lainages pendant l’absence ?", a: "Lavez ou faites nettoyer ce que vous laissez, puis enfermez-le dans des sacs ou des boîtes étanches, jamais en pile sur une étagère. Roulez les tapis de laine après les avoir aspirés des deux côtés. Un logement vide et immobile est exactement ce que recherchent ces larves. Au retour, ouvrez les boîtes une à une et examinez le dessus et le dessous." },
  ],
  sources: [
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Université de Californie (UC IPM), Carpet Beetles, Pest Notes 7436", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7436.html" },
    { label: "Wikipedia (en), Varied carpet beetle", url: "https://en.wikipedia.org/wiki/Varied_carpet_beetle" },
    { label: "Wikipédia, Alfortville (logement, zone inondable, histoire)", url: "https://fr.wikipedia.org/wiki/Alfortville" },
  ],
}

export default fiche
