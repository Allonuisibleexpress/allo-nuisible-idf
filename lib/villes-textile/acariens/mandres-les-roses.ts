import type { FicheTextile } from '../types'

const x: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Les acariens ne partent jamais tout à fait d’une maison habitée : le but d’un traitement est de les ramener à un niveau bas, puis de les y maintenir au fil des saisons.",
    "La literie et les fauteuils sont traités à la vapeur sèche ou par le froid de la neige carbonique, sans biocide ; l’acaricide professionnel reste une option pour les grandes moquettes.",
    "Une chambre se traite dès 120 € TTC, avec un devis gratuit, une garantie de 1 an et des techniciens certifiés Certibiocide.",
    "La station météo de Mandres-les-Roses relève en moyenne 698 mm de pluie par an : dans les vieilles maisons de cour, c’est le séchage des murs qui commande le reste.",
    "Asthme, rhinite, eczéma : le traitement de la maison accompagne l’avis du médecin, sans s’y substituer.",
  ],
  blocs: [
    { t: "h2", x: "Automne : pourquoi la gêne commence-t-elle quand on rallume le chauffage ?" },
    { t: "p", x: "Parce que les allergènes de l’été sont encore là. Les acariens ont profité des mois tièdes pour se multiplier, et leurs déjections se sont accumulées dans les fibres. Au premier jour de chauffe, l’air chaud monte, brasse la poussière des radiateurs et des rideaux, et l’on ferme les fenêtres au même moment. L’animal vit un à deux mois à l’âge adulte ; ses traces, elles, restent bien plus longtemps." },
    { t: "p", x: "C’est donc en **octobre** que nous recommandons le grand contrôle dans une maison de Mandres. Démontez les caches des radiateurs, dépoussiérez avec un chiffon humide, lavez les rideaux des chambres. Si un traitement est prévu, placez-le avant que la couette d’hiver ne sorte de son sac, pour ne pas poser un textile chargé sur un matelas propre." },
    { t: "h3", x: "Le cas des maisons de cour" },
    { t: "p", x: "Dans le vieux village, les logis se serrent autour d’un espace commun. Une façade sur cour voit peu le soleil d’octobre, et une seule ouverture ne permet pas de courant d’air. Ouvrez la porte et la fenêtre en même temps, dix minutes, plutôt qu’un battant entrebâillé toute la journée : l’entrebâillement refroidit le mur sans renouveler vraiment l’air." },

    { t: "h2", x: "Hiver : la saison où un matelas de pierre et de laine prend l’eau" },
    { t: "p", x: "L’Insee compte à Mandres **173 résidences principales achevées avant 1919**, soit près d’une sur dix, une part rare dans le secteur. Leurs murs épais emmagasinent l’humidité et la rendent lentement. Une chambre à 15 °C contre un mur de pierre peut afficher une humidité relative élevée sans la moindre fuite : l’air froid se sature vite." },
    { t: "p", x: "Chauffer de façon **régulière mais modérée** vaut mieux qu’un coup de radiateur le soir. L’Assurance maladie situe l’idéal entre 18 et 22 °C selon les pièces, avec 40 à 60 % d’humidité. Laissez aussi une main d’espace entre le lit et la paroi extérieure, et proscrivez le tapis posé sur des tomettes froides : il fait éponge par-dessous." },
    { t: "table", head: ["Ce que vous observez", "Ce que cela suggère", "Ce que nous contrôlons"], rows: [
      ["Buée épaisse au réveil", "Trop de vapeur la nuit", "Entrées d’air, linge, porte"],
      ["Draps froids et moites au coucher", "Matelas qui ne sèche pas", "Sommier, mur, sol"],
      ["Salpêtre en bas du mur", "Remontée d’eau du sol", "Avis d’un maçon avant traitement"],
      ["Nez bouché dans une seule pièce", "Foyer localisé", "Literie et fauteuil de la pièce"],
      ["Nez bouché partout, même dehors", "Autre cause possible", "Orientation vers le médecin"],
    ] },

    { t: "h2", x: "Comment se passe notre intervention dans une maison ancienne ?" },
    { t: "p", x: "Le véhicule se gare rarement devant la porte d’une cour étroite ; prévenez-nous de l’accès, nous adaptons le matériel. Dedans, le **technicien** commence par la pièce de nuit la plus exposée au nord, car c’est elle qui fixe le niveau de difficulté." },
    { t: "p", x: "Un matelas en laine épaisse ne se traite pas comme une mousse. La vapeur y pénètre moins bien : il avance par carrés, retourne la pièce, recommence, puis laisse sécher debout. Pour un boutis, un ciel de lit ou un fauteuil à ressorts d’époque, il préfère la cryogénie. Le froid ne tache pas et n’apporte aucune eau dans une pièce qui en a déjà trop." },
    { t: "p", x: "Les tomettes et les vieux planchers réclament un détour : aspiration des joints, soulèvement des tapis, chiffon à peine humide. S’il y a une moquette sur un plancher ancien, il en soulève un angle pour vérifier l’état du dessous. Une sous-couche qui sent la terre se retire, elle ne se traite pas. Vous gardez une copie du **rapport**, avec les relevés et les recommandations." },

    { t: "h2", x: "Printemps : pollen de rose ou acarien, comment les distinguer ?" },
    { t: "p", x: "Dans un village qui cultive encore des fleurs, la question se pose chaque année. Le pollen gêne surtout dehors, par temps sec et venteux ; les acariens gênent au lit, même sous la pluie. Une allergie peut cumuler les deux. Un carnet de deux semaines, avec l’heure, la pièce et la météo, aide beaucoup l’allergologue à trier." },
    { t: "p", x: "Le printemps reste la meilleure période pour le linge. Lavez à 60 °C ce que l’étiquette accepte : l’Assurance maladie range ce lavage parmi les gestes de base. Séchez au jardin les jours calmes, à l’intérieur les jours de grand pollen si quelqu’un y réagit. Profitez-en pour alléger : une chambre avec deux coussins de moins, c’est moins de surface à traiter toute l’année." },

    { t: "h2", x: "Été : la maison fraîche est-elle un piège ?" },
    { t: "p", x: "Elle peut le devenir. En juillet, l’air chaud du dehors entre dans une pièce de pierre restée fraîche, se refroidit et dépose son eau. On croit aérer, on humidifie. Ouvrez donc **tôt le matin ou tard le soir**, pas à quinze heures. Un matelas qui sent la cave en août le signale mieux que n’importe quel appareil." },
    { t: "p", x: "Avant un long départ, défaites les lits, laissez les portes intérieures ouvertes et ne coupez pas la ventilation. Au retour, une heure de courant d’air avant la première nuit évite de respirer trois semaines d’air immobile." },

    { t: "h2", x: "Avec ou sans produit : la réponse dépend du sol, pas de la peur" },
    { t: "p", x: "Tissu et bois appellent la chaleur ou le froid. Une grande moquette, dans l’un des nombreux pavillons bâtis entre 1971 et 1990 (40,5 % du parc), peut justifier un acaricide en appoint. Notre **exterminateur** vous l’explique, chiffre les deux solutions et vous laisse décider. Dans une chambre de nourrisson ou chez une personne sous oxygène, nous écartons la pulvérisation et préférons retirer le tapis." },
    { t: "p", x: "L’honnêteté oblige à le dire : aucune de ces méthodes n’a d’effet permanent. La vapeur ne laisse rien derrière elle, et l’acaricide s’épuise. Ce qui dure, c’est la housse fermée, l’air sec et le linge chaud." },

    { t: "h2", x: "Urgence en pleine nuit : les cinq gestes avant le matin" },
    { t: "ol", items: [
      "Appelez le **15** si la respiration siffle ou s’accélère ; suivez l’ordonnance déjà prescrite.",
      "Quittez la chambre et fermez la porte derrière vous.",
      "Installez-vous sur un lit de camp ou un fauteuil en cuir, loin des tapis.",
      "Changez de vêtement de nuit : celui que vous portez vient du même lit.",
      "Au matin, écrivez-nous avec une photo du couchage, au 07 68 07 72 19. Nous répondons à toute heure.",
    ] },
    { t: "p", x: "Un rendez-vous rapide se cale tous les jours de la semaine, au prix habituel. Inutile de désinfecter la pièce à l’eau de Javel entre-temps : son odeur irrite des bronches déjà fatiguées et n’atteint pas le cœur du matelas." },

    { t: "h2", x: "Gîtes, médiathèque, ateliers : les textiles que personne ne lave" },
    { t: "p", x: "Une chambre louée pour un mariage, un coin lecture tapissé de coussins, les chaises rembourrées d’une salle : chacun pense que l’autre s’en occupe. Notre société propose un **inventaire des textiles** avec le devis, pièce par pièce, puis un passage calé sur les fermetures. L’attestation précise ce qui a été traité. Pour un gîte, ajoutez une housse intégrale par matelas : elle s’essuie entre deux locations et se remplace facilement." },
    { t: "p", x: "Vous voulez comprendre la méthode complète ? Elle figure sur la page [acariens, notre service](/services/acariens). Si le grenier fait aussi du bruit la nuit, voyez les [souris à Mandres-les-Roses](/souris/mandres-les-roses). Notre guide [des acariens dans le matelas](/blog/acariens-matelas) détaille l’entretien courant, et les habitants du village voisin disposent de la page [acariens à Santeny](/acariens/santeny)." },
  ],
  faq: [
    { q: "Une maison de 1900 à Mandres est-elle condamnée à avoir des acariens ?", a: "Pas du tout. Un logis ancien, chauffé doucement, ventilé et peu chargé en tissus, peut faire mieux qu’un pavillon moderne surchauffé. L’âge des murs augmente le risque d’humidité, il ne le rend pas inévitable. Commencez par trois semaines de relevés avec un hygromètre dans la chambre : vous saurez si le bâtiment est en cause ou si c’est la literie." },
    { q: "Je possède un matelas de laine fait à la main : puis-je le garder ?", a: "Oui, si vous n’êtes pas allergique. Faites-le ouvrir et carder par un matelassier, ce qui élimine une grande partie de la poussière, puis aérez-le debout plusieurs fois par an. Pour une personne sensible, l’Assurance maladie oriente vers une literie synthétique, sans laine ni plumes. Le matelas de famille peut alors servir ailleurs, sous une housse." },
    { q: "Les enduits à la chaux aident-ils à lutter contre les acariens ?", a: "Indirectement. Un enduit perméable laisse un mur ancien sécher, alors qu’une peinture étanche ou un doublage mal posé y enferme l’eau. Un mur plus sec, c’est un air plus sec dans la chambre. La chaux ne tue pas les acariens de votre lit pour autant. Avant de refaire une paroi, demandez conseil à un artisan habitué au bâti ancien." },
    { q: "Nous chauffons au poêle à bois : l’air est sec, sommes-nous tranquilles ?", a: "Dans la pièce du poêle, l’humidité baisse, c’est vrai. Mais les chambres éloignées restent souvent froides et moites, et la cendre ajoute des poussières. Mesurez dans la pièce où vous dormez, pas près du foyer. Laissez les portes ouvertes le soir pour répartir la chaleur, et n’obstruez jamais les entrées d’air prévues pour l’appareil." },
    { q: "Un déshumidificateur doit-il tourner toute l’année dans une chambre sur cour ?", a: "Non. Réglez-le sur 50 à 55 % et laissez l’appareil se couper seul. Il travaille surtout en mi-saison, quand le chauffage est encore éteint. S’il remplit son bac chaque jour en plein hiver, une arrivée d’eau se cache quelque part : gouttière, joint, sol. Cherchez-la d’abord, car la machine ne fait que masquer le symptôme." },
    { q: "Je travaille en serre : est-ce que je rapporte des acariens à la maison ?", a: "Pas ceux de votre lit. Les cultures abritent d’autres espèces, qui vivent sur les feuilles et ne s’installent pas dans un matelas. Une tenue de travail rapporte plutôt des pollens et de la terre. Changez-vous à l’entrée, lavez ces vêtements à part et ne les posez pas sur le lit. Pour une irritation de la peau, consultez votre médecin du travail." },
    { q: "Combien de temps faut-il laisser sécher un lit ancien après la vapeur ?", a: "Le tissu de surface sèche vite, mais une laine épaisse garde de la tiédeur au cœur. Prévoyez l’intervention le matin et refaites le lit le soir, fenêtre ouverte entre-temps si le temps le permet. Le technicien passe la main sur la couture avant de partir et vous dit s’il faut patienter davantage. La cryogénie évite cette attente." },
    { q: "Le mur mitoyen avec la maison voisine est humide : qui prévenir ?", a: "Le voisin d’abord, par un message simple accompagné d’une photo, puis votre assureur si une fuite est probable. Dans une cour où les bâtiments se touchent, l’eau vient parfois d’une descente commune. Tant que la cause n’est pas trouvée, éloignez le lit du mur et retirez les tissus accrochés. Notre visite viendra utilement après la réparation." },
    { q: "Dois-je jeter mes tapis d’Orient à cause des acariens ?", a: "Non. Sortez-les de la chambre, installez-les dans une pièce de jour sur un sol sec et battez-les dehors aux beaux jours. Un tapis noué supporte bien un traitement par le froid, plus prudent que la vapeur sur des teintures anciennes. S’il s’agit d’une pièce de collection, signalez-le à l’avance pour que nous prévoyions un essai sur l’envers." },
    { q: "Proposez-vous un suivi chaque année à Mandres-les-Roses ?", a: "Oui, si vous le souhaitez, sans abonnement imposé aux particuliers. Un passage annuel en octobre suffit dans la plupart des maisons, et certaines n’en ont pas besoin. Nous regardons d’abord vos relevés d’humidité et l’état des housses. Si tout va bien, nous vous le disons. Les professionnels peuvent opter pour un contrat trimestriel ou mensuel, établi sur devis." },
  ],
  sources: [
    { label: "Insee, dossier complet, commune de Mandres-les-Roses (94047), données 2023", url: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-94047" },
    { label: "Wikipédia, Mandres-les-Roses (climat, village, cours)", url: "https://fr.wikipedia.org/wiki/Mandres-les-Roses" },
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.mgcafe.uky.edu/ef646" },
    { label: "Assurance maladie, Vivre avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
  ],
}

export default x
