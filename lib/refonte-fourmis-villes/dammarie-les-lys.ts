import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Dammarie-les-Lys, refonte du 23/12/2026. Angle : les fourmis qui reviennent chaque année (rompre la répétition).
// Faits : Insee RP 2023 (77152 : types, statut, ancienneté d’emménagement, périodes, 1 hôtel de 47 chambres), geo.api.gouv.fr,
// article Wikipédia (abbaye du Lys, hameaux de Vosves et Farcy, quartiers, Plaine du Lys, Seine au nord-ouest, forêts 31,16 % en 2018,
// massif de Fontainebleau, climat). Limitrophe avec page fourmis : Melun seulement.
// 62,8 % = (2 583 + 3 358) / 9 454 résidences principales achevées de 1946 à 1990.
// Écartés : entreprises industrielles nommées, propriétaires des châteaux, date des maisons ouvrières (rattachée à une société nommée).
const GEO = geo('77152', 'Dammarie-les-Lys')
const WIKI_VILLE = wiki('Dammarie-les-Lys', 'quartiers, hameaux de Vosves et de Farcy, abbaye du Lys, Plaine du Lys, Seine, massif de Fontainebleau, occupation des sols, climat')
const INSEE_DAM = { label: 'Insee, dossier complet, Dammarie-les-Lys (77152) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77152' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Elles étaient là l’an dernier, au même coin de cuisine. Et l’année d’avant aussi. À Dammarie-les-Lys, où près d’un ménage sur deux vit au même endroit depuis dix ans ou plus, les fourmis du printemps finissent par faire partie des habitudes. Il n’y a pas de fatalité : si la file revient, c’est sans doute que la reine n’a jamais été touchée. C’est elle que nous visons.',
  societe: {
    titre: 'Société de désinsectisation à Dammarie-les-Lys (77190) : casser l’habitude du mois d’avril',
    paras: [
      'Chaque printemps, le même rituel : on aperçoit trois ouvrières, on vaporise, on nettoie, on oublie. L’année suivante, tout recommence. Ce scénario porte un nom simple, l’inachevé. La fourmi noire des jardins a une reine qui vit une vingtaine d’années ; en laboratoire, l’une d’elles a tenu 28 ans et 8 mois. Supprimer les ouvrières d’avril sans atteindre la pondeuse, c’est prendre rendez-vous pour l’avril d’après.',
      'Le recensement de 2023 montre une ville où l’on s’installe pour longtemps : **4 558 ménages**, soit 46,6 %, habitent le même logement depuis dix ans ou plus. Cette fidélité est une chance pour le diagnostic. Vous connaissez la maison, le côté qui prend la pluie, la marche qui bouge, l’endroit précis où la file ressort. Aucun appareil ne remplace cette mémoire, et notre première demande est toujours la même : racontez-nous les années précédentes.',
      'Notre **société de désinsectisation** intervient depuis Saint-Maurice, 7j/7, soirs et week-ends inclus, avec des techniciens Certibiocide. Nous nous occupons aussi, dans la commune, des [puces](/puces/dammarie-les-lys), des [cafards](/cafards/dammarie-les-lys), des [frelons](/destruction-nid-frelon/dammarie-les-lys) et des [chenilles processionnaires](/chenilles-processionnaires/dammarie-les-lys). Un visiteur annuel n’est pas toujours une fourmi : une photo évite de se tromper de coupable.',
    ],
  },
  chiffres: [
    { valeur: '46,6 %', texte: 'des ménages de Dammarie-les-Lys vivent dans leur logement depuis au moins dix ans. Assez longtemps pour avoir vu passer plusieurs saisons de fourmis, et pour en tirer des indices.', source: INSEE_DAM },
    { valeur: '62,8 %', texte: 'des résidences principales construites avant 2021 ont été achevées entre 1946 et 1990. À cet âge, un joint de fenêtre ou un tour de tuyau a pu durcir : ce sont des entrées qui resservent d’une année à l’autre.', source: INSEE_DAM },
    { valeur: '20 ans environ', texte: 'de vie pour une reine de fourmi noire des jardins. Une colonie peut donc accompagner toute une génération d’habitants si aucun traitement ne parvient jusqu’à elle.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière charpentière. Si vos visiteuses annuelles ont cette taille, n’attendez pas la saison suivante : un bois humide ou abîmé peut se dégrader entre deux printemps.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Dammarie-les-Lys : cinq lieux, cinq raisons de les voir revenir',
    intro: 'Du centre à Vosves, la répétition n’a pas la même cause. Un joint qu’on repeint sans le refaire, une gaine jamais inspectée, un bois qui reprend l’eau chaque hiver : voici ce que nous vérifions, secteur par secteur.',
    zones: [
      {
        nom: 'Le centre, autour de Notre-Dame-de-la-Visitation',
        texte: 'Dans une rue ancienne, on ravale, on repeint, on refait la cuisine, mais on touche peu au bas des murs. Les fourmis, elles, y reviennent. Si votre maison de bourg reçoit une file au même angle chaque année, nous examinons la jonction entre le trottoir et la façade, la marche d’entrée et l’appui de fenêtre du rez-de-chaussée. Une couche de peinture sur un joint creux donne l’illusion d’une réparation ; l’ouvrière, elle, passe derrière.',
        photo: photoVille('dammarie-les-lys', 'visitation.jpg', 'L’église Notre-Dame-de-la-Visitation de Dammarie-les-Lys et son clocher', 'L’église **Notre-Dame-de-la-Visitation** : autour du centre, un pied de façade repeint mais jamais rejointoyé laisse la porte ouverte aux fourmis.', 'mairie de Dammarie-lès-Lys', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Notre_Dame_de_la_Visitation.jpg'),
      },
      {
        nom: 'L’abbaye du Lys et la Plaine du Lys',
        texte: 'Les ruines de l’abbaye, commencée en 1244, se dressent dans l’herbe parmi des blocs épars : les fourmis du dehors peuvent y vivre leur vie, personne n’y perd rien. À la Plaine du Lys, où 2 359 logements ont été construits entre 1965 et 1973 d’après Wikipédia, une réapparition régulière mérite davantage d’attention. Si les ouvrières reviennent même en hiver et sans lien avec le balcon, la gaine commune est à contrôler, et un traitement limité à un seul logement risque de ne pas suffire.',
        photo: photoVille('dammarie-les-lys', 'abbaye-mur-de-la-nef.jpg', 'Le mur de la nef de l’abbaye du Lys percé de grandes baies, avec des blocs épars sur la pelouse', 'L’**abbaye du Lys** et ses pierres dans l’herbe : ici, une fourmilière peut durer des années sans que personne ait à s’en plaindre.', 'Pline', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Abbaye-du-Lys-DSC_0047.jpg'),
      },
      {
        nom: 'Vosves, l’ancien hameau et son lavoir',
        texte: 'Toit moussu, poutre sombre, bassin de pierre : le lavoir de Vosves rappelle ce que l’eau fait au bois quand elle revient chaque année. Dans une maison ancienne du hameau, la charpentière est la première hypothèse à vérifier. On traite, on ne voit plus rien, puis la gouttière déborde de nouveau et le bois reste mouillé. Nous cherchons donc la source d’humidité avant de promettre quoi que ce soit : tant qu’elle persiste, une autre reine peut trouver la place à son goût.',
        photo: photoVille('dammarie-les-lys', 'lavoir-vosves.jpg', 'Le lavoir de Vosves à Dammarie-lès-Lys, toit moussu et bassin de pierre', 'Le **lavoir de Vosves** : l’eau et le bois y cohabitent à dessein ; chez vous, cette rencontre attire la charpentière.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_Vosves_lavoir.jpg'),
      },
      {
        nom: 'Les demeures de brique, tourelles et volets',
        texte: 'Une tourelle, des chaînages de brique, des avant-toits en bois : le pavillon de l’Horloge a le charme des bâtiments à recoins. Une maison de ce genre multiplie les points à entretenir, et l’on en oublie toujours un. Quand les fourmis reviennent malgré plusieurs tentatives, nous dressons la liste complète : rive de toit, bas de volet, chaînage fendu, descente d’eau, soupirail. La bonne réponse est parfois à l’étage, alors que la file se montre au rez-de-chaussée.',
        photo: photoVille('dammarie-les-lys', 'pavillon-horloge.jpg', 'La tourelle ronde et le pignon de brique du pavillon de l’Horloge à Dammarie-lès-Lys', 'Le **pavillon de l’Horloge** : brique, bois et recoins ; dans une demeure de ce style, le point oublié est celui que la file réutilise.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_pavillon_de_l%27Horloge.jpg'),
      },
      {
        nom: 'La rive de la Seine, au nord-ouest',
        texte: 'Le fleuve borde la commune et un chemin longe sa berge herbeuse. Rien à traiter là. Pour une péniche habitée ou une maison proche de l’eau, le retour annuel se joue sur les bois extérieurs : ponton privé, terrasse, bardage, seuil. Un entretien sauté, et le bois peut reprendre l’eau. Nous conseillons d’inscrire son contrôle à la même date chaque année, avant l’essaimage des charpentières, qui a surtout lieu en mai et juin.',
        photo: photoVille('dammarie-les-lys', 'seine-berge.jpg', 'Un chemin longeant la Seine et des grands arbres isolés sur la berge à Dammarie-lès-Lys', 'La **berge de la Seine** : dehors, on laisse les colonies en paix ; sur une terrasse en bois, on vérifie l’humidité tous les ans.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_de_halage_%C3%A0_Dammarie-les-Lys.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Laquelle de ces quatre fourmis revient chez vous tous les ans à Dammarie-les-Lys ?',
    intro: 'Le rythme des retours est un indice aussi parlant que la couleur. Une visite d’avril à septembre, une présence de janvier à décembre, un vol en mai : chaque espèce a son tempo.',
    items: [
      {
        nom: 'La fourmi noire des jardins : la fidèle du printemps',
        texte: 'Elle disparaît avec le froid et reparaît aux beaux jours, au même endroit. Lasius niger mesure **3 à 5 mm**, vit en société de **5 000 à 15 000** individus et niche dehors, sous une dalle, une bordure ou un pied de mur. Si votre file est saisonnière, c’est la première candidate. La faire passer par un appât, en pleine activité, donne une vraie chance d’en finir ; la chasser à l’éponge la renvoie seulement au nid.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : même mois, même angle de cuisine, et une reine qui a tout son temps.' },
      },
      {
        nom: 'La fourmi pharaon : celle qui ne part jamais',
        texte: 'On croit qu’elle revient, mais elle n’est pas partie. Jaune pâle, **1,5 à 2,5 mm**, elle vit toute l’année dans les **bâtiments chauffés** : immeubles, résidences, hôpitaux. Ses éclipses tiennent à notre regard, pas à la saison. Avec deux logements sur trois en appartement (64,7 % en 2023), Dammarie-les-Lys compte assez d’immeubles pour que l’on y pense. Un gel adapté et un échange avec les voisins remplacent des années de vaporisations inutiles.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : ses fausses disparitions trompent les occupants d’un immeuble chauffé.' },
      },
      {
        nom: 'La fourmi charpentière : la récidive qui coûte cher',
        texte: 'Grande, sombre, **7 à 15 mm** pour l’ouvrière, elle signale un bois **humide ou abîmé**. Chaque année de plus lui donne du temps pour creuser. Relevez les indices d’un printemps à l’autre : sciure au pied d’une boiserie, ailés en mai et juin, parfois jusqu’en août. Si vous avez déjà balayé cette poudre l’an passé, ne la balayez pas une deuxième fois sans la photographier. Le traitement vise les galeries, la réparation supprime l’invitation.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : une sciure déjà vue l’an dernier au même endroit doit vous faire appeler.' },
      },
      {
        nom: 'La fourmi des gazons : la locataire de l’allée',
        texte: 'Petite, brun foncé, Tetramorium occupe les **pelouses**, le dessous des **dalles** et les joints des **pavés**. Elle peut rester des années au bord de votre allée sans jamais franchir la porte. Son retour n’appelle aucun produit tant qu’il se limite au jardin. En revanche, si elle pousse jusqu’au cellier chaque été, un seuil usé en est sans doute la cause, et c’est lui qu’il faut corriger après l’appât.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sa présence annuelle dans l’allée n’est pas une rechute, tant que le seuil tient bon.' },
      },
    ],
  },
  local: {
    titre: 'Dammarie-les-Lys : quatre causes de rechute, et comment les supprimer',
    paras: [
      '**La reine est toujours en vie.** C’est la première cause à envisager. L’université de Californie est claire : les pulvérisations tuent les ouvrières visibles sans atteindre le nid. La colonie comble ses pertes et reprend sa route. Avec un appât, le recul est net en 5 à 10 jours, et la fin complète peut demander plusieurs semaines. La différence entre les deux méthodes ne se mesure pas le premier soir, elle se mesure l’année suivante.',
      '**L’entrée n’a pas changé.** Un mur percé pour un tuyau dans les années 1970, une baie posée en 1985, une marche fendue : si le trou reste ouvert, une nouvelle colonie peut reprendre la voie de l’ancienne. L’université du Kentucky recommande de suivre les ouvrières jusqu’à ce point, puis de calfeutrer seuils, fenêtres et passages de câbles. Notez l’endroit sur un plan de la maison, même grossier. Dans dix ans, il servira encore.',
      '**La végétation a repoussé.** On taille le lierre une fois, puis il regagne la fenêtre. Même chose pour le paillis que l’on recharge contre la façade. Avec **31 %** de forêts sur son territoire en 2018 et le massif de Fontainebleau pour voisin, Dammarie vit au contact du végétal ; c’est un agrément, et les fourmis du sol y rendent service. Il suffit de garder une bande libre au pied des murs, chaque année, sans exception.',
      '**On a traité au mauvais moment, ou au mauvais endroit.** Un gel posé sur une route abandonnée ne nourrit personne ; posé juste après un lavage ou un aérosol, il risque d’être ignoré. La régularité des visites devient alors un avantage : vous savez vers quelle semaine elles arrivent. Appelez dès les premières ouvrières, quand la piste est nette. Pour comprendre ce qui se passe dans le nid d’une saison à l’autre, lisez [la vie d’une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Dammarie-les-Lys (77190) : quatre étapes pour que l’an prochain soit différent',
    etapes: [
      { t: 'L’historique', x: 'Quand, où, combien de fois, et avec quels produits ? Vos réponses, une photo de la fourmi à côté d’une pièce et une vue du trajet nous parviennent par WhatsApp ou par téléphone. Nous établissons le devis gratuitement : **dès 120 € TTC** pour un appartement, sur devis pour une maison, un jardin ou un local ([voir les tarifs](/tarifs/fourmis)).' },
      { t: 'Le repérage du circuit', x: 'Le technicien confirme l’espèce, puis remonte la file. Il compare avec vos souvenirs : même angle, même plinthe, même fenêtre ? Une route réutilisée est vite retrouvée. Il regarde aussi ce qui a été essayé auparavant, car les restes d’un ancien produit peuvent détourner les ouvrières de l’appât.' },
      { t: 'La reine, enfin', x: 'Un **gel appât professionnel** adapté à l’espèce est déposé sur la piste active. Les ouvrières le rapportent, et c’est ainsi que la pondeuse est touchée. Quand le nid se laisse atteindre, sous une bordure ou dans une boiserie, il est traité sur place. L’élimination de la colonie n’est pas un slogan : c’est la seule façon d’interrompre la série.' },
      { t: 'La fermeture et le contrôle', x: 'En général, l’amélioration est visible sous **48 h**. Une fois la piste éteinte, nous colmatons l’entrée, contrôlons et repassons si besoin. Une attestation peut vous être remise, à garder avec vos photos. La garantie d’un an sur les zones traitées couvre donc le prochain printemps.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Dammarie-les-Lys (77190) : cinq situations types de fourmis à répétition',
    cas: [
      { t: 'Trois printemps, trois bombes', x: 'Situation type : une cuisine en rez-de-jardin, une file chaque avril, un aérosol chaque avril. La quatrième année, l’occupant ne vaporise rien et nous appelle. La piste mène à une bordure de terrasse. Appât sur la route, nid traité sous la bordure, seuil refait : la série est interrompue à sa source.' },
      { t: 'L’appartement où elles « reviennent » en décembre', x: 'De minuscules fourmis jaunes, vues en été, puis en décembre, puis en mars. Le mot retour est trompeur : elles n’ont pas quitté l’immeuble. Le gel est posé dans la salle d’eau et la cuisine, et nous conseillons d’alerter le gestionnaire, qui peut interroger les logements reliés par la même gaine.' },
      { t: 'La poutre réparée à moitié', x: 'Une charpentière avait été chassée d’un auvent il y a deux ans. La poutre a été repeinte, pas remplacée. La sciure est de nouveau là. Les galeries sont traitées, et cette fois le propriétaire prévoit de changer la pièce de bois et de corriger la descente d’eau qui la mouille.' },
      { t: 'La maison de famille ouverte aux vacances', x: 'On n’y vient qu’à Pâques et en août. À chaque arrivée, des fourmis dans le placard à sucre. Avant de repartir, il faut vider ce placard et fermer les denrées ; pendant le séjour, nous traitons la piste et fermons l’entrée une fois l’activité éteinte.' },
      { t: 'Le commerce qui balaie chaque matin', x: 'Dans une boutique, des ouvrières longent la vitrine tous les étés. Elles sont balayées à l’ouverture et réapparaissent à midi. Le gel est glissé dans le rail, hors de vue des clients, et le joint du seuil est repris. Le balai reste dans son placard.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis récurrentes à Dammarie-les-Lys : qui doit mettre fin à la série ?',
    paras: [
      'À Dammarie-les-Lys, un locataire occupe son logement depuis **9,3 ans** en moyenne, et depuis 11,8 ans dans le parc HLM loué vide, selon l’Insee. Sur une telle durée, un problème qui revient change de nature. La loi du 6 juillet 1989 demande au bailleur un logement décent, et l’absence d’animaux nuisibles figure parmi les critères rappelés par service-public.fr. Une fissure jamais réparée, signalée plusieurs années de suite, n’a pas le même poids qu’une visite isolée.',
      'Gardez donc la mémoire par écrit. Un courriel daté à chaque réapparition, avec deux photos, raconte mieux l’histoire qu’une lettre fâchée au bout de quatre ans. Si votre **bailleur** ou votre **syndic** ne répond pas, l’ADIL de votre département vous dira gratuitement quelles démarches sont ouvertes, et un conciliateur de justice peut faciliter un accord. Évitez de prendre seul une décision sur le loyer ou les travaux.',
      'Propriétaire occupant, comme 43,3 % des ménages de la ville, vous arbitrez vous-même entre un énième produit de grande surface et un traitement qui vise le nid. En copropriété, la désinsectisation des parties communes peut être récupérée au titre des charges. Notre article sur [le partage des frais en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne des repères pour chaque cas.',
    ],
  },
  faq: [
    { q: 'Pourquoi les fourmis reviennent-elles chaque année au même endroit chez moi à Dammarie-les-Lys ?', a: 'Sans doute parce que le nid et l’entrée n’ont pas changé. Les ouvrières que vous éliminez sont remplacées par la reine, et le même joint les laisse passer. Il faut agir sur les deux : un appât qui atteint la colonie, puis une fermeture durable du passage.' },
    { q: 'Est-ce la même colonie depuis cinq ans ?', a: 'C’est tout à fait possible. Une reine de fourmi noire des jardins vit environ vingt ans, bien plus que la durée d’une série de pulvérisations. Le retour au même endroit, au même mois, avec des ouvrières de même taille plaide pour une seule et même colonie.' },
    { q: 'Quel est le tarif pour en finir avec des fourmis récurrentes ?', a: 'Le même que pour une première apparition : **dès 120 € TTC** en appartement, et sur devis gratuit pour une maison ou un local. L’ancienneté du problème n’est pas facturée. Elle nous aide au contraire à trouver plus vite la route. Détails sur la page [tarifs fourmis](/tarifs/fourmis).' },
    { q: 'Dois-je attendre qu’elles reviennent au printemps pour vous appeler ?', a: 'Pour la fourmi noire, il vaut mieux intervenir quand la file est active, sinon personne ne transporte l’appât. En hiver, vous pouvez préparer le terrain : repérer l’entrée, réparer le bois, écarter le lierre. Si les fourmis sont visibles en janvier, appelez tout de suite.' },
    { q: 'J’habite Vosves, dans une maison ancienne : la charpentière peut-elle revenir après traitement ?', a: 'Oui, si le bois reste humide. Le traitement supprime la colonie présente, il ne sèche pas une poutre. Faites réparer la fuite, la gouttière ou le pied de poteau, remplacez la pièce abîmée, puis surveillez la sciure au printemps suivant.' },
    { q: 'À la Plaine du Lys, mon appartement a déjà été traité deux fois : que faire de plus ?', a: 'Changer d’échelle. Si l’espèce est la pharaon, la source peut se trouver dans une gaine ou chez un voisin. Demandez au bailleur ou au syndic d’interroger les logements reliés au vôtre, et montrez-nous les anciens comptes rendus : ils évitent de refaire la même chose.' },
    { q: 'La forêt de Fontainebleau envoie-t-elle des fourmis dans les maisons chaque printemps ?', a: 'Non, un massif n’est pas un réservoir qui se déverse. Les fourmis de vos pièces viennent d’abord d’un nid proche de la maison. En lisière, regardez le tas de bois, la bordure et la terrasse, et laissez la forêt à ses propres fourmilières.' },
    { q: 'Je mets du bicarbonate chaque année et elles finissent par partir : n’est-ce pas la preuve que cela marche ?', a: 'La file cesse aussi d’elle-même quand la saison avance, avec ou sans poudre. Le vrai test est l’année suivante. Si elles réapparaissent, la colonie n’a pas été atteinte. Un appât professionnel cherche un résultat au nid, pas seulement sur le carrelage.' },
    { q: 'Mes parents vivent là depuis trente ans et trouvent cela normal : comment les convaincre ?', a: 'Parlez-leur du bois plutôt que des fourmis. Une petite noire est surtout agaçante, une charpentière peut abîmer une menuiserie année après année. Prenez une photo et faites-la identifier avec notre [outil en ligne](/identifier-nuisible) : le nom de l’espèce décide de la suite.' },
    { q: 'Peut-on habiter une péniche sur la Seine et avoir des fourmis tous les étés ?', a: 'Oui, un bateau habité peut en recevoir, par une amarre, une passerelle ou une jardinière montée à bord. Nous traitons les péniches habitées. L’attention se porte sur les bois exposés à l’eau et sur le coin cuisine, avec un appât placé au sec.' },
    { q: 'Combien de temps faut-il surveiller après le traitement ?', a: 'Un mois de près, puis au retour des beaux jours. Le recul se voit en général sous 48 h et la colonie peut mettre plusieurs semaines à s’éteindre. Inscrivez un rappel au printemps : cinq minutes devant l’ancien point d’entrée suffisent.' },
    { q: 'Je change de marque de boîte-appât chaque année, sans succès : pourquoi ?', a: 'Peut-être parce que l’espèce n’a jamais été identifiée, ou que la boîte est posée à côté de la piste. Un appât refusé ou jamais rencontré ne sert à rien. Notre technicien choisit le gel d’après la fourmi et l’installe là où elle circule réellement.' },
    { q: 'Les fourmis ailées sortent tous les mois de juin de la même poutre : est-ce grave ?', a: 'Il faut s’en occuper sans tarder. Des ailés qui sortent d’un bois, deux années de suite, font penser à une charpentière installée, dont l’essaimage a surtout lieu en mai et juin. Gardez un spécimen et parcourez l’article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).' },
    { q: 'Un fumigène dans toute la maison ne permettrait-il pas de repartir de zéro ?', a: 'Non. L’université du Kentucky indique que ces diffuseurs n’atteignent pas les insectes cachés. Vous auriez tout à nettoyer, et la reine à l’abri. Repartir de zéro, pour des fourmis, signifie atteindre le nid et fermer l’entrée, pièce par pièce si nécessaire.' },
    { q: 'Nous partons chaque année en août : comment éviter la file du retour ?', a: 'Videz les poubelles, lavez l’écuelle, mettez le sucre et les confitures sous couvercle, ne laissez pas de fruit. Si une piste était visible avant le départ, faites-la traiter pendant que vous êtes là : nous préférons vérifier avec vous que les ouvrières prennent bien l’appât.' },
    { q: 'Mon chien passe tous les jours devant l’endroit à traiter : que prévoyez-vous ?', a: 'Un emplacement qu’il ne peut pas lécher : fente, arrière de meuble ou boîte fermée. Dites-nous où il mange et où il dort. Sa gamelle doit être relevée entre deux repas pendant le traitement, car des croquettes en libre service font concurrence à l’appât.' },
    { q: 'Et si cette année la file entre dans la chambre du bébé ?', a: 'C’est une **urgence** à nos yeux : éloignez le lit du mur, ne vaporisez rien et appelez le **07 68 07 72 19**, tous les jours, soir et week-end compris. Envoyez une photo de la fourmi pendant l’appel, nous préparerons l’appât qui convient.' },
    { q: 'L’hôtel ou le restaurant que je gère a des fourmis chaque été : proposez-vous un passage régulier ?', a: 'Cela se décide avec vous, sur devis. Nous commençons par traiter la colonie et refermer l’accès, ce qui évite parfois tout rappel. L’attestation remise après l’intervention rejoint vos dossiers d’hygiène.' },
    { q: 'Intervenez-vous également à Melun et dans les communes proches ?', a: 'Oui. [Melun](/fourmis/melun), au nord-est, a sa propre page. Nous allons aussi à La Rochette, au Mée-sur-Seine, à Boissettes et à Villiers-en-Bière. La méthode suivie partout est décrite sur notre page [traitement contre les fourmis](/services/fourmis).' },
    { q: 'La garantie d’un an couvre-t-elle le retour du printemps suivant ?', a: 'Oui, puisque douze mois comprennent une saison entière. Si des fourmis reparaissent dans une zone traitée, prévenez-nous dès les premières et ne vaporisez rien. Nous reprenons l’espèce, le trajet et l’appât de la première visite, puis nous complétons ce qui doit l’être.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_DAM, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis tous les ans à Dammarie-les-Lys (77190) : sortir de la boucle en 7 points',
      points: [
        '**Une file qui revient** au même mois vient sans doute du même nid.',
        '**La reine vit une vingtaine d’années** : l’attendre à l’usure n’est pas un plan.',
        '**L’appât plutôt que l’aérosol** : seul le premier voyage jusqu’à la colonie.',
        '**Le bon moment** : quand la piste est active, avant tout nettoyage.',
        '**Le bois mouillé** ramène la charpentière tant qu’il n’est pas réparé.',
        '**Prix** : dès 120 € TTC en appartement, sur devis gratuit ailleurs ([tarifs](/tarifs/fourmis)).',
        '**Garantie d’un an** sur les zones traitées, techniciens Certibiocide, 7j/7.',
      ],
    },
    barometre: 'La durée de vie d’une reine, la taille des ouvrières et l’effet d’un appât sont tirés de sources universitaires et encyclopédiques ; l’ancienneté des ménages vient de l’Insee. Ce sont des repères pour raisonner, pas un décompte des fourmis de la ville. Voir aussi notre page [fourmis](/fourmis).',
    interventionNote: 'Votre visiteur annuel n’a peut-être que l’allure d’une fourmi. Vérifiez avec le [guide des nuisibles](/identifier-nuisible), puis découvrez la méthode complète sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Dammarie-les-Lys : ce qui dure une semaine, ce qui dure davantage',
      intro: 'Nous classons les solutions selon une seule question : que restera-t-il de leur effet au printemps prochain ?',
      items: [
        { t: 'L’éponge et le vinaigre', x: 'Une soirée de répit. Le plan de travail est propre, la colonie intacte. À garder pour l’après-traitement, quand la piste est éteinte.' },
        { t: 'L’aérosol', x: 'Un effet de courte durée. Les ouvrières touchées meurent, le nid les remplace. En vaporiser chaque année revient à payer un abonnement sans résiliation.' },
        { t: 'Le gel appât', x: 'C’est le cœur du traitement. Transporté par les ouvrières, il vise la reine et le couvain. Il lui faut du calme, une piste intacte et quelques semaines dans les cas les plus longs.' },
        { t: 'Le traitement du nid', x: 'Quand la fourmilière est accessible, dans la terre ou dans un bois, le technicien l’atteint directement. L’appât complète le travail pour les ouvrières encore dehors.' },
        { t: 'La réparation', x: 'La plus durable des étapes. Un seuil calfeutré, un tuyau entouré de mastic, une poutre changée : ces gestes continuent d’agir quand l’appât a disparu.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Dammarie-les-Lys : six raisons de changer de méthode cette année',
      items: [
        { t: 'Une écoute de l’historique', x: 'Les tentatives passées nous intéressent, y compris celles qui ont échoué.' },
        { t: 'Une attestation à conserver', x: 'Rangée avec vos photos, elle vous donne de quoi comparer si une fourmi se montre plus tard.' },
        { t: 'Un tarif connu', x: 'Devis gratuit avant l’intervention, sur photo ou par téléphone.' },
        { t: 'Un appât choisi', x: 'Le gel est sélectionné pour l’espèce confirmée, par un technicien Certibiocide.' },
        { t: 'Un avis sur le bois', x: 'Si une menuiserie est en cause, nous vous le montrons et vous conseillons de la faire réparer.' },
        { t: 'Un passage discret', x: 'Le véhicule peut être banalisé à votre demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Dammarie-les-Lys : ne refaites pas comme l’an dernier',
      faire: [
        'Écrire les **années et les mois** où la file est apparue.',
        'Retrouver les **produits** déjà employés et leurs emballages.',
        'Dessiner le **trajet** sur un plan rapide de la pièce.',
        'Mettre **sucre, sirop et croquettes** hors d’accès.',
        'Garder une **ouvrière** dans un petit pot fermé.',
      ],
      eviter: [
        'Ressortir la **bombe** de la saison passée.',
        'Récurer l’**angle** où elles entrent.',
        'Repeindre le **joint** pour cacher la fente.',
        'Superposer **deux appâts** de marques différentes.',
        'Remettre au **prochain printemps** une sciure suspecte.',
      ],
      note: 'La cuisine est touchée ? Les premiers réflexes sont décrits dans l’article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Le devis tient compte de l’espèce, du nombre de pièces, de l’accès au nid et des bois à contrôler. Le nombre d’années de cohabitation n’y change rien. Joignez une photo de la fourmi et, si vous l’avez, une image prise l’an passé.',
    garantie: {
      titre: 'Un an de garantie à Dammarie-les-Lys : le prochain mois d’avril est compris',
      paras: [
        'Pour des fourmis à répétition, la seule épreuve qui vaille est le calendrier. Notre garantie dure un an sur les zones traitées : elle traverse l’hiver et accompagne la reprise du printemps, au moment même où vous guetterez l’ancien passage.',
        'Au premier signe dans une zone traitée, contactez-nous, photo à l’appui, sans vaporiser. Le technicien compare avec la première visite, remet de l’appât si une activité est confirmée et revoit la fermeture. Un signalement rapide lui donne une piste fraîche, donc un traitement plus simple.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtel, foyers et immeubles de Dammarie-les-Lys : ne plus subir la saison des fourmis',
      intro: 'Une entreprise peut prévoir ce qui revient à date fixe. Le bon moment pour en parler est l’hiver, avant que la terrasse ne rouvre.',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 impose de maîtriser les nuisibles. Nous posons le gel hors service, loin des denrées, et l’attestation rejoint votre classeur d’hygiène.' },
        { t: 'Hôtel', x: 'L’Insee recense dans la commune un hôtel de **47 chambres**. Une chambre qui revient dans les remarques des clients deux étés de suite mérite une inspection du seuil, du balcon et de la salle d’eau.' },
        { t: 'Foyers et Ehpad', x: 'Bâtiments chauffés toute l’année : la pharaon doit y être envisagée. Le passage se cale sur la vie de l’établissement, avec un appât inaccessible aux résidents.' },
        { t: 'Syndics et bailleurs', x: 'Un tableau des signalements, année par année, montre si la même colonne montante est en cause. Nous nous en servons pour décider quels logements visiter.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des fourmis à Dammarie-les-Lys : cinq dates, cinq gestes',
      items: [
        { t: 'Février : le bois', x: 'Appuyez sur les bas de volets et les poteaux. Ce qui s’enfonce se répare avant les vols de mai.' },
        { t: 'Mars : l’ancienne entrée', x: 'Vérifiez le joint refait. Un mastic qui se décolle se reprend tout de suite.' },
        { t: 'Avril : la première ouvrière', x: 'Photographiez-la et suivez-la des yeux. Une éclaireuse montre la route sans s’en douter.' },
        { t: 'Juillet : la taille', x: 'Lierre et branches s’arrêtent à distance des murs, paillage compris, comme le conseille l’université de Californie.' },
        { t: 'Octobre : les gouttières', x: 'Nettoyées, elles gardent les boiseries au sec tout l’hiver.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Dammarie-les-Lys (77190) : cette fois, n’attendez pas qu’elles repartent',
      paras: [
        'Une habitude rend moins attentif. Or certains retours sont des **urgences** : sciure fraîche sous une poutre déjà traitée, ailés qui jaillissent d’une plinthe, file dans la chambre d’un enfant ou d’une personne âgée, réserve alimentaire envahie la veille d’un service.',
        'Le **07 68 07 72 19** est joignable 7j/7, soirs et week-ends compris, et WhatsApp reçoit vos photos. Dites à l’**exterminateur** que le problème n’est pas nouveau : il viendra avec l’idée de chercher une vieille route, et non une simple visite de passage.',
      ],
    },
    mairieNote: 'Les fourmis d’un parc, d’un chemin ou d’une berge n’ont pas à être traitées chez vous. Pour un espace public qui pose problème, voyez avec la mairie de Dammarie-les-Lys ; pour un hall, avec le syndic ou le bailleur.',
  },
}

export default fiche
