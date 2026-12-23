import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94056',
  signes: {
    titre: 'Périgny-sur-Yerres : six détails qui révèlent des punaises de lit dans une maison',
    intro: 'Dans une maison entourée de champs, toutes sortes de petites bêtes entrent et ressortent. Celle qui nous occupe ne ressort pas. Elle reste près du lit, et c’est là qu’il faut poser le regard.',
    items: [
      'Aplatie, rousse, elle se laisse attraper avec un bout d’adhésif. Dans une chambre d’adolescent, voyez derrière le **panneau de liège** ou l’affiche fixée au-dessus du lit.',
      'Elles naissent presque blanches et réclament un repas avant chaque mue. Cherchez-les sous la barre transversale d’une banquette, là où le tissu fait un pli.',
      'Regroupés dans une entaille du bois, ils ressemblent à un semis de graines pâles. Sur un **lit-cabane** fait maison, les coupes de scie laissées brutes leur conviennent parfaitement.',
      'Des mouchetures brunes à noires, plus denses à mesure que l’on approche de la cachette. Suivez-les comme une piste, de la housse vers le cadre, du cadre vers la vis.',
      'Une rougeur sur la joue d’un enfant qui dort toujours du même côté. Comparez avec l’oreiller : le côté marqué indique le bord du lit à ouvrir.',
      'Des insectes de plusieurs tailles, des mues froissées, une tache étendue. Ce trio se photographie en un seul cadre, sans souffler dessus ni déplacer la literie.',
    ],
  },
  chiffres: {
    titre: 'Périgny en dix chiffres : une petite commune, et peu d’endroits où ignorer une punaise de lit',
    intro: 'Mille cent trente-quatre logements, pas un de plus. À cette échelle, une statistique ressemble à une rue. Voici ce que le recensement permet de comprendre avant même de sortir la lampe.',
    lignes: [
      { i: 'Ensemble des logements', v: '1 134, contre 970 en 2012', x: 'Une croissance lente et régulière. Chaque maison livrée fait venir un foyer, et avec lui la literie d’une autre ville.' },
      { i: 'Maisons', v: '863, soit 76,1 %', x: 'Le modèle dominant. On y contrôle un étage, un rez-de-chaussée et les couchages que l’on déplie deux fois par an.' },
      { i: 'Installés depuis moins de deux ans', v: '154 ménages, soit 13,9 %', x: 'Une part élevée pour un village. Ces nouveaux venus ont encore en tête l’état de leur ancien logement : c’est le moment d’en parler.' },
      { i: 'Ancienneté moyenne des locataires', v: '4,7 ans', x: 'Les logements loués changent de mains bien plus vite que les maisons achetées, occupées depuis 17,2 ans en moyenne.' },
      { i: 'Logements HLM loués vides', v: '92, contre 27 en 2012', x: 'Un parc social jeune, où locataires et gestionnaire apprennent encore à se connaître.' },
      { i: 'Familles monoparentales', v: '116, soit 10,5 % des ménages', x: 'Un nombre qui varie d’un recensement à l’autre : 98 en 2012, 60 en 2017. Derrière lui, il y a parfois une séparation récente, donc des meubles partagés entre deux adresses.' },
      { i: 'Hommes vivant seuls', v: '154, contre 73 en 2012', x: 'Leur part a doublé. Un appel précoce remplace le regard d’un conjoint qui n’est pas là.' },
      { i: 'Jeunes de 15 à 24 ans', v: '358, soit 13,2 %', x: 'Des chambres à la porte fermée, où la lampe des parents n’entre que sur invitation.' },
      { i: 'Logements bâtis de 1991 à 2005', v: '257, soit 24,5 %', x: 'Un quart des résidences principales, avec placards intégrés et combles aménagés dès l’origine.' },
      { i: 'Logements vacants', v: '17', x: 'Presque rien. Une location se libère un samedi et se remplit le suivant, d’où l’intérêt d’un contrôle éclair.' },
    ],
    note: 'Valeurs du recensement de 2023, comparées à 2012 ou à 2017. Avec si peu de foyers, quelques arrivées font varier une ligne entière : lisez des tendances, pas des lois. Rien ici ne dénombre les punaises.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Périgny-sur-Yerres : le bon geste selon la pièce',
    intro: 'On ne traite pas une chambre d’adolescent comme une chambre d’amis, ni un parquet ancien comme un sol stratifié. Voici nos choix, et votre part de préparation.',
    lignes: [
      { l: 'Maison familiale à étage', risque: 'Chambres, palier, banquette de lecture', methode: '**Cryogénie** sur les lits, vapeur sur le palier et les plinthes', preparer: 'Donner l’ordre dans lequel chacun a été piqué' },
      { l: 'Chambre d’adolescent encombrée', risque: 'Affiches, lit bas, vêtements au sol', methode: 'Froid sur la literie, inspection des murs habillés', preparer: 'Mettre le sol en sacs, sans trier' },
      { l: 'Maison ancienne du village', risque: 'Poutres, planches, portes de placard en bois', methode: '**Vapeur sèche** appliquée au rythme du bois', preparer: 'Écarter les meubles sans les traîner' },
      { l: 'Logement social récent', risque: 'Chambre, cloison partagée, gaine', methode: 'Protocole **mixte** selon l’étendue, constat écrit', preparer: 'Écrire au bailleur et indiquer l’étage' },
      { l: 'Location entre deux baux', risque: 'Prises, placard intégré, dessous de fenêtre', methode: 'Contrôle à vide, vapeur en cas de trace', preparer: 'Prévoir une matinée entre les deux occupants' },
      { l: 'Lit-cabane ou meuble fait maison', risque: 'Coupes brutes, vis apparentes, tissus tendus', methode: 'Neige carbonique, puis vapeur dans les assemblages', preparer: 'Retirer les guirlandes et les voilages' },
    ],
    fin: 'Nous nous déplaçons jusqu’ici avec un prix déjà fixé par écrit, devis gratuit compris. Pour savoir ce qui l’influence, la page [tarifs](/tarifs/punaises-de-lit) répond en quelques lignes.',
  },
  guide: {
    titre: 'À Périgny, tenir tête aux punaises de lit : guide pour une maison de campagne aux portes de la ville',
    intro: 'Attendre un rendez-vous sans s’affoler, négocier l’accès à la chambre d’un lycéen, partager des meubles après une séparation. Les questions les plus utiles sont parfois les moins techniques.',
    blocs: [
      {
        t: 'Tenir jusqu’à la visite : trois soirs, trois gestes',
        paras: [
          'La photo est partie, la date est fixée. Reste à passer quelques nuits avec l’idée qu’elles sont là. Premier soir : isolez le lit. Tirez-le à vingt centimètres de la cloison, relevez la couette, retirez la jupe de sommier. Vous supprimez ainsi des passerelles et vous rendez le matelas plus facile à surveiller. Ne changez pas de chambre, même pour une nuit.',
          'Deuxième soir : occupez-vous du linge. Les draps, la taie et les pyjamas vont à la machine à 60 °C, dans un sac noué dès la chambre. Troisième soir : **dégagez les abords**. Rien sous le lit, rien contre la plinthe, le chevet vidé dans un sac transparent qui reste sur place. Ces trois gestes ne règlent pas l’infestation. Ils l’empêchent de s’éparpiller et raccourcissent notre inspection ([la préparation complète](/blog/preparer-logement-traitement-punaises-de-lit)).',
          'Entre-temps, ménagez-vous. Une lampe à portée de main, un livre, une boisson chaude, et l’interdiction de chercher des photos d’insectes après vingt-deux heures. La punaise pique, elle démange, elle gâche une nuit ; d’après l’Anses, elle ne transmet pas de maladie connue. Si les piqûres deviennent très gonflées ou s’infectent, voyez un médecin. Si un bébé ou une personne fragile est concerné, dites-le-nous : l’urgence se mesure aussi à cela.',
        ],
      },
      {
        t: 'Porte fermée : entrer dans la chambre d’un adolescent',
        paras: [
          'Ils sont 358 à avoir entre quinze et vingt-quatre ans. Leur chambre est un territoire, avec ses lois et sa géologie. Le sol se lit en couches. Le lit est poussé dans l’angle, bien contre les deux murs, sous un panneau couvert de photos. Pour une punaise, on ne saurait mieux dessiner. Pour un parent, on ne saurait plus mal éclairer.',
          'N’arrivez pas avec un aspirateur et des reproches. Montrez [l’image d’une punaise](/blog/punaise-de-lit-a-quoi-ca-ressemble), expliquez **ce que l’on cherche et combien de temps cela prendra**, puis confiez-lui la lampe. Il y a de bonnes chances qu’il se prenne au jeu. Convenez que rien ne sera lu, jeté ni rangé. Le lit avance d’un pas, le panneau se décroche au-dessus d’un drap, et l’on regarde ensemble le dos du liège.',
          'S’il y a des traces, votre fils ou votre fille se sentira peut-être accusé. Rappelez que la propreté n’y est pour rien et que l’insecte a pu venir d’un voyage, d’une soirée ou d’un sac prêté. Demandez-lui la liste de ses nuits récentes, sans enquête morale. Elle est indispensable. Prévenir les amis se fera avec ses mots à lui, par message, en deux lignes. Il y parviendra bien mieux que vous.',
        ],
      },
      {
        t: 'Après une séparation : les meubles ont deux adresses',
        paras: [
          'On partage les livres, la vaisselle, le lit des enfants. L’un garde la maison, l’autre trouve un logement à quelques kilomètres. La commune compte 116 familles monoparentales. Dans ce moment déjà lourd, personne n’a envie d’ajouter une histoire d’insecte. Mieux vaut pourtant y penser avant le premier trajet, parce qu’un sommier infesté transformerait un problème en deux.',
          'Faites ensemble, si le climat le permet, **le tour des lits avant le partage**. À défaut, chacun photographie ce qu’il emporte et ce qu’il laisse. Une image datée évite l’éternel « cela vient de chez toi ». Les couchages des enfants passent en premier. Un matelas douteux reste sur place jusqu’à l’avis d’un professionnel, quitte à louer ou acheter un lit simple pour les premiers jours.',
          'Si l’infestation est avérée, mettez de côté la question de l’origine : le traitement des punaises de lit passe avant. Les deux logements doivent être contrôlés, à des dates proches, avec un devis pour chacun. Donnez aux enfants un petit sac dédié aux changements de maison, lavable, sans doudou irremplaçable. Et choisissez un seul parent comme interlocuteur du technicien : deux versions d’une même nuit ralentissent l’enquête. Le ton redescend d’ordinaire dès que la première date est posée.',
        ],
      },
      {
        t: 'Du jardin à la maison : bois de chauffage, linge séché dehors, bouquets',
        paras: [
          'Le panier de bûches, les draps qui ont pris le soleil, un bouquet de graminées : une maison proche des champs fait entrer le dehors tous les jours. On y trouve des araignées, des cloportes, de petits coléoptères. Aucune punaise de lit. L’espèce dépend de l’être humain qui dort, et une pile de bois ou une haie n’a rien à lui offrir.',
          'Vous pouvez donc continuer à étendre vos draps au jardin. Le vent n’apporte pas l’insecte. Le grand air ne le tue pas non plus, même par une belle journée de juin : un drap infesté séché dehors sans lavage chaud reviendra tel quel. **La machine à 60 °C fait le travail**, le fil à linge fait le plaisir. Secouez simplement les textiles avant de rentrer, pour laisser dehors les visiteurs égarés.',
          'Un insecte inconnu apparaît malgré tout sur l’oreiller ? Regardez sa silhouette. Un corps large, vert ou brun, avec des épaules anguleuses et des ailes, vient du jardin. Notre page sur les [punaises des bois](/blog/punaises-des-bois-maison) vous le confirmera. Un corps ovale et ras, dépourvu d’ailes utiles, trouvé à deux reprises dans la literie, change la donne. Capturez-le sous un verre et prenez-le en photo de dessus.',
        ],
      },
      {
        t: 'Le congélateur, un allié qui demande de la méthode',
        paras: [
          'Une maison de famille possède un grand congélateur au garage ou à la buanderie. Il peut rendre service pour les objets que l’eau chaude abîmerait : une peluche ancienne, un gilet de laine, un livre de chevet, une paire de chaussons. La règle est connue : −20 °C pendant 72 heures au moins. Dans la pratique, trois erreurs annulent l’effet.',
          'Première erreur, le gros paquet. Le froid met longtemps à atteindre le centre d’une couette roulée. Préférez **des sacs plats, peu épais, fermés**. Deuxième erreur, la porte que l’on ouvre dix fois. Glissez les sacs au fond et prévenez la maison. Troisième erreur, le thermomètre que l’on ne regarde pas. Certains compartiments n’atteignent pas la température annoncée. Vérifiez, et ajoutez du temps si vous avez un doute.',
          'Retirez les denrées fragiles ou protégez-les dans un bac distinct. Au terme du délai, laissez le sac revenir à température ambiante avant de l’ouvrir, afin que l’humidité se dépose à l’extérieur. Puis rangez l’objet hors de la chambre à traiter. Un matelas, un coussin épais ou un fauteuil n’entrent pas dans ce programme : ils relèvent de la [neige carbonique](/services/cryogenie-punaises-de-lit), appliquée au contact à environ −78 °C par le technicien.',
        ],
      },
      {
        t: 'Couettes d’été, couettes d’hiver : la rotation qui sert de contrôle',
        paras: [
          'Deux fois par an, la maison change de peau. La couette épaisse sort de sa housse en octobre, la légère y retourne. Ce rituel est le meilleur rendez-vous d’inspection que l’on puisse imaginer, puisque le lit est déjà défait et l’armoire déjà ouverte. Il suffit d’ajouter une lampe à la pile de draps et dix minutes au programme.',
          'Avant de ranger une couette, lavez-la à la température la plus haute que son étiquette autorise et séchez-la à cœur. Regardez les coins et les surpiqûres. Une housse sous vide a du bon : transparente, étanche, elle **montre immédiatement une tache apparue après coup**. Évitez de la glisser sous un lit. Une étagère de placard, loin des dormeurs, lui convient mieux.',
          'Profitez de l’armoire vide pour examiner les taquets, les charnières et le dessus du meuble. Passez l’aspirateur, puis un chiffon clair, et observez ce qu’il rapporte. Si des points noirs s’étalent sur le tissu, suspendez la rotation, même si l’hiver frappe à la porte. Tout remettre en place, puis nous écrire, vaut mieux que de promener dix kilos de textile dans l’escalier. Un traitement des punaises de lit commence bien quand rien n’a voyagé.',
        ],
      },
      {
        t: 'Garde-meuble, camion partagé, maison prête en retard',
        paras: [
          'Les ménages arrivés depuis moins de deux ans sont 154. Tous n’ont pas déménagé d’un seul trait. Un chantier a pris du retard, une vente a glissé, et le mobilier a passé trois mois dans un box. Ce séjour rassure à tort. Un insecte présent dans un [sommier à lattes](/blog/punaises-de-lit-creteil-sommier-lattes) au départ peut y être encore à l’arrivée, affamé et bien vivant.',
          'Au chargement, enveloppez chaque élément de literie séparément, sous film fermé, et inscrivez la chambre d’origine. Au déchargement, **ouvrez les emballages dans une pièce sans lit**. Éclairez les pieds, les renforts et les angles avant l’escalier. Si vous partagez un camion avec une autre famille, demandez que vos matelas voyagent groupés d’un côté. La demande est banale, aucun déménageur ne s’en étonne.',
          'La maison n’est pas prête et vous campez chez des proches ? Gardez des affaires réduites, dans des bacs à couvercle, et laissez les cartons fermés. Les premières semaines dans vos murs, attendez avant d’appuyer les meubles contre les cloisons. Vous aurez ainsi une vue complète si une piqûre survient. Pour un accompagnement, notre société de désinsectisation étudie la situation sur photos, y compris quand la moitié du mobilier est encore sous plastique.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Périgny : six rendez-vous avec votre maison',
    intro: 'Situation type : une maison à étage, un père et deux adolescents une semaine sur deux, un lit poussé dans un angle et un panneau de liège suspect.',
    etapes: [
      { t: 'Vendredi, la trouvaille', x: 'En décrochant une photo, l’aîné découvre trois enveloppes vides. Il les saisit avec un adhésif et nous écrit lui-même.' },
      { t: 'Samedi, la réponse', x: 'Nous identifions l’insecte, demandons un plan de l’étage et envoyons un devis gratuit. Le week-end ne change rien au tarif.' },
      { t: 'Les soirs suivants', x: 'Lit écarté, linge lavé à 60 °C, sol mis en sacs. L’autre foyer inspecte ses couchages et rend compte par message.' },
      { t: 'Le premier passage', x: 'Le panneau est traité, le lit aussi. Froid sur le matelas, vapeur le long des deux murs, puis tour des autres chambres.' },
      { t: 'Le second passage', x: 'De 10 à 15 jours plus tard, les jeunes punaises issues des derniers œufs sont recherchées. Le lit reste au milieu de la pièce.' },
      { t: 'Le retour des photos', x: 'Le liège regagne le mur, à distance de l’oreiller. L’attestation est remise, la garantie d’un an commence.' },
    ],
  },
  choisir: {
    titre: 'Quelle société appeler à Périgny-sur-Yerres pour des punaises de lit ? Six repères concrets',
    intro: 'Loin des grandes avenues, on craint de payer plus cher ou d’attendre davantage. Posez vos questions d’emblée, les réponses vous diront à qui vous parlez.',
    criteres: [
      { t: 'La distance est-elle comptée ?', x: 'Demandez un prix complet, trajet compris, avant d’accepter. Le montant inscrit sur notre devis est celui que vous validez.' },
      { t: 'Le point de départ est-il connu ?', x: '**290 € TTC** pour un studio ou un T1, avec les deux passages. Pour une maison, le devis gratuit suit le nombre de pièces.' },
      { t: 'Le second trajet est-il prévu ?', x: 'Revenir 10 à 15 jours plus tard fait partie du travail. Faites inscrire les deux dates, même au crayon.' },
      { t: 'La personne est-elle certifiée ?', x: 'Le **Certibiocide** vaut en ville comme au village. Un exterminateur habitué à le montrer n’attend pas qu’on insiste.' },
      { t: 'L’aide reste-t-elle joignable ?', x: 'Entre deux visites, un doute se règle par une photo. Vérifiez qu’un numéro répond le soir et le week-end.' },
      { t: 'Que garde-t-on à la fin ?', x: 'Une attestation et une garantie d’un an, écrites. Elles suivent la maison, même si vous la louez ou la vendez.' },
    ],
  },
  faq: [
    { q: 'Le linge séché dehors peut-il ramener des punaises de lit ?', a: 'Non, elles ne vivent ni dans l’herbe ni dans les haies. Un drap étendu au jardin peut accueillir une punaise des bois ou un petit coléoptère, que l’on secoue avant de rentrer. En revanche, le soleil et le vent ne remplacent pas un lavage à 60 °C si le textile provient d’un lit infesté.' },
    { q: 'Comment congeler correctement une peluche ou un livre ?', a: 'Enfermez l’objet dans un sac étanche et peu épais, puis placez-le au fond d’un congélateur réglé à −20 °C. Comptez 72 heures au moins, sans ouvrir la porte à répétition. Laissez ensuite le sac revenir à température ambiante avant de l’ouvrir. Cette méthode convient aux petits objets, pas aux matelas ni aux coussins épais.' },
    { q: 'Que faire si des punaises de lit sont découvertes pendant une séparation ?', a: 'Suspendez le partage de la literie et des sièges rembourrés jusqu’au contrôle. Photographiez les meubles concernés et informez l’autre parent, sans débattre de l’origine. Les deux logements doivent être regardés, surtout si les enfants passent de l’un à l’autre. Des interventions à des dates proches évitent que le problème circule avec les sacs.' },
    { q: 'Des punaises survivent-elles dans un garde-meuble ?', a: 'Oui, un adulte peut rester plusieurs mois sans se nourrir. Un box n’assainit donc ni un sommier ni un canapé. Emballez chaque élément avant le stockage, notez la chambre dont il vient, puis inspectez-le à la sortie dans une pièce sans lit. En cas de trace, laissez l’emballage fermé et demandez conseil avant de l’installer.' },
    { q: 'Mon adolescent refuse que l’on inspecte sa chambre : comment faire ?', a: 'Associez-le au lieu de l’imposer. Montrez-lui une image de l’insecte, fixez une durée courte et confiez-lui la lampe et les photos. Promettez que rien ne sera trié ni lu. Commencez par le lit et le mur qui le touche. S’il a dormi ailleurs récemment, demandez-lui simplement où et quand, pour orienter la recherche.' },
    { q: 'Peut-on venir traiter des punaises de lit à Périgny-sur-Yerres un dimanche ?', a: 'Oui, nous travaillons sept jours sur sept, sans majoration le week-end ni le soir. Envoyez une photo sur WhatsApp ou appelez le 07 68 07 72 19 pour connaître les dates libres. Le prix vous est communiqué par écrit avant le déplacement. Réservez dans le même échange la seconde visite, dix à quinze jours après.' },
  ],
}
export default plus
