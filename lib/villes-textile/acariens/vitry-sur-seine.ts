import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Contre les acariens, on traite d’abord les lits, puis le canapé : à Vitry-sur-Seine, dans une chambre partagée par plusieurs enfants, tous les matelas passent le même jour.",
    "La méthode de base associe une aspiration avec filtre HEPA et de la vapeur sèche ; la cryogénie prend le relais sur les tissus fragiles.",
    "Une chambre coûte à partir de 120 € TTC, le devis est gratuit et connu à l’avance.",
    "Vous gardez une garantie de 1 an, plus une attestation à montrer au bailleur si besoin.",
    "Près de 60 % des logements vitriots datent de 1949 à 1974 : la ventilation de ces immeubles est le premier point vérifié.",
  ],
  blocs: [
    { t: "h2", x: "Une journée dans un appartement vitriot : à quelle heure les acariens se régalent-ils ?" },
    { t: "p", x: "Plutôt qu’un long cours, suivons une journée. Prenons un quatre-pièces d’une résidence des années 1960, avec deux parents, trois enfants et un canapé d’angle. Rien n’y est sale. Pourtant, heure après heure, les textiles reçoivent exactement ce que cherche un acarien : **des peaux mortes, de la chaleur et de la vapeur d’eau**." },
    { t: "table", head: ["Moment", "Ce qui se passe", "Le réflexe utile"], rows: [
      ["7 h", "Les lits sont encore tièdes et humides", "Rabattre les couettes, ne pas border"],
      ["7 h 30", "Trois douches de suite", "Porte fermée, extraction en marche"],
      ["12 h", "Logement vide, fenêtres closes", "Avoir aéré dix minutes avant de partir"],
      ["17 h", "Goûter et jeux sur le tapis", "Tapis lavable plutôt qu’épais"],
      ["19 h", "Pâtes, soupe, riz : la vapeur monte", "Couvercles et hotte"],
      ["21 h", "Une lessive sèche dans le couloir", "Pièce aérée, loin des lits"],
    ] },
    { t: "p", x: "Aucun de ces moments ne pose problème seul. C’est leur **addition**, tous les jours d’octobre à avril, qui transforme un matelas ordinaire en réservoir. L’université du Kentucky rappelle que l’acarien boit l’eau de l’air à travers sa peau et survit mal quand l’humidité relative descend sous 50 %." },

    { t: "h2", x: "Barres de la ZUP, pavillons du Moulin-Vert : ce que le bâti de Vitry change" },
    { t: "p", x: "La ville compte environ 80 % d’appartements et près de 19 % de maisons, d’après les chiffres Insee repris par Wikipédia. Une grande partie des immeubles vient de la ZUP créée en 1960. Dans ces logements, le technicien vérifie si la ventilation aspire vraiment et si les **fenêtres remplacées** laissent encore entrer l’air : un double vitrage posé sans grille peut rendre une pièce étanche." },
    { t: "p", x: "Du côté des rues pavillonnaires, au Moulin-Vert ou sur le Plateau, la question est différente. Une maison agrandie au fil des ans possède souvent une chambre au-dessus du garage ou dans une extension peu chauffée. L’air tiède du séjour y arrive, se refroidit et laisse son eau sur les murs et la literie. Près du Port-à-l’Anglais et des quais, on regarde aussi le bas des murs du rez-de-chaussée." },

    { t: "h2", x: "Lits superposés, lit gigogne, peluches : traiter une chambre d’enfants sans rien oublier" },
    { t: "p", x: "Dans une chambre à deux ou trois couchages, un matelas laissé de côté peut repeupler les autres. Le technicien avance donc du haut vers le bas, pour que la poussière déplacée retombe sur ce qui n’est pas encore fait." },
    { t: "ul", items: [
      "**Le lit du haut** : air chaud, plafond proche, matelas rarement retourné. Il est démonté du cadre et aspiré debout.",
      "**Le lit du bas** : le dessous du sommier supérieur reçoit la poussière du couchage, on l’essuie avec une microfibre humide.",
      "**Le tiroir gigogne** : fermé toute la journée, il ne sèche jamais. On le laisse ouvert après la vapeur.",
      "**Les peluches** : lavage à 60 °C pour celles qui le supportent, froid pour les autres, et deux compagnons au maximum dans le lit.",
      "**Le tapis de jeu et le rideau** : aspirés des deux côtés, lavés ou traités sur place.",
    ] },
    { t: "p", x: "Aucun acaricide n’est appliqué dans une chambre d’enfants : vapeur sèche et neige carbonique suffisent, sans dépôt de produit. Les enfants jouent ailleurs pendant l’aspiration et retrouvent leurs lits le soir, une fois les tissus secs." },

    { t: "h2", x: "Acariens ou autre chose ? Quatre questions à se poser d’abord" },
    { t: "ol", items: [
      "**La gêne est-elle respiratoire ?** Nez bouché, éternuements, yeux qui piquent : la piste des acariens tient. Des boutons orientent ailleurs.",
      "**S’arrête-t-elle quand on dort chez quelqu’un ?** Si oui, la literie habituelle mérite un contrôle.",
      "**Un seul enfant est-il touché ?** C’est fréquent : tout le monde respire les mêmes poussières, tout le monde n’y réagit pas.",
      "**Voit-on des insectes ?** Alors ce ne sont pas eux. Un acarien de la poussière est invisible à l’œil nu.",
    ] },
    { t: "p", x: "Ces questions ne remplacent pas une consultation. Un diagnostic d’allergie se pose chez un médecin, et notre travail s’arrête à la literie. Si vous hésitez encore entre deux coupables, notre comparatif [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit) montre les différences, et une photo envoyée au 07 68 07 72 19 reçoit une réponse gratuite." },

    { t: "h2", x: "Le jour du rendez-vous : ce que fait le technicien, pièce après pièce" },
    { t: "p", x: "Il se gare, monte, et commence par **une conversation de cinq minutes** au salon : qui est gêné, dans quelle pièce, quels textiles ont été achetés d’occasion. Il fait ensuite le tour du logement sans matériel, hygromètre en main. Cette visite sert à écarter les fausses pistes et à confirmer le prix annoncé." },
    { t: "p", x: "**Dans la chambre des enfants**, il traite les couchages comme décrit plus haut. **Dans celle des parents**, il s’attarde sur le sommier : un modèle capitonné cache une caisse vide où la poussière s’accumule, et l’Assurance maladie conseille d’ailleurs les sommiers à lattes. **Au salon**, il ouvre le canapé, retire les coussins, passe le suceur dans les fentes, puis la buse à vapeur sur l’assise et le dossier. **Dans le couloir**, il regarde le portant à linge et le placard à couvertures, deux zones que personne ne pense à montrer." },
    { t: "p", x: "Avant de partir, il vous indique ce qui doit sécher, ce qui se lave et ce qui ne vaut plus la peine d’être gardé. Le rapport reprend ces trois listes. Un véhicule banalisé est possible sur demande si vous ne souhaitez pas de question dans le hall." },

    { t: "h3", x: "Avec ou sans acaricide : notre façon de décider" },
    { t: "p", x: "Notre société de désinsectisation garde le produit pour la fin. La première question est mécanique : peut-on **retirer** la poussière ? Si oui, l’aspiration et la vapeur font l’essentiel. La seconde concerne la matière : un canapé en microfibre accepte la chaleur, un velours ancien préfère le froid. L’acaricide n’entre en scène que pour une moquette étendue ou un logement resté longtemps sans entretien, hors présence des occupants et avec un délai de retour donné par écrit." },
    { t: "p", x: "Vous trouverez le principe de chaque outil sur la page [notre traitement anti-acariens](/services/acariens). Quelle que soit l’option, un passage diminue le nombre d’acariens ; il ne guérit pas une allergie et ne rend pas un logement stérile." },

    { t: "h2", x: "Une nuit difficile en vue : le plan d’urgence en vingt minutes" },
    { t: "p", x: "Sortez les peluches et les coussins de la chambre. Mettez une taie propre et des draps lavés à 60 °C. Passez une éponge humide sur la tête de lit et la table de nuit, sans chiffon sec qui ferait voler la poussière. Ouvrez, comptez dix minutes, refermez. L’enfant qui respire mal, siffle ou n’arrive plus à parler relève du **15**, pas d’un exterminateur. Pour le reste, nous répondons en 5 minutes, jour et nuit, et un dimanche coûte le même prix qu’un mardi." },

    { t: "h2", x: "Écoles, foyers, salles de spectacle : les textiles collectifs de Vitry" },
    { t: "p", x: "Les lieux qui accueillent du public ont leurs propres pièges : fauteuils en tissu, rideaux de scène, dortoirs de maternelle, canapés de salle d’attente. Des rangées d’assises fixes demandent un travail fauteuil par fauteuil, impossible à improviser entre deux représentations. Nous proposons un **plan par lots** : un secteur par passage, hors ouverture, avec un relevé des zones faites. Une assistante maternelle ou une petite structure peut, elle, demander un passage unique sur les matelas de sieste et les poufs. Le devis précise la durée et les surfaces exclues." },

    { t: "h3", x: "Trois achats à éviter, trois dépenses utiles" },
    { t: "p", x: "Avant d’ouvrir votre porte-monnaie, faites le tri. **À éviter** : l’appareil à ultrasons vendu contre les acariens, le parfum d’intérieur « assainissant », la couette épaisse qui n’entre pas dans votre machine. **Utiles** : une housse intégrale lavable, un hygromètre, un second jeu de draps qui permet de laver sans attendre le séchage. Dans une famille nombreuse, ce second jeu change la vie : le lit est refait tout de suite avec du linge vraiment sec, et la lessive n’a plus besoin de pendre dans la chambre pour être prête le soir." },

    { t: "h2", x: "Les douze semaines qui suivent le passage" },
    { t: "p", x: "**Semaines 1 et 2** : aspirez le matelas une fois, lavez toute la literie à 60 °C, posez les housses intégrales. **Semaines 3 à 6** : notez l’humidité chaque matin ; au-dessus de 60 %, cherchez la source avant d’acheter un appareil. **Semaines 7 à 12** : reprenez un rythme normal, avec une aspiration lente du canapé chaque week-end et un lavage régulier des plaids." },
    { t: "p", x: "Si tout remonte malgré ces efforts, la cause est peut-être dans le mur : fuite de colonne, extraction en panne, joint de façade. Le locataire écrit alors au bailleur, car service-public.fr inclut une aération suffisante et l’évacuation de l’humidité dans la définition du logement décent. L’humidité attire d’autres visiteurs, comme les [cafards à Vitry-sur-Seine](/cafards/vitry-sur-seine). Plus au nord, la page [acariens à Ivry-sur-Seine](/acariens/ivry-sur-seine) traite le cas des immeubles neufs." },
  ],
  faq: [
    { q: "Nous sommes cinq dans un quatre-pièces : faut-il traiter toutes les chambres le même jour ?", a: "C’est préférable quand les enfants changent de lit ou regardent un film à trois sur le même matelas. Les acariens voyagent peu seuls, mais la poussière circule avec les plaids et les pyjamas. Si le budget impose un choix, commencez par la chambre de la personne gênée et par le canapé. Le devis peut séparer les pièces, pour que vous décidiez en connaissance de cause." },
    { q: "L’ascenseur est en panne : le technicien peut-il quand même venir ?", a: "Oui, à condition de le signaler à la prise de rendez-vous. Le matériel de vapeur et l’aspirateur se portent, mais le technicien prévoit alors plus de temps et un équipement adapté à votre étage. Indiquez aussi le code, le numéro de bâtiment et une place où s’arrêter un instant. Ces détails évitent un second trajet et permettent de respecter l’horaire annoncé." },
    { q: "Mon bailleur social peut-il prendre en charge le traitement anti-acariens ?", a: "Pour la literie et vos meubles, c’est en général l’occupant qui paie, car ces textiles lui appartiennent. La situation change si une infiltration ou une ventilation hors service entretient l’humidité : réparer le bâtiment revient au propriétaire. Écrivez-lui, joignez des photos datées et vos relevés d’hygromètre. Notre rapport, qui décrit les zones vues et nos recommandations, peut accompagner votre courrier." },
    { q: "Le matelas en mousse du lit superposé supporte-t-il la vapeur ?", a: "Dans la plupart des cas, oui, car la vapeur sèche contient très peu d’eau et la buse ne reste pas au même endroit. Le technicien lit l’étiquette, teste un coin et adapte son geste à l’épaisseur, souvent faible sur un lit d’enfant. Une mousse qui s’effrite ou un matelas creusé ne se rattrape pas : il vaut mieux le remplacer et protéger le neuf tout de suite." },
    { q: "Un tapis de jeu en mousse est-il préférable à un tapis en tissu ?", a: "Oui, pour la poussière. Une surface lisse s’essuie avec un chiffon humide et ne retient ni miettes ni peaux mortes. Démontez les dalles emboîtables de temps en temps, car la saleté se glisse dans les joints et l’eau du nettoyage peut stagner dessous. Si vous tenez à un tapis textile, prenez un modèle court et léger, qui entre dans la machine à laver." },
    { q: "Pourquoi mon double vitrage neuf donne-t-il l’impression d’un air plus lourd ?", a: "Les anciennes fenêtres laissaient passer de l’air par leurs défauts. Une menuiserie neuve ferme mieux, donc la vapeur du logement sort moins vite si aucune grille n’a été prévue. Vérifiez la présence d’une entrée d’air en haut du cadre, dans les chambres et le séjour, et assurez-vous qu’elle n’est pas peinte ou bouchée. En cas d’absence, parlez-en au bailleur ou à l’installateur." },
    { q: "Peut-on traiter un canapé d’angle sans le déplacer ?", a: "Pas complètement. Le technicien a besoin d’accéder à l’arrière du dossier et au dessous, où s’accumulent miettes, poussière et poils. À deux, on l’écarte du mur de cinquante centimètres environ. Les modules se désolidarisent souvent par de simples crochets. Videz le coffre s’il y en a un : les couvertures rangées dedans se lavent en même temps que le reste de la literie." },
    { q: "Le chauffage collectif trop fort peut-il jouer un rôle ?", a: "Il y contribue s’il s’accompagne d’un air humide. Quand on ne peut pas baisser les radiateurs, il faut compenser : robinet du radiateur de la chambre fermé si c’est possible, aération plus longue, couette légère. L’Assurance maladie conseille de rester entre 18 et 22 °C selon les pièces. Signalez une surchauffe durable au gardien ou au gestionnaire, d’autres locataires ont sans doute la même difficulté." },
    { q: "Je prépare la chambre d’un bébé dans mon ancien bureau : par où commencer ?", a: "Videz la pièce, retirez la moquette si elle est vieille, aspirez, puis lavez le sol. Faites traiter ce qui reste en tissu : fauteuil d’allaitement, rideaux épais, matelas d’appoint. Installez le lit loin du mur donnant sur l’extérieur. Une literie neuve ou lavable limite le travail. Prévoyez notre passage une ou deux semaines avant l’arrivée, pour garder une marge de séchage et d’aération." },
    { q: "Combien de temps prévoir pour une chambre et un salon ?", a: "Cela dépend du nombre de couchages et de la taille du canapé, c’est pourquoi nous demandons des photos avant de fixer le créneau. Le lavage du linge se fait la veille, la préparation des pièces prend peu de temps, et le séchage s’ajoute après le départ du technicien. Prévoyez de ne pas vous rasseoir sur le canapé immédiatement et de garder les fenêtres ouvertes." },
  ],
  sources: [
    { label: "Université du Kentucky, House Dust Mites (ENTFACT-646)", url: "https://entomology.ca.uky.edu/ef646" },
    { label: "Assurance maladie (ameli.fr), vivre au quotidien avec une allergie", url: "https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique" },
    { label: "Service-public.fr, logement décent", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2042" },
    { label: "Wikipédia, Vitry-sur-Seine (habitat, ZUP, quartiers)", url: "https://fr.wikipedia.org/wiki/Vitry-sur-Seine" },
  ],
}

export default fiche
