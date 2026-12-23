import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92032',
  signes: {
    titre: 'Fontenay-aux-Roses : six empreintes de punaises de lit, du sol en lino à la chambre du bas',
    intro: 'Sur le coteau, certaines chambres donnent sur la vallée, d’autres sont à demi enterrées. L’insecte s’accommode des deux. Pour le démasquer, oubliez les moustiquaires et regardez les matières : bois, toile, lino, plâtre.',
    items: [
      'Six pattes, un corps large et bas, une allure de confetti brun. Sur un **lino clair**, elle se détache nettement ; sous le bord décollé du même lino, elle disparaît.',
      'Écrasées par erreur sur un drap, elles laissent un minuscule point de sang. Dans une chambre universitaire, cherchez-les sous la planche du bureau autant que dans le lit.',
      'Un par un ou en petits paquets, ils adhèrent au carton, au bois brut, à la toile. Dans une **chambre en bas de pente**, regardez les cartons posés contre le mur frais.',
      'Elles s’alignent sur le passage de l’insecte, entre la fissure et l’oreiller. Suivez la file comme on remonte un ruisseau : la source n’est jamais loin.',
      'L’un des enfants se gratte, l’autre dort bien : l’indice est faible. Notez la chambre, la nuit et l’adresse où il a dormi, puis cherchez du concret. Les [critères pour distinguer les piqûres](/blog/piqures-de-punaises-de-lit) aident à trier.',
      'Des insectes de toutes tailles dans la même fente prouvent que la reproduction a commencé. Dans un immeuble **des Blagis ou du centre**, c’est le moment d’écrire au bailleur.',
    ],
  },
  chiffres: {
    titre: 'Fontenay-aux-Roses : ce que dix données du recensement apportent à la lutte contre les punaises de lit',
    intro: 'Un chiffre étonne d’emblée : zéro. La commune ne compte aucun hôtel. Quand un proche vient de loin, il dort donc dans le salon, la chambre d’enfant ou chez un voisin. La suite du tableau découle de cette vie très domestique.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Les visiteurs logent chez l’habitant, avec leurs bagages. Le canapé du salon devient l’auberge de la ville.' },
      { i: 'Logements HLM loués vides', v: '3 501, soit 32,1 %', x: 'Leur nombre était de 3 038 en 2012. Un signalement écrit y déclenche la prise en charge par l’organisme.' },
      { i: 'Ancienneté moyenne dans ces HLM', v: '16,9 ans', x: 'On connaît ses voisins par leur prénom. C’est un atout quand il faut interroger une cage entière.' },
      { i: 'Résidences de 1946 à 1970', v: '4 726, soit 44,0 %', x: 'La signature du parc fontenaisien : sols souples, plinthes minces, radiateurs en fonte, tuyaux apparents.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '5 350, soit 49,0 %', x: 'Près de la moitié. Un revêtement de sol posé deux fois l’un sur l’autre n’y a rien d’exceptionnel.' },
      { i: 'Personnes seules', v: '4 969, soit 44,6 % des ménages', x: 'Elles étaient 4 040 onze ans plus tôt. Moins de regards sur le lit, donc une découverte parfois plus tardive.' },
      { i: 'Familles monoparentales', v: '1 325, soit 11,9 %', x: 'Un adulte seul pour tout préparer, et un second logement où les enfants dorment aussi.' },
      { i: 'Logements d’une pièce', v: '1 718, soit 15,7 %', x: 'Étudiants et jeunes salariés s’y succèdent. La buanderie commune y remplace la machine personnelle.' },
      { i: 'Maisons', v: '1 772, soit 14,9 %', x: 'Bâties dans la pente, elles ont une chambre haute et une pièce basse que le même insecte peut relier.' },
      { i: 'Habitants de 15 à 24 ans', v: '3 299, soit 13,7 %', x: 'Un âge où l’on change de lit à chaque stage. Leur sac à dos est la première chose à retourner.' },
    ],
    note: 'Valeurs du recensement de 2023 et de l’inventaire hôtelier du 1er janvier 2026, publiés par l’Insee. Elles renseignent sur les façons d’habiter. L’étendue réelle des infestations n’est mesurée dans aucune statistique communale ; les repères nationaux sont dans notre [Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Fontenay-aux-Roses : un traitement pensé pour chaque sol et chaque pente',
    intro: 'Le revêtement au sol, l’étage et la buanderie en disent long sur la manière d’intervenir. Prenez la ligne la plus proche de chez vous.',
    lignes: [
      { l: 'Quatre-pièces d’après-guerre au sol souple', risque: 'Bords de lino, plinthes minces, pieds de radiateur', methode: 'Protocole **mixte** : vapeur en lisière, barrière dans les fentes', preparer: 'Ne pas décoller le sol, dégager les angles' },
      { l: 'Chambre en résidence universitaire', risque: 'Lit d’une place, bureau fixe, valise', methode: '**Cryogénie** sur l’ensemble du mobilier', preparer: 'Prévenir le gestionnaire, trier le linge avant la buanderie' },
      { l: 'Maison de coteau, pièce en rez-de-jardin', risque: 'Couchage bas, cartons, doublage du mur frais', methode: '**Vapeur sèche** au ras du sol, froid sur la literie', preparer: 'Écarter les meubles du mur enterré' },
      { l: 'Trois-pièces d’un parent seul avec enfants', risque: 'Chambre partagée, canapé où dort l’adulte', methode: 'Traitement de tous les couchages le même matin', preparer: 'Répartir la préparation sur trois soirées' },
      { l: 'Salon qui sert de chambre d’invités', risque: 'Canapé-lit, plaid, sac du visiteur', methode: 'Neige carbonique dans les coutures et le mécanisme', preparer: 'Reporter les visites jusqu’à la fin du second passage' },
      { l: 'Petit collectif au bord de la coulée verte', risque: 'Mur commun des chambres, gaine d’eau', methode: 'Appartement traité, voisins immédiats contrôlés', preparer: 'Laisser un numéro aux occupants du palier' },
    ],
    fin: 'Vous hésitez entre deux cas ? Parlez-nous des personnes avant de parler des mètres carrés : combien dorment là, et où. Le devis gratuit en découle, et les [facteurs de prix](/tarifs/punaises-de-lit) sont publics.',
  },
  guide: {
    titre: 'Le guide fontenaisien des punaises de lit : recevoir, laver, capturer, préparer',
    intro: 'Une ville sans hôtel, des buanderies partagées, des parents seuls aux commandes : partons de ce que les Fontenaisiens vivent, plutôt que de conseils passe-partout.',
    blocs: [
      {
        t: 'Pas d’hôtel dans la commune : votre salon est la chambre des visiteurs',
        paras: [
          'Un frère de province, une tante venue de l’étranger, une amie entre deux trains. À Fontenay-aux-Roses, il n’existe pas d’hôtel où les envoyer, et c’est très bien ainsi : on déplie le canapé. Encore faut-il que l’hospitalité ne se termine pas en lessives.',
          'Préparez l’accueil comme on dresse une table. Près de la porte, un banc ou une étagère pour la valise, assez haut pour qu’on l’ouvre sans se baisser. Une patère vide. Un panier pour le linge porté. Un crochet bas si l’on reçoit des enfants. Avec cela, l’invité range ses affaires dans l’entrée sans qu’il soit question d’insectes, et personne ne se sent soupçonné.',
          'Au départ, prenez dix minutes avant de replier le lit. Draps en machine à 60 °C, coussins retournés, regard dans la fente du mécanisme. Recommencez la semaine suivante. Si une trace apparaît, avertissez votre visiteur : il en a peut-être chez lui, ou il en a rapporté d’une étape. Cela marche dans l’autre sens, bien entendu. Quand c’est votre logement qui est en cours de traitement, dites-le avant qu’il n’achète son billet. Une visite repoussée de trois semaines se pardonne mieux qu’une surprise dans la valise du retour. Pour l’inspection du couchage, voyez [punaises de lit et canapé](/blog/punaises-de-lit-canape).',
        ],
      },
      {
        t: 'La buanderie du sous-sol : un tambour pour quarante voisins',
        paras: [
          'Dans une résidence étudiante, on descend son linge en chaussettes, un sac à l’épaule. La machine, elle, ne pose pas de difficulté : à 60 °C, elle détruit l’insecte et ses œufs. Ce sont les abords qui comptent, la table de pliage, le banc, le panier oublié d’un autre.',
          'Transportez le linge suspect dans un sac fermé, videz-le directement dans le tambour, puis jetez le sac ou lavez-le avec le reste. Ne posez rien au sol. Une fois le cycle terminé, rangez vos affaires dans un second sac, propre, avant de remonter. Le séchoir, réglé chaud, complète utilement le lavage des pièces épaisses. Le premier et le second ne doivent jamais se confondre : une couleur pour chacun, et l’affaire est réglée.',
          'Prévenez le gestionnaire si vous lavez à cause des punaises. Il n’a aucune raison de fermer la salle ; il peut en revanche afficher la consigne des deux sacs et programmer un contrôle des chambres proches de la vôtre. L’étudiant qui se tait par crainte d’être montré du doigt laisse ses voisins découvrir seuls le problème, un mois plus tard, pendant les partiels.',
        ],
      },
      {
        t: 'Un insecte dans un bocal : la capture qui change la conversation',
        paras: [
          'Une description au téléphone ouvre dix hypothèses. Un spécimen n’en laisse qu’une. Gardez près du lit un petit pot transparent et un morceau de papier rigide. L’insecte est là ? Posez le pot dessus, glissez le papier dessous, retournez, fermez. Pas besoin de pince ni de courage particulier. Un ancien pot de moutarde bien rincé fait parfaitement l’affaire, pourvu que le couvercle soit étanche.',
          'Le ruban adhésif marche aussi : on appuie, on soulève, on replie. Photographiez ensuite avec une pièce de monnaie à côté pour l’échelle, dessus et dessous si possible. L’adulte mesure de 5 à 7 mm. Placez le pot au congélateur plutôt que sur l’étagère, et notez sur le couvercle la date, la pièce, l’endroit exact.',
          'Cette preuve a trois destinataires. Nous, pour confirmer l’espèce et préparer le devis. Votre bailleur, qui comprendra d’un coup d’œil. Et vous, parce qu’une identification sûre met fin aux nuits de suppositions. Il arrive que l’hôte du bocal soit un anthrène, un psoque ou un jeune cafard ; la réponse n’est alors plus la même, et vous évitez un traitement des punaises de lit dont vous n’aviez pas besoin. Les confusions les plus courantes sont illustrées dans [à quoi ressemble la punaise](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Lino, dalles, moquette sur parquet : soulever un coin, pas tout le sol',
        paras: [
          'Quarante-quatre pour cent des résidences principales de la ville datent de 1946 à 1970. Depuis, les sols ont vécu. On a posé un lino sur des dalles, une moquette sur le lino, puis un parquet flottant par-dessus. Entre chaque couche, un vide mince, sombre, tiède au pied du radiateur.',
          'La punaise n’a que faire du milieu de la pièce. Elle suit les bords, à quelques pas du dormeur. Cherchez donc l’endroit où le revêtement gondole, près de la plinthe derrière la tête de lit, et regardez à la lampe sans tirer. Une barre de seuil dévissée renseigne autant qu’un mètre carré arraché, et elle se remet en place.',
          'Le jour de la visite, signalez les couches que vous connaissez et celles que vous devinez. Le technicien choisira entre la vapeur, qui se faufile sous un bord, et un produit posé en lisière. Vous rêvez de refaire tout le sol ? Gardez l’idée pour la fin du traitement des punaises de lit. Décoller un revêtement pendant l’infestation envoie les insectes dans la pièce d’à côté, et le rouleau sorti sur le palier les propose au voisin.',
        ],
      },
      {
        t: 'La pièce du bas : chambre d’ado, bureau, buanderie et un peu tout à la fois',
        paras: [
          'Dans une maison de coteau, le rez-de-jardin regarde l’herbe d’un côté et la terre de l’autre. On y a installé un lit, puis une table à repasser, puis les cartons du dernier déménagement. Le mur enterré a reçu un doublage, avec quelques centimètres de vide derrière.',
          'L’humidité n’attire pas la punaise de lit, contrairement à d’autres petites bêtes que l’on croise dans ces pièces. Si vous voyez courir des insectes argentés sur le carrelage, il s’agit d’autre chose. Concentrez-vous sur le couchage et sur un mètre autour de lui, puis sur les cartons qui ont dormi près d’un lit dans leur vie précédente.',
          'Quand la chambre du bas est touchée, vérifiez la pièce où son occupant regarde la télévision le soir. Le canapé, à l’étage, fait parfois le lien dans la maison. Laissez les portes ouvertes pour le technicien, retirez ce qui encombre l’escalier et ne déménagez pas l’adolescent « en attendant » : on a vu mieux, comme stratégie, que d’offrir un second étage à la colonie. Pour une chambre d’enfant plus jeune, le [traitement par le froid au foyer](/blog/cryogenie-punaises-de-lit-foyer-enfants) donne une idée de la séance.',
        ],
      },
      {
        t: 'Seul adulte à la maison : faire simple, et le faire faire',
        paras: [
          'Mille trois cent vingt-cinq familles fontenaisiennes ont un parent unique au quotidien. La fatigue est déjà là avant l’insecte. Alors retirez de la liste tout ce qui n’a pas d’effet : laver les murs, vider la cuisine, repasser, passer chaque livre au peigne fin.',
          'Restent quatre choses. Le linge de lit et les pyjamas, à 60 °C. Les peluches préférées, au congélateur à −20 °C pendant 72 heures au moins, en expliquant qu’elles sont parties à la montagne. Le dessous des lits, dégagé. Les lits, écartés du mur, avec l’aide d’un ami ou de notre technicien. Le tout tient en trois soirées de semaine, après le coucher.',
          'Demandez de l’aide sans vous excuser. Une grand-mère prend les machines, une collègue garde le petit le matin du passage. Nous venons aussi en soirée ou le samedi, sans majoration, si votre semaine est déjà pleine. Pour l’autre domicile des enfants, un message neutre et daté : « Punaises trouvées chez nous le tant, passage prévu le tant, pense à regarder leur lit. » Aucun reproche, aucune enquête. En cas d’**urgence**, un nourrisson couvert de boutons par exemple, dites-le dès le début de l’appel, et le premier créneau libre vous sera proposé, samedi et dimanche compris.',
        ],
      },
      {
        t: 'Prévenir la cage d’escalier : trois phrases sur une feuille',
        paras: [
          'Dans un immeuble où l’on habite depuis dix ans, tout se sait. Autant que cela se sache correctement. Une feuille au tableau d’affichage, avec l’accord du gardien ou du gestionnaire : un traitement est prévu tel jour ; si vous avez des piqûres ou des points noirs sur vos draps, signalez-le au bailleur ; ne descendez pas de matelas sans l’emballer.',
          'N’indiquez ni l’étage ni le nom. Ceux qui veulent en parler viendront vous voir, et ils viendront. Évitez en revanche la réunion improvisée sur le palier où chacun donne sa recette : un insecticide vaporisé à la légère au troisième ruine le travail mené au deuxième.',
          'Prévoyez la suite dès l’affichage. Une petite enveloppe scotchée sous la feuille, où chacun glisse un mot s’il a remarqué quelque chose, recueille plus de réponses qu’une sonnette. Au bout d’une semaine, transmettez le contenu à l’organisme, sans commentaire. Trois papiers venus de la même colonne de logements disent déjà où envoyer le technicien, et dans quel ordre.',
          'Retirez l’affiche une fois le second passage effectué, puis remplacez-la par un remerciement de deux lignes. Un immeuble qui a réglé un souci ensemble s’en souvient. La prochaine fois qu’un sommier apparaîtra dans le local à encombrants, quelqu’un pensera à demander d’où il vient avant qu’un autre ne le remonte chez lui.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Fontenay-aux-Roses : six rendez-vous d’un traitement type en logement social',
    intro: 'Exemple type : une mère et ses deux garçons, un trois-pièces au sol de lino, un insecte capturé dans un pot de confiture.',
    etapes: [
      { t: 'Le pot', x: 'Photo du spécimen, message sur WhatsApp. L’espèce est confirmée et la mère sait enfin à quoi s’en tenir.' },
      { t: 'La lettre au bailleur', x: 'Elle part avec notre devis gratuit et trois clichés. Le gardien reçoit une copie, le second parent un message.' },
      { t: 'Trois soirées calmes', x: 'Linge, peluches, dessous des lits. Le lino reste collé, le canapé où elle dort est laissé ouvert.' },
      { t: 'La première visite', x: 'Les trois couchages sont examinés, puis traités. La vapeur longe les bords du sol, le froid pénètre les coutures du canapé.' },
      { t: 'La seconde visite', x: 'Prévue de dix à quinze jours plus tard et comprise dans le prix. Le technicien reprend les bords et recherche toute larve récente.' },
      { t: 'La feuille dans le tiroir', x: 'L’attestation est jointe au dossier du logement. Durant un an, la garantie couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Contre les punaises de lit, quelle entreprise à Fontenay-aux-Roses ? Six réflexes de bon sens',
    intro: 'Que la facture soit pour vous ou pour un bailleur, exigez les mêmes explications. Voici comment juger, sans jargon.',
    criteres: [
      { t: 'Montrez votre bocal', x: 'Un professionnel regarde l’insecte avant d’annoncer un protocole. S’il ne s’y intéresse pas, interrogez-vous.' },
      { t: 'Demandez le prix noir sur blanc', x: 'Un studio ou un T1 débute à **290 € TTC** chez nous. Au-delà, le devis gratuit précise les pièces et la méthode.' },
      { t: 'Comptez les visites', x: 'Il en faut deux pour un traitement des punaises de lit digne de ce nom, espacées de dix à quinze jours. Vérifiez qu’elles sont comprises.' },
      { t: 'Parlez de votre sol', x: 'Lino, moquette, parquet flottant : l’exterminateur doit dire comment il traitera les bords sans les arracher.' },
      { t: 'Vérifiez l’habilitation', x: 'Une société de désinsectisation emploie des techniciens titulaires du **Certibiocide**. Le document se présente, il ne se raconte pas.' },
      { t: 'Conservez tout', x: 'Devis, attestation, garantie d’un an. Dans un logement social, ce dossier suit aussi l’appartement après vous.' },
    ],
  },
  faq: [
    { q: 'Comment capturer une punaise de lit pour la faire identifier ?', a: 'Posez un petit récipient transparent sur l’insecte, glissez une feuille rigide dessous et fermez. À défaut, collez-le sur un ruban adhésif que vous repliez. Photographiez avec une pièce de monnaie pour l’échelle, puis envoyez l’image. Notez l’endroit et la date. Conservez le pot fermé au congélateur jusqu’à la réponse, sans produit ni alcool.' },
    { q: 'La machine de la buanderie collective peut-elle me transmettre des punaises ?', a: 'Le tambour, non, dès lors que le cycle tourne à 60 °C. Le risque se situe autour : bancs, paniers et linge posé sur la table. Transportez vos affaires dans un sac fermé, ne posez rien au sol et repartez avec un sac propre. Si vous lavez à cause d’une infestation, avertissez le gestionnaire de la résidence.' },
    { q: 'Faut-il arracher le lino pour éliminer les punaises de lit ?', a: 'Non. Les insectes se tiennent sur les bords, près du couchage, et ces lignes se traitent sans dépose. Arracher le revêtement les disperse et transporte des œufs dans l’escalier. Attendez la fin du traitement des punaises de lit si vous souhaitez changer le sol. Le technicien vous indiquera alors les joints à refermer.' },
    { q: 'Peut-on recevoir un proche quand il n’y a pas d’hôtel à côté ?', a: 'Oui, si le logement est sain. Donnez une place à la valise dans l’entrée et contrôlez le couchage après son départ. Pendant un traitement, évitez en revanche de faire dormir quelqu’un chez vous jusqu’au second passage, ou cherchez une chambre dans une commune voisine. Un repas ou une visite en journée ne pose pas de difficulté.' },
    { q: 'L’humidité d’une chambre en sous-sol attire-t-elle les punaises de lit ?', a: 'Non. Elles cherchent un dormeur, pas de l’eau. Une pièce fraîche et humide attire plutôt des lépismes ou des psoques, sans lien avec les piqûres nocturnes. Si vous dormez dans cette pièce, inspectez le lit et le premier mètre autour. Aérez et éloignez les cartons du mur enterré, ce qui facilitera aussi l’inspection.' },
    { q: 'Puis-je afficher un mot dans l’immeuble au sujet des punaises de lit ?', a: 'Oui, avec l’accord du gestionnaire et sans désigner personne. Donnez la date du passage, les signes à vérifier et l’adresse à laquelle écrire. Un message neutre encourage les voisins à regarder leurs lits, tandis qu’un nom ou un numéro de porte crée un conflit. Si le bailleur a son propre modèle d’affiche, utilisez-le. Notre article sur les [punaises en HLM](/blog/punaises-de-lit-hlm-logement-social) complète ces démarches.' },
  ],
}
export default plus
