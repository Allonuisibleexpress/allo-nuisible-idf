// Mites à Pontoise (25/12/2026). Angle : le procès. La ville abrite une grande cité judiciaire : on instruit l’affaire (plainte, pièces, suspects, débats, jugement, exécution, appel) avant de condamner le bon insecte.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/pontoise.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95500', 'Pontoise')
const INSEE = { label: 'Insee, comparateur de territoires, Pontoise (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95500' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Des trous dans un gilet, une aile grise sur la farine : l’affaire est ouverte. À Pontoise, ville de tribunaux, nous traitons les mites comme un dossier bien tenu. On rassemble les pièces, on entend les suspects, on écarte les innocents, et la sentence ne tombe que sur le vrai coupable, larves comprises.',
  societe: {
    titre: 'Société de désinsectisation à Pontoise (95000) : instruire avant de condamner les mites',
    paras: [
      'Pontoise abrite l’une des plus importantes **cités judiciaires** du pays, d’après Wikipédia. Empruntons-lui sa méthode : personne n’est condamné sur une impression. Or c’est ainsi que l’on juge les **mites** à la maison. Un papillon passe, on l’écrase, on vide un placard au hasard, et le vrai responsable continue de manger. Notre **société de désinsectisation** commence par l’instruction : quel insecte, dans quelle pièce, nourri par quoi. Le **traitement** vient ensuite, et il vise juste.',
      'Deux prévenus portent le même nom. L’un opère en cuisine et s’en prend à la farine, aux noix, au chocolat. L’autre se cache dans la penderie et ronge la laine, la soie ou les plumes. Dans une ville de **31 970 habitants** sur **7,16 km²** (Insee), qui superpose des caves médiévales, des maisons bourgeoises et de grands ensembles, les lieux où ils se dissimulent changent du tout au tout d’une rue à la suivante.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et rejoignent Pontoise par l’A86 et l’A15, dimanche compris, au tarif de la semaine. Si votre plainte concerne plutôt des piqûres nocturnes, elle relève d’une autre chambre : [punaises de lit à Pontoise](/punaises-de-lit/pontoise). Des sacs percés et des crottes noires dans la cave ? Voyez la [dératisation à Pontoise](/deratisation/pontoise).',
    ],
  },
  chiffres: [
    { valeur: '75 %', texte: 'des logements pontoisiens étaient des appartements en 2023 : l’enquête commence chez vous, elle se poursuit parfois sur le palier.', source: INSEE },
    { valeur: '31 970', texte: 'habitants à Pontoise sur 7,16 km², soit 4 463 par km², entre un éperon rocheux, deux vallées et un plateau.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la taille de la larve de mite alimentaire en fin de croissance. Elle a l’air d’un ver de farine, c’est pourtant une chenille.', source: WIKI_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'pour une femelle de mite des vêtements. Une seule pondeuse oubliée peut donc relancer toute l’affaire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Pontoise : la reconstitution des faits, lieu par lieu',
    intro: 'Un bon enquêteur se rend sur place. Voici ce que nous examinons en premier selon l’adresse, du rocher de la cathédrale au plateau Saint-Martin.',
    zones: [
      {
        nom: 'Le centre ancien, et ce qui se passe dessous',
        texte: 'Certains immeubles du quartier de la cathédrale remontent au **XVe siècle**, et les sous-sols y rejoignent d’anciennes carrières. Une cave de ce genre est fraîche, sombre, rarement visitée. Un **tapis** ou une malle de lainages que l’on y descend échappe à tout contrôle, et l’université du Kentucky range justement le vieux tapis de cave parmi les foyers de la mite des vêtements. Là-haut, dans l’appartement, on accuse l’armoire. Nous demandons d’abord la clé d’en bas.',
        photo: photoVille('pontoise', 'rue-coutellerie.jpg', 'Immeuble blanc à oriel et persiennes bleues de la rue de la Coutellerie à Pontoise, contre un pan de rempart en moellons', 'Un **immeuble contre le rempart**, rue de la Coutellerie : au cœur du centre ancien, l’inspection contre les mites inclut la cave et ce qu’elle garde.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Pontoise_(95),_rue_de_la_Coutellerie.jpg'),
      },
      {
        nom: 'Saint-Jean et la Justice, l’affaire des maisons bourgeoises',
        texte: 'Le nom du quartier de **la Justice** tombe à pic. Entre 1850 et 1920, on y a bâti de hautes maisons, entre cour et jardin. Un grand volume offre plusieurs scènes possibles : lingerie, chambre d’ami, combles. Quand un manteau est troué, nous reconstituons son emploi du temps : où a-t-il passé l’été, contre quel autre vêtement, a-t-il été rangé propre ? La **transpiration** attire les larves, un col porté puis oublié a donc de fortes chances de figurer au dossier.',
        photo: photoVille('pontoise', 'maisons-rouges.jpg', 'Le lotissement des Maisons-Rouges à Pontoise, maisons de meulière à pignons de bois découpé, alignées derrière leurs grilles', 'Les **Maisons-Rouges**, en meulière : dans une grande maison, on retrace le parcours d’un lainage avant de désigner le foyer de mites.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Pontoise_(95),_lotissement_Les_Maisons-Rouges,_avenue_d%27%C3%89pineuil.jpg'),
      },
      {
        nom: 'L’Hermitage et le Chou, les suspects du jardin',
        texte: 'Vastes jardins, maisons de maître, rives de l’**Oise** jusqu’à Auvers : ces secteurs gardent un air de campagne. Si vous y nourrissez les oiseaux, le sac de **graines** est un suspect sérieux dans une affaire de cuisine. Si un **nid** a été abandonné sous la toiture, il devient suspect dans une affaire de lainages, car les larves de la mite des vêtements consomment les plumes. Dans les deux cas, la pièce où l’on voit les papillons n’est pas le lieu des faits.',
        photo: photoVille('pontoise', 'moulin-patis.jpg', 'L’ancien moulin des Pâtis à Pontoise, maison blanche aux toits de tuiles parmi les arbres, une passerelle de fer au premier plan', 'L’ancien **moulin des Pâtis** parmi les arbres : près des jardins, graines pour oiseaux et nids vides comptent parmi les pistes à suivre contre les mites.', 'P.poschadel', 'CC BY-SA 2.0 FR', 'https://commons.wikimedia.org/wiki/File:Pontoise_(95),_ancien_moulin_des_P%C3%A2tis_ou_de_la_Couleuvre,_2_rue_des_Deux-Ponts.jpg'),
      },
      {
        nom: 'Les Louvrais, les Cordeliers et Marcouville, la voix des témoins',
        texte: 'Dans les grands ensembles de l’ouest et du nord, un logement a des voisins sur toutes ses faces. Tous sont des **témoins** possibles. Un papillon vu dans l’escalier, une voisine qui vient de jeter sa farine : ces récits orientent l’enquête mieux qu’une supposition. La mite alimentaire vole et profite d’une porte ouverte. Avant de mettre en cause l’étage, nous vérifions quand même vos propres réserves, car l’hypothèse la plus proche est la première à écarter.',
        photo: photoVille('pontoise', 'aerienne.jpg', 'Vue aérienne de Pontoise et de l’Oise, quartiers sur le coteau et zones d’activités au sud', 'Pontoise vue du ciel : dans les immeubles, le récit d’un voisin peut aider à situer le foyer des mites alimentaires.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pontoise_-_vue_a%C3%A9rienne_20190824.jpg'),
      },
      {
        nom: 'Le plateau Saint-Martin, les Larris et les Maradas',
        texte: 'Au sud, le résidentiel de **Saint-Martin** côtoie de grands ensembles et des zones d’activité proches de l’A15. On y passe d’une maison avec garage à une cuisine d’appartement en quelques rues. Pour la première, nous ouvrons la réserve du sous-sol, l’étagère du garage et le bac des **croquettes**. Pour la seconde, le placard au-dessus du four, où la chaleur aide la mite alimentaire. Le code postal est identique, l’instruction ne l’est pas.',
        photo: photoVille('pontoise', 'larris.jpg', 'Un chemin du parc des Larris à Pontoise, bordé de grands arbres sans feuilles, un pont routier en arrière-plan', 'Le **parc des Larris** : au sud de la ville, maisons et appartements demandent deux inspections différentes contre les mites.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_dans_le_parc_des_Larris_en_aval_du_pont_du_boulevard_de_l%27Oise.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Pontoise : fiches d’identité des deux prévenues',
    intro: 'Avant d’accuser, on identifie. La photo prise avec votre téléphone vaut mieux que le souvenir d’une « petite bête beige ».',
    items: [
      {
        nom: 'Première prévenue : la mite des provisions',
        texte: 'Signalement : ailes **gris clair** près de la tête, **cuivrées** vers l’extrémité. Domicile : les denrées sèches. Mode opératoire : la femelle dépose de **100 à 300 œufs**, qui donnent des larves en deux semaines au plus. Le papillon ne grignote rien chez vous, il a seulement choisi l’adresse où sa descendance passera à table.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : ses ailes en deux teintes sont son signe particulier.' },
      },
      {
        nom: 'Pièce à conviction : le papillon du fond de tiroir',
        texte: 'Un insecte mort reste une excellente pièce, à condition de ne pas l’aplatir. Glissez-le dans un sachet fermé, ou photographiez-le sur une feuille blanche. La démarcation entre les deux couleurs se lit encore après sa mort. Autour, relevez ce qui l’accompagne : **toiles de soie**, farine en paquets collés, larve claire partie vers le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : à conserver, car elle suffit à orienter la recherche vers la cuisine.' },
      },
      {
        nom: 'Seconde prévenue : la mite de l’armoire',
        texte: 'Signalement : **dorée**, unie, un centimètre au plus. Comportement : elle déguerpit dès que la porte s’ouvre et disparaît dans un pli. L’adulte a un alibi en or, puisqu’il ne mange pas. La responsabilité revient aux **larves**, d’un blanc crème, qui rongent laine, soie, fourrure, feutre et cuir pendant un mois ou, parfois, jusqu’à deux ans.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : l’adulte ne mange pas, ce sont ses larves qu’il faut chercher.' },
      },
      {
        nom: 'Le constat des dégâts',
        texte: 'Le procès-verbal tient en peu de mots : trous aux bords irréguliers, surface comme tondue, **fourreaux de soie**, grains de la teinte de l’étoffe. Les coutures, les revers et l’arrière du col sont les endroits les plus parlants. Si le lainage est percé sans la moindre soie, et que vous trouvez de petites peaux velues, l’erreur judiciaire guette : l’**anthrène** est en cause.',
        photo: { ...PH_DEGATS, legende: '**Dégâts de mites** sur un lainage : trous, fibres rasées et petits grains sombres forment un faisceau d’indices.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une affaire de mites est classée trop vite à Pontoise',
    paras: [
      'La première erreur consiste à **condamner sans preuve**. On voit un papillon près de la fenêtre, on jette le paquet de riz entamé, on considère l’affaire comme réglée. Le riz était peut-être hors de cause. Tant que l’on n’a pas vu une larve, une toile ou des grumeaux, on n’a rien établi. Ouvrez chaque emballage au-dessus d’une assiette claire et regardez les coins, les plis, le dessous du rabat.',
      'La deuxième tient à la **géographie de la maison**. Le centre ancien est construit sur des sous-sols imbriqués, les maisons de faubourg ont des combles, les grands ensembles des caves en rang. Un logement pontoisien peut ainsi avoir une annexe que l’on oublie de déclarer. Demandez-vous ce qui contient de la laine, des plumes ou des graines ailleurs que dans la pièce où vous avez vu les mites.',
      'La troisième est une question de **délai**. Le cycle de la mite alimentaire dure en général une cinquantaine de jours, mais il peut s’étirer jusqu’à 300. Trois semaines calmes après un traitement ne prouvent donc pas l’innocence du placard. Côté penderie, c’est plus long encore. Voilà pourquoi des pièges restent en place après notre passage : ils veillent quand plus personne ne regarde.',
      'La dernière, enfin, est l’**oubli du complice**. Une couronne d’épis séchés, un sachet de lentilles glissé derrière le tiroir, le fond de gamelle d’un chat, un chapeau de feutre au-dessus de la penderie. Aucun ne ressemble à un foyer. Chacun peut pourtant en abriter un, et relancer l’infestation après un nettoyage exemplaire. Notre inspection sert d’abord à dresser la liste de ces objets-là, et le traitement s’organise autour d’elle.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Pontoise (95000) : de la plainte à l’exécution',
    etapes: [
      { t: 'Le dépôt de plainte', x: 'Un message WhatsApp avec vos clichés, ou un appel. Nous désignons l’insecte, posons quelques questions sur le logement et chiffrons : **120 € TTC** pour une cuisine ou une penderie au départ, devis au-delà ([le détail des prix contre les mites](/tarifs/mites)).' },
      { t: 'La perquisition', x: 'Avec votre accord et en votre présence. Paquets, charnières, trous d’étagère, dessus de meubles, jonction du mur et du plafond. Pour les textiles : fond d’armoire, envers des tapis, fauteuils, cartons de cave. La source identifiée, on sait enfin quoi traiter.' },
      { t: 'La sentence', x: 'Elle est proportionnée. Aspiration minutieuse, **vapeur sèche** sur les surfaces qui l’acceptent, **froid** pour l’étoffe précieuse, et insecticide dans les fissures seulement si les larves sont dispersées. Aliments, linge et literie en sont exclus dans tous les cas.' },
      { t: 'Le suivi de la peine', x: 'Des pièges à phéromones notent les mâles encore présents. Vous gardez un écrit : espèce, pièces concernées, travail effectué. L’intervention est **garantie un an**, et nous repassons si besoin pendant cette période.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Pontoise (95000) : cinq affaires imaginées pour l’exemple',
    cas: [
      { t: 'L’affaire du paquet innocent', x: 'Imaginons une cuisine des Louvrais où l’on a jeté farine, pâtes et sucre. Les papillons persistent. Le vrai foyer, dans ce scénario type, est une boîte de chocolats de Noël rangée sur le buffet du salon. Moralité : la mite alimentaire ne lit pas le nom des pièces, et l’on ouvre tout ce qui se mange.' },
      { t: 'L’affaire de la malle descendue à la cave', x: 'Situation type du centre ancien : des couvertures de laine attendent au sous-sol pendant que l’on traite la chambre. Nous remontons la piste, emballons la malle sur place, puis traitons les deux lieux. Le contenu est lavé, passé au froid ou écarté selon son état.' },
      { t: 'L’affaire du costume d’audience', x: 'Supposons une robe ou un costume de laine, porté pour le travail puis suspendu sans nettoyage pendant les congés. Au retour, le col est attaqué. On fait nettoyer la pièce à sec, on inspecte ses voisins de cintre et l’on traite le fond du placard, où les larves se sont mises à l’abri.' },
      { t: 'L’affaire des deux coupables', x: 'Dans une maison à jardin, on peut découvrir le même mois des papillons au-dessus de l’évier et des trous dans un plaid. Ce ne sont pas des complices : deux espèces, deux nourritures, deux foyers. Nous menons deux recherches et deux traitements pendant la même visite, avec un devis unique.' },
      { t: 'L’affaire de la réserve du restaurant', x: 'Prenons une petite cuisine professionnelle de la vieille ville : une étagère d’épices, un sac de semoule, des larves. On met les lots suspects de côté, on inspecte la réserve entière et l’on traite les fentes loin des denrées. L’attestation rejoint le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Pontoise : qui est tenu de payer, et sur quelle preuve ?',
    paras: [
      'Tout dépend de l’**origine**, et c’est à celui qui réclame de l’établir. Un sac de céréales contaminé ou un pull rangé sale relèvent de l’usage quotidien : l’occupant prend alors le traitement à sa charge, qu’il soit locataire ou propriétaire.',
      'Si les mites vous ont précédé, la règle s’inverse. L’article 6 de la **loi du 6 juillet 1989** impose de louer un logement sans infestation d’espèces nuisibles, et service-public.fr rappelle qu’un logement décent est exempt d’animaux nuisibles. Encore faut-il le montrer : photos prises le jour de l’entrée, cocons sous une étagère, courrier envoyé vite. Une découverte signalée six mois après se plaide moins bien.',
      'Pour la cage d’escalier, un local commun ou la toiture d’une copropriété, on s’adresse au **syndic**. Un traitement de désinsectisation dans ces parties communes peut figurer parmi les charges récupérables. Notre attestation ne juge personne, elle décrit ce que nous avons constaté. Pour aller plus loin : [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Pontoise ?', a: 'Comptez **120 € TTC au départ** pour une seule pièce, cuisine ou penderie. Une maison de l’Hermitage à traiter en entier ou la réserve d’un commerce passent par un devis, gratuit lui aussi ([tarifs mites](/tarifs/mites)).' },
    { q: 'Ma cave du centre de Pontoise est fraîche : les mites des vêtements peuvent-elles y vivre ?', a: 'Oui. La fraîcheur les ralentit, elle ne les arrête pas forcément, et l’obscurité leur convient. Un cycle peut durer jusqu’à deux ans : un tapis oublié en bas a le temps de se dégrader. Rangez-y du bois ou du verre, pas de la laine.' },
    { q: 'Quelles preuves réunir avant de vous appeler ?', a: 'Une photo nette de l’insecte, une autre du dégât ou des fils, et le lieu exact de chaque observation. Gardez un papillon mort dans un sachet si vous en avez un. Ne lavez pas tout avant : une étagère astiquée ne raconte plus rien.' },
    { q: 'J’habite les Louvrais et mon voisin a des mites alimentaires : suis-je concerné ?', a: 'Peut-être, sans que ce soit une fatalité. Mettez farine, riz et fruits secs en bocaux dès maintenant et surveillez le haut des murs. Si rien n’apparaît, inutile de traiter. Si un papillon se montre, envoyez-nous sa photo.' },
    { q: 'Je travaille en robe ou en costume de laine : comment le protéger ?', a: 'Un vêtement porté régulièrement est rarement atteint. Le danger commence aux congés : faites-le nettoyer avant de le suspendre longtemps, puis glissez-le dans une housse bien close. Un coup d’œil au col et sous les revers suffit ensuite pour surveiller.' },
    { q: 'Une maison ancienne de l’Hermitage est-elle plus exposée aux mites ?', a: 'L’âge ne fait pas le foyer. Ce qui compte, ce sont les recoins disponibles : combles avec un nid vide, vieille armoire, tapis jamais retourné. Une maison ancienne en offre davantage, il y a donc plus d’endroits à contrôler.' },
    { q: 'Pouvez-vous accéder au centre historique, où l’on se gare mal ?', a: 'Oui, dites-nous simplement où nous arrêter. L’aspirateur, l’appareil à vapeur et le reste du matériel se portent à la main. Nous pouvons aussi venir avec un véhicule banalisé si vous le demandez.' },
    { q: 'Je quitte mon logement de Marcouville : dois-je signaler les mites ?', a: 'Mieux vaut le faire et traiter avant l’état des lieux. Vos cartons emporteraient sinon le problème avec vous. Triez denrées et lainages avant de les emballer, et conservez l’attestation : elle montre que la question a été réglée.' },
    { q: 'Mite alimentaire et mite des vêtements peuvent-elles échanger leurs rôles ?', a: 'Jamais. La première est incapable de se nourrir d’un pull, la seconde ne touche pas à la semoule. Un papillon égaré dans la mauvaise pièce reste fidèle à son régime. Notre article sur [ce qui sépare les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les compare point par point.' },
    { q: 'Comment savoir quel paquet est coupable ?', a: 'Cherchez trois éléments : des fils fins entre les grains, des amas collés, une petite chenille pâle. Les emballages entamés passent en premier, puis ceux qui semblent intacts. Le plus ancien et le plus oublié du lot mérite la première place sur la table.' },
    { q: 'J’ai trouvé une larve au plafond : est-ce là qu’est le nid ?', a: 'Non, elle a quitté le lieu des faits. Repue, elle grimpe pour filer son cocon dans l’angle. Aspirez-la, puis redescendez vers les placards les plus proches : la denrée qui l’a nourrie s’y trouve probablement.' },
    { q: 'Puis-je garder la farine d’un paquet voisin de celui qui était infesté ?', a: 'Si elle était en bocal étanche et reste nette, oui. Dans un sachet de papier fermé par une pince, mieux vaut s’en séparer. Pour un petit sac de graines dont vous doutez, quatre jours à −18 °C permettent d’agir sur les insectes.' },
    { q: 'Les mites peuvent-elles rendre malade ?', a: 'On ne leur connaît pas de maladie transmise, et elles ne piquent pas. La mite des vêtements peut en revanche provoquer des réactions allergiques chez certaines personnes. Pour un symptôme, adressez-vous à un médecin ; pour l’insecte, à nous.' },
    { q: 'Pourquoi vos pièges ne sont-ils pas la solution à eux seuls ?', a: 'Parce qu’ils n’arrêtent que des **mâles**, d’une espèce donnée. Les œufs déjà pondus écloront, les larves continueront leur repas. Le piège est un témoin fiable : il dit si l’activité baisse, jamais où se trouve la source.' },
    { q: 'Le cèdre de mon armoire ancienne me protège-t-il ?', a: 'Rarement, selon l’université du Kentucky. Ce n’est ni un traitement ni une garantie : un lainage sale reste un lainage exposé. Oubliez aussi les anciennes boules au paradichlorobenzène, substance interdite comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Un tapis troué est-il condamné ?', a: 'Pas d’office. Nous regardons l’étendue, l’envers et la solidité de la trame. Aspiré sur ses deux faces, puis traité à la vapeur ou par le froid quand sa matière le permet, il peut resservir. S’il tombe en lambeaux, nous vous le dirons.' },
    { q: 'Faut-il laver toute l’armoire d’un coup ?', a: 'Commencez par les fibres animales : laine, cachemire, soie. Lavage à chaud, sèche-linge ou nettoyage à sec, en suivant l’étiquette. Ce traitement du linge complète celui des murs et des plinthes. Les étoffes trop délicates attendent au congélateur, au moins deux semaines entre −18 et −20 °C, dans un sac étanche.' },
    { q: 'Puis-je faire appel si les mites reviennent ?', a: 'C’est le rôle de la garantie d’un an. Vous nous écrivez avec une photo, nous comparons avec le compte rendu de la première visite, puis nous revenons chercher ce qui aurait échappé au premier passage si besoin.' },
    { q: 'Intervenez-vous aussi autour de Pontoise contre les mites ?', a: 'Oui, chez ses quatre voisines que nous présentons ici : [Cergy](/mites/cergy), [Osny](/mites/osny), [Éragny-sur-Oise](/mites/eragny-sur-oise) et [Saint-Ouen-l’Aumône](/mites/saint-ouen-l-aumone). Le reste de la région est sur la page [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Qui répond quand j’appelle votre société ?', a: 'Un **exterminateur** qui connaît les deux mites, au **07 68 07 72 19**. Il vous demande où vous avez vu l’insecte, regarde vos photos et annonce un prix. Vous décidez ensuite, le devis ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Pontoise', 'centre ancien, quartiers, cité judiciaire, sous-sols, Viosne et Oise'),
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
      titre: 'Se débarrasser des mites à Pontoise (95000) : le résumé du dossier',
      points: [
        '**Le délit** : denrées souillées de soie en cuisine, lainages troués dans l’armoire.',
        '**Les auteurs** : les larves, et non les papillons que l’on voit passer.',
        '**Le lieu** : paquet, tapis, cave, combles ou garage, à trouver avant tout traitement.',
        '**La preuve** : une photo envoyée sur WhatsApp suffit pour identifier l’espèce.',
        '**La sanction** : aspiration, vapeur, froid, insecticide limité aux fissures.',
        '**Le coût** : 120 € TTC au minimum pour une pièce, devis pour le reste ([grille des prix](/tarifs/mites)).',
        '**Le recours** : garantie d’un an, et une réponse en **urgence** 7 jours sur 7.',
      ],
    },
    barometre: 'Chaque chiffre de cette page a sa source, indiquée plus bas : on peut donc vérifier nos déclarations. Deux lectures complètent le dossier, [les mites dans la cuisine](/blog/mites-alimentaires-cuisine) et [l’origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte photographié ne correspond à aucune des deux descriptions ? L’outil [identifier un nuisible](/identifier-nuisible) présente d’autres suspects habituels de la maison.',
    methodes: {
      titre: 'Élimination des mites à Pontoise : à chaque faute sa mesure',
      intro: 'Aucune méthode ne convient à tout. Un placard de cuisine, une tenture et une pelisse n’encourent pas la même peine, et nous expliquons notre choix avant d’agir.',
      items: [
        { t: 'La saisie : tri et aspiration', x: 'Aucun traitement ne tient sans elle : tout ce qui est contaminé quitte le logement en sac fermé. L’embout étroit vide ensuite les perforations, les rails et les angles. C’est la partie la moins spectaculaire et celle dont dépend la suite.' },
        { t: 'La vapeur sèche', x: 'La chaleur agit sur place, sans produit. Elle s’emploie sur une étagère, un joint, un sommier ou un tapis assez robuste. Son effet cesse avec le jet : chaque centimètre utile doit être traité.' },
        { t: 'La mise au froid', x: 'Réservée aux pièces fragiles. Sac étanche, au moins deux semaines entre −18 et −20 °C, retour progressif à température ambiante. Le procédé demande de la patience, il épargne la fibre.' },
        { t: 'L’insecticide, en dernier ressort', x: 'Un technicien Certibiocide l’applique dans les fissures et derrière les meubles, une fois les denrées et le linge retirés. Vous connaissez à l’avance la durée d’attente avant de revenir dans la pièce.' },
        { t: 'Le piège, simple greffier', x: 'Il enregistre les passages des mâles et permet de comparer d’une semaine à l’autre. Une feuille de capture qui se vide annonce la fin de l’affaire.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier vos mites à Pontoise : six arguments à l’audience',
      items: [
        { t: 'Pas de condamnation au hasard', x: 'Nous nommons l’espèce avant de proposer un traitement anti-mites, sur photo puis sur place.' },
        { t: 'Un prix annoncé d’avance', x: 'Il tient compte des pièces et des matières. Dimanche ou soirée n’y ajoutent rien.' },
        { t: 'Des lieux annexes visités', x: 'Cave sur carrière, combles, garage : la recherche va jusqu’au bout du logement.' },
        { t: 'Une réponse proportionnée', x: 'Si le tri, l’aspiration et la vapeur règlent le problème, nous n’ajoutons pas de produit.' },
        { t: 'Le secret de l’instruction', x: 'Voiture sans marquage à votre demande, et aucune remarque sur l’état d’un placard. Une mite entre aussi dans une maison impeccable.' },
        { t: 'Un écrit opposable', x: 'L’attestation précise l’insecte et le travail réalisé, pour un bailleur, un syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Pontoise : préserver la scène',
      faire: [
        'Prendre en photo **l’insecte et le lieu**, avant tout rangement.',
        'Isoler chaque paquet douteux dans un **sac bien noué**.',
        'Mettre les lainages abîmés à part, **sans les secouer**.',
        'Lister les **annexes** : cave, grenier, garage, cabanon.',
        'Prévenir le **bailleur** par écrit si vous venez d’emménager.',
      ],
      eviter: [
        'Traiter à la **bombe** un placard où l’on range à manger.',
        'Accuser un **voisin** avant d’avoir ouvert ses propres paquets.',
        'Donner ou vendre un **tapis suspect**.',
        'Ranger les pièces à conviction **avec le reste** du linge.',
        'Jeter la **preuve** avant de l’avoir photographiée.',
      ],
      note: 'Des trous, aucune soie, de petites peaux poilues au bord du tapis ? Lisez [notre page sur l’anthrène](/blog/anthrenes-origine-traitement) avant de rendre votre verdict.',
    },
    tarifsIntro: 'Combien coûte la fin des mites à Pontoise ? Le montant suit trois critères : l’espèce, le nombre de pièces atteintes et la fragilité des objets. Vos photos suffisent pour l’établir.',
    garantie: {
      titre: 'Un an de garantie à Pontoise : la voie de recours contre les mites',
      paras: [
        'Un jugement peut être contesté, un traitement aussi. Après notre passage, il arrive qu’un papillon retardataire sorte d’un cocon formé plus tôt. Notez-le, sans tout recommencer. Une ou deux apparitions qui s’espacent vont dans le bon sens.',
        'Des **larves fraîches**, des toiles neuves ou des captures en hausse justifient en revanche un appel. Durant douze mois, nous rouvrons le dossier : nouvelle recherche, comparaison avec nos premières notes, traitement complémentaire si besoin. Il vous suffit de nous écrire avec une photo.',
      ],
    },
    pros: {
      titre: 'Professionnels de Pontoise : les mites, un dossier à ne pas laisser traîner',
      intro: 'Restaurants, boutiques, bureaux, hôtel : nous intervenons à l’heure qui gêne le moins, et chaque visite laisse une trace écrite ([notre offre pour les professionnels](/professionnels)).',
      items: [
        { t: 'Tables et cuisines du centre', x: 'Le règlement (CE) n° 852/2004 demande de maîtriser les organismes nuisibles. Nous contrôlons la réserve sèche, isolons les lots avec le chef et traitons les fentes.' },
        { t: 'Commerces de bouche', x: 'Épices, farines, fruits secs, thé : un sac ouvert contamine ses voisins. L’arrière-boutique se vérifie étagère par étagère, réception comprise.' },
        { t: 'Cabinets et bureaux', x: 'Une moquette de laine, un fauteuil de feutre, un placard à robes ou une cuisine partagée suffisent à héberger l’une des deux mites. Nous passons après la fermeture.' },
        { t: 'Hébergement et prêt-à-porter', x: 'Couvertures, tentures, portants : la chambre ou le lot concerné est mis à l’écart, le reste continue de fonctionner. Devis selon les surfaces.' },
      ],
    },
    prevention: {
      titre: 'Prévenir la récidive des mites à Pontoise : cinq mesures',
      items: [
        { t: 'Mettre les denrées sous clé', x: 'Verre à joint ou boîte rigide. La pince à linge sur un sachet n’a jamais arrêté une larve.' },
        { t: 'Tenir la cave à l’écart des lainages', x: 'Si vous n’avez pas d’autre place, une housse étanche et un contrôle à chaque saison.' },
        { t: 'Nettoyer avant l’été', x: 'Un manteau propre et bien enfermé passe la belle saison sans attirer les larves.' },
        { t: 'Retourner les tapis', x: 'Les bords et l’envers se passent à l’aspirateur, surtout sous un meuble lourd que l’on ne bouge jamais.' },
        { t: 'Écouler l’ancien avant le neuf', x: 'Un sac de semoule daté se termine. Un sac anonyme au fond du placard finit par devenir une affaire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Pontoise (95000) : la procédure accélérée',
      paras: [
        'Certaines affaires n’attendent pas : une réserve à nettoyer avant un contrôle, un déménagement imminent, des larves dans le lait en poudre d’un bébé, un vêtement de cérémonie menacé. Dites-nous ce qui presse et pour quelle date. L’**urgence** se traite le soir et le week-end au même prix.',
        'Notre **exterminateur** est joignable au **07 68 07 72 19** et sur WhatsApp. Il indique quoi isoler dès maintenant, fixe un rendez-vous et part de Saint-Maurice avec le matériel adapté à votre cas.',
      ],
    },
    mairieNote: 'La **mairie** de Pontoise n’arbitre pas les mites d’un appartement privé : voyez votre **propriétaire** ou votre **syndic**. Le service d’hygiène communal peut être saisi lorsqu’un logement ou un local laissé à l’abandon entretient des insectes dans l’immeuble.',
  },
}

export default fiche
