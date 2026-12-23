import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93001',
  signes: {
    titre: 'Punaises de lit à Aubervilliers : les indices à repérer dans un petit logement',
    intro: 'Dans une pièce unique, l’insecte n’a pas à marcher loin et vous non plus. Un tour complet prend un quart d’heure : le lit, ce qui le touche, puis ce qui touche ce qui le touche.',
    items: [
      'Après un repas, elle gonfle et vire au rouge sombre. Dans un studio des **Quatre-Chemins**, regardez la face cachée de l’étagère fixée au-dessus de l’oreiller et le bord du rideau.',
      'Elles muent cinq fois et laissent chaque fois une enveloppe vide, couleur de miel clair. Ces peaux s’accumulent sous les patins du lit et dans le rail de la banquette.',
      'Collés un par un dans un creux, ils résistent au chiffon. Dans une rue ancienne du **centre-ville**, éclairez la rainure entre la plinthe et le mur, puis le cadre de la porte.',
      'Une tache isolée peut venir d’un stylo ; une dizaine au même endroit, non. À la **Maladrerie**, contrôlez aussi l’arrière des coussins d’une banquette construite sur mesure.',
      'Une ligne de boutons sur l’avant-bras oriente vers la punaise sans la prouver. Cherchez dans l’heure un insecte ou une goutte de sang écrasée sur le drap.',
      'Plusieurs générations serrées dans la même fente. Au bord d’un matelas posé sur palettes, c’est le bois brut qui les abrite : retournez la planche avant d’accuser la mousse.',
    ],
  },
  chiffres: {
    titre: 'Aubervilliers en neuf chiffres, lus par un technicien des punaises de lit',
    intro: 'Petites surfaces, bail en poche, arrivées récentes : les tableaux du recensement dessinent une ville qui bouge. Ils ne disent rien du nombre de punaises ; ils aident en revanche à savoir par où commencer une visite.',
    lignes: [
      { i: 'Logements d’une pièce', v: '6 569, soit 18,6 %', x: 'Ils étaient 3 950 en 2012. Un seul volume pour dormir, cuisiner et ranger : on le traite d’un bloc, sans zone laissée pour plus tard.' },
      { i: 'Locataires', v: '27 537, soit 77,9 % des ménages', x: 'La première personne à prévenir a donc un nom sur le bail. Gardez son adresse postale à portée de main, pas seulement son téléphone.' },
      { i: 'Hommes vivant seuls', v: '8 582, soit 23,9 % des ménages', x: 'Ils étaient 4 947 en 2012. Personne ne voit votre dos à votre place : photographiez-le dans le miroir de la salle de bains.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '4 698, soit 13,3 %', x: 'Le renouvellement est réel. Un état des lieux d’entrée avec photos du lit et des plinthes prend ici tout son intérêt.' },
      { i: 'Pièces par personne chez ces nouveaux arrivants', v: '1,1', x: 'À peine plus d’une pièce chacun : le couchage de l’un sert de canapé à l’autre, et l’inspection inclut les deux usages.' },
      { i: 'Logements achevés de 1919 à 1945', v: '4 645, soit 13,2 %', x: 'Des murs repris dix fois, des plinthes superposées. Entre deux couches, l’épaisseur d’une carte suffit à l’insecte.' },
      { i: 'Logements achevés de 2006 à 2020', v: '8 421, soit 24,0 %', x: 'Près d’un logement sur quatre. On y surveille les gaines communes et les meubles intégrés plus que les murs.' },
      { i: 'Hôtels au 1er janvier 2026', v: '6 hôtels, 661 chambres', x: 'Deux établissements deux étoiles en réunissent 437. Une literie contrôlée au changement de draps y évite les mauvaises surprises.' },
      { i: 'Ancienneté des locataires du parc privé et social', v: '10,4 ans en moyenne', x: 'Elle monte à 15,0 ans en HLM. Les plus anciens connaissent les travaux passés, donc les trous que personne n’a rebouchés.' },
    ],
    note: 'Toutes ces valeurs sont publiées par l’Insee : recensement 2023, et parc hôtelier au 1er janvier 2026. Vous cherchez des données sur l’insecte lui-même ? Elles sont dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit : six logements albertivillariens et leur méthode',
    intro: 'De la chambre sous les toits au dernier étage du neuf, la surface change, les cachettes aussi. Le tableau indique par où commencerait le **traitement des punaises de lit** chez vous.',
    lignes: [
      { l: 'Studio de moins de vingt-cinq mètres carrés', risque: 'Banquette, étagère murale, tringle à rideau', methode: '**Neige carbonique** du sol au plafond autour du couchage', preparer: 'Grouper le contenu des étagères en deux sacs' },
      { l: 'Chambre meublée chez l’habitant', risque: 'Lit fourni, armoire commune, serrure de porte', methode: 'Contrôle des autres chambres du logement', preparer: 'Demander à l’hôte l’accès à toutes les pièces' },
      { l: 'Trois-pièces à la Maladrerie ou Émile-Dubois', risque: 'Recoins, banquettes intégrées, gaine', methode: 'Protocole **mixte**, puis vérification des voisins', preparer: 'Signaler les placards condamnés' },
      { l: 'Immeuble ancien près de l’église', risque: 'Planchers, chambranles, faux plafond', methode: '**Vapeur sèche** sur les boiseries, froid sur le lit', preparer: 'Décrocher cadres et tentures proches du lit' },
      { l: 'Appartement neuf au Landy ou place du Front-Populaire', risque: 'Meubles en kit, lit coffre, prises', methode: 'Cryogénie ciblée, contrôle du palier', preparer: 'Vider le coffre du lit sans l’éloigner' },
      { l: 'Petite maison de ville', risque: 'Chambres sous rampants, tapis d’escalier', methode: 'Recherche à partir du premier dormeur piqué', preparer: 'Laisser les combles fermés jusqu’à la visite' },
    ],
    fin: 'Pour une seule pièce ou un T1, comptez à partir de **290 € TTC**, second passage compris. Les autres surfaces font l’objet d’un devis gratuit ; [voyez comment il se calcule](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Petits espaces, grande ville : vivre à Aubervilliers sans punaises de lit',
    intro: 'Pas besoin de cave, de garage ni de chambre d’amis pour bien réagir. Ce guide a été pensé pour des logements où chaque mètre compte, et où une urgence se règle sans quitter la pièce.',
    blocs: [
      {
        t: 'Dans une seule pièce, organiser une « rive propre » et une « rive à vérifier »',
        paras: [
          'Le conseil habituel, isoler la chambre, n’a aucun sens quand la chambre est aussi la cuisine. Tracez plutôt une frontière. D’un côté le lit et tout ce qui le touche ; de l’autre la douche, l’évier et la table. Ce qui passe de la première rive à la seconde doit être **lavé, chauffé ou enfermé**. Un ruban de peintre au sol suffit pour ne pas oublier.',
          'La baignoire ou le receveur devient votre sas. Émail lisse, fond clair, aucune cachette : on y dépose les sacs, on y secoue un pull, on y vide un sac à dos. Les vêtements propres vivent dans des boîtes à couvercle ou des housses fermées, et vous n’en sortez que la tenue du lendemain. En dix minutes par soir, un studio redevient habitable en attendant la visite.',
          'Résistez à l’envie de dormir dans la baignoire ou sur une chaise. Vous dormiriez mal et l’insecte finirait par vous retrouver, puisque tout se joue à trois mètres. Éloignez le lit du mur, bordez la couverture, retirez ce qui pend. Lors du traitement, nous avançons de la porte vers la fenêtre, si bien que **la pièce entière est couverte** en une séance. C’est l’avantage des petites surfaces : aucun recoin n’est loin.',
        ],
      },
      {
        t: 'Le bail en main : photographier l’entrée, préparer la sortie',
        paras: [
          'Quatre pages de clauses, un trousseau, une signature sur le capot d’une voiture : la remise des clés va vite. Demandez dix minutes seul dans le logement. Photographiez les plinthes derrière la porte, l’angle où ira le lit, le dessous du meuble fourni, la prise la plus proche. Envoyez ces images à votre propre adresse électronique dès la visite, sous le titre « entrée ». Elles portent une date que personne ne discutera.',
          'Si le logement est loué meublé, le matelas mérite davantage. Retirez l’alèse, relevez l’état des coutures, faites inscrire toute tache sur l’état des lieux. Un bailleur honnête y trouve son compte, car ce document le protège aussi. En cas d’indice, réclamez un contrôle **avant** d’apporter vos valises.',
          'À la sortie, tout s’inverse. Vous avez eu des punaises et le traitement est terminé ? Joignez l’attestation du traitement des punaises de lit au dossier de départ et laissez-en une copie dans le logement. Vous avez un doute de dernière minute ? Dites-le. Le silence se retourne contre celui qui part, puis contre celui qui arrive. Pour comprendre ce que recherche un professionnel dans une pièce vide, parcourez [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit) : la liste sert aussi à vos propres photos.',
        ],
      },
      {
        t: 'Campus Condorcet : le chercheur invité, sa thèse et ses trois valises',
        paras: [
          'Un colloque à Berlin, un semestre ici, une chambre prêtée par un collègue ensuite. La vie universitaire fait dormir dans des lits que l’on ne connaît pas. Prenez l’habitude d’un geste avant même d’allumer l’ordinateur : la valise reste sur le carrelage, on soulève un coin du matelas, on regarde le bois de la tête de lit. **Deux minutes, à chaque nouvelle adresse.**',
          'Vos papiers posent un problème particulier. Une boîte d’archives, un classeur, une housse d’ordinateur ne passent ni à la machine ni au congélateur sans précaution. Tenez-les loin du lit, dans un bac fermé, et ouvrez-les sur un bureau dégagé. Si une boîte a séjourné dans une chambre touchée, montrez-la-nous : la neige carbonique ne mouille pas, ce qui la rend adaptée aux objets fragiles une fois un essai réalisé.',
          'Entre voisins de couloir, faites circuler l’information sans dramatiser. Une phrase suffit : « j’ai trouvé un insecte, le gestionnaire est prévenu, regardez vos lits ». Les étudiants étrangers ignorent parfois le mot français ; une photo parle à tout le monde. Avant un nouveau départ, lavez à 60 °C ce que vous emportez, même propre ; la marche à suivre est dans notre guide du [linge infesté](/blog/traiter-vetements-punaises-de-lit). Vous éviterez d’offrir un souvenir vivant au prochain laboratoire qui vous accueille.',
        ],
      },
      {
        t: 'Quand deux ou trois adultes partagent la même chambre',
        paras: [
          'Des frères qui économisent, un cousin arrivé pour un chantier, un ami qui travaille de nuit et dort le jour. Le recensement compte 1,1 pièce par personne chez les ménages installés récemment à Aubervilliers. Dans ces logements serrés, le lit ne refroidit jamais vraiment. La punaise y trouve à manger à toute heure et n’attend plus l’obscurité pour sortir.',
          'Attribuez **un couchage à chacun**, avec ses propres draps d’une couleur différente. Ce détail paraît scolaire ; il permet de savoir en une semaine quel matelas est concerné. Glissez les affaires de chacun dans un bac nominatif plutôt que dans un tas commun. Si l’un dort le jour, laissez la lampe de poche près de son lit : lui verra des insectes que les autres ne verront pas.',
          'Pour le rendez-vous, prévenez-nous des horaires de sommeil. Venir à dix heures dans une chambre où quelqu’un vient de se coucher n’aide personne ; nous proposons des créneaux en soirée et le week-end au même prix. Et parlez du sujet dans la langue de la maison. Une consigne comprise par trois personnes sur quatre laisse un sac non lavé, et ce sac relance tout. Montrez les photos, mimez, collez les étapes sur le réfrigérateur.',
        ],
      },
      {
        t: 'Copropriété du centre ancien : la cloison en plâtre et le syndic pressé',
        paras: [
          'Près de l’église, les immeubles ont traversé un siècle de réparations. Une cuisine transformée en chambre, un conduit de cheminée fermé par une plaque, un plancher rattrapé au ragréage. Ces transformations laissent des vides entre les logements. L’insecte s’y glisse sans qu’aucun plan ne l’indique. La mémoire des anciens copropriétaires vaut alors mieux qu’un diagnostic : **qui a percé, qui a doublé, qui a bouché ?**',
          'Préparez une demande que le syndic pourra traiter en une lecture. Un objet clair, trois photos, le numéro des lots mitoyens, la mention d’un devis disponible. Ajoutez que l’intervention dans les parties communes, par exemple une gaine palière, relève de sa décision. Vous n’avez pas à expliquer la biologie de l’insecte ; vous avez à montrer qu’attendre trois mois coûtera plus de visites.',
          'Dans votre appartement, commencez par ce qui dépend de vous. Dégagez les murs, retirez la moquette posée par-dessus un vieux parquet si elle se décolle, et gardez ces chutes en sac fermé. Notre société de désinsectisation traite le bois à la chaleur, pièce par pièce, puis vous indique les fentes à fermer. Le mastic vient **après** le traitement, jamais avant : enfermer une colonie dans un mur, c’est lui offrir un abri de plus.',
        ],
      },
      {
        t: 'Le flacon acheté au coin de la rue : pourquoi il complique la suite',
        paras: [
          'On rentre à vingt heures, on se gratte, une boutique encore ouverte vend un vaporisateur à l’étiquette rassurante. Le geste se comprend. Son effet déçoit : quelques adultes meurent, les autres reculent dans la cloison, et les œufs n’ont rien senti. Vous dormez deux nuits tranquilles, puis les piqûres recommencent depuis un autre angle. Entre-temps, le foyer que l’on aurait trouvé en cinq minutes s’est divisé.',
          'Un studio mal ventilé ajoute un second problème, celui de l’air que vous respirez. Si un produit a déjà été répandu, ouvrez, aérez, et **gardez l’emballage**. Montrez-le au technicien : la composition, la date et l’endroit pulvérisé modifient sa façon de travailler. Dites tout, même le mélange trouvé sur internet ; nous préférons une bêtise avouée à une surprise.',
          'Que faire de cette première soirée, alors ? Un ruban adhésif large passé sur les coutures ramasse les insectes visibles. Les draps partent à 60 °C. L’aspirateur, embout plat, longe le lit ; son sac sort de l’appartement noué dans un autre. Notre article sur les solutions [sans insecticide](/blog/punaises-de-lit-sans-insecticide) aide à trier ce qui soulage de ce qui règle. Puis vous nous écrivez, avec une photo, et vous dormez dans votre lit. Si vous hésitez encore sur l’insecte, comparez-le avec nos [images de punaises](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Au bord du canal, dans le neuf : le meuble en kit et le carton de livraison',
        paras: [
          'Entre 2006 et 2020, 8 421 logements ont été achevés dans la commune. Ils ont des murs droits et des propriétaires pressés de les équiper. Un lit coffre commandé en ligne arrive avec un fond en panneaux perforés, des dizaines de chevilles, des charnières creuses. Monté avec soin, c’est un bon meuble ; monté de travers, c’est un immeuble pour insectes. Serrez, puis **bouchez les trous inutilisés** avec les caches fournis.',
          'Le même lit revendu trois ans plus tard, démonté dans un hall, n’a plus rien de neuf. Demandez au vendeur pourquoi il s’en sépare et regardez les vis avant le tissu. Refusez les matelas « presque pas utilisés ». Pour une armoire, retirez le fond en carton agrafé : c’est la première cachette, et il se remplace pour quelques sous.',
          'Dans ces résidences, le local à encombrants attire les bonnes affaires. Un fauteuil y descend le lundi, il est adopté le mardi. Si vous y déposez un objet infesté, tailladez la toile, enveloppez-le, écrivez dessus ce qu’il contient. Et si vous y prenez quelque chose, demandez-vous qui l’a laissé, et pourquoi. Un message dans le groupe des voisins coûte moins cher qu’un traitement des punaises de lit pour toute la cage.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter un studio contre les punaises de lit à Aubervilliers : les étapes, exemple type',
    intro: 'Exemple type : une seule pièce de vingt-deux mètres carrés, une locataire qui travaille en horaires décalés, un bailleur privé joignable par courriel.',
    etapes: [
      { t: 'Lundi soir, le doute', x: 'Elle trouve une peau vide dans la housse de la banquette. Une photo nette, une pièce de monnaie à côté, et le message part.' },
      { t: 'La réponse chiffrée', x: 'Un studio commence à 290 € TTC. Elle reçoit le devis par écrit, le transmet au propriétaire et choisit un créneau en fin de journée.' },
      { t: 'Deux soirées de préparation', x: 'Un sac pour le linge lavé à 60 °C, un bac pour le quotidien, le dessous de la banquette vidé. Rien ne sort de la pièce sans être fermé.' },
      { t: 'La première séance', x: 'Froid sur la banquette et les rideaux, vapeur sur les plinthes et le chambranle. La locataire récupère son lit pour la nuit suivante.' },
      { t: 'La pause surveillée', x: 'Pendant 10 à 15 jours, un drap uni et une photo chaque matin. Elle ne lave pas le sol à grande eau le long des plinthes et ne déplace pas le lit.' },
      { t: 'La clôture et la suite', x: 'Second passage, attestation envoyée au bailleur, garantie d’un an. Si une punaise réapparaît, le même technicien connaît déjà la pièce.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Aubervilliers : comment juger une entreprise avant de signer',
    intro: 'Avant de confier un traitement des punaises de lit à quelqu’un, six points se testent au téléphone. Une société sérieuse répond à chacun sans hésiter, et vous laisse le temps d’y réfléchir.',
    criteres: [
      { t: 'Elle identifie avant de vendre', x: 'Une photo doit être regardée avant tout rendez-vous. Il arrive que l’insecte soit un anthrène ou une puce, et le devis n’a alors plus de raison d’être.' },
      { t: 'Elle parle de votre surface', x: 'Un studio ne se facture pas comme un T4. Notre premier tarif, **290 € TTC**, concerne le studio et le T1 ; les autres logements sont chiffrés un par un.' },
      { t: 'Elle prévoit de revenir', x: 'Un insecte né après la première visite doit rencontrer la seconde. Chez nous, le retour figure dès le départ dans le prix.' },
      { t: 'Elle propose une option sans insecticide', x: 'Dans une pièce unique où l’on cuisine, le froid et la vapeur ont un intérêt évident. Demandez dans quel cas un produit deviendrait utile.' },
      { t: 'Elle justifie sa qualification', x: 'Un exterminateur qui applique un produit professionnel détient le **Certibiocide**. Le numéro et la date de validité se lisent sur le document.' },
      { t: 'Elle s’engage par écrit', x: 'Devis, attestation, garantie d’un an : trois feuilles qui servent face au bailleur, au syndic ou au prochain locataire.' },
    ],
  },
  faq: [
    { q: 'Comment stocker ses vêtements dans un studio infesté de punaises de lit ?', a: 'Rangez-les propres et bien secs dans des sacs ou des boîtes hermétiques, après un cycle à 60 °C. Sortez seulement ce que vous portez dans la journée. Suspendez le manteau à un crochet éloigné du lit. Gardez les sacs fermés jusqu’au second passage, puis rouvrez-les un par un en contrôlant les coutures épaisses.' },
    { q: 'Je loue une chambre chez l’habitant : faut-il traiter tout le logement ?', a: 'Il faut au moins inspecter tout le logement. Les punaises passent sous les portes et voyagent avec le linge commun. Prévenez l’hôte par écrit et demandez que chaque chambre soit ouverte le jour de la visite. Seules les pièces atteintes sont ensuite traitées, ce qui évite de multiplier les frais et les déplacements de meubles.' },
    { q: 'Les punaises de lit piquent-elles aussi pendant la journée ?', a: 'Oui, si quelqu’un dort le jour ou si la colonie a faim. Elles préfèrent l’obscurité et le calme, mais elles s’adaptent au rythme du dormeur. Une personne qui travaille de nuit peut donc être piquée à midi. Signalez vos horaires au technicien : ils orientent la recherche et le choix du rendez-vous.' },
    { q: 'Le propriétaire peut-il imposer sa société à Aubervilliers ?', a: 'C’est en général lui qui commande et règle le traitement, il peut donc choisir l’intervenant. Vous pouvez néanmoins lui transmettre un devis, demander le nombre de visites et réclamer une copie de l’attestation. Notez les dates de passage. En cas de désaccord ou d’inaction, le 0806 706 806 vous indique les démarches possibles.' },
    { q: 'Peut-on prendre le métro quand on a des punaises de lit chez soi ?', a: 'Oui, en prenant quelques précautions simples. Portez des vêtements sortis d’un sac propre, accrochez votre manteau loin du lit et secouez votre sac dans la douche avant de partir. L’insecte ne vit pas sur la peau. Vous pouvez travailler et voir des amis, à condition de ne pas transporter de linge non lavé.' },
    { q: 'Faut-il démonter les meubles en kit avant le traitement ?', a: 'Non, laissez-les montés et à leur place. Un démontage fait tomber les insectes et mélange les indices. Le technicien examine les chevilles, les chants et le panneau arrière, puis ouvre ce qui doit l’être. Videz seulement ce qu’il vous demande, en général le coffre du lit et les étagères situées contre le couchage.' },
  ],
}
export default plus
