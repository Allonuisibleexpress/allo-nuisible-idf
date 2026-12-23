import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94067',
  signes: {
    titre: 'Dans un appartement bourgeois de Saint-Mandé : six indices de punaises de lit, du capiton à la corniche',
    intro: 'Les décors anciens sont généreux en ombres. Éteignez le plafonnier, gardez une seule lampe, et déplacez-la lentement : les reliefs, les taches et les insectes se détachent mieux qu’en pleine lumière.',
    items: [
      'Brun acajou, la forme d’une goutte écrasée. Elle se fond dans une tête de lit **capitonnée** : écartez les plis autour de chaque bouton, un par un, avec le pouce.',
      'Cinq tailles différentes avant l’âge adulte. En trouver plusieurs au même endroit indique que l’insecte se reproduit chez vous et n’est pas de passage.',
      'Rangés le long d’un galon ou d’une passementerie, ils passent pour un défaut de couture. Une loupe de philatéliste tranche en une seconde.',
      'Sur un **papier peint fleuri**, on ne les voit pas. Passez la main sur le mur derrière le lit : une tache récente laisse une trace brune sur un mouchoir humide.',
      'Au poignet, à la taille, sous l’élastique du pyjama. Si vous vivez sans témoin, photographiez chaque matin la même zone, à la même distance.',
      'Derrière une plinthe haute ou dans l’angle d’une alcôve, l’amas mêle mues, œufs et adultes. Ne passez pas de brosse : elle projetterait tout dans la **rainure du parquet**.',
    ],
  },
  chiffres: {
    titre: 'Saint-Mandé, âge des murs et mode de vie : neuf indicateurs pour mieux affronter les punaises de lit',
    intro: 'Une commune de poche, bâtie tôt et habitée pour près de moitié par des ménages d’une seule personne : c’est ce que l’on retient des tableaux de l’Insee. Leur lecture dit surtout où passer du temps.',
    lignes: [
      { i: 'Logements achevés avant 1919', v: '2 201, soit 21,4 %', x: 'Plus d’un sur cinq. Alcôves, corniches et portes doubles : la recherche se fait à la verticale autant qu’au sol.' },
      { i: 'Logements achevés de 1919 à 1945', v: '2 284, soit 22,3 %', x: 'Avec la ligne précédente, une large part du parc a connu l’avant-guerre et ses cloisons de briques creuses.' },
      { i: 'Ménages d’une seule personne', v: '5 100, soit 48,7 %', x: 'Ils étaient 4 259 en 2017. Personne pour confirmer un doute : une photo envoyée fait office de second avis.' },
      { i: 'Femmes vivant seules', v: '3 161, soit 30,2 % des ménages', x: 'Nous pouvons porter le matelas, tirer l’armoire et convenir d’un horaire où une proche sera présente.' },
      { i: 'Habitants de 80 ans et plus', v: '1 403, soit 6,7 %', x: 'La préparation se partage avec la famille ou l’aide à domicile ; nous disons à chacun ce qu’il a à faire, et ce qu’il peut laisser tranquille.' },
      { i: 'Studios et pièces uniques', v: '1 706, contre 1 365 en 2017', x: 'Parmi eux, d’anciennes chambres de service. Un lit, une fenêtre de toit, et un palier partagé.' },
      { i: 'Ancienneté des propriétaires', v: '17,7 ans en moyenne', x: 'Des appartements remplis de souvenirs et de textiles. Le tri se fait par distance au lit, pas par valeur sentimentale.' },
      { i: 'Maisons', v: '327, soit 2,7 %', x: 'Si peu de maisons que chaque traitement, ou presque, concerne au moins un mur commun.' },
      { i: 'Hôtel', v: '1 établissement, 35 chambres', x: 'Une petite adresse où deux chambres bloquées se remarquent : un contrôle régulier y pèse moins lourd qu’une fermeture.' },
    ],
    note: 'D’après l’Insee : recensement de 2023 pour les logements et les habitants, 1er janvier 2026 pour l’hôtel. L’âge d’un immeuble influe sur la durée d’une inspection, il ne condamne personne à avoir des punaises. Les chiffres de santé publique sont dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Alcôve, chambre sous les toits ou résidence : le traitement des punaises de lit à Saint-Mandé, cas par cas',
    intro: 'Ici, on soigne autant le décor que le problème. Chaque ligne précise ce que nous utilisons et ce que nous évitons d’abîmer.',
    lignes: [
      { l: 'Grand appartement chaussée de l’Étang', risque: 'Tête de lit capitonnée, doubles rideaux, tapis de laine', methode: '**Neige carbonique** sur les étoffes, vapeur au parquet', preparer: 'Laisser les rideaux en place, dégager leur bas' },
      { l: 'Chambre de service aménagée', risque: 'Lit une place, soupente, porte sur le couloir', methode: 'Froid et vapeur, contrôle du palier avec accord', preparer: 'Mettre les affaires dans deux sacs et laisser le lit monté' },
      { l: 'Deux-pièces ancien proche de Bérault', risque: 'Cheminée condamnée, placard sous fenêtre, parquet', methode: 'Protocole **mixte**, insecticide dans les fentes du foyer', preparer: 'Vider le placard et ôter la plaque si elle se retire' },
      { l: 'Résidence d’après-guerre à la Tourelle', risque: 'Gaine de cuisine, cloison de chambre, convertible', methode: 'Traitement du logement et avis au syndic', preparer: 'Repérer les étages où une plainte est connue' },
      { l: 'Appartement prêté pendant les congés', risque: 'Lit des invités, dessous du canapé, vestiaire', methode: 'Inspection, puis cryogénie si une trace est confirmée', preparer: 'Retrouver les dates de séjour de chacun' },
      { l: 'Chambre garnie de meubles anciens', risque: 'Assemblages, marqueterie, dessous de tiroirs', methode: 'Vapeur dosée sur bois brut, froid sur les garnitures', preparer: 'Signaler les vernis fragiles et les pièces de valeur' },
    ],
    fin: 'Une chambre de service ou un studio relève de notre premier tarif : 290 € TTC, deux passages compris. Un grand appartement se chiffre gratuitement, sur photos et selon les pièces concernées ; la page [tarifs du traitement](/tarifs/punaises-de-lit) détaille la démarche.',
  },
  guide: {
    titre: 'Punaises de lit à Saint-Mandé : l’art de protéger un intérieur ancien sans le dénaturer',
    intro: 'Des étoffes, des tapis, une alcôve, une amie qui arrose les plantes en août. La vie saint-mandéenne a ses raffinements ; ils demandent quelques attentions. Sept chapitres, à lire dans l’ordre que vous voudrez.',
    blocs: [
      {
        t: 'Laine, soie, manteau de famille : la garde-robe qui ne supporte pas 60 °C',
        paras: [
          'Le conseil habituel tient en un chiffre, 60 °C, et il ruinerait la moitié de votre penderie. Respirez : les punaises de lit ne mangent pas les tissus, contrairement aux mites. Elles s’y abritent, et uniquement si le vêtement se trouve près d’un couchage. L’armoire du couloir est donc bien moins exposée que **la chaise où l’on pose sa robe le soir**.',
          'Faites trois groupes. Le lavable part en machine. Le délicat de petite taille, pulls, foulards, gants, passe au congélateur à −20 °C pendant 72 heures au moins, dans un sac fermé que l’on rouvre une fois revenu à température. Le reste, costumes et manteaux, se regarde à plat sur un drap clair : dessous de col, ourlets, poches, doublure.',
          'Si vous comptez sur le pressing, prévenez-le avant de déposer quoi que ce soit et transportez les pièces dans un sac noué. Certains vêtements resteront simplement en housse hermétique pendant le protocole, à l’écart de la chambre. Dites-nous lesquels vous importent le plus. Une fois l’affaire close, rendez à chaque vêtement un cintre et un peu d’espace : une penderie tassée ne s’inspecte pas. Le détail des méthodes, matière par matière, figure dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'L’alcôve, la cheminée et la corniche : lire un décor ancien',
        paras: [
          'Un lit logé dans une alcôve touche trois parois. C’est charmant et c’est commode pour un insecte qui se déplace en marchant. Avancez le sommier de vingt centimètres, éclairez les trois côtés, puis levez la tête. Les corniches ne sont pas décoratives pour tout le monde : une fente entre staff et mur, juste au-dessus de l’oreiller, vaut une plinthe.',
          'La cheminée condamnée mérite le même intérêt. Derrière le tablier métallique ou la plaque de contreplaqué, l’espace est sec, sombre et **jamais visité**. Si elle se trouve dans la chambre, retirez la plaque quand c’est possible, regardez son pourtour avec une lampe et remettez-la. Ne versez rien dans le conduit. Un papier peint qui bâille au-dessus du lambris se recolle après la visite, jamais avant : il nous montre peut-être un passage.',
          'Un traitement des punaises de lit respecte très bien ces décors, à condition de choisir le bon outil. La vapeur sèche suit les joints du parquet et des boiseries ; le froid s’occupe des tissus tendus. Sur un staff peint ou une marqueterie, le technicien réduit la puissance ou s’abstient, et vous le dit. Demandez-lui de faire un essai sur une partie cachée : il ne le prendra pas mal, et vous serez rassuré sur la tenue de la peinture ou du vernis. Voir le déroulé d’une intervention sur [une tête de lit traitée au froid](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16).',
        ],
      },
      {
        t: 'Les clés confiées en août : quelqu’un dort chez vous',
        paras: [
          'Une nièce garde le chat, un collègue profite de l’appartement, une étudiante arrose les plantes et reste dormir. Vous êtes loin, elle est ravie, et le lit accueille un dormeur de plus, avec son sac. En général, tout se passe bien. Demandez simplement où cette personne a dormi la semaine d’avant, comme vous lui demanderiez si elle a le numéro du plombier.',
          'Préparez son arrivée. Un couchage désigné, **un seul**, garni d’un drap clair. Une chaise ou un porte-bagages, pour que le sac ne reste pas au sol. Une corbeille pour les draps usagés, avec consigne de lancer la machine le dernier matin. Laissez un mot aimable qui explique où se trouve l’aspirateur, et un numéro à appeler si quelque chose cloche.',
          'À votre retour, commencez par ce lit avant de défaire vos propres bagages. Vous saurez ainsi, si un indice apparaît, qui de vous ou de votre hôte l’a rapporté, ce qui évite un malentendu. Vous découvrez une punaise ? Appelez la personne en premier : elle a peut-être rapporté l’insecte chez elle, et votre coup de fil lui rendra service.',
        ],
      },
      {
        t: 'Faire venir un chien : quand la détection canine a du sens',
        paras: [
          'Dans un grand appartement, chercher à l’œil nu prend du temps et laisse parfois un doute. Un chien dressé repère l’odeur de l’insecte vivant là où la lampe ne montre rien : derrière un lambris, sous un parquet, dans un piano. Nous pouvons organiser cette visite **sur devis**. Elle ne remplace pas un traitement, elle dit où le faire.',
          'Quand y penser ? Avant d’emménager dans un appartement resté fermé. Après un traitement ancien dont on n’a gardé aucun papier. Dans une copropriété où trois personnes se grattent à trois étages, sans que l’on sache d’où part le problème. Ou pour un bureau, quand un salarié a signalé un cas et que l’on souhaite rassurer sans vider la salle. En revanche, si vous avez déjà un insecte dans un bocal, le chien ne vous apprendra rien.',
          'La veille, évitez les parfums d’intérieur, les produits ménagers forts et les insecticides, qui brouillent le travail du nez. Le jour venu, éloignez vos animaux et laissez les pièces calmes. Le maître vous montre les endroits marqués, et nous confirmons à la lampe avant de proposer quoi que ce soit. Tout est expliqué dans [la détection canine](/blog/detection-canine-punaises-de-lit).',
        ],
      },
      {
        t: 'Chambre à part : deux lits, deux histoires',
        paras: [
          'L’un ronfle, l’autre lit tard, un troisième se lève à cinq heures. Dormir séparément est banal, et cela change la manière d’enquêter. Chacun a son matelas, son linge, sa table de nuit, donc sa propre surveillance à tenir. Quand un seul des deux est piqué, on dispose d’un renseignement précieux : **le foyer est de son côté du couloir**.',
          'Profitez-en sans tout bouleverser. Gardez les deux chambres telles qu’elles sont, chacun dans la sienne. Ne rejoignez pas votre conjoint « le temps que ça passe », car vous lui apporteriez le problème avec votre oreiller. Évitez d’échanger les plaids et les livres de chevet, et laissez chaque lampe de poche dans sa chambre. Lavez les draps des deux lits le même jour, dans deux tournées distinctes.',
          'Lors de la visite, nous inspectons les deux pièces et le trajet entre elles, tapis compris. Il arrive qu’une seule ait besoin d’un traitement des punaises de lit, l’autre d’un simple contrôle au second passage. Cette précision allège le devis. Dites-nous aussi où dort le chien, et qui fait la sieste sur quel canapé : dans un appartement calme, ces habitudes tracent une carte.',
        ],
      },
      {
        t: 'Louer pour la première fois sa chambre sous les toits',
        paras: [
          'Une ancienne chambre de service, repeinte et meublée, trouve vite preneur. Avant de publier l’annonce, passez-y une heure, assis par terre. Regardez la soupente, le dessous du lavabo, le pourtour de la lucarne, le seuil de la porte. Le couloir commun compte autant : qui dort derrière les autres portes, et **qui a la charge de cette partie de l’immeuble** ?',
          'Côté mobilier, choisissez ce qui se vérifie. Un cadre métallique à lattes, un matelas neuf sous housse zippée, une étagère ouverte plutôt qu’un placard récupéré. Remettez à l’occupant une page d’accueil : comment aérer, où étendre le linge, qui appeler. Ajoutez-y une phrase sur les insectes, sans dramatiser. Il vous préviendra plus vite.',
          'Fixez une petite visite à date connue, à la rentrée et au printemps par exemple, avec son accord. Si une alerte survient, le traitement des punaises de lit d’une si petite pièce va vite ; c’est le palier qui demande de la diplomatie, surtout quand un point d’eau est partagé. Proposez aux autres propriétaires un contrôle dans la même matinée, chacun gardant son devis et sa liberté de décision. Vous éviterez que l’insecte fasse le tour de l’étage pendant que l’on s’écrit.',
        ],
      },
      {
        t: 'Tapis, coussins, plaids : combien de textiles autour du lit ?',
        paras: [
          'Comptez-les ce soir. Le tapis de laine, la descente de lit, le couvre-lit matelassé, quatre coussins, deux plaids, les embrasses, la jupe du sommier. Une chambre raffinée peut en réunir une quinzaine. Chacun est un relais entre le sol et le dormeur, et aucun ne passe chaque semaine en machine. La **jupe de sommier**, surtout, cache précisément ce qu’il faudrait voir.',
          'Sans renoncer à tout, allégez le bas. Supprimez ce qui touche terre, gardez ce qui reste en hauteur. Le tapis recule d’un pas, le couvre-lit se plie sur une chaise pour la nuit, les coussins de décoration rejoignent le fauteuil. Le lit gagne quatre pieds visibles, et vous, une vue dégagée sur le parquet.',
          'Un tapis de valeur ne se traite pas comme une moquette de bureau. Ne le roulez pas pour le porter chez un ami, ne le battez pas à la fenêtre. Signalez-le-nous : son revers et ses franges seront examinés, puis traités à sec par le froid si une trace le justifie. Pour le reste, une [housse intégrale](/blog/housse-anti-punaises-de-lit) sur le matelas rendra le contrôle bien plus rapide.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans un cinq-pièces de Saint-Mandé : un exemple type, pièce par pièce',
    intro: 'Situation type : une veuve de soixante-dix ans, un grand appartement ancien, une nièce logée en août. En septembre, des taches apparaissent sur la tête de lit de la chambre d’amis.',
    etapes: [
      { t: 'Un coup de téléphone', x: 'Elle préfère la voix aux messages. Nous écoutons, puis sa fille nous transmet des photos du capiton et du parquet.' },
      { t: 'Une estimation posée', x: 'Le devis, gratuit, liste une chambre à traiter, une autre à contrôler et les objets à préserver. Il est relu en famille.' },
      { t: 'Une préparation légère', x: 'Pas question de vider cinq pièces. On regroupe les textiles proches du lit, on lave ce qui se lave, on laisse les livres.' },
      { t: 'La première matinée', x: 'Bouton après bouton, le capiton est traité au froid. La vapeur suit les lames et l’embrasure ; une fente du foyer reçoit un insecticide.' },
      { t: 'La seconde matinée', x: 'Mêmes lampes, mêmes endroits, dix à quinze jours plus tard. La chambre principale est contrôlée de nouveau, sans qu’aucune trace n’y soit relevée.' },
      { t: 'La paix revenue', x: 'L’attestation part chez le syndic et dans le tiroir du secrétaire. La nièce a été prévenue. La garantie dure un an.' },
    ],
  },
  choisir: {
    titre: 'Un intérieur ancien, des punaises de lit : comment choisir votre entreprise à Saint-Mandé',
    intro: 'Vous confiez un décor autant qu’un problème. Une bonne société de désinsectisation accepte d’être jugée sur les deux.',
    criteres: [
      { t: 'Le respect des matières', x: 'Demandez ce qui sera posé sur le chêne, la laine et le capiton. Une réponse unique pour les trois doit vous inquiéter.' },
      { t: 'La clarté du tarif', x: 'Une chambre de service, un studio ou un T1 débutent à **290 € TTC**. Pour cinq pièces, exigez un détail ligne par ligne, avant tout rendez-vous.' },
      { t: 'La patience', x: 'Une inspection sérieuse prend le temps d’ouvrir, de retourner, d’éclairer. Méfiez-vous d’un exterminateur qui repart en dix minutes.' },
      { t: 'La qualification', x: 'Le certificat Certibiocide autorise l’emploi des insecticides professionnels. Il est personnel et daté : vérifiez le nom.' },
      { t: 'La double visite', x: 'Une première pour traiter, une seconde pour les larves nées depuis. Les deux forment un tout, avec un prix unique.' },
      { t: 'La trace écrite', x: 'Attestation, pièces vues, durée de garantie d’un an : ces lignes rassurent une famille, un syndic ou un futur locataire.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit abîment-elles la laine et la soie ?', a: 'Non, elles se nourrissent de sang et laissent les fibres intactes. Des trous dans un pull font plutôt penser aux mites ou aux [anthrènes](/anthrenes/saint-mande). En revanche, un vêtement posé près du lit peut leur servir de cachette ou porter une tache. Regardez le dessous du col, les ourlets et la doublure avant de le ranger.' },
    { q: 'Peut-on traiter une tête de lit capitonnée sans la découdre ?', a: 'Oui. La neige carbonique pénètre les plis à sec et agit au contact de l’insecte, sans mouiller le rembourrage. Le technicien travaille bouton par bouton, puis examine le dos du panneau et ses fixations murales. S’il soupçonne un foyer à l’intérieur du cadre, il vous le montre et vous propose une solution avant d’aller plus loin.' },
    { q: 'Comment se passe une détection canine dans un appartement de Saint-Mandé ?', a: 'Un chien dressé parcourt les pièces avec son maître et marque les endroits où il perçoit l’odeur de punaises vivantes. La visite s’effectue sur devis. Aérez la veille, évitez parfums et insecticides, éloignez vos animaux. Chaque marquage est ensuite contrôlé à la lampe, afin de décider d’un traitement ciblé ou de lever le doute.' },
    { q: 'La cheminée condamnée de ma chambre peut-elle cacher des punaises ?', a: 'C’est possible si elle se trouve près du lit, car le pourtour de la plaque offre une fente sombre et sèche. Retirez le panneau s’il est simplement posé, et examinez ses bords. S’il est scellé, photographiez les joints. N’introduisez aucun fumigène dans le conduit : la fumée se répandrait dans l’immeuble et les insectes se disperseraient.' },
    { q: 'Mon mari et moi dormons séparément : faut-il traiter les deux chambres ?', a: 'Les deux doivent être inspectées, mais une seule peut suffire au traitement. Gardez chacun votre lit jusqu’à la visite, sans échanger d’oreillers ni de couvertures. Le technicien suit le trajet entre les pièces et adapte le devis à ce qu’il constate. La chambre saine sera regardée de nouveau lors du second passage.' },
    { q: 'Une personne âgée seule à Saint-Mandé a des punaises : comment réagir en urgence ?', a: 'Téléphonez-nous avec elle, un soir ou un dimanche si besoin, au 07 68 07 72 19. Ne videz pas ses armoires et ne l’installez pas ailleurs sans avoir contrôlé ses affaires. Changez les draps, éloignez le lit du mur, retirez les tapis du passage. Nous organisons la suite avec la famille, étape par étape.' },
  ],
}
export default plus
