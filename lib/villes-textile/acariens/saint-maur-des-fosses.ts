import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Une chambre d’amis fermée l’essentiel de l’année peut abriter plus d’acariens qu’une chambre occupée, si son air reste humide et sa literie ancienne.",
    "À Saint-Maur-des-Fossés, nous travaillons à la vapeur sèche sur les matelas et au froid sur les étoffes de valeur, sans produit déposé.",
    "Le tarif démarre dès 120 € TTC pour une chambre ; pour plusieurs pièces, le devis est gratuit.",
    "L’intervention est garantie 1 an ; elle réduit les acariens, sans prétendre soigner une allergie.",
    "La presqu’île est entourée par la Marne : caves, rez-de-jardin et vérandas y sont les premières pièces à mesurer.",
  ],
  blocs: [
    { t: "h2", x: "La chambre que personne n’ouvre : point de départ des acariens dans une maison saint-maurienne" },
    { t: "p", x: "Un tiers des logements de la commune sont des maisons, d’après les chiffres de 2021. Beaucoup ont donc une pièce de réserve : l’ancienne chambre d’un enfant parti, le petit salon transformé en couchage, le bureau avec son divan. On y stocke ce que l’on n’ose pas jeter. **Un matelas de vingt ans, trois couvertures en laine, des oreillers dépareillés** : le décor paraît anodin, jusqu’au jour où un petit-enfant y passe la nuit et se réveille les yeux gonflés." },
    { t: "p", x: "Pourquoi cette pièce ? Parce que le radiateur y est coupé et la porte close. L’air du couloir s’y glisse, refroidit et dépose son eau sur les tissus. Les acariens n’ont pas besoin de nous tous les soirs : les poussières accumulées dans une literie les nourrissent longtemps." },
    { t: "h3", x: "Les autres endroits à ne pas négliger" },
    { t: "ul", items: [
      "Le **fauteuil de lecture** à oreilles, jamais aspiré dans le creux de l’assise.",
      "La **banquette de véranda**, brûlante l’après-midi et couverte de buée au matin.",
      "Le **tapis de couloir** posé sur des tommettes, au-dessus d’une cave.",
      "Les **doubles rideaux** d’un salon côté jardin, lourds et doublés, que l’on dépoussière à peine.",
      "Le **panier du chat**, souvent installé dans la pièce la plus tranquille.",
    ] },

    { t: "h2", x: "Vivre dans une boucle de la Marne : quand l’eau compte vraiment" },
    { t: "p", x: "Soyons précis : habiter près d’une rivière ne donne pas des acariens. Ce qui importe, c’est l’air **à l’intérieur** de la chambre. La proximité de l’eau devient un sujet quand une cave reste mouillée, quand un vide sous plancher n’est plus ventilé, ou quand une pièce a été prise sur un ancien garage. En 1910, l’eau a dépassé deux mètres dans certaines rues de la ville : dans une maison ancienne, les soupiraux de la cave aident à évacuer l’eau, et il vaut mieux ne pas les boucher par souci d’isolation." },
    { t: "p", x: "Autour de Saint-Maur-Créteil et de ses immeubles, la question est plus classique : ventilation mécanique, linge, nombre d’occupants. L’appareil de mesure est le même. Il se lit le matin, avant d’ouvrir, à la hauteur du lit." },

    { t: "h2", x: "Reconnaître la gêne due aux acariens, sans jouer au médecin" },
    { t: "p", x: "Un indice revient dans les familles : l’invité va bien chez lui, moins bien chez vous, et mieux après une journée au bord de l’eau. Un autre : la gêne démarre au moment où l’on secoue les couvertures sorties de l’armoire. L’allergologue confirme ou écarte l’hypothèse. De notre côté, nous examinons l’objet, pas la personne." },
    { t: "p", x: "Regardez aussi ce qui ne colle pas. Un lainage troué ou de petites larves velues dans un tiroir n’ont rien à voir avec les acariens : ce sont les signes décrits sur la page [anthrènes à Saint-Maur-des-Fossés](/anthrenes/saint-maur-des-fosses). Les deux problèmes peuvent se rencontrer dans la même armoire, mais ils ne se traitent pas de la même manière." },

    { t: "h2", x: "Matelas, tapis d’Orient, fauteuil ancien : à chaque textile son traitement" },
    { t: "table", head: ["Objet", "Ce que nous faisons", "Ce que nous évitons"], rows: [
      ["Matelas en laine ou en crin", "Aspiration douce, froid, aération", "Le détremper ou le battre dedans"],
      ["Matelas récent en mousse", "Vapeur sèche des deux côtés", "Le laisser à plat juste après"],
      ["Tapis noué main", "Aspiration de l’envers, cryogénie", "Une brosse rotative sur les franges"],
      ["Fauteuil à ressorts et sangles", "Dépoussiérage par-dessous, froid", "Une chaleur prolongée sur les colles"],
      ["Édredon en plumes", "Lavage selon l’étiquette ou tri", "Un rangement sous plastique étanche"],
      ["Tenture ou ciel de lit", "Traitement sur place, tissu tendu", "Un décrochage inutile"],
    ] },
    { t: "p", x: "Avant de toucher une pièce de famille, le technicien essaie la méthode **sur un endroit caché**. S’il existe un doute sur une teinture ou une couture, il s’arrête et vous oriente vers un restaurateur de textiles. Nous préférons perdre une prestation que d’abîmer un souvenir." },

    { t: "p", x: "Pour les objets que vous gardez vous-même en état, une règle simple : **l’air avant l’eau**. Une descente de lit se suspend à l’ombre, sur une barre, et se tapote par l’envers. Un coussin déhoussable passe en machine pendant que son garnissage prend l’air. Un matelas à capitons s’aspire bouton par bouton, car la poussière se loge dans chaque creux. Évitez la terre de Sommières et les poudres parfumées, qui ajoutent des particules à celles que vous cherchez à retirer." },

    { t: "h3", x: "Que valent les remèdes de famille contre les acariens ?" },
    { t: "p", x: "Chaque maison a les siens, et tous ne se valent pas. Triés rapidement, cela donne :" },
    { t: "ul", items: [
      "**Battre les tapis dehors** : utile, si vous les brossez aussi à l’envers et si la personne sensible reste à l’intérieur.",
      "**Mettre l’oreiller au soleil** : la surface sèche, le cœur beaucoup moins. C’est un complément au lavage.",
      "**Le bicarbonate sur le matelas** : il atténue une odeur, mais il ne remplace pas l’aspiration et peut rester coincé dans la toile.",
      "**Les huiles essentielles** : à écarter de la chambre d’une personne asthmatique ou d’un jeune enfant, car elles peuvent irriter.",
      "**Le lit ouvert le matin** : gratuit et recommandé par Santé.fr, qui conseille de laisser la literie s’aérer toute la journée.",
    ] },
    { t: "p", x: "Santé.fr ajoute un repère peu connu pour les pièces peu occupées : 17 °C suffisent, de jour comme de nuit. Une chambre d’amis n’a donc pas à être surchauffée avant une visite, seulement tempérée, sèche et propre." },

    { t: "h2", x: "Une visite type : deux heures dans une maison à deux étages" },
    { t: "p", x: "Disons-le tout de suite, deux heures est un exemple, pas une promesse : tout dépend du nombre de lits. Nous commençons par la chambre où la gêne s’est déclarée. Le lit est défait, le matelas dressé, le sommier inspecté à la lampe. Vient l’aspiration, puis la chaleur ou le froid. Le technicien passe ensuite dans les pièces de réception, sans déplacer un meuble lourd s’il risque de marquer un parquet ciré." },
    { t: "p", x: "Il termine par **la pièce la plus humide**, relève le taux affiché et vous montre d’où vient l’air. Vous recevez une fiche avec trois colonnes : garder, laver, remplacer. L’attestation est remise le jour même. Notre page [traitement anti-acariens](/services/acariens) complète cette description avec les étapes communes à toutes les interventions." },

    { t: "h3", x: "Acaricide ou non : la question à poser à votre société de désinsectisation" },
    { t: "p", x: "Demandez simplement : « que restera-t-il sur le tissu ce soir ? ». Avec la vapeur et la neige carbonique, la réponse est : rien. Avec un acaricide, il reste une substance active, utile dans certains cas, mais qui impose un délai et des précautions. Nous le gardons pour les moquettes épaisses et les grandes surfaces, jamais pour un berceau ni pour un tissu ancien. Un exterminateur sérieux doit accepter d’en parler avant d’ouvrir son pulvérisateur." },

    { t: "h2", x: "Les petits-enfants arrivent ce soir : l’urgence en quatre gestes" },
    { t: "ol", items: [
      "Ouvrez la chambre dès maintenant, fenêtre et porte, pendant dix minutes, puis chauffez doucement.",
      "Retirez tout ce qui sort de l’armoire sans avoir été lavé cette année : couvre-lit, coussins, édredon.",
      "Aspirez le matelas lentement, puis recouvrez-le d’une alèse propre et de draps lavés à chaud.",
      "Laissez les peluches anciennes sur une étagère, loin de l’oreiller.",
    ] },
    { t: "p", x: "Ensuite, appelez-nous. Nous répondons en 5 minutes, la nuit comme le week-end, au même prix. Un enfant qui peine à respirer n’attend pas le technicien : composez le 15." },

    { t: "h2", x: "Location saisonnière, maison de retraite, cabinet : les demandes des professionnels" },
    { t: "p", x: "Une chambre louée quelques nuits change de dormeur sans changer de matelas. Le propriétaire a intérêt à prévoir un entretien **hors saison**, avec housse intégrale et date inscrite dans son carnet. Dans une résidence pour personnes âgées, on procède chambre par chambre, pendant le repas ou l’animation, sans produit. Un cabinet paramédical fera traiter ses fauteuils d’attente. Pour ces lieux, nous établissons un devis et pouvons fixer un rythme trimestriel." },

    { t: "h2", x: "Calendrier d’une chambre d’amis, d’une visite à l’autre" },
    { t: "p", x: "**La semaine qui suit le départ des invités** : lavez, séchez complètement, ne refaites pas le lit. **Chaque mois** : ouvrez la pièce dix minutes, dites-vous que c’est le jour des plantes. **À l’entrée de l’hiver** : laissez un chauffage léger, écartez le lit du mur extérieur. **Dix jours avant les vacances** : aspirez, vérifiez la housse, faites venir un technicien si la literie a passé l’année sans soin." },
    { t: "p", x: "Trois causes de retour à surveiller : une literie de secours rachetée d’occasion, un humidificateur oublié en marche, un matelas rangé debout contre un mur de cave. Pour l’ordre des gestes face à l’humidité, lisez [acariens et humidité dans la maison](/blog/acariens-humidite-maison). La rive d’en face a ses propres sous-sols : voyez [acariens à Champigny-sur-Marne](/acariens/champigny-sur-marne)." },
  ],
  faq: [
    { q: "Une maison inondée par le passé garde-t-elle davantage d’acariens ?", a: "Pas du seul fait de son histoire. Une crue ancienne ne laisse pas d’acariens dans les murs. Elle peut en revanche avoir abîmé un enduit ou un plancher qui, depuis, sèche mal. Le technicien regarde donc l’état actuel : traces de sel en bas des murs, bois qui sonne creux, air lourd dans la cave. Si ces signes existent, un professionnel du bâtiment doit passer avant nous." },
    { q: "Que faire des vieux matelas en laine de mes grands-parents ?", a: "Posez-vous d’abord la question de l’usage. S’il ne sert plus, donnez-lui une fin de vie en déchetterie plutôt qu’une place au grenier, où il attire aussi les larves mangeuses de laine. Si vous y tenez, un matelassier peut l’ouvrir, trier la laine et refaire la toile. Un simple traitement de surface n’atteint pas toute l’épaisseur d’une laine tassée depuis des décennies." },
    { q: "Ma véranda sert de chambre l’été : est-ce une bonne idée ?", a: "Pour quelques nuits, oui, à condition de sortir la literie le jour. Sous un toit vitré, la température grimpe, puis la buée revient à l’aube. Un matelas laissé en place subit ce cycle quotidien. Préférez un lit de camp ou un matelas fin que l’on range au sec, et des draps lavés chaque semaine. Évitez d’y laisser à demeure un canapé convertible en tissu." },
    { q: "Combien de chambres pouvez-vous traiter en un passage ?", a: "Tout dépend de leur contenu. Une pièce avec un lit et un sol dur avance vite ; une autre avec banquette, tapis, voilages et cinquante peluches demande bien plus de soin. Envoyez une photo de chaque pièce, prise depuis la porte : nous regroupons ce qui peut l’être et proposons une seconde visite si la qualité du travail devait en souffrir. Le prix global est écrit avant le début." },
    { q: "Les housses intégrales conviennent-elles à un lit ancien aux dimensions inhabituelles ?", a: "Les formats courants ne vont pas toujours sur un lit de coin ou un lit d’alcôve. Mesurez longueur, largeur et épaisseur, puis cherchez un modèle sur mesure : ce qui compte est la fermeture sur les six faces. Une housse trop grande forme des plis bruyants, une trop petite se déchire. En attendant, une alèse lavable à haute température protège au moins le dessus." },
    { q: "Peut-on ranger les couvertures au grenier sans créer un nid à acariens ?", a: "Oui, si elles sont propres, parfaitement sèches et placées dans une boîte qui ferme. Le pire choix est le carton ouvert contre la toiture. Notez la date sur l’étiquette et relavez avant usage. Pour des couvertures en laine, une boîte hermétique protège en plus des larves d’anthrènes et de mites. Un placard de couloir, à température plus stable, reste préférable aux combles." },
    { q: "Mon parquet ciré supporte-t-il votre intervention ?", a: "Le technicien ne passe pas de vapeur sur une cire : la chaleur la marquerait. Autour du lit, il se contente d’aspirer et d’essuyer. Il pose des protections sous les appareils et transporte les tapis au lieu de les traîner. Signalez les lames fragiles ou les marches qui bougent. Un parquet entretenu est d’ailleurs un bon allié, car la poussière s’y voit et s’y ramasse facilement." },
    { q: "Nous partons trois semaines en août : faut-il chauffer, aérer ou tout fermer ?", a: "Ne chauffez pas, évidemment. Lavez les draps avant le départ et laissez les lits nus. Fermez les volets côté soleil, mais ne bouchez ni ventilation ni soupirail. Si un proche passe arroser, demandez-lui d’ouvrir en grand tôt le matin pendant dix minutes. Coupez l’eau pour éviter une fuite. Au retour, aspirez avant de remettre la literie : la poussière s’est déposée partout." },
    { q: "Votre camionnette sera-t-elle garée devant chez moi avec un gros logo ?", a: "Pas si vous préférez la discrétion. Demandez un véhicule banalisé au moment de la réservation, sans frais. Le technicien se présente en tenue sobre et range son matériel dans des caisses fermées. Dans les rues étroites proches du chemin de halage ou les jours de marché, indiquez-nous un endroit où stationner. Cela facilite aussi le transport du générateur de vapeur jusqu’à l’étage." },
    { q: "Un traitement avant une naissance chez mes enfants est-il utile dans ma propre maison ?", a: "Cela peut l’être si le bébé viendra dormir chez vous. Rien d’obligatoire : une pièce sobre, un sol lavable et une literie récente font déjà l’essentiel. Faites plutôt traiter les textiles que l’on ne peut pas passer en machine, comme le fauteuil où l’on donnera le biberon. La vapeur sèche et le froid ne laissent pas de produit, et nous vous conseillons d’aérer quelques jours ensuite." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Santé.fr, limiter la présence d’acariens dans son logement", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.ca.uky.edu/ef646" },
    { label: "Wikipédia, Saint-Maur-des-Fossés (logement, crue de 1910, quartiers)", url: "https://fr.wikipedia.org/wiki/Saint-Maur-des-Foss%C3%A9s" },
  ],
}

export default fiche
