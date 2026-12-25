import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Tapis noué, fourrure, piano, fauteuil en crin : les larves d’anthrènes s’attaquent aux objets que l’on garde longtemps et que l’on déplace peu.",
    "À Saint-Maur-des-Fossés, nous examinons chaque pièce de famille avant de choisir entre aspiration, froid, chaleur ou application localisée dans la pièce.",
    "Le devis est gratuit et le premier niveau de prix est dès 120 € TTC.",
    "Nous garantissons le traitement 1 an, attestation à l’appui.",
    "Avec un tiers de maisons, la ville compte beaucoup de greniers et de pièces de réserve : ce sont eux qui demandent la visite la plus attentive.",
  ],
  blocs: [
    { t: "h2", x: "Le tapis de grand-mère, le piano, le manteau de fourrure : ce que les anthrènes visent en premier" },
    { t: "p", x: "Une larve ne connaît pas la valeur des choses. Elle cherche une fibre animale, de l’ombre et la paix. Or c’est exactement ce qu’offre un héritage : on l’aime trop pour le donner, on l’utilise trop peu pour le remuer. Prenons donc les objets **un par un**, comme le fait notre technicien lorsqu’il entre dans un salon de La Varenne ou d’Adamville." },
    { t: "table", head: ["Objet", "Où regarder", "Traitement envisagé"], rows: [
      ["Tapis en laine", "Envers, franges, zone sous le buffet", "Aspiration double face, puis froid ou vapeur"],
      ["Piano", "Feutres et marteaux", "Aspiration externe, accordeur pour l’intérieur"],
      ["Fourrure, étole, toque", "Peau visible à la base des poils", "Froid contrôlé ou fourreur"],
      ["Fauteuil garni de crin", "Toile de fond, dessous des sangles", "Ouverture de la toile, avis du tapissier"],
      ["Tapisserie murale", "Doublure et bord inférieur", "Dépoussiérage doux, restaurateur"],
      ["Trophée ou oiseau naturalisé", "Socle, pattes, base des plumes", "Isolement, puis spécialiste"],
      ["Édredon ancien", "Coutures et angles", "Lavage si possible, sinon tri"],
    ] },
    { t: "p", x: "Le piano surprend toujours. L’université de Californie signale pourtant que ses feutres peuvent être rongés au point de modifier le son et la mécanique. Si une note devient sourde ou claque, regardez sous le couvercle avec une lampe, sans rien toucher, et appelez votre technicien piano." },

    { t: "h2", x: "Vider une maison de famille sans déménager les anthrènes" },
    { t: "p", x: "Une succession, une vente, un départ en résidence : en quelques week-ends, le contenu d’une maison se répartit entre trois ou quatre foyers. C’est ainsi qu’un foyer unique devient **plusieurs foyers éloignés**. Avant de partager, instaurez une règle : rien ne quitte la maison sans avoir été ouvert, secoué dehors et regardé à la lumière du jour." },
    { t: "ol", items: [
      "Choisissez une pièce vide au sol dur et décrétez-la « zone propre ».",
      "Examinez les textiles un par un, en commençant par les plus récents.",
      "Mettez en sac fermé tout ce qui présente une mue ou une zone râpée.",
      "Notez le nom du destinataire et la pièce d’origine sur chaque sac.",
      "Faites traiter les lots suspects en une seule fois, avant le partage.",
    ] },
    { t: "p", x: "Ce tri évite des disputes et des frais. Il révèle aussi l’armoire ou le tapis d’où tout est parti, ce qui raccourcit la visite." },

    { t: "h2", x: "Maison à étages, immeuble près de la gare, villa de bord de Marne : où loge la larve ?" },
    { t: "p", x: "Dans une maison à étages, le grenier et la chambre inoccupée se disputent la première place. Dans un immeuble proche de l’une des quatre gares du RER A, c’est la **cave privative** qui sert de réserve à tapis. Sur les quais, les vérandas et bow-windows retiennent les insectes attirés par la lumière : leurs restes, coincés dans les rails, constituent une nourriture gratuite." },
    { t: "p", x: "L’humidité, en revanche, n’est pas la clé. Contrairement à l’acarien, l’anthrène s’accommode d’un air sec. Une belle maison saine, bien chauffée et bien rangée peut donc être touchée, sans que l’entretien soit en cause. Le sujet des chambres humides est traité à part, sur la page [acariens à Saint-Maur-des-Fossés](/acariens/saint-maur-des-fosses)." },

    { t: "h3", x: "L’armoire normande et la chambre d’amis" },
    { t: "p", x: "Une grande armoire repose sur des pieds, mais sa corniche et son fond touchent presque le mur. Personne ne la déplace. Des insectes morts se déposent dessus, des poils glissent derrière. Passez une lampe rasante sur le dessus, puis glissez un carton blanc sous le meuble pour récolter ce qui tombe. Dans la chambre d’amis, soulevez la couverture pliée au pied du lit : **c’est elle, plus que le matelas, qui offre de la laine** et des mois de calme." },

    { t: "h2", x: "Lire les dégâts : anthrène, mite ou simple usure ?" },
    { t: "p", x: "**L’usure** suit le passage : coudes, fessiers, milieu du tapis. **La mite** laisse souvent un fil soyeux et des trous éparpillés. **L’anthrène** préfère une zone cachée, qu’il broute en surface avant de percer. Sous un meuble, vous verrez apparaître la trame du tapis alors que la partie exposée reste intacte." },
    { t: "p", x: "Cherchez ensuite les dépouilles : elles ressemblent à de petites virgules brunes hérissées. Une brosse à dents propre et une feuille blanche suffisent pour en recueillir. Si votre lainage a des trous sans dépouille ni fil, comparez avec notre guide sur l’[origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention)." },

    { t: "h2", x: "Comment nous traitons un intérieur ancien" },
    { t: "p", x: "Nous arrivons avec des housses pour les chaussures et une couverture pour poser les objets. Le technicien demande la **liste de ce qui compte vraiment** pour vous : ces pièces-là seront vues en premier et ne seront manipulées qu’avec votre accord." },
    { t: "h3", x: "D’abord la pièce, ensuite l’objet" },
    { t: "p", x: "Rien ne sert d’assainir un fauteuil pour le reposer sur un parquet infesté. Les plinthes, les lames, le bas des boiseries et l’intérieur des radiateurs sont donc aspirés avant tout. Les rainures reçoivent, si besoin, une application très localisée. Le parquet ciré n’est ni mouillé ni chauffé." },
    { t: "h3", x: "Froid ou chaleur : une affaire de matière" },
    { t: "p", x: "La chaleur convient à une moquette ou à un tapis mécanique. Elle est déconseillée sur une teinture instable, une colle ancienne ou une peau. La neige carbonique offre alors une solution sèche, passée à distance réglée. Dans certains cas, la réponse honnête est « nous n’y touchons pas » : une tapisserie signée part chez un restaurateur textile, protégée dans un sac. La page [anthrènes : comment nous intervenons](/services/anthrenes) récapitule les techniques et leurs limites." },

    { t: "h3", x: "Ce que contient le devis" },
    { t: "p", x: "Il indique les pièces visitées, les objets concernés, la technique prévue et ceux qui sont confiés à un autre métier. Vous pouvez en retirer un élément. Un objet sans valeur, trop atteint, coûte parfois plus cher à sauver qu’à remplacer : nous vous le disons avant, pas après. Le véhicule peut rester discret si vous le demandez, et l’heure de passage s’adapte à celle du tapissier ou du restaurateur." },

    { t: "h2", x: "Urgence : le tapis du salon perd ses fibres et vous recevez demain" },
    { t: "p", x: "Aspirez-le sur l’endroit, sans brosse rotative, puis retournez un seul coin pour évaluer la situation. Si des larves sont visibles, enroulez-le, emballez-le et rangez-le debout dans une pièce fermée. Passez l’aspirateur sur le sol nu et le pied des meubles. Vos invités ne risquent aucune piqûre. **Évitez l’aérosol** : il peut tacher définitivement une laine teinte et n’atteint pas la base des nœuds." },
    { t: "p", x: "Téléphonez même tard : réponse en 5 minutes, sept jours sur sept, au tarif habituel. Si l’objet est précieux, joignez une photo de l’étiquette, de l’envers et de la partie abîmée." },

    { t: "h2", x: "Antiquaires, tapissiers, loueurs, musées : quand l’objet est aussi un métier" },
    { t: "p", x: "Pour un professionnel du meuble ancien, un lot infesté peut contaminer un stock entier. L’université du Kentucky recommande aux musées, marchands de tapis et artisans de contrôler régulièrement leurs pièces et d’utiliser des pièges collants. Nous transposons cette discipline à une boutique : **zone d’arrivée séparée**, inspection sous lampe, étiquette datée, puis entrée en magasin. Une entreprise de désinsectisation intervient sur les locaux, et le rapport montre à vos clients que le sujet est suivi. Les visites peuvent être ponctuelles ou trimestrielles, sur devis." },

    { t: "h3", x: "Hôtels, résidences pour seniors et salles de réception" },
    { t: "p", x: "Les rideaux épais, les bancs garnis et les tapis de couloir vieillissent ensemble, souvent sans fiche de suivi. Un tableau par étage, avec la date du dernier contrôle, suffit pour commencer. Dans une résidence, un habitant arrive avec son fauteuil et ses souvenirs ; une inspection courtoise à l’entrée évite un traitement gênant plus tard. Nous travaillons aux heures creuses et nous limitons l’accès à la pièce pendant le séchage." },

    { t: "h2", x: "Entretenir un patrimoine textile, saison après saison" },
    { t: "ul", items: [
      "**Au retour des beaux jours** : exposez brièvement les lainages à l’air, brossez cols et revers, vérifiez les vitres de la véranda.",
      "**Avant les vacances d’été** : fourrures et étoles nettoyées, puis confiées à un fourreur ou rangées sous housse fermée.",
      "**À la rentrée** : tournez les tapis d’un demi-tour et aspirez la surface restée sous les meubles.",
      "**En plein hiver** : jouez du piano, ouvrez les vitrines, asseyez-vous dans le fauteuil que personne n’utilise.",
    ] },
    { t: "p", x: "Le retour d’une infestation s’explique souvent par un objet « mis de côté » pendant le traitement et réinstallé sans contrôle. Il peut aussi venir de la toiture. Là, prudence : le nid d’un oiseau protégé **ne se retire pas sans autorisation**, même vide. Nous étanchons l’accès intérieur et vous indiquons la marche à suivre. Pour une maison où les oiseaux sont la piste principale, lisez la page [anthrènes à Champigny-sur-Marne](/anthrenes/champigny-sur-marne)." },
  ],
  faq: [
    { q: "Un tapis d’Orient mité garde-t-il sa valeur après traitement ?", a: "Le traitement stoppe les larves, il ne répare pas les nœuds disparus. Un restaurateur peut évaluer si une reprise est raisonnable et ce qu’elle change à la valeur. Photographiez l’état avant toute intervention, envers compris, et gardez notre rapport. Pour une assurance, relisez votre contrat : les dégâts d’insectes ne sont pas toujours couverts. Évitez de couper les franges ou de coller une pièce vous-même." },
    { q: "Dois-je prévenir l’acheteur d’une maison ou d’un meuble infesté ?", a: "La franchise évite les litiges. Pour un meuble vendu entre particuliers, signalez les traces et ce qui a été fait. Pour une maison, demandez conseil à votre notaire sur les informations à donner. Une attestation datée, qui indique les pièces traitées et la méthode, rassure un acquéreur bien plus qu’une phrase vague. Si l’infestation est limitée à un tapis que vous emportez, traitez-le avant le déménagement." },
    { q: "Peut-on traiter une fourrure à la maison ?", a: "Une inspection et un dépoussiérage doux, oui. Une fourrure ne se lave pas en machine et supporte mal la chaleur, qui dessèche la peau. Le froid est souvent utilisé, à condition de respecter la durée et l’emballage. Pour une pièce de valeur, le fourreur reste le bon interlocuteur ; certains proposent une conservation au froid. Nous nous chargeons alors du placard où elle était suspendue." },
    { q: "La naphtaline de l’armoire de mes parents est-elle une bonne solution ?", a: "Nous ne la conseillons pas. L’université du Kentucky précise que ces vapeurs ne sont efficaces qu’à forte concentration, dans un contenant bien fermé, et qu’un mauvais usage peut être dangereux. Dans une armoire qui s’ouvre, vous avez l’odeur sans l’effet. Aérez longuement, ne laissez pas les boules à portée d’un enfant et rapportez les restes en déchetterie. Une boîte hermétique avec du linge propre protège mieux." },
    { q: "Mon fauteuil est garni de crin de cheval : les larves peuvent-elles vivre à l’intérieur ?", a: "Oui, le crin est un poil, donc un aliment. Le problème est qu’un passage en surface n’atteint pas la garniture. Un tapissier peut soulever la toile de fond pour montrer ce qui s’y trouve. Selon l’état, il remplace le crin ou le nettoie. Notre rôle consiste à traiter le sol, les plinthes et les sièges voisins, afin que le fauteuil restauré retrouve une pièce saine." },
    { q: "Une vieille commode en bois peut-elle abriter des anthrènes ?", a: "Le bois lui-même ne les intéresse pas. Ils profitent plutôt du papier qui tapisse les tiroirs, d’une doublure de feutre ou de poils tombés derrière les coulisses. Sortez entièrement les tiroirs, retournez-les et aspirez le fond du meuble. Si vous voyez de petits trous ronds avec une poudre claire, l’insecte est différent et s’attaque au bois. Envoyez une photo avant d’acheter un produit." },
    { q: "Je garde des plumes de décoration et des chapeaux anciens : comment les conserver ?", a: "Placez-les dans une boîte rigide à couvercle ajusté, sur du papier de soie blanc non froissé. Une vitrine doit fermer avec un joint. Ajoutez un carton clair au fond : les débris y ressortent nettement. Une vérification tous les six mois suffit. Si une plume se casse à la base ou perd ses barbes, isolez la pièce immédiatement et contrôlez celles qui la touchaient." },
    { q: "Le Lido, le conservatoire ou un théâtre doivent-ils craindre ces insectes ?", a: "Toute salle avec velours, moquette ou costumes peut être exposée, sans que nous ayons d’information sur l’une d’elles en particulier. Un responsable a intérêt à vérifier les coulisses, les réserves et le dessous des gradins une fois par an. Les instruments à cordes et à vent rangés longtemps contiennent aussi des feutres et du crin. Une housse propre et un étui régulièrement ouvert limitent le risque." },
    { q: "Combien de pièces faut-il traiter dans une grande maison ?", a: "Rarement toutes. Le technicien visite chaque niveau, mais ne traite que les zones où il trouve des larves, des mues ou une réserve de nourriture. Un salon et une chambre peuvent suffire. Le devis sépare les pièces, ce qui vous permet de programmer le reste si nécessaire. Des pièges collants posés dans les autres chambres confirment ensuite, au fil des semaines, qu’elles sont restées indemnes." },
    { q: "Pouvez-vous intervenir avant le passage des déménageurs ?", a: "Oui, et c’est vivement conseillé pour les tapis, rideaux et sièges. Prévoyez au moins quelques jours de marge, afin que les textiles soient secs et emballés dans du neuf. N’utilisez pas de couvertures de déménagement douteuses. Dans la nouvelle maison, déballez les lainages en dernier, une fois les sols nettoyés. L’attestation peut être remise à la famille ou au garde-meuble qui accepte vos affaires." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.ca.uky.edu/ef601" },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: "https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites" },
    { label: "Wikipédia, Saint-Maur-des-Fossés (logement, gares)", url: "https://fr.wikipedia.org/wiki/Saint-Maur-des-Foss%C3%A9s" },
  ],
}

export default fiche
