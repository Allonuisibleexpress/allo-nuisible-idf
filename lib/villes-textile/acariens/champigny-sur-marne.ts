import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un acarien prospère là où l’air est tiède et chargé d’eau : dans une maison campinoise, la pièce en sous-sol se contrôle avant les chambres de l’étage.",
    "Nous retirons la poussière à l’aspirateur HEPA, puis nous chauffons les textiles à la vapeur sèche ; le froid de la cryogénie sert aux matières délicates.",
    "Comptez dès 120 € TTC pour une chambre, et un devis gratuit si toute la maison est concernée.",
    "La garantie est de 1 an, avec un rapport qui liste les pièces vues et les sources d’humidité repérées.",
    "Près d’un logement sur trois est une maison à Champigny-sur-Marne : on y raisonne niveau par niveau, de la cave au grenier.",
  ],
  blocs: [
    { t: "h2", x: "De la cave au grenier : où les acariens s’installent dans un pavillon campinois" },
    { t: "p", x: "Une maison n’a pas une humidité, elle en a une par étage. C’est pourquoi notre technicien, quand il arrive au Tremblay, à Cœuilly ou au Village Parisien, commence par **descendre**. La visite suit l’escalier, et chaque niveau reçoit sa mesure à l’hygromètre." },
    { t: "h3", x: "Niveau 0 : le sous-sol devenu chambre, bureau ou salle de jeux" },
    { t: "p", x: "Un lit d’appoint, un vieux canapé descendu du salon, un tapis posé sur une dalle froide : cette pièce cumule souvent les textiles les plus anciens et l’air le moins renouvelé. La fraîcheur du sol fait condenser la vapeur, et un tapis peut rester humide dessous tout en paraissant sec dessus. On le soulève **toujours**. Si la dalle est mouillée, le tapis ne revient pas en place, même traité." },
    { t: "h3", x: "Niveau 1 : le séjour et son canapé" },
    { t: "p", x: "C’est la pièce la plus occupée, donc celle qui reçoit le plus de peaux mortes après les lits. Une cheminée ou un poêle assèche l’air en hiver, une cuisine ouverte fait l’inverse. L’hygromètre tranche mieux que l’impression que l’on a en entrant." },
    { t: "h3", x: "Niveau 2 : les chambres sous la pente du toit" },
    { t: "p", x: "Sous les combles aménagés, l’été est chaud et les lits touchent parfois la cloison inclinée. Un rampant mal isolé peut se couvrir de gouttelettes au petit matin. Le technicien passe la main derrière la tête de lit et regarde l’état de la toile au dos du matelas." },

    { t: "h2", x: "Et dans les tours du Bois-l’Abbé ou des Mordacs ?" },
    { t: "p", x: "Là, tout se joue sur un seul plan, et l’ennemi change de nom : ce n’est plus le sol froid, c’est **l’air qui stagne**. La Tour Rodin, au centre du Bois-l’Abbé, date de 1968. Dans un immeuble de cette époque, on regarde si les grilles hautes et basses de la cuisine sont libres, si un meuble ne masque pas une bouche, et si la salle de bains rejette bien sa vapeur dans le conduit plutôt que dans le couloir." },
    { t: "p", x: "Les cités-jardins de l’entre-deux-guerres posent encore une autre question. Celle de Champigny a été construite de 1931 à 1936. Quand des murs anciens reçoivent un isolant ou des fenêtres neuves sans que l’aération suive, l’eau produite par les habitants reste dedans. Le traitement de la literie marche, mais il **ne tient pas** si personne ne s’occupe de ce point." },

    { t: "h2", x: "Quel niveau de votre maison traiter en premier ?" },
    { t: "table", head: ["Ce que vous constatez", "Où regarder", "Ce que nous proposons"], rows: [
      ["Nez pris après une soirée télé en bas", "Canapé et tapis du sous-sol", "Vapeur, puis contrôle de la dalle"],
      ["Éternuements au lever, à l’étage", "Matelas, oreiller, tête de lit", "Aspiration, vapeur, housse intégrale"],
      ["Odeur de renfermé dans une valise", "Placard contre un mur extérieur", "Tri, lavage à 60 °C, placard aéré"],
      ["Ados qui dorment sous les toits", "Matelas posé au sol, couette épaisse", "Sommier à lattes et traitement"],
      ["Chien qui dort sur le lit", "Plaid, couverture, bas de lit", "Lavage fréquent, vapeur sur le reste"],
    ] },
    { t: "p", x: "Le matelas posé à même le sol revient souvent chez les adolescents. Il ne respire pas par-dessous, et la transpiration s’y accumule. Des lattes sur pieds changent plus de choses que n’importe quel spray." },

    { t: "h2", x: "Sept jours d’hygromètre : le test qui désigne la bonne pièce" },
    { t: "p", x: "Un hygromètre se trouve dans tous les magasins de bricolage. Placez-le à la hauteur du matelas, loin du radiateur, et changez-le d’étage au fil de la semaine. Notez le chiffre au lever et au coucher. Voici comment lire votre relevé." },
    { t: "ul", items: [
      "**Entre 40 et 60 % partout** : l’humidité est dans la zone conseillée par ameli.fr. La literie, son âge et ses housses deviennent la priorité.",
      "**Plus de 60 % en bas seulement** : le sous-sol a sa propre cause, à traiter avant d’y remettre du tissu.",
      "**Un pic le matin dans une chambre** : trop de dormeurs, porte fermée, entrée d’air bouchée ou lit collé au mur.",
      "**Un pic en soirée dans toute la maison** : cuisine, douches et sèche-linge s’additionnent, l’extraction ne suit pas.",
    ] },
    { t: "p", x: "Gardez ce relevé : il nous sert à choisir entre chaleur et froid, et il vous servira **un mois après le passage** pour vérifier que la maison s’améliore. Si vous êtes locataire, il constitue aussi une pièce concrète à joindre à un courrier. Un chiffre daté pèse davantage qu’une phrase comme « c’est humide »." },
    { t: "p", x: "Ne vous fiez pas à une seule mesure. Une averse, un repas de famille ou une fenêtre ouverte suffisent à fausser le résultat d’un soir. C’est la répétition qui compte, et surtout l’écart entre deux étages : quand il est net, on sait où poser les efforts et l’argent." },

    { t: "h2", x: "Comment se déroule notre traitement chez vous" },
    { t: "p", x: "Vous appelez, vous décrivez la maison, vous envoyez deux ou trois photos. Le prix est donné avant le déplacement. Sur place, nous montons le matériel au niveau le plus haut et redescendons, pour ne pas ramener de poussière dans une pièce terminée." },
    { t: "ol", items: [
      "Aspiration de chaque matelas, des lattes et du dessous du lit, avec un filtre qui retient les particules fines.",
      "Passage de la vapeur sèche sur les deux faces, puis sur les oreillers que l’étiquette interdit de laver à chaud.",
      "Traitement par la neige carbonique des abat-jour en tissu, assises en velours et objets qui craignent la chaleur.",
      "Soulèvement des tapis, travail à l’endroit et à l’envers, contrôle du support.",
      "Bilan devant l’hygromètre, avec trois recommandations classées par ordre d’effet.",
    ] },
    { t: "p", x: "Le froid, nous le connaissons bien ici : nous avons traité à la cryogénie les lits d’un foyer d’enfants de Champigny-sur-Marne, contre des punaises. Le principe est le même sur les acariens : la neige carbonique refroidit le tissu, disparaît, et **aucun produit ne reste** là où l’on dort. Les autres techniques sont comparées sur la page [traitement des acariens en Île-de-France](/services/acariens)." },

    { t: "h3", x: "Faut-il un acaricide dans une maison entière ?" },
    { t: "p", x: "Rarement. L’université du Kentucky classe les produits acaricides parmi les mesures **secondaires**, loin derrière les housses, la réduction des textiles et la baisse de l’humidité. Nous suivons la même logique. Un technicien certifié peut en proposer un pour une grande moquette que vous ne pouvez pas déposer. Il vous indique alors combien de temps rester dehors et quelles surfaces ne pas toucher. En présence d’un jeune enfant, d’une femme enceinte ou d’un animal, la voie sans produit s’impose d’elle-même." },

    { t: "h2", x: "Des invités arrivent demain et la chambre du bas sent le renfermé : l’urgence version pavillon" },
    { t: "p", x: "Ne vaporisez pas de parfum : il masque l’odeur et irrite les voies respiratoires. Ouvrez la porte et la fenêtre, même petite, et créez un courant d’air avec le garage ou le jardin pendant un quart d’heure. Retirez le tapis. Remplacez la vieille couette par une couverture sortie du lave-linge. Si l’invité se sait allergique aux acariens, donnez-lui plutôt une pièce à l’étage, avec son propre oreiller." },
    { t: "p", x: "Notre équipe intervient 7j/7, y compris un jour férié et sans supplément. Pour une crise d’asthme, en revanche, il n’y a qu’un numéro : le 15." },

    { t: "h2", x: "Clubs, crèches, cabinets : les acariens dans les locaux collectifs de Champigny" },
    { t: "p", x: "Tapis de gymnastique, vestiaires, matelas de sieste, fauteuils d’attente : les associations et les petites structures ont peu de literie mais beaucoup de textiles partagés. L’ordre de passage est simple à retenir : ce que l’on touche avec le visage d’abord, le reste ensuite. Un responsable peut nous confier un traitement ponctuel avant la rentrée ou un contrat trimestriel, sur devis. Comme société de désinsectisation, nous remettons une attestation à chaque visite, à classer dans le registre d’entretien." },

    { t: "h2", x: "Printemps, été, automne, hiver : garder une maison peu accueillante" },
    { t: "p", x: "**Au printemps**, videz le sous-sol de ses textiles inutiles. **En été**, fermez-le aux heures lourdes : l’air chaud du jardin y dépose son eau, et c’est la nuit qu’il faut aérer. **En automne**, vérifiez les gouttières et le bas des murs avant les longues pluies. **En hiver**, chauffez un peu la pièce du bas même si personne n’y dort, au lieu de la laisser glacée puis de la surchauffer un samedi." },
    { t: "p", x: "Le retour des acariens a presque toujours une cause domestique : un déshumidificateur dont le bac plein arrête l’appareil, un sèche-linge qui rejette sa vapeur dans la buanderie, un matelas neuf resté sans housse. Notre guide [acariens dans le matelas](/blog/acariens-matelas) détaille l’entretien du lit. En face, sur l’autre rive, la page [acariens à Saint-Maur-des-Fossés](/acariens/saint-maur-des-fosses) parle des chambres d’amis. Si votre sous-sol abrite aussi des grattements nocturnes, consultez [souris à Champigny-sur-Marne](/souris/champigny-sur-marne)." },
  ],
  faq: [
    { q: "Un déshumidificateur au sous-sol suffit-il à régler le problème ?", a: "Il aide beaucoup si l’appareil est adapté à la pièce, vidé régulièrement et si les portes restent fermées pendant qu’il tourne. Mais il ne retire ni les acariens déjà logés dans le canapé, ni leurs déjections. Le bon ordre est donc : traiter les textiles, assécher l’air, surveiller l’hygromètre. Si le bac se remplit tous les jours sans que le taux baisse, une infiltration est à rechercher." },
    { q: "Puis-je installer la chambre de mon adolescent dans la cave aménagée ?", a: "Vérifiez d’abord que la pièce possède une vraie fenêtre, une ventilation et un chauffage régulier. Ensuite, laissez un hygromètre pendant deux semaines avant d’y mettre un lit. S’il dépasse souvent 60 %, la literie en souffrira. Prévoyez un sommier à lattes, un sol dur, peu de rideaux et une housse intégrale. Dans une location, demandez l’avis du propriétaire avant tout changement d’usage." },
    { q: "Les acariens du compost ou du potager sont-ils les mêmes ?", a: "Non. Un jardin abrite de nombreuses espèces d’acariens, utiles pour la plupart à la décomposition des végétaux. Celles de la poussière de maison vivent avec l’homme et se nourrissent de peaux mortes. Vous n’avez pas à traiter la terre ni le tas de feuilles. En revanche, retirez vos vêtements de jardinage à l’entrée : ils apportent des pollens et des poussières qui gênent aussi les personnes sensibles." },
    { q: "La maison est restée vide six mois : y a-t-il encore des acariens ?", a: "Probablement, surtout si elle était humide. Sans occupant, la nourriture se raréfie, mais les réserves contenues dans un matelas ou un tapis durent longtemps, et les allergènes déjà présents ne disparaissent pas avec les animaux. Avant d’emménager, aérez plusieurs jours, aspirez les sols et les plinthes, puis faites traiter les textiles conservés. Tout ce qui est taché de moisissure doit partir." },
    { q: "Traitez-vous une caravane ou un camping-car garé dans le jardin ?", a: "Oui, sur devis. Ces véhicules réunissent des matelas minces, des coussins en tissu et une condensation importante, surtout quand ils hivernent sous une bâche. Le traitement se fait à la vapeur sèche, coussins sortis et debout. Avant de fermer pour l’hiver, relevez les matelas, laissez les placards entrouverts et placez un absorbeur d’humidité, que vous viderez une fois par mois." },
    { q: "Mon voisin de palier a été traité : dois-je l’être aussi ?", a: "Pas pour cette raison. Contrairement aux cafards, l’acarien de la poussière ne passe pas d’un appartement à l’autre par les gaines pour chercher à manger. Chaque logement entretient sa propre population, selon ses textiles et son humidité. Un traitement chez vous se justifie si une personne est gênée ou si votre literie est ancienne. L’immeuble entier n’a pas à être traité." },
    { q: "Faut-il démonter le lit avant votre arrivée ?", a: "Non, sauf pour un lit coffre très chargé, à vider la veille. Le technicien soulève lui-même le matelas et contrôle les lattes. Dégagez un passage autour du lit et rangez les objets fragiles des tables de nuit. Pour un lit encastré sous une pente de toit, prévenez-nous : il faut parfois deux personnes pour dégager un matelas lourd et atteindre sa face cachée." },
    { q: "Peut-on traiter les coussins du salon de jardin en même temps ?", a: "Oui, s’ils sont secs. Le plus souvent, un lavage de la housse et un séchage au soleil suffisent, car ils sont peu occupés l’hiver. Le problème vient de leur rangement : empilés dans un abri humide, ils reviennent dans la maison avec une odeur et des taches. Rangez-les verticalement, dans une caisse ajourée, et ne les utilisez pas comme oreillers d’appoint pour les invités." },
    { q: "La vapeur risque-t-elle d’ajouter de l’humidité dans une pièce déjà humide ?", a: "Très peu, parce qu’il s’agit d’une vapeur sèche, à faible teneur en eau. Par précaution, le technicien travaille fenêtre entrouverte et peut préférer la cryogénie dans un sous-sol dont l’hygromètre affiche une valeur élevée. Il vous demandera de laisser le matelas relevé après son départ. Si l’air de la pièce ne permet aucun séchage, il vous le dira avant de commencer." },
    { q: "Exterminateur ou entreprise de nettoyage : lequel appeler pour un canapé d’angle ?", a: "Si le but est d’enlever des taches de café, un nettoyeur convient. Si quelqu’un éternue dès qu’il s’assied, choisissez une équipe qui aspire avec un filtre retenant les allergènes et travaille en profondeur, sans détremper la mousse. Demandez toujours le temps de séchage prévu : une assise restée mouillée pendant deux jours recrée les conditions que l’on cherchait à supprimer." },
  ],
  sources: [
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.ca.uky.edu/ef646" },
    { label: "Assurance maladie (ameli.fr), vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Wikipédia, Champigny-sur-Marne (habitat, quartiers, cité-jardin)", url: "https://fr.wikipedia.org/wiki/Champigny-sur-Marne" },
  ],
}

export default fiche
