import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93015',
  signes: {
    titre: 'Punaises de lit à Coubron : les traces à repérer dans une maison de village',
    intro: 'Ici, on a plus de chambres que de voisins de palier. L’inspection prend donc la forme d’une promenade : du lit le plus occupé jusqu’à celui que l’on refait deux fois l’an. Six indices à emporter avec vous.',
    items: [
      'Six pattes, un corps aplati, une teinte de cuir usé. Dans une chambre à moquette murale, écartez doucement le bord du revêtement près de la prise : elle aime ce genre de couloir.',
      'Les plus petites n’excèdent pas 1,5 mm, soit l’épaisseur d’une pièce fine. Un lit médicalisé ou un lit relevable en cache dans ses gaines de câble et ses articulations.',
      'Déposés en rang ou en tas, ils ressemblent à des éclats de coquille. Dans un pavillon des années 1970, vérifiez l’arrière des tasseaux qui portent le placard intégré.',
      'De loin, une ombre sur la couture ; de près, une foule de points d’encre séchée. Sur une moquette sombre, passez un mouchoir blanc humide pour les faire apparaître.',
      'Une balade en **forêt de Bondy** laisse parfois des marques aux jambes. Celles du lit se renouvellent, même les semaines où vous n’êtes pas sorti.',
      'Une tache étendue, des peaux empilées, des insectes de toutes tailles : la chambre abrite un foyer déjà mûr. Fermez la porte, gardez les meubles, appelez.',
    ],
  },
  chiffres: {
    titre: 'Coubron, 2 120 logements : le portrait d’un village face aux punaises de lit',
    intro: 'Un parc de logements réduit, des maisons vastes, des habitants fidèles : les données coubronnaises n’ont rien d’un portrait de grande ville. Elles dictent une autre vigilance.',
    lignes: [
      { i: 'Logements achevés de 1971 à 1990', v: '951, soit 49,1 %', x: 'Une maison sur deux ou presque partage la même jeunesse : cloisons creuses, placards intégrés, revêtements collés aux murs.' },
      { i: 'Résidences principales de cinq pièces ou plus', v: '848, soit 43,7 %', x: 'Le format dominant. On inspecte tous les lits avant de décider lesquels traiter.' },
      { i: 'Propriétaires', v: '1 608, soit 83,0 % des ménages', x: 'Pas de bailleur à convaincre. En revanche, personne d’autre que vous ne donnera l’alerte.' },
      { i: 'Ménages présents depuis dix ans ou plus', v: '1 139, soit 58,7 %', x: 'Une maison habitée longtemps garde tout, y compris les matelas de secours.' },
      { i: 'Maisons', v: '1 410, contre 1 274 en 2012', x: 'Leur nombre augmente encore. Le jardin isole du voisin, pas de la valise.' },
      { i: 'Couples avec enfants', v: '771, contre 660 en 2017', x: 'Des familles s’installent. Avec elles, des lits superposés, des copains du samedi et des sacs d’école.' },
      { i: 'Habitants de 80 ans ou plus', v: '276, contre 169 en 2017', x: 'La chambre descend au rez-de-chaussée, des aidants passent chaque jour, et la peau réagit parfois moins.' },
      { i: 'Logements vacants', v: '168, contre 106 en 2017', x: 'Une maison fermée après une succession garde ses lits. Il faut les regarder avant de les vider.' },
      { i: 'Appartements', v: '702, soit 33,1 %', x: 'Un tiers du village tout de même. Dans ces petits immeubles, un mur commun suffit pour contrôler à deux.' },
    ],
    note: 'Relevé du recensement de l’Insee, millésime 2023, comparé à 2012 et 2017. Une grande maison n’est ni plus ni moins infestée qu’un studio d’après ces données : elles ne traitent pas le sujet. Pour cela, il existe des enquêtes, citées dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque maison coubronnaise son traitement des punaises de lit',
    intro: 'Du bourg aux Coudreaux, les plans varient, les revêtements aussi. Voici six configurations du village et la réponse que nous leur donnons d’ordinaire.',
    lignes: [
      { l: 'Pavillon des années 1970', risque: 'Moquette murale, placard intégré, cloison creuse', methode: 'Protocole **mixte**, barrière limitée aux fentes', preparer: 'Laisser les revêtements en place jusqu’à la visite' },
      { l: 'Maison du bourg, bâti ancien', risque: 'Plancher, plinthes hautes, escalier', methode: '**Vapeur sèche** sur le bois, froid sur la literie', preparer: 'Débarrasser les marches et le dessous des lits' },
      { l: 'Chambre installée au rez-de-chaussée', risque: 'Lit médicalisé, fauteuil, table roulante', methode: '**Cryogénie** autour du couchage, sans insecticide à proximité', preparer: 'Signaler le matériel branché et les horaires des soins' },
      { l: 'Chambre d’un enfant parti', risque: 'Lit intact, étagères, peluches gardées', methode: 'Inspection, puis froid sur le matelas si nécessaire', preparer: 'Dépoussiérer moins, éclairer davantage' },
      { l: 'Maison prêtée ou échangée pour les vacances', risque: 'Chambre principale, canapé, valises des hôtes', methode: 'Contrôle de tous les lits utilisés, traitement ciblé', preparer: 'Demander aux occupants où chacun a dormi' },
      { l: 'Appartement d’un petit immeuble', risque: 'Mur mitoyen, palier, cave partagée', methode: 'Froid et vapeur, visite du logement voisin', preparer: 'Prévenir le syndic ou le propriétaire' },
    ],
    fin: 'Un pavillon n’impose pas un prix de pavillon : si une seule chambre est touchée, c’est elle que nous chiffrons, avec le contrôle des autres. Décrivez les lieux et joignez deux images. Pour voir comment travaille la neige carbonique, ouvrez l’article consacré à la [cryogénie](/blog/cryogenie-punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Coubron : le guide d’un village où tout se sait et où tout se règle',
    intro: 'Le regard des voisins, la maison des années 1970, la chambre d’un parent, la grande tablée de décembre : sept situations coubronnaises, racontées sans détour.',
    blocs: [
      {
        t: 'Dans un village de 5 175 habitants, comment garder l’affaire pour soi ?',
        paras: [
          'On croise la boulangère, le facteur, la maman d’un camarade de classe. À Coubron, un camion garé une matinée devant un portail alimente trois conversations. Cette proximité fait le charme du bourg ; elle devient pesante le jour où l’on découvre une punaise dans son lit. Certains attendent alors la nuit pour sortir un matelas, et c’est exactement ce qu’il ne faut pas faire.',
          'Vous avez droit à la discrétion, et elle s’organise. Un véhicule sans inscription voyante peut être demandé au moment de prendre rendez-vous. Le soir et le week-end sont possibles, au même tarif. Le devis arrive par message, l’attestation aussi. **Personne n’a besoin de savoir pourquoi un technicien vient chez vous**, pas plus que pour une chaudière.',
          'Quelques personnes, en revanche, doivent l’apprendre de votre bouche. Celles qui ont dormi chez vous récemment, l’aide à domicile, la voisine qui a gardé votre fille un samedi soir. Une phrase suffit : « nous avons trouvé un insecte, nous faisons traiter, vérifiez votre lit par précaution. » L’Anses estime que 11 % des ménages français ont connu le problème entre 2017 et 2022. Dans une rue de vingt maisons, vous n’êtes donc sans doute ni le premier ni le dernier. Et retenez une chose simple : une nouvelle annoncée par vous dure une journée, une rumeur dure un hiver.',
        ],
      },
      {
        t: 'Le pavillon des années 1970 : moquette au mur, placard d’origine, secrets d’époque',
        paras: [
          'Près de la moitié des résidences principales ont été achevées entre 1971 et 1990. C’est une génération facile à reconnaître : couloir desservant trois chambres, porte à galandage, lit de coin encastré dans une niche, tissu tendu derrière les oreillers. Du confort, de la chaleur, et une collection de cavités plates qui n’étaient pas prévues pour l’insecte mais lui conviennent très bien.',
          'Résistez à l’envie d’arracher. Une moquette murale retirée dans un moment de colère tombe sur le lit avec tout ce qu’elle contenait. Soulevez seulement un angle, prenez une photo, recollez avec un ruban. **Repérez les cloisons creuses en frappant du doigt**, et notez de quel côté se trouvent les prises. Ces quelques renseignements orientent la recherche vers les bons endroits dès l’arrivée du technicien.',
          'Le traitement des punaises de lit combine ici plusieurs outils : la vapeur au ras des plinthes, le froid sur la literie, un insecticide professionnel dans les fentes quand la colonie est ancienne. Le grand changement de décor viendra après le second passage. Ce sera le bon moment pour déposer le tissu tendu, libérer la niche et refermer le tour des prises. Beaux ou pas, ces revêtements ont vécu. Une chambre plus nue, avec un lit que l’on peut contourner et les [cachettes habituelles](/blog/ou-se-cachent-les-punaises-de-lit) bien dégagées, vous donnera une vue dégagée pour la suite. En attendant, évitez de percer, de poncer ou de déplacer les meubles d’une pièce à l’autre.',
        ],
      },
      {
        t: 'Le lit descendu au rez-de-chaussée : entourer un parent sans tout bousculer',
        paras: [
          'L’escalier est devenu trop haut. On a poussé la table du salon, installé un lit réglable, un fauteuil, une lampe. Le nombre d’habitants de 80 ans ou plus est passé de 169 à 276 en six ans, et ce genre d’aménagement accompagne ce vieillissement. La pièce à vivre devient une chambre, avec du passage du matin au soir.',
          'Cette pièce se surveille plus facilement qu’il n’y paraît, à condition de s’y mettre à plusieurs. La personne qui change les draps éclaire la jonction du matelas et du cadre ; celle qui vient l’après-midi regarde le fauteuil. **Un petit carnet posé sur le buffet** permet à chacun d’inscrire ce qu’il a vu, ou qu’il n’a rien vu. Les infirmières et les aides posent leur sac sur une chaise dédiée, sans tissu.',
          'Si une trace apparaît, ne remontez pas votre parent à l’étage et n’installez pas quelqu’un d’autre à ses côtés pour la nuit. Appelez-nous et décrivez le matériel : lit électrique, matelas à air, table à roulettes. Nous convenons d’un horaire compatible avec les soins. Le froid et la vapeur permettent de travailler sans insecticide près du couchage, et votre parent s’installe dans une autre pièce le temps de l’intervention, avec sa radio et son plaid lavé. Pour une réaction de peau importante, son médecin reste le bon interlocuteur. Nous revenons ensuite dix à quinze jours plus tard, à la même heure si cela lui convient.',
        ],
      },
      {
        t: 'Dix-huit à table, sept qui dorment sur place : la maison en décembre',
        paras: [
          'Une grande maison attire les réunions de famille. Le 24, on compte les assiettes ; le 25, on enjambe des matelas dans le bureau. Les manteaux s’entassent sur le lit parental, les valises se garent au pied de l’escalier. En quarante-huit heures, le pavillon reçoit plus de textiles étrangers que pendant tout le reste de l’année.',
          'La première précaution concerne les manteaux. Une tringle dans l’entrée, des cintres, et votre couette ne sert plus de vestiaire. La seconde, les couchages : **un plan affiché sur le réfrigérateur**, avec les prénoms et les pièces, amuse les enfants et vous rendra un vrai service en janvier si quelqu’un se gratte. La troisième, le linge : chaque invité défait son lit en partant et dépose ses draps dans une corbeille près de la buanderie. À 60 °C, l’affaire est entendue.',
          'Début janvier, quand la maison redevient calme, prenez vingt minutes. Matelas gonflables dépliés et essuyés, canapé inspecté, chambres prêtées éclairées une à une. Refaites ce tour à la fin du mois. Si vous trouvez une punaise, prévenez les invités d’un même message, en précisant dans quelle pièce. Certains répondront qu’ils avaient des boutons depuis l’automne, d’autres vérifieront leur lit avec soulagement. Quoi qu’il en soit, vous n’avez pas à porter la faute de la fête. L’an prochain, vous garderez les cintres, le plan et la recette de la bûche.',
        ],
      },
      {
        t: 'Échanger sa maison pour l’été : recevoir des inconnus pendant que l’on dort chez eux',
        paras: [
          'Un pavillon près d’une forêt, à portée de Paris, trouve facilement preneur. Vous partez deux semaines chez une famille du Sud, elle s’installe chez vous. L’échange repose sur la confiance, une liste de consignes et l’arrosage des tomates. Ajoutez une ligne sur la literie : elle protège les deux maisons d’un coup.',
          'Avant de partir, laissez les lits nus avec une housse claire, le linge propre plié sur une chaise. Prenez une photo de chaque matelas. **Proposez à l’autre famille de faire pareil** et de se dire franchement les choses si quelqu’un remarque une trace. À l’arrivée là-bas, inspectez avant d’ouvrir les valises, comme dans n’importe quel lieu de passage, puis rangez vos vêtements dans un placard vide plutôt que sur les tapis.',
          'Au retour, deux contrôles vous attendent : vos bagages, et vos propres lits. Commencez par les premiers, au garage. Lavez à 60 °C les draps laissés par vos hôtes, comparez les matelas avec vos photos, regardez le canapé. Une mue ou une rangée de points noirs ne prouve pas qui l’a apportée ; elle indique seulement qu’il faut agir. Écrivez à l’autre famille sans accuser, elle voudra vérifier de son côté. Les conseils de [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree) valent aussi pour un échange, même quand aucun loyer n’est versé. Un traitement des punaises de lit commencé en août vaut mieux qu’une découverte à la Toussaint.',
        ],
      },
      {
        t: 'Retour de la forêt de Bondy avec des boutons : mener l’enquête sans se tromper de coupable',
        paras: [
          'Deux heures autour des étangs, un pique-nique, un enfant qui s’est roulé dans l’herbe. Le lendemain, des boutons. Le premier réflexe coubronnais consiste à accuser les bois, et il est légitime. Il devient trompeur quand on le répète trois semaines de suite, alors que la dernière promenade remonte au mois précédent.',
          'Tenez un petit journal. Une colonne pour les sorties, une pour les lits occupés, une pour les nouvelles marques. **Au bout de dix jours, les colonnes parlent.** Des boutons après chaque balade, regroupés aux jambes : l’extérieur est en cause, et votre pharmacien ou votre médecin pourra vous conseiller. Des boutons au réveil, sans sortie la veille, sur les parties du corps que la couette ne couvre pas : c’est la chambre qu’il faut éclairer.',
          'La punaise des bois, verte ou brune, entre parfois dans une maison à l’automne. Elle ne pique pas et n’a pas besoin de nous. La punaise de lit ne vient pas de la forêt, mais d’un bagage, d’un meuble ou d’un proche. Une photographie nette permet de les distinguer en quelques secondes ; envoyez-la avant d’acheter quoi que ce soit. Notre article sur la [punaise des bois à la maison](/blog/punaises-des-bois-maison) montre leurs différences. Et si vos marques ne correspondent à rien de tout cela, ne laissez pas l’inquiétude s’installer : la [comparaison des piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) vous donnera d’autres pistes.',
        ],
      },
      {
        t: 'Les enfants sont partis, leurs chambres attendent',
        paras: [
          'Le poster est toujours au mur, la couette bien tirée, la maquette sur l’étagère. On y entre pour ouvrir les volets, on en ressort sur la pointe des pieds. Dans un village où 58,7 % des ménages habitent la même adresse depuis dix ans ou plus, ces chambres musées ne sont pas rares. Elles ont un défaut : plus personne ne les regarde vraiment.',
          'La fille revient à Noël avec ses affaires d’étudiante, le fils dépose trois cartons entre deux appartements, un cousin dort là un soir de grève. Chacune de ces visites peut laisser quelque chose, qui patientera plusieurs mois sans se nourrir. **Donnez à la pièce un rendez-vous fixe**, au changement d’heure par exemple : matelas relevé, lattes éclairées, tiroirs ouverts, rideau secoué au-dessus d’un drap clair.',
          'Profitez-en pour décider de son avenir. Une chambre peut rester un souvenir tout en étant facile à contrôler : un lit simple, un matelas protégé par une housse, les cartons du fils dans un placard sec et non sous le sommier. Demandez-lui surtout d’où viennent ces cartons. S’il quitte un logement où il a eu des punaises, le dépôt chez les parents n’est pas une solution, c’est une succursale. Faites traiter là-bas d’abord, avec les deux passages, puis accueillez les affaires une à une. L’exterminateur n’est pas l’ennemi des souvenirs ; il aide seulement à ce qu’ils soient les seuls occupants de la pièce.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Coubron : un traitement des punaises de lit, du premier coup de fil au dernier contrôle',
    intro: 'Imaginons un pavillon des années 1970 à la Renardière : un couple, la mère de monsieur installée au rez-de-chaussée, et une fille rentrée pour les fêtes.',
    etapes: [
      { t: 'Mi-janvier, un doute', x: 'La fille, repartie, signale des boutons. Les parents éclairent sa chambre et trouvent trois mues derrière le tissu mural. Photo, message, réponse.' },
      { t: 'L’évaluation', x: 'Nous demandons l’année de la maison, les revêtements, la place du lit réglable. Le devis gratuit couvre la chambre et le contrôle des trois autres couchages.' },
      { t: 'La préparation', x: 'Le tissu mural reste en place. Le linge de la chambre passe à 60 °C, la porte se ferme, le carnet du rez-de-chaussée est relu.' },
      { t: 'Le premier passage', x: 'Un véhicule discret se gare un samedi. Vapeur au bord du revêtement, froid sur le lit, inspection de la pièce du bas pendant la promenade de la grand-mère.' },
      { t: 'Le deuxième passage', x: 'Dix à quinze jours après, la niche et les lattes sont revues. Les larves écloses sont éliminées, les autres chambres restent saines.' },
      { t: 'Le printemps', x: 'Le tissu mural est déposé, le tour des prises refermé. L’attestation est rangée, la garantie court jusqu’à l’hiver suivant.' },
    ],
  },
  choisir: {
    titre: 'Une entreprise contre les punaises de lit à Coubron : les six bonnes questions',
    intro: 'Quand on habite à l’écart des grands axes, on se demande si une société acceptera de venir deux fois. Commencez par cette question, puis posez les cinq autres.',
    criteres: [
      { t: 'Reviendrez-vous vraiment ?', x: 'Le second passage doit être daté et compris dans le prix. Le nôtre a lieu dix à quinze jours après, à Coubron comme ailleurs.' },
      { t: 'Combien, sans rien ajouter ?', x: 'Un studio ou un T1 débute à **290 € TTC**. Une maison demande un devis, gratuit, préparé d’après vos photos et annoncé avant la visite.' },
      { t: 'Saurez-vous rester discrets ?', x: 'Demandez un véhicule sobre et un horaire calme. Une société de désinsectisation habituée aux particuliers comprend cette demande sans s’étonner.' },
      { t: 'Que ferez-vous de mes murs ?', x: 'Moquette tendue, lambris, papier : la réponse doit être précise. Personne ne devrait arracher un revêtement avant d’avoir regardé dessous.' },
      { t: 'Avez-vous votre certificat ?', x: 'Le **Certibiocide** du technicien autorise l’usage des produits professionnels. Il se montre, au même titre qu’une pièce d’identité.' },
      { t: 'Que restera-t-il après vous ?', x: 'Une maison habitable, une attestation, une garantie d’un an et des explications que vous pourrez transmettre à vos enfants.' },
    ],
  },
  faq: [
    { q: 'Peut-on faire traiter sa maison à Coubron sans que les voisins le sachent ?', a: 'Oui. Demandez un véhicule discret au moment du rendez-vous et choisissez un créneau en soirée ou le week-end, sans majoration. Le devis et l’attestation vous sont envoyés directement. Prévenez seulement les personnes qui ont dormi chez vous ou qui y travaillent, afin qu’elles vérifient leur propre lit. Le reste du quartier n’est pas concerné.' },
    { q: 'Faut-il arracher une moquette murale infestée ?', a: 'Pas avant le traitement. En la retirant, vous risquez de faire tomber des insectes et des œufs dans toute la chambre. Le technicien en inspecte les bords et traite par la chaleur, le froid ou un protocole mixte. Une fois le second passage effectué, vous pourrez la déposer et reboucher les fentes qu’elle masquait.' },
    { q: 'Les punaises de lit peuvent-elles venir de la forêt de Bondy ?', a: 'Non. La punaise de lit vit près des dormeurs et arrive avec des bagages, des meubles ou du linge. Les punaises que l’on croise sous les arbres se nourrissent de plantes et ne piquent pas l’homme. Si vous hésitez, photographiez l’insecte sur un papier blanc : sa forme et sa couleur permettent de trancher rapidement.' },
    { q: 'Un lit médicalisé peut-il être traité contre les punaises ?', a: 'Oui, si vous nous décrivez le modèle et le matériel branché avant la visite. Le cadre, les articulations et les gaines sont examinés, puis le traitement est adapté. Prévenez également le fournisseur s’il s’agit d’un équipement loué. La personne s’installe dans une autre pièce pendant l’intervention et retrouve ensuite son lit habituel.' },
    { q: 'Combien de temps après les fêtes faut-il surveiller les lits prêtés ?', a: 'Comptez un bon mois. Un œuf éclot en 7 à 15 jours et donne un adulte en un mois environ dans une pièce chauffée. Faites un premier contrôle après le départ des invités, puis un second quatre semaines plus tard. Examinez les coutures, les lattes et le canapé, sans oublier les matelas remis au placard.' },
    { q: 'Que faire en urgence si ma fille étudiante trouve des punaises chez elle ?', a: 'Demandez-lui de rester dormir sur place, de photographier l’insecte et d’avertir son propriétaire par écrit. Elle ne doit pas déposer ses cartons chez vous avant la fin du traitement. Si elle est venue récemment, contrôlez la chambre qu’elle a occupée et lavez les draps à 60 °C. Le devis pour son logement est gratuit.' },
  ],
}
export default plus
