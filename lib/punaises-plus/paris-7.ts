import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75107',
  signes: {
    titre: 'Reconnaître les punaises de lit à Paris 7e, du matelas de laine au lit médicalisé',
    intro: 'Chaque couchage a son point aveugle. Celui d’un lit capitonné n’est pas celui d’un lit de camp ressorti pour un neveu. Ces six repères vous disent quoi regarder et dans quel recoin du mobilier.',
    items: [
      'Brun acajou, elle se confond avec un vernis ancien. Dans le **faubourg Saint-Germain**, passez la lampe sous la moulure du bois de lit, pas seulement sur le matelas.',
      'Beige translucide, avec un point sombre au milieu si elles ont mangé. Sur un **matelas de laine** à capitons, elles se glissent sous le bouton.',
      'Ils adhèrent si bien qu’un plumeau les épargne. Retournez la barrette d’étiquette, la sangle, le cache-vis d’un lit médicalisé loué.',
      'Une moucheture brune sur la toile à carreaux du sommier. Près du **Gros-Caillou**, un lit gigogne la montre surtout au niveau du tiroir du bas.',
      'Certaines personnes ne marquent pas, d’autres gonflent. Dans un couple, celui qui n’a rien n’est donc pas forcément épargné.',
      'Quand tout se concentre à un seul endroit, le problème est encore petit. Prenez du recul, une photo large puis une serrée, et n’ouvrez aucun aérosol.',
    ],
  },
  chiffres: {
    titre: 'Dix repères officiels sur le 7e, lus sous l’angle des punaises de lit',
    intro: 'Le 7e perd des habitants permanents et gagne des clés qui dorment dans des tiroirs. L’Insee en donne la mesure, sur plus d’un demi-siècle.',
    lignes: [
      { i: 'Résidences secondaires et occasionnelles', v: '9 628, contre 1 170 en 1968', x: 'Huit fois plus. Des literies complètes attendent quelqu’un, sans surveillance entre deux séjours.' },
      { i: 'Résidences principales', v: '26 038, contre 37 210 en 1968', x: 'Plus de onze mille foyers permanents en moins : la vie de palier s’est raréfiée, et l’alerte entre voisins aussi.' },
      { i: 'Logements de cinq pièces ou plus', v: '5 647, soit 21,7 %', x: 'Une résidence principale sur cinq. On y ajoute facilement un lit pour des cousins, et on oublie de le recompter ensuite.' },
      { i: 'Ménages logés gratuitement', v: '2 676, soit 10,3 %', x: 'Un foyer sur dix occupe un logement sans loyer, familial ou lié à une fonction. Il faut identifier d’emblée qui décide.' },
      { i: 'Ancienneté moyenne des locataires', v: '7,7 ans', x: 'Bien loin des 21,5 ans des propriétaires. Dans le même immeuble, les uns passent, les autres se souviennent.' },
      { i: 'Habitants de 80 ans ou plus', v: '3 831, soit 8,0 %', x: 'Certains dorment dans un lit de location, livré, repris, désinfecté, puis livré ailleurs. Il se contrôle le jour de l’arrivée.' },
      { i: 'Couples avec enfants', v: '4 338, contre 5 146 en 2012', x: 'Leur nombre baisse dans les immeubles, mais il reste des internats, des stages et des séjours pour remplir les valises.' },
      { i: 'Logements achevés de 1919 à 1945', v: '5 116, soit 19,7 %', x: 'Un cinquième du parc : planchers plus réguliers que dans l’haussmannien, mais placards d’angle et cosy-corners d’époque.' },
      { i: 'Hôtels au 1er janvier 2026', v: '65 hôtels, 2 359 chambres', x: 'De quoi loger une petite ville chaque soir. La chambre du dessous compte dans l’enquête autant que celle d’à côté.' },
      { i: 'Logements vacants', v: '3 599, contre 1 863 en 2012', x: 'Près du double en onze ans. Un acheteur prudent demande à voir le logement vide une fois en plein jour.' },
    ],
    note: 'Sources : recensement 2023, séries historiques depuis 1968 et parc hôtelier au 1er janvier 2026, Insee. Ces séries retracent des usages du logement. La part des foyers touchés par les punaises se lit ailleurs, par exemple dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026), qui cite les travaux publics.',
  },
  logements: {
    titre: 'Adapter le traitement des punaises de lit à chaque couchage du 7e arrondissement',
    intro: 'Lit de famille, lit loué, lit ressorti du placard : à chacun ses recoins. Le tableau va du plus permanent au plus provisoire.',
    lignes: [
      { l: 'Chambre à boiseries, faubourg Saint-Germain', risque: 'Bois de lit mouluré, matelas de laine, tapis épais', methode: '**Froid** sur la laine, **vapeur** dans les moulures', preparer: 'Photographier les dorures et vernis fragiles' },
      { l: 'Appartement familial au Gros-Caillou', risque: 'Lit gigogne, tiroir bas, chambre partagée', methode: 'Froid sur les deux matelas, vapeur sur les glissières', preparer: 'Sortir le tiroir du lit la veille, sans le changer de pièce' },
      { l: 'Chambre avec lit médicalisé', risque: 'Relève-buste, câbles, matelas à housse', methode: 'Neige carbonique loin des moteurs, lit débranché', preparer: 'Avertir le loueur du lit et l’équipe soignante' },
      { l: 'Appartement loué pour une mission', risque: 'Canapé convertible, cartons d’un envoi international', methode: '**Cryogénie** du mobilier, contrôle des colis', preparer: 'Ouvrir les cartons textiles un par un, lampe en main' },
      { l: 'Chambre de service rue du Bac', risque: 'Cadre métallique, patère, soupente', methode: 'Vapeur sèche au bas des murs, froid sur le lit', preparer: 'Laver tout le linge à 60 °C, le garder en sac' },
      { l: 'Hôtel aux abords du Champ-de-Mars', risque: 'Sommier double, tablier de lit, banquette', methode: 'Protocole **mixte** si plusieurs chambres sont touchées', preparer: 'Noter les transferts de clients entre chambres' },
    ],
    fin: 'Pour une chambre de service, un studio ou un T1, le traitement des punaises de lit débute à 290 € TTC et comprend les deux rendez-vous. Pour le reste, le devis est gratuit : comptez les lits réellement utilisés dans l’année, c’est l’information la plus utile. Voir aussi [combien coûte un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Lits de famille, lits de passage : le guide du 7e pour vivre sans punaises de lit',
    intro: 'Dans cet arrondissement, on hérite d’un lit, on en loue un, on en déplie trois pour les vacances. Le guide suit ces lits un par un.',
    blocs: [
      {
        t: 'Onze à table, sept à coucher : quand toute la famille débarque',
        paras: [
          'Le 24 décembre, l’appartement se remplit par vagues. On déplie le lit de camp dans le bureau, on glisse un matelas pneumatique sous la fenêtre, on met les cousins tête-bêche dans la chambre rose. Cinq familles, cinq provenances, une seule salle de bains. Le 2 janvier, tout le monde repart, et les couvertures retournent en haut du placard, pliées, tièdes encore.',
          'C’est ce dernier geste qu’il faut changer. Avant de ranger, **chaque couchage provisoire passe devant une fenêtre**. Le lit de camp s’inspecte dans ses replis de toile et ses charnières. Le matelas pneumatique s’essuie, sa pompe et sa housse aussi. Les couvertures vont à la machine, ou dans des sacs fermés avec une étiquette : la date, le prénom de celui qui a dormi dedans.',
          'Pendant le séjour, attribuez à chacun un lit et un seul. Les enfants qui changent de place toutes les nuits transforment une question simple en énigme. Si l’un d’eux se gratte, notez son lit, regardez-le à la lampe, et envoyez-nous l’image sans attendre la fin des vacances. Prévenez ensuite les autres familles : mieux vaut un message gêné en janvier que cinq appartements atteints au printemps.',
        ],
      },
      {
        t: 'Un lit médicalisé entre dans la chambre',
        paras: [
          'Retour d’hôpital, le lit arrive un mardi dans un ascenseur trop étroit. Il a servi à quelqu’un d’autre, c’est le principe de la location, et il a été nettoyé entre-temps. Demandez tout de même au livreur dix minutes avant l’installation. Relevez le dossier, éclairez l’articulation, regardez sous le matelas et **le long des câbles, à l’endroit où ils entrent dans le châssis**.',
          'Une fois le lit en service, l’équipe soignante devient votre meilleure alliée. L’aide-soignante voit la peau chaque matin, elle distingue une rougeur d’appui d’un bouton nouveau. Dites-lui que vous surveillez aussi les punaises de lit. Prévoyez une patère hors de la chambre pour les manteaux et les sacs des intervenants, et une chaise lisse plutôt qu’un fauteuil en tissu.',
          'Si un insecte est trouvé, deux appels suffisent : le loueur du lit, puis nous. Le malade n’a pas à être déplacé dans tout l’appartement. Nous convenons d’un horaire avec la famille, entre deux soins, et nous choisissons une méthode compatible avec sa présence dans le logement. Signalez un appareil respiratoire, une plaie, un matelas à air : ces détails changent l’ordre du travail, pas le résultat attendu.',
        ],
      },
      {
        t: 'Revenir d’un poste à l’étranger avec quarante cartons',
        paras: [
          'Trois ans à Dakar ou à Washington, un conteneur, deux mois de mer, quinze jours d’entrepôt. Quand les cartons remontent dans le salon du 7e, on a oublié ce qu’ils contiennent. La traversée ne garantit rien : au milieu d’un matelas roulé, à l’abri, une punaise adulte peut patienter plusieurs mois. Les listes de douane, elles, ne mentionnent pas ce genre d’article.',
          'Demandez au déménageur de grouper les colis par nature, textile d’un côté, vaisselle de l’autre. **La vaisselle peut entrer dans les chambres, la literie non.** Installez un poste de contrôle dans une pièce carrelée, avec un drap blanc au sol. On ouvre, on secoue, on regarde, puis on lave ou on congèle [selon le tissu](/blog/traiter-vetements-punaises-de-lit). Un carton textile se traite en un quart d’heure ; faites-en quatre par soir, pas quarante d’un coup.',
          'Si vous louez en attendant de retrouver votre appartement, gardez les matelas emballés jusqu’à l’adresse définitive. Et si vous rendez un logement de fonction, faites-le contrôler avant de partir : votre successeur appréciera, et l’administration aussi. En cas de découverte dans un colis, refermez-le, isolez-le, photographiez l’étiquette. Un seul carton atteint se traite ; quarante cartons ouverts ensemble deviennent un appartement à inspecter.',
        ],
      },
      {
        t: 'Pensionnaire la semaine, à la maison le week-end',
        paras: [
          'Le vendredi, un adolescent pose dans l’entrée un sac de linge qui a vécu cinq jours dans un dortoir. Le dimanche, le même sac repart avec des chemises repassées. Entre ces deux dates, il a passé deux nuits au pied du lit, dans la chambre qu’il partage avec son frère. Personne n’a tort, mais ce va-et-vient relie deux literies à chaque fin de semaine.',
          'La parade tient dans l’ordre des gestes. Le sac s’arrête devant la machine à laver, **jamais plus loin**. On le vide directement dans le tambour, on le retourne, on le lave avec le reste s’il est en toile. Le garçon garde un pyjama à la maison et un autre à l’internat, ainsi qu’un oreiller de chaque côté. Cinq minutes de discipline le vendredi, et le week-end peut commencer.',
          'Si l’établissement signale un cas, ne retirez pas votre enfant en catastrophe. Demandez quels lits sont concernés et à quelle date le traitement est prévu. Chez vous, inspectez le lit gigogne, dont le tiroir du bas échappe à tout le monde. Expliquez aussi au petit frère ce qu’il faut regarder : un enfant de neuf ans, à qui l’on confie une vraie mission, ne rate aucun point noir.',
        ],
      },
      {
        t: 'Le matelas de laine de la grand-mère : le garder, le refaire, le traiter',
        paras: [
          'Il pèse un âne mort, il a deux bourrelets et des capitons de coton. On y tient. Dans les appartements de famille, le matelas de laine accompagne un bois de lit assorti, et l’idée de le remplacer par un rectangle de mousse fait lever les yeux au ciel. Bonne nouvelle, la question des punaises ne condamne pas ce matelas. Elle oblige à le regarder autrement.',
          'Ses cachettes sont régulières comme un damier. Sous chaque capiton, dans le pli du bourrelet, le long de la couture à la main. **Inspectez-le en quatre quarts**, une chaise pour vous asseoir, une lampe tenue bas. Le sommier tapissier qui l’accompagne demande davantage d’attention encore, à cause de sa toile clouée et de ses ressorts invisibles. Dans la laine, d’autres insectes laissent des trous : ce n’est pas la signature de la punaise.',
          'Traitez avant toute réfection. Un artisan qui ouvre une toile infestée retrouverait les insectes dans son atelier, puis chez ses autres clients. Le froid de la [neige carbonique](/services/cryogenie-punaises-de-lit) ne mouille pas la laine, ce qui évite l’odeur et le feutrage. Une fois les deux passages effectués, remettez l’attestation à la personne qui refera le matelas. Elle travaillera tranquille, et vous garderez votre lit.',
        ],
      },
      {
        t: 'Mettre le sujet à l’ordre du jour de l’assemblée des copropriétaires',
        paras: [
          'Entre le ravalement et le contrat d’ascenseur, on n’ose pas écrire « punaises de lit ». Le mot fait tousser. Il est pourtant plus simple d’en parler avant qu’il n’y en ait. Présentez-le comme une procédure, au même titre qu’une fuite : qui prévenir, sous quelle forme, qui ouvre les appartements fermés. Là où des appartements restent clos une partie de l’année, cette dernière question décide de tout.',
          'Trois résolutions suffisent. Le gardien ou le syndic dispose d’un contact pour chaque appartement inoccupé. Un signalement donne lieu à un message neutre, **sans étage ni nom**. Les logements contigus peuvent être inspectés à la même date, avec l’accord de chacun. Rien de spectaculaire, mais un cadre que personne n’aura à inventer sous la pression.',
          'Les chambres de service méritent une ligne à part. Elles appartiennent à des lots différents, sont louées par des propriétaires qui ne se parlent pas, et partagent un seul couloir. Une société de désinsectisation peut les voir en une matinée si toutes les portes s’ouvrent. Proposez que le conseil syndical coordonne ce rendez-vous. Pour la répartition des frais, notre article [qui paie en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne les repères utiles.',
        ],
      },
      {
        t: 'Trois mois de mission, un appartement meublé : entrer et sortir proprement',
        paras: [
          'Un cadre arrive pour un trimestre, avec deux costumes et une valise cabine. L’appartement est décoré avec goût, le frigo rempli, le Wi-Fi affiché dans l’entrée. L’inventaire liste les petites cuillères. Il ne dit rien du matelas. À l’arrivée, demandez à le photographier devant la personne qui vous remet les clés, **coutures et sommier compris**. Le geste surprend, puis il devient une habitude.',
          'Pendant le séjour, vos allers-retours du week-end comptent. Un sac qui voyage chaque vendredi entre deux lits mérite une place fixe, loin du couchage. Si vous dormez à l’hôtel entre-temps, notez-le : la chronologie pèse lourd quand il faut établir d’où vient l’insecte. Un signalement rapide ne vous rend pas responsable, il montre que vous avez agi correctement.',
          'Pour le propriétaire, ce type de location rapporte et use à la fois. Inscrivez dans le dossier de sortie un contrôle du couchage, réalisé avant le ménage. Le [canapé convertible](/blog/punaises-de-lit-canape), inutilisé en apparence, a peut-être logé un visiteur. Entre deux contrats, un simple créneau libre permet d’intervenir. L’attestation, traduite en deux phrases pour le prochain occupant, vaut mieux qu’un bouquet de fleurs sur la table.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 7e : le parcours type d’une famille qui rouvre l’appartement pour les fêtes',
    intro: 'Prenons un cinq-pièces au Gros-Caillou. Après une semaine de cousinade, deux enfants se grattent. L’un dormait dans le lit gigogne, l’autre sur un matelas de camp.',
    etapes: [
      { t: 'Relever les places', x: 'La mère dessine les chambres et inscrit qui dormait où. Elle photographie un point noir sous le tiroir du gigogne et nous l’adresse.' },
      { t: 'Recevoir une réponse chiffrée', x: 'Nous confirmons, posons quelques questions, établissons le devis. Il est gratuit et fixe le prix avant la visite.' },
      { t: 'Ranger sans déplacer', x: 'Le matelas de camp est mis sous plastique dans la chambre même. Draps et doudous passent à 60 °C, les autres pièces restent fermées aux allées et venues.' },
      { t: 'Traiter ce qui doit l’être', x: 'La chambre des enfants reçoit froid et vapeur. Les quatre autres sont inspectées. Les cousins, prévenus, contrôlent leurs propres lits.' },
      { t: 'Repasser après la rentrée', x: 'Entre le dixième et le quinzième jour, le technicien vérifie les glissières, les coutures et la plinthe. La famille n’a pas changé de chambre.' },
      { t: 'Préparer les prochaines vacances', x: 'L’attestation est rangée, la garantie d’un an court. Le lit de camp repart dans une housse neuve, avec sa date de contrôle.' },
    ],
  },
  choisir: {
    titre: 'Choisir une entreprise de traitement des punaises de lit dans le 7e : ce qu’un bon devis contient',
    intro: 'Posez deux devis côte à côte. Les différences sautent aux yeux dès que l’on sait quelles lignes chercher.',
    criteres: [
      { t: 'La ligne « surface et couchages »', x: 'Elle prouve que l’on vous a écouté. Un prix sans nombre de lits ni liste de pièces repose sur du sable.' },
      { t: 'La ligne « total TTC »', x: 'Elle doit être connue avant la visite. À titre de repère, notre tarif démarre à **290 € TTC** pour un studio ou un T1.' },
      { t: 'La ligne « deuxième intervention »', x: 'Elle indique les deux passages compris et le délai qui les sépare, de dix à quinze jours. Absente, elle se paiera peut-être en plus.' },
      { t: 'La ligne « produits et procédés »', x: 'Froid, vapeur, insecticide : chacun est nommé, avec la pièce concernée. L’exterminateur titulaire du **Certibiocide** l’explique de vive voix.' },
      { t: 'La ligne « précautions »', x: 'Matelas de laine, boiseries, appareil médical, animal : ce que vous avez signalé doit réapparaître par écrit.' },
      { t: 'La ligne « garantie »', x: 'Un an sur les pièces traitées, attestation remise. Elle précise aussi ce qu’elle ne couvre pas, par honnêteté.' },
    ],
  },
  faq: [
    { q: 'Un lit médicalisé de location peut-il apporter des punaises ?', a: 'C’est peu probable, car il est nettoyé entre deux patients, mais une vérification à la livraison prend dix minutes. Regardez l’articulation du dossier, les passages de câbles et la housse du matelas. Au moindre doute, demandez un autre lit avant l’installation. Si l’insecte apparaît plus tard, prévenez le loueur en même temps que nous.' },
    { q: 'Les punaises survivent-elles au transport en conteneur ?', a: 'Oui, c’est possible. Un adulte supporte plusieurs mois sans se nourrir, protégé au cœur d’un textile roulé. La durée du voyage ne remplace donc pas un contrôle à l’arrivée. Ouvrez d’abord la literie et les vêtements dans une pièce sans lit, lavez à 60 °C et gardez les colis non vérifiés fermés.' },
    { q: 'Peut-on faire refaire un matelas de laine qui a eu des punaises ?', a: 'Oui, une fois le traitement terminé et contrôlé. Informez l’artisan, montrez-lui l’attestation et ne lui confiez pas le matelas entre les deux passages. Le cardage ouvre la garniture et disperserait les insectes encore présents. Faites examiner également le sommier assorti, car il partage la même histoire que le matelas et le recontaminerait.' },
    { q: 'Faut-il vacciner ou soigner un enfant piqué ?', a: 'Il n’existe pas de vaccin contre les punaises de lit, et elles ne transmettent aucune maladie connue selon l’Anses. On nettoie, on évite le grattage, on coupe les ongles. Un médecin est utile si la réaction est forte ou si une [piqûre](/blog/piqures-de-punaises-de-lit) s’infecte. Le vrai remède reste le traitement des punaises de lit elles-mêmes, sans insecticide près d’un tout-petit.' },
    { q: 'Le syndic peut-il faire ouvrir un appartement inoccupé ?', a: 'Pas de sa propre initiative : il lui faut l’accord du propriétaire. Il peut en revanche le contacter, lui transmettre les photos et proposer une date. D’où l’intérêt d’un fichier de contacts tenu à jour par l’immeuble. Si le propriétaire refuse malgré des indices sérieux, un conseil juridique vous indiquera la marche à suivre.' },
    { q: 'Que faire si nous découvrons des punaises la veille d’un départ en mission ?', a: 'Traitez cela comme une urgence de bagages. Lavez à 60 °C ce que vous emportez, placez-le dans une valise qui n’a pas séjourné dans la chambre et fermez-la dehors. Appelez-nous avant l’avion : un proche ou le gardien pourra ouvrir. Convenez aussi de qui dormira là, car le second passage donne son plein effet avec un dormeur.' },
  ],
}
export default plus
