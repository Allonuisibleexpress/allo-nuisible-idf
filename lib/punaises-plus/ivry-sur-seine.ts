import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94041',
  signes: {
    titre: 'Traces de punaises de lit à Ivry-sur-Seine : l’inspection d’une petite surface en six points',
    intro: 'Dans une pièce unique, tout se touche : lit, bureau, penderie, cuisine. Bonne nouvelle, l’inspection va plus vite. Placez-vous au pied du lit et progressez dans l’ordre des photos.',
    items: [
      'La punaise adulte se plaque contre les surfaces rugueuses. Dans un studio d’**Ivry-Port**, regardez le dos du panneau qui sépare le lit du bureau, puis le dessous de la tablette rabattable.',
      'Trop petites pour être vues debout, elles demandent de se mettre à genoux. Passez un ruban collant le long du matelas : ce qu’il ramène se regarde ensuite au calme.',
      'Des virgules d’un blanc laiteux, coincées dans le velours d’une chaise ou le bord d’une moquette. Un œuf éclos reste en place, vide et transparent.',
      'Un nuage de points sur le mur, juste au-dessus de la tête de lit, là où l’on voit d’abord une saleté de peinture. Ce sont les abords immédiats de la cachette.',
      'On les confond avec l’eczéma, l’urticaire ou les moustiques. Une photo quotidienne, prise au même endroit, aide votre médecin comme notre technicien.',
      'Un foyer installé contient des insectes serrés les uns contre les autres. Dans un canapé-lit ivryen, il se loge en général à la charnière, là où l’assise se plie.',
    ],
  },
  chiffres: {
    titre: 'Ivry-sur-Seine, ville de studios : dix chiffres pour comprendre le terrain des punaises de lit',
    intro: 'Aucune donnée ne résume Ivry mieux que celle-ci : un ménage sur deux compte une seule personne. Le reste du portrait se lit ligne par ligne.',
    lignes: [
      { i: 'Ménages d’une personne', v: '15 661, soit 50,0 %', x: 'Un dormeur par logement, qui doit repérer, décider et préparer sans aide. Une liste brève lui est plus utile qu’un long guide.' },
      { i: 'Logements d’une pièce', v: '6 738, soit 21,8 %', x: 'Leur nombre a doublé depuis 2012, année où l’on en comptait 3 316. Le traitement des punaises de lit y couvre toute la surface en une séance.' },
      { i: 'Résidences de tourisme et assimilées', v: '6 établissements, 1 905 places', x: 'Des séjours de quelques nuits à plusieurs mois dans des chambres identiques : la méthode doit pouvoir se répéter.' },
      { i: 'Hôtels', v: '7 établissements, 765 chambres', x: 'Un contrôle de la tête de lit par la gouvernante, noté sur sa feuille d’étage, coûte moins qu’une chambre fermée.' },
      { i: 'Arrivés depuis moins de deux ans', v: '4 972 ménages, soit 16,1 %', x: 'Des baux courts et des meubles achetés vite, dans les jours qui suivent la remise des clés.' },
      { i: 'Locataires', v: '22 384 ménages, soit 72,4 %', x: 'Un rapport d’entrée soigné évite la question la plus épineuse : la punaise était-elle là avant vous ?' },
      { i: 'Habitants de 15 à 24 ans', v: '11 333 en 2023, 7 909 en 2012', x: 'La jeunesse gagne du terrain, avec ses sacs de week-end, ses soirées et ses lits prêtés.' },
      { i: 'Logements achevés de 2006 à 2020', v: '5 841, soit 19,8 %', x: 'Cloisons droites et sols souples : le mobilier devient l’abri principal, et la recherche s’y concentre.' },
      { i: 'Résidences secondaires et occasionnelles', v: '1 494, contre 633 en 2012', x: 'Un logement prêté, un pied-à-terre de travail : qui vérifie le lit entre deux occupants ?' },
      { i: 'Maisons', v: '1 879, soit 5,4 %', x: 'Elles sont rares, à peine une sur vingt logements. On y inspecte aussi la cave et la pièce donnant sur cour.' },
    ],
    note: 'Toutes ces valeurs proviennent de l’Insee : recensement 2023, capacité d’hébergement au 1er janvier 2026. Elles éclairent le mode de vie des Ivryens et non l’état de leur literie. Les estimations concernant l’insecte lui-même sont nationales ; vous les trouverez, sources à l’appui, dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Ivry-sur-Seine : le bon protocole, du logement étoilé à la chambre meublée',
    intro: 'Peu de villes réunissent des formes de logement aussi différentes. Trouvez la vôtre, puis lisez la ligne de gauche à droite.',
    lignes: [
      { l: 'Studio en résidence avec services', risque: 'Lit fixé au mur, panneau de tête vissé', methode: '**Cryogénie** du couchage, vapeur derrière le panneau', preparer: 'Prévenir l’accueil, laisser l’accès au mobilier fixe' },
      { l: 'Appartement en étoile du centre-ville', risque: 'Angles aigus, placards sur mesure, porte de terrasse', methode: 'Vapeur dans les angles, insecticide aux jonctions', preparer: 'Vider les placards d’angle, dégager les pointes' },
      { l: 'Deux-pièces dans un immeuble de l’Insurrection', risque: 'Boiseries, cloison avec l’appartement voisin', methode: '**Vapeur sèche**, puis contrôle des murs mitoyens', preparer: 'Avertir le bailleur, noter les voisins d’accord' },
      { l: 'Logement d’une personne âgée', risque: 'Lit médicalisé, fauteuil releveur, coussins', methode: 'Froid et vapeur, sans insecticide autour d’elle', preparer: 'Prévoir la présence d’un proche ou d’une aide' },
      { l: 'Neuf à Ivry Confluences', risque: 'Canapé d’occasion, lit à tiroirs', methode: 'Neige carbonique ciblée sur le meuble en cause', preparer: 'Isoler le meuble sans le sortir' },
      { l: 'Petite maison du plateau', risque: 'Chambre à l’étage, cave avec matelas remisé', methode: 'Inspection complète, protocole **mixte** si besoin', preparer: 'Éclairer la cave et en libérer l’accès' },
    ],
    fin: 'Un studio ou un T1 se traite dès 290 € TTC ; au-delà, le prix dépend des pièces, du mobilier et de l’étendue, et le devis reste gratuit. Décrivez votre logement en trois photos, puis comparez avec [notre page tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Studios, terrasses et baux courts : le guide ivryen contre les punaises de lit',
    intro: 'On arrive, on repart, on prête ses clés, on achète un canapé un mardi soir. La mobilité fait le charme d’Ivry et facilite aussi la vie de l’insecte. Voici comment reprendre l’avantage.',
    blocs: [
      {
        t: 'Vivre, travailler et dormir dans vingt mètres carrés',
        paras: [
          'Dans un studio, le lit sert de canapé, de table de télétravail et de vestiaire. Le sac à dos rentre du métro et atterrit sur la couette. Sans agrandir la pièce, on peut y tracer une frontière. Choisissez un angle près de la porte : un crochet, un tapis lavable, une boîte à chaussures. Tout ce qui vient de dehors s’arrête là. Le soir, l’ordinateur se pose sur une table, jamais sur l’oreiller.',
          'De l’autre côté de la frontière, simplifiez le lit. Un jeté qui traîne par terre, une guirlande agrafée au mur, une étagère bricolée au-dessus de l’oreiller : mieux vaut les retirer si vous voulez surveiller sans effort. Gardez **une seule rangée d’objets** à portée de main, et essuyez-la quand vous changez les draps.',
          'Cette simplicité a un second avantage. Le jour où il faut faire appel à un exterminateur, il n’y a ni montagne d’affaires à déplacer, ni recoin inaccessible. Une séance permet de traiter l’ensemble, une autre suit dix à quinze jours plus tard. Vous n’avez pas besoin d’être logé ailleurs entre les deux ; demandez simplement quand la pièce pourra être réoccupée.',
        ],
      },
      {
        t: 'Résidences et meublés de quelques mois : le lit appartient à tout le monde',
        paras: [
          'Avec 1 905 places en résidence de tourisme ou assimilée, Ivry accueille des stagiaires, des consultants, des familles entre deux logements. Chacun dort une semaine ou un semestre dans un lit que d’autres utiliseront. Le jour de votre arrivée, prenez dix minutes avant de défaire vos bagages : soulevez l’angle du matelas, éclairez derrière le panneau de tête, ouvrez le tiroir du dessous. Posez la valise dans la douche en attendant, c’est la surface la plus facile à surveiller.',
          'Si vous trouvez quelque chose, ne changez pas de chambre avec vos valises ouvertes. Fermez-les, photographiez la trace, descendez à l’accueil. Demandez une chambre **qui ne soit pas mitoyenne**, ni au-dessus ni au-dessous. Un gestionnaire sérieux vous en remerciera : il pourra bloquer le bon logement au lieu de laisser l’insecte se promener avec vous.',
          'Gestionnaires, un carnet par étage change tout. Numéro de chambre, date du contrôle, initiales : la même fiche sert au ménage, à la maintenance et à l’entreprise qui intervient. Nous pouvons traiter une chambre et vérifier ses voisines pendant la même visite, puis fournir une attestation par logement. Les séjours longs méritent un contrôle à mi-parcours, avec l’accord de l’occupant. Nos solutions sont décrites sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Meubler un appartement en étoile : les angles ne pardonnent pas',
        paras: [
          'Dans les immeubles en étoile du centre-ville, les murs ne se rencontrent pas toujours à angle droit. Un lit rectangulaire y laisse alors un triangle vide derrière lui. On y glisse un carton, puis un ventilateur, puis plus rien n’en ressort. Ce petit triangle est le premier endroit à éclairer quand une piqûre apparaît.',
          'Placez le lit **en île** plutôt qu’en coin, même si la pièce paraît plus petite. Vous gagnez un passage de chaque côté et une vue sur les quatre pieds. Pour les placards construits sur mesure, démontez une fois la plinthe basse : son dos est brut, chaud et tranquille. Refixez-la avec des vis visibles, vous pourrez la rouvrir en deux minutes.',
          'Les terrasses plantées, elles, ne sont pas en cause. Une punaise verte sur une feuille de vigne n’a rien à voir avec celle des lits. En revanche, un matelas de bain de soleil rentré chaque hiver sous le lit mérite un contrôle, coutures comprises. Et si plusieurs voisins sont touchés, les murs partagés en biais demandent un repérage commun, plan en main.',
        ],
      },
      {
        t: 'Acheter un canapé à un inconnu : les bonnes questions avant le rendez-vous',
        paras: [
          'L’annonce est tentante, les photos sont floues, le vendeur habite à trois arrêts. Demandez d’abord **une photo du dessous**. Celui qui accepte vous fait gagner du temps, celui qui refuse aussi. Demandez ensuite pourquoi il s’en sépare, s’il vient d’une chambre ou d’un salon, et s’il a été stocké dans une cave partagée. Trois réponses précises valent mieux que dix étoiles sur un profil.',
          'Sur place, apportez votre lampe et une vieille carte de transport. Retournez les coussins, ouvrez les fermetures éclair, passez la carte entre l’assise et l’accoudoir. Dépliez le couchage jusqu’au bout, car la charnière ne se voit qu’à ce moment. Un tissu taché se nettoie ; une rangée de points noirs sur la toile de fond met fin à la visite.',
          'Si vous l’avez déjà ramené et que le doute vient après coup, laissez-le près de la porte, à distance du lit, et ne vous y allongez pas. Appelez-nous avec les photos. Il arrive qu’un seul meuble soit concerné et que la neige carbonique règle l’affaire sans toucher au reste du logement. Gardez le nom du vendeur : il a sans doute besoin de l’information. Les points à inspecter sont montrés dans [punaises de lit et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'Aidants : organiser la maison d’un parent quand on habite loin',
        paras: [
          'Votre mère vit à Ivry, vous à une heure de train. Au téléphone, elle parle de démangeaisons, puis change de sujet. Déléguez un premier regard à la personne qui passe déjà chez elle : infirmière, aide à domicile, voisin. Demandez trois photos précises, le bord du matelas, l’assise du fauteuil, le sol sous la table de nuit. Vous saurez en cinq minutes s’il faut venir.',
          'Nommez ensuite **un seul responsable** de la préparation. Trop d’aidants pleins de bonne volonté vident les armoires en désordre et emportent du linge chez eux. La même bonne volonté, mieux répartie, rend de vrais services. Le responsable tient les clés, le calendrier et la liste. Il nous signale l’oxygène, la barrière de lit, le matelas à air, tout appareil que l’on ne peut ni mouiller ni débrancher. S’il habite loin lui aussi, un double des clés chez le gardien évite un rendez-vous manqué.',
          'Le jour de la visite, une présence familière compte autant que la technique. Prévoyez un fauteuil déjà contrôlé, un thé, une explication courte : « quelqu’un va soigner le lit ». Nous avons raconté une [intervention chez une dame âgée d’Ivry](/blog/punaises-de-lit-ivry-sur-seine-personne-agee), menée sans insecticide. Elle montre ce qu’il est possible de faire quand l’infestation est ancienne et la personne fragile.',
        ],
      },
      {
        t: 'Rendre son logement : quitter Ivry sans laisser de passager',
        paras: [
          'On soigne l’état des lieux d’entrée et l’on bâcle celui de sortie. Pourtant, un locataire qui part avec un doute a tout intérêt à le lever. S’il se tait, il emporte l’insecte et laisse au suivant une chambre à problème. S’il parle à temps, le propriétaire peut intervenir dans un **logement vide**, la situation la plus simple qui soit.',
          'Trois semaines avant le départ, contrôlez le lit et les meubles que vous emportez. Emballez séparément ce qui se trouvait dans la chambre, avec une croix sur le carton. À l’arrivée, ces boîtes s’ouvrent en dernier. Ce simple marquage vous dira, si une piqûre survient, d’où elle peut venir et ce qu’il reste à vérifier. Donnez également votre nouvelle adresse au propriétaire : si le locataire suivant trouve quelque chose, vous serez averti.',
          'Laissez les plinthes visibles et les trous de cheville rebouchés, prenez des photos datées, joignez l’attestation si un traitement des punaises de lit a eu lieu. Vous partez avec un dossier net, le propriétaire reloue plus tranquillement. En cas de désaccord sur l’origine des insectes, relisez [qui paie en location](/blog/nuisibles-location-copropriete-qui-paie) avant d’échanger des courriers fâchés.',
        ],
      },
      {
        t: 'Prêter ses clés pour les vacances : hospitalité à distance',
        paras: [
          'Un ami de passage, un échange d’appartements, une collègue qui garde le chat. Ivry est bien placée, et votre studio vide rend service. Avant de partir, préparez le lit **comme une chambre d’hôtel** : drap blanc, protège-matelas propre, rien dessous. Prenez deux photos des coutures. Elles serviront de référence à votre retour. Retirez aussi vos propres vêtements de la penderie voisine, pour ne pas mélanger les affaires.',
          'Laissez une feuille sur la table, avec le numéro du gardien et cette phrase simple : « si vous êtes piqué, dites-le-moi, je ne me fâcherai pas ». Un invité gêné se tait par politesse, et vous découvrez l’affaire trop tard. Un message envoyé dès le deuxième matin vous laisse au contraire le temps d’agir.',
          'Au retour, inversez l’ordre habituel. On vérifie d’abord le lit, puis on défait sa propre valise, dans la salle d’eau ou près de la porte. Vous saurez ainsi distinguer ce qui était là de ce que vous rapportez. Pour vos séjours à l’hôtel ou chez l’habitant, gardez sous la main [les réflexes à avoir sur place](/blog/punaises-de-lit-hotel-que-faire).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un studio d’Ivry-sur-Seine : combien d’étapes entre l’alerte et la tranquillité ?',
    intro: 'Cas type : un studio de vingt-deux mètres carrés, une locataire de vingt-six ans, un canapé-lit acheté d’occasion et des boutons depuis une semaine.',
    etapes: [
      { t: 'Étape 1, le doute levé', x: 'Elle déplie le canapé, filme la charnière et nous envoie la vidéo. L’insecte apparaît à la douzième seconde : c’est confirmé.' },
      { t: 'Étape 2, le prix connu', x: 'Pour un studio, le tarif de 290 € TTC comprend les deux passages. Elle prévient son propriétaire avant de valider, photos à l’appui.' },
      { t: 'Étape 3, le studio prêt', x: 'Les vêtements de la penderie voisine passent en sacs, les draps à 60 °C. L’ordinateur et les plantes restent où ils sont.' },
      { t: 'Étape 4, le premier traitement', x: 'Le mécanisme du canapé est traité au froid, puis les plinthes, la penderie et le dos du bureau. Tout le studio est vu dans la même séance.' },
      { t: 'Étape 5, la vérification', x: 'Le technicien revient au bout de dix à quinze jours. Il rouvre la charnière et traite les larves écloses depuis sa première visite.' },
      { t: 'Étape 6, l’année couverte', x: 'Elle reçoit une attestation, en remet une copie au propriétaire et garde l’original. La garantie s’applique pendant un an dans le logement traité.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise choisir contre les punaises de lit à Ivry-sur-Seine : les points non négociables',
    intro: 'Quand on vit seul et que l’on dort mal, on signe vite. Gardez cette liste près du téléphone et cochez avant de dire oui.',
    criteres: [
      { t: 'Aucun paiement sans devis', x: 'Refusez l’acompte réclamé par message. Un devis nominatif précise l’adresse, les pièces, le prix et ce qu’il comprend, soit **290 € TTC** chez nous pour un studio.' },
      { t: 'Une identité vérifiable', x: 'Nom de la société, coordonnées, numéro d’immatriculation : ces mentions doivent figurer sur le papier, et pas seulement sur une affichette.' },
      { t: 'Un certificat à jour', x: 'La société de désinsectisation qui emploie des biocides professionnels fait travailler des titulaires du **Certibiocide**. Demandez à le voir.' },
      { t: 'Une solution pour les personnes fragiles', x: 'Grossesse, grand âge, maladie respiratoire : on doit vous proposer le froid ou la vapeur, et vous dire où leurs limites se trouvent.' },
      { t: 'Deux visites au même prix', x: 'La seconde fait partie du travail, au même titre que l’inspection. Assurez-vous qu’elle ne figure pas en option.' },
      { t: 'Une réponse après la facture', x: 'Qui rappeler en mars si un insecte réapparaît ? La garantie d’un an doit comporter un numéro et des conditions lisibles.' },
    ],
  },
  faq: [
    { q: 'Mon propriétaire peut-il garder le dépôt de garantie à cause des punaises ?', a: 'Pas automatiquement : il doit justifier toute retenue. Conservez l’état des lieux d’entrée, vos signalements datés et l’attestation de traitement. Ces pièces montrent que vous avez agi. En cas de litige, l’association départementale d’information sur le logement ou la commission de conciliation peut vous renseigner sur la marche à suivre.' },
    { q: 'Un matelas en mousse roulé sous vide peut-il contenir des punaises ?', a: 'Neuf et livré dans son emballage intact, c’est très improbable. Le risque vient plutôt d’un produit reconditionné, d’un retour client ou d’un camion partagé. Vérifiez l’étiquette et l’état du film. Avant de le poser sur votre ancien sommier, inspectez ce dernier : c’est lui qui contaminerait le matelas neuf.' },
    { q: 'Puis-je faire traiter mon studio d’Ivry pendant que je travaille ?', a: 'Oui, si une personne de confiance ouvre et si la préparation est faite. Nous vous envoyons des photos des foyers et un compte rendu. Votre présence reste utile lors du premier traitement des punaises de lit, car vos indications orientent l’inspection. Un créneau le soir ou le samedi, sans supplément, permet en général de tout concilier.' },
    { q: 'Le chat ou le chien peut-il rester dans le studio ?', a: 'Mieux vaut le confier à un proche pendant l’intervention, surtout dans une petite surface. Avec le froid ou la vapeur, il revient dès que nous avons terminé et que le sol est sec. Si un insecticide est appliqué, il attend la fin de l’aération, comme vous. Signalez aussi un aquarium ou une cage.' },
    { q: 'Une résidence hôtelière doit-elle me rembourser mes affaires ?', a: 'Cela dépend de votre contrat et des preuves réunies. Signalez la présence d’insectes par écrit dès leur découverte, gardez les photos et la réponse de l’accueil. N’abandonnez pas vos vêtements : lavés à 60 °C, ils se récupèrent. Une association de consommateurs pourra vous aider si le dialogue n’aboutit pas.' },
    { q: 'Comment savoir si ma situation relève de l’urgence ?', a: 'Posez-vous trois questions : une personne fragile dort-elle ici, voyez-vous des insectes en pleine lumière, le sommeil est-il perdu depuis plusieurs nuits ? Un seul oui suffit pour nous appeler sans attendre, même un dimanche. Le traitement des punaises de lit garde ensuite le même déroulement, avec deux passages espacés. Décrivez aussi l’âge des occupants et les traitements médicaux en cours : nous choisissons la méthode en conséquence.' },
  ],
}
export default plus
