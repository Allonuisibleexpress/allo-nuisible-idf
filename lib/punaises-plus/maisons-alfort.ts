import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94046',
  signes: {
    titre: 'Punaise de lit ou simple poussière ? Le contrôle visuel d’une chambre à Maisons-Alfort',
    intro: 'Le mauvais diagnostic coûte cher : on traite pour rien ou l’on attend trop. Regardez ces six photos avant de décider, puis cherchez l’équivalent dans votre chambre, un indice après l’autre.',
    items: [
      'Vue de dessus, elle a la forme d’un bouclier arrondi et une tête très courte. À **Charentonneau**, dans une chambre lambrissée, elle remonte parfois jusqu’à la baguette du plafond.',
      'Leur ventre fonce après un repas, puis pâlit. Glissez un carton blanc sous l’angle du sommier et tapotez le bois : les plus jeunes tombent sans pouvoir s’accrocher.',
      'Leur coque a l’aspect d’une goutte de cire. On en trouve dans la rainure d’un volet roulant intérieur, derrière un radiateur ou dans un trou de vis sans cheville.',
      'Trois points alignés sur une couture ne sont pas une usure du tissu. Dans une résidence des **Juilliottes**, vérifiez aussi le tour du thermostat et de l’interphone, si le lit est proche.',
      'La puce vise les chevilles, la punaise choisit la peau découverte. Le lieu des boutons renseigne donc, surtout dans une maison où vit un animal.',
      'Au centre, le refuge ; autour, un halo de taches. Mesurez-le avec un stylo posé à côté : la taille du halo aide à estimer l’ancienneté de l’installation.',
    ],
  },
  chiffres: {
    titre: 'Maisons-Alfort au microscope : le parc de logements que rencontrent les punaises de lit',
    intro: 'Trois-pièces, locataires fidèles, logements prêtés, résidences des années 1970 : l’Insee dessine une ville équilibrée. Chaque équilibre a sa conséquence pratique.',
    lignes: [
      { i: 'Trois-pièces', v: '8 623, soit 32,5 %', x: 'Le logement maisonnais type : deux chambres côte à côte et un couloir. On inspecte toujours la seconde, même sans plainte.' },
      { i: 'Ancienneté des locataires HLM', v: '17,8 ans en moyenne', x: 'Une belle fidélité, avec en contrepartie des caves remplies et des meubles jamais déplacés.' },
      { i: 'Ménages logés gratuitement', v: '1 449, soit 5,5 %', x: 'Logement de fonction ou prêt familial : il faut savoir à qui signaler le problème avant de commander un traitement.' },
      { i: 'Appartements', v: '24 952, soit 84,3 %', x: 'Un plan d’étage suffit pour repérer les pièces qui partagent la même colonne que votre chambre.' },
      { i: 'Constructions de 1971 à 1990', v: '7 132, soit 27,0 %', x: 'Moquettes d’origine, plafonds suspendus, coffres de volets : trois cachettes propres à cette génération.' },
      { i: 'Habitants de 25 à 39 ans', v: '13 820, soit 24,3 %', x: 'L’âge des premiers achats, des chambres que l’on réaménage et des week-ends loin de chez soi.' },
      { i: 'Cinq pièces ou plus', v: '3 716, soit 14,0 %', x: 'Des volumes où une chambre peut rester vide longtemps. Le devis se fait après inventaire des couchages.' },
      { i: 'Femmes seules', v: '6 638, soit 24,9 % des ménages', x: 'Près d’un foyer sur quatre. Déplacer un lit seule n’a rien d’obligatoire : le technicien s’en charge sur place.' },
      { i: 'Accueil des voyageurs', v: '4 hôtels, 110 chambres, et une résidence de 233 places', x: 'Une capacité modeste mais utilisée toute l’année, à contrôler chambre par chambre.' },
    ],
    note: 'Les effectifs viennent du recensement 2023 de l’Insee, ceux de l’hôtellerie du relevé du 1er janvier 2026. Ils servent à comprendre les logements et non à comparer les villes entre elles sur la question des punaises, faute de décompte communal. Pour le niveau national : [chiffres sourcés du Baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre adresse à Maisons-Alfort, votre plan d’attaque contre les punaises de lit',
    intro: 'De la station École vétérinaire au Vert de Maisons, six décors reviennent. Voici comment nous adaptons l’inspection, la méthode et la préparation.',
    lignes: [
      { l: 'Trois-pièces aux Juilliottes', risque: 'Cloison entre les deux chambres, coffre de volet', methode: 'Vapeur sur les couchages, insecticide dans les fentes communes', preparer: 'Décoller les deux lits, informer le gestionnaire' },
      { l: 'Studio côté Alfort', risque: 'Matelas racheté, étagère à livres au-dessus du lit', methode: '**Cryogénie**, sans humidité sur les cours et les livres', preparer: 'Descendre les étagères, fermer le sac de stage' },
      { l: 'Pavillon de Charentonneau', risque: 'Chambre lambrissée, bureau transformé en couchage', methode: '**Vapeur sèche** sur le bois, froid sur les matelas', preparer: 'Lister les pièces où l’on a dormi depuis l’été' },
      { l: 'Appartement ancien près de la mairie', risque: 'Parquet, portes hautes, placard sous l’appui de fenêtre', methode: 'Protocole **mixte** après démontage des plinthes mobiles', preparer: 'Libérer les bords, garder le tapis roulé dans la pièce' },
      { l: 'Loge ou logement de fonction', risque: 'Canapé-lit, colis des résidents, placard de service', methode: 'Traitement du logement et contrôle du local voisin', preparer: 'Prévenir l’employeur, séparer les colis de la chambre' },
      { l: 'Foyer avec chien et chat', risque: 'Paniers près du lit, plaids, arbre à chat', methode: 'Froid ou vapeur sur les textiles de l’animal', preparer: 'Prévoir une garde, sortir les gamelles' },
    ],
    fin: 'Le montant varie avec le nombre de pièces, l’étendue et le mobilier. Un studio ou un T1 commence à 290 € TTC, tout le reste passe par un devis gratuit. Quelques photos suffisent, et la [page des prix](/tarifs/punaises-de-lit) vous aide à situer votre cas.',
  },
  guide: {
    titre: 'Bien réagir aux punaises de lit à Maisons-Alfort : diagnostic, saisons, animaux et vie d’immeuble',
    intro: 'Avant de combattre un insecte, encore faut-il être sûr de son nom, comprendre son rythme et savoir qui prévenir. Sept chapitres courts, à lire dans l’ordre qui vous convient.',
    blocs: [
      {
        t: 'Et si ce n’était pas elle ? Les sosies à écarter',
        paras: [
          'Un petit insecte rond et tacheté sur l’appui de fenêtre est sans doute un anthrène, amateur de laine. Une bestiole qui saute appartient aux puces. Une punaise verte, large comme un ongle, est entrée par la fenêtre pour passer l’automne. Un jeune cafard court vite et porte de longues antennes. **La punaise de lit ne saute pas, ne vole pas et marche posément.**',
          'Pour trancher, il faut une image nette. Posez l’insecte dans un verre, attendez qu’il s’immobilise, éclairez de côté et rapprochez le téléphone jusqu’à la limite de la mise au point. Une pièce de monnaie à côté donne l’échelle. Si vous n’avez que des taches, humidifiez un coton : la trace digérée s’étale en brun, la moisissure reste grise.',
          'Le doute peut venir de la peau. Un médecin écarte une gale ou une allergie, il ne visite pas votre sommier. Croisez donc les deux avis, sans attendre que l’un exclue l’autre. Nos comparaisons illustrées sont rassemblées dans [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) et [acariens ou punaises](/blog/acariens-ou-punaises-de-lit). Une erreur de nom fait perdre des semaines et quelques nuits. À l’inverse, un soupçon écarté en dix minutes évite un traitement des punaises de lit inutile et le grand ménage qui l’accompagne.',
        ],
      },
      {
        t: 'Chauffage, canicule, demi-saison : ce que la température change vraiment',
        paras: [
          'Entre 21 et 27 °C, un œuf devient adulte en un mois environ. Une chambre chauffée en janvier offre donc les mêmes conditions qu’une chambre d’été. L’insecte n’a pas de saison morte dans un appartement maisonnais ; seule notre attention en a une, calée sur les départs et les retours. On inspecte les lits après les vacances d’août et l’on oublie de le faire en février.',
          'Baisser le radiateur ralentit son développement, sans le faire disparaître. Le pousser à fond n’arrange rien : la chaleur gagne la pièce, pas l’intérieur du sommier. Quant au matelas exposé au soleil sur un balcon, il chauffe **en surface**, pendant que les insectes se retirent au milieu. Ce trajet dans l’appartement présente plus d’inconvénients que d’avantages. Laissez-le plutôt sur son sommier, où nous saurons quoi chercher.',
          'Les professionnels utilisent des écarts bien plus forts, et surtout au contact. La vapeur sèche atteint la fente, la neige carbonique descend à environ −78 °C sur la zone visée. Voilà pourquoi un traitement des punaises de lit reste possible toute l’année, dans un salon à 19 °C comme dans une chambre étouffante. Le principe est détaillé sur la page [cryogénie](/services/cryogenie-punaises-de-lit).',
        ],
      },
      {
        t: 'Chien, chat et lapin : complices malgré eux ?',
        paras: [
          'La ville de l’École vétérinaire connaît bien les parasites des animaux. La punaise de lit joue une autre partition : elle préfère l’humain, vit dans le mobilier et ne s’installe pas dans un pelage. Une pipette antipuces n’aura aucun effet sur elle. Si votre chat se gratte et pas vous, cherchez d’abord la puce. Si vous vous grattez et pas lui, commencez par le lit.',
          'L’animal peut tout de même fournir un abri. Un panier en mousse au pied du lit, un plaid sur le canapé, le socle en peluche d’un arbre à chat : voilà des tissus épais à trente centimètres d’un dormeur. Choisissez des housses qui passent à 60 °C et **éloignez le panier** de la chambre pendant la période de surveillance.',
          'Le jour du traitement, prévoyez une garde, même courte. Un chat enfermé dans la salle de bains stresse et n’a rien à y gagner. Annoncez les aquariums, les cages et les terrariums dès le devis : selon la méthode, il faudra les couvrir ou les changer de pièce. Au retour, laissez l’animal retrouver son panier lavé avant de rouvrir la chambre. S’il est âgé ou sous traitement, demandez l’avis de votre vétérinaire sur la garde.',
        ],
      },
      {
        t: 'Logement de fonction ou hébergement gratuit : à qui parler ?',
        paras: [
          'À Maisons-Alfort, 1 449 ménages n’ont pas de loyer à payer. Il peut s’agir d’une loge de gardien, d’un logement lié à un emploi, d’un appartement prêté par un oncle. L’absence de loyer brouille les responsabilités. L’occupant hésite à se plaindre, le prêteur ne pense pas à demander, et l’insecte profite du silence. Le recensement appelle cela « logé gratuitement » ; dans la vie courante, on dit plutôt « ça s’est arrangé comme ça ».',
          'Posez les choses par écrit dès l’installation, même en famille. Trois lignes suffisent : qui entretient, qui commande une entreprise, qui conserve les clés. Pour un logement de fonction, le bon interlocuteur est le service qui gère les locaux, avec copie à votre responsable. **Datez votre message** et joignez une photo : il devient une demande d’intervention, pas une confidence.',
          'Le gardien occupe une place à part. Il reçoit des colis, entre dans les locaux communs, connaît les départs et les arrivées. Son logement doit être aussi bien suivi que ceux des résidents. Un placard fermé pour les paquets, une chaise lisse dans la loge, une poubelle vidée chaque jour : ces détails le protègent sans compliquer son travail. La même règle vaut pour un veilleur de nuit qui dort sur place, même deux soirs par semaine.',
        ],
      },
      {
        t: 'Échanger les chambres : le déménagement que l’on fait sans carton',
        paras: [
          'L’aîné réclame la grande chambre, le bureau devient nurserie, les parents s’installent côté cour. En un samedi, trois lits traversent le couloir. Si l’une des pièces abritait quelques insectes, les voilà distribués dans tout le trois-pièces. C’est une cause discrète d’extension, car personne ne pense à un déménagement quand l’adresse ne change pas.',
          'Faites de ce samedi une inspection. Un lit déplacé montre enfin son dos, ses pieds, le mur qu’il cachait. Passez la lampe **avant** de le pousser dans le couloir. Démontez les tiroirs, regardez les patins en feutre, aspirez la bande de sol restée invisible, le long du mur. Le week-end n’est pas perdu : vous saurez enfin ce qui se passe sous vos lits. Si vous trouvez une trace, tout s’arrête : les meubles restent où ils sont et vous prenez des photos.',
          'Même prudence après une piqûre. Une famille inquiète déplace l’enfant qui se gratte dans la chambre du frère, pour le soulager. L’intention est bonne, l’effet malheureux. Changez le drap, pas la chambre. Nous préférons traiter une pièce habitée et stable que poursuivre des insectes dispersés entre trois lits, un couloir et un canapé. Une fois les deux visites passées, échangez les chambres à votre guise.',
        ],
      },
      {
        t: 'Aux Juilliottes ou aux Planètes : réussir une visite groupée d’appartements',
        paras: [
          'Quand plusieurs logements d’un même escalier sont concernés, la réussite tient à l’organisation d’une seule journée. Le gestionnaire fixe une plage par étage, du haut vers le bas. Chaque foyer reçoit la même feuille : quoi laver, quoi dégager, qui sera présent. Un absent laisse ses clés sous enveloppe signée, plutôt que de renvoyer son appartement au mois suivant. La consigne tient sur une page, traduite si nécessaire par un voisin.',
          'Prévoyez **une personne relais** dans le hall. Elle note les portes ouvertes, rassure les voisins inquiets et signale un ascenseur en panne. Le technicien inspecte aussi des logements sans plainte, au-dessus, au-dessous et sur les côtés. Leurs occupants se demandent pourquoi on les dérange : dites-leur que l’on vérifie, sans accuser, et que l’inspection est utile même quand elle ne trouve rien.',
          'À la fin, chaque appartement repart avec sa propre fiche. Traité, inspecté ou inaccessible : trois mentions, aucune place pour le flou. La seconde date se fixe avant que tout le monde ne se sépare. Les logements inaccessibles sont rappelés en premier. Une affiche sobre annonce la fin de l’opération, car le silence laisse courir les rumeurs. Cette méthode évite qu’un traitement sérieux dans dix logements échoue à cause d’un onzième.',
        ],
      },
      {
        t: 'Maison de campagne et retour du dimanche : deux literies, un seul coffre',
        paras: [
          'Chaque vendredi, le même trajet : un panier, deux oreillers, le chien, le sac de linge. Entre l’appartement et la maison de famille, la voiture relie deux chambres mieux qu’un couloir. Si l’une est touchée, l’autre peut l’être en quelques week-ends. Et comme la maison reste vide du lundi au jeudi, on s’en aperçoit tard.',
          'Coupez le lien en **doublant l’essentiel**. Des oreillers, une couette et un pyjama restent sur place. Le sac de linge sale voyage fermé et se vide directement dans la machine. Le panier du chien a deux exemplaires. Le coffre redevient alors ce qu’il devrait être : un endroit pour les courses et les bottes, non un prolongement de la chambre. Pour les enfants, laissez une peluche dans chaque maison : elle sera contente de les retrouver.',
          'Si vous découvrez une trace d’un côté, prévenez l’autre avant le prochain départ et annulez le transport de literie. Nous intervenons en Île-de-France ; pour une maison plus lointaine, demandez-nous au moins quoi photographier. Il serait dommage de réussir le traitement des punaises de lit dans l’appartement et de réimporter l’insecte dans une taie. Les autres causes de retour sont réunies [ici](/blog/punaises-de-lit-reviennent-apres-traitement).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Un trois-pièces à Maisons-Alfort, un couple, un chat et des punaises de lit : l’intervention pas à pas',
    intro: 'Situation type : quatrième étage, deux chambres dont une sert de bureau, des taches découvertes en changeant les meubles de place.',
    etapes: [
      { t: 'On s’arrête', x: 'Les meubles restent là où ils sont. Le couple photographie le dos du lit, le mur et le panier du chat, puis nous contacte.' },
      { t: 'On se met d’accord', x: 'Nous posons les questions utiles et envoyons un devis gratuit. Il mentionne l’animal, les pièces et le coût global, second passage compris. La méthode envisagée y figure aussi, avec ses variantes selon ce que l’inspection révélera.' },
      { t: 'On prépare', x: 'Plaid et housse du panier à 60 °C, vêtements suspendus glissés en sacs, chat confié à une amie. Le bureau est inspecté lui aussi.' },
      { t: 'On traite à la bonne place', x: 'Le foyer se trouve dans le sommier, quelques traces dans la plinthe. Froid sur la literie, vapeur sur le bois, produit professionnel si les fentes l’exigent.' },
      { t: 'On vérifie', x: 'Deuxième rendez-vous au bout de dix à quinze jours. Les larves éventuelles sont traitées, le lit redescend sur ses pieds, le chat retrouve son panier.' },
      { t: 'On surveille sans y penser', x: 'Un regard le premier dimanche du mois. L’attestation est classée, la garantie d’un an prend le relais si une trace réapparaît.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise contre les punaises de lit à Maisons-Alfort ? Les réflexes d’un client averti',
    intro: 'Un professionnel se juge avant sa venue, pendant l’inspection et après son départ. Deux vérifications pour chacun de ces moments.',
    criteres: [
      { t: 'Avant : l’identification', x: 'On doit d’abord vous demander une photo ou un indice. Une entreprise qui vend un traitement sans savoir quel insecte vous avez va trop vite.' },
      { t: 'Avant : le prix annoncé', x: 'À partir de **290 € TTC** pour une pièce principale chez nous. Pour le reste, un devis écrit vous parvient avant que quelqu’un ne se déplace.' },
      { t: 'Pendant : la recherche', x: 'Lampe, tournevis, patience. Un exterminateur démonte ce qui peut l’être et vous montre ses trouvailles avant de sortir le matériel.' },
      { t: 'Pendant : les titres', x: 'Le Certibiocide se demande sans gêne. C’est une obligation pour l’emploi professionnel de ces produits, pas un label décoratif.' },
      { t: 'Après : la seconde venue', x: 'Elle doit être programmée avant le départ du technicien et comprise dans le montant accepté. Dix à quinze jours est le bon intervalle.' },
      { t: 'Après : les papiers', x: 'Attestation datée, garantie d’un an, contact direct. Une société de désinsectisation qui décroche encore une fois payée mérite votre confiance.' },
    ],
  },
  faq: [
    { q: 'Un antiparasitaire pour chien agit-il sur les punaises de lit ?', a: 'Non. Ces produits visent les puces et les tiques, qui vivent sur l’animal. La punaise ne fait que passer et se cache dans le lit ou les meubles. N’appliquez jamais un antiparasitaire animal sur un matelas. Lavez les tissus du panier à 60 °C et faites inspecter la chambre où dort votre compagnon.' },
    { q: 'Monter le chauffage à fond peut-il tuer les punaises de lit ?', a: 'Non, un radiateur domestique ne suffit pas. L’air se réchauffe, mais le cœur du matelas et les fentes restent bien en dessous du nécessaire. Vous risquez même d’accélérer la reproduction. La vapeur professionnelle fonctionne parce qu’elle est appliquée directement sur la cachette, à très courte distance et lentement.' },
    { q: 'Je suis logé gratuitement par ma famille : qui commande le traitement des punaises de lit ?', a: 'Le plus simple est que le propriétaire s’en charge, avec votre accord sur la date. Mettez-vous d’accord par écrit, même brièvement. Si vous réglez vous-même, demandez un devis et une facture à votre nom, et remettez-lui une copie de l’attestation. Cette trace lui servira s’il loue le logement plus tard.' },
    { q: 'Peut-on changer un enfant de chambre quand il est piqué ?', a: 'Il vaut mieux le laisser dans la sienne. Les insectes risquent de le suivre ou de voyager avec son oreiller. Lavez ses draps à 60 °C, éloignez le lit du mur, retirez les peluches et vérifiez les coutures. Si les boutons le gênent, un pharmacien ou un médecin saura le soulager jusqu’au traitement.' },
    { q: 'Le même jour, plusieurs appartements de Maisons-Alfort peuvent-ils être traités ?', a: 'Oui, c’est même la meilleure solution dans un escalier touché. Le gestionnaire nous transmet la liste des portes et nous proposons des plages horaires. Chaque logement reçoit son attestation. Prévoyez un double de clé pour les absents et une seconde date commune, dix à quinze jours plus tard.' },
    { q: 'Que faire en urgence si je trouve une punaise dans le lit de mon bébé ?', a: 'Installez-le dans un couchage que vous venez de contrôler, sans quitter le logement, et mettez son linge à 60 °C. N’utilisez aucun produit. Appelez le 07 68 07 72 19, même le week-end, en précisant son âge. Nous privilégions le froid et la vapeur autour des tout-petits. Consultez un médecin si sa peau réagit fortement.' },
  ],
}
export default plus
