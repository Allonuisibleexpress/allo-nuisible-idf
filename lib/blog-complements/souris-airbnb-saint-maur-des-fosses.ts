import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Un voyageur signale une souris ce soir : quoi faire, heure par heure" },
    { t: 'p', x: "**Répondez d'abord, enquêtez ensuite.** Un voyageur qui a vu une souris veut savoir deux choses : si vous le croyez, et ce qui va se passer. Une réponse courte dans l'heure évite presque toujours l'escalade. Ce guide complète le récit du chantier de Saint-Maur-des-Fossés : il s'adresse à tout hôte ou toute conciergerie qui doit gérer la même situation à Paris ou en banlieue." },
    { t: 'ol', items: [
      "**Dans l'heure** : remerciez, demandez une photo, l'heure et la pièce. Faites ranger la nourriture et fermer les portes des chambres.",
      "**Le soir même** : proposez une solution concrète, technicien le lendemain ou changement de logement si vous en avez un. Demandez au voyageur ce qu'il préfère.",
      "**Avant minuit** : bloquez la nuit qui suit son départ dans le calendrier. Vous la rouvrirez si elle ne sert pas.",
      "**Le lendemain** : faites venir une entreprise de dératisation avec l'accord du voyageur sur l'horaire. S'il refuse la visite, elle se fait le jour du départ.",
      "**Au départ** : inspectez avant le ménage, pas après. Les crottes et les traces sont les seules indications du trajet, et l'éponge les efface.",
    ] },
    { t: 'p', x: "Le dernier point change tout. Une équipe consciencieuse nettoie avant de prévenir, et le dératiseur arrive dans une cuisine impeccable où il ne reste **rien à lire**. Donnez une consigne simple : photographier, prévenir, attendre la réponse, puis nettoyer. En urgence, notre standard répond 24 h/24 au 07 68 07 72 19, sans majoration la nuit ni le week-end." },
    { t: 'img', src: '/blog/crottes-souris-placard.jpg', alt: "Petites crottes noires de souris dispersées au fond d'un placard, près d'un angle rongé", legende: "Des **crottes de souris au fond d'un placard**. Avant tout ménage, une photo de l'ensemble puis une de près : elles montrent au technicien d'où vient l'animal.", credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:House_Mouse_Droppings_(10069590893).jpg' },

    { t: 'h2', x: "Quoi écrire au voyageur : deux messages prêts à copier" },
    { t: 'p', x: "Restez factuel. N'accusez pas le voyageur d'avoir laissé traîner de la nourriture, ne promettez pas qu'il n'en verra plus aucune, et ne lui demandez jamais de taire l'incident en échange d'un geste commercial. **Écrivez par la messagerie de la plateforme** plutôt que par téléphone : l'échange daté vous protège autant que lui." },
    { t: 'callout', tone: 'info', title: "Au voyageur présent dans le logement", x: "« Bonsoir [prénom], merci de m'avoir prévenu, je suis désolé pour ce désagrément. Pouvez-vous m'envoyer une photo et me dire dans quelle pièce vous l'avez vue ? Une entreprise spécialisée peut passer demain entre [heure] et [heure], avec votre accord. D'ici là, merci de garder les aliments au réfrigérateur ou dans une boîte fermée et de sortir la poubelle. Si vous préférez une autre solution, dites-le-moi, nous la cherchons ensemble. »" },
    { t: 'callout', tone: 'info', title: "Au voyageur qui arrive dans les prochains jours", x: "« Bonjour [prénom], je préfère vous en informer avant votre arrivée : une souris a été signalée dans le logement le [date]. Un professionnel est intervenu le [date], les passages repérés sont en cours de fermeture et des boîtiers fermés restent en place derrière les meubles de cuisine. Merci de ne pas les déplacer. Souhaitez-vous maintenir votre séjour, le décaler ou l'annuler ? »" },
    { t: 'p', x: "Ce second message coûte parfois une réservation. Il évite surtout la pire situation, un voyageur qui découvre un boîtier derrière le réfrigérateur et comprend que vous saviez. Adaptez les phrases à la réalité : **n'écrivez que ce qui a été fait**, avec la date portée sur votre attestation d'intervention." },

    { t: 'h2', x: "Réservations à venir : garder, décaler ou annuler ?" },
    { t: 'p', x: "Tout dépend de ce que la visite a montré, pas de votre calendrier. L'agence nationale d'information sur le logement range **la saleté et le mauvais état** parmi les exemples de location non conforme à sa description. Et service-public rappelle qu'un client qui ne peut pas rester, parce que le meublé ne correspond pas au contrat, doit demander au loueur le remboursement de la location. Faire entrer quelqu'un dans une cuisine souillée revient donc à lui préparer son dossier." },
    { t: 'table', head: ["Ce que montre la visite", "Décision raisonnable", "À dire au voyageur suivant"], rows: [
      ["Une trace ancienne, sèche, aucun autre signe", "Garder, contrôler au prochain départ", "Rien à signaler si le contrôle est négatif"],
      ["Crottes fraîches dans un seul placard", "Garder après nettoyage et pose de pièges", "L'informer, lui laisser le choix"],
      ["Traces dans la cuisine et une chambre", "Bloquer quelques nuits", "Proposer un décalage ou une annulation"],
      ["Souris vue en plein séjour", "Bloquer au moins la nuit du départ", "L'informer avant son arrivée"],
      ["Câble rongé, odeur forte, nid", "Fermer jusqu'à la remise en état", "Annuler et rembourser"],
    ] },
    { t: 'p', x: "Si vous annulez vous-même, relisez votre contrat et les règles de votre plateforme. À défaut de clause, la règle générale rappelée par service-public est stricte, hors force majeure : le loueur qui se désiste restitue **le double des arrhes**, ou rembourse l'acompte et peut devoir indemniser le client. Une proposition de report acceptée par écrit coûte presque toujours moins cher." },
    { t: 'p', x: "Inutile, en revanche, de retenir le dépôt de garantie du voyageur au motif qu'une souris est venue après lui. Il sert à réparer des dégradations qu'il a causées, avec justificatifs. Un trou derrière l'évier n'en fait pas partie." },

    { t: 'h2', x: "Linge, vaisselle, nourriture : que laver, que jeter après une souris ?" },
    { t: 'p', x: "**On lave ce qui se lave, on jette ce qui a été entamé, et l'on mouille avant d'essuyer.** Dans une location, la difficulté vient du stock : draps d'avance dans un placard, vaisselle rangée pour huit, épicerie laissée par les précédents. Prévoyez une heure de plus à ce ménage-là et procédez pièce par pièce, en finissant par la cuisine." },
    { t: 'table', head: ["Objet", "Que faire", "À éviter"], rows: [
      ["Draps, serviettes, torchons touchés", "Machine à l'eau chaude avec lessive, sèche-linge à température haute", "Secouer le linge dans la chambre"],
      ["Couette et oreillers de réserve", "Lavage selon l'étiquette, puis housse fermée", "Les ranger au sol d'un placard"],
      ["Vaisselle et couverts", "Lave-vaisselle, ou eau chaude et produit, puis rinçage", "Remettre une pile sur une étagère non lavée"],
      ["Tiroirs, étagères, plan de travail", "Désinfectant, temps de pose de la notice, papier jetable", "Balayer ou aspirer des crottes sèches"],
      ["Pâtes, riz, café, sucre en paquet", "Jeter tout paquet percé ou souillé", "Couper la partie rongée"],
      ["Canapé, tapis", "Shampouineuse ou nettoyeur vapeur", "Parfumer pour masquer l'odeur"],
    ] },
    { t: 'p', x: "Ces gestes suivent les conseils de l'université d'État de l'Utah et du département de la santé de l'État de Washington, qui demandent aussi **d'aérer une demi-heure en restant dehors**, puis de porter des gants. Pour l'équipe de ménage, préparez un sac à part : gants jetables, papier absorbant, désinfectant prêt à l'emploi, sacs à fermer. Et rappelez qu'on ne mélange jamais deux produits d'entretien." },
    { t: 'img', src: '/blog/tambour-seche-linge.jpg', alt: "Intérieur d'un tambour de sèche-linge en acier vu depuis le hublot", legende: "Un passage au **sèche-linge à température haute** termine le lavage des draps et des torchons qui ont côtoyé des souris.", credit: 'Santeri Viinamäki', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Inside_clothes_dryer_20190218.jpg' },

    { t: 'h2', x: "Le contrôle souris en cinq photos, à chaque ménage" },
    { t: 'p', x: "Demander « signalez toute trace » ne suffit pas, car chacun regarde à sa façon. **Demandez cinq photos, toujours les mêmes**, envoyées avant chaque arrivée. En deux ou trois séjours, vous aurez une série de référence, et la moindre différence sautera aux yeux, même à distance, même avec une nouvelle personne." },
    { t: 'ol', items: [
      "**Le dessous de l'évier**, porte grande ouverte, avec le mur et le tour des tuyaux.",
      "**Le sol derrière la poubelle**, bac retiré.",
      "**Le fond du placard d'épicerie**, produits avancés vers le bord.",
      "**Le côté du réfrigérateur ou du four**, lampe allumée vers le mur.",
      "**Le bas de la porte d'entrée**, lumière du palier allumée, pièce éteinte : un trait de lumière indique un jour.",
    ] },
    { t: 'p', x: "Pourquoi ces endroits ? Une souris s'éloigne rarement à plus de 9 mètres de son nid et de sa nourriture, selon l'université de Californie. Dans un petit appartement, elle passe donc forcément par la cuisine. Si une photo montre un grain noir, la page [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre) permet de trancher en une minute, et [où poser un piège à souris](/blog/ou-poser-piege-a-souris) explique la suite." },

    { t: 'h2', x: "Logement vide trois semaines : préparer l'absence sans offrir le gîte" },
    { t: 'p', x: "Le vrai risque n'est pas la nuit entre deux séjours, c'est **le trou dans le calendrier** : novembre, janvier, une période de travaux dans l'immeuble. Personne n'entend gratter, personne ne vide la corbeille, et une souris a le temps de faire son nid dans le tiroir à torchons. L'université de Californie compte 18 à 21 jours de gestation : une femelle entrée au début d'une absence de trois semaines peut avoir des petits à votre retour." },
    { t: 'ul', items: [
      "**Videz l'épicerie de courtoisie** : dosettes, sucre, thé, huile entamée. Laissez les placards entrouverts, une souris préfère les espaces clos.",
      "**Débranchez et tirez le grille-pain** et le petit four, videz leur tiroir à miettes.",
      "**Rangez les textiles en hauteur**, dans des caisses rigides à couvercle. Papier et tissu servent à garnir les nids.",
      "**Faites passer quelqu'un** au moins une fois, avec les cinq photos habituelles. Un voisin de confiance suffit.",
      "**Laissez les pièges sous boîtier en place** si le technicien en a posé, et relevez-les à chaque passage : une capture oubliée attire les mouches.",
    ] },
    { t: 'p', x: "Profitez aussi de ce creux pour fermer ce qui ne peut pas l'être entre deux séjours : tour de tuyau sous l'évier, arrière de la gaine technique, bas de porte palière. Les repères de taille et les matériaux sont dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles). En copropriété, signalez l'épisode au syndic, car une souris qui monte par une colonne visitera aussi le voisin du dessus." },
    { t: 'p', x: "Pour un hôte qui gère plusieurs logements, un passage régulier se prévoit plus facilement qu'une urgence un samedi soir. Notre société de dératisation propose des [contrats pour professionnels et conciergeries](/professionnels), trimestriels ou mensuels, sur devis. Pour un seul appartement, la page [traitement contre les souris](/services/souris) décrit les méthodes, avec ou sans raticide." },
  ],
  faq: [
    { q: "Dois-je rembourser un voyageur qui a vu une souris ?", a: "Il n'existe pas de barème automatique. Si le séjour ne peut pas continuer dans des conditions normales, le remboursement est la réponse attendue. Si la gêne est limitée et le voyageur d'accord pour rester, un geste partiel, écrit et accepté des deux côtés, règle souvent la question. Vérifiez aussi les règles de votre plateforme." },
    { q: "Un voyageur peut-il avoir apporté la souris dans sa valise ?", a: "C'est très improbable. Une souris arrive par une ouverture du bâtiment, un jour sous une porte ou un colis livré. N'accusez pas le client : cherchez le passage. La confusion vient des punaises de lit, qui voyagent bel et bien dans les bagages." },
    { q: "Faut-il mentionner les pièges dans le livret d'accueil ?", a: "Oui, si des boîtiers restent en place. Une phrase suffit : des boîtiers de prévention fermés se trouvent derrière les meubles, merci de ne pas les toucher. Prévenez surtout les familles avec de jeunes enfants et les voyageurs accompagnés d'un animal." },
    { q: "Puis-je laisser des tapettes ou des sachets raticides dans le logement ?", a: "Pas à découvert. Un enfant, un chien ou un voyageur pieds nus peut les trouver avant la souris. Dans une location, tout dispositif doit être enfermé dans un boîtier, fixé et connu de vous. Le raticide se réserve aux postes fermés à clé posés par un professionnel." },
    { q: "Une souris a grignoté le lit bébé ou le matelas, que faire ?", a: "Retirez la literie du logement. Un matelas percé ou souillé d'urine se remplace, surtout pour un nourrisson. Les barreaux et le cadre se lavent avec un désinfectant adapté, puis se rincent. Cherchez ensuite le nid, car une souris n'arrive pas dans une chambre par hasard." },
    { q: "Mon ménage est fait par une conciergerie, qui est responsable ?", a: "Relisez votre contrat. La conciergerie répond en général du nettoyage et des signalements prévus, le propriétaire du bâti et des passages à fermer. Ajoutez une clause courte sur les photos de contrôle et sur la personne à prévenir. Vis-à-vis du voyageur, le loueur reste l'interlocuteur." },
    { q: "Les prises à ultrasons protègent-elles un logement vide ?", a: "Non. L'université de Californie indique que ces sons traversent mal les obstacles, faiblissent vite avec la distance et que les souris s'habituent aux bruits répétés. Dans un appartement meublé, elles restent derrière les meubles. Fermer un passage de tuyau est bien plus utile." },
    { q: "Quand rouvrir les réservations après le traitement ?", a: "Quand trois points sont réunis : plus aucune trace fraîche lors du contrôle, passages repérés fermés, cuisine et textiles nettoyés. Le technicien vous le dit après avoir relevé les dispositifs. Gardez ensuite les photos de contrôle à chaque ménage pendant les semaines suivantes." },
  ],
  sources: [
    { label: "Service-public, location d'un meublé de tourisme (non-conformité, arrhes, acompte, dépôt de garantie)", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2046' },
    { label: "ANIL, location de vacances non conforme à sa description (propreté, preuves, recours)", url: 'https://www.anil.org/parole-expert-logement-location-vacances-litige-solutions/' },
    { label: "Université d'État de l'Utah, nettoyer après des souris (linge, textiles, surfaces)", url: 'https://extension.usu.edu/news_sections/home_family_and_food/mouse-clean-up' },
    { label: "Département de la santé de l'État de Washington, rongeurs (aération, linge, tapis)", url: 'https://doh.wa.gov/community-and-environment/pests/rodents' },
    { label: "Université de Californie, UC IPM : fiche sur la souris domestique (distance du nid, gestation, ultrasons)", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html' },
  ],
}

export default complement
