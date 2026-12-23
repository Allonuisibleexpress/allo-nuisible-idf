import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93053',
  signes: {
    titre: 'Noisy-le-Sec : repérer les punaises de lit à l’œil nu, photo par photo',
    intro: 'Un bon repérage se fait assis, sans hâte, en commençant par ce qui touche votre peau. Gardez un sachet de congélation à portée de main : un spécimen enfermé vaut mieux qu’une longue description.',
    items: [
      'Couleur acajou, contour de goutte écrasée, 5 à 7 mm. Dans un petit immeuble du centre, elle affectionne la jointure entre le **cadre en bois** du lit et le mur de plâtre.',
      'Cinq stades avant l’âge adulte, donc cinq tailles possibles au même endroit. Trouver des jeunes de tailles différentes signale des pontes répétées.',
      'Leur coque nacrée reste en place après l’éclosion, vide et translucide. Une loupe de couture ou l’appareil photo en mode macro permet de voir si l’opercule est ouvert.',
      'Suivez-les comme des miettes : elles mènent au refuge. Dans les maisons légères de **Merlan**, contrôlez les couvre-joints entre deux panneaux.',
      'Rien ne presse de gratter. Marquez le contour au stylo : une rougeur qui s’efface en quelques heures n’a pas la même origine qu’un bouton encore là trois jours après.',
      'Des débris en couche, une odeur douceâtre, des insectes de tous âges : la colonie se trouve là depuis un moment. Reposez la latte et n’ouvrez pas la fenêtre pour secouer quoi que ce soit.',
    ],
  },
  chiffres: {
    titre: 'Loger et dormir à Noisy-le-Sec : dix données qui éclairent la recherche des punaises de lit',
    intro: 'Entre 2017 et 2023, la commune a gagné des appartements et perdu des maisons. Les familles à un seul parent y tiennent une place croissante. Lisons ces tableaux avec les yeux d’un technicien.',
    lignes: [
      { i: 'Familles monoparentales', v: '3 473, soit 18,7 % des ménages (15,3 % en 2017)', x: 'Près d’un foyer sur cinq. Des enfants y vivent parfois entre deux adresses, et leurs affaires avec eux.' },
      { i: 'Appartements', v: '15 965, contre 13 662 en 2017', x: 'Le collectif prend le dessus : 81,7 % du parc. Le contrôle d’un logement s’étend à celui qui partage la cloison de la chambre.' },
      { i: 'Maisons', v: '3 377, soit 17,3 %', x: 'Des pavillons de pente, surtout, où chaque demi-niveau peut cacher un couchage oublié.' },
      { i: 'Trois-pièces', v: '6 777, soit 37,1 %', x: 'Plus d’un logement sur trois. Deux chambres dos à dos : si l’une est touchée, l’autre se vérifie dans l’heure.' },
      { i: 'Locataires d’un HLM', v: '7 248 ménages, présents depuis 15,7 ans en moyenne', x: 'Une mémoire précieuse : ils savent quel appartement a déjà connu un souci et à quelle époque.' },
      { i: 'Propriétaires', v: '34,8 %, installés depuis 16,1 ans en moyenne', x: 'Un tiers des foyers règle lui-même la note et choisit son jour.' },
      { i: 'Constructions de 1946 à 1970', v: '6 502 résidences principales, soit 36,4 %', x: 'Le parc de la reconstruction et des cités. Tuyauteries apparentes, plinthes en bois clouées, placards d’origine.' },
      { i: 'Constructions de 2006 à 2020', v: '3 534, soit 19,8 %', x: 'Un cinquième de murs récents et lisses : la literie concentre alors presque toute la recherche.' },
      { i: 'Emménagés depuis moins de 2 ans', v: '1 668 ménages, 3 521 personnes', x: 'Leur point commun : un état des lieux encore frais, à relire si une trace apparaît.' },
      { i: 'Moins de 15 ans', v: '9 899, soit 21,8 % des habitants', x: 'Siestes, soirées, garde partagée : un enfant connaît plus de lits qu’un adulte.' },
    ],
    note: 'Source : recensement de 2023, Insee. La commune ne compte pas d’hôtel dans le relevé du 1er janvier 2026. Un chiffre de logement n’indique ni la présence ni l’absence d’insectes. Les données publiques sur l’infestation des foyers français sont rassemblées [ici](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel protocole contre les punaises de lit selon votre adresse à Noisy-le-Sec ?',
    intro: 'Maison prototype, cage d’escalier de 1958, résidence du canal : la ville tient dans cinq kilomètres carrés et réunit presque toutes les façons de construire.',
    lignes: [
      { l: 'Maison légère de la cité de Merlan', risque: 'Joints de panneaux, faux plafond, lit encastré', methode: '**Cryogénie** sèche, vapeur dosée sur le bois seul', preparer: 'Signaler les matériaux d’origine à préserver' },
      { l: 'Trois-pièces de la Pierre-Feuillère', risque: 'Chambres jumelles, placard mural, tuyaux', methode: 'Protocole **mixte**, palier contrôlé avec le bailleur', preparer: 'Décharger les étagères du bas, relever les rideaux' },
      { l: 'Pavillon du Haut-Goulet', risque: 'Demi-niveaux, chambre au sous-sol aménagé', methode: 'Froid et vapeur, chambre après chambre', preparer: 'Signaler toutes les pièces où quelqu’un a dormi' },
      { l: 'Petit immeuble de quatre lots près de la gare', risque: 'Plancher de bois commun, plafond fissuré', methode: 'Vapeur sèche entre les lames, étages coordonnés', preparer: 'Prévenir les autres occupants avant la date' },
      { l: 'Résidence neuve côté canal', risque: 'Lit à coffre, tête de lit murale, terrasse', methode: 'Neige carbonique, contrôle du séjour', preparer: 'Dévisser la tête de lit si elle est simplement accrochée' },
      { l: 'Domicile d’une assistante maternelle', risque: 'Lits de sieste, tapis d’éveil, poussettes', methode: 'Froid uniquement dans la pièce des enfants', preparer: 'Choisir un samedi, informer les parents' },
    ],
    fin: 'Un studio ou un T1 revient à **290 € TTC au départ**, seconde visite comprise dans le prix. Pour tous les autres logements, nous préparons un devis gratuit d’après vos photos. Voyez [comment se construit le tarif](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Noisy-le-Sec : scènes de la vie courante et bons réflexes',
    intro: 'Un cartable qui change de maison le vendredi, une infirmière qui passe tous les matins, une bibliothèque rachetée au kilo. Voici des scènes d’ici, et ce qu’il faut y surveiller.',
    blocs: [
      {
        t: 'Une semaine chez l’un, une semaine chez l’autre',
        paras: [
          'Un enfant en garde alternée possède deux lits, deux brosses à dents, et un seul sac qui fait la navette. Si des punaises se trouvent dans l’un des logements, ce sac devient leur billet d’entrée dans l’autre. Le sujet est délicat entre parents séparés. Abordez-le par les faits : une photo, une date, une proposition.',
          'Un message court fonctionne bien. « J’ai trouvé des taches sur son matelas mercredi. Peux-tu regarder le tien ce soir ? Je fais venir quelqu’un. » Aucun reproche, une demande, une action. **Les deux chambres s’inspectent la même semaine**, même si une seule présente des traces. Traiter un foyer pendant que l’autre reste atteint, c’est repartir de zéro au prochain vendredi.',
          'Réduisez ensuite ce qui circule. Un pyjama et une paire de chaussons à chaque adresse, un doudou jumeau si l’enfant l’accepte. Le sac se vide au-dessus de la machine et se suspend à une poignée de porte. Expliquez à l’enfant qu’il n’a rien fait de mal et qu’il n’est pas le messager : c’est l’affaire des grands. Pour distinguer une piqûre de punaise d’une autre, gardez sous la main [ce guide illustré](/blog/piqures-de-punaises-de-lit), à consulter à deux si besoin.',
        ],
      },
      {
        t: 'Accueillir des tout-petits à la maison : la sieste sous contrôle',
        paras: [
          'Garder des enfants chez soi suppose des lits pliants, des couvertures apportées par les familles et des poussettes dans l’entrée. Chaque matin, plusieurs maisons se croisent. Rien d’inquiétant en soi. Il faut simplement que **chaque enfant ait son couchage attitré**, avec son drap et son sac, sans échange d’un jour à l’autre.',
          'Rangez les lits de sieste debout, à distance de votre propre chambre. Les draps partent à 60 °C en fin de semaine. Une lampe passée le vendredi sur les coutures, les pieds et les sangles prend quatre minutes. Notez la date sur le carnet que vous tenez déjà ; en cas de question d’un parent, vous aurez une réponse précise à montrer.',
          'Et si vous trouvez quelque chose ? Prévenez les familles le soir, de vive voix, avec la date de l’intervention déjà fixée. Elles vous en voudraient d’un silence, pas d’un insecte. Nous pouvons venir un samedi pour que l’accueil reprenne ensuite dans une pièce propre, et nous limitons l’action au froid là où dorment les enfants. Demandez-nous l’attestation : elle répond à la première question que tout parent posera. Notre article sur les [bébés](/blog/punaises-de-lit-bebe) peut leur être transmis.',
        ],
      },
      {
        t: 'Infirmière, aide à domicile, kiné : protéger ceux qui passent',
        paras: [
          'Une personne dépendante reçoit parfois trois visites par jour. Les soignants posent un sac, s’assoient au bord du lit, repartent vers l’appartement suivant. Ils peuvent être les premiers à voir une tache sur l’oreiller, et les premiers à hésiter à le dire. Encouragez cette parole : affichez sur le frigo le numéro de la personne à prévenir.',
          'Aménagez un coin pour eux. Une chaise lisse près de la porte, un crochet, rien de rembourré. **Leur sac ne touche ni le lit ni le fauteuil.** Cette précaution protège la tournée entière, et le patient par la même occasion. Le linge souillé suit la règle habituelle, dans un sac noué au pied du lit.',
          'Pour l’intervention, la difficulté tient au fauteuil releveur, au matelas à air, aux appareils branchés. Donnez-nous la liste et les horaires de soins, nous calerons la visite entre deux passages. La vapeur ou le froid s’emploient avec discernement autour de ces équipements, et nous demandons l’accord de la famille avant de toucher au matériel loué. L’article sur [une personne âgée touchée chez elle](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre qu’une situation avancée reste rattrapable, à condition qu’un proche tienne le fil.',
        ],
      },
      {
        t: 'Quatre lots, un escalier de bois et pas de gardien',
        paras: [
          'Autour de la gare, de petits immeubles réunissent une poignée d’occupants : deux propriétaires, deux locataires, un syndic bénévole. Personne ne surveille le hall, chacun connaît le pas de l’autre. L’avantage, c’est la rapidité : quatre messages, une réponse avant le dîner. L’inconvénient, c’est l’amitié, qui empêche parfois de dire les choses.',
          'Le plancher y joue un rôle particulier. Entre le plafond du premier et le parquet du second, il n’y a pas de dalle, seulement des solives et des lames disjointes. Un insecte peut descendre comme il peut monter. **La chambre du dessous compte autant que celle d’à côté.** Marquez d’un ruban, chez chacun, l’emplacement exact du lit : superposés, ces repères indiquent où concentrer la vapeur.',
          'Proposez une date commune et une seule personne pour nous parler. Chaque logement reçoit son propre devis, puisque chaque propriétaire paie son lot, mais le technicien passe de l’un à l’autre sans perdre une journée. Après la seconde visite, profitez de l’élan. Un joint souple au pied des plinthes et autour des tuyaux supprime une partie des passages. Il ne coûte qu’un après-midi, et rend service contre d’autres petits visiteurs. Si l’un des quatre refuse d’ouvrir, écrivez-le au syndic : le traitement des punaises de lit d’un étage perd de son efficacité quand un logement mitoyen reste inconnu.',
        ],
      },
      {
        t: 'Livres, disques, cadres : ce que l’on peut chiner sans regret',
        paras: [
          'Un lot de romans à petit prix, une pile de bandes dessinées, un miroir ancien : voilà des achats plutôt sages. Le papier et le verre n’offrent pas de cachette confortable, sauf un cas. Un livre resté des mois **sur une table de chevet** peut garder des taches ou un œuf dans la charnière de sa reliure. Écartez la couverture et regardez le creux.',
          'Feuilletez au-dessus d’une nappe claire. Les vieux ouvrages hébergent un tout petit insecte pâle, le psoque, amateur de moisissures ; il ne pique pas et ne mérite aucun traitement. Les cadres demandent un coup d’œil au dos, entre le carton et la baguette. Les coffrets de disques, eux, ne posent pas de difficulté.',
          'Si votre propre bibliothèque se trouve dans une chambre atteinte, ne la videz pas. Trente cartons descendus au salon font trente occasions de dispersion. Le technicien inspecte les rayons proches du lit et traite au froid, sans mouiller les pages. Vous pouvez isoler dans un sac les deux ou trois livres du moment et les mettre au congélateur pendant 72 heures. Pour vous exercer à reconnaître l’insecte, comparez avec les photos de [cette page](/blog/punaise-de-lit-a-quoi-ca-ressemble).',
        ],
      },
      {
        t: 'Rendre les clés : quitter un logement sans laisser de doute',
        paras: [
          'Un préavis court, des visites, un état des lieux de sortie : la fin d’un bail laisse peu de place aux insectes. Si vous avez fait traiter, dites-le et montrez l’attestation. Un propriétaire préfère un logement suivi à un locataire muet. Si vous découvrez une trace pendant les cartons, prévenez-le aussitôt par écrit, photos à l’appui.',
          'Ne laissez rien derrière vous « pour dépanner le suivant ». Un vieux sommier abandonné dans une chambre brouille les responsabilités. **Videz, balayez, photographiez** chaque pièce, plinthes comprises, avec la date affichée. Ces images vous protègent si une plainte arrive deux mois plus tard.',
          'Côté propriétaire, le créneau entre deux occupants est le plus confortable pour agir. Le traitement des punaises de lit d’un appartement nu demande peu de préparation : ni linge, ni meuble, ni enfant à recoucher. Faites contrôler avant les travaux de peinture, puis remettez au nouvel arrivant une copie de l’attestation. Il emménagera avec un état connu. Un studio meublé suit la même logique, à ceci près que la literie fournie se contrôle en premier et se protège d’une housse fermée. S’il apporte lui-même un meuble douteux, chacun saura à quelle date la situation a changé, et l’échange restera courtois.',
        ],
      },
      {
        t: 'Changer de rue avec un diable et trois voyages',
        paras: [
          'On quitte un deux-pièces pour un trois-pièces à six cents mètres. Pas de camion : un diable, une poussette, des amis, plusieurs allers-retours étalés sur la semaine. Ce déménagement au compte-gouttes a un défaut. Les deux adresses restent ouvertes en même temps, et l’on dort tantôt dans l’une, tantôt dans l’autre.',
          'Fixez une nuit de bascule. Jusqu’à cette date, tout le monde dort à l’ancienne adresse ; à partir du lendemain, à la nouvelle. Les lits partent ensemble, en dernier, démontés et emballés. Avant cela, ne transportez que du dur : vaisselle, outils, étagères. **Le textile voyage en une fois**, lavé la veille.',
          'Profitez de la petite distance pour visiter la future chambre avec une lampe, un soir, avant le premier meuble. Rien au mur, rien au sol : c’est la meilleure inspection que vous ferez de votre vie dans ce logement. Si l’ancienne adresse présente un signe, stoppez le transport et appelez. Le traitement des punaises de lit se fera dans le logement de départ, encore meublé, et la nouvelle chambre restera neuve. Une bascule décalée de deux semaines s’oublie ; un problème déplacé de six cents mètres, non. Notre [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) sert aussi pour ce tri.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Noisy-le-Sec, semaine par semaine : ce qui se passe pendant un traitement des punaises de lit',
    intro: 'Exemple type : une mère et ses deux enfants, un trois-pièces à la Pierre-Feuillère, un fils qui se gratte au retour de chaque week-end chez son père.',
    etapes: [
      { t: 'Semaine 0 : le signalement', x: 'Elle photographie le matelas de son fils, puis écrit au père et au bailleur. Nous recevons les mêmes images sur WhatsApp et confirmons la présence de l’insecte.' },
      { t: 'Semaine 0 : le chiffrage', x: 'Un devis gratuit pour le trois-pièces, un second pour l’autre domicile si le contrôle s’y révèle positif. Chacun sait ce qu’il aura à régler, ou à transmettre.' },
      { t: 'Semaine 1 : la mise au propre', x: 'Les draps des trois lits, les pyjamas, le sac de navette : tout tourne à 60 °C. Les jeux de société attendent sur la table du salon.' },
      { t: 'Semaine 1 : la première intervention', x: 'Le lit du fils ouvre la visite. Froid sur les couchages, vapeur le long du placard mural, produit homologué au fond des fentes si nécessaire.' },
      { t: 'Semaine 3 : le contrôle', x: 'Dix à quinze jours ont passé. Le technicien repasse aux mêmes endroits, atteint les larves écloses et vérifie que le palier reste calme.' },
      { t: 'Mois 2 à 12 : la garantie', x: 'Un drap clair, un regard au changement de lit, un sac qui se vide dans la machine. La garantie écrite couvre l’année entière.' },
    ],
  },
  choisir: {
    titre: 'Faire appel à un exterminateur de punaises de lit à Noisy-le-Sec : six points de contrôle',
    intro: 'Entre la première piqûre et le premier appel, on lit tout et son contraire. Ramenez votre choix à ces éléments concrets.',
    criteres: [
      { t: 'L’avis avant la facture', x: 'Une photo doit suffire pour obtenir un premier diagnostic gratuit. Personne ne devrait payer pour apprendre qu’il s’agit d’un anthrène.' },
      { t: 'Le périmètre', x: 'Le document cite les pièces, le nombre de lits, les deux passages. Tout ce qui n’est pas écrit pourra être discuté ; autant le régler avant.' },
      { t: 'L’adaptation au bâti', x: 'Une maison de bois et une cité de béton ne reçoivent pas la même vapeur. Demandez ce que l’on fera chez vous, pas en général.' },
      { t: 'L’habilitation', x: 'Seul un technicien **Certibiocide** peut utiliser des biocides réservés aux professionnels. C’est la carte à demander à toute société de désinsectisation.' },
      { t: 'La franchise sur les limites', x: 'Un professionnel honnête précise ce qui dépend de vous : le lavage, l’accès, le voisin à prévenir. Il ne promet pas un miracle en une heure.' },
      { t: 'Le droit d’être rappelé', x: 'Avec une garantie d’un an et une attestation, vous n’êtes pas seul après la visite. Vérifiez aussi que l’urgence du week-end reste au tarif habituel.' },
    ],
  },
  faq: [
    { q: 'Comment annoncer à l’autre parent que notre enfant a des punaises de lit ?', a: 'Écrivez un message bref avec une photo, la date et la visite prévue, sans chercher de responsable. Demandez-lui d’examiner le lit de l’enfant le soir même. Si des traces existent aux deux adresses, les traitements doivent être rapprochés. En attendant, limitez les objets qui font le trajet et videz le sac directement dans la machine.' },
    { q: 'Les livres peuvent-ils transporter des punaises de lit ?', a: 'Oui, mais c’est peu courant, et cela concerne surtout ceux qui restent près d’un lit. Regardez la charnière de la couverture et la tranche. Un livre suspect passe 72 heures au congélateur, à −20 °C, dans un sachet fermé. Un petit insecte clair qui court entre les pages est plutôt un psoque, attiré par l’humidité.' },
    { q: 'Une aide à domicile peut-elle refuser d’intervenir à cause des punaises de lit ?', a: 'Cela dépend de son employeur, qui doit organiser le travail et protéger ses salariés. Prévenez-le sans tarder et donnez la date du traitement. Proposez une chaise lisse, un crochet et un sac posé loin du lit. Une fois le premier passage effectué et l’attestation transmise, la reprise se discute sur des bases claires.' },
    { q: 'Peut-on récupérer sa caution après une infestation à Noisy-le-Sec ?', a: 'Une infestation signalée et traitée ne justifie pas, à elle seule, une retenue. Rassemblez vos courriers, vos photos datées et l’attestation d’intervention. Si le propriétaire conteste, appelez le 0806 706 806 pour connaître vos droits. Ce sont les traces écrites qui comptent : prévenez donc dès les premiers signes, sans attendre la fin du bail.' },
    { q: 'Quelle différence entre un psoque et une jeune punaise de lit ?', a: 'Le psoque, presque blanc, court dans les endroits humides et ne mesure qu’un millimètre ou deux. Il vit dans les papiers et les murs qui moisissent, et ne pique pas. La larve de punaise, plus large, se tient près du lit et rougit après un repas. Une photo prise de près permet de trancher.' },
    { q: 'Combien de lits le technicien vérifie-t-il ?', a: 'Tous, y compris ceux qui ne servent qu’un soir par mois. Lit de bébé, canapé déplié pour un ami, matelas gonflable rangé en haut du placard : annoncez-les au téléphone. Leur nombre entre dans le devis et détermine la durée de la visite. Un couchage passé sous silence peut faire échouer un traitement bien mené.' },
  ],
}
export default plus
