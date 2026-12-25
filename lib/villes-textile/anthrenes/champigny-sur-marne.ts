import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Dans un pavillon, les larves d’anthrènes peuvent vivre au-dessus de votre tête : un nid sous les tuiles ou des insectes morts au grenier suffisent à les nourrir.",
    "À Champigny-sur-Marne, le technicien visite les combles avant les armoires, puis traite les textiles par aspiration, vapeur sèche, cryogénie ou insecticide localisé.",
    "Vous connaissez le prix d’avance : dès 120 € TTC, sur devis gratuit.",
    "Le traitement est garanti 1 an et un rapport décrit les foyers trouvés.",
    "Un nid d’espèce protégée ne s’enlève pas sans autorisation, même vide : nous agissons alors sur l’intérieur et sur le passage vers les pièces.",
  ],
  blocs: [
    { t: "h2", x: "Et si vos anthrènes venaient du toit ? Suivre la piste du nid" },
    { t: "p", x: "Vous avez lavé les pulls, vidé l’armoire, aspiré le tapis, et des insectes ronds réapparaissent sur le Velux. Levez les yeux. Dehors, l’anthrène vit très bien sans nous : l’université de Californie cite les toiles d’araignée et les nids d’oiseaux, d’abeilles ou de guêpes parmi ses lieux de ponte. **Plumes, duvet, insectes desséchés** : tout y est." },
    { t: "p", x: "Près d’un tiers des logements campinois sont des maisons individuelles. Cela fait autant de toitures avec des bords de tuiles, des caches-moineaux abîmés et des conduits qui ne servent plus. Une larve née là-haut peut descendre par une trappe mal jointe ou un passage de câble, et se retrouver dans une couverture." },
    { t: "h3", x: "Ce que l’on a le droit de faire avec un nid" },
    { t: "p", x: "Soyez prudent. Pour les espèces protégées listées par l’arrêté du 29 octobre 2009, l’enlèvement des œufs **et des nids** est interdit en tout temps, sauf dérogation. Un nid qui paraît abandonné reste concerné. Prenez une photo, notez l’emplacement et ne grattez rien. Le technicien identifie ce qu’il peut, vous oriente vers l’administration compétente si nécessaire, et concentre son travail sur la face intérieure : aspiration du plancher des combles, trappe, fissures, textiles." },

    { t: "h2", x: "Combles perdus, mansarde, cité-jardin, tour : le même insecte, quatre chantiers" },
    { t: "table", head: ["Votre logement", "Premier endroit ouvert", "Difficulté"], rows: [
      ["Pavillon avec combles perdus", "Trappe, isolant, pied de cheminée", "Circuler sans tasser l’isolation"],
      ["Chambre mansardée", "Placard bas sous la pente", "Panneaux fixes à contourner"],
      ["Maison de cité-jardin", "Grenier et murs communs", "Toiture partagée avec le voisin"],
      ["Appartement au Bois-l’Abbé", "Dressing, tapis, bouche d’air", "Aucun accès à la toiture"],
      ["Rez-de-jardin", "Buanderie, coin du chien", "Porte souvent ouverte sur les fleurs"],
    ] },
    { t: "p", x: "Dans la cité-jardin, bâtie entre 1931 et 1936, comme dans toute maison mitoyenne, il faut parler au voisin. Ses combles touchent les vôtres, et il a peut-être vu les mêmes insectes sans y prêter attention. En tour, le raisonnement s’inverse : la toiture ne vous concerne que si vous habitez au dernier étage. On cherche donc d’abord **dans vos affaires**." },
    { t: "h3", x: "Les placards sous pente, un piège classique" },
    { t: "p", x: "On y pousse les valises, les duvets, le costume du mariage. La lumière n’y entre jamais et l’aspirateur n’atteint pas le fond. Videz-les une fois par an, un samedi de pluie. Si vous trouvez des peaux velues contre la plinthe, laissez-les sur place jusqu’à notre arrivée : leur position montre d’où viennent les larves." },

    { t: "h3", x: "En étage élevé, aux Mordacs ou au Bois-l’Abbé" },
    { t: "p", x: "Sans grenier, trois pistes méritent d’être suivies : le rebord extérieur où se posent les oiseaux, la grille d’aération et la cave. La grille se dévisse rarement sans outil ; éclairez-la et cherchez du duvet ou des insectes collés à la poussière. Ne bouchez jamais une ventilation, même pour arrêter une larve : le logement en a besoin. Un filtre inadapté gêne l’air de toute la colonne. **Prévenez le gardien ou le bailleur**, puis faites contrôler votre appartement." },

    { t: "h2", x: "Trois minutes pour savoir s’il s’agit bien d’anthrènes" },
    { t: "p", x: "**Première minute, la fenêtre.** Un coléoptère bombé, plus petit qu’une coccinelle, moucheté de clair : c’est un adulte. **Deuxième minute, la laine.** Cherchez une zone élimée au revers d’un col, dans un pli ou sous une étiquette. **Troisième minute, le sol.** Passez un doigt le long de la plinthe : une petite dépouille brune à poils, creuse et légère, lève le doute." },
    { t: "p", x: "Si vous trouvez au contraire des trous ronds dans une poutre avec de la sciure, il s’agit d’un insecte du bois, et la réponse n’est pas la même. Des marques sur la peau au réveil réclament une autre recherche. Les soies de la larve peuvent irriter, mais elle ne mord ni ne pique. Notre article [d’où viennent les anthrènes et comment les traiter](/blog/anthrenes-origine-traitement) complète ces repères." },

    { t: "h2", x: "Notre traitement, du grenier au rez-de-chaussée" },
    { t: "p", x: "Le sens de la visite compte. En partant du haut, le technicien évite de faire tomber des débris dans une chambre déjà terminée." },
    { t: "ol", items: [
      "**Les combles** : repérage à la lampe, aspiration des insectes morts et des peaux, examen de la trappe.",
      "**L’étage** : armoires, couettes en plumes, moquette au pied des murs, tiroirs du bas.",
      "**L’escalier** : tapis de marches et placard intégré, où s’amassent les poils.",
      "**Le séjour** : dessous des tapis, coussins, sièges rembourrés de crin.",
      "**Le garage** : cartons de vêtements, couverture de l’auto, sacs de graines pour oiseaux.",
    ] },
    { t: "p", x: "Ensuite seulement vient l’élimination. La vapeur sèche passe lentement sur les surfaces solides. La neige carbonique refroidit les objets délicats sans les mouiller. Les vêtements lavables partent en machine. La liste complète des matières attaquées figure sur la page [service anthrènes](/services/anthrenes)." },

    { t: "h3", x: "Ce que vous pouvez préparer la veille" },
    { t: "p", x: "Dégagez l’accès à la trappe et au pied des armoires, sans vider ces dernières. Rassemblez les photos déjà prises. Ne passez pas l’aspirateur le matin même : les peaux et les grains sont nos meilleurs repères. Si vous avez utilisé un aérosol, dites lequel et quand. Prévoyez aussi une pièce pour les enfants et les animaux, car un grenier ouvert et un appareil à vapeur n’en font pas de bons terrains de jeu." },

    { t: "h2", x: "Faut-il traiter les combles à l’insecticide ?" },
    { t: "p", x: "Pas par réflexe. Un grenier débarrassé de ses débris n’a plus grand-chose à offrir aux larves. Une application peut se discuter dans un **vide inaccessible**, quand on voit des mues sans pouvoir atteindre la source. Notre société de désinsectisation l’écarte si un nid occupé, des chauves-souris ou un réservoir d’eau se trouvent à proximité. Le technicien certifié vous dit ce qu’il pose, où, et combien de temps condamner la trappe." },
    { t: "p", x: "Dans les chambres, la préférence va au sans produit. Aucun insecticide n’est appliqué sur une couette, un matelas ou un vêtement. Méfiez-vous d’un exterminateur qui proposerait une fumigation générale sans être monté voir la toiture." },

    { t: "h2", x: "Urgence : des larves tombent du plafond de la chambre" },
    { t: "p", x: "Impressionnant, mais sans morsure possible. Écartez le lit de l’aplomb de la trappe ou du spot par lequel elles passent. Posez un ruban adhésif large sur le pourtour, sans couvrir un luminaire chaud. Aspirez le sol, puis jetez le sac dehors. **Ne montez pas seul au grenier la nuit**, sur des solives que vous ne voyez pas. Changez les draps, et dormez dans une autre pièce si vous préférez." },
    { t: "p", x: "Au téléphone, nous répondons en 5 minutes, à minuit comme à midi. Dites-nous si la trappe s’ouvre et quelle est sa hauteur : le technicien apportera l’échelle qui convient." },

    { t: "h2", x: "Ateliers, associations, lieux de mémoire : protéger les textiles d’un local campinois" },
    { t: "p", x: "Un club range ses tenues dans un vestiaire sans fenêtre. Une troupe garde ses costumes d’une saison à l’autre. Un musée conserve des uniformes et des drapeaux. Tous partagent le même risque : **de longues périodes sans mouvement**. Nous proposons un état des lieux, des pièges collants numérotés et une visite trimestrielle si le stock le justifie. Pour une pièce historique, le soin de l’objet reste confié à un restaurateur ; nous nous occupons des sols, des rayonnages et des accès. Le tarif est établi sur devis." },

    { t: "h3", x: "Écoles, foyers et salles municipales" },
    { t: "p", x: "Dans une salle de sieste, un coin lecture ou un local de théâtre, on trouve des tapis, des déguisements et des coussins. L’intervention se programme pendant les vacances ou un jour de fermeture. La vapeur est étudiée en premier, et le responsable reçoit la liste des locaux visités. Pour une chambre de foyer, chaque résident garde ses affaires dans un sac à son nom : rien ne se mélange et rien ne se perd." },

    { t: "h2", x: "Après l’intervention : une maison à surveiller d’avril à la Toussaint" },
    { t: "p", x: "En **avril**, regardez les vitres du dernier étage. En **juin**, contrôlez le grenier de jour, sans déranger d’éventuels oiseaux. En **août**, profitez du départ pour ranger les lainages lavés en boîtes. En **octobre**, une fois la saison finie, faites vérifier les tuiles et poser un grillage fin devant les ouvertures vides. À la **Toussaint**, inspectez les manteaux avant de les porter." },
    { t: "ul", items: [
      "Une trappe de grenier se garnit d’un joint en mousse, peu coûteux et efficace.",
      "Un nid de guêpes désert dans les combles se retire en hiver, contrairement à un nid d’oiseau protégé.",
      "Les graines pour mésanges se gardent dans un seau à couvercle, jamais en sac ouvert.",
      "Les plumes trouvées par les enfants restent dehors ou dans un bocal fermé.",
    ] },
    { t: "p", x: "Pour un nid encore actif, consultez [destruction de nid de guêpes à Champigny-sur-Marne](/destruction-nid-guepes/champigny-sur-marne). Et si vos larves semblent plutôt liées à un tapis de famille ou à un piano, l’approche de la page [anthrènes à Saint-Maur-des-Fossés](/anthrenes/saint-maur-des-fosses) vous parlera davantage." },
  ],
  faq: [
    { q: "Des moineaux nichent sous mes tuiles : puis-je faire retirer le nid cet hiver ?", a: "Pas librement. Le moineau domestique figure parmi les oiseaux protégés, et l’arrêté du 29 octobre 2009 interdit d’enlever les nids en tout temps. Une dérogation se demande à l’administration. En attendant, on peut assainir le plancher des combles, rendre la trappe étanche et traiter les textiles des chambres. Avant des travaux de toiture, signalez la présence du nid au couvreur dès le devis." },
    { q: "Mon isolation en laine de verre nourrit-elle les larves ?", a: "Non, il s’agit de fibres minérales. Une isolation en laine de mouton, en plumes ou en chanvre mélangé demande plus d’attention, selon sa composition et son traitement d’usine : retrouvez la fiche du produit. Dans tous les cas, des insectes morts ou des débris de nid peuvent se loger à la surface d’un isolant. Le technicien les retire sans écraser les rouleaux, pour conserver leur performance." },
    { q: "Je veux aménager les combles : faut-il traiter avant les travaux ?", a: "Oui, c’est le meilleur moment, car tout est encore visible. Faites vérifier la charpente, évacuer les débris et boucher les passages avant la pose des plaques. Une fois le rampant fermé, un foyer coincé derrière devient très difficile à atteindre. Si des oiseaux nichent sous le toit, le calendrier doit en tenir compte. Prévenez l’entreprise de couverture et gardez notre rapport avec vos papiers de chantier." },
    { q: "La cheminée condamnée peut-elle être une porte d’entrée ?", a: "Elle peut l’être. Un conduit inutilisé accueille parfois un ancien nid, des insectes et de la suie. Si la trappe basse ferme mal, des larves peuvent en sortir. Ne le bourrez pas de laine ni de vieux journaux. Demandez un ramonage, puis une fermeture ventilée adaptée, posée par un professionnel. Ensuite, aspirez l’âtre et le tapis voisin : si les insectes cessent d’apparaître, la piste était la bonne." },
    { q: "Pourquoi trouve-t-on des larves dans l’escalier et nulle part ailleurs ?", a: "Un tapis de marches en laine retient les poils, les miettes et les cheveux dans des plis que l’on n’ouvre jamais. C’est un garde-manger tout en longueur. Regardez sous les barres de maintien et sous la dernière marche. Il est parfois possible d’aspirer et de traiter sur place ; un tapis très usé gagnera à être déposé. Vérifiez aussi le placard creusé dessous, souvent rempli de manteaux." },
    { q: "Peut-on laisser les décorations de Noël et les costumes au grenier ?", a: "Les objets en plastique et en verre ne craignent rien. Les feutres, plumes, laines et fourrures doivent aller dans une caisse fermée, après nettoyage. Inscrivez le contenu dessus et placez un petit papier blanc au fond : une mue ou des grains sombres s’y verront tout de suite. Ouvrez la caisse une fois dans l’année. Un placard de l’étage, plus facile à surveiller, reste préférable." },
    { q: "Mon appartement est au dernier étage d’une tour : qui s’occupe de la toiture ?", a: "Le syndic ou le bailleur, car il s’agit d’une partie commune. Envoyez-lui vos photos et la liste des fenêtres concernées. Il peut faire inspecter les gaines, les édicules et les corniches. De votre côté, faites contrôler vos textiles, sans attendre le résultat : si un foyer se trouve chez vous, la visite du toit ne le supprimera pas. Notre rapport peut servir de support à cet échange." },
    { q: "Le poulailler du jardin attire-t-il les anthrènes ?", a: "Un poulailler contient des plumes, de la litière et des insectes, trois choses qui conviennent à leurs larves. Éloignez-le de la maison si vous le pouvez, renouvelez la litière et stockez les sacs de grain dans un bac fermé. Changez de chaussures en rentrant. Nous ne traitons pas l’abri comme un salon : la présence des poules impose des méthodes adaptées, à discuter avant tout passage." },
    { q: "Combien de temps après la visite puis-je remettre mes affaires en place ?", a: "Pour un travail à l’aspirateur, à la chaleur ou au froid, vous pouvez ranger dès que les surfaces sont sèches et à température normale. Si un produit a été appliqué dans un placard ou sous une trappe, attendez le délai écrit sur la fiche. Profitez-en pour ne remettre que du propre. Un vêtement rangé sans vérification peut réintroduire des œufs dans un meuble que l’on vient d’assainir." },
    { q: "Nous partageons une toiture avec le voisin et il refuse de participer : que faire ?", a: "Traitez votre côté et rendez-le étanche : joint de trappe, passages de câbles, fissures du mur de séparation. Placez deux pièges collants au grenier et datez-les. Si les captures continuent, vous aurez un élément concret à lui montrer, plus convaincant qu’une affirmation. Proposez-lui une visite commune, dont le devis est gratuit. Un simple nettoyage de sa partie suffit peut-être à régler la question." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles", url: "https://ipm.ucanr.edu/home-and-landscape/carpet-beetles/" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.ca.uky.edu/ef601" },
    { label: "Arrêté du 29 octobre 2009, oiseaux protégés (AIDA, Ineris)", url: "https://aida.ineris.fr/reglementation/arrete-291009-fixant-liste-oiseaux-proteges-lensemble-territoire-modalites" },
    { label: "Wikipédia, Champigny-sur-Marne (habitat, cité-jardin)", url: "https://fr.wikipedia.org/wiki/Champigny-sur-Marne" },
  ],
}

export default fiche
