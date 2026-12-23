import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94021',
  signes: {
    titre: 'Punaises de lit à Chevilly-Larue : distinguer les vrais indices des faux suspects',
    intro: 'Un éclat de peinture, une graine, un petit coléoptère de placard : une inspection nocturne fabrique vite des fausses pistes. Ces six images permettent de garder les bonnes et d’écarter les autres.',
    items: [
      'Vue de profil, elle a l’épaisseur d’une feuille de carton. Un insecte rond et dur trouvé dans la farine n’en est pas une ; celui qui se cache sous la **latte du milieu**, peut-être.',
      'Ni poux ni psoques : la larve porte déjà la forme de l’adulte. Cherchez-la dans l’ourlet du cache-sommier d’un studio, tout près de l’endroit où repose la tête.',
      'Un œuf mesure un millimètre et tient au support ; un grain de sucre roule sous le doigt. Contrôlez l’arrière d’un miroir ou d’un cadre posé au-dessus du **canapé-lit**.',
      'Une trace d’encre reste noire, celle-ci vire au brun rouge avec de l’eau. Dans une résidence des **Sorbiers**, éclairez aussi l’encadrement de la porte de chambre.',
      'Rougeurs groupées ou isolées, la peau ne donne jamais le nom de l’insecte. Photographiez-les, puis cherchez la preuve dans le lit et non sur votre bras.',
      'Peaux translucides, taches et punaises vivantes dans le même pli : aucune confusion possible. Posez le téléphone, refermez doucement la housse et prévenez le palier.',
    ],
  },
  chiffres: {
    titre: 'Studios en hausse, chambres de passage : le logement chevillais face aux punaises de lit',
    intro: 'En six ans, la petite surface s’est imposée ici comme une façon courante d’habiter. Ajoutez des hôtels et une grande résidence de séjour : voici une commune où l’on arrive seul, avec une valise et un bail.',
    lignes: [
      { i: 'Logements d’une pièce', v: '1 203, soit 14,0 %', x: 'Seulement 444 en 2017. Pour ces occupants, une chambre à part n’existe pas : on traite le lieu de vie complet.' },
      { i: 'Personnes vivant seules', v: '3 780, soit 42,7 % des ménages', x: 'Elles étaient 2 342 six ans plus tôt. Un voisin de confiance peut servir de second avis.' },
      { i: 'Hommes seuls', v: '1 912, soit 21,6 % des ménages', x: 'Un nouveau départ avec un lit prêté ou une banquette d’occasion : le premier meuble mérite le meilleur contrôle.' },
      { i: 'Hôtels au 1er janvier 2026', v: '5 hôtels, 469 chambres', x: 'Trois sont classés deux étoiles, deux en comptent trois. La régularité du contrôle vaut plus que le standing.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 298 places de lit', x: 'Un séjour de plusieurs semaines laisse le temps à un œuf d’éclore avant le départ du client.' },
      { i: 'Autres logements, hors maisons et appartements', v: '598, soit 6,4 %', x: 'Leur nombre était de 233 en 2012. Couloirs et cuisines partagés imposent d’informer tout l’étage.' },
      { i: 'Emménagés depuis cinq à neuf ans', v: '2 167 ménages, soit 25,2 %', x: 'Un peu plus d’un quart des foyers. Le lit d’origine est encore là, avec ses vis que personne n’a resserrées.' },
      { i: 'Locataires', v: '5 079 ménages, soit 59,0 %', x: 'Dont 2 887 en logement HLM loué vide. Le bailleur doit être averti dès le premier indice sérieux.' },
      { i: 'Habitants de 65 à 79 ans', v: '2 284, soit 11,5 %', x: 'L’âge des séjours en groupe et des petits-enfants reçus : une valise part, une autre arrive.' },
    ],
    note: 'Tout provient de l’Insee : recensement 2023, comparé à 2012 ou 2017, puis parc d’hébergement au 1er janvier 2026. Ces données racontent la manière d’occuper les logements ; elles ne permettent pas de calculer un taux d’infestation local. Les ordres de grandeur connus en France sont dans le [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Chevilly-Larue : le bon traitement de Larue à la Saussaie',
    intro: 'La commune se tient de part et d’autre d’un immense marché, et ses logements n’ont rien d’uniforme. Six portraits, six points faibles, et une préparation qui tient en une ligne.',
    lignes: [
      { l: 'Studio d’une personne qui recommence seule', risque: 'Banquette prêtée, matelas posé sur palettes, sacs', methode: '**Neige carbonique** sur l’assise, vapeur sur les palettes', preparer: 'Demander d’où vient chaque meuble rembourré' },
      { l: 'Appartement à la Saussaie', risque: 'Passage de tuyaux, cloison du séjour, fauteuils', methode: 'Protocole **mixte**, inspection au-dessus et au-dessous', preparer: 'Noter les noms des voisins déjà prévenus' },
      { l: 'Pavillon de Larue avec adolescent', risque: 'Chambre encombrée, lit mezzanine, console de jeux', methode: 'Froid sur la literie, vapeur sur la mezzanine', preparer: 'Vider le dessous du lit, sans déplacer les appareils' },
      { l: 'Villa du quartier Bretagne', risque: 'Chambre d’amis, lit gigogne, placard mansardé', methode: '**Vapeur sèche** et contrôle de chaque niveau', preparer: 'Ouvrir le tiroir gigogne, le laisser en place' },
      { l: 'Logement récent aux Meuniers', risque: 'Tête de lit capitonnée, rail de dressing', methode: 'Traitement sans insecticide si le foyer est débutant', preparer: 'Conserver les notices de démontage à portée de main' },
      { l: 'Appartement de résidence au séjour', risque: 'Convertible, kitchenette, matelas d’appoint', methode: 'Froid, puis vérification des logements attenants', preparer: 'Donner la liste des occupants des deux derniers mois' },
    ],
    fin: 'Pour un logement professionnel ou une chambre de fonction, dites-nous simplement qui l’occupe et qui en est responsable. Le devis sera adressé à la bonne personne. Les particuliers trouvent la base de prix, dès 290 € TTC pour un T1, sur notre page [combien coûte un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Chevilly-Larue : sept chapitres pour garder la tête froide',
    intro: 'Entre les recettes trouvées en ligne et les nuits agitées, il devient difficile de trier. Ce guide remet chaque chose à sa place, du nouveau départ en solo jusqu’à la réunion d’escalier.',
    blocs: [
      {
        t: 'Recommencer dans un studio : trois achats utiles, deux à éviter',
        paras: [
          'Une séparation, un premier poste, un retour en ville. On signe pour vingt mètres carrés et l’on a besoin de tout, tout de suite. Les amis proposent une banquette, un oncle un matelas, une annonce une armoire. La générosité remplit vite le studio. Commencez pourtant par les trois objets qui comptent le plus : un cadre de lit neuf et simple, une housse intégrale, une lampe de poche correcte.',
          'Évitez au départ le matelas d’occasion, impossible à ouvrir, et le canapé dont personne ne connaît le parcours. Une table, des chaises en bois ou une étagère métallique s’acceptent plus facilement : elles se contrôlent sous tous les angles. Quand un proche vous prête un meuble, demandez-lui s’il a eu des piqûres dans l’année. La question surprend, puis elle rend service aux deux.',
          'Les palettes empilées sous un matelas font une jolie photo. Elles forment surtout une réserve de fentes en bois brut, au plus près de votre dos. Si vous y tenez, poncez-les, espacez-les et regardez chaque interstice une fois par semaine. Pour comprendre les différentes portes d’entrée de l’insecte, parcourez [comment on attrape des punaises de lit](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Vinaigre, lavande, poudre blanche : le tribunal des remèdes de cuisine',
        paras: [
          'Le vinaigre blanc détartre une bouilloire. Pulvérisé sur un matelas, il mouille l’insecte qu’il touche et laisse les autres au sec, avec une odeur tenace pour le dormeur. La lavande parfume. Les sachets, les bougies et les prises à ultrasons rassurent pendant une soirée. Aucun de ces moyens n’atteint les œufs collés au fond d’un trou de vis.',
          'La terre de diatomée mérite une réponse plus nuancée. Cette poudre peut agir par contact, lentement, dans certaines conditions. Étalée en couche sur la moquette ou le lit, elle se respire et se disperse sans plus grand effet. Avant d’en acheter, lisez [ce que vaut la terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit), et n’en mettez jamais dans une chambre d’enfant de votre propre initiative.',
          'Gardez une question simple pour juger une recette : touche-t-elle l’insecte, ses larves et ses œufs, là où ils se trouvent ? La chaleur d’une machine à 60 °C passe l’examen pour le linge. Le congélateur aussi, à −20 °C pendant 72 heures au moins, pour les petits objets. Le reste de la chambre demande des appareils précis et une main patiente. C’est la raison d’être d’un technicien.',
        ],
      },
      {
        t: 'Un mois en résidence, puis un autre client : le temps joue des deux côtés',
        paras: [
          'Une résidence de 298 places, des missions qui durent quatre ou six semaines : l’occupant n’est ni un touriste ni un locataire à l’année. Il cuisine, il étend son linge, il reçoit un colis. Après trois jours, il cesse de surveiller son lit. Or un œuf éclot en 7 à 15 jours. Ce qui était invisible à l’arrivée peut se remarquer à mi-séjour.',
          'Client, refaites le contrôle du premier soir au bout de deux semaines. Regardez le convertible du salon même si vous dormez dans la chambre, et laissez votre valise fermée entre deux lessives. Le délai entre les deux passages d’un traitement des punaises de lit suit d’ailleurs la même logique. Exploitant, prévoyez une visite d’entretien pendant le séjour et non uniquement à la sortie. Elle s’annonce, dure un quart d’heure, et vaut mieux qu’une découverte le jour du changement.',
          'Si une trace apparaît, organisez le déménagement interne avec soin. L’occupant emporte des vêtements lavés, le reste demeure dans le logement jusqu’à notre passage. Nous vérifions les logements qui se touchent, remettons un écrit et convenons du retour dix à quinze jours après. Les conditions pour une société ou un gestionnaire figurent sur la page [clients professionnels](/professionnels).',
        ],
      },
      {
        t: 'Aux Sorbiers, une réunion d’escalier qui sert à quelque chose',
        paras: [
          'Une affiche froide collée dans le hall provoque des rumeurs. Une rencontre de vingt minutes au pied de l’immeuble en arrête quelques-unes. L’amicale des locataires, le gardien ou une habitante volontaire peut l’organiser. Ouvrez avec une photo agrandie de l’insecte et deux phrases : la propreté n’y est pour rien, et aucune maladie connue n’est transmise selon l’Anses.',
          'Distribuez ensuite les rôles. Une personne recueille les signalements, une autre traduit pour ceux qui en ont besoin, une troisième suit les échanges avec le bailleur. Refusez les déballages sur tel ou tel voisin, et réservez le mot urgence aux situations qui le justifient : un bébé, une personne alitée, une famille qui ne dort plus. Chacun repart avec trois consignes : regarder son lit, ne rien pulvériser dans les parties communes, signaler une absence prévue.',
          'Terminez avec une date, même provisoire. Un groupe qui sait quand on viendra patiente mieux qu’un groupe à qui l’on promet « bientôt ». Après la première visite, un second point très court permet de vérifier les logements manqués. Quand tout le monde connaît la suite, l’odeur d’insecticide du commerce disparaît des couloirs et le travail des techniciens gagne en précision.',
        ],
      },
      {
        t: 'La chambre d’un adolescent : négocier l’accès avant de chercher',
        paras: [
          'Porte fermée, vêtements en strates, lit mezzanine tourné vers l’écran. Dans un pavillon de Larue, c’est parfois la seule pièce que les parents n’ont pas inspectée. Votre enfant sait qu’il se gratte, il n’ose pas le dire ou l’attribue à un short trop serré. Prévenez-le la veille, proposez-lui de tenir la lampe, laissez-lui dix minutes pour ranger ce qui ne vous regarde pas.',
          'La mezzanine cumule des tubes creux, une échelle et un matelas mince posé sur des lattes. Montez-y au lieu de regarder d’en bas. Vérifiez le mur du fond, le câble de la guirlande, la housse du coussin de lecture. Au sol, la chaise de jeu rembourrée passe elle aussi sous la lumière. Un sac de sport oublié depuis juin finit directement en machine.',
          'S’il faut un traitement des punaises de lit, partagez le travail plutôt que la faute. L’adolescent trie, vous lavez, nous traitons. Prévenez avec lui les amis qui ont dormi à la maison ; il choisira mieux les mots. Et gardez-le dans sa chambre les nuits suivantes. Passer deux semaines sur le canapé, console comprise, serait la manière la plus sûre d’inviter l’insecte au salon.',
        ],
      },
      {
        t: 'Seniors en voyage, petits-enfants en visite : les allers et retours heureux',
        paras: [
          'Un club organise cinq jours en bord de mer, les petits-enfants viennent la semaine suivante. Entre les deux, on défait le bagage sur la courtepointe parce que c’est plus confortable pour le dos. Installez plutôt une planche sur la baignoire ou une table pliante dans l’entrée : vous resterez debout et la valise restera loin du lit.',
          'Le lit gigogne sort quatre fois par an. Son tiroir retient la poussière, les mues éventuelles et une chaussette dépareillée. Ouvrez-le deux jours avant la visite, passez l’aspirateur sur les rails, posez un drap blanc. Après le départ des enfants, regardez de nouveau. Le contrôle encadre la fête, il ne la gâche pas.',
          'Une peau mûre réagit parfois à peine, et certains médicaments brouillent les démangeaisons. Fiez-vous donc aux traces plutôt qu’aux boutons. Si vous vivez seul, demandez à votre fille ou à un voisin de soulever le matelas avec vous, sans forcer. Le jour où un traitement des punaises de lit s’impose, votre fille peut recevoir le devis et les consignes à votre place. Nous pouvons aussi examiner une image à distance avant de proposer la moindre visite. Le premier niveau de vérification est décrit dans [savoir si l’on a des punaises](/blog/comment-savoir-si-on-a-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Cartons, cageots, colis : ce qui mérite un soupçon et ce qui n’en mérite pas',
        paras: [
          'Vivre à côté d’un marché de gros nourrit des légendes. Non, une caisse de poireaux n’est pas un nid à punaises de lit : l’insecte se nourrit de sang et cherche un dormeur. Une bête trouvée dans un carton de fruits appartient presque certainement à une autre famille. Photographiez-la avant de vider la cuisine de tout son contenu.',
          'Le colis de vêtements vendu entre particuliers mérite, lui, un peu plus d’attention. Il sort d’une armoire, donc d’une chambre. Ouvrez-le sur une surface claire, mettez le contenu au lavage ou au congélateur, aplatissez le carton et sortez-le. Même prudence avec une valise, un sac à dos, une housse de couette ou un oreiller décoratif.',
          'Pour vos propres cartons, tout dépend de l’endroit où ils dorment. Une boîte glissée sous le lit pendant deux ans devient une annexe du sommier. Rangée au cellier, loin des dormeurs, elle ne risque presque rien, même si elle a voyagé avec vous lors du dernier déménagement. Un traitement des punaises de lit commence donc par un cercle autour du couchage, puis s’élargit selon les preuves. Vous évitez ainsi de laver, trier ou jeter la moitié de la maison sans raison.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un studio de Chevilly-Larue : le calendrier d’une affaire bien menée',
    intro: 'Imaginons un locataire qui vit seul dans un logement d’une pièce depuis quatre mois. Son lit est neuf, la banquette lui a été prêtée. Les points noirs apparaissent sur cette dernière.',
    etapes: [
      { t: 'Soirée du constat', x: 'Il cesse d’utiliser la banquette sans la déplacer. Une photo part vers nous et une autre vers l’ami qui l’avait prêtée.' },
      { t: 'Lendemain', x: 'L’espèce est confirmée. Le montant, dès 290 € TTC pour cette surface, est écrit noir sur blanc et transmis au propriétaire.' },
      { t: 'Les jours d’attente', x: 'Draps et housses à 60 °C, vêtements du dessous de lit en sacs. Les flacons de vinaigre restent dans le placard de la cuisine.' },
      { t: 'Premier passage', x: 'La banquette est ouverte, traitée au froid ; le lit et les plinthes sont contrôlés, puis passés à la vapeur là où c’est utile.' },
      { t: 'Second passage', x: 'Compris dans le devis, il tombe dix à quinze jours après. Le technicien revient avec la liste des cachettes de la première visite.' },
      { t: 'Après', x: 'Attestation envoyée, ami prévenu, meuble conservé ou rendu en connaissance de cause. La garantie accompagne le studio pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Trouver le bon spécialiste des punaises de lit à Chevilly-Larue : six filtres',
    intro: 'Vous n’avez pas à devenir expert pour reconnaître un travail sérieux. Il suffit de poser des questions précises à la société de désinsectisation, puis de vérifier que les réponses arrivent par écrit.',
    criteres: [
      { t: 'La preuve avant le traitement', x: 'Un professionnel cherche l’insecte ou ses traces. S’il n’y a rien, il doit pouvoir vous l’annoncer et vous éviter une dépense.' },
      { t: 'Un prix qui arrive avant lui', x: 'Le montant est fixé avant le déplacement. Gratuit, notre devis indique la surface, les deux visites et les techniques prévues.' },
      { t: 'Une réponse sur les produits', x: 'Quel insecticide, dans quelles fentes, avec quel temps d’absence ? Un exterminateur titulaire du **Certibiocide** répond sans éluder.' },
      { t: 'Une solution sans insecticide', x: 'Froid et vapeur doivent être envisagés pour la literie. Si ce n’est pas adapté, demandez pourquoi : la raison doit être claire.' },
      { t: 'Une place pour les voisins', x: 'En étage, le compte rendu doit nommer les logements à contrôler par leur position. Le bailleur peut alors agir vite.' },
      { t: 'Un engagement après la visite', x: 'Garantie d’un an, conditions lisibles, attestation datée. Conservez le tout avec votre assurance habitation et votre bail.' },
    ],
  },
  faq: [
    { q: 'Le vinaigre blanc tue-t-il les punaises de lit ?', a: 'Pas de façon fiable. Il n’atteint ni les œufs ni les insectes enfoncés dans les fentes, et il peut tacher un matelas. Réservez-le au ménage. Lavez les textiles à 60 °C, fermez les sacs et faites confirmer l’espèce sur photo. La vapeur sèche professionnelle n’a rien à voir avec un pulvérisateur d’eau vinaigrée.' },
    { q: 'Peut-on rendre un meuble infesté à la personne qui l’a prêté ?', a: 'Pas avant de l’avoir prévenue et d’avoir fait traiter le meuble. Le transporter tout de suite pourrait contaminer votre escalier, le véhicule et son logement. Envoyez-lui les photos, demandez si elle a remarqué des signes et décidez ensemble. Une fois les deux passages effectués, le meuble peut être rendu ou gardé après un dernier contrôle.' },
    { q: 'Une punaise de lit peut-elle vivre dans les fruits, les légumes ou la farine ?', a: 'Non, elle se nourrit uniquement de sang. Un insecte trouvé dans des denrées appartient à une autre espèce et demande un tri du placard, pas un traitement du lit. Conservez-le sous un ruban adhésif et prenez une photo nette. Nous vous dirons si une intervention se justifie, et pour quel nuisible.' },
    { q: 'Dois-je prévenir la résidence hôtelière si je vois un seul insecte ?', a: 'Oui, immédiatement et avec une photo. Une punaise isolée peut venir d’un bagage, mais aussi annoncer un foyer dans la chambre ou à côté. Demandez un changement de logement, n’emportez que des affaires propres et gardez une trace écrite de l’échange. Surveillez ensuite votre domicile pendant un mois environ.' },
    { q: 'Mon adolescent refuse que l’on entre dans sa chambre : que faire le jour du traitement ?', a: 'Expliquez-lui le déroulé et laissez-le mettre à l’abri ses affaires personnelles. Le technicien examine le lit, les plinthes, les rideaux et les meubles rembourrés, pas les carnets. Il peut rester présent pour l’inspection s’il le souhaite. Traiter toutes les pièces sauf celle-là ferait courir un vrai risque de retour.' },
    { q: 'Les punaises de lit sont-elles plus actives quand le logement est très chauffé ?', a: 'Elles se développent plus vite dans une chaleur modérée : comptez environ un mois de l’œuf à l’adulte entre 21 et 27 °C. Baisser le thermostat ne les élimine pas pour autant, et surchauffer la pièce non plus. Gardez une température normale, laissez le lit accessible et faites intervenir un professionnel dès la confirmation.' },
  ],
}
export default plus
