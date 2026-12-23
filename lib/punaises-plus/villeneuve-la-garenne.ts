import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92078',
  signes: {
    titre: 'Punaises de lit à Villeneuve-la-Garenne : six photos pour contrôler un T3 familial en un quart d’heure',
    intro: 'Deux chambres, un salon où quelqu’un dort de temps en temps : dans un trois-pièces de La Caravelle ou de la Sablière, le contrôle suit toujours le même trajet. Une lampe, un mouchoir blanc, et l’on commence par le lit de la personne la plus piquée.',
    items: [
      'Brune, plate, sans ailes utilisables, 5 à 7 mm. Écrasée par mégarde, elle laisse une tache rouge sur le drap. Regardez sous la **première latte** côté mur.',
      'Une petite larve à jeun se confond avec une miette. Posez-la sur le mouchoir : la miette reste, la larve avance. Les barreaux du lit superposé se vérifient de cette façon, embout par embout.',
      'On dirait des grains de semoule collés au bois. Les immeubles d’après-guerre gardent des chambranles et des baguettes électriques : passez la lampe dans l’angle, **sans rien décoller**.',
      'Un coton humide devient brun-rouge au contact de la tache : c’est du sang digéré. Regardez le mur derrière la tête de lit et le bas du papier peint.',
      'Aucun médecin ne peut nommer l’insecte avec certitude en voyant un bouton. Notez qui est piqué, dans quelle pièce et quel jour : trois lignes sur un carnet suffisent.',
      'Quand la fente est noire et que des peaux vides tombent, le nid est ancien. Prévenez les logements du dessus et du dessous avant de commencer le moindre rangement.',
    ],
  },
  chiffres: {
    titre: 'Villeneuve-la-Garenne : ce que dix données officielles changent face aux punaises de lit',
    intro: 'La surprise se trouve dans la première ligne. On déménage très peu ici, bien moins que l’on ne reçoit, que l’on n’héberge ou que l’on ne s’équipe. C’est de ce côté qu’il faut regarder.',
    lignes: [
      { i: 'Ménages arrivés depuis moins de deux ans', v: '441, soit 4,6 %', x: 'Moins d’un ménage sur vingt. Les visiteurs et les meubles passent la porte plus régulièrement que les déménageurs : surveillez-les d’abord.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '5 650, soit 58,6 %', x: 'Des voisins qui se connaissent de longue date : la parole circule vite si quelqu’un ose commencer.' },
      { i: 'Logements HLM loués vides', v: '5 380, soit 55,8 %', x: 'Un même bailleur gère des montées entières et peut ouvrir plusieurs portes le même matin.' },
      { i: 'Logements achevés de 1946 à 1970', v: '4 847, soit 50,5 %', x: 'La moitié du parc. Colonnes montantes, baguettes, portes métalliques : les passages d’un logement à l’autre y sont connus.' },
      { i: 'Trois-pièces', v: '3 755, soit 38,9 %', x: 'Le logement le plus répandu. Avec deux chambres pour une famille, le salon sert aussi de couchage.' },
      { i: 'Couples avec enfants', v: '3 326, soit 34,9 % des ménages', x: 'Trois, quatre, cinq dormeurs sous le même toit : chacun a son lit à contrôler, bébé compris.' },
      { i: 'Familles monoparentales', v: '1 763, soit 18,5 % des ménages', x: 'Un seul adulte pour les lessives, les sacs et le rendez-vous. La préparation doit être courte et réaliste.' },
      { i: 'Habitants de moins de 15 ans', v: '5 886, soit 22,6 %', x: 'Plus d’un habitant sur cinq. Les nuits chez la grand-mère et les séjours de vacances font partie du calcul.' },
      { i: 'Logements vacants', v: '203 en 2023, contre 601 en 2017', x: 'Les appartements se remplissent vite. Un contrôle entre deux locataires évite d’accueillir une famille dans une chambre occupée.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 59 chambres', x: 'Un cousin de passage a pu y dormir comme ailleurs. Sa valise se pose dans la salle de bains.' },
    ],
    note: 'Origine des données : Insee, recensement de 2023, tableaux de 2017 pour comparaison, hôtellerie en 2026. Elles décrivent l’habitat villénogarennois et ne permettent pas de compter les logements touchés.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Villeneuve-la-Garenne : la bonne méthode, immeuble par immeuble',
    intro: 'De la barre de 1958 aux résidences livrées récemment, voici les situations que l’on peut rencontrer dans la commune et ce que chacune réclame.',
    lignes: [
      { l: 'T3 ou T4 à La Caravelle', risque: 'Chambres d’enfants, canapé, mur commun avec le palier', methode: 'Protocole **mixte**, logements contigus inspectés', preparer: 'Avertir le bailleur, noter les piqûres de chacun' },
      { l: 'Appartement d’un bâtiment en réhabilitation', risque: 'Meubles déplacés, plinthes ouvertes, cartons', methode: 'Contrôle avant le départ et avant le retour, froid sur les tissus', preparer: 'Numéroter les cartons par chambre' },
      { l: 'Deux-pièces récent à Villerenne', risque: 'Lit neuf, canapé livré, prises de la cloison', methode: '**Cryogénie** autour du couchage', preparer: 'Garder les emballages hors de la chambre' },
      { l: 'Maison près de l’avenue de Verdun', risque: 'Escalier de bois, chambre sous le toit', methode: '**Vapeur sèche** marche par marche, puis literie au froid', preparer: 'Ne pas entreposer de matelas à la cave' },
      { l: 'Chambre partagée par trois enfants', risque: 'Lits superposés, matelas tiroir, peluches', methode: 'Neige carbonique et vapeur, sans insecticide', preparer: 'Laisser un pyjama propre par enfant dans un sac' },
      { l: 'Studio d’un travailleur de nuit', risque: 'Volets fermés le jour, lit jamais refait', methode: 'Séance calée sur le rythme de l’occupant', preparer: 'Donner ses heures de sommeil lors de l’appel' },
    ],
    fin: 'Les studios et les T1 commencent à 290 € TTC, retour du technicien compris. Pour un T3 ou un T4, décrivez les couchages : le devis est gratuit et ses critères sont expliqués [sur cette page](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Villeneuve-la-Garenne : conseils pour grandes familles et cages d’escalier solidaires',
    intro: 'Pas de grands principes, des situations. Celle du T3 où l’on dort à cinq, celle du voisin qui n’ouvre pas, celle de la voiture qui rentre pleine à la fin de l’été.',
    blocs: [
      {
        t: 'Cinq dormeurs, deux chambres : regarder aussi les lits qui disparaissent le matin',
        paras: [
          'Le trois-pièces est le logement le plus courant de la ville. Quand la famille s’agrandit, le lit se replie : matelas roulé derrière la porte, tiroir glissé sous le lit du grand, banquette rouverte à vingt-deux heures. Ces couchages n’existent plus à huit heures du matin, et personne ne pense à les citer au téléphone. Ce sont eux qui font échouer un traitement des punaises de lit incomplet.',
          'Prenez donc la photo **le soir**, quand tout est déplié. Une image par pièce suffit. Ajoutez le nombre de personnes qui dorment là en semaine et celui du week-end. Un matelas roulé mérite un examen particulier : l’insecte aime le creux de la spirale, et voyage avec elle du salon au couloir.',
          'Pour la suite, donnez à chacun une place fixe. Un drap marqué au feutre pour chaque enfant, un sac de couchage attribué, une couverture qui ne passe plus d’un lit à l’autre. Cette discipline paraît militaire, elle ne dure qu’un mois. Affichez la liste sur la porte du réfrigérateur, avec le prénom et le couchage de chacun, y compris celui de l’oncle qui reste dormir le samedi. Elle permet surtout de savoir, si une trace réapparaît, de quel lit elle vient.',
        ],
      },
      {
        t: 'Ici, on reçoit plus que l’on ne déménage',
        paras: [
          'Avec 4,6 % de ménages arrivés depuis moins de deux ans, la commune bouge peu. La punaise doit donc entrer autrement : une tante qui s’arrête une semaine, un frère entre deux logements, un fils étudiant qui rapporte son linge le vendredi. L’Anses range les voyages et le logement partagé parmi les facteurs de risque. Recevoir n’est pas une faute pour autant.',
          'Organisez l’arrivée avec tact. Le manteau et le sac restent près de l’entrée ; la valise s’ouvre sur le carrelage ; une première machine à 60 °C est lancée pour tout le monde, hôtes compris, si bien que personne ne se sent visé. La serviette et le pyjama sont prêtés par la maison. Au départ, le couchage se lave avant de retourner dans l’armoire.',
          'Et si l’invité découvre des piqûres chez vous ? Remerciez-le. Il a une peau neuve pour votre matelas et réagit peut-être plus que vous. Comparez les dates, regardez son lit et le vôtre, puis envoyez-nous une photo. Notre page sur [les signes à vérifier](/blog/comment-savoir-si-on-a-des-punaises-de-lit) aide à faire le tri avant de s’inquiéter.',
        ],
      },
      {
        t: 'Vingt minutes au pied de la montée : réunir les voisins sans désigner personne',
        paras: [
          'Dans un bâtiment d’après-guerre, une porte sur le palier ne suffit pas à arrêter une colonie. L’idéal est d’en parler avant la première séance. Choisissez la fin d’après-midi, restez debout près des boîtes aux lettres et annoncez l’essentiel : une présence de punaises est confirmée dans la montée, une visite aura lieu, chacun peut signaler ce qu’il voit.',
          'N’indiquez **ni étage ni nom**. Montrez plutôt la photo d’un insecte et celle d’un drap taché. Une image se comprend dans toutes les langues ; un enfant ou une voisine traduira le reste. Rappelez aussi que le ménage n’est pas en cause : un appartement impeccable peut être touché, un appartement en désordre ne l’est pas forcément. Proposez que les signalements arrivent à une seule personne, l’amicale des locataires ou le gardien, qui les transmettra au bailleur en une fois.',
          'Il y aura un absent, ou quelqu’un qui n’ouvre pas. Ne forcez rien. Le bailleur a des moyens de le joindre que vous n’avez pas. De notre côté, nous notons les portes visitées et celles restées closes, ce qui permet de fixer un second créneau. Les droits et les devoirs de chacun en logement social sont résumés dans [cet article](/blog/punaises-de-lit-hlm-logement-social).',
        ],
      },
      {
        t: 'Seul avec les enfants : une préparation qui tient en trois soirées',
        paras: [
          'Près d’un ménage sur cinq est une famille monoparentale. La liste de préparation, écrite pour deux adultes et un week-end libre, devient décourageante. Oubliez la perfection. Le premier soir, occupez-vous des draps, taies et pyjamas : machine à 60 °C, puis sacs propres noués. Le deuxième, videz le dessous des lits et rien d’autre. Le troisième, dégagez l’accès aux prises et aux plinthes des chambres.',
          'Les enfants peuvent aider. Un petit trie les peluches en deux tas, celles qui vont au congélateur et celles qui passent en machine. Un plus grand écrit le nom de la pièce sur les sacs. Expliquez sans dramatiser : de petits insectes se cachent dans le lit, un technicien vient, **ce n’est la faute de personne**. Un enfant rassuré dort mieux, même avec deux boutons.',
          'Si une sœur ou une amie propose son aide, confiez-lui le linge plutôt que la garde des enfants chez elle : un sac fermé voyage mieux que trois pyjamas. Prévenez-nous si vous n’avez pas de machine, de congélateur ou de voiture. Nous vous dirons ce qui est indispensable et ce qui peut rester en place. La séance peut avoir lieu un soir ou un samedi, au même tarif, pour ne pas vous coûter une journée de travail. L’article sur la [préparation du logement](/blog/preparer-logement-traitement-punaises-de-lit) donne la version complète.',
        ],
      },
      {
        t: 'Travail de nuit : quand on se fait piquer à midi',
        paras: [
          'On répète que la punaise sort la nuit. C’est vrai, parce que nous dormons la nuit. Chez une personne qui rentre à six heures et ferme les volets jusqu’à quatorze heures, l’insecte s’adapte au dormeur : la chambre est sombre, le corps est immobile, le repas est servi. Agents hospitaliers, conducteurs, vigiles : si vous êtes piqué en plein jour, n’écartez pas cette piste.',
          'Votre rythme complique aussi la recherche, car le lit n’est jamais refait devant quelqu’un et un proche occupe parfois la place encore tiède. Un matelas utilisé jour et nuit par deux personnes ne laisse aucun répit. Dites-nous vos heures de sommeil exactes : le technicien viendra **quand la chambre est libre**, et pas au milieu de votre nuit à vous.',
          'Un mot sur les vêtements de travail. Accrochez la tenue dans l’entrée plutôt que sur le dossier de la chaise de chambre, et gardez le sac professionnel fermé, posé sur un sol dur. Le risque de transporter un insecte au vestiaire est faible, mais ce réflexe coûte dix secondes. Pour le reste, le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit) explique pourquoi la répétition des repas compte.',
        ],
      },
      {
        t: 'Fin août : la voiture rentre pleine, la chambre aussi',
        paras: [
          'Le retour de vacances en famille est un petit déménagement. Tapis roulé sur la galerie, coussins offerts par une cousine, sacs de linge à moitié sale, matelas de plage. On rentre tard, on monte tout d’un trait, et l’on pose l’ensemble sur les lits parce que c’est la seule place libre. Changez seulement cette dernière étape : le chargement dort dans la voiture ou sur le balcon, et les lits restent vides.',
          'Le lendemain, triez par matière. Ce qui se lave chaud part en machine. Ce qui ne se lave pas, mais entre dans un congélateur à −20 °C, y reste soixante-douze heures au moins. Un tapis se déroule sur un sol clair et s’inspecte à la lampe, endroit puis envers, franges comprises. Un coussin garni dont on ignore le passé se garde en sac fermé.',
          'Surveillez ensuite les nuits de septembre. Un œuf éclot en sept à quinze jours, et un insecte arrivé avec les bagages peut passer inaperçu jusqu’à la rentrée. Regardez les draps le premier dimanche du mois, puis le suivant. Pour les affaires restées dans le coffre, voyez ce que nous disons des [punaises et de la voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'Livraison, reprise, seconde main : le matelas qui croise un autre matelas',
        paras: [
          'Acheter neuf paraît réglé d’avance. Reste le moment de la livraison. Quand le même camion reprend d’anciennes literies, demandez que la vôtre soit livrée **sous son emballage d’origine**, intact, et déballez-la vous-même dans la chambre. Si le film est déchiré, faites-le noter et regardez les coutures avant de signer.',
          'Pour l’ancien matelas, pas de descente en catastrophe. Emballé, fermé au ruban, avec la mention « punaises », il n’intéressera personne sur le trottoir. Nu dans l’escalier, il frotte la rampe et les murs sur quatre étages. Mieux encore : gardez-le jusqu’à notre visite, à sa place, car un couchage correct se traite très bien et vous évite une dépense inutile.',
          'Pour l’occasion, tout dépend de ce que l’on peut démonter. Une table, une étagère, un bureau en métal se contrôlent sur le palier. Un fauteuil rembourré ou un lit capitonné garde ses secrets. L’Anses cite d’ailleurs les meubles d’occasion parmi les facteurs de risque. Si l’objet vous plaît vraiment, envoyez une photo de la toile du dessous avant de le monter : la réponse est gratuite.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De la première piqûre à la garantie : un T4 de Villeneuve-la-Garenne pris en exemple',
    intro: 'Exemple type : une mère, trois enfants, un quatrième étage en logement social. Deux lits sont touchés, le canapé fait hésiter.',
    etapes: [
      { t: 'Le message du soir', x: 'Trois photos par WhatsApp : l’insecte, un drap, les lits dépliés. Nous confirmons, puis demandons depuis quand et qui dort où.' },
      { t: 'Le dossier au bailleur', x: 'Elle envoie un écrit daté avec les images. Notre devis, gratuit, y est joint. Le loyer continue d’être payé normalement pendant la démarche.' },
      { t: 'Les trois soirées', x: 'Draps, dessous de lits, prises. Les sacs restent dans la pièce où ils ont été remplis. Rien ne descend au local à poubelles.' },
      { t: 'La séance', x: 'Les chambres au froid, les bois à la vapeur, le canapé ouvert et vérifié. Dans la chambre de la mère seulement, un produit est placé au fond des fentes par le technicien certifié.' },
      { t: 'La contre-visite', x: 'Elle a lieu dix à quinze jours plus tard. Les logements voisins qui étaient fermés la première fois sont proposés au contrôle le même jour.' },
      { t: 'Un an de surveillance légère', x: 'L’aîné vérifie les lattes au moment de changer les draps. L’attestation est rangée avec le bail ; une photo suffit pour faire jouer la garantie.' },
    ],
  },
  choisir: {
    titre: 'Choisir une société de désinsectisation à Villeneuve-la-Garenne : six vérifications contre les punaises de lit',
    intro: 'Que vous régliez vous-même ou que le bailleur commande, vous avez le droit de comprendre ce qui se passera dans vos chambres. Voici ce qu’il faut obtenir.',
    criteres: [
      { t: 'Un nombre de couchages, pas seulement de pièces', x: 'Le devis doit mentionner les lits, le canapé et les matelas d’appoint. Dans un T3 à cinq dormeurs, cette ligne change tout.' },
      { t: 'La liste des voisins à voir', x: 'Un exterminateur habitué aux immeubles demande spontanément qui habite au-dessus, au-dessous et à côté. L’oubli se paie au bout de quelques semaines.' },
      { t: 'Une consigne écrite et lisible', x: 'Réclamez la fiche de préparation avant de signer. Elle doit tenir sur une page et dire aussi **ce qu’il ne faut pas faire**.' },
      { t: 'Une réponse sur les enfants', x: 'Où dormiront-ils ce soir-là ? Quel procédé dans leur chambre ? Chez nous, le lit d’un enfant se traite au froid ou à la vapeur.' },
      { t: 'La preuve de la qualification', x: 'Un certificat Certibiocide en cours de validité, au nom de la personne qui manipule le produit. Il se montre en quelques secondes.' },
      { t: 'Un total, garantie comprise', x: 'Pour un traitement des punaises de lit, deux passages, attestation et douze mois de garantie : ces éléments doivent figurer dans le même montant, connu avant le déplacement.' },
    ],
  },
  faq: [
    { q: 'Mon bailleur envoie sa propre entreprise : puis-je demander quelle méthode sera utilisée ?', a: 'Oui, et c’est même conseillé. Demandez la fiche de préparation, le nombre de passages, les pièces concernées et les précautions pour les enfants ou les animaux. Signalez par écrit un asthme, une grossesse ou un nourrisson. Conservez la date de chaque visite : si des insectes reviennent, ces éléments permettront de relancer le bailleur avec précision.' },
    { q: 'Une laverie automatique peut-elle m’aider à tuer les punaises de lit ?', a: 'Oui, si le programme atteint 60 °C. Transportez le linge dans un sac fermé, videz-le directement dans le tambour et jetez ce sac sur place. Ne posez rien sur les tables de pliage avant le lavage. Pour le retour, prenez un sac neuf : remettre du linge propre dans l’ancien annulerait votre effort.' },
    { q: 'Les punaises de lit prennent-elles l’ascenseur ?', a: 'Pas d’elles-mêmes, mais elles y montent avec un matelas, un sac ou un fauteuil. La cabine n’est pas un abri durable, puisque personne n’y dort. Le vrai chemin entre étages passe par les gaines, les tuyaux et les portes palières. Emballez donc tout objet suspect avant de le sortir de l’appartement.' },
    { q: 'Mon voisin refuse de faire contrôler son logement : le traitement des punaises de lit est-il inutile ?', a: 'Non, il reste utile : il élimine la colonie installée chez vous. En revanche, le risque de réintroduction demeure. Écrivez au bailleur ou au syndic pour qu’il prenne contact avec cette personne. De notre côté, nous insistons sur le mur commun et les passages de tuyaux, et nous vérifions ces points à la seconde visite.' },
    { q: 'Que faire des cartables et des manteaux pendant le traitement ?', a: 'Laissez-les dans l’entrée, suspendus, loin des chambres. Videz les cartables, secouez-les au-dessus d’une baignoire et regardez les coutures. Un manteau lavable passe à 60 °C si son étiquette l’autorise. Les autres se placent en sac fermé jusqu’à l’avis du technicien, qui peut aussi les traiter au froid pendant la séance.' },
    { q: 'Une infestation est-elle une urgence quand un bébé dort dans la pièce ?', a: 'Oui, dites-le dès le premier message, même un dimanche. La punaise ne transmet pas de maladie connue, mais les démangeaisons et les réveils épuisent toute la famille. En attendant, écartez le berceau des murs et contrôlez ses angles à la lampe. Appelez le 07 68 07 72 19 : nous annonçons le prix avant de venir.' },
  ],
}
export default plus
