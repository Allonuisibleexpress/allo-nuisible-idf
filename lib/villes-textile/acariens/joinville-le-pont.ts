import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Un traitement anti-acariens à Joinville-le-Pont se décide dormeur par dormeur : bébé, adolescent, grand-parent et invité n’ont ni le même lit ni les mêmes besoins.",
    "Les matelas, sièges et tapis passent à la vapeur sèche ou au froid sec, sans dépôt de produit ; l’acaricide reste une option de renfort.",
    "Comptez dès 120 € TTC pour une première chambre ; le devis est gratuit et la garantie dure 1 an.",
    "Les symptômes au réveil doivent être montrés à un médecin : notre travail porte sur les tissus et l’air, pas sur l’allergie.",
    "Trait propre à la commune : la Marne la coupe en deux, avec surtout des immeubles, mais aussi 22,2 % de maisons où l’on dort parfois sur trois niveaux.",
  ],
  blocs: [
    { t: "h2", x: "Qui dort où ? La question qui oriente tout traitement anti-acariens à Joinville" },
    { t: "p", x: "Avant de parler machine ou prix, faites la liste des couchages. Vous serez surpris : un logement de quatre personnes compte souvent **six ou sept endroits où l’on dort**, si l’on ajoute la banquette, le lit d’appoint et le panier du chien. Chacun reçoit de la chaleur, de la vapeur d’eau et des squames, c’est-à-dire tout ce qu’attendent les acariens. Le lit le plus utilisé n’est pas toujours celui qui pose problème." },
    { t: "table", head: ["Dormeur", "Son couchage", "Ce qui compte le plus"], rows: [
      ["Bébé", "Petit matelas, gigoteuse", "Peu de tissus, tous lavables"],
      ["Enfant", "Lit superposé, peluches", "Les deux matelas, pas seulement celui du haut"],
      ["Adolescent", "Lit bas, chambre rarement aérée", "Ouvrir chaque jour, vider le dessous du lit"],
      ["Parents", "Grand lit, tête capitonnée", "Housse aux six faces, sommier"],
      ["Invité", "Canapé-lit, matelas roulé", "Traiter avant la visite, pas après"],
      ["Animal", "Coussin, plaid", "Lavage régulier, hors de la chambre"],
    ] },
    { t: "p", x: "Classez ensuite ces couchages par temps passé. Celui où une personne gênée dort huit heures passe avant celui qui sert trois fois par an. Cette liste, envoyée avec quelques photos, nous suffit pour préparer un devis réaliste." },

    { t: "h3", x: "Quel couchage est en cause ? Le test de l’échange" },
    { t: "p", x: "Les acariens ne laissent ni trace ni odeur, et un adulte dépasse à peine le demi-millimètre. On ne les repère donc pas en regardant, mais en **comparant**. Échangez deux dormeurs pendant trois ou quatre nuits, chacun avec son oreiller propre. Si la gêne suit la personne, cherchez du côté de sa santé ou de ses affaires. Si elle reste avec le lit, vous tenez votre suspect. Notez aussi les nuits passées ailleurs, chez des amis ou en vacances." },
    { t: "p", x: "Il existe des tests de poussière qui mesurent la présence d’acariens ; l’université du Kentucky en signale l’existence. Ils peuvent convaincre un proche sceptique, mais ils ne disent pas si vous êtes allergique. Cela, **seul un test cutané ou sanguin** demandé par un médecin peut l’établir. Inutile donc de multiplier les achats : le test de l’échange est gratuit et donne déjà une bonne direction." },

    { t: "h2", x: "Haut ou Bas de Joinville : deux façons d’habiter, deux façons de sécher" },
    { t: "p", x: "Le haut de la ville réunit surtout des immeubles, avec des chambres superposées et chauffées de tous côtés. L’air y est tiède, parfois trop. Le bas, vers Polangis et Palissy, garde des maisons où l’on descend dormir à la fraîche l’été et où l’on évite cette même pièce l’hiver. Dans le premier cas, l’ennemi est la **chaleur stagnante** ; dans le second, c’est la **pièce délaissée**." },
    { t: "h3", x: "Maison à plusieurs niveaux : l’étage le plus sain n’est pas toujours le plus confortable" },
    { t: "p", x: "Au rez-de-chaussée, l’air reste volontiers plus humide. Sous les combles, il devient étouffant dès juin. L’étage intermédiaire offre souvent le meilleur compromis pour une personne allergique. Avant de déplacer un lit, laissez un thermomètre-hygromètre deux ou trois nuits dans chaque pièce candidate. La meilleure est celle qui reste proche de **18 à 20 °C et sous 60 %** sans effort particulier." },
    { t: "h3", x: "Cloisons abattues, chambres recomposées" },
    { t: "p", x: "Certaines villas du bord de l’eau proviennent de la réunion de petits logements de week-end. On y trouve d’anciennes ouvertures condamnées, des placards creusés dans l’épaisseur du mur, un plancher d’une époque et un autre à côté. Regardez dans ces placards : une couverture oubliée contre une paroi froide prend l’humidité. Le technicien les ouvre pendant la visite, car ils communiquent souvent avec la **tête du lit**." },

    { t: "h2", x: "Une semaine type pour tenir les acariens à distance" },
    { t: "p", x: "Les conseils officiels sont bons, mais les empiler le même jour décourage. Nous proposons de les répartir. Une tâche par jour, quinze minutes au plus, et le week-end reste libre pour aller marcher sur les quais." },
    { t: "table", head: ["Jour", "Tâche", "Pourquoi"], rows: [
      ["Lundi", "Draps et taies à 60 °C", "La chaleur du lavage élimine acariens et résidus"],
      ["Mardi", "Aspirer lentement le matelas des enfants", "Retire peaux mortes et poussière"],
      ["Mercredi", "Passer une peluche sur trois en machine", "Au bout de trois semaines, toutes sont propres"],
      ["Jeudi", "Chiffon humide sur cadres et plinthes", "Capture la poussière au lieu de la déplacer"],
      ["Vendredi", "Coussins du canapé et plaid", "Le canapé du week-end est prêt"],
    ] },
    { t: "p", x: "Le matin, en revanche, ne change jamais : on ouvre, on découvre le lit, on ne le borde pas. Si vous étendez du linge à l’intérieur, placez-le dans la salle d’eau, porte fermée et extraction en marche. Notre article sur [l’humidité qui favorise les acariens](/blog/acariens-humidite-maison) explique comment lire vos mesures." },

    { t: "h2", x: "Ce que fait le technicien, couchage après couchage" },
    { t: "p", x: "Le passage suit votre liste. Le technicien travaille du plus propre au plus chargé, afin de ne rien transporter d’un lit à l’autre, et change d’embout entre deux pièces. Il montre ce qu’il trouve : un protège-matelas troué, un sommier dont la toile s’effiloche, une moisissure derrière un rideau. Vous n’avez pas à vider les armoires ni à quitter le logement." },
    { t: "ul", items: [
      "**Lit d’enfant** : vapeur sèche sur matelas nu, barreaux essuyés, tour de lit retiré.",
      "**Lit superposé** : dépose des deux matelas, traitement des lattes et des angles.",
      "**Grand lit** : retournement du matelas à deux, coutures, poignées, tête de lit.",
      "**Canapé-lit** : ouverture complète, mécanisme aspiré, assise et dossier.",
      "**Matelas roulé ou gonflable** : contrôle, puis traitement ou mise au rebut.",
    ] },
    { t: "p", x: "À la fin, il vous remet une attestation et un rapport qui indique ce qui a été traité, comment, et ce qui reste à surveiller. Les questions générales sur les méthodes sont regroupées sur la page [désinsectisation des acariens](/services/acariens)." },

    { t: "h2", x: "Chaleur, froid, produit : notre règle de décision en une minute" },
    { t: "p", x: "Le tissu supporte la chaleur et sèche vite : vapeur. Il est ancien, fragile ou collé : **froid sec**, par projection de neige carbonique, après un essai à un endroit discret. Il se lave : machine, et vous économisez une ligne sur le devis. Le logement entier est moquetté et personne de fragile n’y vit : nous évoquons l’acaricide professionnel, en expliquant le temps d’aération et les précautions." },
    { t: "p", x: "Un point rarement expliqué : tuer les acariens et enlever les allergènes sont **deux choses différentes**. La chaleur s’occupe des premiers. Ce sont l’aspiration à filtre HEPA, le lavage et la housse qui s’occupent des seconds. Un traitement sérieux enchaîne donc les deux. Méfiez-vous d’une prestation qui se résume à un brouillard pulvérisé en dix minutes au milieu de la chambre." },

    { t: "p", x: "Deux méthodes sur trois n’utilisent aucun biocide. Elles conviennent aux chambres de jeunes enfants, aux personnes âgées et aux logements où l’on ne peut pas s’absenter. Le coût reste proche d’une chambre à l’autre, car c’est la **quantité de tissu** qui fait varier le devis, bien plus que la technique. Les éléments du prix sont expliqués dans notre page [tarif du traitement acariens](/tarifs/acariens)." },

    { t: "h2", x: "Une nuit difficile, un invité qui arrive demain : que faire en urgence ?" },
    { t: "p", x: "Pour un invité allergique, préparez la pièce plutôt que le lit : tapis roulé et sorti, fenêtre ouverte une heure, oreiller neuf ou lavé, rideau épais retiré. Un matelas sans tissu décoratif autour vaut mieux qu’un beau lit chargé de coussins. Pour vous-même, si la gêne empêche de dormir, changez de chambre cette nuit et téléphonez-nous : une **urgence** du dimanche soir ne coûte rien de plus." },
    { t: "p", x: "Attention toutefois à ne pas confondre les situations. Des sifflements, une toux qui ne s’arrête pas, une difficulté à parler relèvent du 15. Et si le réveil laisse des boutons en ligne, les acariens ne sont pas coupables : notre comparatif [acariens ou punaises](/blog/acariens-ou-punaises-de-lit) vous aidera avant de défaire toute la chambre." },

    { t: "h2", x: "Écoles, salle de danse, île Fanac : les textiles des lieux partagés" },
    { t: "p", x: "Quatre écoles maternelles, une école des arts installée sur l’île Fanac, une école de danse, des clubs nautiques : la ville compte beaucoup de lieux où des tissus servent à plusieurs groupes. Rideaux de scène, tapis de sol, couchettes, coussins de vestiaire se traitent de préférence **hors présence du public**. Nous intervenons le soir ou pendant les congés, avec un document par salle. Le prix est sur devis, ponctuel ou dans un [contrat pour les écoles](/professionnels/ecoles)." },

    { t: "h2", x: "Après notre passage : les trois rendez-vous à ne pas manquer" },
    { t: "p", x: "**Au bout d’une semaine**, demandez à chacun comment il dort. Un mieux partiel indique parfois qu’un couchage a été oublié, celui de l’animal par exemple. **Au bout d’un mois**, contrôlez les housses : une fermeture mal tirée annule leur effet. **Au changement de saison**, au moment de sortir la couette épaisse, lavez-la avant de la poser, et non après la première nuit." },
    { t: "p", x: "Le retour des acariens suit presque toujours un changement dans la maison : un matelas de seconde main, un convecteur poussé à fond, un ado qui récupère le vieux fauteuil du salon. Pensez à ce qui est **entré** dans la chambre récemment. Une entreprise de désinsectisation peut intervenir de nouveau, mais un exterminateur ne remplacera pas ce petit examen." },
    { t: "p", x: "Vous avez de la famille de l’autre côté de la limite communale ? La page [acariens à Nogent-sur-Marne](/acariens/nogent-sur-marne) lui est destinée. Et si le problème concerne vos lainages plutôt que votre sommeil, voyez [les anthrènes à Joinville-le-Pont](/anthrenes/joinville-le-pont)." },
  ],
  faq: [
    { q: "Je suis enceinte et j’habite à Palissy : quand faire traiter la future chambre ?", a: "Visez quelques semaines avant le terme, une fois la peinture sèche et les meubles montés. La pièce est ainsi aérée, traitée, puis protégée avant l’arrivée du bébé. Demandez la vapeur sèche ou le froid, qui n’emploient pas de biocide. Achetez un matelas neuf plutôt qu’un matelas prêté, et limitez les textiles décoratifs. Votre sage-femme ou votre médecin répondra aux questions de santé." },
    { q: "Mon adolescent refuse d’aérer sa chambre : une solution minimale ?", a: "Négociez un seul geste : couette au pied du lit en se levant. Le matelas sèche, même fenêtre fermée. Ouvrez vous-même quand il part au collège, dix minutes suffisent. Glissez une housse intégrale sous le drap, il n’y pensera plus. Enfin, videz le dessous du lit une fois par mois, car les vêtements de sport humides y créent un petit climat parfait pour les acariens." },
    { q: "Notre chambre est sous les toits et dépasse 28 °C l’été : est-ce grave ?", a: "La chaleur seule ne suffit pas, il faut aussi de l’humidité. Fermez les volets avant que le soleil ne frappe, ouvrez tard le soir et évitez les surmatelas épais qui retiennent la transpiration. Si l’hygromètre reste sous 50 %, les acariens souffrent davantage que vous. S’il grimpe la nuit, un ventilateur orienté vers la fenêtre aide à évacuer l’air moite." },
    { q: "Le lit d’appoint sort deux fois par an de la cave : faut-il s’en méfier ?", a: "Oui. Un matelas stocké en sous-sol absorbe l’humidité et l’odeur, et il peut héberger d’autres occupants que des acariens. Déroulez-le dehors au soleil quelques heures, sentez-le, regardez les coutures. S’il est taché ou sent le moisi, remplacez-le. Sinon, faites-le traiter puis rangez-le dans une housse fermée, à l’intérieur du logement, par exemple sous un lit ou en haut d’un placard." },
    { q: "Peut-on traiter les coussins d’un bateau amarré au port de plaisance ?", a: "Oui, la démarche ressemble à celle d’un petit studio très humide. Le plus simple est de débarquer coussins et matelas pour les traiter au sec, puis de laisser les coffres ouverts. À bord, l’air reste chargé d’eau, si bien qu’aucun traitement ne tient sans aération ni housses. Envoyez les dimensions et des photos : nous vous indiquons ce qui vaut la peine d’être gardé." },
    { q: "Les lits superposés sont-ils plus exposés que les autres ?", a: "Ils cumulent deux dormeurs dans un petit volume, donc plus d’humidité et de squames. Le matelas du bas reçoit en outre la poussière qui tombe quand on grimpe. Protégez les deux, posez le lit à quelques centimètres du mur et supprimez le tissu tendu autour de la couchette inférieure. Si un seul enfant est allergique, donnez-lui la place où l’air circule le mieux." },
    { q: "Vous déplacez-vous sur l’île Fanac ?", a: "Oui, comme partout dans la commune. Signalez-nous simplement où stationner et combien de marches séparent la chaussée de la chambre, afin de prévoir le matériel. Nous partons de Saint-Maurice, la ville d’à côté. Le devis se fait à partir de vos photos et reste gratuit ; le prix ne change pas selon la rive, le jour ou l’heure du rendez-vous." },
    { q: "Ma fille fait de la danse et son sac dort dans sa chambre : un risque ?", a: "Un sac de vêtements humides fermé toute la nuit apporte de l’humidité et des odeurs, mais il ne crée pas d’acariens à lui seul. Videz-le en rentrant, suspendez les affaires dans la salle de bains et laissez-le ouvert. Lavez aussi le tapis de sol de temps en temps. Ces gestes pèsent plus qu’un produit en aérosol, inutile sur ce type de textile." },
    { q: "Je suis copropriétaire : faut-il prévenir le syndic avant un traitement ?", a: "Non, puisque l’intervention se limite à vos pièces et à vos meubles. Le syndic devient utile si l’humidité vient de l’immeuble : façade fissurée, toiture, colonne d’eau, ventilation collective en panne. Dans ce cas, écrivez-lui avec des photos et des mesures datées. Notre rapport peut être joint au courrier, il décrit l’état constaté de la pièce le jour du passage." },
    { q: "Au bout de combien de temps sait-on si le traitement a servi ?", a: "Donnez-vous deux à quatre semaines avec les housses en place, car des allergènes persistent un moment dans la poussière de la pièce. Notez chaque matin la gêne de 0 à 5 : c’est plus fiable que la mémoire. S’il n’y a aucun progrès, il faut chercher une autre cause avec le médecin, comme un animal, une moisissure ou un pollen." },
  ],
  sources: [
    { label: "Assurance maladie (ameli.fr), Vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Santé.fr, Comment limiter la présence d’acariens dans son logement ?", url: "https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Wikipédia, Joinville-le-Pont (quartiers, logement, écoles)", url: "https://fr.wikipedia.org/wiki/Joinville-le-Pont" },
  ],
}

export default fiche
