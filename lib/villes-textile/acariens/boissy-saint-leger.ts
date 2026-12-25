import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Les acariens de la poussière se concentrent là où l’on dort : dans un appartement de Boissy-Saint-Léger, le matelas, l’oreiller et le canapé-lit passent avant tout le reste.",
    "Nous les traitons à la vapeur sèche ou à la cryogénie, deux méthodes sans biocide, et gardons l’acaricide professionnel pour les moquettes et les logements touchés en entier.",
    "Le tarif commence dès 120 € TTC pour une chambre, avec un devis gratuit et une garantie de 1 an.",
    "Près d’un quart des résidences principales de la commune sont suroccupées selon l’Insee : plus de dormeurs par pièce, donc plus de vapeur d’eau et de peaux mortes dans les textiles.",
    "L’intervention fait baisser la quantité d’acariens et d’allergènes, elle ne soigne pas une allergie : ce volet revient à votre médecin.",
  ],
  blocs: [
    { t: "h2", x: "Pourquoi un appartement bien rempli nourrit-il plus d’acariens ?" },
    { t: "p", x: "Parce que chaque dormeur apporte à la fois le repas et l’eau. L’acarien mange les squames que nous perdons et boit par la peau l’humidité de l’air. À Boissy-Saint-Léger, l’Insee classe **23,6 % des résidences principales** en suroccupation (2023), et le trois-pièces est le logement le plus courant (30,4 %). Deux enfants dans une chambre, un parent sur le convertible du séjour : le même volume d’air reçoit deux fois plus de vapeur." },
    { t: "p", x: "Le bâti compte aussi. Près de la moitié des résidences principales (**47 %**) ont été achevées entre 1971 et 1990, et un cinquième entre 1946 et 1970. Dans un immeuble de cet âge, des fenêtres remplacées ferment mieux que les anciennes. Si les grilles d’entrée d’air ont disparu avec les vieux châssis, la buée de la nuit reste enfermée avec les dormeurs." },
    { t: "h3", x: "Vingt-quatre heures dans une chambre à deux lits" },
    { t: "ul", items: [
      "**22 h** : la porte se ferme, la température monte, l’air se charge en eau à chaque respiration.",
      "**3 h** : le matelas est chaud et moite sous le corps, exactement ce que l’acarien recherche.",
      "**7 h** : la couette est rabattue sur le drap encore humide. Le lit reste tiède jusqu’à midi.",
      "**17 h** : les enfants sautent sur les lits et remettent en l’air les particules déposées.",
      "**20 h** : une lessive sèche au pied du radiateur, et la nuit repart plus humide que la veille.",
    ] },
    { t: "p", x: "Deux de ces cinq moments se corrigent gratuitement : laisser le lit ouvert le matin, et sortir l’étendoir de la chambre. C’est par là que nous commençons toujours la conversation, avant même de parler de machine." },

    { t: "h2", x: "Quels indices font penser aux acariens plutôt qu’à un rhume ?" },
    { t: "p", x: "L’horaire. Un rhume dure quelques jours et suit la personne partout ; une réaction aux acariens revient surtout au lit et au réveil, puis s’atténue dehors. Nez bouché, éternuements en série, yeux qui démangent : le service public santé.fr décrit une rhinite allergique et recommande d’en parler à un médecin. Lui seul peut le confirmer, par un interrogatoire et des tests." },
    { t: "p", x: "Personne ne verra l’animal lui-même : un adulte mesure environ **un demi-millimètre** selon l’université du Kentucky, et reste translucide. Si vous distinguez un insecte sur le drap, ce n’est donc pas lui. Une peau marquée de boutons change aussi l’enquête, car cet acarien ne pique pas : comparez avec notre guide [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit), puis, si le doute persiste, avec la page [punaises de lit à Boissy](/punaises-de-lit/boissy-saint-leger)." },

    { t: "h2", x: "Haie Griselle, bourg, pavillons : par quelle pièce commencer ?" },
    { t: "p", x: "Par celle où dort la personne gênée, quel que soit le quartier. Ensuite, l’ordre dépend du type de logement. Voici comment un technicien organise sa visite selon l’adresse." },
    { t: "table", head: ["Logement", "Première pièce", "Textile souvent oublié", "Point d’air à vérifier"], rows: [
      ["Appartement de grand ensemble", "Chambre des enfants", "Canapé-lit du séjour", "Bouche de la salle de bains"],
      ["Studio ou deux-pièces près de la gare", "Coin nuit", "Rideau qui sépare le lit", "Grille au-dessus de la fenêtre"],
      ["Maison du vieux bourg", "Chambre du rez-de-chaussée", "Fauteuil contre un mur épais", "Fenêtre jamais ouverte côté cour"],
      ["Pavillon", "Chambre parentale", "Tapis de la mezzanine", "Hotte et salle d’eau de l’étage"],
      ["Résidence livrée après 2006", "Chambre au nord", "Tête de lit rembourrée", "Filtre ou bouche de ventilation"],
    ] },
    { t: "p", x: "Dans les cités de la Haie Griselle et de la Hêtraie, la contrainte est souvent la place : un lit contre le mur, une armoire devant la fenêtre, un tiroir de rangement sous le sommier. Écartez le couchage de dix centimètres quand c’est possible. L’air passe derrière, le tissu sèche, et nous pouvons travailler les quatre côtés sans démonter la pièce." },

    { t: "h2", x: "Une intervention dans 60 mètres carrés : comment cela se passe" },
    { t: "p", x: "Vous nous envoyez deux ou trois photos des couchages au 07 68 07 72 19 ; nous répondons en 5 minutes et fixons le prix avant de venir. Sur place, notre **entreprise de désinsectisation** suit un circuit qui évite de re-salir ce qui vient d’être traité." },
    { t: "ol", items: [
      "**Mesure** : humidité et température de chaque pièce de nuit, relevées avant d’ouvrir quoi que ce soit.",
      "**Déshabillage** : draps, taies et couvertures partent dans un sac fermé, direction la machine.",
      "**Aspiration** : matelas des deux côtés, lattes, dessous du sommier, avec un appareil à filtre HEPA qui ne recrache pas les poussières.",
      "**Vapeur sèche** : passage lent sur les coutures, les poignées, les boutons du matelas et les plis du canapé.",
      "**Cryogénie** : la neige carbonique prend le relais sur un velours, une peluche à pile retirée ou un tissu que la chaleur marquerait.",
      "**Séchage** : fenêtres ouvertes, lits nus, avant de remettre du linge propre et des housses intégrales.",
    ] },
    { t: "p", x: "Pour un immeuble, prévoyez simplement une place où poser le matériel dans l’entrée. Nous n’avons pas besoin de vider les armoires, et un véhicule banalisé peut être demandé si vous préférez que le voisinage n’en sache rien." },

    { t: "h2", x: "Avec ou sans acaricide : ce que nous conseillons en location" },
    { t: "p", x: "Sans, dans la plupart des appartements. Un matelas se traite par la chaleur ou le froid, et l’effet dépend du soin du geste. L’acaricide professionnel, appliqué par un technicien titulaire du **Certibiocide**, garde un intérêt sur une moquette collée que l’on ne peut ni laver ni retirer. L’université du Kentucky le présente d’ailleurs comme un simple complément, derrière les housses et le retrait des textiles à poussière. Nous suivons cette hiérarchie." },
    { t: "p", x: "À Boissy, **61 % des ménages sont locataires**. La literie vous appartient, son traitement aussi. En revanche, une ventilation en panne, une fuite ou un mur qui noircit relèvent du logement : signalez-les au bailleur par écrit, avec photos datées. Le compte rendu que nous laissons mentionne les pièces visitées et l’humidité mesurée, ce qui peut appuyer votre courrier." },

    { t: "h2", x: "Petit budget : dans quel ordre acheter housse, oreiller et hygromètre ?" },
    { t: "p", x: "L’**hygromètre** en premier, car il coûte peu et dit si le reste servira. Vient ensuite la housse intégrale de la personne gênée, matelas puis oreiller. L’université du Kentucky précise qu’un oreiller vendu comme « non allergénique » n’en dispense pas : le mot signifie seulement que le garnissage est synthétique. Une couette lavable remplace la couette en plumes à la prochaine usure, sans se presser." },
    { t: "p", x: "Gardez en revanche votre argent si l’on vous propose un spray parfumé, une lampe ou un boîtier à ultrasons censé vider la chambre. La cuisine et la salle de bains offrent un gain gratuit : couvercle sur les casseroles, porte fermée pendant la douche, puis fenêtre ou extraction en marche jusqu’à ce que le miroir soit net. Dans un trois-pièces, cette vapeur-là finit sinon dans les matelas, à quelques mètres." },
    { t: "p", x: "Côté rangement, évitez de stocker des couvertures sous le lit dans un sac en tissu. Elles prennent la poussière du sommier et la rendent à la première nuit froide. Une boîte rigide à couvercle, essuyée avec un chiffon humide, règle la question pour toute l’année. Même logique pour les manteaux suspendus derrière la porte de la chambre : l’entrée leur convient mieux." },

    { t: "h2", x: "Urgence ce soir : votre enfant respire mal au lit" },
    { t: "callout", tone: "warn", title: "La santé d’abord", x: "Respiration sifflante, essoufflement, lèvres qui bleuissent : appelez le 15 sans attendre. Aucun traitement de literie ne remplace ce geste." },
    { t: "p", x: "Pour une simple gêne, changez la taie et le drap du dessus, retirez les peluches, éloignez l’oreiller en plumes et aérez dix minutes porte fermée. Ne passez pas l’aspirateur dans la pièce juste avant le coucher, car il remue ce qui dormait dans les fibres. Si une nuit au salon se passe mieux, notez-le : c’est un renseignement précieux pour le médecin, et pour nous. Nous venons 7j/7, sans supplément le soir ni le week-end." },

    { t: "h2", x: "Hébergeurs, salles de repos, internats : l’air change, la méthode aussi" },
    { t: "p", x: "Une chambre louée près du RER A voit passer des dormeurs différents chaque semaine, mais le même matelas. Pour un meublé, nous proposons un passage entre deux séjours, terminé par la pose de housses à six faces. Pour une salle de repos, un dortoir ou un établissement scolaire, le créneau se cale hors présence du public, sur devis, avec une **attestation** remise à la fin. Le gestionnaire reçoit la liste des couchages traités, utile pour suivre l’âge de chaque matelas." },

    { t: "h2", x: "Combien de temps le résultat tient-il à Boissy-Saint-Léger ?" },
    { t: "p", x: "Tant que la chambre reste sèche. D’après l’université du Kentucky, un œuf devient adulte en un mois environ quand la chaleur et l’humidité s’y prêtent, et ces animaux survivent mal **sous 50 % d’humidité relative**. Un appartement qui remonte à 70 % chaque nuit refait donc sa population en une saison ; un appartement tenu entre 40 et 60 %, la fourchette de l’Assurance maladie, garde le bénéfice bien plus longtemps." },
    { t: "p", x: "Fixez-vous trois rendez-vous : à la première semaine, les housses sont posées et les draps lavés à 60 °C ; au premier mois, relisez l’hygromètre au réveil ; à l’allumage du chauffage collectif, recommencez l’aspiration complète du canapé. Le reste de la méthode est détaillé sur la page [traitement anti-acariens](/services/acariens). Nos techniciens suivent la même démarche pour les [acariens à Limeil-Brévannes](/acariens/limeil-brevannes), commune voisine au bâti comparable." },
  ],
  faq: [
    { q: "Nous dormons à trois dans la même chambre à la Haie Griselle : combien de matelas traiter ?", a: "Tous, le même jour. Traiter un seul lit laisse deux réservoirs à un mètre de distance, et les particules circulent dès qu’on secoue une couette. Le prix de départ concerne une chambre, pas un matelas : précisez le nombre de couchages au téléphone, lits gigognes et superposés compris. Nous vous donnons un montant ferme avant de nous déplacer." },
    { q: "Mon canapé sert de lit toutes les nuits : faut-il le traiter comme un matelas ?", a: "Oui, et même avec plus d’attention. Un convertible se replie encore tiède, ce qui enferme l’humidité de la nuit dans la mousse. Laissez-le ouvert au moins une heure le matin. Lors de la visite, le technicien le déplie entièrement, aspire le mécanisme, puis passe la vapeur sur le couchage, l’assise et l’arrière du dossier." },
    { q: "Les acariens peuvent-ils venir de l’appartement du dessus ?", a: "Ce n’est pas ainsi que cela fonctionne. Contrairement aux cafards, les acariens de la poussière ne passent pas par les gaines pour coloniser un voisin : chaque logement entretient les siens dans ses propres textiles. Ils voyagent plutôt avec un matelas, un fauteuil ou un tapis donné. Inutile donc de demander un traitement de tout l’immeuble pour ce motif." },
    { q: "Peut-on ramasser un matelas aux encombrants et le faire traiter ?", a: "Nous vous le déconseillons. Un matelas abandonné peut contenir des punaises de lit, bien plus difficiles à éliminer que des acariens, et vous ignorez s’il a pris l’eau. Pour un sommier ou un canapé reçu d’un proche, en revanche, une inspection suivie d’un passage à la vapeur sèche avant l’entrée dans la chambre reste une bonne idée." },
    { q: "La bouche d’aération de ma salle de bains n’aspire plus : cela change-t-il quelque chose au traitement ?", a: "Beaucoup. Posez une feuille de papier légère contre la grille : si elle tombe, l’air ne sort plus. L’humidité des douches gagne alors les chambres et les textiles. Prévenez le bailleur ou le gardien par écrit, puis faites traiter la literie. Dans l’ordre inverse, vous payez pour un résultat que l’air humide effacera." },
    { q: "Faut-il s’absenter avec les enfants pendant l’intervention ?", a: "Avec la vapeur sèche ou le froid, non : il suffit de garder les enfants et les animaux dans une autre pièce, car l’embout est brûlant ou glacé. Si un acaricide est appliqué sur une moquette, le technicien vous indique un délai avant de revenir et la durée d’aération. Ces consignes sont données à l’avance pour que vous puissiez vous organiser." },
    { q: "Un purificateur d’air règle-t-il le problème dans un petit appartement ?", a: "Pas à lui seul. L’essentiel des allergènes se trouve dans le matelas et retombe vite après avoir été soulevé, si bien que l’appareil n’en capte qu’une partie. L’université du Kentucky juge l’intérêt des modèles portables limité, surtout dans une pièce bien ventilée. À budget égal, une housse intégrale pour chaque couchage rend davantage service." },
    { q: "Je suis étudiant en studio meublé à Boissy : qui doit payer ?", a: "Demandez d’abord à votre propriétaire depuis quand le matelas est en place et relisez l’état des lieux. S’il fait partie du meublé et qu’il est usé ou taché, son remplacement ou son traitement se discute avec lui. L’entretien courant vous revient. Notre devis gratuit, qui décrit l’état du couchage, sert souvent de point de départ à cet échange." },
    { q: "Peut-on traiter les sièges de voiture en même temps ?", a: "Cela peut se prévoir, sur demande au moment du devis. Un siège en tissu reçoit des squames et sèche mal en hiver, vitres fermées. Le technicien aspire puis traite les assises à la vapeur, à condition que le véhicule soit accessible près de l’immeuble. Sièges auto pour enfants : retirez la housse et suivez l’étiquette de lavage." },
    { q: "Comment vérifier que le traitement a servi à quelque chose ?", a: "Notez avant notre venue l’état du réveil sur sept jours : éternuements, nez bouché, réveils nocturnes. Refaites la même grille deux semaines après. Si rien ne bouge alors que la literie est traitée et housée, l’origine est peut-être ailleurs, et le médecin orientera la suite." },
  ],
  sources: [
    { label: "Insee, dossier complet, commune de Boissy-Saint-Léger (94004), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94004" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Assurance maladie, Vivre avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Wikipédia, Boissy-Saint-Léger", url: "https://fr.wikipedia.org/wiki/Boissy-Saint-L%C3%A9ger" },
  ],
}

export default x
