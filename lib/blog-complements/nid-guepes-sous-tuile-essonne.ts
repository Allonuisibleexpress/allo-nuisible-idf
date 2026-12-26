import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Comment trouver la bonne tuile sans monter sur le toit ?" },
    { t: 'p', x: "Placez-vous dans le jardin, à **trois ou quatre mètres** du pied du mur, et suivez les guêpes du regard. C'est la distance que donnent les entomologistes de l'université d'État de Pennsylvanie pour repérer une entrée sans déranger la colonie. Une guêpe isolée qui longe la gouttière ne prouve rien. Des guêpes qui arrivent et repartent toujours au même endroit, si." },
    { t: 'p', x: "Choisissez un moment de plein jour, par temps sec, avec le soleil dans le dos. Des **jumelles** ou le zoom du téléphone suffisent. Notez ensuite la position de la tuile avec un repère que tout le monde comprend : « troisième rang au-dessus de la gouttière, à gauche de la fenêtre de toit ». Une photo avec un cercle dessiné dessus fait gagner beaucoup de temps au technicien, qui sait où poser son échelle dès son arrivée." },
    { t: 'p', x: "Deux pièges reviennent souvent. D'abord, un nid peut avoir **plus d'une entrée** : faites le tour complet de la maison avant de conclure. Ensuite, le nid n'est pas forcément derrière le trou. L'université Virginia Tech rappelle qu'il peut se trouver à une certaine distance du passage. Les guêpes entrent par la rive, puis marchent sous les tuiles jusqu'à leur nid." },
    { t: 'img', src: '/blog/tuile-manquante-faitage-toit.jpg', alt: "Angle d'un toit en tuiles rouges couvert de mousse, avec un vide à la place d'une tuile près du faîtage", legende: "Un vide près du **faîtage**, visible depuis la rue. Ce genre d'ouverture suffit à une reine pour entrer sous la couverture au printemps.", credit: 'Vaibhavratnaparkhi', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Broken_roof_2.jpg' },
    { t: 'p', x: "Le soir, laissez la lampe torche dans le tiroir. L'université d'État de l'Ohio déconseille d'**éclairer l'entrée d'un nid**. Ne tapez pas non plus sur la gouttière pour « voir si ça sort ». Si le va-et-vient passe près d'une porte ou d'une terrasse, condamnez ce passage et appelez : c'est une **urgence** dès qu'une personne allergique vit dans la maison." },

    { t: 'h2', x: "Ça grésille au-dessus du plafond : guêpes ou rongeurs ?" },
    { t: 'p', x: "Un bruit de papier froissé, léger et continu, évoque des **guêpes**. Des courses, des grattements francs ou des objets qui roulent évoquent un **rongeur**. Les spécialistes américains cités plus haut utilisent même un stéthoscope posé contre la cloison : on y entend le frottement des pattes et des ailes, et un petit coup sec déclenche un bourdonnement. Ne faites pas ce test vous-même si le plafond est fragile ou humide." },
    { t: 'table', head: ["Ce que vous entendez ou voyez", "Piste probable", "Premier réflexe"], rows: [
      ["Froissement continu, au même endroit", "Colonie de guêpes", "Observer le toit depuis le jardin"],
      ["Bourdonnement après un choc léger", "Guêpes dans le plafond", "Ne plus toucher, fermer la pièce"],
      ["Petites courses, surtout la nuit", "Souris, lérot ou rat", "Chercher des crottes dans les combles"],
      ["Pas lourds et cris", "Fouine", "Vérifier les accès du toit"],
      ["Guêpes qui sortent d'un spot", "Passage vers le logement", "Quitter la pièce, porte fermée"],
      ["Goutte à goutte après la pluie", "Fuite, pas un insecte", "Appeler un couvreur"],
    ] },
    { t: 'p', x: "L'heure donne un bon indice. Les guêpes volent de jour, alors qu'un animal des combles se fait surtout remarquer quand la maison dort. Si le doute reste entier, notre guide des [bruits dans un faux plafond](/blog/bruits-faux-plafond-quel-animal) compare les animaux un par un. Celui du [lérot dans les combles](/blog/lerot-grenier-combles) aide à reconnaître un petit locataire protégé qu'il ne faut pas traiter comme un rat." },
    { t: 'p', x: "Il existe aussi une piste plus discrète : la **chaleur**. Une colonie en dégage assez pour qu'une caméra thermique montre une tache tiède derrière une paroi. Ce n'est pas un appareil à acheter pour l'occasion. Retenez seulement qu'une zone du plafond anormalement tiède, en été, sous un point où les guêpes entrent, mérite d'être signalée au téléphone." },

    { t: 'h2', x: "Auréole, plâtre mou, plafond percé : que se passe-t-il sous la toiture ?" },
    { t: 'p', x: "Quand la place manque, les ouvrières **rongent** ce qui les gêne pour agrandir le nid. Sous une tuile, elles rencontrent souvent un écran souple, puis l'isolant, puis la plaque de plâtre. L'université de Californie décrit la suite : une tache humide apparaît sur le mur ou le plafond, puis un trou. Cette auréole ressemble à une fuite, mais elle grandit même sans pluie." },
    { t: 'p', x: "Ne passez pas le doigt dessus et ne grattez pas la peinture : il ne reste parfois qu'une pellicule. Sortez le lit d'enfant ou le canapé placé dessous, fermez la porte, calfeutrez le bas avec une serviette et ouvrez la fenêtre si quelques guêpes sont déjà là. Coupez aussi la lumière de la pièce, puis prévenez-nous en parlant tout de suite du **plafond**. Le technicien ne prépare pas le même chantier." },
    { t: 'img', src: '/blog/nid-guepes-geant-combles.jpg', alt: "Très gros nid de guêpes gris en plusieurs masses, fixé entre un mur de brique et les bois d'un grenier", legende: "Dans un grenier où personne ne passe, un nid peut remplir tout un angle. Vu du jardin, on ne remarquait peut-être que **quelques guêpes** le long d'une tuile.", credit: 'Kamil Poplawski', licence: 'Œuvre du domaine public', page: 'https://commons.wikimedia.org/wiki/File:Wespennest_Dachboden_Gigantisch.JPG' },
    { t: 'p', x: "C'est aussi la raison pour laquelle on ne bouche rien tant que la colonie vit. Privées de leur sortie, les guêpes cherchent un autre chemin, et le plus tendre passe souvent par **votre chambre**. Mousse expansive, mortier, ruban adhésif : le résultat est le même. Les entomologistes conseillent l'ordre inverse : protéger d'abord le passage qui donne **dans le logement**, puis s'occuper de l'ouverture extérieure." },
    { t: 'p', x: "Regardez donc les points faibles côté pièce : spot encastré mal ajusté, bouche d'aération, trappe de combles, passage de câble. Une colonie installée dans un grenier peut ainsi arriver par l'extracteur de la salle de bains. Si des guêpes sortent d'une bouche de ventilation, laissez la pièce fermée et signalez-le, sans pulvériser quoi que ce soit dans le conduit." },

    { t: 'h2', x: "Couvreur ou désinsectiseur : qui doit venir en premier ?" },
    { t: 'p', x: "**Le désinsectiseur**, toujours, tant que des guêpes entrent et sortent. Un couvreur qui soulève la tuile d'un nid actif se retrouve face à la colonie, en hauteur, sans combinaison adaptée. Même logique pour l'antenniste, le poseur de panneaux solaires ou le peintre de façade : prévenez-les avant qu'ils ne dressent leur échelle." },
    { t: 'table', head: ["Étape", "Qui", "Ce qu'il faut attendre"], rows: [
      ["1. Traiter la colonie", "Société de désinsectisation", "Le nid localisé et traité"],
      ["2. Laisser agir", "Vous, à distance", "Plus aucun vol autour de la tuile"],
      ["3. Regarder sous la toiture", "Technicien ou couvreur", "État du nid, de l'écran, de l'isolant"],
      ["4. Remettre la tuile", "Couvreur", "Une couverture fermée et étanche"],
      ["5. Réparer le plafond", "Plaquiste ou peintre", "Un support sec et vide de guêpes"],
    ] },
    { t: 'p', x: "Entre la deuxième et la troisième étape, vérifiez depuis le jardin que plus rien ne vole, à plusieurs moments de la journée. Encore du passage ? Ne laissez pas monter le couvreur et rappelez l'entreprise. Pour nos interventions sur les guêpes, la garantie est de **trois mois**. L'attestation et le rapport d'intervention remis après le passage servent aussi à rassurer l'artisan qui prend la suite." },
    { t: 'p', x: "En location, l'Agence nationale pour l'information sur le logement rappelle le partage habituel : l'entretien courant au locataire, les grosses réparations et la vétusté au propriétaire. Une tuile cassée par l'âge relève plutôt du second. Prévenez-le par écrit, photo à l'appui, avant de lancer les travaux. Notre article sur [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend les cas les plus fréquents." },

    { t: 'h2', x: "Nid laissé sous la toiture : quand vaut-il mieux le sortir ?" },
    { t: 'p', x: "Un petit nid sec, sous une tuile inaccessible, peut souvent rester où il est. Un **très gros nid** posé sur l'isolant ou au-dessus d'une chambre mérite d'être retiré quand l'accès le permet. Il contient encore des larves et des guêpes mortes. En se dégradant, il peut provoquer une odeur et des taches, surtout s'il était plein au moment du traitement." },
    { t: 'img', src: '/blog/alveoles-guepe-larve-eclosion.jpg', alt: "Alvéoles d'un nid de guêpes germaniques en gros plan, avec une guêpe qui sort de sa cellule et une larve blanche à côté", legende: "L'intérieur d'un nid : une **guêpe** quitte sa cellule, une **larve** occupe la voisine. Tout ce qui reste là-haut attire ensuite d'autres insectes.", credit: 'ImagePerson', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:German_Wasp_adult_emerges_from_brood_cell.jpg' },
    { t: 'p', x: "Ces restes nourrissent en particulier les **anthrènes**, de petits coléoptères dont les larves s'attaquent aussi à la laine et aux tapis. Si vous trouvez des larves poilues dans une chambre quelques mois après un nid sous le toit, faites le rapprochement. Notre page sur les [anthrènes](/services/anthrenes) explique comment les reconnaître et les traiter." },
    { t: 'p', x: "Profitez de la tuile ouverte pour regarder l'**isolant**. S'il a été creusé, l'air froid passe : on le remarque l'hiver suivant à une zone froide, parfois à de la condensation. Demandez au couvreur de combler le vide et de recoller l'écran s'il est déchiré, avant de refermer. Le faire plus tard oblige à remonter et à redéposer les mêmes tuiles." },

    { t: 'h2', x: "Avant avril : le tour du toit qui évite un nouveau nid" },
    { t: 'p', x: "Le bon moment pour fermer un toit se situe **entre la fin de l'automne et le début du printemps**, quand la colonie est morte et que les reines ne cherchent pas encore de logement. Faites le tour de la maison depuis le sol et notez ce que vous voyez. Votre couvreur aura une liste claire, et vous paierez un seul déplacement au lieu de trois." },
    { t: 'ul', items: [
      "**Tuiles déplacées** : un jour sombre entre deux rangs, une tuile de travers, un morceau tombé dans la gouttière.",
      "**Rives et bas de pente** : closoir absent, planche fendue, espace entre la gouttière et la première rangée.",
      "**Cheminée et fenêtre de toit** : solin décollé, joint ouvert, grille de ventilation cassée.",
      "**Combles** : rayon de lumière en plein jour, isolant tassé ou troué, vieux nid sec à signaler.",
    ] },
    { t: 'p', x: "Gardez la ventilation de la toiture : on pose une **grille fine** sur une ouverture utile, on ne la condamne pas. Avant de fermer, vérifiez aussi qu'aucun animal n'habite les lieux. Un nid d'oiseau ne se retire pas librement, car de nombreuses espèces sont protégées. En cas de doute, demandez un avis avant les travaux." },
    { t: 'p', x: "Si une grosse guêpe se promène dans la maison en plein hiver, il s'agit souvent d'une **reine** réveillée par le chauffage. Elle ne prouve pas qu'un nid vit au-dessus de vous, mais elle a trouvé une entrée. Notez la pièce et cherchez le passage. Pour comprendre toute l'année de la colonie, lisez [tout savoir sur les guêpes](/blog/guepes-tout-savoir)." },
    { t: 'callout', tone: 'info', title: "Ce que nous demandons au téléphone", x: "La commune, la hauteur du toit, une photo de la tuile, la présence d'un plafond taché et d'une personne allergique. Avec cela, nous préparons le devis gratuit et le bon matériel. Allo Nuisible IDF répond **7 jours sur 7** au 07 68 07 72 19. Voir aussi nos pages [nid de guêpes en Essonne](/destruction-nid-guepes/essonne), [Massy](/destruction-nid-guepes/massy), [Évry-Courcouronnes](/destruction-nid-guepes/evry-courcouronnes) et le service [guêpes et frelons](/services/guepes-frelons)." },
  ],
  faq: [
    { q: "Une guêpe peut-elle traverser un plafond en placo ?", a: "Oui, cela arrive. Les ouvrières rongent la matière qui gêne l'agrandissement du nid, plâtre compris. Une tache humide se forme d'abord, puis un petit trou. Si une auréole apparaît sous un endroit du toit où entrent des guêpes, n'appuyez pas dessus, fermez la pièce et demandez une intervention rapide." },
    { q: "Pourquoi des guêpes sortent-elles d'un spot de ma chambre ?", a: "Le nid se trouve sans doute au-dessus, et le bord du spot leur ouvre un passage vers la lumière. Éteignez, sortez et fermez la porte. Ne pulvérisez rien dans le boîtier électrique. Le technicien traitera la colonie, puis le tour du spot devra être refermé." },
    { q: "Le couvreur peut-il enlever le nid en réparant la tuile ?", a: "Pas si la colonie est vivante. Il travaille en hauteur, sans l'équipement ni le traitement prévus contre des guêpes en colère. Faites d'abord passer une entreprise de désinsectisation. Une fois le nid mort, le couvreur peut le retirer pendant la réparation si l'accès est simple." },
    { q: "Les guêpes abîment-elles la toiture ?", a: "Elles causent rarement des dégâts à la structure du bâtiment. Les ennuis viennent plutôt de l'isolant creusé, d'une plaque de plâtre percée ou d'une tache laissée par un gros nid. Une vérification sous les tuiles, une fois la colonie morte, permet de savoir s'il faut réparer." },
    { q: "Comment savoir si ce sont des abeilles sous mes tuiles ?", a: "Regardez une photo agrandie. L'abeille à miel est brune et velue, la guêpe jaune vif et lisse. La différence compte beaucoup : une colonie d'abeilles stocke du miel et de la cire dans la cavité, et la solution passe par un apiculteur. Envoyez-nous l'image avant toute décision." },
    { q: "Un nid sous le toit peut-il passer l'hiver ?", a: "C'est très rare. En règle générale, la colonie meurt au froid et seules les jeunes reines survivent, cachées ailleurs. Quelques nids de guêpes germaniques installés dans des greniers ont toutefois tenu après un hiver doux. Si vous voyez du va-et-vient en janvier, signalez-le." },
    { q: "Puis-je dormir dans la chambre située sous le nid ?", a: "Si le plafond est intact et qu'aucune guêpe n'entre, la chambre peut servir en attendant le technicien, fenêtre fermée du côté du nid. Si vous voyez une auréole, un trou ou des guêpes dans la pièce, dormez ailleurs. Faites de même pour une personne allergique." },
    { q: "Faut-il prévenir les voisins d'une maison mitoyenne ?", a: "Oui, c'est utile. Sous une toiture continue, les guêpes peuvent entrer chez l'un et construire chez l'autre. Demandez au voisin s'il entend un bruit ou voit du passage. Son accord peut aussi être nécessaire pour poser une échelle ou regarder dans ses combles." },
  ],
  sources: [
    { label: "Université d'État de Pennsylvanie : se débarrasser des guêpes et autres insectes piqueurs", url: 'https://extension.psu.edu/getting-rid-of-paper-wasps-yellowjackets-and-other-stinging-insects' },
    { label: "Université d'État de Pennsylvanie : la guêpe germanique", url: 'https://extension.psu.edu/german-yellowjackets' },
    { label: "Virginia Tech : guêpes, nids et entrées multiples", url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/ENTO/ENTO-49/ENTO-49.html' },
    { label: "Université de Californie : guêpes, tache humide et trou dans la paroi", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7450.html' },
    { label: "Université d'État de l'Ohio : fiche sur les guêpes", url: 'https://ohioline.osu.edu/factsheet/HYG-2075' },
    { label: "ANIL : qui paie les réparations dans un logement loué ?", url: 'https://anil.org/parole-expert-logement-locataire-qui-paie-les-reparations' },
  ],
}

export default complement
