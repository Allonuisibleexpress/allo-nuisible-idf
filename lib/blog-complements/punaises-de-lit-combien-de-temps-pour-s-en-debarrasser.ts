import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Deux semaines sans piqûre après le traitement : est-ce que c'est vraiment fini ?" },
    { t: 'p', x: "**Pas encore : quinze jours de calme sont un bon signe, pas une preuve.** Une équipe de l'université Rutgers a mesuré ce que vaut ce silence. Elle a suivi des appartements peu infestés, avec des pièges posés au sol et relevés tous les quatorze jours. Plus les relevés vides se succédaient, plus la disparition des punaises devenait probable." },
    { t: 'table', head: ["Relevés vides d'affilée, à 14 jours d'écart", "Logements réellement débarrassés", "Comment le lire"], rows: [
      ["1", "34 %", "Deux fois sur trois, il en restait"],
      ["2", "77 %", "Encourageant, trop tôt pour tout ranger"],
      ["3", "87 %", "Il reste environ un cas sur huit"],
      ["4", "97 %", "Le seuil retenu par les chercheurs"],
    ] },
    { t: 'p', x: "Quatre relevés représentent **huit semaines**. L'équipe y ajoutait un examen du lit et des fauteuils, et repartait de zéro si une seule punaise apparaissait. Ces chiffres concernent des logements où les pièges avaient pris dix punaises au plus au départ, et ne se transposent pas tels quels à une grosse infestation. Même après ce contrôle, deux appartements ont revu des punaises, l'un sept mois plus tard, l'autre au bout d'un an." },
    { t: 'p', x: "L'étude apporte un second enseignement, très pratique. Dans les logements déjà traités, 95 % des cas ont été repérés par des pièges placés **loin du lit et du canapé**, contre 36 % par ceux posés sous ces meubles. Après un traitement, les dernières punaises ne sont donc plus forcément là où on les cherche. Ajoutez des pièges le long des plinthes, dans l'entrée, le couloir et près des placards. Ils servent à vérifier, pas à soigner le logement à la place du technicien." },
    { t: 'img', src: '/blog/calendrier-mural-trois-mois.jpg', alt: "Calendrier mural affichant trois mois l'un sous l'autre, avec un cadre rouge autour d'une date", legende: "Un **calendrier à trois mois** visibles d'un coup : pratique pour noter les deux passages et les relevés de pièges qui suivent.", credit: 'Claudio Elias', licence: 'domaine public', page: 'https://commons.wikimedia.org/wiki/File:WallCalendar.jpg' },

    { t: 'h2', x: "Mon second passage tombe pendant mes vacances : faut-il l'avancer ou le décaler ?" },
    { t: 'p', x: "**Un décalage de quelques jours peut se rattraper, mais demandez la nouvelle date au technicien au lieu de l'annuler.** Le second passage doit arriver dans une fenêtre : assez tard pour que les œufs aient éclos, assez tôt pour que les jeunes ne pondent pas. L'université Virginia Tech donne deux repères utiles, à température ambiante : plus de 90 % des œufs ont éclos au neuvième jour, et il faut environ 37 jours pour passer de l'œuf à l'adulte capable de se reproduire." },
    { t: 'p', x: "Faisons le calcul. Un œuf pondu neuf jours avant le premier passage, et qui lui a échappé, peut donner un adulte vers le vingt-huitième jour. C'est une estimation à partir de moyennes de laboratoire, pas une date à respecter à l'heure près. Elle montre pourquoi une semaine de retard n'a pas les mêmes conséquences qu'un mois." },
    { t: 'table', head: ["Date du second passage", "Ce qui se passe chez vous", "Conseil"], rows: [
      ["Dans les 5 premiers jours", "Une grande part des œufs n'a pas éclos", "Trop tôt, il faudrait revenir"],
      ["Du 10e au 15e jour", "L'essentiel des jeunes est sorti", "La fenêtre visée"],
      ["Du 16e au 21e jour", "Les jeunes ont pu piquer et grandir", "Décalage à valider avec le technicien"],
      ["Après 4 semaines", "Les premiers adultes peuvent apparaître", "Le signaler : le plan peut changer"],
    ] },
    { t: 'p', x: "Vous partez quand même ? Une personne de confiance peut ouvrir la porte, à condition de connaître les consignes de préparation et de repartir sans rien emporter. Laissez les pièges en place, le lit fait avec des draps propres, et notez l'endroit des dernières traces. En revanche, ne comptez pas sur votre absence pour affamer les insectes : quinze jours de vacances ne représentent presque rien pour eux." },

    { t: 'h2', x: "On me propose un rendez-vous dans dix jours : que se passe-t-il d'ici là ?" },
    { t: 'p', x: "**L'infestation continue de grandir, mais dix jours d'attente bien gérés valent mieux que dix jours de bricolage.** L'Anses parle d'environ cinq œufs par jour et par femelle. Sur dix jours, une seule femelle peut donc en laisser une cinquantaine. C'est une bonne raison de prendre la date la plus proche, et une mauvaise raison de vider une bombe insecticide dans la chambre." },
    { t: 'ul', items: [
      "**Le premier soir** : photographiez les traces, choisissez un seul endroit pour dormir et tenez-vous-y.",
      "**Les jours suivants** : lavez par petites quantités. Un sac fermé et daté vaut mieux qu'une montagne de linge propre posée sur une chaise.",
      "**À mi-parcours** : dressez la liste des pièces où quelqu'un s'est allongé depuis un mois, canapé et chambre d'amis compris.",
      "**La veille** : dégagez l'accès aux murs et relisez les consignes reçues. Laissez les traces visibles, elles guident l'inspection.",
    ] },
    { t: 'p', x: "Prévenez aussi l'entreprise si la situation change : une nouvelle pièce touchée, un bébé qui arrive, une personne fragile hébergée. Le nombre de pièces modifie la durée de l'intervention et parfois la méthode. La liste complète des gestes se trouve dans [préparer son logement avant un traitement](/blog/preparer-logement-traitement-punaises-de-lit)." },

    { t: 'h2', x: "Puis-je dormir chez ma sœur entre les deux passages sans lui amener de punaises ?" },
    { t: 'p', x: "**Mieux vaut rester chez vous : aucun tri d'affaires ne garantit qu'une punaise ne fera pas le voyage.** L'université Cornell le dit sans détour, aller à l'hôtel ou chez des amis ne règle pas le problème, et faire sa valise peut le transporter. Il existe pourtant des nuits où l'on n'a pas le choix : un proche à garder, une hospitalisation, un épuisement réel. Dans ce cas, partez comme on sort d'un chantier." },
    { t: 'ol', items: [
      "**Prévenez la personne qui vous reçoit.** Elle doit pouvoir dire non, et surveiller son logement ensuite.",
      "**Passez une seule tenue au sèche-linge chaud**, 30 minutes, puis enfilez-la dans la salle de bain juste avant de partir.",
      "**N'emportez pas votre valise habituelle.** Un sac plastique neuf, fermé, avec le strict nécessaire lavé à 60 °C, limite le danger.",
      "**Laissez sur place** oreiller, plaid, livre de chevet et sac à main posé près du lit.",
      "**À l'arrivée**, gardez le sac dans la baignoire ou sur un carrelage nu, jamais sur un lit ou un canapé.",
      "**Au retour**, refaites le chemin inverse et reprenez votre place dans le même lit.",
    ] },
    { t: 'p', x: "Une visite de quelques heures pose moins de difficultés qu'une nuit entière. Pour le quotidien pendant un traitement, invités, garde alternée ou aide à domicile, nous avons détaillé les cas dans le récit d'une [grosse infestation à Paris 12e](/blog/punaises-de-lit-paris-12-grosse-infestation)." },

    { t: 'h2', x: "Baisser le chauffage ou le monter à fond : est-ce que ça accélère les choses ?" },
    { t: 'p', x: "**Ni l'un ni l'autre : le froid ralentit les punaises et prolonge l'attente, et un radiateur ne les tue pas.** L'EPA est ferme sur le second point : pousser le thermostat, un chauffage d'appoint au propane ou une cheminée pour éliminer les punaises ne fonctionne pas et c'est dangereux. Les traitements par la chaleur demandent un matériel et des sondes que n'a aucun logement." },
    { t: 'p', x: "Baisser le chauffage paraît plus malin, mais produit l'effet inverse de celui recherché. Une étude de référence publiée en 1940 situe à **13 °C** la température constante la plus basse à laquelle un œuf pondu au chaud peut encore se développer et éclore. Un salon à 16 °C ne bloque donc rien. Il étale les éclosions, et brouille le calendrier du second passage. L'université du Kentucky ajoute que les adultes tiennent plus longtemps sans manger au frais." },
    { t: 'img', src: '/blog/robinet-thermostatique-radiateur.jpg', alt: "Robinet thermostatique blanc sur un radiateur, réglé près du repère 3, avec des températures imprimées", legende: "Sur ce **robinet de radiateur**, le repère 3 correspond à 20 °C. Gardez votre réglage habituel pendant toute la durée du traitement.", credit: 'T.Voekler', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Thermostatic_Radiator_Valve.jpg' },
    { t: 'p', x: "La consigne est donc simple : une température normale et stable, du premier passage à la fin de la surveillance. Pour une maison de week-end chauffée deux jours sur sept, dites-le dès le devis. Les éclosions peuvent y être plus lentes, et la date du second passage se discute. La différence entre un froid domestique et un froid professionnel est expliquée dans notre guide de la [cryogénie contre les punaises de lit](/blog/cryogenie-punaises-de-lit)." },

    { t: 'h2', x: "Deux mois après, j'en vois encore : est-ce que mon cas est anormal ?" },
    { t: 'p', x: "**Non, mais à ce stade il faut une nouvelle inspection, pas un mois de patience en plus.** L'agence régionale de santé de Provence-Alpes-Côte d'Azur indique que les deux tiers des personnes infestées s'en débarrassent en moins de deux mois. Pour le tiers restant, c'est plus long, ou pas encore réglé. L'agence ne précise ni la méthode employée, ni la taille des logements : c'est un ordre de grandeur, pas une promesse." },
    { t: 'p', x: "Le point de départ pèse lourd. Une étude de terrain citée par l'université Rutgers a compté les punaises avant de traiter. Sous **30 insectes**, les appartements ont été débarrassés en trois mois et demi. Au-dessus, certains restaient infestés après cinq mois et demi, malgré des traitements répétés. Un logement très atteint n'est donc pas un échec s'il demande plus de visites. Il doit simplement être suivi de plus près." },
    { t: 'table', head: ["Ce que vous constatez à deux mois", "Ce que cela suggère", "À faire"], rows: [
      ["Quelques larves claires, une seule pièce", "Des œufs ont échappé au traitement", "Contrôle ciblé, zone par zone"],
      ["Des adultes dans une pièce jamais traitée", "Un foyer oublié", "Inspecter tout le logement"],
      ["Des traces près d'un mur mitoyen", "Un passage depuis un autre logement", "Prévenir le bailleur ou le syndic"],
      ["Des boutons, mais aucune trace", "Une autre cause possible", "Avis médical et pièges au sol"],
      ["Autant d'insectes qu'au début", "Produit ou méthode mal adaptés", "Revoir la stratégie avec le technicien"],
    ] },
    { t: 'p', x: "Avant d'appeler, rassemblez trois choses : les dates des passages, le nom des méthodes utilisées et vos photos datées. Le rapport d'intervention contient les deux premières. Pour comprendre d'où viennent les survivantes, les causes sont passées en revue dans [pourquoi les punaises reviennent après un traitement](/blog/punaises-de-lit-reviennent-apres-traitement)." },

    { t: 'h2', x: "Quand puis-je ranger mes vêtements, inviter et racheter un meuble ?" },
    { t: 'p', x: "**Reprenez par étapes : d'abord ce qui se surveille facilement, en dernier ce qui serait coûteux à refaire.** Les repères ci-dessous sont des conseils de prudence, construits à partir du seuil des huit semaines. Ils comptent à partir du **second passage**, et le technicien peut les adapter à votre logement." },
    { t: 'table', head: ["Ce que vous voulez refaire", "Repère prudent", "Pourquoi"], rows: [
      ["Recevoir pour un dîner", "Après le second passage", "Visite courte, manteaux loin des chambres"],
      ["Sortir les vêtements des sacs", "Après 2 relevés vides", "Un tiroir à la fois, pas tout le même jour"],
      ["Héberger quelqu'un une nuit", "Après 4 relevés vides", "Une nuit attire les insectes restants"],
      ["Repeindre, poser un papier peint", "Après 4 relevés vides", "Une trace nouvelle resterait visible"],
      ["Acheter un matelas ou un canapé", "Après 4 relevés vides", "Le neuf serait colonisé comme l'ancien"],
      ["Retirer les pièges sous le lit", "Après un an", "Durée de vigilance conseillée par l'EPA"],
    ] },
    { t: 'p', x: "Ouvrir les sacs est l'étape que l'on bâcle le plus. Procédez par petites séries, en commençant par les affaires de saison. Si une punaise réapparaît, vous saurez quel sac et quelle étagère regarder. Pour la literie, le bon moment et les pièges de l'achat trop rapide sont traités dans [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas)." },

    { t: 'h2', x: "J'emménage dans un appartement vide depuis trois mois où il y a eu des punaises" },
    { t: 'p', x: "**Trois mois sans habitant ne suffisent pas à le considérer comme sain : demandez une inspection avant d'y poser un meuble.** Dans un logement vacant suivi par l'université Rutgers, des femelles marquées ont été reprises jusqu'à 113 jours après le départ de l'occupant, et des mâles jusqu'à 134 jours. À la fin de l'étude, au 155e jour, il y avait encore des punaises vivantes dans les pièges." },
    { t: 'img', src: '/blog/chambre-vide-parquet-plinthes.jpg', alt: "Pièce vide aux murs blancs avec un parquet sombre, des plinthes blanches et deux fenêtres dans l'angle", legende: "Une **pièce vide** : plinthes, joints du parquet et tours de fenêtres sont tous accessibles. C'est le moment idéal pour une inspection.", credit: 'aismallard', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Empty_apartment_room_with_corner_windows.jpg' },
    { t: 'ul', items: [
      "**Demandez les dates** des passages, le compte rendu de l'entreprise et la date de départ du dernier occupant.",
      "**Visitez avec une lampe** : plinthes, fentes du parquet, prises, intérieur des placards, trous de fixation d'une ancienne tête de lit.",
      "**Faites noter l'historique** dans l'état des lieux ou dans un courriel au bailleur, avant la remise des clés si possible.",
      "**Posez des pièges** dès le premier jour, puis relevez-les tous les quatorze jours pendant deux mois.",
      "**Gardez vos meubles à distance des murs** et laissez les cartons fermés dans une seule pièce au début.",
    ] },
    { t: 'p', x: "Le bailleur doit remettre un logement sans infestation, et vos preuves du premier jour compteront en cas de désaccord. Les règles et les recours sont dans [nuisibles en location, qui paie](/blog/nuisibles-location-copropriete-qui-paie). Si c'est vous qui quittez un logement touché, commencez plutôt par [déménager sans emmener de nuisibles](/blog/demenagement-ne-pas-emmener-nuisibles)." },

    { t: 'h2', x: "Je ne vois plus rien mais je n'arrive plus à dormir : combien de temps ça dure ?" },
    { t: 'p', x: "**Il n'existe pas de durée normale, et ce n'est pas « dans votre tête » : le sommeil peut mettre plus de temps à revenir que les punaises à partir.** Dans une étude du réseau Sentinelles menée auprès de patients venus consulter pour des punaises de lit en 2019 et 2020, 39 % souffraient d'insomnie. La même proportion déclarait un effet sur sa vie professionnelle, familiale ou sociale." },
    { t: 'p', x: "Une règle aide vraiment : **fixez un jour de contrôle, et un seul**. Inspecter le lit à trois heures du matin entretient l'alerte sans rien apprendre. Choisissez par exemple le dimanche matin, relevez les pièges, notez le résultat, rangez la lampe. Entre deux contrôles, le carnet fait le travail à votre place. Partagez aussi la tâche avec quelqu'un d'autre dans le foyer, pour ne pas être seul à guetter." },
    { t: 'callout', tone: 'warn', title: "Quand en parler à un médecin", x: "Si vous dormez mal depuis plusieurs semaines, si vous évitez votre chambre ou vos proches, ou si les démangeaisons ne passent pas, prenez rendez-vous. En cas d'idées noires, appelez le 3114, gratuit et ouvert jour et nuit. Un gonflement du visage ou une gêne pour respirer relève du 15." },
    { t: 'p', x: "De notre côté, nous pouvons répondre à la partie technique de l'inquiétude. Envoyez une photo de ce que vous avez trouvé : mue, larve, simple graine, la réponse change tout. Notre société de désinsectisation est joignable au 07 68 07 72 19, 7j/7 et 24h/24, avec une réponse en 5 minutes et sans majoration la nuit. En cas d'urgence comme pour un simple doute, l'exterminateur commence par inspecter, avant de proposer un traitement. Le devis est gratuit, le [traitement des punaises de lit](/services/punaises-de-lit) démarre dès 290 € TTC, 2 passages inclus, avec une garantie de 1 an." },
  ],
  faq: [
    { q: "J'ai trouvé une punaise vivante la veille du second passage : faut-il annuler ?", a: "Non, c'est même la raison d'être de ce rendez-vous. Attrapez-la avec un ruban adhésif, notez la pièce et l'endroit exact, puis montrez-la au technicien. Sa taille aide à savoir s'il s'agit d'une jeune sortie d'un œuf ou d'une adulte passée à travers le premier traitement." },
    { q: "Le second passage est-il utile si je ne vois plus rien ?", a: "Oui. Une larve qui vient de sortir de l'œuf est minuscule et presque transparente, et une partie des gens ne réagit pas aux piqûres. Le calme apparent peut donc cacher une nouvelle génération. Annuler ce passage est l'une des façons les plus sûres de recommencer à zéro." },
    { q: "Peut-on faire les deux passages à deux jours d'intervalle pour aller plus vite ?", a: "Cela n'aurait pas d'intérêt. Les œufs encore fermés le lundi le seraient toujours le mercredi. L'écart sert à laisser éclore ceux que le premier passage n'a pas atteints. Un second rendez-vous trop rapproché obligerait à en prévoir un troisième." },
    { q: "Les huit semaines se comptent-elles depuis le premier ou le second passage ?", a: "Depuis le second, et depuis le dernier insecte vivant vu si c'est plus récent. Dans l'étude universitaire, une seule punaise retrouvée remettait le compteur à zéro. Écrivez la date de départ sur un calendrier, c'est plus fiable que la mémoire." },
    { q: "Je travaille de nuit et je dors le jour : est-ce que cela change la durée ?", a: "Pas le calendrier, mais signalez-le. Une punaise affamée peut aussi piquer en journée, et votre présence dans le lit à des heures inhabituelles déplace son activité. Le technicien en tient compte pour choisir l'heure de l'intervention et pour interpréter vos relevés." },
    { q: "Mon propriétaire veut attendre la fin du mois avant d'accepter le devis, est-ce grave ?", a: "Chaque semaine laisse le temps à de nouvelles pontes et à une autre pièce d'être touchée. Écrivez-lui avec des photos datées et demandez une réponse sous quelques jours. Le 0806 706 806, numéro public tenu par le réseau des ADIL, peut vous dire quoi faire s'il tarde." },
    { q: "Mes pièges sont vides mais j'ai de nouveaux boutons : qui croire ?", a: "Ni l'un ni l'autre tout seul. Un piège peut manquer quelques insectes, et un bouton peut venir d'un moustique, d'une puce ou d'une allergie. Vérifiez les draps et les coutures, ajoutez des pièges loin du lit et montrez les lésions à un médecin si elles persistent." },
    { q: "Mon voisin commence son traitement alors que le mien se termine, dois-je recommencer ?", a: "Pas automatiquement, mais prolongez votre surveillance. Des insectes peuvent changer d'appartement pendant ou après des travaux. Placez des pièges près du mur commun et de la porte d'entrée, et demandez au syndic ou au bailleur les dates prévues chez lui." },
    { q: "Une maison à étages demande-t-elle plus de temps qu'un studio ?", a: "L'intervention elle-même est plus longue, car il y a davantage de pièces et de meubles à inspecter. L'écart entre les deux passages reste le même, puisqu'il dépend des œufs. La surveillance, elle, demande plus de pièges : au moins quelques-uns à chaque niveau." },
    { q: "J'ai oublié de relever les pièges pendant un mois, est-ce que tout est à refaire ?", a: "Non. Relevez-les aujourd'hui, nettoyez-les et notez ce qu'ils contiennent. S'ils sont propres et vides, comptez ce contrôle comme un seul relevé, puis reprenez le rythme de quatorze jours. Un piège poussiéreux retient moins bien les insectes, qui peuvent en ressortir." },
  ],
  sources: [
    { label: "Université Rutgers, 2015 : suivi de logements peu infestés par des pièges (en anglais, PDF)", url: 'https://entomology.rutgers.edu/personnel/changlu-wang/docs/Cooper2015Bedbuglowlevelpopulations.pdf' },
    { label: "PLOS ONE, 2015 : déplacements et survie des punaises de lit dans des appartements (en anglais)", url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0136462' },
    { label: "Université Virginia Tech : biologie de la punaise de lit (en anglais)", url: 'https://www.pubs.ext.vt.edu/ENTO/ENTO-8/ENTO-8.html' },
    { label: "Parasitology, 1940 : température et éclosion des œufs de punaises de lit (en anglais)", url: 'https://www.cambridge.org/core/journals/parasitology/article/abs/development-hatching-and-mortality-of-the-eggs-of-cimex-lectularius-l-hemiptera-in-relation-to-climate-with-observations-on-the-effects-of-preconditioning-to-temperature/E0E413D517E13908BBB0071CCB314DA2' },
    { label: "Université Cornell : questions fréquentes sur les punaises de lit (en anglais)", url: 'https://cals.cornell.edu/new-york-state-integrated-pest-management/outreach-education/whats-bugging-you/bed-bugs/bed-bug-faqs' },
    { label: "EPA : lutter soi-même contre les punaises de lit, limites et mises en garde (en anglais)", url: 'https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control' },
    { label: "Université du Kentucky : punaises de lit (en anglais)", url: 'https://entomology.mgcafe.uky.edu/ef636' },
    { label: "ARS Provence-Alpes-Côte d'Azur : punaises de lit, étude PULI et durée des infestations", url: 'https://www.paca.ars.sante.fr/punaises-de-lits-les-bons-gestes-adopter' },
    { label: "3114 : numéro national de prévention du suicide", url: 'https://3114.fr/' },
    { label: "Punaises de lit : site d'information de l'État", url: 'https://stop-punaises.gouv.fr/information' },
  ],
}

export default complement
