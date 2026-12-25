import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Contre les acariens à Alfortville, nous assainissons matelas, canapés et tapis à la vapeur sèche ou par le froid, et nous mesurons l’humidité avant de commencer.",
    "Tarif de départ : 120 € TTC (dès 120 € pour une chambre), devis gratuit, garantie 1 an.",
    "Un acaricide n’est envisagé que si l’ensemble du logement est touché, jamais par réflexe.",
    "L’acarien de la poussière ne pique pas : il gêne par ses déjections, que l’on respire, et seul un médecin peut confirmer une allergie.",
    "Ce qui distingue la ville : une plaine basse entre deux rivières, classée entièrement en zone inondable, où l’étage du logement change la façon de s’y prendre.",
  ],
  blocs: [
    { t: "h2", x: "Rez-de-chaussée, troisième ou dernier étage : à Alfortville, les acariens ne profitent pas des mêmes failles" },
    { t: "p", x: "Le bon réflexe est de partir de votre étage. En bas, l’eau vient du sol et de l’ombre ; au milieu, elle vient des occupants ; tout en haut, c’est la chaleur qui domine. Or les acariens ont besoin des deux. D’après l’université du Kentucky, leur zone de confort se situe vers **70 à 80 % d’humidité** et autour de 24 à 27 °C, et ils survivent mal sous 50 %. Un même matelas n’évolue donc pas pareil au pied et au sommet d’un immeuble." },
    { t: "table", head: ["Niveau", "Ce qui favorise les acariens", "Ce que nous contrôlons en premier"], rows: [
      ["Rez-de-chaussée sur rue ou cour", "Volets souvent clos, sol froid, peu de soleil", "Bas des murs, dessous du lit, tapis posé sur carrelage"],
      ["Rez-de-jardin ou maison basse", "Remontées d’eau dans les murs anciens", "Plinthes, placard contre le mur extérieur"],
      ["Étages courants", "Douches, lessives et cuisson dans un petit volume", "Bouches d’extraction, étendoir, canapé-lit"],
      ["Derniers étages", "Chambre chaude, fenêtres fermées à cause du vent", "Réglage du chauffage, matelas, rideaux"],
    ] },
    { t: "p", x: "La commune est une plaine presque sans relief, enserrée par la Seine et la Marne. Les plans de prévention la classent en totalité en zone inondable, rappelle Wikipédia. Cela ne signifie pas que chaque logement est humide. Cela veut dire qu’un mur ancien, dans une petite maison de brique près des quais, mérite d’être **mesuré plutôt que deviné**." },

    { t: "h2", x: "Sept jours, un petit appareil : le test à faire avant de nous appeler" },
    { t: "p", x: "Un hygromètre répond à la question que tout le monde se pose : « est-ce la maison ou est-ce le lit ? ». Posez-le à hauteur d’oreiller, loin du radiateur, et notez deux chiffres par jour pendant une semaine, l’un au réveil, l’autre avant le dîner. Vous obtenez une courbe bien plus parlante qu’une impression. L’Assurance maladie donne la cible : **entre 40 et 60 %**." },
    { t: "ul", items: [
      "**Élevé le matin, normal le soir** : c’est votre respiration. Ouvrez au lever et laissez la porte de la chambre entrebâillée la nuit.",
      "**Élevé matin et soir** : la pièce ne sèche jamais. Cherchez l’étendoir, une bouche d’aération sale, une fuite.",
      "**Élevé après une forte pluie ou quand le fleuve est haut** : soupçonnez le bâtiment et prévenez le propriétaire.",
      "**Toujours sous 50 %** : l’air n’est pas en cause, le traitement de la literie et les housses suffiront sans doute.",
    ] },
    { t: "p", x: "Envoyez-nous ces relevés avec deux photos de la chambre : le devis sera plus juste. Les réglages pièce par pièce sont détaillés dans notre guide [acariens et taux d’humidité](/blog/acariens-humidite-maison)." },

    { t: "h2", x: "Acariens, moisissures, cafards : trois allergènes d’appartement que l’on confond" },
    { t: "p", x: "Éternuer chez soi ne désigne pas forcément les acariens. L’université du Kentucky rappelle que la poussière d’une maison contient aussi des **spores de moisissure**, des squames d’animaux et des débris d’insectes, surtout de blattes. Les acariens restent la cause la plus courante, mais se tromper de cible fait perdre des mois. Voici de quoi vous orienter avant d’en parler à un allergologue." },
    { t: "table", head: ["Suspect", "Indice dans le logement", "Première action"], rows: [
      ["Acariens", "Rien de visible, gêne au lit ou sur le canapé", "Housses, lessive chaude, traitement des textiles"],
      ["Moisissures", "Points noirs, odeur de cave, papier décollé", "Trouver l’eau, prévenir le bailleur"],
      ["Blattes", "Insectes la nuit en cuisine, petites crottes sombres", "Gel appât posé par un technicien"],
      ["Chat ou chien", "Gêne au contact de l’animal ou de son coussin", "Lui fermer la chambre"],
    ] },
    { t: "p", x: "Deux suspects peuvent cohabiter : un mur mouillé nourrit la moisissure et entretient l’humidité dont les acariens ont besoin. Si vous croisez des insectes bruns en allumant la cuisine, commencez par la page [cafards à Alfortville](/cafards/alfortville), car le matelas n’y est pour rien." },

    { t: "h2", x: "Dans une ville de locataires, qui s’occupe de quoi ?" },
    { t: "p", x: "En 2020, 30,6 % seulement des habitants étaient propriétaires, contre 44,8 % dans le département. La question du payeur revient donc vite. Le nettoyage du matelas et du canapé, qui vous appartiennent, reste à votre charge. La **panne d’extraction**, l’infiltration ou le mur mouillé relèvent du bailleur, qui doit fournir un logement décent. Écrivez-lui, datez, joignez les relevés d’humidité : c’est un argument concret, plus solide qu’une plainte générale." },
    { t: "h3", x: "Dans un immeuble en rénovation" },
    { t: "p", x: "Le Grand Ensemble et Chantereine connaissent de longs travaux. Un chantier voisin salit les rebords de fenêtre, mais cette poussière minérale ne nourrit pas les acariens : ils mangent des **peaux mortes**, humaines ou animales. Le vrai risque est ailleurs, car on garde les fenêtres closes pendant des semaines. Aérez avant l’ouverture du chantier et après sa fermeture, puis essuyez les appuis avec un chiffon humide." },

    { t: "h2", x: "Notre intervention dans un appartement alfortvillais" },
    { t: "p", x: "Nous partons de Saint-Maurice, à deux pas. Le technicien confirme d’abord les mesures, puis il compare la chambre avec une autre pièce. Cette différence guide tout le reste : si seule la chambre est humide, il cherche ce qui l’isole de la circulation d’air. Ensuite seulement, il sort la machine. Prévoyez que le lit soit accessible **sur trois côtés** et que le dessous soit vide." },
    { t: "h3", x: "La chambre" },
    { t: "p", x: "Aspiration lente avec filtre HEPA, puis buse de vapeur au contact du tissu, coutures et étiquettes comprises. Le sommier tapissier, avec son voile noir agrafé dessous, est ouvert au regard et traité aussi : c’est un réservoir que l’on ne nettoie jamais. L’Assurance maladie conseille d’ailleurs les **sommiers à lattes**. Si le vôtre est en fin de vie, c’est le premier achat à prévoir." },
    { t: "h3", x: "Le séjour qui sert aussi de chambre" },
    { t: "p", x: "Quand la famille grandit plus vite que le logement, le canapé devient un lit. Il cumule alors le jour et la nuit : miettes, plaids, transpiration, chat. Le technicien le déplie entièrement, passe la mécanique, la toile et le matelas intégré, souvent trop fin pour recevoir une housse classique. Un **surmatelas lavable** posé dessus chaque soir et rangé chaque matin règle une bonne partie du problème." },

    { t: "h3", x: "Avec ou sans produit : notre façon de trancher" },
    { t: "p", x: "Nous proposons sans produit par défaut. La chaleur de la vapeur et le froid de la neige carbonique agissent par contact et ne laissent aucun dépôt : cette option peut être dite écologique au sens strict, puisqu’**aucun biocide** n’est employé. La limite est claire, elle aussi. Une fois la machine éteinte, rien ne protège le tissu. C’est la housse, la lessive et l’air plus sec qui prennent le relais." },
    { t: "p", x: "L’acaricide professionnel répond à un autre cas : plusieurs pièces garnies de moquette, un logement resté fermé, un mobilier impossible à passer à la vapeur. Il se discute pièce par pièce, on ne l’applique ni sur les draps ni sur les jouets, et la pièce est aérée avant d’être réoccupée. Notre entreprise de désinsectisation vous dit quel produit est employé, et le rapport le mentionne. Les tarifs sont expliqués sur la page [prix d’un traitement acariens](/tarifs/acariens)." },

    { t: "h2", x: "Dégât des eaux, crise la nuit : les vraies urgences" },
    { t: "p", x: "Un tuyau a cédé et le matelas a pris l’eau ? Ne le séchez pas au radiateur dans une pièce fermée. Sortez-le, faites circuler l’air, et déclarez le sinistre. Un matelas **détrempé jusqu’au cœur** se jette ; un matelas mouillé en surface peut être séché puis traité. Des taches noires qui s’étendent indiquent des moisissures : c’est un autre problème, à régler avant les acariens." },
    { t: "p", x: "En cas de crise d’asthme, faites le 15 et suivez le plan donné par votre médecin : aucune désinsectisation ne remplace cela. Pour le logement, notre ligne est ouverte jour et nuit, 7j/7, avec une réponse en 5 minutes. Le tarif d’**urgence** n’existe pas chez nous, un samedi soir coûte autant qu’un mardi matin." },

    { t: "h2", x: "Crèches, écoles, salles de repos : les textiles partagés de la ville" },
    { t: "p", x: "Alfortville compte onze écoles maternelles et un festival annuel dédié à la petite enfance. Dortoirs, couchettes, coussins du coin lecture, tapis de motricité : ces textiles passent d’un enfant à l’autre. Pour une collectivité, le technicien établit une **liste des pièces textiles**, propose un passage pendant les vacances et laisse un rapport à classer. Voyez nos pages pour [les crèches](/professionnels/creches) et [les écoles](/professionnels/ecoles) ; le prix se fait sur devis." },

    { t: "h2", x: "Du premier soir au sixième mois : ce qui empêche les acariens de revenir" },
    { t: "p", x: "**Premier soir** : lit refait avec du linge lavé à 60 °C, housse fermée sur les six faces. **Premier mois** : reprenez l’hygromètre une semaine et comparez avec vos chiffres d’avant. **Troisième mois** : lavez les housses de coussins et le plaid du canapé, oubliés par tout le monde. **Sixième mois** : si la saison froide commence, dépoussiérez les grilles d’aération avant de rallumer le chauffage." },
    { t: "p", x: "Trois choses relancent la population : un matelas récupéré sans être nettoyé, une chambre d’enfant transformée en séchoir, et une housse déchirée que l’on garde. Aucun exterminateur ne vous promettra un logement vide d’acariens, mais un niveau bas se maintient avec peu d’efforts. Votre entourage habite la rive d’en face ? Lisez [acariens à Maisons-Alfort](/acariens/maisons-alfort). Et si des insectes apparaissent sur la literie, passez par [punaises de lit à Alfortville](/punaises-de-lit/alfortville)." },
  ],
  faq: [
    { q: "J’habite au rez-de-chaussée près des quais : le traitement tiendra-t-il ?", a: "Oui, à condition de traiter aussi la cause. La vapeur sèche assainit la literie le jour même, mais un air constamment au-dessus de 60 % redonne vite de bonnes conditions aux acariens. Nous mesurons donc la pièce et vous disons franchement si une ventilation, un déshumidificateur ou un signalement au propriétaire est à prévoir. Un lit surélevé, avec un dessous dégagé, aide beaucoup à ce niveau." },
    { q: "Après une inondation de cave, faut-il traiter tout l’appartement contre les acariens ?", a: "Pas automatiquement. Une cave mouillée ne fait pas monter d’acariens dans les étages. Ce qui compte est ce que vous avez remonté : matelas de secours, tapis, cartons de couvertures. Ne remettez rien en service sans séchage complet et nettoyage. Traitez ensuite les textiles que vous gardez et surveillez l’humidité des pièces situées juste au-dessus pendant quelques semaines." },
    { q: "Mon fils dort dans le salon sur un clic-clac : quelle priorité ?", a: "Le couchage d’abord. Faites traiter la banquette dépliée, puis ajoutez un surmatelas sous housse intégrale, lavable et facile à ranger. Aérez le séjour après la nuit, avant de replier : fermer un lit encore tiède emprisonne l’humidité. Gardez une taie et une couette réservées à cet usage, lavées à 60 °C, et éloignez le tapis de l’endroit où il pose la tête." },
    { q: "Existe-t-il des consultations d’allergologie à Alfortville ?", a: "D’après Wikipédia, les centres municipaux de santé de la ville proposent plusieurs spécialités, dont l’allergologie. Vérifiez les horaires et les conditions auprès de la mairie ou de votre médecin traitant, qui reste le premier interlocuteur. Un bilan utile se prépare : notez les pièces, les heures et les saisons où la gêne apparaît, et apportez vos relevés d’humidité si vous en avez." },
    { q: "Mon immeuble est en travaux et je ne peux pas ouvrir : que faire ?", a: "Ouvrez en dehors des heures de chantier, tôt le matin ou en soirée, pendant dix minutes franches. En journée, laissez les bouches d’extraction dégagées et évitez de faire sécher du linge. Un aspirateur à filtre HEPA et un chiffon humide retiennent la poussière fine sans la renvoyer dans l’air. Programmez plutôt le traitement de la literie à la fin des travaux bruyants." },
    { q: "Peut-on traiter sans que le voisinage le sache ?", a: "Oui. Nous venons sur demande avec un véhicule banalisé et le matériel se transporte dans des caisses ordinaires. La vapeur sèche fait à peu près le bruit d’un gros aspirateur et ne laisse pas d’odeur de produit. Aucune affiche n’est nécessaire dans le hall, puisque l’intervention se limite à votre appartement. L’attestation vous est remise en main propre." },
    { q: "Mon chat dort sur le lit : est-ce que cela nourrit les acariens ?", a: "En partie, oui : les peaux mortes des animaux figurent aussi à leur menu, selon l’université du Kentucky. Pour une personne allergique, l’Assurance maladie recommande de fermer la chambre à l’animal. Si vous n’y arrivez pas, installez-lui un plaid lavable et passez-le en machine chaque semaine. Le jour de notre venue, prévoyez une pièce calme où l’enfermer, avec sa litière." },
    { q: "Un simple coup d’aspirateur chaque semaine ne suffit-il pas ?", a: "Il enlève la poussière de surface, mais peu d’acariens. L’université du Kentucky précise que l’aspiration seule réduit mal leur population, parce qu’ils s’accrochent aux fibres en profondeur. Elle reste utile pour les allergènes, surtout avec un filtre HEPA. Sans ce filtre, les particules les plus fines repartent dans la pièce. L’idéal est que la personne allergique ne tienne pas l’appareil." },
    { q: "Vous annoncez dès 120 € : que comprend ce prix de départ ?", a: "Il correspond à une chambre, avec le matelas, le sommier et les oreillers traités à la vapeur sèche. Un canapé, des tapis ou une seconde chambre font évoluer le devis, qui est gratuit et fixé avant le début du travail. Aucun supplément n’est ajouté pour un soir, un dimanche ou un jour férié. Quelques photos des textiles suffisent pour un premier chiffrage." },
    { q: "Je viens d’acheter un matelas d’occasion : est-ce risqué ?", a: "C’est un pari. Vous héritez de la poussière et des allergènes de l’ancien propriétaire, et parfois de punaises de lit, bien plus pénibles. Inspectez les coutures à la lampe avant de le faire entrer chez vous. S’il est sain, faites-le traiter dans une pièce vide, puis enfermez-le dans une housse intégrale. Pour une personne asthmatique, un matelas neuf reste le meilleur choix." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), Vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Wikipédia, Alfortville (relief, zone inondable, logement, santé, écoles)", url: "https://fr.wikipedia.org/wiki/Alfortville" },
  ],
}

export default fiche
