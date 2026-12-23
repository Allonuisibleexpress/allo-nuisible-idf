import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94047',
  signes: {
    titre: 'Mandres-les-Roses : apprendre à voir les punaises de lit avant de les sentir',
    intro: 'Un rosiériste retourne la feuille pour trouver le puceron. Faites de même avec votre literie : l’important se passe toujours sur l’envers.',
    items: [
      'Ses flancs débordent de ses pattes et lui donnent un air de minuscule tortue rousse. Dans une maison de village, on la surprend au **bord d’une boiserie peinte**, là où l’écaille se soulève.',
      'Claires comme un ongle, elles brunissent de mue en mue. Déplacez lentement le radio-réveil : son socle caoutchouté les abrite du jour à trente centimètres de l’oreiller.',
      'Des perles allongées, invisibles à qui regarde debout. Agenouillez-vous et suivez du doigt la **traverse du sommier** ; une rugosité inattendue mérite la lampe.',
      'Comme de l’encre de Chine tombée d’une plume. Sur un mur de plâtre ancien, les points s’élargissent en petite étoile ; sur un vernis, ils gardent du relief.',
      'Des plaques isolées, ou deux et trois à la suite. Chez un homme qui dort torse nu, elles montent aux épaules : la zone découverte change, l’insecte non.',
      'Tout y est à la fois : adultes, larves, enveloppes vides, points noirs. Fermez le tiroir sans claquer et notez l’emplacement, vous venez de localiser l’essentiel.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit : neuf chiffres mandrions qui aident à savoir où regarder',
    intro: 'Le village a gardé ses vieux murs et bâti autour. Cette double vie se lit dans les tableaux de l’Insee, où les maisons d’avant-guerre voisinent avec des logements loués de fraîche date.',
    lignes: [
      { i: 'Logements bâtis avant 1919', v: '173, soit 9,6 %', x: 'Près d’une résidence principale sur dix a plus d’un siècle. Enduits, alcôves et boiseries y demandent une lecture patiente.' },
      { i: 'Logements bâtis de 1919 à 1945', v: '132, soit 7,3 %', x: 'Des maisons aux cloisons de plâtre et aux parquets cloués, dont les clous ont fini par prendre du jeu.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '731, soit 40,5 %', x: 'Le gros du village moderne. On y inspecte d’abord les jonctions entre moquette, plinthe et cloison.' },
      { i: 'Maisons', v: '1 486, soit 76,7 %', x: 'Trois logements sur quatre environ. L’enquête reste familiale et remonte aux nuits passées ailleurs.' },
      { i: 'Ménages locataires', v: '457, contre 351 en 2012', x: 'Davantage de baux, donc davantage d’états des lieux : deux occasions, à l’entrée et à la sortie, de faire constater l’état des plinthes.' },
      { i: 'Ancienneté moyenne des locataires', v: '6,9 ans', x: 'Le temps d’oublier ce que disait l’état des lieux. Ressortez-le avant de signaler une trace.' },
      { i: 'Logements HLM loués vides', v: '196, contre 109 en 2012', x: 'Un parc qui a nettement grandi en onze ans, avec des occupants encore récents. Pour ces foyers, le bailleur est le premier numéro à composer.' },
      { i: 'Hommes vivant seuls', v: '233, contre 141 en 2012', x: 'Un lit, un canapé, un sac de sport. Peu de cachettes, à condition de ne pas laisser le linge au sol.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '178, soit 9,9 %', x: 'Un foyer sur dix découvre encore sa maison, ses bruits et ses recoins. C’est l’âge idéal pour un premier tour complet.' },
    ],
    note: 'Source : recensement de 2023, avec rappel de 2012 et de 2017. L’âge d’un mur renseigne sur ses fissures, il ne dit pas si quelqu’un y habite. Les punaises de lit ne figurent dans aucun recensement.',
  },
  logements: {
    titre: 'Du vieux mur au logement loué : le traitement des punaises de lit à Mandres-les-Roses',
    intro: 'Six portes, six intérieurs. La troisième colonne donne la technique, la dernière ce que vous pouvez préparer sans rien abîmer.',
    lignes: [
      { l: 'Maison de village d’avant 1919', risque: 'Alcôve, boiseries écaillées, parquet cloué', methode: '**Vapeur sèche** en passes lentes, froid sur les étoffes', preparer: 'Laisser les écailles de peinture en place' },
      { l: 'Pavillon de la plaine', risque: 'Jonction moquette et plinthe, chambres voisines', methode: '**Cryogénie** des couchages, vapeur en pourtour', preparer: 'Dégager le bas des murs sur une largeur de main' },
      { l: 'Logement social récent', risque: 'Chambre, coffret technique, palier', methode: 'Protocole **mixte** si le foyer a pris racine', preparer: 'Réunir bail, état des lieux et photos' },
      { l: 'Studio aménagé dans une annexe', risque: 'Lit unique, isolation bricolée, penderie', methode: 'Froid, puis contrôle des joints de panneaux', preparer: 'Prévenir l’occupant et la maison principale' },
      { l: 'Chambre d’un jeune au pair', risque: 'Valise, lit d’une place, bureau', methode: 'Neige carbonique, contrôle des chambres d’enfants', preparer: 'Prévoir un second jeu de draps' },
      { l: 'Logement rendu par son locataire', risque: 'Plinthes, prises, placards nus', methode: 'Inspection à vide, traitement là où une trace subsiste', preparer: 'Garder les compteurs ouverts jusqu’à la visite' },
    ],
    fin: 'Une maison à deux époques, vieux corps et extension, peut réunir deux lignes. Indiquez-le dans votre message, le devis gratuit en tiendra compte. Nos [tarifs](/tarifs/punaises-de-lit) précisent le reste.',
  },
  guide: {
    titre: 'Sept leçons mandrionnes pour ne plus laisser de place aux punaises de lit',
    intro: 'Du chevet encombré au siège-auto, du mur centenaire au dernier jour d’un bail : chaque leçon part d’un geste ordinaire et propose une façon un peu plus attentive de le faire.',
    blocs: [
      {
        t: 'La table de chevet, cinquante centimètres qui décident de tout',
        paras: [
          'Une lampe, trois romans, un verre, des mouchoirs, un chargeur, un baume pour les lèvres. Aucun meuble de la maison ne rassemble un tel bazar si près d’un dormeur. L’insecte y trouve l’ombre d’un livre, le creux d’un tiroir, la tiédeur d’un transformateur. Il lui suffit de quelques pas pour aller se nourrir et revenir digérer à couvert.',
          'Faites le vide une fois par trimestre. Tout sort sur un drap clair. Retournez le meuble, regardez le dessous du plateau, l’arrière et les coulisses. **Le fond du tiroir se retire** sur bien des modèles : c’est une simple feuille glissée dans une rainure, et cette rainure est exactement à la bonne taille. Prenez-la en photo avant de remonter le meuble, vous aurez un point de comparaison pour le trimestre suivant. Essuyez, laissez sécher, remettez le strict nécessaire.',
          'Vous trouvez des grains noirs ? Ne transférez pas les livres vers la bibliothèque du salon. Enfermez-les dans un sac transparent et gardez-les dans la chambre jusqu’à notre visite. Pour lire ces grains, aidez-vous de notre article sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit). Les petits objets qui supportent le grand froid iront au congélateur, à −20 °C, pendant 72 heures au moins. La lampe et les appareils électriques seront examinés à part. Le chevet, lui, se traite avec le lit, comme s’il en faisait partie.',
        ],
      },
      {
        t: 'Un mur centenaire se lit comme un visage',
        paras: [
          'Plus de trois cents résidences principales de la commune ont été bâties avant 1946. Un mur de cet âge a vécu. Il porte des couches de peinture, des reprises d’enduit, une fissure qui se rouvre chaque hiver. Le jour, on le trouve charmant. La nuit, ces reliefs forment un réseau de galeries à hauteur de matelas, surtout dans une alcôve où le lit est tenu par trois côtés.',
          'Observez sans gratter. Une écaille de peinture soulevée peut cacher des mues, et la faire tomber disperse ce qu’elle abritait. Tracez au crayon **un petit cercle autour de chaque point suspect** et photographiez l’ensemble avec un mètre ruban. Si les peintures sont anciennes, évitez de toute façon de les poncer sans avis : la poussière peut contenir du plomb, et c’est un sujet à part entière.',
          'La [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) rend ici de grands services. Elle avance dans la fissure sans dissoudre l’enduit ni gorger le plâtre. Un rebouchage vient plus tard, à la fin du traitement des punaises de lit, avec un produit adapté au support. Demandez conseil à un peintre pour un mur humide ou friable. Et si la chambre s’y prête, sortez le lit de l’alcôve : vous gagnerez trois côtés d’inspection.',
        ],
      },
      {
        t: 'La voiture, une pièce de plus quand il n’y a pas de gare',
        paras: [
          'Dans un village sans train, on passe une bonne part de sa vie au volant. L’habitacle transporte les courses, le judo, la valise de mamie, le fauteuil trouvé en route. Personne n’y dort la nuit, sauf un enfant sur la banquette. Les punaises n’ont donc guère de raison d’y fonder une colonie. Elles peuvent en revanche y passer quelques jours, accrochées à un sac.',
          'Prenez la lampe après chaque transport de literie ou de meuble. **Les rails des sièges, le coffre et le siège-auto** sont les trois endroits à voir. La housse du siège-auto se retire et se lave selon sa notice ; la coque, elle, se brosse dehors, sangles déroulées. Aspirez les tapis, secouez-les dehors, puis videz l’aspirateur dans un sac noué. Ne vaporisez rien : un habitacle fermé concentre les produits, et vos enfants y respirent chaque matin.',
          'Si vous craignez un passage chez vous depuis la voiture, surveillez les manteaux et les sacs plutôt que les pneus. Une patère, un banc, un carrelage dégagé : l’entrée fait barrage. Les conducteurs qui covoiturent apprécieront également que l’on prévienne avec franchise. Notre article [punaises de lit et voiture](/blog/punaises-de-lit-voiture) répond aux questions les plus courantes, notamment sur l’effet de la chaleur en été.',
        ],
      },
      {
        t: 'Rendre un logement : une sortie propre, preuves en main',
        paras: [
          'Les locataires mandrions restent 6,9 ans en moyenne. Le jour du départ, on nettoie le four, on rebouche les trous de cadres, on oublie les plinthes. Or le locataire suivant dormira contre le même mur. Une vérification avant l’état des lieux de sortie protège votre dépôt de garantie autant que sa première nuit.',
          'Quand la chambre est vide, prenez dix photos : les quatre angles, les prises, le dessous de la fenêtre, l’intérieur du placard. **Si vous avez eu un traitement pendant le bail**, joignez l’attestation. Elle établit que le problème a été signalé et réglé. Si vous découvrez des traces au dernier moment, dites-le. Cacher l’affaire vous exposerait à un litige, et vos propres cartons sont peut-être concernés. Ouvrez-les au nouveau domicile un par un, hors de la chambre, en commençant par le linge.',
          'De l’autre côté du bail, le bailleur gagne à organiser un contrôle entre deux occupants. Le logement est accessible, sans meuble à déplacer ni calendrier à négocier. Un traitement ciblé, s’il est nécessaire, se glisse avant la remise des clés, avec un second passage dix à quinze jours plus tard. Prévoyez donc ce délai avant de promettre une date d’entrée. Pour savoir qui règle quoi, relisez [notre dossier sur la prise en charge](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
      {
        t: 'Accueillir une jeune fille au pair ou un étudiant étranger',
        paras: [
          'Une grande maison, des enfants, une chambre libre : l’idée d’un accueil au pair fait son chemin. Le jeune arrive de loin, avec tout ce qu’il possède dans une valise. Il a peut-être dormi dans deux auberges avant votre porte. On l’attend avec des fleurs, pas avec une loupe. Tout est affaire de présentation.',
          'Préparez une chambre accueillante et facile à inspecter : lit sur pieds, housse intégrale, draps clairs, un grand bac pour la valise vide. Proposez une machine à l’arrivée, « pour repartir avec du linge frais ». Personne ne refuse. Expliquez **la règle de la maison, valable pour tous** : on signale les boutons et les taches sans gêne, et l’on ne change pas de lit sans en parler.',
          'Au fil des mois, l’étudiant voyage. Un week-end à Londres, une semaine de ski, une amie de passage. Reprenez l’habitude de la machine à chaque retour, y compris pour vos propres enfants. Si une trace apparaît dans sa chambre, rassurez-le d’abord : il redoute sûrement de perdre sa place. Faites ensuite contrôler les chambres du même étage, et prévenez l’organisme d’accueil si le séjour comportait un autre hébergement. Le jour de son départ, reprenez la même inspection qu’à l’arrivée, et offrez-lui une machine de plus pour la route.',
        ],
      },
      {
        t: 'Entre deux visites : les quinze jours où il ne faut pas en faire trop',
        paras: [
          'Le premier passage est terminé, l’envie de tout récurer est immense. Retenez-la. Certains œufs peuvent avoir survécu à l’abri d’un joint, et ils éclosent en 7 à 15 jours ([reconnaître les œufs](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer)). Les jeunes chercheront un repas. Si vous dormez à votre place habituelle, elles sortiront là où le technicien les attend. Si vous avez fui au salon, elles vous y chercheront.',
          'Votre rôle tient en trois verbes. **Dormir, observer, noter**. Dormez dans votre lit, tiré du mur. Observez le drap au matin, sans démonter le sommier. Notez ce qui est nouveau, avec la date. Trouver une petite larve au neuvième jour n’est pas une mauvaise nouvelle : elle sort de l’œuf, et le second passage est fait pour elle.',
          'Laissez aux objets leur place provisoire. Les sacs fermés restent fermés, les meubles restent écartés. Si un insecticide a été posé dans une fente, évitez l’eau à cet endroit. Le ménage courant de la cuisine et du salon, lui, continue normalement : passez l’aspirateur, jetez le sac dehors, vivez. Refusez en revanche l’ajout d’un produit personnel, même recommandé avec passion par un collègue, car il perturberait le protocole. Un doute sérieux ? Une photo par WhatsApp, et nous vous dirons si cela peut attendre la date prévue.',
        ],
      },
      {
        t: 'Vivre seul, vivre léger : profiter d’un logement simple',
        paras: [
          'Les hommes seuls sont passés de 141 à 233 en onze ans, les femmes seules sont 217. Leur atout est la simplicité : un lit principal, peu de textiles, des horaires choisis. Leur faiblesse est l’absence de contradicteur. On remet au lendemain, on dort sur le canapé, on achète une bombe. Deux semaines passent, et une affaire de lit devient une affaire d’appartement.',
          'Fixez-vous une limite dès aujourd’hui : **au deuxième matin suspect, une photo part**. À nous, à un frère, à une voisine, peu importe, mais elle part. L’exterminateur ne juge ni la vaisselle ni le linge au sol. Il a besoin d’un accès au lit et d’une description honnête. En urgence, une demande bien illustrée permet de proposer plus vite une date adaptée.',
          'La même simplicité aide ensuite à tenir dans la durée. Pas besoin de grandes résolutions. Choisissez un cadre de lit ouvert, deux parures claires, un panier à linge à couvercle. Rangez le sac de sport dans l’entrée, vidé le soir de la séance. Si vous partagez votre temps entre deux logements, chez un parent ou une compagne, dites-le au moment du devis : les deux adresses devront être regardées. Un traitement des punaises de lit réussi dans l’une et ignoré dans l’autre donnerait l’impression d’un échec, alors que l’insecte aurait seulement refait le trajet avec vous.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Mandres-les-Roses : quinze jours, puis une année tranquille',
    intro: 'Exemple type : une maison ancienne avec extension, deux enfants, une étudiante au pair, une alcôve et un chevet suspects.',
    etapes: [
      { t: 'Jour du message', x: 'L’étudiante montre une tache sur son drap, le père vérifie l’alcôve voisine. Six photos nous parviennent, avec un croquis de l’étage.' },
      { t: 'Jour du devis', x: 'Deux chambres à traiter, une troisième à contrôler, l’extension hors du périmètre. Le prix figure en bas de page, avant tout déplacement.' },
      { t: 'Veille du passage', x: 'Les tiroirs des chevets sont vidés dans des sacs transparents. Chacun prépare ses draps propres pour le soir.' },
      { t: 'Passage un', x: 'Vapeur dans les fissures cerclées au crayon, froid sur les matelas. Le lit quitte l’alcôve pour quelques semaines.' },
      { t: 'Passage deux', x: 'Dix à quinze jours après. Une larve signalée au neuvième matin a été notée, son point d’origine est repris en priorité.' },
      { t: 'Douze mois', x: 'Attestation au classeur, garantie en cours sur les pièces traitées. Le chevet se vide au printemps, puis à l’automne.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Mandres-les-Roses : six demandes légitimes avant de donner votre accord',
    intro: 'Vous confiez vos nuits à une société de désinsectisation. Elle peut bien vous accorder dix minutes au téléphone pour éclaircir ces points.',
    criteres: [
      { t: 'Expliquez-moi le bâti', x: 'Qu’allez-vous faire d’un plâtre ancien, d’une boiserie peinte ? Une hésitation est permise, une réponse passe-partout l’est moins.' },
      { t: 'Donnez-moi le prix', x: 'Studio ou T1 : **290 € TTC** au départ chez nous. Autre logement : devis gratuit, reçu par écrit, sans avoir à céder sur le pas de la porte.' },
      { t: 'Inscrivez les deux passages', x: 'Ils sont compris et espacés de 10 à 15 jours. L’écart s’explique simplement : il laisse aux œufs le temps d’éclore.' },
      { t: 'Montrez-moi votre certificat', x: 'Le **Certibiocide** répond à une obligation pour l’usage des insecticides professionnels. Une copie par message convient très bien.' },
      { t: 'Dites-moi ce que je garde', x: 'Matelas, lit ancien, fauteuil : demandez ce qui sera traité avant de jeter quoi que ce soit. Vous éviterez des dépenses de remplacement.' },
      { t: 'Engagez-vous pour un an', x: 'C’est la durée de notre garantie, confirmée par une attestation utile au bailleur comme au futur acheteur.' },
    ],
  },
  faq: [
    { q: 'Peut-on trouver des punaises de lit dans une table de nuit ?', a: 'Oui, c’est même l’un des premiers meubles à contrôler après le lit. Sortez les tiroirs, regardez leur fond, les coulisses et l’arrière du meuble. Vérifiez aussi le socle de la lampe et la tranche des livres. En présence de taches ou de mues, gardez le contenu dans un sac fermé, dans la même chambre, jusqu’à l’inspection.' },
    { q: 'Est-il normal de voir une punaise après le premier traitement ?', a: 'Oui, cela peut arriver dans les deux semaines qui suivent, car des œufs éclosent en 7 à 15 jours. Notez la date et l’endroit, prenez une photo et restez dans votre lit. Le second passage est prévu pour éliminer ces jeunes insectes. Si vous en voyez plusieurs adultes, prévenez-nous sans attendre le rendez-vous.' },
    { q: 'Une voiture peut-elle être infestée par des punaises de lit ?', a: 'C’est possible, mais inhabituel, puisque l’on n’y dort pas chaque nuit. Le risque apparaît après le transport d’un matelas ou d’un bagage contaminé. Contrôlez les rails des sièges, le coffre et le siège-auto, aspirez puis surveillez. Ne diffusez aucun produit dans l’habitacle. Si des traces persistent, demandez conseil avant de transporter d’autres textiles.' },
    { q: 'Faut-il signaler des punaises lors de l’état des lieux de sortie ?', a: 'Oui, la franchise vous protège. Présentez vos courriers au bailleur, les photos et l’attestation de traitement s’il a eu lieu. Un signalement tardif reste préférable au silence, car vos meubles peuvent emporter le problème. Conservez une copie de l’état des lieux signé. En cas de désaccord, une association de locataires ou l’Adil vous renseignera.' },
    { q: 'Comment accueillir un étudiant sans le vexer sur la question des punaises ?', a: 'Présentez les précautions comme une habitude de la maison, la même pour tous. Une machine dès l’arrivée, une valise rangée dans un bac, une housse sur chaque matelas. Précisez que l’on peut signaler un bouton sans crainte. Cette simplicité encourage la confiance et permet d’agir tôt, avant que d’autres chambres de Mandres-les-Roses soient concernées.' },
    { q: 'Un lit en alcôve est-il plus difficile à protéger ?', a: 'Oui, parce que trois de ses côtés touchent un mur. On inspecte moins bien, et les fissures sont à portée immédiate du matelas. Si l’espace le permet, avancez le lit de vingt centimètres ou installez-le ailleurs. À défaut, choisissez un sommier léger que l’on tire facilement, une housse claire, et contrôlez les parois chaque mois.' },
  ],
}
export default plus
