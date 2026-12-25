import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Pour se débarrasser des anthrènes, il faut trouver le nid, le tapis ou le carton qui nourrit les larves : tuer celles que l’on voit ne règle rien.",
    "Une heure de recherche avec une lampe, du grenier au garage, donne souvent la réponse. La méthode est décrite ci-dessous, niveau par niveau.",
    "Nous traitons ensuite à la vapeur sèche ou par cryogénie, avec un insecticide professionnel ciblé si l’infestation dépasse une pièce.",
    "Tarif dès 120 € TTC, devis gratuit, garantie 1 an, déplacement à Noiseau 7j/7 sans majoration.",
    "Près des deux tiers des logements de la commune sont des maisons : toiture, coffres de volets et abri de jardin font partie de l’inspection.",
  ],
  blocs: [
    { t: "h2", x: "Une lampe, un tournevis, une heure : cherchez comme un technicien" },
    { t: "p", x: "Commencez par la pièce où vous avez vu l’insecte, puis montez, et finissez par le bas. Prenez une lampe tenue presque à plat contre le sol : les poils des larves et des mues accrochent la lumière. Glissez une feuille blanche sous ce que vous soulevez. Notez l’endroit et le nombre, sans rien écraser." },
    { t: "table", head: ["Durée", "Zone", "Ce qu’il faut soulever", "Ce qui doit alerter"], rows: [
      ["10 min", "Chambre concernée", "Bord du tapis, tiroir du bas", "Mues groupées dans un angle"],
      ["10 min", "Fenêtres de l’étage", "Trappe du coffre de volet", "Plumes, brindilles, petits coléoptères"],
      ["15 min", "Combles", "Bord de l’isolant, vieux cartons", "Nid, guêpier vide, mouches mortes"],
      ["10 min", "Séjour", "Dessous du canapé, grilles", "Poils d’animaux en rouleau"],
      ["10 min", "Garage et abri", "Couvertures, sacs de graines", "Larves lentes au fond du sac"],
      ["5 min", "Plafonniers", "Globe ou cache", "Insectes morts rongés"],
    ] },
    { t: "p", x: "La plupart des gens s’arrêtent au premier foyer. Continuez : deux sources peuvent coexister, par exemple un nid sous les tuiles et un manteau oublié. C’est l’oubli de la seconde qui fait croire, l’année d’après, que le traitement n’a pas marché." },

    { t: "h2", x: "Pourquoi le grenier d’un pavillon compte autant que le dressing" },
    { t: "p", x: "Parce que l’anthrène y vit comme dehors. L’université de Californie explique que la femelle cherche, à l’extérieur, des **toiles d’araignée** et des nids d’abeilles, de guêpes ou d’oiseaux pour pondre. Un comble offre tout cela réuni. Les larves y mangent des restes d’insectes, puis suivent un passage de câble ou le tour d’une trappe jusqu’à l’étage." },
    { t: "p", x: "Une maison en lisière du bois Notre-Dame reçoit aussi, à l’automne, des mouches et des coccinelles qui viennent hiverner sous le toit. Elles y meurent en nombre. Un aspirateur passé sous les fenêtres de toit et le long des rampants en février **retire la réserve** avant la ponte du printemps." },
    { t: "p", x: "Un guêpier abandonné a la même valeur nutritive. Vide et sec, il se décroche en hiver ; s’il est encore fréquenté, n’y touchez pas et consultez la page [nid de guêpes à Noiseau](/destruction-nid-guepes/noiseau)." },

    { t: "h2", x: "Reconnaître l’insecte à chacun de ses âges" },
    { t: "p", x: "L’œuf est trop petit pour être remarqué. La **larve** mesure quelques millimètres, porte des bandes claires et foncées, et redresse des touffes de poils quand on la dérange. L’anthrène bigarré, le plus connu, est plus large à l’arrière qu’à l’avant. Sa vie de larve dure de 220 à 630 jours selon l’université de Californie, d’où des dégâts que l’on découvre avec un an de retard." },
    { t: "p", x: "L’**adulte** fait la taille d’une tête d’épingle un peu large, avec des écailles blanches, brunes et jaunes. En vieillissant, il perd ses écailles et devient presque noir, ce qui trompe beaucoup de monde. Il n’abîme rien, mais il pond. Le guide [cycle de vie de l’anthrène](/blog/cycle-de-vie-anthrene) montre chaque étape en images." },

    { t: "h2", x: "Notre traitement à Noiseau, étage par étage" },
    { t: "h3", x: "Sous le toit" },
    { t: "p", x: "Nous vérifions que le nid est inoccupé, puis nous aspirons débris et poussières sur le plancher du comble. S’il faut accéder par l’extérieur ou déposer des tuiles, un couvreur prend le relais. La trappe, les passages de gaines et le tour des conduits sont examinés un par un." },
    { t: "h3", x: "Dans les chambres" },
    { t: "p", x: "Le contenu de l’armoire est trié en trois piles : à laver, à traiter sur place, à laisser. La **vapeur sèche** remonte les plinthes, le bord de la moquette et l’intérieur des tiroirs. Une étole, un tailleur en laine fine ou un édredon ancien reçoivent la neige carbonique, qui agit au contact sans mouiller." },
    { t: "h3", x: "Au rez-de-chaussée et au garage" },
    { t: "p", x: "Tapis retourné, canapé basculé, coin du chien nettoyé. Au garage, les sacs de graines et de croquettes sont ouverts, car certaines espèces proches s’en contentent. Si plusieurs niveaux sont atteints, notre **technicien** applique un insecticide homologué dans les fentes et les angles, jamais sur les vêtements ni la literie." },

    { t: "h2", x: "Avec ou sans insecticide : un choix qui dépend de l’étendue" },
    { t: "p", x: "Un tapis, une malle, un placard : sans. Le foyer est isolé, la chaleur ou le froid le couvrent en entier, et le nettoyage retire la nourriture. Trois pièces ou un comble communiquant avec tout l’étage : le complément chimique se discute, parce que des larves se logent dans des vides que rien d’autre n’atteint." },
    { t: "p", x: "L’université de Californie va plus loin : quand le nettoyage et la fermeture des accès sont bien faits, l’insecticide n’est pas nécessaire. C’est la raison pour laquelle notre **entreprise de désinsectisation** passe plus de temps à chercher qu’à pulvériser. Vous recevez les deux chiffrages si les deux options tiennent la route." },

    { t: "h2", x: "Urgence : quand faut-il nous appeler le jour même ?" },
    { t: "ul", items: [
      "Des larves sortent d’un **plafonnier** ou tombent d’une trappe au-dessus d’un lit.",
      "Une robe de mariée, un uniforme ou un tapis de valeur montre des zones râpées.",
      "Un déménagement est prévu dans la semaine et les cartons sont déjà fermés.",
      "Vous comptez plus de dix adultes sur la même vitre en une matinée.",
    ] },
    { t: "p", x: "Appelez le 07 68 07 72 19 ou envoyez une photo : la réponse arrive en 5 minutes, à toute heure. En dehors de ces cas, un rendez-vous dans la semaine convient, car une larve mange lentement. Profitez du délai pour ne rien déplacer d’une pièce à l’autre." },

    { t: "h2", x: "École, ferme, mairie : ce que les collectivités doivent regarder" },
    { t: "p", x: "Des costumes de spectacle en caisse, une collection de plumes pour la classe, un tableau de graines collées : l’université de Californie a photographié des larves dans un travail d’enfant fait de laine, de pâtes et de haricots. Un inventaire en juillet, quand les salles sont vides, évite la surprise de septembre. À la ferme, les sacs entamés et les peaux conservées se contrôlent avec la même lampe. Nous intervenons sur devis, avec **attestation** et horaires choisis avec vous." },

    { t: "h2", x: "De mars à février : le calendrier d’une maison sans anthrènes" },
    { t: "p", x: "**Mars et avril** : moustiquaire sur les fenêtres des chambres, bouquets du jardin secoués dehors. **Mai et juin** : comptez les adultes sur les vitres, c’est votre meilleur thermomètre. **Juillet** : rangez les lainages lavés dans des boîtes étanches. **Octobre** : au moment de les ressortir, inspectez cols et poignets. **Février** : aspirez le grenier et videz les globes de lampes." },
    { t: "p", x: "Un nouveau départ de l’infestation a presque toujours une cause simple : nid reconstruit au même endroit, tapis stocké sans lavage, coffre de volet resté ouvert. Notre garantie d’un an et les étapes complètes figurent sur la page [anthrènes](/services/anthrenes). La commune d’à côté a la sienne : [anthrènes à Sucy-en-Brie](/anthrenes/sucy-en-brie)." },
  ],
  faq: [
    { q: "Des larves tombent du plafonnier de ma chambre à Noiseau : d’où viennent-elles ?", a: "Du comble situé juste au-dessus, le plus souvent. Des insectes attirés par la lumière meurent dans le luminaire ou autour du passage de câble, et les larves viennent les manger. Coupez le courant, démontez le globe, aspirez, puis inspectez le grenier à la verticale. Un nid ou un tas de mouches mortes se trouve en général à moins d’un mètre." },
    { q: "Puis-je décrocher moi-même un vieux nid d’oiseau sous ma toiture ?", a: "Seulement s’il ne vient pas d’une espèce protégée : le nid d’un moineau ou d’une hirondelle ne se retire pas sans autorisation, même vide. Pour un pigeon, attendez le départ des jeunes, portez des gants et un masque, mouillez légèrement le nid pour éviter la poussière et enfermez-le dans un sac. Dès qu’il faut une échelle haute, laissez faire un couvreur. Pensez ensuite à poser un grillage fin, sinon le même couple reviendra au printemps suivant." },
    { q: "Nous utilisons un aspirateur robot : protège-t-il des anthrènes ?", a: "En partie. Il réduit les poils au milieu des pièces, mais les larves vivent sous les meubles bas, dans les angles et contre les plinthes, là où il passe mal. Complétez avec un suceur plat une fois par mois. Videz le bac dehors, car des larves peuvent y rester en vie et ressortir dans le placard où il recharge." },
    { q: "Les graines pour oiseaux stockées au garage peuvent-elles être touchées ?", a: "Oui. Certaines espèces de la même famille acceptent les céréales, les graines et les croquettes, indique l’université du Kentucky. Versez-les dans un seau à couvercle hermétique et nettoyez le fond de l’étagère. Si vous trouvez des larves lisses, brillantes, avec un pinceau de longs poils au bout du corps, photographiez-les : il s’agit peut-être de l’attagène noir." },
    { q: "Pourquoi trouve-t-on des anthrènes dans une maison construite en 2010 ?", a: "Parce que l’âge des murs n’entre pas en compte. Un adulte entre par une fenêtre ouverte, un tapis arrive d’une autre maison, un oiseau s’installe sous une tuile neuve. À Noiseau, 13 % des résidences principales datent de 2006 à 2020 ; elles ont aussi des placards et des combles. La recherche y est simplement plus rapide, faute de vieux parquets." },
    { q: "L’isolant de mes combles nourrit-il les larves ?", a: "La laine de verre et la laine de roche, non : ce sont des matières minérales, malgré leur nom. Un isolant en laine de mouton ou en plumes peut en revanche les intéresser, selon le traitement appliqué par le fabricant. Dans tous les cas, ce sont surtout les débris posés dessus qui comptent. Aspirez en surface, sans tasser l’isolant." },
    { q: "Peut-on congeler un pull soi-même pour tuer les larves ?", a: "Oui, si votre congélateur est assez froid. L’université du Kentucky demande au moins une semaine à environ -18 °C, dans un sac bien fermé. Laissez ensuite le paquet revenir à température ambiante pendant une journée avant de l’ouvrir, pour éviter la condensation. Lavez enfin le vêtement pour retirer mues et œufs, et rangez-le dans une boîte propre." },
    { q: "Nos enfants dorment sous la trappe du grenier : faut-il déplacer les lits ?", a: "Oui, jusqu’à l’intervention, si des larves en tombent. Elles ne s’attaquent pas aux enfants, mais leurs poils peuvent provoquer des démangeaisons. Fermez le tour de la trappe avec un ruban adhésif, changez les draps et aspirez dessous. Après le traitement, un joint souple posé sur le cadre garde la chambre séparée du comble tout au long de l’année." },
    { q: "Traitez-vous l’abri de jardin et la maison dans la même visite ?", a: "Oui, si nous le savons à l’avance. Dites-nous ce que contient l’abri : coussins de salon, tentes, couvertures, nid visible. Souvent, vider et nettoyer suffit, et nous ne facturons pas un traitement inutile. Si des larves y vivent, il faut le traiter avec la maison, sinon les textiles rapportés à l’automne ramèneront le problème à l’intérieur." },
    { q: "Comment protéger un tapis en laine posé sur un sol chauffant ?", a: "Déplacez-le régulièrement. La chaleur douce du sol accélère le développement des larves, et l’envers reste sombre. Aspirez les deux côtés une fois par saison, tournez le tapis d’un demi-tour et changez la sous-couche si elle s’effrite. Un modèle à poil ras se surveille plus facilement qu’un tapis épais. Au moindre endroit tondu, isolez-le et envoyez-nous une photo." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Insee, dossier complet, commune de Noiseau (94053), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053" },
  ],
}

export default x
