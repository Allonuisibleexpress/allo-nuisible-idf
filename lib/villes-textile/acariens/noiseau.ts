import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un traitement anti-acariens agit sur les textiles où l’on reste allongé ou assis : lits, canapé, tapis. Le ménage de surface ne suffit pas, car ces animaux vivent dans l’épaisseur des fibres.",
    "Vapeur sèche, cryogénie ou, pour une moquette étendue, acaricide professionnel : le choix se fait après un relevé d’humidité pièce par pièce.",
    "Prix dès 120 € TTC pour une chambre, devis gratuit, garantie 1 an et aucune majoration le samedi ou le dimanche.",
    "À Noiseau, 45,3 % des résidences principales ont cinq pièces ou plus : nous établissons un ordre de priorité au lieu de traiter toute la maison par réflexe.",
    "Un week-end bien organisé, avant notre venue, fait déjà une bonne partie du travail : le programme est plus bas.",
  ],
  blocs: [
    { t: "h2", x: "Vendredi soir : faites la carte des textiles de la maison" },
    { t: "p", x: "Avant de laver ou d’acheter quoi que ce soit, comptez. À Noiseau, une maison occupée comme résidence principale a en moyenne **5,1 pièces** (Insee, 2023). Prenez une feuille, dessinez les niveaux et notez chaque élément rembourré, puis le nombre d’heures que quelqu’un y passe. Un matelas utilisé huit heures par nuit pèse bien plus qu’un tapis d’entrée que l’on traverse en trois secondes." },
    { t: "p", x: "Ce calcul suit la biologie. Les acariens sont les plus nombreux là où la peau tombe et où le corps transpire, explique l’université du Kentucky : lits, sièges très rembourrés et moquette juste autour. Un gramme de poussière peut en contenir **des milliers**. Le salon d’apparat, lui, peut attendre." },
    { t: "table", head: ["Élément", "Heures d’usage", "Priorité", "Geste du week-end"], rows: [
      ["Matelas du couple", "Toute la nuit", "Haute", "Mettre à nu, aspirer, aérer"],
      ["Lit d’enfant", "Toute la nuit", "Haute", "Réduire à une peluche"],
      ["Canapé du soir", "Chaque soirée", "Haute", "Aspirer sous les coussins"],
      ["Panier du chien", "Toute la journée", "Moyenne", "Laver la housse à 60 °C"],
      ["Lit de la chambre d’amis", "Quelques nuits par an", "Moyenne", "Ouvrir et vérifier l’odeur"],
      ["Tapis du couloir", "Passage seulement", "Basse", "Secouer dehors"],
    ] },

    { t: "h2", x: "Samedi matin : lavez dans le bon ordre, du lit vers le salon" },
    { t: "p", x: "Commencez par ce qui touche le visage. Taies, draps et housses de couette passent à **60 °C**, la température conseillée par l’Assurance maladie. Pendant que la machine tourne, laissez les matelas nus, relevés contre le mur si vous le pouvez, fenêtre ouverte. Un sommier à lattes posé sur un tapis mérite qu’on déplace le tapis : la poussière y tombe toute l’année sans jamais être aspirée." },
    { t: "p", x: "Un jardin est un atout. Par temps sec, couettes et oreillers y sèchent mieux que dans la buanderie. Une réserve toutefois au printemps : si quelqu’un réagit aussi aux pollens, faites sécher à l’intérieur, dans une pièce ventilée où l’on ne dort pas." },
    { t: "p", x: "Pour l’aspirateur, soyez réaliste. L’université du Kentucky rappelle qu’il retire de la poussière et des squames, mais seulement **une petite part des acariens**, accrochés aux fibres. Il prépare donc le terrain à la vapeur, sans la remplacer. Et la personne allergique ne devrait ni le passer ni rester dans la pièce." },

    { t: "h2", x: "Samedi après-midi : cherchez l’humidité, du sous-sol au toit" },
    { t: "p", x: "Un hygromètre suffit, à déplacer toutes les heures. La plupart des logements de Noiseau datent de 1971 à 2005 : selon le modèle, vous aurez un garage accolé, un vide sanitaire, un sous-sol, un étage mansardé. Chacun a son point faible." },
    { t: "ul", items: [
      "**Garage communicant** : porte laissée ouverte, linge ou bois humide, air froid qui remonte vers le couloir.",
      "**Vide sanitaire** : grilles bouchées par des feuilles ou de la terre, plancher frais au-dessus.",
      "**Salle d’eau sans fenêtre** : bouche grasse ou débranchée, porte ouverte après la douche.",
      "**Chambre côté nord** : armoire collée au mur extérieur, taches grises derrière.",
      "**Étage** : volets clos la journée, pièce surchauffée en été, jamais rafraîchie le matin.",
    ] },
    { t: "p", x: "Au-dessus de 60 % pendant plusieurs jours, la priorité est l’air. En dessous de 50 %, l’acarien se déshydrate et survit mal. Notre article sur le [bon taux d’humidité contre les acariens](/blog/acariens-humidite-maison) explique comment lire l’appareil et quand déshumidifier." },

    { t: "h2", x: "Pied-à-terre de 1920, pavillon de 1980, résidence de 2010 : trois diagnostics" },
    { t: "p", x: "Les plus anciens lotissements, le long de la route départementale 136, sont nés comme de modestes maisons de campagne. Agrandies au fil du temps, elles juxtaposent des murs de générations différentes. Le technicien s’arrête à la jonction entre l’ancien et le neuf : c’est là qu’une paroi froide peut faire condenser l’air derrière une tête de lit ou une commode." },
    { t: "p", x: "Le parc construit entre 1971 et 1990 (**37,5 %** des résidences principales) appelle une autre question : les fenêtres ont-elles été changées, et par quoi l’air entre-t-il depuis ? Si la réponse est « par rien », la vapeur des dormeurs reste dans l’étage. Une entrée d’air ajoutée dans la menuiserie vaut alors un investissement plus durable qu’un deuxième passage de machine." },
    { t: "p", x: "Dans les résidences achevées après 2006 (13 %), la ventilation existe, mais on la bouche parfois à cause du bruit ou du courant d’air. Un bout d’adhésif sur la grille suffit à changer le climat d’une chambre. Ici, la visite commence par un tournevis et un chiffon, puis seulement par le matelas. Ces trois cas mènent au même traitement, mais pas aux mêmes conseils de sortie, que vous recevez par écrit." },

    { t: "h2", x: "Dimanche : décidez ce qui se traite, se protège ou se remplace" },
    { t: "p", x: "Posez-vous une question par objet : peut-on le laver ? Si oui, lavez-le. Sinon, tient-il encore la route ? Un matelas ferme, sans auréole ni creux, se traite puis s’enferme dans une housse intégrale. Un matelas affaissé ou taché d’humidité mérite d’être remplacé, et une housse posée dessus n’y fera rien." },
    { t: "p", x: "Dans la commune, **57,8 % des ménages** occupent leur logement depuis dix ans ou plus. On garde volontiers le même canapé pendant ce temps-là. Regardez la date sur l’étiquette sous l’assise : elle surprend presque toujours. Pour aller plus loin sur le couchage, lisez [comment reconnaître un matelas saturé](/blog/acariens-matelas)." },

    { t: "h2", x: "Le jour du rendez-vous : ce que fait le technicien dans une maison à étage" },
    { t: "p", x: "Il monte d’abord. On travaille du haut vers le bas pour que les poussières déplacées soient reprises à la fin, au rez-de-chaussée. À chaque niveau, notre **société de désinsectisation** répète trois actions, avec un matériel qui change de main selon le textile." },
    { t: "h3", x: "Aspirer, puis chauffer" },
    { t: "p", x: "L’embout étroit suit les passepoils du matelas, la jonction du sommier et les plis des rideaux. La vapeur sèche arrive derrière, à quelques centimètres par seconde : trop rapide, elle ne chauffe que la surface. Un sommier tapissier se traite aussi par-dessous, là où le voile noir retient les squames." },
    { t: "h3", x: "Refroidir ce qui ne supporte pas la chaleur" },
    { t: "p", x: "Fauteuil en velours de soie, coussin garni de mousse à mémoire de forme, tapis noué à la main : la neige carbonique saisit les acariens au contact, sans mouiller ni laisser de dépôt. Le technicien teste un coin caché avant de traiter la partie visible." },
    { t: "h3", x: "Pulvériser, seulement si la moquette court partout" },
    { t: "p", x: "Quand l’étage entier est moquetté, un **acaricide professionnel** peut compléter le passage. Il est appliqué par une personne titulaire du Certibiocide, sur les zones notées au devis, avec un délai avant de remarcher pieds nus. Dans une chambre parquetée, nous n’en voyons pas l’intérêt." },

    { t: "h2", x: "Urgence à Noiseau : quand appeler sans attendre le week-end ?" },
    { t: "p", x: "Une détresse respiratoire se règle avec le 15, jamais avec un **exterminateur**. Appelez-nous vite, en revanche, si une chambre doit accueillir un nourrisson, un convalescent ou un enfant asthmatique dans les jours qui viennent, ou après un dégât des eaux qui a trempé un tapis. Dites-nous la date limite : la réponse arrive en 5 minutes au 07 68 07 72 19, et le créneau se cale en fonction." },
    { t: "p", x: "En attendant, faites dormir la personne gênée dans la pièce la plus nue de la maison. Un matelas récent sur un sol lisse, sans rideau épais ni bibliothèque, vaut mieux qu’une grande chambre meublée." },

    { t: "h2", x: "École, ferme, bureaux : les locaux de Noiseau aussi ont des textiles" },
    { t: "p", x: "Coin lecture d’une classe maternelle, tapis de motricité, canapé d’une salle du personnel, fauteuils d’un cabinet : ces textiles servent à beaucoup de monde et se lavent rarement. Nous proposons un passage le mercredi ou pendant les vacances scolaires, sur devis, avec un compte rendu par salle. Pour une structure qui accueille des enfants, nous privilégions la vapeur et le froid, puis aidons à trier : un coussin déhoussable remplace avantageusement un pouf impossible à laver." },

    { t: "h2", x: "Les quatre vérifications qui évitent de recommencer" },
    { t: "ol", items: [
      "**À quinze jours** : les housses sont-elles bien fermées, curseur au bout ? Une ouverture de deux centimètres suffit à annuler leur rôle.",
      "**À la Toussaint** : avant de chauffer, dégagez les radiateurs et contrôlez les bouches d’extraction.",
      "**En février** : relevez l’hygromètre trois matins de suite, c’est le mois où l’on ouvre le moins.",
      "**À la rentrée** : lavez les couettes d’hiver avant de les ressortir, et non après la première nuit.",
    ] },
    { t: "p", x: "Un retour de la gêne ne signifie pas toujours un échec : un matelas d’appoint rapporté du garage ou un tapis offert peuvent rouvrir le dossier. La garantie de 1 an couvre notre travail, et le [service anti-acariens](/services/acariens) en décrit les étapes. Des rongeurs dans le même garage ? Voyez la [dératisation à Noiseau](/deratisation/noiseau). Même démarche chez vos voisins, avec la page [acariens à Ormesson-sur-Marne](/acariens/ormesson-sur-marne)." },
  ],
  faq: [
    { q: "Faut-il traiter les cinq pièces de notre maison de Noiseau d’un coup ?", a: "Rarement. Nous commençons par les pièces où l’on dort et par le canapé du quotidien, qui concentrent l’essentiel des acariens. Un bureau au sol dur ou une salle à manger n’ont pas besoin de vapeur. Le devis distingue les pièces utiles des pièces facultatives, et vous choisissez. Vous pouvez aussi étaler en deux visites." },
    { q: "Notre chien dort au pied du lit : cela augmente-t-il les acariens ?", a: "Oui, à sa manière. Un animal perd lui aussi des squames, qui s’ajoutent aux nôtres et nourrissent les acariens de la literie. Donnez-lui un couchage déhoussable, lavé à 60 °C chaque semaine, hors de la chambre de la personne sensible. Les poils provoquent parfois leur propre allergie : le médecin peut faire tester les deux séparément." },
    { q: "Notre pavillon a une chaudière à air pulsé : diffuse-t-elle les acariens ?", a: "Elle ne les transporte pas vraiment vivants, mais l’air soufflé soulève la poussière déposée dans les gaines et sur les grilles. Faites nettoyer le réseau et changer le filtre selon la notice de l’appareil. Lors de la visite, le technicien regarde les bouches des chambres et vous indique si un encrassement visible justifie l’appel à un chauffagiste." },
    { q: "Une véranda transformée en chambre à Noiseau est-elle un bon choix pour un allergique ?", a: "Pas idéale. Très chaude l’après-midi, froide la nuit, elle condense facilement sur ses vitrages, et la literie prend cette humidité. Si vous n’avez pas d’autre solution, choisissez un lit à lattes hautes, un matelas sous housse intégrale, aucun tapis, et ouvrez largement chaque matin. Un hygromètre laissé sur place tranchera la question en une semaine." },
    { q: "Pouvez-vous venir un dimanche sans supplément ?", a: "Oui. Le tarif reste identique sept jours sur sept, soirs et jours fériés compris. Beaucoup de familles préfèrent le week-end pour déplacer les meubles à deux et faire tourner les machines pendant l’intervention. Précisez simplement si un nouveau-né ou une personne fragile est présent : nous réglons l’ordre des pièces pour qu’il lui reste toujours un endroit calme." },
    { q: "Les mares du bois Notre-Dame rendent-elles l’air de ma maison plus humide ?", a: "Très peu, au quotidien. L’eau qui compte pour les acariens vient surtout de l’intérieur : douches, cuisine, linge, respiration des dormeurs. Une maison en lisière peut en revanche recevoir moins de soleil et sécher plus lentement après la pluie. Mesurez avant d’accuser le bois : si l’air dehors et dedans affiche la même valeur, c’est votre ventilation qui manque." },
    { q: "Vaut-il mieux un parquet ou une moquette rase dans une chambre d’enfant ?", a: "Le parquet, le lino ou le carrelage, car une serpillière humide suffit à les remettre à zéro. Si la moquette doit rester, prenez un poil court et prévoyez un passage de vapeur chaque année. Évitez le compromis du grand tapis épais posé sur un sol dur : il cumule les défauts des deux, et la poussière s’accumule dessous." },
    { q: "Combien de couettes et d’oreillers faut-il prévoir le jour de votre passage ?", a: "Un jeu complet de rechange par lit occupé, déjà lavé et bien sec. Après la vapeur, la surface du matelas doit finir de sécher à l’air avant d’être recouverte. Si vous manquez de linge, commencez les machines la veille. Gardez aussi les housses intégrales neuves dans leur emballage : nous vous aidons à les poser une fois le matelas prêt." },
    { q: "Un humidificateur est conseillé pour mon bébé enrhumé : est-ce contradictoire ?", a: "Pour les acariens, oui, si l’appareil tourne en continu. Demandez au pédiatre combien de temps l’utiliser, et surveillez l’hygromètre : au-delà de 60 %, coupez-le et ouvrez. Pensez à vider et nettoyer la cuve tous les jours. En dehors de cette période, une chambre fraîche et aérée convient mieux qu’une chambre chaude et vaporeuse." },
    { q: "Que devient le contenu de l’aspirateur après l’intervention ?", a: "Le nôtre repart avec nous, sac fermé. Pour le vôtre, retirez le sac dehors, glissez-le dans un second sachet noué et jetez-le avec les ordures ménagères. Un appareil sans sac se vide à l’extérieur, bac tenu loin du visage, puis se rince si la notice le permet. Confiez cette tâche à quelqu’un qui n’est pas allergique." },
  ],
  sources: [
    { label: "Insee, dossier complet, commune de Noiseau (94053), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94053" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Assurance maladie, Vivre avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
  ],
}

export default x
