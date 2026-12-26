// Dépigeonnage à Nanterre (26/12/2026). Angle : agir avant le premier nid, de l’emménagement dans le neuf aux tours et aux pavillons.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/nanterre.txt et insee.json ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('92050', 'Nanterre')
const INSEE = { label: 'Insee, dossier complet, Nanterre (92050), RP 2023 : période d’achèvement et ancienneté d’emménagement', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92050' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Le meilleur moment pour protéger un balcon ? Quand il est encore propre. À Nanterre, des immeubles se livrent, des appartements changent de mains, un balcon reste vide quelques semaines, et un couple de pigeons peut venir le visiter. Prenez-le de vitesse : une barrière posée tôt évite le nid, le nettoyage et des semaines d’attente.',
  societe: {
    titre: 'Société de dépigeonnage à Nanterre (92000) : arriver avant les brindilles',
    paras: [
      'Un dépigeonnage demandé quand le sol est déjà blanc arrive tard. Le travail n’est alors plus aussi simple. Un balcon neuf, vide et sec coûte peu d’efforts : pas de croûte à détremper, pas de couvée à respecter, un support sain pour les attaches. Notre **société de dépigeonnage** intervient à tous les stades, mais elle préfère vous convaincre d’appeler au premier, celui où deux oiseaux inspectent la rambarde et repartent.',
      'Nanterre donne de bonnes raisons d’y penser. Le quartier des **Groues** sort de terre, avec de premiers logements livrés en mai 2025 et un chantier annoncé jusqu’en 2032. Autour, des tours, un campus, un vieux centre et des rues de pavillons au pied du **mont Valérien**. Les façades diffèrent, le mécanisme est identique : un abri disponible finit par être visité.',
      'Partis de **Saint-Maurice**, nous venons à Nanterre en semaine, en soirée et le week-end pour un prix inchangé. Un balcon isolé, la cour d’une résidence, une façade ou un toit d’immeuble : nos équipes prennent en charge chacun de ces endroits, les trois derniers sur devis. Un local à poubelles qui attire les oiseaux intéresse aussi d’autres convives, présentés dans [dératisation à Nanterre](/deratisation/nanterre).',
    ],
  },
  chiffres: [
    { valeur: '4 680', texte: 'ménages de Nanterre occupaient leur logement depuis moins de deux ans en 2023. Un balcon qui change de mains est un balcon à inspecter.', source: INSEE },
    { valeur: '7 351', texte: 'résidences principales ont été achevées entre 2006 et 2020. Des loggias récentes, avec des supports encore nets pour fixer une protection.', source: INSEE },
    { valeur: '7 à 8', texte: 'couvées par an au maximum pour un couple de bisets. La première installe une habitude, d’où l’intérêt de l’empêcher.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes par an, c’est le plafond indiqué par la Ville de Paris pour un oiseau. Sur un balcon protégé à temps, le total reste proche de zéro.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Où prévenir l’arrivée des pigeons à Nanterre ? Cinq paysages, du chantier au pavillon',
    intro: 'Une ville où l’on construit offre des abris qui n’existaient pas l’année d’avant. Voici, par secteur, le point à contrôler avant qu’un oiseau ne le découvre.',
    zones: [
      {
        nom: 'Les Groues, un quartier en train de naître',
        texte: 'Grues, voies ferrées, immeubles qui montent : tant que les logements d’un étage ne sont pas habités, leurs balcons restent **déserts**. Or le calme est justement ce que recherche un couple. À la remise des clés, faites le tour du vôtre : angle du plafond, dessus du coffre de volet, pied de la séparation avec le voisin. Quelques tiges au sol, et vous savez que la visite a déjà eu lieu.',
        photo: photoVille('nanterre', 'chantier-les-groues.jpg', 'Des grues et des immeubles en construction dans le quartier des Groues à Nanterre', 'Le chantier des **Groues** : chaque immeuble livré ajoute des balcons que personne n’occupe encore.', 'CrayzC00kie', 'CC0', 'https://commons.wikimedia.org/wiki/File:Construction_Les_Groues.jpg'),
      },
      {
        nom: 'Le quartier du Parc et les tours Aillaud',
        texte: 'Rondes, colorées, plantées près des vingt-cinq hectares du **parc André-Malraux**, ces tours rappellent que tous les immeubles n’ont pas de balcon. Le rebord de fenêtre et la grille d’aération deviennent alors les points à surveiller. Dans une résidence voisine à loggias, c’est l’inverse : le volume creux passe en premier. Un traitement anti-pigeons se choisit sur la forme de l’ouverture, pas sur la hauteur du bâtiment.',
        photo: photoVille('nanterre', 'tours-aillaud-parc-malraux.jpg', 'Les tours Aillaud vues depuis le parc André-Malraux à Nanterre', 'Les **tours Aillaud** depuis le parc : des façades courbes où l’on contrôle les appuis de fenêtre.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Tours_Aillaud_@_Parc_Andr%C3%A9_Malraux_@_La_D%C3%A9fense_@_Paris_(34799539710).jpg'),
      },
      {
        nom: 'Les terrasses de l’Arche et le côté de La Défense',
        texte: 'Une longue promenade plantée, des commerces en pied d’immeuble, des bureaux et des logements récents. Un restaurant qui sert dehors peut faire descendre des oiseaux, et la **marquise** au-dessus leur offre un siège au sec. Pour un commerce qui ouvre, le bon réflexe consiste à regarder le dessus du store et de l’enseigne le jour de leur installation : on y ajoute des pics avant la première tache.',
        photo: photoVille('nanterre', 'terrasse-arche.jpg', 'L’allée arborée des terrasses de l’Arche à Nanterre', 'Les **terrasses de l’Arche** : une nouvelle enseigne se protège mieux avant la première saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Terrasse_Arche_-_Nanterre_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'La place de la Boule et ses petits immeubles',
        texte: 'Autour du rond-point se croisent maisons à toit de tuile, bâtiments bas et résidences récentes. Un secteur ainsi mélangé fait cohabiter des **façades de deux générations**. Quand un immeuble ancien est rénové ou fermé, les oiseaux qui s’y trouvaient cherchent un autre appui. Si des travaux démarrent près de chez vous, jetez un œil plus attentif à votre balcon pendant les semaines qui suivent.',
        photo: photoVille('nanterre', 'place-de-la-boule.jpg', 'Le carrefour de la place de la Boule à Nanterre, entouré de maisons et de petits immeubles', 'La **place de la Boule** : toits anciens et résidences neuves se partagent le même carrefour.', 'Auteur inconnu', 'CC0', 'https://commons.wikimedia.org/wiki/File:Place_de_la_Boule_de_Nanterre_dans_les_ann%C3%A9es_2010.jpeg'),
      },
      {
        nom: 'Le Plateau, le mont Valérien et le Vieux-Pont',
        texte: 'Vue des hauteurs, la ville déroule une mosaïque de tuiles, de lucarnes et de cheminées, avec les tours au fond. Pour une maison, la prévention se joue au **toit** : une tuile glissée, une planche de rive disjointe, une aération sans grille. Un simple contrôle visuel depuis la rue ou une fenêtre haute suffit à repérer un jour suspect. Nous nous chargeons du reste, y compris là-haut, sur devis.',
        photo: photoVille('nanterre', 'vue-mont-valerien.jpg', 'Les toits et les immeubles de Nanterre vus depuis les hauteurs du mont Valérien', 'Les toits de Nanterre vus du **mont Valérien** : une ouverture sous la tuile suffit pour qu’un couple s’y glisse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Nanterre_depuis_Mont_Val%C3%A9rien_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Repérer un pigeon en visite avant qu’il ne s’installe à Nanterre',
    intro: 'Un oiseau de passage et un futur occupant ne se comportent pas pareil. Observez dix minutes, sans bouger, depuis l’intérieur.',
    items: [
      {
        nom: 'Le biset qui prospecte',
        texte: 'Plumes grises, gorge aux reflets de pétrole. Il atterrit sur la rambarde, avance vers le fond, tourne, repart, revient avec un second. Cette **inspection à deux** est le signal utile. Habitué des parois rocheuses à l’état sauvage, il teste votre loggia comme il testerait une anfractuosité. Un filet installé à ce stade ne contrarie aucun nid.',
        photo: { ...PH_BISET, legende: 'Un **couple de bisets** : la visite à deux précède la première brindille.' },
      },
      {
        nom: 'Le ramier qui repère un bac',
        texte: 'Il est plus corpulent, avec un **demi-collier blanc** chez l’adulte et une poitrine vineuse. Les grands arbres du parc lui conviennent, mais une jardinière large et peu dérangée peut l’intéresser. Vous venez de vous installer et vos pots attendent le printemps ? Couvrez-les ou rangez-les : un bac de terre nue ressemble à un socle préparé pour lui.',
        photo: { ...PH_RAMIER, legende: 'Un **ramier** déjà installé : à cette étape, le balcon est à lui jusqu’à l’envol.' },
      },
      {
        nom: 'La brindille, puis la ponte',
        texte: 'Entre les deux, le temps manque pour réfléchir. Une tige isolée se ramasse. Un petit tapis sans œuf s’enlève encore. Dès qu’un œuf apparaît, **la loi fige la situation** : l’article L. 424-10 du code de l’environnement prohibe l’enlèvement ou la destruction volontaire du nid et de la ponte. La couvaison dure 16 à 19 jours, puis il faut attendre le départ des jeunes.',
        photo: { ...PH_NID, legende: 'Deux **œufs dans un pot** : la prévention n’est plus possible, place à la patience.' },
      },
      {
        nom: 'Les fientes, témoin en retard',
        texte: 'Une goutte sur la rambarde signale un arrêt. Dix gouttes au même endroit désignent un poste favori. Une couche, elle, prouve que personne n’a regardé depuis longtemps. À l’arrivée dans un logement, photographiez ce que vous trouvez, puis mouillez avant d’essuyer. Si le dépôt s’effrite, laissez-le : ses **poussières** ne se respirent pas.',
        photo: { ...PH_FIENTES, legende: 'Un **amas ancien**, tel qu’on peut en découvrir en prenant possession d’un logement resté vide.' },
      },
    ],
  },
  local: {
    titre: 'Balcon neuf, balcon hérité : la prévention des pigeons selon votre arrivée à Nanterre',
    paras: [
      '**Vous emménagez dans du neuf.** Tout est propre, et rien n’est encore décidé. Le règlement de copropriété vient d’être rédigé, l’assemblée ne s’est peut-être pas réunie, les teintes ne sont pas fixées. C’est la période rêvée pour proposer un modèle commun de protection, avant que douze voisins n’achètent douze grillages. Informez-vous aussi sur la garantie de la façade : le gestionnaire vous dira où percer et où s’abstenir.',
      '**Vous reprenez un appartement ancien.** Le balcon a un passé que l’on ne vous a pas raconté. Cherchez les restes : attaches orphelines, trace claire au sol, plume derrière un climatiseur. S’il y avait un occupant ailé, il peut revenir, puisque le biset réutilise parfois son nid. Traitez ces indices comme une information précieuse, reçue à temps, et non comme un défaut de ménage.',
      '**Vous louez pour une année d’études.** La ville accueille une grande université, et un séjour court pousse à remettre les choses à plus tard. Pourtant, c’est vous qui rendrez le logement. Un message au bailleur dès la première semaine, avec une photo, répartit les responsabilités bien mieux qu’une discussion lors de l’état des lieux de sortie. Vous n’avez rien à percer : demandez, et faites-vous répondre par écrit.',
      '**Vous êtes là depuis dix ans.** Rien n’a bougé, puis un matin un immeuble s’ouvre ou se ferme à côté, et les oiseaux se redistribuent. Votre balcon, jusque-là ignoré, reçoit des visites. Ce n’est pas une question de propreté. Remettez simplement les compteurs à zéro : dégagez les angles, observez une semaine, et faites poser une barrière si le couple insiste.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage préventif ou curatif à Nanterre (92000) : le même chemin, plus ou moins long',
    etapes: [
      { t: 'Situer le stade', x: 'Visite, brindilles, œufs, dépôt ancien : vos photos nous permettent de placer votre balcon sur cette échelle. Le tarif d’un balcon ou d’un rebord part de **150 € TTC**, pose comprise. Dès qu’il est question d’un toit, d’une cour ou d’une façade, un devis gratuit prend le relais ([repères de prix](/tarifs/pigeons)).' },
      { t: 'Remettre à nu', x: 'Sur un balcon neuf, un simple nettoyage du pourtour suffit. Sur un balcon occupé, les fientes sont mouillées, enlevées et ensachées par un technicien protégé, puis la surface est **désinfectée**. Une nichée en cours reporte cette étape, sans exception.' },
      { t: 'Choisir la forme', x: 'Volume creux : filet. Appui étroit : pics. Main courante : fil. Trou sous toiture : grillage. Nous vérifions également ce qui bouge, porte, volet, store, afin que la barrière vive avec le logement et **ne se démonte pas à la première lessive**.' },
      { t: 'Tenir une année', x: 'Notre pose est couverte **douze mois**. Un oiseau particulièrement têtu, une attache qui travaille : vous envoyez une image, nous revenons régler. Une année complète comprend toutes les périodes où un couple cherche à nicher.' },
    ],
  },
  cas: {
    titre: 'Pas besoin d’exterminateur quand on arrive à temps : cinq scénarios à Nanterre',
    cas: [
      { t: 'La remise des clés', x: 'Imaginons un trois-pièces livré à l’automne, dans une résidence à moitié habitée. Trois tiges traînent derrière la jardinière offerte par le promoteur. Pas d’œuf. On retire, on nettoie, on ferme la loggia par un filet discret, après accord du gestionnaire. L’affaire est close avant même que le premier œuf ne soit pondu.' },
      { t: 'La colocation étudiante', x: 'Situation type : un balcon sert de réserve à vélos et personne ne sait qui doit s’en occuper. Le bailleur reçoit une photo et un devis. Il donne son accord pour des pics sur le seul rebord occupé. Les vélos descendent au local. Le problème reste petit parce qu’il a été nommé tôt.' },
      { t: 'Le chantier d’en face', x: 'Hypothèse : une démolition commence et, quelques jours après, des oiseaux inconnus testent les appuis du troisième. Rien n’est encore sali. Les occupants dégagent leurs rebords, un voisin ferme sa loggia inutilisée. Une protection ciblée sur les deux points les plus visités peut suffire.' },
      { t: 'Le commerce qui ouvre', x: 'Cas imaginaire sur une promenade plantée : enseigne neuve, store neuf, terrasse prête. Les pics sont fixés avant l’inauguration, au-dessus du bandeau, dans une zone que les clients ne regardent pas. Le commerçant apprend le reste : table débarrassée, sac fermé, rien au sol à la fermeture.' },
      { t: 'La maison achetée au Plateau', x: 'Exemple fictif : lors de la visite, l’acquéreur remarque des plumes dans les combles. Avant de stocker quoi que ce soit, il fait vérifier l’espace. S’il est vide d’oiseaux, l’ouverture est grillagée et le plancher nettoyé à l’humide, sur devis. S’il abrite une couvée, l’isolation attendra l’envol.' },
    ],
  },
  quiPaie: {
    titre: 'Avant ou après l’emménagement : qui prend en charge le dépigeonnage à Nanterre ?',
    paras: [
      '**Tout se joue sur la date.** Un dépôt présent à l’entrée dans les lieux doit figurer sur l’état des lieux, photos comprises. À défaut, il deviendra le vôtre. Ensuite, l’entretien habituel du balcon, comme celui des gouttières pour une maison louée, fait partie des tâches de l’occupant d’après la liste officielle des réparations locatives.',
      '**À Nanterre, sept ménages sur dix sont locataires**, et près de la moitié loue un logement social. L’interlocuteur est donc, dans bien des cas, un bailleur. Lui seul autorise les fixations et décide du modèle. Présentez ce dépigeonnage préventif comme une économie : une protection posée sur un support propre évite un nettoyage lourd, puis une remise en état.',
      '**Dans une copropriété neuve**, distinguez le balcon, usage privé, de la façade et du toit, parties communes. Faites inscrire la question à la première assemblée utile. Le partage exact des frais, selon le bail et le règlement, est détaillé dans [cet article consacré aux locations et aux copropriétés](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Faut-il protéger un balcon neuf à Nanterre alors qu’aucun pigeon ne s’y pose ?', a: 'Pas forcément. Surveillez-le d’abord. Si l’immeuble est encore peu habité, si la loggia est profonde ou si des oiseaux inspectent les voisins, une pose précoce se justifie. Sinon, un balcon dégagé et utilisé peut rester tranquille sans équipement.' },
    { q: 'Mon appartement des Groues est sous garantie du constructeur : un dépigeonnage avec perçage est-il possible ?', a: 'Posez la question par écrit au gestionnaire avant toute fixation. Certaines parties de façade ne doivent pas être percées. Nous pouvons étudier un appui sur le garde-corps ou un collage, à condition que le support et le règlement s’y prêtent.' },
    { q: 'Combien coûte une pose préventive contre les pigeons ?', a: 'Le prix de départ est le même que pour une pose classique : **150 € TTC** pour un balcon ou un rebord, installation comprise. L’avantage de la prévention est ailleurs : pas de dépôt ancien à traiter et pas d’attente liée à une couvée. [Consulter les prix](/tarifs/pigeons).' },
    { q: 'J’ai trouvé trois brindilles sur mon balcon : dois-je m’inquiéter ?', a: 'Regardez s’il y a un œuf. Si ce n’est pas le cas, ramassez-les avec des gants, libérez l’angle et revenez voir le lendemain. De nouvelles tiges au même endroit confirment un projet de nid. C’est le moment de nous envoyer une photo.' },
    { q: 'Les travaux autour de Nanterre-La Folie déplacent-ils les pigeons ?', a: 'Des bâtiments qui ferment ou s’ouvrent peuvent modifier les abris disponibles, donc les endroits visités. Il serait hasardeux d’en dire plus pour un immeuble donné. Retenez surtout le conseil : pendant un chantier voisin, observez votre balcon plus régulièrement.' },
    { q: 'Je vis dans une tour sans balcon, au Parc : suis-je concerné ?', a: 'Un appui de fenêtre ou une ventilation peut servir de perchoir. Vérifiez que rien ne traîne sur le rebord et qu’aucune plume n’obstrue la grille. La protection d’une partie commune de façade se demande au bailleur ou au syndic, jamais depuis une fenêtre ouverte.' },
    { q: 'Étudiant à Nanterre, dois-je payer le dépigeonnage de ma location ?', a: 'Vous devez l’entretien courant. Une protection fixée au mur dépend du propriétaire, qui peut l’accepter, la refuser ou la financer. Prévenez-le dès le début et gardez une copie de son message. Un devis lui permet de répondre en connaissance de cause.' },
    { q: 'Un filet sur ma loggia bloque-t-il la lumière ?', a: 'Très peu : les mailles laissent passer le jour et l’air. La différence se remarque surtout la première semaine. Le choix de la teinte joue davantage que l’épaisseur du fil. Vous conservez votre table, vos plantes et l’accès à la rambarde.' },
    { q: 'Que se passe-t-il si un œuf est pondu la veille de votre venue ?', a: 'Nous ne le déplaçons pas. La pose est reportée après l’envol des jeunes, vers 35 à 37 jours après l’éclosion. Cela explique notre insistance sur les premières brindilles. La conduite à tenir est décrite dans [pigeon qui niche sur un balcon](/blog/nid-de-pigeon-balcon-enlever).' },
    { q: 'Pouvez-vous traiter le toit d’une maison près du mont Valérien ?', a: 'Oui, nos équipes interviennent sur les toitures. L’accès est examiné pendant le devis, avec une nacelle quand la situation le demande. Nous contrôlons l’absence d’oiseaux et d’œufs, puis nous fermons l’ouverture par un grillage adapté.' },
    { q: 'Le dépigeonnage d’une résidence neuve doit-il couvrir tous les étages ?', a: 'Rarement d’un seul coup. On observe où les oiseaux se posent, on commence par les loggias profondes et inoccupées, et l’on fixe un modèle identique pour la suite. Les occupants suivants n’auront plus qu’à reprendre la référence validée.' },
    { q: 'Le bruit des trains et des bureaux éloigne-t-il les pigeons ?', a: 'N’y voyez pas une protection. Un oiseau des villes vit au milieu du bruit. Ce qui le fait renoncer, c’est l’impossibilité de se poser ou de rester au sec. Une installation matérielle est donc plus sûre qu’un environnement agité.' },
    { q: 'Que faire de fientes laissées par le précédent occupant ?', a: 'Photographiez avant de toucher. Une trace fine s’essuie à l’humide avec des gants. Un amas sec demande un masque FFP2 et une vraie méthode, présentée dans [comment nettoyer des fientes](/blog/fientes-de-pigeon-dangers-nettoyage). Si votre santé est fragile, déléguez.' },
    { q: 'Une fausse chouette suffit-elle à protéger un balcon tout juste livré ?', a: 'Un objet immobile perd son effet dès que l’oiseau constate qu’il ne bouge pas. Il prend de la place et retarde la vraie décision. Pour une loggia vide, mieux vaut la fermer ou l’occuper vraiment.' },
    { q: 'Que deviennent les pigeons privés de balcon ?', a: 'Ils vont ailleurs, puisqu’ils ne sont ni capturés, ni blessés, ni empoisonnés. C’est la raison pour laquelle nous regardons aussi les loggias voisines : mieux vaut signaler un volume ouvert à l’étage au-dessus que de découvrir le même couple un mois après.' },
    { q: 'Des pigeons et des rats en bas de l’immeuble : y a-t-il un rapport ?', a: 'La nourriture jetée au sol attire les deux. L’article 120 du règlement sanitaire départemental interdit d’ailleurs les dépôts qui font venir les pigeons. Notre article [graines pour oiseaux, festin pour rats](/blog/nourrir-oiseaux-pigeons-attire-rats) explique l’enchaînement.' },
    { q: 'Les punaises de lit peuvent-elles venir d’un nid de pigeon ?', a: 'Un nid abrite d’autres petits parasites, liés aux oiseaux. Des piqûres dans une chambre appellent un diagnostic à part, surtout après un déménagement. Nos conseils se trouvent sur la page [punaises de lit à Nanterre](/punaises-de-lit/nanterre).' },
    { q: 'Desservez-vous Rueil-Malmaison, Puteaux et les autres voisines ?', a: 'Oui. Bezons, Chatou, [Colombes](/depigeonnage/colombes), [Courbevoie](/depigeonnage/courbevoie), La Garenne-Colombes, Puteaux, [Rueil-Malmaison](/depigeonnage/rueil-malmaison) et Suresnes bordent Nanterre, et nous y travaillons. L’ensemble de nos solutions est réuni sur [la page pigeons en Île-de-France](/services/pigeons).' },
    { q: 'Quel délai prévoir entre la photo et la pose ?', a: 'Cela dépend du planning, des accords nécessaires et surtout de la présence d’un nid. Sans ponte et avec une autorisation claire, les choses avancent vite. Nous vous proposons une date, soir et week-end inclus, au lieu d’une promesse générale.' },
    { q: 'Comment joindre votre équipe depuis Nanterre ?', a: 'Au **07 68 07 72 19**, par appel ou sur WhatsApp. Écrivez le stade observé (visite, brindilles, œufs, dépôt), l’étage et la date d’entrée dans le logement si elle est récente. Deux clichés suffisent pour établir un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Nanterre', 'quartiers, Les Groues, parcs, université'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Pigeons à Nanterre (92000) : sept étapes, de la visite au nid',
      points: [
        '**Deux oiseaux qui inspectent** : dégagez les angles et observez.',
        '**Une tige au sol** : ramassez-la, prévenez-nous si elle revient.',
        '**Un tapis sans œuf** : dernière occasion d’éviter l’attente.',
        '**Un œuf** : plus aucun geste, la loi s’applique.',
        '**Des jeunes** : comptez 35 à 37 jours après l’éclosion avant les premiers vols.',
        '**Un nid vide** : nettoyage humide, désinfection, fermeture.',
        '**Le prix d’entrée** : 150 € TTC pour un balcon ou un rebord, pose garantie douze mois ([barème expliqué](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Les dates d’emménagement et l’âge des immeubles proviennent du recensement de l’Insee ; les délais de couvaison et d’envol, d’une encyclopédie en ligne ; le poids des fientes, de la Ville de Paris. Les adresses complètes sont données en fin de lecture. Pour visualiser le résultat, parcourez [ce balcon débarrassé puis protégé](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Avant de fermer un trou sous un toit, assurons-nous de ne pas condamner la porte d’une espèce protégée : moineau, martinet et hirondelle gardent leur nid. Envoyez une photo ou essayez [notre page d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Prévenir ou réparer : quel traitement anti-pigeons à quel stade ?',
      intro: 'D’un traitement à l’autre, le matériel est identique, l’ordre des opérations change. Plus vous agissez en amont, plus la première partie est courte.',
      items: [
        { t: 'Stade visite : le fil ou les pics', x: 'L’oiseau se tient sur la rambarde ou l’appui sans entrer. On rend cette arête impraticable. C’est léger, rapide à observer, et cela peut éviter d’équiper tout le volume.' },
        { t: 'Stade brindilles : le filet', x: 'Le fond du balcon l’intéresse. Seule une fermeture complète a du sens, côtés et haut compris. Le câble périphérique reçoit une maille tendue, coupée aux dimensions de la loggia.' },
        { t: 'Stade couvée : la patience', x: 'Aucun matériel. On prépare le devis, on obtient l’autorisation, on nettoie seulement ce qui peut l’être loin du nid. La date est calée sur l’envol.' },
        { t: 'Stade dépôt : le nettoyage complet', x: 'Humidification, retrait par couches, sacs fermés, désinfection. Ensuite seulement vient la barrière. Le technicien porte gants, combinaison et protection respiratoire.' },
        { t: 'Stade combles : le grillage', x: 'Une fois l’espace inspecté et vide, l’ouverture est fermée sans supprimer la ventilation. Une tuile à remplacer relève, elle, de votre couvreur.' },
      ],
    },
    pourquoi: {
      titre: 'Dépigeonnage à Nanterre : pourquoi nous confier un balcon encore intact ?',
      items: [
        { t: 'Nous savons dire « attendez »', x: 'Si votre balcon ne risque pas grand-chose, vous recevrez un conseil de surveillance plutôt qu’une facture.' },
        { t: 'Nous parlons aux bailleurs', x: 'Un devis lisible, un emplacement précis, un matériel nommé : le dossier circule sans se perdre.' },
        { t: 'Nous montons aussi', x: 'Toits, façades et cours font partie de nos interventions, sur devis, avec un accès étudié au cas par cas.' },
        { t: 'Nous respectons les nichées', x: 'Aucune exception, même si les travaux pressent. L’animal n’est jamais tué ni capturé.' },
        { t: 'Nous restons joignables', x: 'Une question le samedi soir après avoir vu un oiseau entrer ? Écrivez. La semaine et le week-end sont au même tarif.' },
        { t: 'Nous revenons', x: 'La garantie de pose court un an. Elle sert à corriger ce qu’un oiseau obstiné aurait mis en défaut.' },
      ],
    },
    attente: {
      titre: 'Entre deux cartons à Nanterre : tenir les pigeons à l’écart jusqu’à la pose',
      faire: [
        'Rentrer les **emballages** et le mobilier démonté.',
        'Prendre des photos **le jour de l’état des lieux**.',
        'Ouvrir la porte du balcon **matin et soir**.',
        'Demander au gestionnaire le **règlement** sur les façades.',
        'Repérer un **logement encore vide** au-dessus ou à côté.',
      ],
      eviter: [
        'Percer une façade neuve **sans accord écrit**.',
        'Laisser un **sac de terreau ouvert** dehors.',
        'Attendre les **premiers œufs** pour demander un prix.',
        'Agrafer un **voile de jardin** au plafond.',
        'Jeter les restes du déjeuner **aux oiseaux** par la fenêtre.',
      ],
      note: 'Dans un logement récent, un craquement ou un trottinement au plafond peut avoir d’autres causes. Faites le point avec [notre comparatif des bruits de faux plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'À Nanterre, le stade observé pèse sur le devis : un balcon intact demande surtout de la pose, un balcon délaissé réclame d’abord du nettoyage. L’accès et la taille de l’ouverture complètent le calcul.',
    garantie: {
      titre: 'Première année après la pose à Nanterre : douze mois couverts',
      paras: [
        'Dans un immeuble récent, tout bouge un peu au début : on installe un store, on change une séparation, un voisin monte une pergola. Chaque modification peut ouvrir un **passage de quelques centimètres**. Refaites le tour de votre filet après l’un de ces travaux. La garantie d’un an sur notre pose permet de reprendre ce qui doit l’être.',
        'Si vous quittez le logement avant la fin de cette période, transmettez les documents au suivant. Dites-lui aussi ce que vous avez observé : l’heure des visites, l’angle préféré, l’étage où l’on nourrit. Ce **passage de relais** vaut presque autant que le matériel, car un nouveau venu met du temps à remarquer un oiseau.',
      ],
    },
    pros: {
      titre: 'Promoteurs, bailleurs, commerces, campus : anticiper les pigeons à Nanterre',
      intro: 'Un bâtiment vide entre la fin des travaux et l’arrivée des occupants est à son point le plus vulnérable. Quelques contrôles à ce moment allègent les réclamations à venir.',
      items: [
        { t: 'Programmes en cours de livraison', x: 'Un relevé des loggias inoccupées, puis une pose sur les volumes les plus profonds, le tout sur devis. Le chantier reste maître de ses accès et de ses consignes.' },
        { t: 'Bailleurs sociaux', x: 'Entre deux locataires, le balcon est accessible et vide : le meilleur créneau pour nettoyer et fermer. Nous établissons un devis par logement ou par bâtiment.' },
        { t: 'Restaurants et boutiques', x: 'Store et enseigne protégés dès l’ouverture, conseils sur les déchets et la terrasse. Les autres secteurs figurent sur [la page destinée aux entreprises](/professionnels).' },
        { t: 'Établissements d’enseignement', x: 'Auvents, patios, cafétérias : les périodes sans cours se prêtent bien à une intervention. Les zones de repas à l’extérieur sont regardées en premier.' },
      ],
    },
    prevention: {
      titre: 'La première année sans pigeons à Nanterre : un calendrier en cinq points',
      items: [
        { t: 'Semaine 1 : regarder en haut', x: 'Plafond de la loggia, coffre de volet, tuyau apparent. Tout ce qui dépasse de quelques centimètres peut porter un nid.' },
        { t: 'Mois 1 : vider', x: 'Les cartons du déménagement n’ont rien à faire dehors. Un balcon encombré dès l’arrivée le reste longtemps, et l’oiseau en profite avant vous.' },
        { t: 'Au printemps : planter dense', x: 'Une jardinière remplie de végétation offre moins de place qu’un bac de terre. Retournez ceux que vous n’utilisez pas.' },
        { t: 'Avant l’été : confier les clés', x: 'Quelqu’un passe, ouvre, déplace une chaise. Cette petite agitation dérange un couple en repérage.' },
        { t: 'À l’automne : inspecter les attaches', x: 'Tirez doucement sur le câble, enlevez les feuilles prises dans les mailles. Signalez ce qui flotte, sans le bricoler.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Nanterre (92000) : quand la prévention arrive trop tard',
      paras: [
        'Certaines découvertes ne laissent pas le choix : une ventilation obstruée par un nid, une entrée de résidence couverte d’un dépôt glissant, un oiseau enfermé dans une loggia après une pose maladroite. Parlez alors d’**urgence**, envoyez une vue d’ensemble et tenez les autres occupants à distance.',
        'Une ponte, en revanche, n’est pas une **urgence** au sens où l’on viendrait la retirer : personne n’en a le droit. Nous répondons au **07 68 07 72 19** chaque jour de la semaine pour vous aider à faire la différence. Un pigeon mal en point relève d’un centre de soins de la faune sauvage.',
      ],
    },
    mairieNote: 'La **mairie de Nanterre** gère l’espace public, y compris les signalements de nourrissage. Pour votre balcon, c’est le **bailleur** ou le **propriétaire** qui tranche ; pour la façade et le toit d’une copropriété, le **syndic**.',
  },
}

export default fiche
