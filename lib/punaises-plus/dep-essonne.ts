import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: 'DEP-91',
  signes: {
    titre: 'Punaises de lit dans l’Essonne : apprendre à voir ce que l’on a sous les yeux',
    intro: 'Le meilleur moment ? Une heure après le coucher, dans une chambre restée sombre. Allumez d’un coup une lampe étroite et suivez la couture du matelas du bout du doigt. Six indices, six endroits typiques des logements du 91.',
    items: [
      'Un adulte à jeun ressemble à une graine de lin, en plus large. Dans une chambre meublée du plateau, glissez une feuille rigide entre le mur et le lit fixé : c’est là qu’il attend.',
      'Les larves changent cinq fois de peau. Sur la mousse claire d’un clic-clac, on repère mieux ces enveloppes vides, sèches et légères, que l’animal lui-même.',
      'Regardez au fond des trous de cheville d’un meuble en kit : les pontes y tiennent à l’abri du chiffon. Une loupe d’écolier ou le zoom du téléphone aide à trancher.',
      'Une traînée de points sombres le long d’une plinthe de sous-sol aménagé signale un trajet régulier. Humidifiez, frottez : si la tache rougit en s’étalant, photographiez le chiffon.',
      'Trois boutons sur l’avant-bras, deux au mollet, rien sur le ventre. Leur dessin varie d’une peau à l’autre, et l’alignement dont tout le monde parle n’est pas une règle.',
      'Le foyer se trouve là où l’on cesse de chercher : dos d’un radiateur mural, cadre de lit creux, bas d’un rideau qui touche le sol. Il se reconnaît à la densité des traces.',
    ],
  },
  chiffres: {
    titre: 'L’Essonne en dix chiffres, vue par un spécialiste des punaises de lit',
    intro: 'Un technicien ne lit pas un recensement comme un urbaniste. Derrière chaque valeur, il voit un nombre de lits, une facilité d’accès ou un voisin à prévenir. Voici sa lecture du département, puis de ses villes.',
    lignes: [
      { i: 'Logements d’une seule pièce en 2023', v: '38 398, soit 7,0 %', x: 'Ils étaient 27 312 en 2012. Le studio est devenu un visage ordinaire de l’Essonne, et le premier que nous rencontrons à chaque rentrée.' },
      { i: 'Logements de cinq pièces ou plus', v: '180 900, soit 32,9 %', x: 'À l’opposé, un ménage sur trois dispose de place. Plus de portes à ouvrir, mais aussi des chambres que l’on peut écarter du devis.' },
      { i: 'Constructions de 2006 à 2020', v: '91 188 résidences principales, soit 16,9 %', x: 'Un parc récent, aux murs lisses. L’insecte se rabat alors sur le mobilier, ce qui rend la recherche plus rapide.' },
      { i: 'Constructions de 1971 à 1990', v: '181 121, soit 33,6 %', x: 'La période des quartiers d’Évry et des lotissements. Des plans répétés d’un logement au suivant, donc des cachettes qui se devinent.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,7 ans', x: 'Le garage a eu le temps de se remplir. C’est là que dorment le matelas de camping et le lit parapluie prêtés à toute la famille.' },
      { i: 'Ancienneté moyenne des locataires HLM', v: '12,9 ans', x: 'On se connaît entre voisins, ce qui aide : une visite groupée s’organise mieux sur un palier où l’on se parle.' },
      { i: 'Ménages d’une personne', v: '188 511, soit 34,2 %', x: 'Un seul dormeur, un seul côté du lit marqué. Nous inspectons pourtant l’autre moitié, où l’insecte se tient après son repas.' },
      { i: 'Lits en résidence de tourisme', v: '3 813 places dans 19 établissements', x: 'Entre l’hôtel et l’appartement : une cuisine, un canapé convertible, des séjours longs. Deux couchages à vérifier au lieu d’un.' },
      { i: 'Studios, selon la commune', v: 'Palaiseau et Évry-Courcouronnes devant, Ris-Orangis derrière', x: 'Près d’un logement sur cinq n’a qu’une pièce à Palaiseau, environ un sur trente à Ris-Orangis : deux villes du même département, deux métiers.' },
      { i: 'Hôtels, selon la commune', v: '5 à Massy, 4 à Évry, 3 à Viry, aucun à Savigny', x: 'La gare, la préfecture et les abords de l’aéroport concentrent les nuitées. Ailleurs, le bagage de l’habitant reste la première piste.' },
    ],
    note: 'Origine des données : Insee, recensement de 2023 pour l’habitat et les ménages, parc d’hébergement au 1er janvier 2026. Aucun de ces nombres ne compte des insectes. Ils aident à comprendre où une infestation circule vite, et où elle reste contenue.',
  },
  logements: {
    titre: 'Du studio de Palaiseau à la longère du sud : traiter les punaises de lit dans l’Essonne selon les murs',
    intro: 'Voici comment un même problème change de forme d’un logement à l’autre. La dernière colonne est la vôtre : c’est ce que vous pouvez préparer avant la visite.',
    lignes: [
      { l: 'Chambre de résidence sur le plateau de Saclay', risque: 'Lit fixé, étagère au-dessus de l’oreiller, moquette murale', methode: '**Neige carbonique**, puis contrôle des deux chambres mitoyennes', preparer: 'Décrocher les affiches, vider l’étagère dans un sac noué' },
      { l: 'T4 dans une tour des Tarterêts ou de Massy-Opéra', risque: 'Chambres d’enfants, coffrage des tuyaux, porte palière', methode: 'Méthodes associées et calendrier commun avec le bailleur', preparer: 'Noter les étages déjà touchés, dégager l’accès aux coffrages' },
      { l: 'Appartement en gradins aux Pyramides', risque: 'Baie vitrée, banquette, placard adossé au logement voisin', methode: '**Vapeur** dans les rails et les plinthes, froid sur la banquette', preparer: 'Rentrer les coussins de terrasse et les laver à part' },
      { l: 'Pavillon avec sous-sol à Sainte-Geneviève-des-Bois', risque: 'Chambre d’ado en bas, buanderie, matelas de réserve', methode: 'Chaque niveau inspecté, traitement des seules pièces atteintes', preparer: 'Séparer le linge du sous-sol de celui des étages' },
      { l: 'Logement neuf près de la gare de Massy', risque: 'Mobilier en kit, tête de lit rembourrée, cartons gardés', methode: 'Froid sur les assemblages, peu ou pas de travail sur les murs', preparer: 'Retrouver la clé de montage du lit, aplatir les cartons' },
      { l: 'Longère ou chambre d’hôtes vers la Beauce', risque: 'Poutres basses, sol de tomettes, édredons anciens', methode: 'Vapeur dans les joints, textiles isolés puis passés au froid', preparer: 'Bloquer le planning, conserver les draps du dernier séjour' },
    ],
    fin: 'Aucune de ces lignes ne correspond ? C’est peut-être un bateau, un mobil-home ou un atelier. Envoyez deux images et une phrase : nous choisirons ensemble entre le froid, la vapeur et le reste. Pour vous faire une idée, lisez [la page du service](/services/punaises-de-lit).',
  },
  guide: {
    titre: 'Sept vies essonniennes face aux punaises de lit : conseils pour chacune',
    intro: 'Celui qui étudie, celle qui vole, ceux qui gardent des enfants ou soignent à domicile : l’insecte ne se présente pas à eux de la même façon. Nous avons écrit ces conseils pour leur quotidien.',
    blocs: [
      {
        t: 'Vivre au bout d’un couloir de résidence : la laverie, le matelas prêté, la rumeur',
        paras: [
          'Une résidence du plateau de Saclay ressemble à un petit village vertical. On y partage la cuisine, la buanderie, un vidéoprojecteur et, les soirs de fête, un matelas qui passe de porte en porte. Ce dernier mérite une règle simple : il a un propriétaire, une housse zippée et un nom écrit dessus. Un couchage anonyme finit toujours par dormir chez quelqu’un qui se gratte.',
          'À la **laverie**, le tambour chaud n’est pas l’ennemi, c’est la corbeille posée sur la table qui l’est parfois. Apportez votre linge dans un sac fermé, videz-le dans la machine, jetez le sac, et repartez avec un contenant propre. Le pliage se fait dans votre chambre, pas sur le banc commun. Une précaution de trente secondes, qui protège surtout les autres si c’est vous qui êtes touché.',
          'Reste la rumeur. Un message anonyme sur le groupe de l’étage, et dix personnes vaporisent leur chambre le même soir. Mieux vaut un signalement au gestionnaire, signé, avec une photo et un numéro de porte transmis en privé. S’il s’agit d’une vraie punaise, le contrôle des chambres voisines peut être fixé calmement. S’il s’agit d’un petit coléoptère venu du parc, tout le monde se rendort. Dans les deux cas, personne n’a honte, et personne n’a acheté trois bombes pour rien.',
        ],
      },
      {
        t: 'Travailler à Orly, dormir le jour : quand l’insecte suit vos horaires',
        paras: [
          'On lit partout que la punaise de lit sort la nuit. C’est exact, à une nuance près : elle sort quand sa proie est immobile, dans une pièce calme et sombre. Un bagagiste d’Athis-Mons qui se couche à neuf heures du matin, volets baissés, se fera piquer à onze heures. S’il s’attend à des boutons au lever du soleil, il cherchera longtemps la mauvaise explication.',
          'Votre inspection se cale donc sur **votre** nuit. Allumez la lampe une heure après l’endormissement, quitte à mettre un réveil, un jour où cela ne vous coûtera pas trop. Regardez le côté du mur, puis les plis du rideau occultant, là où le tissu frôle le cadre. Notez l’heure des piqûres : cette information inhabituelle nous sert vraiment.',
          'La valise de service, elle, repart tous les trois jours. Attribuez-lui un emplacement fixe, sur une étagère métallique ou un support pliant, à distance de l’armoire. Ne la prêtez pas en période de doute. L’uniforme sort de la housse à l’entrée et part au pressing sans passer par la chambre. Si votre employeur vous loge en escale, prenez l’habitude de photographier le lit avant de vous allonger. Ce cliché ne vous servira peut-être jamais, mais il date une chambre propre, ou sale, mieux que tous les souvenirs. Notre dossier sur [les punaises au travail](/blog/punaises-de-lit-au-travail) complète ce point.',
        ],
      },
      {
        t: 'Un immeuble en travaux : rénover sans déplacer les punaises de lit',
        paras: [
          'À Vigneux, une tour de la Croix-Blanche a été remodelée plutôt que démolie. Ailleurs dans le département, on change des fenêtres, on refait des colonnes, on isole des façades. Pour les habitants, c’est un soulagement ; pour une colonie installée, c’est un tremblement de terre. Percer une cloison, déposer une plinthe ou ouvrir une gaine fait fuir les insectes vers le logement le plus tranquille.',
          'Le bon ordre est donc : **traiter d’abord, ouvrir les murs ensuite**. Un locataire qui a des traces dans sa chambre le signale avant l’arrivée des ouvriers, et le maître d’ouvrage décale l’intervention de quelques semaines dans ce seul appartement. Les artisans y gagnent aussi, car leurs housses et leurs couvertures de protection circulent d’un étage au suivant.',
          'Vient parfois le relogement provisoire. On quitte son appartement pour deux mois, avec un lit, une table et des sacs. C’est le moment exact où un problème local devient un problème d’immeuble. Faites contrôler la literie avant le départ, puis à nouveau avant le retour. Demandez que l’appartement d’accueil, dit logement tiroir, soit inspecté entre deux familles, puisqu’il reçoit successivement tout le monde. Si vous êtes élu d’une association d’habitants, proposez que ce contrôle soit écrit dans le planning du chantier, au même titre que la coupure d’eau. Il passe alors pour ce qu’il est : une mesure d’organisation, pas une accusation.',
        ],
      },
      {
        t: 'Héberger quelqu’un au sous-sol : le proche, le locataire, l’étudiant en stage',
        paras: [
          'La maison essonnienne a un secret : son sous-sol. On y a coulé une chape, tiré une cloison, posé un lit. Un beau-frère y passe l’hiver, une stagiaire y dort deux mois, une chambre s’y loue parfois à l’année. En apparence, c’est un logement à part. Pour une punaise, ce n’est qu’une chambre de plus, reliée au reste par un escalier et un panier à linge.',
          'Avant une nouvelle arrivée, faites le tour de la pièce comme si vous alliez y dormir vous-même. Le dessous de l’escalier, le joint entre la moquette et le mur, le dos du convertible. Offrez un **portant et une caisse à couvercle** plutôt qu’une vieille commode : ce que l’invité apporte reste visible, et le ménage se fait en dix minutes. À son départ, lavez, aspirez, éclairez, puis laissez la porte fermée.',
          'Si des piqûres apparaissent, oubliez la question « qui les a apportées ? ». Elle fâche et ne mène nulle part. Demandez plutôt qui a dormi où, et qui a prêté quoi. Un traitement des punaises de lit limité au sous-sol suffit parfois, à condition que le linge n’ait pas fait la navette avec les étages. Dernier détail : quand vous percevez un loyer pour cette chambre, vous êtes bailleur, avec l’obligation de fournir un lieu décent. Une facture et une attestation rangées dans le dossier valent mieux qu’une promesse orale.',
        ],
      },
      {
        t: 'Emménager dans du neuf : pourquoi un appartement livré hier n’est pas une protection',
        paras: [
          'Peinture fraîche, joints blancs, parquet sans une rayure : à Massy, à Palaiseau ou en lisière de Sénart, un logement neuf donne une impression d’abri. Et c’est vrai, pour une semaine. Les murs ne contiennent rien. Ce sont vos affaires qui écriront la suite, à commencer par le matelas que vous avez gardé « pour dépanner » et le fauteuil d’un oncle.',
          'Profitez de cet avantage unique : vous partez de zéro. Entrez d’abord le lit, contrôlé vis par vis, puis tenez la chambre fermée pendant que les amis montent le reste. Laissez les emballages sortir le jour où vous les ouvrez, car un carton ondulé conservé des mois offre des centaines de petites galeries. Posez des **patins ou des coupelles lisses** sous les pieds du lit : l’insecte grimpe mal sur une paroi polie, et vous verrez au fond ce qui a essayé.',
          'Pensez aussi à ceux qui emménagent en même temps que vous. Une résidence neuve se remplit en quelques semaines, l’ascenseur capitonné transporte vingt literies, le local à encombrants déborde. N’y prenez rien, même un meuble presque parfait. Et si un voisin signale un problème, ne tournez pas la page du groupe de discussion : proposez de contrôler les logements autour du sien. Dans un immeuble récent, la recherche est rapide et les parois sont nettes. C’est la situation la plus favorable que nous puissions rencontrer, pourvu qu’elle ne traîne pas jusqu’à l’hiver.',
        ],
      },
      {
        t: 'Garder des enfants chez soi : la sieste, les doudous et la confiance des parents',
        paras: [
          'Une assistante maternelle de Savigny ou de Ris accueille trois petits, trois sacs à langer, trois doudous. Chacun arrive d’une maison différente et repart le soir. La pièce de sieste n’est pas plus exposée qu’une autre, mais elle reçoit des visiteurs quotidiens, ce qui justifie une routine légère, sans dramatiser.',
          'Donnez à chaque enfant **son casier, son drap et sa turbulette**, lavés à part. Les sacs restent dans l’entrée. Une fois par semaine, basculez les lits à barreaux, éclairez les angles et le dessous du plan de couchage. Les lits pliants en toile se vérifient encore plus facilement, car il suffit de passer la main dans les ourlets. Ce contrôle prend moins de temps que de ranger un puzzle.',
          'Vous trouvez une trace ? C’est la seule urgence : appelez les familles le jour où vous la découvrez. Dites ce que vous avez vu, ce que vous faites, et ce qu’elles peuvent regarder chez elles. Le silence, découvert plus tard, abîme la confiance bien plus que l’insecte. Dans une salle de sieste, le traitement des punaises de lit se fait au froid ou à la vapeur, sans insecticide ([l’exemple d’un foyer](/blog/cryogenie-punaises-de-lit-foyer-enfants)), et nous vous disons quand les lits peuvent resservir. Conservez l’attestation avec les documents de votre agrément. Si, au contraire, les boutons concernent un seul enfant et que rien n’apparaît sur les lits, pensez d’abord à un moustique ou à un [autre insecte piqueur](/blog/piqures-punaise-puce-ou-moustique-difference).',
        ],
      },
      {
        t: 'Aider ou soigner à domicile : dix appartements par semaine, un seul manteau',
        paras: [
          'Infirmier, auxiliaire de vie, kinésithérapeute : vous entrez dans des chambres où personne d’autre ne va. Vous êtes parfois la première personne à remarquer une tache sur un drap. L’Essonne compte 60 528 habitants de 80 ans ou plus, et l’on devine combien d’entre eux reçoivent cette visite. Votre regard vaut une alarme, à condition de savoir quoi en faire.',
          'Pour vous-même, limitez les surfaces de contact. La veste reste sur vous ou dans la voiture, le sac se pose sur une chaise en bois ou un carrelage, jamais sur le lit ni sur un fauteuil rembourré. Gardez une **tenue de rechange** dans une boîte étanche. Le soir, le vêtement de travail va droit dans la machine. Un simple passage de quelques minutes ne vous transforme pas en transporteur, mais ces habitudes ôtent un souci.',
          'Pour la personne aidée, prévenez avec tact. Montrez la photo plutôt que le lit, expliquez que l’insecte se moque du ménage, demandez qui contacter dans la famille. Puis transmettez l’information à votre structure, qui planifiera peut-être sa tournée autrement. Le traitement des punaises de lit peut avoir lieu pendant votre heure de présence, afin que la personne ne soit pas seule face à des techniciens. L’inspection se fait à son rythme, le fauteuil est rendu le premier, et les consignes sont écrites en gros caractères, sur une feuille laissée près du téléphone.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans l’Essonne : un exemple type, de la première photo à la garantie',
    intro: 'Exemple imaginaire, mais réaliste : une colocation de trois personnes à Évry-Courcouronnes, un T4, une seule chambre où l’on se gratte. Voyons qui fait quoi.',
    etapes: [
      { t: 'Le doute devient une image', x: 'Un colocataire filme la tête de lit. On distingue un insecte et des points noirs. Nous répondons par trois questions et une consigne : on ne change plus de chambre.' },
      { t: 'Le bailleur est mis dans la boucle', x: 'Les trois locataires signent le même courriel. Notre devis y est joint, avec les pièces à inspecter. Le propriétaire donne son accord, ou propose une date.' },
      { t: 'La grande lessive', x: 'Chacun s’occupe de son linge, à 60 °C, et ferme ses sacs. Le canapé commun est dégagé, les vélos quittent le couloir. Personne ne démonte son lit.' },
      { t: 'Le premier passage', x: 'Les trois chambres et le séjour sont fouillés. Une chambre abrite le foyer, une autre deux insectes isolés. Froid sur les literies, vapeur derrière les plinthes, relevé photographié.' },
      { t: 'La période d’observation', x: 'De dix à quinze jours. On passe l’aspirateur, on jette son sac dehors, on note ce que l’on voit sur une feuille aimantée au réfrigérateur. Les invités dorment ailleurs.' },
      { t: 'Le contrôle et la suite', x: 'Second passage, compris dès le devis. Quand un colocataire part au printemps, son remplaçant reçoit une copie de l’attestation. La garantie, elle, continue jusqu’au bout des douze mois.' },
    ],
  },
  choisir: {
    titre: 'Entreprise anti-punaises de lit dans l’Essonne : la grille de lecture d’un bon devis',
    intro: 'Un devis se lit comme une recette : si un ingrédient manque, le résultat aussi. Posez celui que vous avez reçu sur la table et cochez ces six lignes. Le nôtre doit passer le même examen.',
    criteres: [
      { t: 'Votre adresse et vos pièces', x: 'Le document cite la commune, l’étage et chaque chambre à inspecter. « Traitement appartement » ne veut rien dire et ne vous protège pas.' },
      { t: 'Une somme toutes taxes comprises', x: 'Trajet, matériel et retour doivent y être. Notre repère : **290 € TTC** pour un studio ou un T1, et un [chiffrage gratuit](/tarifs/punaises-de-lit) au-delà.' },
      { t: 'Le nom de la méthode', x: 'Froid, vapeur, insecticide : chacun suppose une préparation différente. Une société de désinsectisation qui l’écrit noir sur blanc vous évite une mauvaise surprise le jour venu.' },
      { t: 'La mention du Certibiocide', x: 'Cette formation certifiée encadre l’usage des biocides professionnels. L’exterminateur qui entre chez vous doit pouvoir produire son certificat, sans soupirer.' },
      { t: 'Deux rendez-vous, pas un', x: 'Puisqu’un œuf éclôt en 7 à 15 jours, une visite unique laisse une question ouverte. Les deux passages compris doivent apparaître dès la première page.' },
      { t: 'Ce qui se passe après', x: 'Durée de garantie, pièces couvertes, manière de la faire jouer. Un an chez nous, sur simple photo, avec l’[historique du traitement](/blog/punaises-de-lit-reviennent-apres-traitement) sous la main.' },
    ],
  },
  faq: [
    { q: 'Peut-on attraper des punaises de lit dans une laverie ?', a: 'C’est possible, mais peu probable. L’insecte ne survit pas à un cycle chaud ; il pourrait en revanche passer d’un panier à l’autre sur une table de pliage. Apportez votre linge dans un sac fermé, chargez-le directement et rangez-le dans un sac neuf. Pliez à la maison. Avec ces précautions, la laverie est même une alliée, grâce à ses sèche-linge puissants.' },
    { q: 'Une seule punaise peut-elle infester tout un logement ?', a: 'Oui, si c’est une femelle déjà fécondée. Elle pond entre 200 et 500 œufs dans sa vie, et la génération suivante est adulte en un mois environ entre 21 et 27 °C. Un mâle isolé, lui, ne donnera rien. Comme on ne les distingue pas à l’œil nu, toute capture justifie une inspection du lit et quelques semaines de surveillance.' },
    { q: 'L’aspirateur est-il utile contre les punaises de lit ?', a: 'Oui, comme complément. Il retire des insectes visibles et des peaux vides, mais décroche mal les œufs, collés au support. Passez l’embout étroit lentement sur les coutures, sortez aussitôt le sac dans un sachet noué et jetez-le dehors. Pour un modèle sans sac, lavez le bac à l’eau très chaude. Il prépare le traitement des punaises de lit, il ne le remplace pas.' },
    { q: 'Les punaises de lit peuvent-elles tomber du plafond ?', a: 'On en voit parfois au plafond quand la colonie est importante ou que l’accès au lit est gêné. Qu’elles se laissent tomber exprès sur le dormeur n’est pas démontré. En pratique, un insecte à cet endroit doit vous alerter : contrôlez l’angle du mur, la rosace du luminaire et le logement situé au-dessus, puis envoyez-nous une photo.' },
    { q: 'Puis-je déménager entre les deux passages ?', a: 'Mieux vaut attendre. Avant le contrôle, des œufs peuvent encore éclore dans un meuble, et le camion les livrerait à votre nouvelle adresse. Si la date est impossible à changer, dites-le dès le premier appel : nous avançons l’organisation, nous traitons en priorité ce qui part et nous vous indiquons ce qui doit voyager sous housse fermée.' },
    { q: 'Suis-je obligé de prévenir mon employeur ?', a: 'Aucune règle générale ne vous y contraint pour un problème survenu chez vous. En parler devient utile si vous dormez sur place, si vous partagez un vestiaire ou si vous visitez des domiciles. Restez factuel : une infestation repérée, un traitement daté. Suspendez votre manteau à part, gardez votre sac fermé, et la vie professionnelle continue normalement.' },
  ],
}
export default plus
