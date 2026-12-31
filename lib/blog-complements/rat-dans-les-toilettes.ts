import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Le rat a replongé dans la cuvette : que faire dans les 24 heures ?" },
    { t: 'p', x: "**Gardez l'abattant fermé et lesté, tirez la chasse plusieurs fois, puis faites chercher le défaut de la canalisation.** Le départ du rat calme la situation, il ne la règle pas : il connaît maintenant ce chemin. Le service de santé publique du comté de Seattle, aux États-Unis, publie une fiche sur ce sujet précis. Il rappelle qu'un rat repart en général par où il est venu, et qu'il faut parfois actionner la chasse à plusieurs reprises." },
    { t: 'table', head: ["Moment", "Geste", "Pourquoi"], rows: [
      ["Tout de suite", "Abattant fermé, poids dessus, chasse d'eau", "Le rat reste dans le conduit et redescend"],
      ["Dans l'heure", "Photo ou vidéo, heure notée, voisins de palier prévenus", "Savoir si la colonne entière est concernée"],
      ["Avant chaque usage", "Soulever l'abattant de loin, lumière allumée, regarder", "Éviter la surprise et la morsure"],
      ["Le soir même", "Signalement écrit au syndic ou au bailleur", "Le réseau commun ne se traite pas depuis chez vous"],
      ["Le lendemain", "Visite d'un dératiseur, puis d'un plombier si un défaut est trouvé", "Traiter les rats et fermer le passage"],
    ] },
    { t: 'p', x: "Si vous avez un second WC, utilisez-le et condamnez le premier. Sinon, continuez de vous en servir normalement : une cuvette rincée régulièrement garde son eau, ce qui vaut mieux qu'une cuvette abandonnée. Ne versez ni eau bouillante ni déboucheur chimique dans le conduit. Vous abîmeriez la canalisation et vous vous mettriez en danger pour un animal déjà parti." },

    { t: 'h2', x: "Il est sorti des WC et court dans l'appartement : comment le contenir" },
    { t: 'p', x: "**Fermez-le dans une seule pièce, sans le poursuivre.** Un rat mouillé qui sort d'une cuvette cherche un coin sombre, derrière la machine à laver ou sous un meuble. Si vous le chassez avec un balai, il traverse le logement et se loge là où personne n'ira le chercher. La même fiche officielle conseille de fermer la porte des toilettes et de poser un piège à rats dans la pièce si l'animal s'est échappé." },
    { t: 'ol', items: [
      "**Sortez enfants, chiens et chats**, puis fermez la porte de la pièce où il se trouve.",
      "**Calfeutrez le bas de la porte** avec une planche ou un linge bien tassé, et vérifiez qu'il n'y a pas d'autre issue : trappe, gaine, trou autour d'un tuyau.",
      "**Rabattez l'abattant** : s'il est dehors, vous ne voulez pas qu'un second le rejoigne.",
      "**Retirez la nourriture et l'eau** de la pièce, y compris la gamelle et le seau de ménage.",
      "**Appelez une entreprise de dératisation en urgence.** Dites où il est, depuis quand, et si le logement est en étage.",
    ] },
    { t: 'p', x: "Ne le coincez jamais dans un angle : c'est dans cette situation qu'un rat mord. En cas de morsure ou de griffure, lavez longuement à l'eau et au savon et consultez un médecin le jour même, en précisant que l'animal venait d'une canalisation. Les signes à surveiller ensuite sont décrits dans notre page [leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)." },

    { t: 'h2', x: "Comment savoir si un rat est passé par les toilettes sans l'avoir vu" },
    { t: 'p', x: "**Cherchez des traces mouillées et sales autour de la cuvette, au réveil.** Un rat qui sort d'un conduit laisse derrière lui de l'eau trouble et des empreintes, puis un trajet le long du mur. Aucun de ces indices ne suffit seul. Deux indices le même matin justifient un contrôle, surtout si vous vivez au rez-de-chaussée ou si des travaux ont lieu dans la rue." },
    { t: 'table', head: ["Ce que vous trouvez", "Rat probable si…", "Autre explication possible"], rows: [
      ["Gouttes et traces brunes sur la lunette", "L'abattant était relevé et le sol est marqué aussi", "Projection après une chasse, enfant, animal"],
      ["Crottes sombres près du socle", "Elles réapparaissent après nettoyage", "Souris, passage derrière une plinthe"],
      ["Papier toilette arraché au sol", "Les lambeaux partent vers un trou ou un meuble", "Chat ou chiot"],
      ["Niveau d'eau inhabituel dans la cuvette", "Il s'accompagne de traces", "Bouchon, chasse qui fuit, mauvaise ventilation"],
      ["Clapotis ou raclement la nuit", "Le bruit vient du conduit et s'arrête à votre approche", "Chasse d'un voisin, dilatation d'un tuyau"],
      ["Tuyau d'évacuation rayé ou rongé", "Les entailles sont nettes et parallèles", "Choc, vieillissement du plastique"],
    ] },
    { t: 'p', x: "Pour trancher, fermez l'abattant le soir et posez dessus une feuille de papier : rien ne doit avoir bougé le matin. Essuyez aussi le sol autour du socle, il servira de témoin. Si vous trouvez des crottes, comparez leur taille avec notre guide [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre) avant de conclure. Une souris passe plus facilement par un trou autour du tuyau que par la cuvette." },

    { t: 'h2', x: "Sous-sol, rez-de-chaussée ou cinquième étage : quels WC sont les plus exposés ?" },
    { t: 'p', x: "**Les WC situés sous le niveau de la rue, puis ceux du rez-de-chaussée.** Le trajet y est le plus court, et ces appareils sont les premiers touchés quand le réseau public se remplit. En étage, une remontée reste possible, car le rat grimpe dans les conduits, mais elle suppose un parcours plus long. Nous n'avons trouvé aucune statistique officielle par étage : méfiez-vous des pages qui en donnent une." },
    { t: 'p', x: "Gardez aussi la mesure. La Ville de Paris juge **très rare** qu'un rat entre dans une habitation, toutes voies confondues. Un épisode dans vos toilettes n'annonce donc pas une invasion du logement. Il signale plutôt un défaut précis, quelque part entre l'égout et votre cuvette, que l'on peut trouver et réparer." },
    { t: 'p', x: "Trois situations font monter le risque : des WC en sous-sol aménagé, un logement qui reste vide plusieurs mois, et une évacuation en travaux. Si vous êtes en pavillon avec un vide sanitaire, regardez également sous la maison, car un tuyau cassé y passe inaperçu : les tests à faire sont expliqués dans [rat dans le vide sanitaire](/blog/rat-vide-sanitaire)." },

    { t: 'h2', x: "WC inutilisés, maison de vacances, douche du sous-sol : le piège du siphon sec" },
    { t: 'p', x: "**Un siphon vide n'est plus qu'un tuyau ouvert sur l'égout.** L'eau qui reste au fond de la cuvette forme un bouchon contre les gaz du réseau. Elle ne bloque pas un rat, bon nageur, mais son absence lui simplifie encore le passage. Or cette eau s'évapore dans un appareil que personne n'utilise : WC d'amis, douche de cave, siphon de sol d'une buanderie, logement entre deux locataires." },
    { t: 'p', x: "Le signe est facile à reconnaître : une **odeur d'égout** dans une pièce fermée. La parade ne coûte presque rien. Prenez l'habitude suivante :" },
    { t: 'ul', items: [
      "**Une fois par mois**, tirez la chasse et faites couler l'eau dans chaque évacuation peu utilisée.",
      "**Avant une longue absence**, remplissez les siphons, fermez et lestez les abattants, fermez les portes des pièces d'eau.",
      "**Dans un logement vide**, demandez à la personne qui relève le courrier de faire ce tour.",
      "**Sur un siphon de sol**, posez une grille métallique fixée. L'université du Nebraska recommande des ouvertures inférieures à 6 mm sur les évacuations de sol.",
      "**Un appareil dont vous ne vous servirez plus** se fait déposer, et son évacuation se bouche avec un tampon étanche, par un plombier.",
    ] },
    { t: 'img', src: '/blog/cuvette-wc-eau-du-siphon.jpg', alt: "Cuvette de WC vert pâle, abattant relevé, avec de l'eau au fond", legende: "L'**eau au fond de la cuvette** forme le bouchon du siphon. Si le niveau baisse dans des WC peu utilisés, tirez la chasse.", credit: 'Secretlondon', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Avocado_toilet_bowl_June_22.jpg' },

    { t: 'h2', x: "Clapet anti-retour : où le poser, qui paie, et ses limites" },
    { t: 'p', x: "**Le bon emplacement est après le dernier appareil à protéger, dans un endroit accessible.** Le département des Hauts-de-Seine le dit clairement pour les sous-sols : placé trop haut, le clapet laisse des évacuations sans protection ; enterré sans regard, il devient impossible à entretenir. Son rôle premier est d'arrêter l'eau de l'égout quand le réseau déborde. Il gêne aussi le rat, à condition que le battant se referme complètement." },
    { t: 'table', head: ["Votre cas", "Où l'installer", "À savoir avant"], rows: [
      ["Un seul WC touché, en appartement", "Sur la sortie de ce WC, si la place le permet", "Protège votre logement, pas l'immeuble"],
      ["WC, douche ou lave-linge en sous-sol", "En aval de tous ces appareils", "Inutilisables tant que l'égout est en charge"],
      ["Pavillon entier", "Dans un regard, avant le réseau public", "L'eau des étages doit pouvoir s'évacuer aussi"],
      ["Immeuble", "Sur étude, à la demande du syndic", "La ventilation des colonnes doit rester libre"],
    ] },
    { t: 'p', x: "Deux limites sont rarement annoncées. D'abord, **l'entretien** : des dépôts suffisent à empêcher la fermeture, prévient l'agglomération de Versailles Grand Parc. Elle recommande, comme les Hauts-de-Seine, un contrôle au moins une fois par an. Un clapet oublié, bloqué à moitié ouvert par des lingettes, n'arrête plus grand-chose. Ensuite, **la ventilation** : le règlement sanitaire de Seine-et-Marne, par exemple, interdit de faire obstacle à la circulation de l'air entre l'égout et l'extérieur. On ne bouche donc jamais une colonne commune de sa propre initiative." },
    { t: 'p', x: "Côté responsabilité, l'article 44 du règlement sanitaire départemental impose des précautions contre le reflux pour tout appareil installé sous le niveau de la rue. À Paris, le règlement d'assainissement ajoute que l'installation, l'entretien et la réparation de ce dispositif sont **à la charge exclusive du propriétaire**. La pose est un travail de plombier, pas de dératiseur. Demandez-lui deux choses par écrit : le modèle adapté au diamètre du conduit et la trappe qui permettra de le nettoyer." },

    { t: 'h2', x: "Trouver le défaut : colorant, caméra et regard d'égout" },
    { t: 'p', x: "**Un trou dans la terre qui se rouvre près d'une évacuation est l'indice le plus parlant.** Vous rebouchez, il revient au même endroit : le rat sort peut-être d'une conduite cassée. Les services de Seattle décrivent un contrôle simple, réservé aux professionnels : verser un colorant dans le terrier, puis regarder si l'eau colorée arrive dans l'égout. Si c'est le cas, le branchement est probablement percé." },
    { t: 'p', x: "Dans un immeuble, l'enquête commence en bas, là où la colonne rejoint le collecteur. Le technicien regarde les regards descellés, les tampons manquants, les anciennes sorties laissées ouvertes après la suppression d'un appareil. Quand rien n'est visible, une inspection par **caméra** montre l'intérieur du conduit. Demandez le film et le repérage du défaut en mètres : ils évitent d'ouvrir le sol au mauvais endroit et donnent une base au devis du plombier." },
    { t: 'p', x: "Retenez la limite entre ce qui est à vous et ce qui ne l'est pas. Les conduites intérieures et la partie privée du branchement relèvent du propriétaire ou de la copropriété. La partie située sous la voie publique dépend du service d'assainissement, et le règlement parisien interdit d'ailleurs aux riverains d'y intervenir sans autorisation. Si la caméra montre une casse sous la rue, c'est donc ce service qu'il faut saisir, images à l'appui." },
    { t: 'img', src: '/blog/regard-egout-arrivee-laterale.jpg', alt: "Intérieur d'un regard d'assainissement en béton neuf, avec une conduite principale et une arrivée ronde sur le côté", legende: "Un **regard d'assainissement** neuf : la conduite principale suit la rigole, une autre arrive par le côté. Une ancienne arrivée laissée ouverte devient un passage. Photo recadrée.", credit: 'MinT0007', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:DN_1200_mit_GfK-Gerinne.jpg' },

    { t: 'h2', x: "Travaux de salle de bains : l'évacuation ouverte que l'on oublie le soir" },
    { t: 'p', x: "**Ne laissez jamais une sortie de WC béante pendant la nuit.** Une fois la cuvette déposée, il ne reste qu'un trou au ras du sol, relié directement à la colonne. Un chiffon enfoncé dedans ne tient pas face à des dents de rat, et il peut tomber dans le conduit. L'artisan doit poser un **bouchon d'obturation** adapté au diamètre, serré, chaque fois qu'il quitte le chantier, même pour le déjeuner." },
    { t: 'img', src: '/blog/cuvettes-wc-deposees-benne.jpg', alt: "Benne de chantier jaune remplie d'anciennes cuvettes de WC blanches, dont certaines sont cassées", legende: "Des **cuvettes déposées** pendant la rénovation d'un immeuble. Sur un tel chantier, chaque sortie laissée libre doit être bouchée.", credit: 'Kotivalo', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Old_toilet_bowls_removed_from_apartment_building.jpg' },
    { t: 'p', x: "Profitez de ces travaux, car ils rendent accessible ce qui ne l'est plus ensuite. Faites reprendre le tour du tuyau au mortier plutôt qu'à la mousse, vérifiez le joint entre la cuvette et l'évacuation, et demandez une trappe de visite dans le coffrage des WC suspendus. Sans elle, le bâti forme une cachette fermée où un rongeur peut s'installer sans être vu. Notre page [rat dans les murs et cloisons](/blog/rat-dans-les-murs-cloisons) explique comment le repérer." },
    { t: 'p', x: "Regardez enfin vers le haut. La colonne d'évacuation se prolonge sur le toit par une sortie d'air. L'université de Californie conseille de **grillager** ces sorties quand elles dépassent 5 cm de diamètre, car un rat peut aussi arriver par là. Le grillage ne doit pas étouffer la ventilation : confiez ce point au couvreur ou au plombier, avec l'accord du syndic en immeuble." },

    { t: 'h2', x: "Restes de repas dans la cuvette, graisse dans l'évier : ce qui attire les rats vers chez vous" },
    { t: 'p', x: "**La nourriture jetée dans les canalisations guide les rats.** Le service de santé de Seattle explique qu'ils peuvent suivre l'odeur des aliments qui descendent des éviers. Il précise aussi que les tuyaux de cuisine sont trop étroits pour eux, d'où leur arrivée par les toilettes. Autrement dit, la soupe vidée dans les WC et l'assiette mal raclée participent au même problème." },
    { t: 'ul', items: [
      "**Raclez les assiettes dans la poubelle** avant de les rincer, et gardez une grille fine dans l'évier.",
      "**Ne jetez aucun reste dans les WC**, ni pâtes, ni riz, ni sauce, ni litière.",
      "**Laissez refroidir la graisse** puis jetez-la avec les ordures. Le règlement parisien interdit de rejeter l'huile alimentaire usagée à l'égout.",
      "**Pas de lingettes**, même vendues comme jetables dans les toilettes : elles retiennent les dépôts et gênent le clapet.",
      "**En immeuble, passez l'information.** Un seul logement qui vide ses restes dans la colonne nourrit tout le pied de chute.",
    ] },
    { t: 'p', x: "La poubelle compte autant que l'évier. Des bacs qui débordent au rez-de-chaussée font vivre un groupe à quelques mètres du départ des canalisations. Les règles de rangement et de nettoyage sont réunies dans notre guide [rats dans le local à poubelles](/blog/rats-local-poubelles)." },

    { t: 'h2', x: "Le message à envoyer au syndic ou au bailleur, prêt à copier" },
    { t: 'p', x: "**Écrivez le jour même, avec une date, une photo et une demande précise.** Un appel ne laisse pas de trace. Voici un modèle court, à adapter :" },
    { t: 'callout', tone: 'info', title: "Modèle de signalement", x: "Bonjour, le [date] à [heure], un rat est sorti des toilettes de mon logement ([bâtiment, étage, porte]). Photo jointe. Le passage vient de l'évacuation commune. Je vous demande de faire contrôler la colonne, les regards et les caves, de faire dératiser les parties communes et de réparer le défaut trouvé. Merci de m'indiquer la date d'intervention et de prévenir les autres occupants. Cordialement, [nom, téléphone]." },
    { t: 'p', x: "Un texte appuie cette demande. L'article 118 des règlements sanitaires départementaux, dans la version de Seine-et-Marne par exemple, charge les propriétaires d'empêcher l'entrée des rongeurs et de veiller au bon état des **joints hermétiques** posés sur les évacuations. Vérifiez la version de votre département. Si personne ne répond, le calendrier des relances et les bons interlocuteurs sont dans [nuisibles en location et copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie)." },

    { t: 'h2', x: "Notre intervention quand un rat arrive par les canalisations" },
    { t: 'p', x: "**La recherche commence en bas du réseau, pas dans la cuvette.** Le technicien cherche les traces au pied de la colonne, dans la cave ou les locaux communs et autour des regards accessibles. Il propose ensuite un traitement adapté : pièges mécaniques ou connectés, postes d'appâtage fermés à clé, ou piège multicapture sans raticide. Aucun appât n'est posé dans la cuvette ni à portée d'un enfant ou d'un animal." },
    { t: 'p', x: "Vous recevez un rapport avec les zones contrôlées, les produits employés et les recommandations, utile pour le syndic comme pour le plombier. La réparation du conduit et la pose du clapet relèvent de ce dernier, et aucun exterminateur ne devrait vous promettre un résultat durable si le tuyau reste ouvert. Le traitement commence dès 120 € TTC pour un particulier, sans majoration la nuit ni le week-end, avec une garantie de 1 an ; copropriétés et bailleurs reçoivent un devis. Les détails sont sur la page [tarifs de dératisation](/tarifs/deratisation)." },
  ],
  faq: [
    { q: "Un rat peut-il me mordre quand je suis assis aux toilettes ?", a: "C'est possible en théorie et très improbable en pratique, car le rat fuit la présence humaine et le bruit. Allumez, regardez dans la cuvette avant de vous asseoir et tirez la chasse en cas de doute. Ces trois réflexes suffisent à rassurer un enfant." },
    { q: "Peut-on mettre une grille dans la cuvette ?", a: "Non. Elle retiendrait papier et matières, et provoquerait un bouchon. La protection se place sur l'évacuation, avec un clapet prévu pour les eaux usées et une trappe de nettoyage." },
    { q: "Le liquide vaisselle dans la cuvette sert-il à quelque chose ?", a: "Le service de santé de Seattle le conseille avant de tirer la chasse : le savon dégraisse le pelage, et le rat flotte moins bien. C'est un geste de dépannage, qui ne remplace ni le traitement ni la réparation." },
    { q: "Un broyeur protège-t-il des rats ?", a: "Son tuyau de sortie est plus étroit que celui d'un WC classique, ce qui rend le passage difficile, mais ce n'est pas un dispositif anti-rongeurs. Le règlement sanitaire de Seine-et-Marne, par exemple, l'encadre strictement et l'interdit dans les immeubles neufs." },
    { q: "Une souris peut-elle sortir des toilettes ?", a: "C'est peu habituel. Une souris trouvée dans une cuvette y est plutôt tombée depuis la pièce, en cherchant à boire. Cherchez son entrée autour des tuyaux, derrière le meuble du lavabo ou sous une plinthe." },
    { q: "Une maison en fosse septique est-elle concernée ?", a: "Moins que sur un égout public, puisque le conduit ne communique pas avec le réseau de la rue. Un rat peut tout de même entrer par un couvercle cassé, un tuyau fendu ou une ventilation sans grille. Faites vérifier ces trois points." },
    { q: "Mon chien boit dans la cuvette, est-ce risqué après un passage de rat ?", a: "Oui, l'urine de rat peut contenir la bactérie de la leptospirose, dangereuse aussi pour le chien. Gardez l'abattant fermé, nettoyez la cuvette avec des gants et parlez du vaccin à votre vétérinaire." },
    { q: "Le rat peut-il se noyer et boucher le conduit ?", a: "C'est possible, même si l'espèce nage très bien. Une évacuation soudain lente, avec une odeur qui s'installe, mérite un contrôle. Évitez le déboucheur chimique, qui n'agit pas sur ce type de bouchon, et appelez un plombier." },
    { q: "Combien de temps faut-il garder un poids sur l'abattant ?", a: "Jusqu'à ce que le passage soit fermé et que plusieurs semaines se soient écoulées sans trace. Après la réparation, gardez l'habitude de rabattre l'abattant, surtout la nuit et avant un départ." },
    { q: "Faut-il prévenir la mairie ?", a: "Pour un rat sorti d'un réseau privé, l'interlocuteur est le propriétaire, le bailleur ou le syndic. Prévenez la commune ou le service d'assainissement si des rats circulent aussi dans la rue, ou si une casse est repérée sous la voie publique." },
  ],
  sources: [
    { label: "Santé publique du comté de King (Seattle) : rats dans les toilettes, chasse, piège, odeurs, test au colorant", url: 'https://kingcounty.gov/en/dept/dph/health-safety/environmental-health/getting-rid-of-rats-mice/keep-rats-out-of-toilet-sewer' },
    { label: "Département des Hauts-de-Seine, Protection contre le reflux des égouts (article 44, clapet, position, contrôle annuel)", url: 'https://www.hauts-de-seine.fr/fileadmin/user_upload/Mon_departement/01_Missions_et_actions/01.6_Eau_et_assainissement/01.6.2_Les_eaux_pluviales/documents_a_telecharger/plaquette_anti_reflux.pdf' },
    { label: "Versailles Grand Parc, Reflux d'égout, protégez-vous (dépôts dans le clapet, entretien)", url: 'https://www.versaillesgrandparc.fr/fileadmin/www.versaillesgrandparc.fr/MEDIA/Au_quotidien/L_eau_et_l_Agglo/RefluxDegouts.pdf' },
    { label: "Ville de Paris, règlement d'assainissement (dispositif anti-reflux à la charge du propriétaire, partie publique, rejets interdits)", url: 'https://cdn.paris.fr/paris/2026/01/07/reglement-assainissement-2025v07012026-OaO5.pdf' },
    { label: "Règlement sanitaire départemental de Seine-et-Marne, articles 42, 47 et 118 (ARS Île-de-France)", url: 'https://www.iledefrance.ars.sante.fr/media/674/download' },
    { label: "Ville de Paris, les rats à Paris (entrée dans une habitation très rare)", url: 'https://www.paris.fr/pages/les-rats-a-paris-le-saviez-vous-6418' },
    { label: "Université de Californie (UC IPM), Rats : entrée par les toilettes et les évacuations, sorties de toit à grillager", url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: "Université du Nebraska, Controlling Rats : grilles d'évacuation de sol", url: 'https://extensionpubs.unl.edu/publication/g1737/2007/html/view' },
    { label: "Wikipédia (en anglais), Trap (plumbing) : eau du siphon, évaporation", url: 'https://en.wikipedia.org/wiki/Trap_(plumbing)' },
  ],
}
export default complement
