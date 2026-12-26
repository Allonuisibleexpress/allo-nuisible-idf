import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Gîte vide : quel piège quand personne ne peut passer chaque jour ?" },
    { t: 'p', x: "**Choisissez le piège d'après vos passages, pas d'après la souris.** Une plaque de glu retient un animal vivant : elle doit être relevée chaque jour, sous un boîtier, à l'intérieur ou sous abri. Dans un gîte habité ou surveillé quotidiennement, c'est faisable. Dans une maison fermée jusqu'aux vacances suivantes, non. Le récit ci-dessus raconte une capture réussie ; voici comment décider pour votre propre maison, à la campagne comme en lisière de ville." },
    { t: 'table', head: ["Qui passe, et quand", "Dispositif adapté", "À écarter"], rows: [
      ["Quelqu'un chaque jour", "Piège à ressort sous boîtier, plaque sous boîtier", "Tout piège à découvert"],
      ["Deux ou trois fois par semaine", "Piège à ressort sous boîtier, en plusieurs points", "Plaque de glu, boîte à capture vivante"],
      ["Une fois par semaine", "Piège connecté, avec une personne prévenue à proximité", "Tout piège qui garde l'animal vivant"],
      ["Une fois par mois ou moins", "Poste fermé à clé posé et suivi par un professionnel, accès fermés", "Pièges oubliés sur place"],
      ["Ménage entre deux séjours seulement", "Boîtiers numérotés, relevés à chaque ménage", "Un piège dont personne ne connaît l'emplacement"],
    ] },
    { t: 'p', x: "Un **piège connecté** envoie une alerte, mais il ne vide rien tout seul. Avant de l'adopter, vérifiez que le téléphone capte dans le cellier ou les combles, et qu'un voisin accepte de venir après le signal. Pour le raticide, retenez sa limite dans une maison inoccupée : une souris peut mourir dans l'épaisseur d'un mur, et l'odeur accueillera les prochains voyageurs. L'université de Californie conseille alors de préférer le piégeage." },
    { t: 'p', x: "Tenez un plan simple, une photo par pièce avec une croix à l'endroit du boîtier. Quand le ménage change de mains, le plan reste. Pour la distance entre deux pièges et leur orientation, suivez [les huit emplacements à souris](/blog/ou-poser-piege-a-souris)." },

    { t: 'h2', x: "Souris, mulot ou campagnol : qui est entré dans la maison de campagne ?" },
    { t: 'p', x: "En ville, la réponse est le plus souvent la souris grise. Au bord d'un champ ou d'un bois, **deux voisins sauvages brouillent les pistes** : le mulot sylvestre, que Wikipédia mentionne aussi dans les greniers et les garages, et le campagnol roussâtre, qui vit en forêt et parfois dans les bâtiments proches selon l'Institut Pasteur. L'espèce change la suite : une souris s'installe pour de bon, un animal des champs entre surtout par une ouverture précise, côté jardin." },
    { t: 'table', head: ["Indice", "Souris grise", "Mulot sylvestre", "Campagnol roussâtre"], rows: [
      ["Silhouette", "Fine, museau pointu", "Fine, grands yeux", "Trapue, tête ronde"],
      ["Pelage", "Gris uniforme", "Brun à jaunâtre, ventre clair", "Brun-roux sur le dos"],
      ["Queue", "Aussi longue que le corps", "Longue, souvent abîmée", "Courte, environ 5 cm"],
      ["Déplacement", "Court le long des murs", "Avance aussi par bonds", "Reste près du sol et du couvert"],
      ["Où chercher", "Cuisine, cloisons, placards", "Grenier, garage, réserve de graines", "Bûcher, remise, pied de haie"],
    ] },
    { t: 'img', src: '/blog/campagnol-roussatre.jpg', alt: "Campagnol roussâtre au corps trapu, pelage brun-roux et petites oreilles, au pied d'un vieux tronc", legende: "Un **campagnol roussâtre** au pied d'un tronc : corps trapu, tête ronde, queue courte. On le confond facilement avec une souris quand il file sous un tas de bois.", credit: 'Charles J. Sharp', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Bank_vole_(Clethrionomys_glareolus)_Drenthe.jpg' },
    { t: 'p', x: "Un petit tas de glands, de noisettes ou de graines dans une botte ou derrière un volet oriente vers le mulot, qui fait des réserves. Des bruits lourds au plafond désignent plutôt un autre animal : comparez avec [le lérot au grenier](/blog/lerot-grenier-combles), à ne surtout pas empoisonner. Une photo reste le moyen le plus rapide de trancher, à condition que la queue et les oreilles soient visibles." },

    { t: 'h2', x: "Réouverture après l'hiver : aérer et mouiller avant de donner un coup de balai" },
    { t: 'p', x: "**N'entrez pas balai en main.** Santé publique France cite précisément les locaux longtemps fermés ou inoccupés, cabanes, greniers, granges et caves, parmi les lieux où l'on peut respirer des poussières souillées par des rongeurs. L'infection en cause, due à un hantavirus, reste rare : une centaine de cas hospitalisés par an en moyenne en France selon l'Institut Pasteur, détectés surtout dans le quart nord-est. Les gestes sont si simples qu'il serait dommage de s'en passer." },
    { t: 'ol', items: [
      "**Ouvrez portes et fenêtres**, puis ressortez une demi-heure. Profitez-en pour faire le tour extérieur.",
      "**Mettez un masque FFP2 et des gants** avant de retirer les housses et d'ouvrir les placards.",
      "**Aspergez d'eau ou de désinfectant** le sol et les crottes, puis attendez quelques minutes.",
      "**Ramassez au papier humide**, dans un sac fermé. Pas de balai, pas de nettoyeur haute pression.",
      "**Faites couler chaque robinet** et remettez de l'eau dans les siphons, vides après une longue absence.",
      "**Contrôlez les câbles** des lampes et des appareils avant de les brancher.",
    ] },
    { t: 'callout', tone: 'warn', title: "Une fièvre dans les deux mois ?", x: "Santé publique France donne une incubation d'une semaine à deux mois. En cas de forte fièvre avec des douleurs musculaires après ce nettoyage, consultez un médecin et précisez que vous avez rouvert une maison longtemps fermée. En cas de malaise grave, appelez le 15." },
    { t: 'p', x: "Cette étape concerne le propriétaire et la personne chargée du ménage, jamais le voyageur. Prévoyez-la **au moins trois jours avant la première arrivée** : assez pour faire venir un technicien, laver les textiles et laisser sécher les pièces. Si la surface souillée est grande, une [désinfection professionnelle](/services/desinfection) débute à 150 € TTC pour un particulier." },

    { t: 'h2', x: "Bûcher, poulailler, compost : ce qui attire les souris autour du gîte" },
    { t: 'p', x: "Le charme d'un gîte est aussi ce qui nourrit ses rongeurs. L'Office fédéral suisse de l'environnement recommande de **supprimer les sources de nourriture autour de la maison autant qu'à l'intérieur** : fruits tombés, graines pour oiseaux, déchets ouverts, bac à compost sans treillis. Faites le tour une fois par saison, en partant de la porte de la cuisine." },
    { t: 'table', head: ["Autour du gîte", "Pourquoi cela attire", "Ce que vous changez"], rows: [
      ["Bois de chauffage contre le mur", "Abri sec, à un pas de la porte", "Le surélever et l'écarter de la façade"],
      ["Panier à bûches au salon", "On fait entrer ce qui dort dedans", "Secouer dehors, rentrer la quantité du jour"],
      ["Poulailler, clapier", "Grain disponible toute la nuit", "Mangeoire fermée le soir, sac en bidon métallique"],
      ["Compost", "Restes de repas, chaleur", "Bac éloigné, treillis serré dessous"],
      ["Verger", "Fruits au sol", "Ramasser avant la nuit"],
      ["Barbecue, table d'extérieur", "Graisse et miettes des vacanciers", "Nettoyage inscrit dans le livret d'accueil"],
      ["Local à vélos, remise", "Textiles, casques, paniers à l'abandon", "Suspendre, fermer le bas de porte"],
    ] },
    { t: 'img', src: '/blog/bois-de-chauffage-hangar.jpg', alt: "Bûches fendues empilées serrées dans un hangar, vues de face", legende: "Des **bûches empilées sous abri**. Entre les rondins, des dizaines de cachettes sèches : gardez cette pile à distance de la porte et examinez chaque brassée avant de la rentrer.", credit: 'Dinkum', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Bois_coup%C3%A9_dans_le_hangar.JPG' },
    { t: 'p', x: "Vous partagez une cour avec une ferme ou un haras ? Parlez-en au voisin avant de traiter. Une récolte rentrée, un silo vidé ou une grange nettoyée pousse les rongeurs vers le bâtiment le plus proche. Connaître la date permet de poser les boîtiers **la semaine d'avant**, et non quinze jours après la première crotte. Pour le bac à déchets verts, les réglages précis sont dans [compost et rats](/blog/rat-compost)." },

    { t: 'h2', x: "Fermer la maison pour la basse saison : la liste à accrocher dans le cellier" },
    { t: 'p', x: "**Une maison se prépare comme un bateau que l'on hiverne**, avec une liste cochée et datée. Les conseils pour une absence de quelques semaines figurent dans [souris dans un logement loué à Saint-Maur](/blog/souris-airbnb-saint-maur-des-fosses). Pour plusieurs mois à la campagne, ajoutez ceux-ci." },
    { t: 'ul', items: [
      "**Lits** : matelas écartés du mur, housse intégrale fermée, aucune couverture qui touche le sol.",
      "**Textiles d'appoint** : plaids, coussins de chaise et nappes en caisse rigide, pas dans le coffre du banc.",
      "**Cheminée et poêle** : trappe fermée, cendres sorties, corbeille de papier et d'allume-feu vidée.",
      "**Granulés de bois et sacs de graines** : dans un bac à couvercle, loin de la chaudière.",
      "**Électroménager** : réfrigérateur vide, propre, porte entrebâillée. Lave-vaisselle vidangé.",
      "**Portes et aérations** : bas de porte contrôlé, grilles en place, sans obstruer la ventilation.",
      "**Témoins** : un peu de farine sur un carton au cellier, un autre sous l'évier, photographiés le jour du départ.",
      "**Visite** : une personne nommée, une date par mois, la même série de photos.",
    ] },
    { t: 'p', x: "Le témoin de farine vaut de l'or pour un propriétaire à distance. Une surface intacte en février dit que la fermeture tient. Des empreintes indiquent la pièce, et souvent le côté de la maison, par lequel l'animal est entré. Les ouvertures à boucher et les matériaux qui résistent sont détaillés dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles)." },

    { t: 'h2', x: "Classement, avis, réclamation : ce qu'une souris change pour votre gîte" },
    { t: 'p', x: "Si votre meublé est classé en étoiles, la grille officielle contient **cinq critères d'état et de propreté** : sanitaires, sols et murs, mobilier, literie, cuisine. Chacun doit être « propre et en bon état ». Elle ne parle pas de rongeurs, mais un matelas percé ou une cuisine souillée y échouerait. Un plan de prévention daté montre que vous maîtrisez le sujet, sans garantir l'issue d'une visite de classement." },
    { t: 'p', x: "Service Public recommande un **état des lieux d'entrée et de sortie**, même s'il n'est pas obligatoire. C'est utile ici : la fiche d'entrée peut mentionner les boîtiers de prévention, leur nombre et leur place. Le voyageur qui en découvre un sait à quoi il sert. Sur les plateformes, répondez à un avis par des faits, date du signalement, date du passage, mesures prises, sans contester ce que la personne a vu." },
    { t: 'p', x: "Vous gérez plusieurs gîtes ou des chambres d'hôtes ? Un passage programmé avant l'ouverture et un autre avant l'hiver évitent de chercher un dératiseur un samedi d'août. Notre société de dératisation établit ces [contrats de prévention sur devis](/professionnels), et la page [hôtels et hébergements](/professionnels/hotels) décrit la discrétion attendue devant les clients." },
    { t: 'p', x: "Une urgence avant une arrivée ? Le 07 68 07 72 19 répond à toute heure, sans majoration le week-end. Précisez à l'exterminateur la date du prochain séjour, l'accès aux clés et la présence d'animaux de ferme. Le [traitement contre les souris](/services/souris) commence à 120 € TTC, avec une attestation remise après le passage. Pour une maison avec chien, poules ou potager, demandez la [méthode sans raticide](/services/deratisation-ecologique)." },
  ],
  faq: [
    { q: "Combien de temps une souris survit-elle dans un gîte sans nourriture ?", a: "Ne comptez pas sur la faim. Quelques miettes sous un meuble, des graines apportées par un mulot ou un paquet oublié peuvent l'aider à tenir, et elle ressort par où elle est entrée. Un gîte vide de voyageurs n'est donc pas un gîte sans souris. Seule la fermeture des accès change la donne." },
    { q: "Peut-on laisser une plaque de glu dans un gîte pendant l'hiver ?", a: "Non. Un animal pris y agoniserait sans que personne n'intervienne, et la poussière comme le froid réduisent l'adhérence. Un serpent, un lézard ou une musaraigne peut aussi s'y coller. Retirez les plaques à la fermeture et remplacez-les par un dispositif adapté au rythme réel des visites." },
    { q: "Le chat de la ferme suffit-il à protéger le gîte ?", a: "Il peut attraper quelques souris, sans atteindre celles qui vivent dans les cloisons ou sous le plancher. Il apporte aussi parfois des proies vivantes à l'intérieur. Gardez-le comme un allié du jardin, et fermez la maison comme s'il n'existait pas. Prévenez également les voyageurs allergiques." },
    { q: "Qui prévenir si le gîte est géré par une centrale de réservation ?", a: "Relisez le mandat : il précise qui bloque le calendrier, qui parle au client et qui commande l'intervention. Signalez le problème par écrit le jour même, avec la date du rendez-vous prévu. Dans tous les cas, gardez l'attestation et les photos, car on vous les demandera en cas de réclamation." },
    { q: "Les souris abîment-elles les gaines de chauffage ou la fosse septique ?", a: "Elles peuvent garnir leur nid avec l'isolant des tuyaux et ronger des câbles de chaudière ou de pompe. Regardez ces deux points à chaque visite d'hiver, car une panne de chauffage dans une maison vide peut finir en gel des canalisations. Côté fosse, vérifiez surtout le couvercle et la ventilation." },
    { q: "Faut-il traiter le jardin autour du gîte ?", a: "On ne traite pas une prairie. On travaille sur la façade, les dépendances et les points de nourriture, là où les animaux passent du dehors au dedans. Répandre du raticide dans l'herbe est dangereux pour les chiens, les poules et la faune, et ne règle rien. Des pièges sous coffret le long du mur permettent de surveiller les passages, et le technicien complète selon ce qu'il trouve." },
    { q: "Un gîte fraîchement rénové peut-il avoir des souris ?", a: "Oui, et souvent la première année. Les travaux percent des murs, déplacent des planchers et laissent des passages derrière les meubles neufs. Demandez à chaque artisan de reboucher ce qu'il a ouvert, puis faites le tour lampe à la main avant la pose des plinthes. C'est le moment le moins coûteux pour agir." },
  ],
  sources: [
    { label: "Santé publique France, hantavirus : la maladie (locaux longtemps fermés, prévention, incubation)", url: 'https://www.santepubliquefrance.fr/hantavirus/la-maladie' },
    { label: "Institut Pasteur, hantavirus : la maladie et les recommandations (campagnol roussâtre, nombre de cas, masque FFP2)", url: 'https://www.pasteur.fr/fr/sante-publique/CNR/les-cnr/hantavirus/la-maladie-recommandations' },
    { label: "Office fédéral suisse de l'environnement, rats et souris (nourriture autour de la maison, compost, treillis)", url: 'https://www.bafu.admin.ch/fr/rats-et-souris' },
    { label: "Université de Californie, UC IPM : fiche sur la souris domestique (glu, poussière, raticide dans une maison)", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html' },
    { label: "Wikipédia, Mulot sylvestre (habitats, déplacements, réserves, queue)", url: 'https://fr.wikipedia.org/wiki/Apodemus_sylvaticus' },
    { label: "Wikipédia, Campagnol roussâtre (taille, pelage, queue)", url: 'https://fr.wikipedia.org/wiki/Campagnol_rouss%C3%A2tre' },
    { label: "Arrêté du 24 novembre 2021, grille de classement des meublés de tourisme (critères 95 à 99)", url: 'https://www.saint-emilion-tourisme.com/uploads/brochure/arrete-du-24-novembre-2021-modifiant-l-arrete-du-2-aout-2010-fixant-les-normes-et-la-procedure-de-classement-des-meubles-de-tourisme-legifrance-65a7b191886e7103047262.pdf' },
    { label: "Service-public, location d'un meublé de tourisme (état des lieux)", url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2046' },
  ],
}

export default complement
