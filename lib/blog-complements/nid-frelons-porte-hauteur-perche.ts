import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Nid de frelons sur la porte d'entrée : peut-on encore sortir de chez soi ?" },
    { t: 'p', x: "**Oui par une autre issue, le moins possible par celle-ci.** Le plan national de lutte retient une distance de **5 mètres** autour du nid pour le frelon asiatique : en dessous, l'insecte peut devenir agressif. Une porte d'entrée vous fait passer à deux ou trois mètres, parfois moins. Garage, porte-fenêtre du salon, porte de la cuisine : choisissez un seul passage de remplacement et annoncez-le à toute la maison. Le pire est que chacun improvise le sien." },
    { t: 'p', x: "Un détail explique pourquoi cet emplacement est si délicat. Selon le même plan, le frelon asiatique est la seule guêpe sociale d'Europe dont le nid s'ouvre **sur le côté**. Chez les autres, dont le frelon européen, l'ouverture se trouve **en dessous**. Au-dessus d'une porte, les insectes sortent donc juste au niveau où passent les visages." },
    { t: 'table', head: ["Votre situation", "Que faire jusqu'au traitement", "À éviter"], rows: [
      ["Il existe une autre sortie", "Condamner la porte sous le nid, clé rangée", "La rouvrir « juste une minute »"],
      ["C'est la seule sortie, maison", "Regrouper les trajets, un adulte à la fois", "Poussette, vélo, meuble ou sacs encombrants"],
      ["C'est la porte d'un immeuble", "Prévenir le syndic, utiliser le parking ou la cour", "Bloquer l'issue de secours"],
      ["Fenêtre de plain-pied, sans autre porte", "En parler au technicien avant de l'utiliser", "Enjamber avec un enfant dans les bras"],
      ["Incendie, malaise, danger immédiat", "Sortir par le chemin le plus court, nid ou pas", "Hésiter à cause des frelons"],
    ] },
    { t: 'p', x: "Si vous devez vraiment passer, faites-le **sans courir et sans agiter les bras**. Tournez la clé, tirez le battant doucement, accompagnez-le jusqu'à la fermeture au lieu de le laisser claquer. Regardez d'abord par une vitre : des frelons qui tournent en nombre devant le linteau, et non qui vont et viennent, signalent une colonie déjà dérangée. Attendez alors à l'intérieur et téléphonez." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-facade-vigne-vierge.jpg', alt: "Nid de frelons rond et beige, avec une ouverture sur le côté, logé contre un mur sous un rebord et entouré de vigne vierge", legende: "Un nid **collé à une façade**, à demi caché par la vigne vierge. L'ouverture ronde se voit sur le côté, signature du frelon asiatique (photo d'illustration, autre bâtiment).", credit: 'Victoriatell', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nido_de_Vespa_velutina_en_noviembre.jpg' },

    { t: 'h2', x: "Facteur, livreur, aide à domicile : qui prévenir, et comment ?" },
    { t: 'p', x: "Vous savez que le nid est là, **pas la personne qui sonne**. Elle attend sans bouger sous le linteau, colis dans les bras, et insiste parfois en frappant du poing : exactement ce qu'il ne faut pas faire. Une affiche posée au portail, avant l'allée, règle l'essentiel. Collée sur la porte elle-même, elle oblige à venir lire sous le nid." },
    { t: 'callout', tone: 'info', title: "Le texte à recopier sur votre portail", x: "« Nid de frelons au-dessus de la porte. Merci de ne pas approcher, de ne pas sonner et de ne pas frapper. Appelez le (votre numéro) : nous venons à vous. » Écrivez gros, protégez la feuille de la pluie et retirez-la quand le danger est passé." },
    { t: 'ul', items: [
      "**Colis** : choisissez un point de retrait pour les commandes en cours, ou indiquez un autre lieu de dépôt, loin de la façade.",
      "**Courrier** : si la boîte aux lettres est fixée près de la porte, parlez-en au facteur dès le premier jour. C'est son lieu de travail à lui aussi.",
      "**Repas, courses, taxi** : précisez « rendez-vous au portail » dans la commande, et descendez le chercher.",
      "**Infirmière, aide à domicile, garde d'enfants** : téléphonez à l'intervenant et à son employeur. Une allergie au venin change tout le planning.",
      "**Relevé, dépannage, travaux** : déplacez le rendez-vous. Un artisan qui perce le mur d'entrée fait vibrer le support du nid.",
    ] },
    { t: 'p', x: "Vous attendez une livraison lourde, un déménagement ou une réception de famille ? Dites-le quand vous nous appelez. La date compte autant que la hauteur pour organiser l'intervention, et une porte d'entrée fait partie des cas que nous traitons en **urgence**." },

    { t: 'h2', x: "Lampe automatique, sonnette, rideau de porte : ce qui énerve la colonie sans que l'on y pense" },
    { t: 'p', x: "**Coupez la lampe d'entrée, y compris son détecteur de mouvement.** Le frelon européen vole aussi la nuit. L'université d'État de l'Ohio signale qu'il peut se montrer agressif envers une lampe de porche, un projecteur ou des phares dirigés vers son nid, et conseille d'éteindre ces lumières. Un éclairage qui s'allume à chaque passage cumule deux défauts : il vise le nid et il éclaire la personne." },
    { t: 'table', head: ["Autour de la porte", "Pourquoi c'est un problème", "Solution provisoire"], rows: [
      ["Lampe à détecteur", "Elle s'allume sous le nid, chaque soir", "La couper au tableau électrique"],
      ["Couloir éclairé derrière une porte vitrée", "Les insectes viennent buter contre la vitre", "Rideau tiré ou lumière éteinte le soir"],
      ["Sonnette mécanique ou heurtoir", "Le choc passe dans le bois et le mur", "La neutraliser, donner un numéro à appeler"],
      ["Groom ou courant d'air", "Le battant claque tout seul", "Le régler ou caler la porte fermée"],
      ["Volet roulant voisin", "Le coffre tremble à la montée et à la descente", "Le laisser dans la même position"],
      ["Poubelles, gamelle, fruits tombés", "Ils attirent des insectes de plus sur le passage", "Les déplacer de l'autre côté"],
    ] },
    { t: 'p', x: "Le soir, laissez une lampe allumée **à distance**, vers le portail par exemple, pour ne pas trébucher sur le chemin de remplacement. Et si le nid semble plutôt logé dans le coffre au-dessus d'une baie, le cas est différent : lisez [des guêpes dans le coffre de volet roulant](/blog/guepes-coffre-volet-roulant). Les habitudes nocturnes de l'espèce sont expliquées dans [notre portrait du frelon européen](/blog/frelon-europeen-tout-savoir)." },

    { t: 'h2', x: "Enfants, chien, grand-parent en fauteuil : organiser la maison pour quelques heures" },
    { t: 'p', x: "Un adulte prévenu sait se tenir tranquille sous une porte. **Un enfant qui rentre de l'école, non.** Allez le chercher au portail et faites-le entrer par l'autre côté, même si le trajet double. Expliquez-lui une règle simple, sans l'effrayer : « on ne va plus dans l'allée tant que l'affiche est là ». Rangez le ballon et la trottinette loin de la façade, car c'est en allant les récupérer qu'il s'approchera." },
    { t: 'p', x: "Pour une personne qui se déplace avec un déambulateur ou un fauteuil, la question est plus sérieuse. La sortie de remplacement a peut-être une marche, et elle passera forcément lentement sous le nid. Dites-le dès le premier appel. Pensez aussi aux rendez-vous médicaux prévus et au passage du transport sanitaire : mieux vaut les décaler, ou nous donner l'heure, que découvrir le problème brancard dans l'allée." },
    { t: 'callout', tone: 'warn', title: "Quelqu'un est allergique au venin dans la maison", x: "Cette personne ne passe plus sous le nid, pas même une fois. Elle garde sur elle le traitement prescrit par son médecin et un proche sait où il se trouve. En cas de malaise, de gêne pour respirer ou de gonflement du visage, appelez le **15** ou le **112**. Les gestes complets sont dans [piqûre de guêpe ou de frelon, que faire](/blog/piqure-guepe-frelon-que-faire)." },

    { t: 'h2', x: "Locataire ou copropriétaire : qui appelle quand le nid garde l'entrée ?" },
    { t: 'p', x: "**Aucun texte ne dit précisément qui paie la destruction d'un nid.** On regarde donc où il se trouve. Le linteau, la façade et le hall font partie du bâtiment, ce qui oriente plutôt vers le propriétaire ou la copropriété. Un petit nid sous l'auvent d'une maison louée peut se discuter. Dans tous les cas, prévenez avant de commander, avec une photo et l'heure, sauf danger immédiat." },
    { t: 'ul', items: [
      "**Maison louée** : message écrit au propriétaire ou à l'agence, avec une phrase claire : « le nid est au-dessus de la seule porte ».",
      "**Hall d'immeuble** : gardien puis syndic. Demandez que l'information soit affichée dans la cage d'escalier et pas seulement envoyée par courriel.",
      "**Local, cabinet ou boutique** : l'exploitant protège ses clients et ses salariés, il ferme l'accès concerné et flèche l'autre.",
      "**Propriétaire absent ou injoignable** : gardez la trace de vos appels, le devis et l'attestation d'intervention. Ces pièces servent à parler du remboursement ensuite.",
    ] },
    { t: 'p', x: "Le détail des cas se trouve dans [qui paie les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie). Notre société de désinsectisation peut adresser le devis à la personne qui prend la décision, à condition de savoir laquelle. Donnez son nom et son numéro au moment de l'appel, cela évite un aller-retour." },

    { t: 'h2', x: "Après le traitement : quand reprendre la porte, et que vérifier au-dessus ?" },
    { t: 'p', x: "**Reprenez-la quand l'entrée du nid est restée sans mouvement**, observée de loin et par temps doux, et après l'accord du technicien. Les premiers passages se font avec des chaussures fermées : des frelons mourants peuvent se trouver sur le seuil, dans le paillasson ou dans une paire de bottes laissée dehors. L'aiguillon d'un insecte au sol pique encore. Balayez avec des gants, secouez le paillasson loin des enfants et videz les pots de fleurs vides posés sous le linteau." },
    { t: 'p', x: "Regardez ensuite **ce qu'il y avait derrière**. L'université d'État de Caroline du Nord note que le nid du frelon européen est souvent construit à l'entrée d'une cavité, et non tout au fond. Une boule visible au-dessus d'une porte peut donc boucher un trou : jour entre le linteau et le bois, planche d'auvent décollée, ancien passage de câble. Une fois la colonie morte et le nid retiré, faites fermer ce vide. Pas avant : des insectes enfermés chercheraient une issue côté couloir." },
    { t: 'img', src: '/blog/nid-frelon-asiatique-entre-volet-et-fenetre.jpg', alt: "Très gros nid de frelons gris à écailles, qui remplit l'espace entre une vitre à cadre de bois et un volet fermé", legende: "Entre **un volet et une fenêtre**, un nid de frelons asiatiques a pris toute la place. Une ouverture que l'on n'utilise plus mérite un coup d'œil au printemps.", credit: 'MOSSOT', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Nid_de_frelon_asiatique_(Vespa_velutina)_-1.jpg' },
    { t: 'p', x: "Le meilleur contrôle ne coûte rien : **levez les yeux en sortant**, une fois par semaine, d'avril à juin. Le nid d'une reine seule est petit et la maison entière passe dessous chaque jour, quelqu'un finira par le voir. Regardez l'angle du linteau, le dessous de l'auvent, l'arrière de la lanterne et l'intérieur du volet de la porte. Une petite boule de papier à cet endroit se signale tout de suite, avant l'arrivée des ouvrières." },
    { t: 'p', x: "Un doute sur votre entrée ? Envoyez deux photos prises de loin, l'une du nid et l'autre de toute la façade, au 07 68 07 72 19. Notre exterminateur de frelons prépare alors le bon matériel. La méthode est détaillée sur [notre service guêpes et frelons](/services/guepes-frelons), et les informations par secteur sur nos pages [Vincennes](/destruction-nid-frelon/vincennes), [Créteil](/destruction-nid-frelon/creteil) et [Hauts-de-Seine](/destruction-nid-frelon/hauts-de-seine). Pour un nid collé au toit plutôt qu'à la porte, voyez [l'intervention depuis un échafaudage](/blog/nid-frelons-sous-toiture-echafaudage)." },
  ],
  faq: [
    { q: "Les frelons peuvent-ils entrer quand j'ouvre la porte ?", a: "Un frelon isolé peut entrer par hasard, surtout le soir si le couloir est éclairé. Éteignez, ouvrez une fenêtre d'une autre pièce et laissez-le partir vers la lumière du dehors. Si plusieurs entrent à la suite, fermez la porte de l'entrée et appelez." },
    { q: "Puis-je condamner la porte avec du ruban adhésif en attendant ?", a: "Depuis l'intérieur, vous pouvez calfeutrer le bas de la porte ou un jour sous le battant. Ne posez rien dehors, ni ruban ni mousse, près du nid. Et gardez toujours une sortie utilisable en cas d'incendie." },
    { q: "Une cloche ou une sonnette connectée dérange-t-elle les frelons ?", a: "Une sonnerie électronique placée à l'intérieur ne secoue presque pas la façade. Le problème vient du visiteur qui attend dessous, et parfois de la lumière du boîtier. Demandez aux visiteurs de téléphoner depuis le portail." },
    { q: "Le nid est juste au-dessus d'une porte de garage motorisée : puis-je l'utiliser ?", a: "Non, laissez-la immobile. Le moteur, les rails et le tablier transmettent des vibrations pendant toute la manœuvre. Si une voiture est bloquée à l'intérieur, signalez-le pour que l'intervention en tienne compte." },
    { q: "Dois-je annuler une fête ou une visite prévue ce week-end ?", a: "Pas forcément. Le traitement est possible 7 jours sur 7, sans majoration le week-end. Si l'activité n'a pas cessé le jour venu, faites entrer vos invités par une autre porte et éloignez la table de la façade." },
    { q: "Le produit va-t-il couler sur la porte ou sur le paillasson ?", a: "Le traitement vise l'intérieur du nid. Rentrez tout de même le paillasson, les chaussures, les jouets et la gamelle du chien avant l'arrivée du technicien, qui vous dira ensuite quoi nettoyer et à quel moment." },
    { q: "Peut-on repeindre ou changer la porte pour éviter un autre nid ?", a: "La peinture n'empêche pas une reine de s'installer. Ce qui compte, c'est de fermer les vides autour du linteau et de l'auvent, puis de regarder l'endroit au printemps. Faites ces travaux quand le nid est mort et retiré." },
    { q: "Un commerce doit-il fermer à cause d'un nid sur sa porte ?", a: "S'il dispose d'une seconde entrée, il peut fermer uniquement l'accès concerné et l'indiquer clairement. S'il n'en a pas, la prudence est de suspendre l'accueil du public jusqu'au traitement. Appelez tout de suite, en précisant vos horaires." },
  ],
  sources: [
    { label: "Ministère de la Transition écologique, plan national de lutte contre le frelon à pattes jaunes (2026)", url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/26193_PN.frelon-asiatique_BATweb_0.pdf' },
    { label: "Université d'État de l'Ohio, le frelon européen et ses sosies (en anglais)", url: 'https://ohioline.osu.edu/factsheet/ent-0102' },
    { label: "Université d'État de Caroline du Nord, le frelon européen (en anglais)", url: 'https://content.ces.ncsu.edu/european-hornets' },
    { label: "Université du Maryland, vivre à côté d'un nid de guêpes sociales (en anglais)", url: 'https://extension.umd.edu/resource/european-hornets' },
    { label: "Assurance Maladie, piqûres de guêpes, abeilles, frelons et bourdons", url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' },
  ],
}

export default complement
