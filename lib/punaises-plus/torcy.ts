import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77468',
  signes: {
    titre: 'Punaises de lit à Torcy : les six preuves à photographier avant de nous appeler',
    intro: 'Une bonne photo remplace un long discours. Posez le téléphone contre le tissu, reculez d’une main, allumez le flash : voici les six clichés utiles, et l’endroit où les prendre dans un logement torcéen.',
    items: [
      'Un ovale brun, plat comme une lentille sèche, long de 5 à 7 mm. Aux **Gradins** ou à Bel Air, éclairez d’abord l’angle du sommier tourné vers la gaine technique.',
      'Une tache rouge au milieu d’un corps pâle : la larve vient de manger. Dans un studio de la **ville nouvelle**, ouvrez le clic-clac à fond et visez les articulations.',
      'Des œufs d’un millimètre, serrés comme des grains de semoule. Cherchez-les sous l’agrafe du tissu qui ferme le dessous du sommier.',
      'Des pointillés sombres, incrustés dans la toile. Une tête de lit en aggloméré les cache sur sa tranche arrière, côté mur.',
      'Des boutons au réveil sur les épaules ou les chevilles. Ils ne désignent aucun coupable, mais ils disent dans quelle chambre commencer.',
      'Tout à la fois au même endroit : adultes, larves, mues, points noirs. Dans une maison du **Vieux Torcy**, ce rassemblement peut se tenir derrière une plinthe en bois décollée.',
    ],
  },
  chiffres: {
    titre: 'Le logement à Torcy vu par l’Insee, et ce que cela change face aux punaises de lit',
    intro: 'Une ville bâtie en grande partie en vingt ans, un parc de studios qui a plus que doublé, des hôtels à l’échelle d’une plus grande commune : Torcy a un profil bien à elle. Voici les données qui guident une recherche.',
    lignes: [
      { i: 'Résidences principales bâties de 1971 à 1990', v: '5 167, soit 57,5 %', x: 'La ville nouvelle a poussé d’un seul élan. Mêmes plans, mêmes gaines, mêmes plinthes : un technicien sait vite où poser sa lampe.' },
      { i: 'Logements d’une pièce', v: '1 070, soit 11,3 %', x: 'Il n’y en avait que 484 en 2012. Ici, dormir, travailler et ranger sa valise se font dans le même carré.' },
      { i: 'Appartements', v: '7 536, soit 75,0 %', x: 'Trois logements sur quatre ont un plafond qui est aussi le plancher de quelqu’un.' },
      { i: 'Maisons', v: '2 174, soit 21,6 %', x: 'Au Vieux Torcy et dans les secteurs pavillonnaires, l’enquête suit l’escalier plutôt que le palier.' },
      { i: 'Chambres d’hôtel au 1er janvier 2026', v: '543 chambres dans 5 hôtels', x: 'Un vrai carrefour de valises, qui impose aux exploitants un contrôle régulier des têtes de lit.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 202 places', x: 'On y reste parfois plusieurs semaines : assez pour qu’un œuf éclose avant le départ du client.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '920, soit 9,8 %', x: 'Un camion déchargé, un lit remonté : la meilleure heure pour inspecter se situe juste avant de visser.' },
      { i: 'Ancienneté moyenne en logement HLM', v: '15,1 ans', x: 'Un voisin installé de longue date connaît tout le palier. C’est lui qu’il faut prévenir en premier.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 556, soit 11,2 %', x: 'Ils étaient 1 319 en 2012. La génération arrivée avec la ville nouvelle y vieillit, avec ses meubles et ses souvenirs.' },
    ],
    note: 'Origine des données : Insee, recensement de 2023, et capacité d’hébergement touristique au 1er janvier 2026. Elles parlent de murs et d’habitants, jamais d’insectes. Pour la part des foyers français touchés, consultez le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Torcy : quelle méthode pour quel logement ?',
    intro: 'Un même insecte ne se cherche pas de la même façon dans vingt mètres carrés et sur trois niveaux. Trouvez le cas le plus proche du vôtre, puis suivez la dernière colonne ce soir.',
    lignes: [
      { l: 'Studio à quelques minutes du RER A', risque: 'Convertible, étagère au-dessus de l’oreiller, valise de voyage', methode: '**Cryogénie** du couchage, vapeur au pied des murs', preparer: 'Ranger le linge propre en sacs, garder le lit déplié' },
      { l: 'Quatre-pièces à l’Arche-Guédon', risque: 'Deux chambres dos à dos, placards intégrés', methode: 'Froid et vapeur, **insecticide** dans les fentes si la colonie est vieille', preparer: 'Signaler au bailleur les logements voisins' },
      { l: 'Appartement du Belvédère', risque: 'Cadre du lit, prises, bas de cloison', methode: 'Contrôle du palier, puis traitement de chaque pièce atteinte', preparer: 'Laisser les meubles dans leur chambre' },
      { l: 'Maison ancienne du Mail', risque: 'Plancher, marches creuses, sommier hérité', methode: '**Vapeur sèche** dans le bois, froid sur la literie', preparer: 'Rouler les descentes de lit, vider le bas du placard' },
      { l: 'Pavillon avec chambres à l’étage', risque: 'Lits d’enfants, canapé d’appoint du rez-de-chaussée', methode: 'Une pièce après l’autre, du haut vers le bas', preparer: 'Faire la liste des couchages, matelas gonflable compris' },
      { l: 'Chambre d’hôtel ou de résidence', risque: 'Panneau mural, banc à bagages, rideau occultant', methode: 'Neige carbonique, sans résidu sur les tissus', preparer: 'Retirer la chambre de la vente, prévenir les étages' },
    ],
    fin: 'Vous partagez un appartement à plusieurs, ou votre bureau sert de chambre deux nuits par semaine ? Dites-le : l’usage réel d’une pièce compte plus que son nom sur le plan. Pour comprendre un devis, ouvrez la page [prix d’un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Torcy : sept situations du quotidien, sept réflexes à prendre',
    intro: 'Entre le vieux bourg, les étangs et la gare, on ne vit pas la même ville. Ce guide suit les Torcéens là où l’insecte peut réellement les accompagner.',
    blocs: [
      {
        t: 'Un studio, une seule pièce, aucune frontière',
        paras: [
          'Le nombre de logements d’une pièce est passé à Torcy de 484 à 1 070 entre 2012 et 2023. Dans ces petites surfaces, la notion de chambre n’existe pas : le bureau touche l’oreiller, le manteau pend au-dessus de la couette, le sac de cours dort sous le lit. L’insecte n’a que quelques pas à faire pour changer de cachette.',
          'La bonne stratégie consiste à créer un **vide autour du couchage**. Pas de boîtes glissées dessous, pas de guirlande agrafée à la tête de lit, un drap qui ne traîne pas. Avec quinze centimètres de sol dégagé sur chaque côté, une trace nouvelle saute aux yeux et le passage de l’aspirateur devient un vrai contrôle.',
          'Si vous découvrez un indice, ne cherchez pas à isoler une moitié de la pièce avec un drap tendu. Traitez l’ensemble comme un seul lieu. C’est aussi notre façon de travailler : un traitement des punaises de lit en studio couvre le lit, les assises, les rangements et les plinthes, pour **290 € TTC**, deux passages compris. Les livres et les vêtements propres restent sur place, à l’abri dans des sacs fermés. Une fois le problème réglé, gardez l’habitude du vide : elle ne coûte rien et fait gagner de la place.',
          'Un mot enfin sur l’arrivée et le départ. En entrant dans un studio meublé, photographiez le dessous du matelas pendant l’état des lieux ; en le quittant, refaites la même image. Ces deux clichés, pris à un an d’écart, évitent des discussions sans fin sur l’origine du problème.',
        ],
      },
      {
        t: 'Immeubles de la ville nouvelle : comprendre par où l’insecte voyage',
        paras: [
          'Plus de la moitié des résidences principales torcéennes ont été achevées entre 1971 et 1990. Dans ces bâtiments, cuisines et salles d’eau se superposent, et les canalisations percent chaque dalle. Une punaise n’a pas besoin d’une porte ouverte : le jour laissé autour d’un tuyau lui convient.',
          'Prenez cinq minutes pour dessiner votre logement et ceux qui le touchent. Six voisins possibles : dessus, dessous, à gauche, à droite, en face sur le palier, derrière la chambre. Cochez ceux avec qui vous partagez un mur de chambre. Ce sont les **premiers à prévenir**, avant même le hall ou le gardien.',
          'Vient ensuite le courrier au bailleur ou au syndic, avec ce dessin et vos photos. Demandez une chose précise : que les appartements cochés soient ouverts lors de la même visite. Un logement traité au milieu de voisins jamais contrôlés reste exposé, et l’on finit par croire que la méthode a échoué. Notre dossier sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) reprend les étapes, de la première lettre au contrôle final.',
          'Reste la vie commune : aucun meuble abandonné sur le palier, aucun sac de linge oublié dans l’ascenseur, aucune étiquette avec un nom dans le hall. Et de la patience envers l’occupant du logement touché : il dort mal, il lave tout, il se croit jugé. Lui proposer un coup de main pour descendre ses sacs jusqu’à la laverie fait avancer le dossier plus vite qu’une remarque.',
        ],
      },
      {
        t: 'Hôtels et résidence de tourisme : cinq cent quarante-trois chambres à surveiller',
        paras: [
          'Torcy se trouve à une dizaine de kilomètres du grand parc d’attractions de Seine-et-Marne, d’après Wikipédia, et compte 5 hôtels. Les familles arrivent tard, posent les valises sur le lit, repartent tôt. En une semaine, une même chambre peut accueillir des voyageurs venus de trois pays, sans que personne ne se soit croisé.',
          'Si vous dirigez un établissement, choisissez un **détail à contrôler par jour** plutôt qu’une grande inspection annuelle. Lundi les coutures du matelas, mardi l’arrière du panneau mural, mercredi les rideaux, et ainsi de suite. Le relevé tient sur une feuille affichée à la lingerie. En cas de trouvaille, la chambre et ses deux voisines sortent du planning, puis nous venons. L’équipe d’étage a ici le premier rôle : elle voit le lit nu tous les matins. Montrez-lui de vraies photos d’œufs et de mues, et remerciez celle ou celui qui donne l’alerte, même pour rien.',
          'Si vous êtes client, inversez le programme de l’arrivée. Avant de sauter sur le matelas, les enfants gardent leur sac sur le carrelage de la salle d’eau. Un adulte soulève le coin du drap, côté tête. Rien à signaler ? Les vacances commencent pour de bon. Une tache suspecte ? Photographiez et demandez une autre chambre, si possible à un autre étage. Que faire ensuite, chez soi, avec les bagages : c’est le sujet de notre page [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
      {
        t: 'Le trajet du matin, la chaise du bureau et le canapé du soir',
        paras: [
          'Le RER A emmène chaque jour des Torcéens vers Paris, d’autres rejoignent la zone industrielle ou les bureaux autour de la gare. Faut-il se méfier de son siège ? Raisonnez en **temps de contact**. L’insecte cherche un corps immobile, la nuit, plusieurs heures de suite. Un strapontin entre deux stations n’offre rien de tel.',
          'Le poste de travail pose une autre question, celle des objets qui font l’aller-retour. Un collègue touché chez lui peut transporter une punaise dans la doublure de son sac. Accrochez le vôtre, évitez de le poser sur un fauteuil en tissu, et ne laissez pas traîner un pull au bureau pendant des semaines. Si une punaise est trouvée dans un service, on inspecte les assises rembourrées et la salle de repos, sans désigner quelqu’un. Notre article [punaises de lit au travail](/blog/punaises-de-lit-au-travail) s’adresse aux employeurs comme aux salariés.',
          'De retour à la maison, un seul geste mérite de devenir un automatisme : le sac reste dans l’entrée. Pas sur le lit pendant que l’on se change, pas au creux du canapé pendant que l’on dîne. Une patère à deux mètres de la chambre fait plus pour vous qu’un répulsif acheté en ligne.',
          'Et pour ceux qui travaillent la nuit ? Le raisonnement s’inverse sans changer de fond. Vous dormez de jour, volets clos, et l’insecte s’adapte au repas disponible. Des piqûres découvertes à dix-sept heures ont la même valeur que celles du petit matin. Dites-nous simplement vos horaires de sommeil : nous fixerons la visite à un moment où la chambre est libre.',
        ],
      },
      {
        t: 'Maisons du vieux bourg : le bois, les marches et le sommier de la grand-mère',
        paras: [
          'Peu de logements torcéens datent d’avant 1919 : 157 résidences principales, soit 1,7 %. Quand on pense à eux, on pense au **Vieux Torcy**, à son église et à sa Grande-Rue. Dans ces maisons, la literie s’achète rarement ; elle se transmet. Un sommier à ressorts venu d’une tante a peut-être déjà dormi dans quatre maisons.',
          'Avant d’installer un lit de famille, couchez-le sur le flanc près d’une fenêtre. Regardez la toile de fond : si elle est percée, si elle porte des points sombres le long du cadre, il ne monte pas à l’étage. Un cadre en bois plein, lui, se brosse et s’éclaire facilement, assemblage après assemblage.',
          'L’escalier mérite la même curiosité. Sous le nez des marches, entre la contremarche et le mur, un interstice sombre court de la chambre au salon. Quand un dormeur change de pièce pour fuir les piqûres, l’insecte peut le suivre par ce chemin. Restez donc où vous êtes, et racontez-nous qui a dormi où depuis un mois. La vapeur entre dans ces jours sans détremper le bois, comme l’explique notre page sur la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit).',
        ],
      },
      {
        t: 'Familles sportives : aviron, stage, sac de couchage',
        paras: [
          'La ville compte 2 673 couples avec enfants et 1 570 familles monoparentales. Entre l’île de loisirs, le club d’aviron et les séjours de vacances, les sacs partent et reviennent toute l’année. Un tapis de sol étalé dans un dortoir, un duvet prêté, une taie d’oreiller oubliée puis rapportée : voilà les vrais voyageurs clandestins.',
          'Décidez d’un **point de retour** fixe. Chez certains, ce sera la baignoire ; chez d’autres, un bac en plastique dans l’entrée. Le sac y est vidé avant le goûter. Les vêtements partent à 60 °C. Ce qui craint la chaleur passe au congélateur, à −20 °C, pendant 72 heures au moins. Le duvet est secoué au-dessus d’un drap clair, et non par la fenêtre du voisin du dessous.',
          'Expliquez la règle aux enfants sans leur faire peur. On peut leur confier la lampe de poche : ils trouvent en deux minutes des recoins que les adultes ignorent. Si l’un d’eux se gratte au réveil, regardez aussi le lit du frère ou de la sœur, car une chambre partagée se juge en entier. Pensez aussi à la semaine passée chez l’autre parent : une phrase au téléphone suffit pour que les deux logements soient regardés le même week-end. L’insecte ne transmet pas de maladie connue, selon l’Anses ; dites-le, cela calme tout le monde.',
        ],
      },
      {
        t: 'Après soixante-cinq ans : veiller sans envahir',
        paras: [
          'Les habitants de 65 à 79 ans sont passés de 1 319 à 2 556 en onze ans. Ils ont vu sortir de terre la gare et les premiers immeubles, et leur appartement s’est rempli au même rythme. Quand une punaise s’y installe, elle trouve des doubles rideaux, une couverture en laine, une pile de cartons sous le lit.',
          'Pour un proche, proposez un **coup de main ordinaire** plutôt qu’une inspection. Changer les draps ensemble, retourner le matelas, passer un chiffon sur les lattes : trois occasions de regarder sans accuser. Notez si la taie porte de petites marques brunes. Demandez depuis quand les nuits sont mauvaises, sans parler tout de suite d’insecte.',
          'Si le doute se confirme, appelez-nous avec la personne à côté de vous, en haut-parleur. Elle comprend ce qui va se passer, choisit l’heure, garde la main sur sa maison. Nous adaptons la préparation à ce qu’elle peut porter. L’important est de ne rien jeter dans la panique : un fauteuil auquel elle tient se traite, et la literie aussi. Un cas de ce genre est raconté dans notre article sur une [personne âgée confrontée aux punaises](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Torcy : un traitement type, semaine après semaine',
    intro: 'Situation type : un quatre-pièces des Gradins, une famille de cinq, une chambre d’enfants touchée et un voisin de palier qui se gratte aussi.',
    etapes: [
      { t: 'La découverte', x: 'Une mue trouvée en changeant une taie. Trois photos partent par WhatsApp : l’indice, le lit entier, la pièce. Nous répondons par une identification et quelques questions.' },
      { t: 'L’accord', x: 'Le devis arrive, gratuit, avec le détail des pièces. Le bailleur est prévenu par écrit, le voisin de vive voix. Chacun sait qui ouvre sa porte, et quand.' },
      { t: 'La préparation', x: 'Cinq machines, dix sacs, un dessin des lits. Les peluches passent au congélateur, la caisse de jouets se vide sur un drap blanc, et les lits s’écartent du mur.' },
      { t: 'La visite', x: 'Le technicien commence par éclairer, sans rien pulvériser. Il traite ensuite la chambre des enfants, puis les fentes voisines, et contrôle le salon et l’autre appartement.' },
      { t: 'Le retour', x: 'Entre dix et quinze jours plus tard, il refait le tour des mêmes points. Les larves écloses entre-temps n’ont pas pondu : c’est tout l’intérêt de cette date.' },
      { t: 'L’année qui suit', x: 'La garantie court pendant douze mois dans les pièces traitées. L’attestation va au bailleur, une copie reste dans le tiroir, et la lampe de poche revient aux enfants.' },
    ],
  },
  choisir: {
    titre: 'Quelle société contre les punaises de lit à Torcy ? Les six points de votre liste',
    intro: 'Un devis se lit comme une recette : si un ingrédient manque, on ne sait pas ce que l’on va obtenir. Vérifiez ces six-là.',
    criteres: [
      { t: 'Un diagnostic avant un produit', x: 'Une société de désinsectisation commence par confirmer l’insecte, sur photo ou sur place. Personne ne devrait traiter une chambre pour des moustiques.' },
      { t: 'Une somme connue d’avance', x: 'Studio ou T1 à partir de **290 € TTC**, logement plus grand sur devis : le montant vous parvient avant le technicien, soirs et week-ends compris, sans majoration.' },
      { t: 'Une seconde date inscrite', x: 'Les œufs éclosent en 7 à 15 jours. Un exterminateur qui n’en parle pas oublie la moitié du sujet. Chez nous, les deux passages font partie du même prix.' },
      { t: 'Un technicien identifiable', x: 'Son **Certibiocide** se montre comme une carte professionnelle. Demandez-le sans gêne au moment où il pose sa mallette.' },
      { t: 'Une réponse pour les voisins', x: 'En immeuble, exigez de savoir comment les logements contigus seront contrôlés. Le silence sur ce point est un mauvais signe.' },
      { t: 'Une trace écrite', x: 'Attestation datée et garantie d’un an. Ces deux feuilles valent mieux qu’une promesse orale le jour où vous rendez les clés.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit au centre commercial de Torcy ?', a: 'C’est peu probable. L’insecte s’installe là où l’on dort, pas dans une allée où l’on marche. Un vêtement essayé ou un fauteuil de démonstration ne présentent qu’un contact bref. Si vous achetez un canapé ou un matelas d’exposition, regardez tout de même les coutures avant la livraison. Et gardez votre attention pour les valises et les meubles d’occasion.' },
    { q: 'Les punaises de lit passent-elles par la gaine technique d’un immeuble ?', a: 'Oui, elles peuvent emprunter le vide autour des tuyaux, les fissures et le dessous des portes. C’est pourquoi un appartement touché se contrôle avec ceux qui l’entourent, au-dessus et au-dessous compris. Signalez au bailleur les trous visibles sous l’évier ou derrière les toilettes. Lors de la visite, montrez-les aussi au technicien, qui les examine à la lampe.' },
    { q: 'Je dors dans un clic-clac : faut-il le remplacer ?', a: 'Non, pas avant un avis. Un convertible cache une foule de recoins métalliques, mais le froid et la vapeur y accèdent une fois le mécanisme ouvert. Laissez-le déplié la nuit précédant la visite et videz le coffre. S’il est déchiré ou très infesté, nous vous le disons franchement, et il quitte alors le logement emballé.' },
    { q: 'Comment savoir si un hôtel de Torcy a eu des punaises ?', a: 'Aucune donnée publique citée ici ne permet de le savoir. Contrôlez donc vous-même la chambre en arrivant : coin du matelas, arrière de la tête de lit, table de chevet. Cela prend trois minutes. En cas de trace, photographiez-la, refusez la chambre et gardez vos bagages fermés jusqu’à la suivante.' },
    { q: 'Peut-on utiliser le sèche-linge commun d’une résidence ?', a: 'Oui, à condition de transporter le linge dans un sac fermé, à l’aller comme au retour. Glissez les draps directement du lit au sac, puis du sac au tambour, sans les poser sur une table. Lavez à 60 °C et reprenez un sac propre pour remonter. Le premier sac ne sert plus : fermez-le et jetez-le.' },
    { q: 'Que faire si les piqûres commencent juste après un emménagement ?', a: 'Prévenez le propriétaire dès le premier indice, avec des photos datées. Gardez les cartons fermés dans une seule pièce et ne montez pas de nouveau meuble. Nous pouvons confirmer l’insecte à distance. Le bailleur doit fournir un logement exempt de nuisibles ; pour vos droits, le 0806 706 806 vous renseigne.' },
  ],
}
export default plus
