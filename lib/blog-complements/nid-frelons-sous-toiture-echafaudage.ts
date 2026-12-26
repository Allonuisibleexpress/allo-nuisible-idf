import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Nid de frelons découvert en plein chantier : faut-il arrêter les travaux ?" },
    { t: 'p', x: "**Oui, tout de suite, au moins dans la zone du nid.** À Montévrain, l'échafaudage nous a servi d'accès. Bien des propriétaires vivent la scène inverse : l'échafaudage est monté pour un ravalement ou une réfection de toiture, et c'est l'artisan qui tombe nez à nez avec la colonie. Percer, poncer, frapper une ardoise ou déplacer un plateau, chaque geste fait vibrer le support du nid. Le plan national de lutte contre le frelon asiatique retient une limite simple : l'insecte devient agressif **à moins de 5 mètres** de son nid." },
    { t: 'ol', items: [
      "**Posez l'outil et taisez les machines.** Pas de dernier coup de perceuse « pour finir ».",
      "**Descendez par l'accès prévu**, un par un, sans courir. Sur un plateau, la chute est un danger aussi sérieux que la piqûre.",
      "**Laissez le matériel en haut.** Une visseuse oubliée se récupère après le traitement, pas pendant.",
      "**Bloquez l'accès** au pied de l'échafaudage et prévenez tous ceux qui pourraient monter, y compris l'équipe du lendemain matin.",
      "**Notez l'endroit exact** depuis le sol : façade, niveau du plateau, distance à la lucarne ou à la gouttière. Une photo au zoom complète le message.",
    ] },
    { t: 'p', x: "Ne laissez personne « régler ça » à la bombe depuis le plateau. L'ouvrier aurait la colonie en face, un garde-corps dans le dos et une seule échelle pour redescendre. La Mutualité sociale agricole d'Île-de-France donne la même consigne aux salariés du paysage : **établir un périmètre de sécurité** et ne jamais détruire un nid sans avoir été formé pour cela." },
    { t: 'img', src: '/blog/echafaudage-sous-toit-ardoise-lucarnes.jpg', alt: "Façade en pierre entourée d'un échafaudage qui monte jusqu'au bas d'un toit en ardoise percé de lucarnes", legende: "Un **échafaudage au ras des ardoises**, autour des lucarnes : c'est là que les artisans découvrent un nid que personne ne voyait depuis le jardin (photo d'illustration, autre bâtiment).", credit: 'XIIIfromTOKYO', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Manoir_de_Kergal_5850.JPG' },

    { t: 'h2', x: "Qui prévenir quand un nid bloque le chantier ? La liste, dans l'ordre" },
    { t: 'p', x: "Le propriétaire qui a commandé les travaux, appelé **maître d'ouvrage**, est la personne à joindre en premier : c'est lui qui peut commander le traitement et décaler le planning. Tout le monde gagne à l'apprendre par écrit, même par un simple message, avec l'heure et une photo. En cas de discussion sur le retard, cette trace évite les versions contradictoires." },
    { t: 'table', head: ["Qui", "Pourquoi", "Ce qu'il faut lui dire"], rows: [
      ["Le chef d'équipe ou l'employeur", "Il organise la sécurité de ses salariés", "Position du nid, zone fermée, personnes allergiques"],
      ["Le propriétaire ou le syndic", "Il commande le traitement et valide le report", "Photo, zone bloquée, travaux encore possibles"],
      ["L'entreprise d'échafaudage", "Elle seule dit si l'on peut l'utiliser ou le modifier", "Date de la dernière vérification, plateau concerné"],
      ["Les occupants de la maison", "Leurs fenêtres donnent parfois sur le nid", "Pièces à garder fermées, accès à éviter"],
      ["Les voisins proches", "Une colonie dérangée ne s'arrête pas à la clôture", "Jour et heure du traitement"],
      ["La mairie", "Pour un frelon asiatique, le signalement peut passer par elle", "Adresse du nid, espèce supposée"],
    ] },
    { t: 'p', x: "Prévenir les voisins n'est pas une politesse facultative : l'Assurance Maladie demande d'informer l'entourage pour que personne ne s'approche. Pour les démarches liées à l'espèce, tout est expliqué dans [qui prévenir pour un nid de frelons asiatiques](/blog/frelon-asiatique-loi-2025-qui-prevenir)." },

    { t: 'h2', x: "Un ouvrier peut-il refuser de monter tant que le nid est actif ?" },
    { t: 'p', x: "Oui, s'il a un motif raisonnable de penser que la situation présente un **danger grave et imminent** : c'est le droit d'alerte et de retrait. Il prévient son employeur, qui doit réagir. Le Code du travail va dans le même sens pour les travaux en hauteur : ils sont interdits quand la météo **ou l'environnement du poste** peut compromettre la sécurité, rappelle l'INRS en citant l'article R. 4323-68. Une colonie en alerte à deux mètres du plateau entre, à notre avis, dans cette logique." },
    { t: 'p', x: "Avant une réfection de toit en été, mieux vaut préparer l'équipe que compter sur la chance. Ces mesures s'inspirent d'une fiche de santé au travail du centre de gestion de l'Orne, écrite pour les agents d'espaces verts. Nous les avons adaptées à un échafaudage :" },
    { t: 'ul', items: [
      "**Regarder avant de monter** : une inspection de la façade et des rives, à chaque reprise après plusieurs jours d'absence.",
      "**Choisir l'orange plutôt que le jaune** pour les vêtements fluorescents, et des tenues claires qui couvrent bras et jambes.",
      "**Ne laisser personne seul en haut**, et garder un téléphone à portée de main.",
      "**Savoir qui est allergique.** La personne concernée garde sur elle le traitement prescrit par son médecin, et un collègue sait où il se trouve.",
      "**Laisser le parfum à la maison**, la fiche le déconseille pour tout travail près des insectes.",
    ] },
    { t: 'callout', tone: 'warn', title: "Un ouvrier est piqué sur l'échafaudage", x: "Faites-le descendre accompagné, sans attendre de voir si « ça passe » : un malaise à six mètres du sol n'a pas les mêmes conséquences qu'au rez-de-chaussée. Une fois en bas, l'Assurance Maladie conseille 30 minutes de repos. Gêne pour respirer, gonflement du visage, malaise ou piqûre dans la bouche : appelez le **15** ou le **112**. Les autres gestes sont dans [piqûre de guêpe ou de frelon, que faire](/blog/piqure-guepe-frelon-que-faire)." },

    { t: 'h2', x: "Quand reprendre les travaux après le traitement du nid ?" },
    { t: 'p', x: "**Quand plus aucun frelon n'entre ni ne sort, et pas avant.** Comptez en général jusqu'à 48 heures après le passage du technicien. Une accalmie sous la pluie ou au petit matin ne prouve rien : regardez l'entrée du nid par temps doux, en milieu de journée, plusieurs fois. Une seule allée et venue régulière suffit à repousser la reprise, et à nous rappeler." },
    { t: 'p', x: "Le chantier arrêté pose une seconde question, souvent oubliée : l'état de l'échafaudage. L'arrêté du 21 décembre 2004 impose une **vérification avant remise en service**, entre autres, après une interruption d'utilisation d'**au moins un mois**, ou quand les conditions météo ou d'environnement ont changé au point d'affecter la sécurité. Deux jours d'arrêt pour un nid ne déclenchent donc pas cette règle à eux seuls, un coup de vent entre-temps peut le faire." },
    { t: 'table', head: ["Avant de remonter", "Bon signe", "On attend encore si"], rows: [
      ["Entrée du nid", "Aucun mouvement, à plusieurs heures de la journée", "Des frelons se posent ou tournent devant"],
      ["Plateaux et garde-corps", "Rien n'a bougé, vérification à jour", "Un élément a été démonté pour l'accès"],
      ["Insectes au sol", "Quelques morts, balayés avec des gants", "Des frelons rampent encore sur le plateau"],
      ["Équipe", "Tout le monde sait où était le nid", "Un nouvel arrivant n'a pas été prévenu"],
    ] },
    { t: 'p', x: "Pendant l'arrêt, tout n'est pas forcément à l'arrêt. L'atelier, l'intérieur ou la façade opposée peuvent parfois continuer, à condition de rester loin du nid et de ne pas faire vibrer la même charpente. C'est au chef d'équipe d'en décider, après un vrai coup d'œil sur place." },
    { t: 'img', src: '/chantiers/frelons-nid-perche-toit.jpg', alt: "Technicien en combinaison blanche et voile dirigeant une perche vers un gros nid beige accroché sous l'avancée d'un toit", legende: "Un nid sous une **avancée de toit**, atteint à la perche depuis le sol. Sans échafaudage déjà monté, c'est souvent l'accès le plus simple.", credit: 'Allo Nuisible IDF', licence: 'photo de chantier' },

    { t: 'h2', x: "Réparer la toiture après un nid de frelons : dans quel ordre s'y prendre" },
    { t: 'p', x: "Profitez de l'échafaudage, il coûte cher et ne restera pas. **On traite, on attend, on retire, puis on ferme.** Reboucher d'abord est l'erreur classique : des frelons encore vivants chercheraient une issue du côté des chambres. Une fois le nid mort, le couvreur soulève les éléments voisins, enlève ce qui reste de papier et de galettes, et regarde l'état du bois et de l'isolant autour." },
    { t: 'ul', items: [
      "**Cherchez le vrai point d'entrée.** L'ardoise que l'on voit bouger n'est pas toujours la bonne : suivez les traces jusqu'à la rive, au coffrage ou au raccord de la lucarne.",
      "**Fermez sans étouffer.** Un toit a besoin d'air. Une grille métallique fine sur une ventilation vaut mieux qu'un bouchon de mousse.",
      "**Regardez qui d'autre habite là.** Martinets, hirondelles et moineaux domestiques sont protégés, avec leurs nids et leurs œufs, par l'arrêté du 29 octobre 2009. Un nid d'oiseau occupé sous la même rive change le calendrier des travaux.",
      "**Photographiez avant et après.** Le propriétaire saura où regarder au printemps suivant.",
    ] },
    { t: 'p', x: "Si la réparation modifie l'aspect du toit, par exemple un autre matériau ou une autre couleur, demandez à la mairie si une **déclaration préalable** est nécessaire : la toiture figure dans la liste des travaux concernés. Et si l'échafaudage doit empiéter chez le voisin, il faut son **accord écrit**, avec les dates, l'emprise et la remise en état. Ce passage temporaire, appelé tour d'échelle, n'est admis que pour des travaux indispensables, impossibles à faire depuis chez vous." },
    { t: 'p', x: "Le traitement et la réparation sont **deux métiers**. Notre entreprise de désinsectisation s'occupe de la colonie, votre couvreur de la couverture. Pour un nid de guêpes sous une tuile, la logique est la même, comme sur [ce chantier en Essonne](/blog/nid-guepes-sous-tuile-essonne). Si le nid a poussé jusqu'à l'intérieur, lisez aussi [le récit du gros nid dans les combles](/blog/gros-nid-frelons-combles-grenier) avant d'ouvrir la trappe." },

    { t: 'h2', x: "Éviter la mauvaise surprise : l'inspection avant de monter l'échafaudage" },
    { t: 'p', x: "Un quart d'heure d'observation depuis le trottoir coûte moins qu'une équipe immobilisée. Faites-la la semaine qui précède le montage, puis le matin même. Entre juin et novembre, la colonie est nombreuse et le trafic visible. En avril ou en mai, le nid ne contient parfois que la reine : le mouvement est rare, il faut rester plus longtemps. Passez en revue les lucarnes, les planches de rive, les dessous de gouttière et les souches de cheminée, sans oublier la façade que le chantier ne touche pas mais que l'équipe longera." },
    { t: 'p', x: "Un doute à quelques jours du démarrage ? Envoyez-nous la photo avec la date prévue des travaux. Notre exterminateur de frelons vous dira s'il faut un traitement avant le montage ou si l'échafaudage facilitera l'accès. Les formules et les tarifs « dès » sont sur la page [prix d'un nid de guêpes ou de frelons](/tarifs/guepes-frelons), et la méthode sur [notre service guêpes et frelons](/services/guepes-frelons)." },
  ],
  faq: [
    { q: "Qui paie le traitement quand le nid est découvert par l'artisan ?", a: "En pratique, celui qui le commande, le plus souvent le propriétaire ou la copropriété. Relisez le devis des travaux : certains prévoient les imprévus, beaucoup n'en disent rien. Mettez-vous d'accord par écrit avant notre passage." },
    { q: "Le couvreur a-t-il le droit de détruire le nid lui-même ?", a: "Ce n'est pas son métier et il n'a ni la tenue ni le matériel. Les insecticides professionnels sont réservés aux personnes titulaires du Certibiocide. Demandez-lui de sécuriser la zone et de vous laisser appeler une société spécialisée." },
    { q: "Peut-on démonter l'échafaudage avec le nid encore actif ?", a: "Non, c'est l'une des pires options : le démontage secoue la façade pendant des heures, à hauteur du nid. Faites d'abord traiter la colonie, puis démontez quand plus rien ne bouge." },
    { q: "Et si le nid est découvert fin novembre ?", a: "Pour un frelon asiatique, le plan national juge la destruction inutile après le 15 novembre environ, car les futures reines sont parties. Il peut toutefois rester des ouvrières. Sur un chantier, on vérifie l'activité avant de laisser quelqu'un travailler à côté." },
    { q: "Ce sont peut-être des abeilles : que change cette différence ?", a: "Tout. Un essaim d'abeilles se confie à un apiculteur, qui le récupère vivant. Envoyez une photo nette avant toute décision, et ne laissez personne pulvériser quoi que ce soit." },
    { q: "L'échafaudage posé sur le trottoir demande-t-il une autorisation ?", a: "Oui, un permis de stationnement, délivré en agglomération par la mairie ou l'intercommunalité. Si le chantier prend du retard à cause du nid, pensez à la date de fin : ce permis ne se prolonge pas tout seul, il faut refaire une demande." },
    { q: "Pouvez-vous monter sur n'importe quel échafaudage ?", a: "Non. Le technicien regarde d'abord sa stabilité, ses garde-corps et son accès. S'il y a un doute, il choisit une autre solution, comme la perche depuis le sol ou la nacelle sur devis." },
    { q: "Faut-il un document pour justifier l'arrêt du chantier ?", a: "Aucun texte que nous connaissons n'impose un formulaire. L'attestation remise après notre passage indique l'intervention réalisée : gardez-la avec vos photos et vos messages, elle aide à expliquer le retard." },
  ],
  sources: [
    { label: "Ministère de la Transition écologique, plan national de lutte contre le frelon à pattes jaunes (2026)", url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/26193_PN.frelon-asiatique_BATweb_0.pdf' },
    { label: "INRS, réglementation du travail en hauteur", url: 'https://www.inrs.fr/risques/chutes-hauteur/reglementation-travail-hauteur.html' },
    { label: "OPPBTP, article 4 de l'arrêté du 21 décembre 2004 sur la vérification des échafaudages", url: 'https://content.preventionbtp.fr/pdf/droit_de_la_prevention/article-4-de-l-arrete-du-21-decembre-2004-relatif-aux-verifications-des-echafaudages.pdf' },
    { label: "Code du travail numérique, droit d'alerte et de retrait", url: 'https://code.travail.gouv.fr/fiche-service-public/un-salarie-peut-il-refuser-de-travailler-dans-une-situation-dangereuse' },
    { label: "Centre de gestion de l'Orne, les piqûres d'hyménoptères au travail (PDF)", url: 'https://www.cdg61.fr/file_manager_download.php?id=2828' },
    { label: "MSA Île-de-France, prévention dans les métiers du paysage (PDF)", url: 'https://iledefrance.msa.fr/lfy/documents/98865/7099609/FICHE+7+ZOONOSES+paysage.pdf' },
    { label: "Assurance Maladie, piqûres de guêpes, abeilles, frelons et bourdons", url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' },
    { label: "Justice.fr, passer chez son voisin pour des travaux (tour d'échelle)", url: 'https://www.justice.fr/fiche/on-passer-voisin-faire-travaux-soi-tour-echelle' },
    { label: "Service Public, déclaration préalable de travaux", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F17578' },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: 'https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites' },
    { label: "Justice.fr, permis de stationnement et permission de voirie", url: 'https://www.justice.fr/fiche/permis-stationnement-permission-voirie' },
  ],
}

export default complement
