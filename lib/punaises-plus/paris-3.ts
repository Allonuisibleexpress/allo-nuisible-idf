import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75103',
  signes: {
    titre: 'Haut Marais, Paris 3e : les six visages des punaises de lit, du futon au lit de famille',
    intro: 'Tomettes, poutres, verrières, tapis berbères : le décor du 3e offre mille façons de rater un insecte brun sur fond brun. Servez-vous de ces images comme d’un nuancier.',
    items: [
      'Sa couleur rappelle la tomette cirée, ce qui la rend presque invisible au sol. Cherchez-la plutôt en hauteur, le long du **cadre de lit**, où elle se détache.',
      'Elles changent de peau cinq fois avant l’âge adulte. Ces dépouilles translucides s’accumulent dans les plis d’un **futon** ou sous un matelas posé au sol.',
      'Imaginez des grains de semoule rangés par une main patiente. Dans un **ancien atelier**, retournez la palette ou l’estrade qui porte la literie : le bois brut les retient.',
      'Passez un coton mouillé : la marque s’étale en brun rouille. La poussière noire des vieux planchers, elle, s’en va sans couler.',
      'Un mollet le lundi, l’avant-bras le jeudi : c’est le rythme qui parle, pas la forme. Notez sur quel côté du lit vous dormiez.',
      'Un angle du sommier, une grappe d’insectes, un tapis de mues. Le reste de la pièce peut encore être propre : ne secouez rien.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Paris 3e : neuf repères de l’Insee sur ceux qui restent et ceux qui passent',
    intro: 'Le 3e fait cohabiter deux vitesses. Des habitants installés depuis des décennies croisent dans l’escalier des locataires de trois nuits. Les données officielles montrent la profondeur de cet écart.',
    lignes: [
      { i: 'Ménages présents depuis dix ans ou plus', v: '7 699, soit 40,0 %', x: 'La mémoire de l’immeuble. Ces voisins-là savent quel appartement a déjà été traité et lequel change de mains.' },
      { i: 'Résidences secondaires et occasionnelles', v: '4 583 en 2023, contre 2 939 en 2012', x: 'Plus de mille six cents logements supplémentaires en onze ans, avec des lits utilisés par intermittence.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,6 ans', x: 'Plus du double de celle des locataires, 8,7 ans. Un matelas acheté à l’installation a parfois vu passer toute une vie.' },
      { i: 'Habitants de 65 à 79 ans', v: '3 889, contre 3 367 en 2012', x: 'La population vieillit sur place. Un lit bas ou très chargé se contrôle moins bien : proposez votre aide.' },
      { i: 'Habitants de 15 à 24 ans', v: '4 365, soit 13,6 %', x: 'Étudiants et premiers emplois, logés dans les petites surfaces et habitués aux lits de fortune.' },
      { i: 'Logements d’une ou deux pièces', v: '5 516 et 6 378', x: 'Soit plus de six résidences principales sur dix : peu de portes à fermer entre le lit et le reste.' },
      { i: 'Logements achevés avant 1919', v: '13 132, soit 68,2 %', x: 'Une cour pavée, un escalier de bois, des planchers qui ont joué. Chaque fente d’un millimètre compte.' },
      { i: 'Logements achevés de 1971 à 1990', v: '1 608, soit 8,4 %', x: 'Des immeubles plus rectilignes, avec gaines verticales : la recherche se fait alors d’un étage à l’autre.' },
      { i: 'Hôtels au 1er janvier 2026', v: '35 hôtels, 1 182 chambres', x: 'Un peu plus de trente chambres par établissement en moyenne : en fermer une se ressent aussitôt sur le planning.' },
    ],
    note: 'Origine des valeurs : Insee, recensement 2023 (logements, ménages, âges) et enquête sur le parc hôtelier au 1er janvier 2026. Elles servent à comprendre un quartier, pas à classer les immeubles touchés. Les ordres de grandeur nationaux se trouvent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel traitement contre les punaises de lit selon votre adresse dans le 3e ?',
    intro: 'Entre la rue de Bretagne et Sainte-Avoie, le bâti change à chaque porche. Six cas, avec la priorité à donner et le travail à faire avant notre arrivée.',
    lignes: [
      { l: 'Loft ouvert près du Carreau du Temple', risque: 'Lit sur estrade, grand canapé, rideau de séparation', methode: '**Froid** sur les assises, **vapeur** sur l’estrade', preparer: 'Ne pas déplacer le canapé, dégager un couloir de passage' },
      { l: 'Appartement taillé dans un hôtel particulier', risque: 'Cloison ajoutée, porte murée, lambris bas', methode: 'Vapeur sèche dans les joints, froid sur la literie', preparer: 'Retrouver le plan de vente et signaler les travaux passés' },
      { l: 'Meublé loué à la semaine, rue de Bretagne', risque: 'Placard à linge, surmatelas, porte-valise', methode: '**Cryogénie** entre deux séjours, contrôle du linge stocké', preparer: 'Retirer du planning les nuits qui suivent' },
      { l: 'Chambre d’étudiant vers les Arts-et-Métiers', risque: 'Futon, matelas au sol, étagère de récupération', methode: 'Neige carbonique, puis vapeur au bas des murs', preparer: 'Relever le matelas contre une chaise, pas contre le mur' },
      { l: 'Quatre-pièces au bord du square du Temple', risque: 'Chambre des parents, bureau avec lit d’appoint', methode: 'Traitement des chambres atteintes, inspection des autres', preparer: 'Trier les armoires par personne, sacs étiquetés' },
      { l: 'Logement en arrière-boutique', risque: 'Lit derrière une réserve, cartons, portants', methode: 'Protocole **mixte**, limité à la partie habitée', preparer: 'Écarter le stock d’un mètre, fermer les cartons' },
    ],
    fin: 'Pour un studio ou un T1, le traitement des punaises de lit est à 290 € TTC au départ, visite de contrôle comprise. Un loft se chiffre moins au mètre carré qu’au nombre de couchages et d’assises rembourrées : photographiez-les tous. Notre page [tarifs](/tarifs/punaises-de-lit) donne la logique de calcul.',
  },
  guide: {
    titre: 'Guide du 3e contre les punaises de lit : recevoir, louer, chiner et vieillir dans le Marais',
    intro: 'Le quartier vit portes ouvertes. On y donne des dîners, on y loue une chambre, on y travaille derrière sa vitrine. Sept situations où un peu d’attention remplace une longue bataille.',
    blocs: [
      {
        t: 'Vingt-cinq manteaux sur le lit : recevoir sans inquiétude',
        paras: [
          'L’entrée fait deux mètres carrés, la patère porte déjà trois vestes. Alors on dit : « Pose ça dans la chambre. » À vingt-deux heures, le lit a disparu sous la laine, les sacs et les écharpes. C’est chaleureux, et c’est la seule circonstance de l’année où des vêtements venus de vingt-cinq chambres différentes passent la soirée ensemble sur votre couette.',
          'Le risque reste faible : une punaise préfère son sommier à une doublure. Il s’annule presque si l’on déplace le tas. Louez ou empruntez un portant, tendez une corde dans la salle de bains, réquisitionnez la baignoire. À défaut, couvrez le lit d’**un drap blanc que vous retirerez en le repliant sur lui-même** et qui partira droit dans la machine.',
          'Vous êtes l’invité, et vous avez des punaises chez vous ? Dites-le à vos hôtes, ou restez chez vous jusqu’au second passage. Si vous venez, portez des vêtements sortis du sèche-linge, laissez le sac au vestiaire de l’entrée et refusez poliment le canapé pour la nuit. Quant au taxi du retour, gardez votre manteau sur les genoux. Vos amis se souviendront de votre franchise bien plus longtemps que de votre gêne.',
        ],
      },
      {
        t: 'Le placard à linge du loueur, angle mort des meublés',
        paras: [
          'Vous louez un deux-pièces du côté des Enfants-Rouges, et vous contrôlez le matelas à chaque départ. Bien. Et le placard fermé à clé, au bout du couloir, où dorment les couettes de rechange, les oreillers supplémentaires, le surmatelas acheté pour un client exigeant ? Personne ne l’ouvre avec une lampe. Or le linge y revient, propre ou presque, à dix centimètres d’un oreiller jamais lavé.',
          'Séparez trois familles dans trois bacs fermés : ce qui sort de machine, ce qui attend d’être lavé, ce qui ne se lave pas. **Le troisième bac est celui des ennuis.** Remplacez les oreillers à garnissage fragile par des modèles qui supportent 60 °C, et supprimez les plaids décoratifs que chacun touche et que nul n’emporte à la laverie.',
          'Donnez aussi une consigne claire à la personne qui prépare le logement. Deux heures de ménage ne permettent pas une inspection ; cinq minutes ciblées, si. Elle regarde la tête de lit, le mécanisme du canapé, l’intérieur du placard. Elle envoie une photo datée. Au premier signalement, vous saurez entre quels voyageurs situer l’arrivée. Notre article sur les [locations de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) prolonge ces conseils.',
        ],
      },
      {
        t: 'Un hôtel particulier devenu douze logements : retrouver ses vrais voisins',
        paras: [
          'Au XVIIe siècle, la demeure n’avait qu’une famille. Depuis, on a monté des cloisons, bouché des portes, coupé un salon en deux. Votre chambre et celle de l’appartement 7 formaient peut-être une seule pièce, avec un même parquet qui court sous la séparation. Sur le papier, vous n’avez aucun voisin de ce côté. Sous vos pieds, si.',
          'Cette géographie cachée explique des surprises. On traite le palier, on oublie le logement de l’aile opposée, et l’insecte revient par une plinthe. Avant l’intervention, cherchez le règlement de copropriété, l’ancien plan de vente, ou l’habitant qui a connu les travaux. Frappez au mur : **un son creux au ras du sol trahit une ouverture condamnée**.',
          'Le syndic y gagne aussi. Une carte des communications réelles entre les lots lui évite de faire inspecter douze appartements quand trois suffisent. Transmettez-lui vos observations et proposez une date commune. Quant aux lambris et aux portes à petits carreaux, ils ne demandent pas à être déposés : la [chaleur sèche](/blog/vapeur-seche-punaises-de-lit) entre par le joint, le froid agit en surface. Dites-nous seulement ce qui a déjà été restauré. Et si votre porte d’entrée donne sur une galerie commune, regardez aussi le banc ou le coffre que chacun y dépose « provisoirement » : un meuble garni oublié là depuis dix ans mérite la même lampe que votre lit.',
        ],
      },
      {
        t: 'Dormir au ras du sol : futon, tatami, matelas sur palette',
        paras: [
          'Un matelas posé à même le plancher, une lampe, trois livres : le décor plaît, et il a l’avantage de ne rien coûter. Il supprime pourtant tout ce qui complique la vie d’un insecte. Plus de pied à escalader, plus de vide à traverser. La plinthe et l’oreiller se touchent, le parquet disjoint passe sous le dormeur comme une galerie de métro.',
          'Sans renoncer au style, relevez le couchage de vingt centimètres. Un cadre simple, quatre pieds, aucun coffre. Si vous tenez au futon, roulez-le chaque matin et changez-le de sens : vous verrez ainsi ses deux faces toutes les semaines. La palette de récupération, elle, mérite un vrai refus. Son bois est fendu, agrafé, et **personne ne sait dans quel entrepôt elle a séjourné**.',
          'En cas d’infestation, prévenez-nous que le lit est au sol. La zone de recherche s’élargit alors aux lames du plancher, sur un bon mètre tout autour. Le futon en coton, épais et dense, se traite au froid des deux côtés. Entre les visites, gardez-le déplié à sa place et glissez dessous un drap clair, bien tendu, qui servira de page blanche.',
        ],
      },
      {
        t: 'Rester chez soi à quatre-vingts ans, avec des visites et des aides',
        paras: [
          'Quarante pour cent des ménages du 3e habitent leur logement depuis dix ans ou plus. Parmi eux, des personnes âgées dont l’appartement voit défiler une infirmière, une aide-ménagère, une petite-fille, un kinésithérapeute. Chacun ne reste qu’une heure et personne ne regarde le lit, car chacun suppose qu’un autre s’en charge.',
          'Désignez quelqu’un. Le jour où l’on change les draps, cette personne soulève le matelas du côté du mur et regarde le fauteuil préféré, celui des siestes. Un carnet posé près du téléphone suffit : la date, « rien vu », une signature. **Si une rougeur apparaît, on compare avec les pages précédentes** au lieu de discuter de l’âge de la peau.',
          'Lorsqu’un traitement des punaises de lit devient nécessaire, tout l’enjeu est de ne pas bousculer. Fixez l’heure après la toilette ou le passage de l’infirmière, prévenez les aides, gardez à portée les médicaments et les lunettes. Un proche peut trier le linge la veille, une armoire à la fois. L’[exemple d’une intervention chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre comment tout cela s’organise.',
        ],
      },
      {
        t: 'La boutique devant, le lit derrière',
        paras: [
          'Créatrice de bijoux, encadreur, réparateur de luminaires : le quartier garde des adresses où l’on vit à cinq pas de son comptoir. Une porte sépare le commerce de la chambre, et cette porte reste ouverte. La question arrive alors tout de suite : mes clients risquent-ils quelque chose, faut-il baisser le rideau ?',
          'L’insecte reste là où l’on dort. Une pièce où l’on se tient debout, éclairée, balayée chaque soir ne lui offre ni repas ni repos. Le vrai point de passage, c’est **le coussin de la chaise de travail et le carton rangé sous le lit**. Déplacez le stock vers l’avant, mettez les emballages neufs dans un bac fermé, bannissez la sieste sur le canapé d’essayage.',
          'Pour la visite, nous distinguons la partie habitée de la partie ouverte au public, et le devis précise laquelle est traitée. Un créneau tôt le matin, en soirée ou le dimanche évite toute rencontre avec la clientèle. Si vous employez quelqu’un, dites-lui simplement ce qui se passe : une information courte et exacte vaut mieux qu’un seau d’eau de Javel posé sans commentaire. Pensez enfin au bail : s’il est mixte, commerce et habitation, conservez le devis et l’attestation avec lui. Ils montreront au propriétaire que la partie logement a été prise au sérieux dès les premiers signes, et à quelle date.',
        ],
      },
      {
        t: 'Le grand espace ouvert : où commence la chambre quand il n’y a pas de murs ?',
        paras: [
          'Dans un atelier transformé en logement, le lit voisine avec la bibliothèque, le vélo, l’écran de projection. Aucune porte à fermer, aucune pièce à condamner. Face aux premières traces, on s’inquiète pour l’ensemble : faut-il traiter le volume entier, verrière comprise ? Non. L’insecte raisonne en distance, pas en décoration.',
          'Tracez en pensée deux cercles. Le premier entoure le couchage sur deux mètres et reçoit une inspection minutieuse. Le second part de chaque siège où l’on s’assoupit, le canapé profond, le hamac, le tapis de lecture. **Entre les deux, on contrôle les ponts** : un rideau de séparation, un câble au sol, une rangée de coussins.',
          'Résistez à la tentation de déplacer le lit à l’autre bout « pour voir ». Vous créeriez un troisième cercle. Notre exterminateur commence toujours par les couchages en place, puis remonte vers les assises. Et si l’espace sert aussi de studio photo ou de salle de répétition, donnez-nous la liste des coussins, tapis et matelas de gym : ce sont des invités permanents que l’on ne présente jamais. Reste la hauteur. Une poutre basse au-dessus du lit, une passerelle, un filet suspendu où l’on vient lire : tout ce qui permet de s’allonger compte comme un couchage. Prenez une photo large depuis la porte, puis une autre depuis le lit. Ces deux vues nous disent presque tout de l’ordre à suivre le jour de la visite.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans le 3e : le calendrier type d’un meublé entre deux réservations',
    intro: 'Exemple type : un studio de la rue de Bretagne, loué à des voyageurs. Un message arrive un mardi, à sept heures, avec deux piqûres et la photo d’un drap taché.',
    etapes: [
      { t: 'Répondre avant de justifier', x: 'Le loueur remercie, présente ses excuses et demande la photo en meilleure définition. Il nous la transmet dans la foulée.' },
      { t: 'Geler l’agenda', x: 'Les nuits suivantes sont bloquées. Un devis gratuit arrive avec un prix fixé, dès 290 € TTC pour ce type de surface.' },
      { t: 'Ne pas commencer le ménage', x: 'La personne chargée de l’entretien laisse draps et couette sur place, en sacs noués. L’aspirateur attend notre passage.' },
      { t: 'Intervenir une première fois', x: 'Lit, canapé et placard à linge sont examinés. Le froid traite les tissus, la vapeur les plinthes et le bas de la tête de lit.' },
      { t: 'Revenir au bon moment', x: 'Dix à quinze jours plus tard, les larves nées depuis sont recherchées une à une dans les mêmes cachettes.' },
      { t: 'Rouvrir avec un document', x: 'L’attestation datée peut être montrée au voyageur qui avait écrit. La garantie d’un an s’applique aux pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Paris 3e : comment juger une entreprise avant de lui confier son appartement',
    intro: 'Un porche, un digicode, une cour, un escalier : faire venir quelqu’un ici demande déjà un effort. Autant s’assurer d’abord de ces six points.',
    criteres: [
      { t: 'Elle pose des questions', x: 'Combien de couchages, quel sol, depuis quand, quels travaux ? Une société de désinsectisation qui n’interroge pas chiffre au hasard.' },
      { t: 'Elle annonce la somme', x: 'Dès **290 € TTC** chez nous pour un studio ou un T1. Au-delà, un devis écrit et gratuit, que vous pouvez relire à tête reposée.' },
      { t: 'Elle parle de vos matériaux', x: 'Tomettes, bois brut, enduit à la chaux : la méthode doit être choisie pour eux et décrite avec des mots simples.' },
      { t: 'Elle prévoit de revenir', x: 'Le traitement des punaises de lit se joue en deux temps. Les deux passages compris doivent apparaître sur le même document.' },
      { t: 'Elle est en règle', x: 'Le **Certibiocide** du technicien se vérifie, tout comme l’assurance et le numéro d’entreprise portés sur le devis.' },
      { t: 'Elle s’engage par écrit', x: 'Garantie d’un an, attestation nominative, conditions lisibles. Une promesse orale dans une cour pavée s’envole vite.' },
    ],
  },
  faq: [
    { q: 'Un drap blanc sur le lit suffit-il quand on reçoit du monde ?', a: 'Il réduit nettement le risque, à condition de le retirer correctement. Repliez-le vers le centre pour enfermer ce qui aurait pu tomber, puis mettez-le directement en machine à 60 °C. Un portant installé hors de la chambre reste la meilleure solution. Le lendemain, un coup d’œil aux [endroits qui trahissent l’insecte](/blog/comment-savoir-si-on-a-des-punaises-de-lit) complète la précaution.' },
    { q: 'Les tomettes et les joints de sol peuvent-ils abriter des punaises ?', a: 'Oui, si un joint est creusé et que le lit se trouve à proximité. L’insecte préfère toutefois le bois et le tissu, moins froids. Éclairez les joints dans un rayon d’un mètre autour du couchage. La vapeur sèche convient à ce support. Un rejointoiement, après le traitement, supprime durablement ces abris au ras du sol.' },
    { q: 'Mon futon doit-il partir à la déchetterie ?', a: 'Pas nécessairement. Un futon en bon état peut être traité au froid sur ses deux faces, sans être mouillé. Le remplacement se discute quand la housse est déchirée ou que les insectes ont pénétré le garnissage. Attendez l’avis du technicien : le sortir vous-même, déplié dans l’escalier, ferait courir un risque inutile à tout l’immeuble.' },
    { q: 'Je dors derrière ma boutique : dois-je prévenir mes clients ?', a: 'Non, il n’existe pas de raison d’alerter des personnes qui restent quelques minutes debout dans un commerce. Faites réaliser le traitement des punaises de lit dans la partie où vous dormez et séparez-la du stock. Si vous vendez des coussins, des textiles ou des sièges, isolez ceux qui se trouvaient près du lit et parlez-nous-en : ils seront inspectés avec le reste.' },
    { q: 'Comment savoir si l’aile voisine de mon immeuble est concernée ?', a: 'Demandez au syndic de croiser les signalements avec le plan des lots. Des traces concentrées sur une cloison, une plinthe ou une ancienne porte orientent vers le logement situé derrière. Une inspection simultanée des deux côtés répond clairement. Pour un ensemble plus vaste, la [détection canine](/blog/detection-canine-punaises-de-lit) est possible sur devis.' },
    { q: 'Une aide à domicile peut-elle transporter des punaises d’un logement à l’autre ?', a: 'C’est possible, mais inhabituel, et des gestes simples l’évitent. Son sac reste accroché dans l’entrée, sa blouse ne touche pas le lit et se lave à 60 °C. Si elle repère un insecte chez l’un de ses patients, elle doit le dire sans crainte. Cette urgence se règle en prévenant la famille et l’employeur, sans arrêter les soins.' },
  ],
}
export default plus
