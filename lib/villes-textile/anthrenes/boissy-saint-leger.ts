import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Une petite larve brune, velue, trouvée au bord d’un tapis : c’est probablement un anthrène. Elle mange la laine, la soie, les plumes et le cuir, mais ne mord personne.",
    "Le traitement consiste à trouver le foyer, l’aspirer, puis détruire œufs et larves par la vapeur sèche ou la cryogénie ; l’insecticide professionnel ne vient qu’en complément.",
    "Prix : dès 120 € TTC, sur devis gratuit, avec une garantie de 1 an.",
    "À Boissy-Saint-Léger, 61 % des ménages sont locataires : si la source est dans une gaine ou sous la toiture, le bailleur ou le syndic doit être prévenu.",
    "Ne jetez rien tout de suite : la plupart des tapis et des vêtements peuvent être sauvés.",
  ],
  blocs: [
    { t: "h2", x: "Vous venez de trouver une larve : les dix premières minutes" },
    { t: "p", x: "Gardez-la. Un morceau de ruban adhésif transparent collé sur une feuille blanche suffit à la conserver, et la photo sera nette. Regardez ensuite dans un rayon d’un mètre, pas dans toute la maison : une larve se déplace lentement et reste près de sa nourriture. Soulevez le bord du tapis, tirez le meuble le plus proche, passez une lampe rasante le long de la plinthe." },
    { t: "p", x: "Trois trouvailles confirment la piste : d’autres larves, des **peaux vides et hérissées** de la même forme, ou une zone où le poil du tapis est tondu ras. L’université du Kentucky indique une taille de 3 à 6 millimètres. Si l’insecte est lisse, plat et rapide, vous avez affaire à autre chose : envoyez la photo au 07 68 07 72 19, l’identification est gratuite." },

    { t: "h2", x: "Dans un immeuble, d’où peuvent venir les anthrènes ?" },
    { t: "p", x: "De trois directions : le dehors, le dessus et le carton. Les adultes volent et entrent par une fenêtre au printemps ; un nid sous la toiture ou dans une bouche d’aération alimente l’étage supérieur ; un tapis ou un fauteuil acheté d’occasion arrive avec ses œufs. La larve, elle, ne traverse pas les étages pour vous rejoindre." },
    { t: "table", head: ["Où sont les larves ?", "Origine probable", "Qui agit en premier"], rows: [
      ["Un seul tapis", "Le tapis lui-même, jamais retourné", "Vous, puis notre technicien"],
      ["Salle de bains ou cuisine", "Bouche d’aération, nid ou insectes morts", "Bailleur ou syndic"],
      ["Dernier étage, plusieurs pièces", "Combles, toiture, nid d’oiseaux", "Syndic, puis chaque logement"],
      ["Placard de l’entrée", "Manteaux, chaussures, feutre", "Vous, par un tri complet"],
      ["Cave ou box", "Couvertures et cartons stockés", "Propriétaire du box"],
    ] },
    { t: "p", x: "À la Haie Griselle comme dans les résidences plus petites, signalez par écrit ce qui touche aux parties communes, avec la photo et l’étage. Deux voisins qui décrivent la même larve au même mois donnent au gestionnaire une bonne raison de faire ouvrir une trappe. Notre rapport peut être joint à la demande." },

    { t: "h2", x: "Tapis, fauteuils, instruments : ce que la larve choisit dans un appartement" },
    { t: "p", x: "Elle digère la **kératine**, la protéine des poils, des plumes et de la corne. Un tapis synthétique ne l’intéresse pas, sauf s’il est couvert de poils d’animaux. Un tapis noué en laine, en revanche, la nourrit pendant des mois, et elle préfère les zones cachées sous un canapé ou un buffet, là où l’aspirateur ne passe pas." },
    { t: "ul", items: [
      "Le **feutre** collé sous les pieds de meuble ou de lampe.",
      "Les **marteaux d’un piano** droit, garnis de feutre de laine.",
      "Les pinceaux et les brosses en poils véritables, dans un tiroir oublié.",
      "Un tambour, un masque ou un objet décoré de peau, de crin ou de plumes.",
      "Les poils de chat amassés derrière le réfrigérateur ou sous la baignoire.",
    ] },
    { t: "p", x: "L’université de Californie signale justement des pianos dont le son change quand le feutre est rongé. Si vous en possédez un, faites ouvrir le panneau inférieur par un accordeur, sans vaporiser quoi que ce soit dans le mécanisme." },

    { t: "h2", x: "Notre intervention à Boissy : une enquête, puis un traitement" },
    { t: "h3", x: "Le repérage" },
    { t: "p", x: "Le technicien titulaire du **Certibiocide** part de votre larve sous adhésif et remonte vers le foyer. Il ouvre les placards, retourne les tapis, sonde le bord des moquettes et regarde les bouches d’aération accessibles. Dans une maison du vieux bourg ou un pavillon, il ajoute les combles et les coffres de volets. Tant que la source n’est pas trouvée, aucun appareil n’est branché." },
    { t: "h3", x: "Le traitement des textiles" },
    { t: "p", x: "L’aspiration enlève les larves, les mues et les fibres coupées. La **vapeur sèche** passe ensuite sur les moquettes, l’envers des tapis solides et les canapés. Pour la soie, la fourrure, un tapis ancien ou un cuir fin, la **cryogénie** prend sa place : la neige carbonique saisit l’insecte sans eau. Aucun biocide n’est déposé sur un vêtement, quel que soit le cas." },
    { t: "h3", x: "Le complément, si plusieurs pièces sont touchées" },
    { t: "p", x: "Un insecticide homologué, appliqué dans les fentes de parquet, derrière les plinthes et au fond des placards vides, atteint ce que la chaleur n’a pas pu toucher. Le technicien vous remet les consignes de retour et d’aération. Un second passage, prévu au devis, vise les larves sorties des œufs entre-temps." },

    { t: "h2", x: "Selleries, tapis de prière, scènes : les lieux collectifs à surveiller" },
    { t: "p", x: "Un club, une association ou un lieu de culte possède souvent plus de textile qu’un logement, et personne n’en est vraiment responsable. Désignez quelqu’un. Une **vérification trimestrielle** avec une lampe, sous les tapis et derrière les armoires, coûte vingt minutes. Côté cheval, le matériel d’hiver rangé en mai sera rouvert en octobre : c’est entre les deux que tout se joue." },
    { t: "p", x: "Notre **société de désinsectisation** intervient hors présence du public, sur devis, et remet une attestation. Pour une réserve ou une collection, des pièges collants posés en quadrillage aident à localiser la zone active, une méthode que l’université du Kentucky conseille aux musées." },

    { t: "h2", x: "Urgence : un tapis de famille se troue, que faire ce soir ?" },
    { t: "ol", items: [
      "Aspirez les **deux faces** lentement, puis le sol dessous et la plinthe voisine.",
      "Roulez le tapis poil vers l’extérieur, glissez-le dans une bâche et fermez à l’adhésif.",
      "Ne le descendez pas à la cave, où il contaminerait le reste.",
      "Jetez le sac de l’aspirateur hors du logement.",
      "Écrivez-nous : nous répondons en 5 minutes, 7j/7, au même tarif le soir.",
    ] },
    { t: "p", x: "Évitez l’aérosol du commerce sur la laine. Il tache, il ne pénètre pas dans l’épaisseur, et il disperse les larves. Un **exterminateur** équipé commence par ce que vous venez de faire : isoler." },

    { t: "h2", x: "Déménagement, chambre meublée, arrivée d’occasion : trois moments à risque" },
    { t: "p", x: "En 2023, 12,6 % des ménages de Boissy vivaient dans leur logement depuis moins de deux ans (Insee). Un emménagement est l’instant idéal pour contrôler : la pièce est vide, les plinthes sont visibles, la moquette se soulève d’un doigt. Photographiez ce que vous trouvez le jour de l’état des lieux." },
    { t: "p", x: "À l’inverse, en partant, ouvrez chaque carton de lainages avant de le refermer. Une couverture infestée voyage très bien. Quant au fauteuil trouvé sur une annonce, retournez-le chez le vendeur : l’agrafe du tissu de dessous cache souvent des mues. Notre guide sur [l’origine des anthrènes](/blog/anthrenes-origine-traitement) montre à quoi elles ressemblent." },

    { t: "h2", x: "Les semaines d’après : comment savoir si c’est terminé ?" },
    { t: "p", x: "**Semaines 1 à 3** : une ou deux larves peuvent encore apparaître, elles sortent d’œufs pondus avant notre venue. **Mois 2 et 3** : plus aucune mue fraîche ne doit s’ajouter aux endroits nettoyés. **Au printemps suivant** : guettez les rebords de fenêtre. Un adulte seul peut venir du dehors ; dix sur la même vitre signalent un foyer oublié." },
    { t: "p", x: "Le retour tient presque toujours à une source négligée, comme un nid, un box jamais ouvert ou un tapis roulé. La page [traitement des anthrènes](/services/anthrenes) détaille notre garantie. Pour les logements proches, voyez aussi les [anthrènes à Limeil-Brévannes](/anthrenes/limeil-brevannes). Et si votre problème concerne plutôt la literie et les éternuements, notre page [acariens à Boissy-Saint-Léger](/acariens/boissy-saint-leger) répond à cette question." },
  ],
  faq: [
    { q: "J’ai trouvé des larves poilues dans la salle de bains, sans aucun tapis : pourquoi ?", a: "Elles se nourrissent aussi de cheveux, de poils et d’insectes morts. Une bouche d’aération encrassée, un dessous de baignoire ou un coffrage de tuyaux en contient assez. Démontez la grille, regardez avec une lampe et nettoyez. Si des plumes ou des mues tombent du conduit, le problème vient de plus haut : transmettez la photo au bailleur sans attendre." },
    { q: "Mon voisin de palier a des anthrènes : dois-je faire traiter mon appartement ?", a: "Contrôlez d’abord. Les larves restent chez lui, près de leur nourriture ; les adultes, eux, préfèrent la fenêtre à votre porte. Inspectez vos tapis, vos placards et la plinthe mitoyenne. Si tout est net, un simple piège collant posé près de la fenêtre au printemps suffit comme veille. Traiter un logement sans indice n’apporterait rien." },
    { q: "Peut-on laver à 60 °C une couverture de cheval en laine ?", a: "Elle risque de feutrer. Suivez l’étiquette ou confiez-la à un nettoyeur qui accepte les textiles équestres, après un brossage énergique dehors. Pour une pièce qui ne supporte ni l’eau ni la chaleur, la cryogénie est une solution. Dans tous les cas, attendez qu’elle soit parfaitement sèche avant de la ranger, et préférez un coffre fermé à une étagère." },
    { q: "Le propriétaire de mon meublé doit-il payer le traitement ?", a: "Cela dépend de l’origine. Si le tapis infesté fait partie du mobilier loué ou si le foyer se trouve sous la toiture, il a de bonnes raisons de s’en charger. Si les larves viennent de vos propres lainages, la demande sera plus difficile. Écrivez-lui rapidement, joignez des photos datées et proposez notre devis gratuit, qui précise où se trouve la source." },
    { q: "Les anthrènes abîment-ils les moquettes synthétiques des immeubles ?", a: "Ils ne digèrent pas les fibres synthétiques. Mais une moquette, quelle que soit sa composition, retient des cheveux, des poils et des miettes d’insectes le long des murs, et cela suffit à nourrir quelques larves. C’est la bordure qu’il faut soigner : suceur plat chaque mois, meubles tirés deux fois par an. Un mélange contenant de la laine demande plus de vigilance." },
    { q: "Une larve s’est retrouvée dans le lit de mon bébé : est-ce dangereux ?", a: "Elle ne pique pas et ne se nourrit pas de sang. Ses poils peuvent toutefois irriter une peau délicate. Changez le linge, aspirez le matelas et cherchez une couverture en laine, une peau de mouton ou un tapis proche. Si des rougeurs apparaissent, montrez-les au pédiatre. Nous traitons une chambre d’enfant par la chaleur ou le froid, sans biocide." },
    { q: "Faut-il vider tous les placards avant votre arrivée ?", a: "Non, surtout pas. En déplaçant tout, vous risquez de transporter des larves dans une autre pièce et d’effacer les indices. Laissez les vêtements en place, dégagez seulement le sol devant les armoires. Le technicien vous indique ensuite quels rayons sortir et comment ensacher. Préparez de grands sacs solides et un espace libre d’un mètre dans la pièce principale." },
    { q: "Les boules de naphtaline de ma grand-mère sont-elles une bonne idée ?", a: "Nous ne les conseillons pas dans un logement. Leurs vapeurs peuvent être dangereuses si on les emploie mal, rappelle l’université du Kentucky, et elles n’ont d’effet qu’enfermées avec le textile, à forte concentration. Dans une penderie ouverte, vous respirez le produit sans gêner l’insecte. Un vêtement propre, dans une boîte étanche, est mieux protégé et ne sent rien." },
    { q: "Les anthrènes peuvent-ils venir des orchidées ou des plantes de mon salon ?", a: "Les larves ne vivent pas sur une plante en pot. Un adulte peut arriver avec des fleurs coupées dans un jardin, où il cherche le pollen, beaucoup moins avec une orchidée d’appartement. Si vous voyez de petits insectes dans le terreau, pensez plutôt à des moucherons. Prenez une photo de près : forme, taille et façon de se déplacer suffisent souvent." },
    { q: "Combien de temps bloquer pour une intervention dans un trois-pièces ?", a: "Gardez une demi-journée devant vous, même si le passage est généralement plus court. La recherche du foyer prend parfois plus de temps que le traitement, surtout si les armoires sont pleines. La durée prévue figure dans notre réponse, après examen de vos photos. Restez joignable : nous vous montrons chaque zone active avant de la traiter." },
  ],
  sources: [
    { label: "Université du Kentucky, Carpet Beetles", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Insee, dossier complet, commune de Boissy-Saint-Léger (94004), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94004" },
  ],
}

export default x
