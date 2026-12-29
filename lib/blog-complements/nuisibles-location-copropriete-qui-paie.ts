import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "La dératisation est-elle une charge récupérable auprès du locataire ?" },
    { t: 'p', x: "**Non.** La Cour de cassation l'a jugé le 29 janvier 2002 (pourvoi n° 99-17.042) : le bailleur ne peut pas répercuter la dératisation dans les charges. Un décret de 1987 fixe la liste des charges récupérables. Elle est limitative, et elle cite les produits de **désinsectisation** et de **désinfection**, pas la dératisation. Ce qui n'y figure pas reste au propriétaire." },
    { t: 'p', x: "Pour les insectes, la ligne se coupe en deux : le produit peut être récupéré, la main-d'œuvre non. L'Institut national de la consommation a rassemblé les décisions de justice qui servent de repères." },
    { t: 'table', head: ["Ligne sur votre décompte", "Récupérable ?", "Repère"], rows: [
      ["Dératisation des caves ou de la cour", "Non", "Cour de cassation, 29 janvier 2002"],
      ["Produits de désinsectisation des parties communes", "Oui", "Liste officielle, et Cour de cassation, 27 novembre 2002"],
      ["Main-d'œuvre de la désinsectisation", "Non", "Cour de cassation, 10 mars 1999"],
      ["Produits de désinfection du vide-ordures", "Oui", "Cour de cassation, 27 novembre 2002"],
      ["Débouchage du vide-ordures", "Non", "Cour de cassation, 1er avril 2003"],
      ["Sacs et balais pour les déchets", "Oui", "Liste officielle (Service Public)"],
    ] },
    { t: 'p', x: "Et à l'intérieur de votre appartement ? Une décision ancienne de la cour d'appel de Paris (1993) laissait la désinsectisation des parties privatives au locataire. Depuis, la loi Élan de 2018 impose au bailleur un logement exempt de nuisibles et de parasites. Si l'on vous oppose encore cette vieille règle, citez l'article 6 de la loi du 6 juillet 1989. Toutes ces décisions ont plus de vingt ans et chaque dossier a ses particularités. Pour un montant important, faites relire votre décompte par l'agence départementale d'information sur le logement (Adil), dont les conseils sont gratuits." },
    { t: 'callout', tone: 'info', title: "Une facture « 3D » sur une seule ligne ? Demandez le détail", x: "Dératisation, désinsectisation et désinfection sont souvent facturées ensemble. Demandez au bailleur ou au syndic la part de chaque prestation, et la part des produits. Sans ce partage, impossible de savoir ce qui vous est réellement imputable." },
    { t: 'img', src: '/blog/local-poubelles-bacs.jpg', alt: "Local à poubelles d'immeuble avec une rangée de bacs roulants verts sur un sol carrelé", legende: "Un **local à poubelles**. Sa dératisation relève du propriétaire, alors que les produits de désinfection peuvent apparaître dans les charges du locataire.", credit: 'Alicia Fagerving', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Soprum.jpg' },

    { t: 'h2', x: "Dans quels cas le locataire peut-il devoir payer ?" },
    { t: 'p', x: "**Quand le bailleur démontre que le problème vient de lui.** Service Public le rappelle : l'obligation de travaux du propriétaire ne s'applique pas lorsqu'ils sont rendus nécessaires par la faute du locataire. Reste à le prouver, et c'est là que les dossiers se jouent. Une présence de souris ou de cafards ne prouve pas à elle seule un manque d'entretien." },
    { t: 'ul', items: [
      "**Ce qui pèse contre le locataire** : un signalement très tardif, un accès refusé à l'entreprise, des déchets accumulés constatés par écrit, un animal non soigné à l'origine de puces.",
      "**Ce qui pèse contre le bailleur** : des trous autour des tuyaux, une cave déjà infestée, plusieurs logements touchés, des signalements antérieurs restés sans réponse.",
      "**Ce qui ne prouve rien** : la date d'emménagement seule, une cuisine un peu en désordre, l'avis d'un voisin.",
    ] },
    { t: 'p', x: "Le locataire garde aussi l'**entretien courant** : pelouse, haies et massifs du jardin privatif, dégorgement des gouttières, ramonage des conduits. Un compost ouvert ou des herbes hautes contre la maison peuvent donc lui être reprochés si des rats s'y installent. Voyez [rats et compost](/blog/rat-compost) pour garder l'un sans attirer les autres." },
    { t: 'table', head: ["Votre situation", "Point de départ de la discussion", "Preuve la plus utile"], rows: [
      ["Souris trois semaines après l'entrée", "Bailleur : un logement remis doit être exempt de nuisibles", "État des lieux, photos datées, courriel immédiat"],
      ["Cafards dans tout l'étage", "Syndic et bailleur : origine collective", "Messages de plusieurs occupants"],
      ["Puces, avec un chat non traité", "Locataire : origine identifiable", "Ordonnance du vétérinaire, dates"],
      ["Puces, sans aucun animal", "Bailleur : cocons laissés par l'occupant précédent possibles", "Bail, date d'entrée, avis du technicien"],
      ["Rats entrés par une canalisation cassée", "Bailleur ou copropriété : défaut du bâtiment", "Rapport montrant le point d'entrée"],
    ] },

    { t: 'h2', x: "Peut-on arrêter de payer son loyer tant que les nuisibles sont là ?" },
    { t: 'p', x: "**Non, jamais de votre propre initiative.** Service Public est catégorique : le locataire ne doit en aucun cas cesser de payer tout ou partie de son loyer au motif que le propriétaire ne respecte pas ses obligations. Le bail risquerait d'être résilié, et vous perdriez l'avantage dans un dossier où vous avez raison." },
    { t: 'p', x: "Une baisse reste possible, mais elle se **décide à deux ou devant un juge**. Si le propriétaire accepte une déduction, obtenez son accord écrit avec le montant et les mois concernés. À défaut, le juge peut réduire le loyer, ou suspendre son paiement jusqu'à la fin des travaux. Il peut aussi accorder des dommages et intérêts pour trouble de jouissance." },

    { t: 'h2', x: "Du premier signalement au juge : le calendrier exact" },
    { t: 'p', x: "**Le délai qui compte est de deux mois après la mise en demeure.** Beaucoup de locataires perdent du temps en appels téléphoniques, qui ne laissent aucune trace. Lancez le compteur par écrit dès la première semaine, sans attendre que la situation s'aggrave. Après chaque appel, envoyez un court message qui résume ce qui a été dit : « Suite à notre échange de ce jour, vous m'indiquez que… ». Cette habitude prend une minute et transforme une conversation en preuve. Voici l'ordre à suivre, tiré des fiches de Service Public." },
    { t: 'table', head: ["Étape", "Ce que vous faites", "À conserver"], rows: [
      ["Jour 1", "Photos datées, courriel au propriétaire ou à l'agence", "Copie du message"],
      ["Première semaine", "Avis d'un professionnel, information du syndic si l'immeuble est concerné", "Rapport ou devis"],
      ["Sans réponse", "Mise en demeure par lettre recommandée avec accusé de réception", "Lettre et accusé"],
      ["En parallèle", "Déclaration sur Signal Logement pour être accompagné par les services de l'État", "Numéro du signalement"],
      ["Deux mois après la mise en demeure", "Commission départementale de conciliation ou conciliateur de justice, gratuits", "Avis ou accord signé"],
      ["En dernier recours", "Juge des contentieux de la protection", "Tout le dossier, classé par date"],
    ] },
    { t: 'p', x: "Pour un litige de **5 000 € ou moins**, une tentative amiable est obligatoire avant de saisir le juge. C'est souvent le cas pour une désinsectisation ou une dératisation d'appartement. Si vous touchez une aide au logement et que l'organisme qui la verse constate la non-décence, son courrier au propriétaire **vaut mise en demeure**." },
    { t: 'callout', tone: 'warn', title: "Deux mois, c'est long face à des nuisibles", x: "Rien n'interdit de traiter avant la fin de la procédure. Prévenez le propriétaire par écrit, envoyez-lui le devis, laissez-lui un délai court et raisonnable, puis gardez la facture et l'attestation. Le remboursement n'est pas automatique, mais un dossier propre change tout." },
    { t: 'img', src: '/blog/contrat-signature-stylo.jpg', alt: "Contrat imprimé posé sur un bureau, un stylo plume ouvert sur la zone de signature", legende: "Un accord sur le paiement **se signe** : qui règle, quel montant, quelle date. Un « on verra » au téléphone ne vaut rien devant la commission.", credit: 'Blogtrepreneur', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Legal_Contract_%26_Signature_-_Warm_Tones.jpg' },

    { t: 'h2', x: "Êtes-vous obligé de laisser entrer l'entreprise ?" },
    { t: 'p', x: "**Oui pour les travaux à la charge du propriétaire, mais pas n'importe quand.** Le locataire doit permettre l'accès pour la préparation et la réalisation des travaux. Il n'est pas tenu d'ouvrir le samedi, le dimanche ni les jours fériés. Le propriétaire doit l'avertir avant, par lettre recommandée ou remise en main propre, en précisant la nature et les dates." },
    { t: 'p', x: "Dans la pratique, un traitement se règle plus simplement : on s'accorde sur un créneau par message. Accepter un samedi vous arrange peut-être aussi, puisqu'il faut souvent quitter le logement quelques heures. Refuser plusieurs rendez-vous, en revanche, affaiblit votre dossier et prolonge le problème chez vos voisins." },
    { t: 'ul', items: [
      "**Demandez à l'avance** la méthode, les pièces concernées et la durée d'absence.",
      "**Signalez** un nourrisson, une grossesse, de l'asthme, un animal ou un aquarium.",
      "**Soyez présent au début**, pour montrer les endroits où vous avez vu les nuisibles.",
      "**Réclamez une copie du rapport**, même si c'est le propriétaire qui paie.",
    ] },

    { t: 'h2', x: "Entrée, sortie, colocation : les trois moments où tout se joue" },
    { t: 'p', x: "**L'état des lieux d'entrée est votre meilleure assurance.** Ce qui y est noté ne se discute plus. Prenez dix minutes de plus que prévu, lampe du téléphone allumée, et regardez là où personne ne regarde." },
    { t: 'ol', items: [
      "**Sous l'évier et derrière les appareils** : crottes, œufs de cafards, trous autour des tuyaux.",
      "**Le sommier et la tête de lit** d'un meublé : points noirs, peaux vides.",
      "**Les placards et le tableau électrique** : traces grasses, câbles entamés.",
      "**La cave et le local à poubelles**, avec l'agent, avant de signer.",
    ] },
    { t: 'p', x: "Un doute après la signature ? Écrivez le jour même. Joignez les photos au message, avec une phrase par pièce, et demandez une réponse écrite. Un message envoyé 48 heures après la remise des clés pèse bien plus qu'une lettre envoyée au bout de six mois. À la **sortie**, signalez tout traitement réalisé et joignez l'attestation : elle évite qu'une ancienne infestation soit retenue sur le dépôt de garantie. En **colocation**, désignez une seule personne pour écrire au bailleur, et faites traiter toutes les chambres ensemble, car une seule pièce oubliée suffit à relancer une infestation de punaises ou de cafards." },
    { t: 'p', x: "Vous partez pour un autre logement alors que le problème n'est pas réglé ? Quelques précautions suffisent à ne pas l'emporter avec vous : elles sont dans [déménager sans emmener les nuisibles](/blog/demenagement-ne-pas-emmener-nuisibles)." },

    { t: 'h2', x: "Copropriété : comment faire bouger un syndic qui ne répond pas" },
    { t: 'p', x: "**Écrivez-lui, puis mobilisez le conseil syndical et l'assemblée générale.** Le syndic administre l'immeuble, assure son entretien et doit faire exécuter les travaux nécessaires **en cas d'urgence**. Des rats dans une cave qui remontent vers les logements entrent clairement dans la discussion. Un simple appel, lui, ne déclenche rien." },
    { t: 'ul', items: [
      "**Un courrier recommandé** avec les lieux, les dates et des photos, de préférence signé par plusieurs copropriétaires.",
      "**Le conseil syndical en copie** : il assiste et contrôle le syndic.",
      "**Une question à l'ordre du jour** de la prochaine assemblée : un contrat de suivi annuel, avec au moins deux devis comparables.",
      "**Le carnet d'entretien** : demandez à consulter les contrats en cours, il existe peut-être déjà un passage prévu et jamais contrôlé.",
      "**Une date de réponse** : terminez votre lettre par un délai précis, quinze jours par exemple. Une demande sans échéance se perd facilement.",
    ] },
    { t: 'p', x: "Vous êtes locataire dans une copropriété ? Le syndic n'est pas votre interlocuteur juridique : écrivez à votre bailleur, qui le saisira, et mettez le syndic en copie. Pour préparer un devis d'immeuble, nos pages [copropriétés et syndics](/professionnels/coproprietes) et [rats dans la cave d'un immeuble](/blog/rats-cave-immeuble) listent les informations utiles." },
    { t: 'img', src: '/blog/couloir-immeuble-portes.jpg', alt: "Couloir d'immeuble avec plusieurs portes d'appartements", legende: "Un **palier** dessert plusieurs logements, donc plusieurs bailleurs. Un signalement commun au syndic va plus vite que cinq courriers séparés.", credit: 'Kurtkaiser', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Apartment_hallway.jpg' },

    { t: 'h2', x: "À qui s'adresser gratuitement selon votre problème" },
    { t: 'p', x: "**Un appel à l'Adil de votre département est le meilleur premier pas** quand vous hésitez sur vos droits. Ses juristes connaissent les règles du logement et répondent aux locataires comme aux propriétaires. Préparez l'appel : bail, état des lieux, dates des signalements, photos et réponses reçues. Avec ces cinq éléments sous les yeux, vous obtiendrez une réponse précise et non un rappel général de la loi. Les autres portes dépendent de l'urgence et du lieu." },
    { t: 'table', head: ["Votre besoin", "Interlocuteur", "Ce qu'il peut faire"], rows: [
      ["Comprendre qui doit payer", "Adil du département", "Conseil juridique gratuit"],
      ["Faire constater un logement non décent", "Signal Logement", "Orientation et accompagnement par l'État"],
      ["Trouver un accord", "Commission départementale de conciliation, conciliateur de justice", "Réunir les parties, écrire l'accord"],
      ["Rats dans la rue ou un square", "Mairie", "Traiter l'espace public"],
      ["Obtenir une décision", "Juge des contentieux de la protection", "Imposer travaux, délai, baisse de loyer"],
    ] },

    { t: 'h2', x: "Ce que nous remettons pour que le bon payeur paie" },
    { t: 'p', x: "**Un devis avant, une attestation après, et un rapport qui dit où se trouve l'origine.** C'est ce dernier point qui débloque la plupart des désaccords. Le technicien décrit les zones inspectées, le nuisible identifié, les points d'entrée observés et ses recommandations. Il constate, il ne désigne pas un coupable : ce rôle revient aux parties ou au juge. Un trou de rongeur autour d'une colonne d'eau oriente pourtant vers le bâtiment, alors qu'un foyer limité à un seul meuble raconte une autre histoire. Demandez que ces observations soient écrites noir sur blanc et accompagnées de photos." },
    { t: 'p', x: "Le devis peut être établi au nom du propriétaire, de l'agence ou du syndic, et adressé directement à la personne qui règle. En **urgence**, appelez-nous d'abord, puis transférez le devis au bailleur pour accord : nous répondons 7j/7, sans majoration la nuit ni le week-end. Les prix publics, dès 120 € TTC pour une dératisation ou un traitement anti-cafards et dès 290 € TTC pour les punaises de lit, sont sur la page [tarifs](/tarifs). Pour les immeubles et les bailleurs, notre société de désinsectisation et de dératisation établit un devis sur mesure." },
  ],
  faq: [
    { q: "La dératisation peut-elle apparaître dans mes charges locatives ?", a: "Elle ne devrait pas vous être facturée : la Cour de cassation l'a écartée des charges récupérables en 2002. Demandez une rectification écrite au bailleur, puis l'avis de l'Adil en cas de refus." },
    { q: "Cafards : est-ce au locataire ou au propriétaire de payer ?", a: "En principe au propriétaire, car le logement doit être exempt de parasites. Il en va autrement s'il prouve que le locataire est à l'origine du problème." },
    { q: "Souris dans l'appartement : le propriétaire doit-il aussi boucher les trous ?", a: "Oui, les ouvertures dans les murs et autour des canalisations relèvent de l'état du bâtiment. Sans cette réparation, les souris reviennent après le traitement." },
    { q: "Une clause du bail peut-elle mettre tous les nuisibles à ma charge ?", a: "Elle est contestable : le logement décent est une obligation du bailleur prévue par la loi. Montrez la clause à l'Adil avant de payer." },
    { q: "Qui paie si je suis hébergé gratuitement ?", a: "Sans bail, les règles de la location ne s'appliquent pas directement. Voyez cela avec la personne qui vous héberge, et par écrit si la somme est importante." },
    { q: "Puis-je quitter le logement tout de suite à cause des nuisibles ?", a: "Le préavis reste dû en règle générale. Un juge peut prononcer la résiliation dans certaines situations graves : prenez conseil auprès de l'Adil avant de partir." },
    { q: "Un courriel suffit-il pour prévenir mon propriétaire ?", a: "Il suffit pour un premier signalement. Pour faire courir le délai de deux mois, envoyez une lettre recommandée avec accusé de réception." },
    { q: "Mon voisin refuse le traitement, qui peut l'obliger ?", a: "Le syndic pour un copropriétaire, le bailleur pour un locataire. Signalez-leur le refus par écrit : ils disposent de moyens que vous n'avez pas." },
    { q: "Le propriétaire peut-il garder mon dépôt de garantie pour un traitement ?", a: "Seulement s'il justifie une somme due par vous. Une facture seule ne prouve pas que l'infestation vient de vous : comparez les deux états des lieux." },
  ],
  sources: [
    { label: "Service Public, Logement à louer décent : nuisibles, recours, délai de deux mois, pouvoirs du juge", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042' },
    { label: "Service Public, Travaux à la charge du propriétaire : accès au logement, loyer, conciliation", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31699' },
    { label: "Service Public, Charges locatives à payer par le locataire", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F947' },
    { label: "Service Public, Réparations locatives : entretien courant du locataire", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31697' },
    { label: "Service Public, Missions du syndic de copropriété", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2608' },
    { label: "Institut national de la consommation, charges locatives : synthèse des décisions de justice", url: 'https://www.inc-conso.fr/sites/default/files/conseil_898_069-j252_synthese_charges_locatives.pdf' },
  ],
}
export default complement
