// Cafards à Paris 8e (75008) : page refondue le 23/12/2026, écrite pour l’arrondissement.
// Faits : geo.api.gouv.fr et dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-8.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('75108', 'Paris 8e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 8e Arrondissement (75108) : logements, ménages et hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75108' }
const WIKI_P8 = wiki('8e arrondissement de Paris', 'emplois, quartiers, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Dans le 8e, on travaille le jour, on dîne le soir et des bureaux se vident le week-end. Une blatte, elle, profite des heures où personne ne regarde. Des Champs-Élysées à Saint-Lazare, nous calons la recherche et le traitement des cafards sur l’horloge du lieu : avant l’ouverture, entre deux services, pendant la fermeture ou à l’heure où la famille est là.',
  societe: {
    titre: 'Société de désinsectisation à Paris 8e (75008) : intervenir au bon moment, au bon étage',
    paras: [
      'Cinq personnes y travaillent, ou presque, quand une seule y habite : Wikipédia relève **176 116 emplois** dans le 8e en 2023, pour **35 317 habitants** selon l’Insee. Sièges sociaux, commerces, restaurants et hôtels occupent un arrondissement de **3,88 km²**. Pour chercher des cafards, ce contraste est essentiel. Un plateau de bureaux peut sembler impeccable à midi et livrer ses premiers indices une fois les lumières coupées.',
      'La **blatte germanique** sort de préférence dans l’obscurité. Elle ne consulte ni l’agenda de l’entreprise ni la carte du restaurant : elle cherche une miette, un peu d’eau, un moteur tiède. Notre **société de désinsectisation** relève les horaires de ménage, les livraisons et les pauses. Avec ces repères, le technicien sait quand soulever la grille d’une machine et quand laisser le passage libre.',
      'Partis de **Saint-Maurice**, nous intervenons de jour comme de nuit et gardons les mêmes tarifs le week-end. D’autres nuisibles peuvent toucher un bureau, un hôtel ou un logement : consultez nos pages [punaises de lit à Paris 8e](/punaises-de-lit/paris-8), [dératisation à Paris 8e](/deratisation/paris-8) et [nid de guêpes à Paris 8e](/destruction-nid-guepes/paris-8).',
    ],
  },
  chiffres: [
    { valeur: '176 116', texte: 'emplois dans le 8e en 2023. Lorsqu’un bureau a une cuisine de pause, elle mérite une vérification avant le premier café et après le dernier départ.', source: WIKI_P8 },
    { valeur: '155 hôtels', texte: 'et 9 281 chambres recensés dans l’arrondissement. Chaque établissement peut organiser son contrôle par étage, sans attendre qu’un client signale un insecte.', source: INSEE },
    { valeur: '3 mm', texte: 'pour une blatte germanique à la naissance. Un nettoyage visuel ne suffit pas à la repérer dans une grille ou sous un distributeur.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au minimum avant une diminution marquée avec un appât, d’après l’université de Californie. Ici, le calendrier de contrôle compte donc plus que la promesse d’une nuit miraculeuse.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Paris 8e : une journée d’inspection, des Champs-Élysées au parc Monceau',
    intro: 'Les quatre quartiers administratifs du 8e sont les **Champs-Élysées**, le **Faubourg-du-Roule**, la **Madeleine** et l’**Europe**. Nous vous les présentons comme une journée de travail, car l’heure change ce que l’on peut voir, ouvrir et traiter.',
    zones: [
      {
        nom: '6 heures à la Madeleine : avant la première commande',
        texte: 'Traiteurs, épiceries fines, restaurants et bureaux entourent l’**église de la Madeleine**. Avant l’arrivée des équipes, nous pouvons examiner une réserve sans gêner les préparations. Caisses de la veille, joints d’une armoire froide, seau de ménage : le technicien cherche ce qui a servi pendant la nuit, puis rend le passage au laboratoire à l’heure convenue.',
        photo: photoVille('paris-8', 'eglise-de-la-madeleine.jpg', 'Les colonnes de l’église de la Madeleine', 'La **Madeleine** : chez un traiteur, l’inspection matinale laisse la place à la production.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:North_facade_of_%C3%89glise_de_la_Madeleine,_Paris_13_June_2017.jpg'),
      },
      {
        nom: '10 heures au Faubourg-du-Roule : les bureaux en activité',
        texte: 'Autour de **Saint-Philippe-du-Roule**, une intervention en bureau commence par une question de circulation : qui tient les badges, où se trouvent la tisanerie et le local technique ? Nous ne transformons pas un étage occupé en zone interdite pour un simple relevé. Les pièges sont disposés, le responsable informé et le traitement éventuel programmé en dehors des réunions.',
        photo: photoVille('paris-8', 'g-saint-philippe-fronton.jpg', 'Le fronton triangulaire sculpté et la corniche de l’église Saint-Philippe-du-Roule, au-dessus des chapiteaux', '**Saint-Philippe-du-Roule** : pour des bureaux, badges et salles occupées se préparent avant la visite.', 'Thomon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fronton_Saint-Philippe-du-Roule.jpg'),
      },
      {
        nom: '15 heures à Saint-Lazare : le creux après le déjeuner',
        texte: 'Près de la **gare Saint-Lazare**, la restauration rapide et les commerces voient passer un flux de voyageurs. Le creux de l’après-midi peut permettre un premier contrôle de comptoir, de bac à boissons ou de local à déchets. Le vrai traitement attend si des clients sont présents. Nous n’avons pas besoin d’un local vide pour comprendre où l’eau goutte.',
        photo: photoVille('paris-8', 'gare-saint-lazare.jpg', 'La façade de la gare Saint-Lazare et son horloge', 'La **gare Saint-Lazare** : pour un comptoir voisin, une heure creuse suffit parfois au premier diagnostic.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Paris-Saint-Lazare_001.jpg'),
      },
      {
        nom: '18 heures vers le parc Monceau : la famille est rentrée',
        texte: 'Dans un logement proche du **parc Monceau**, l’occupant peut montrer lui-même la trappe, le placard et l’endroit où l’insecte a disparu. C’est l’heure des appareils en marche et des repas à préparer. Nous protégeons la cuisine, choisissons les emplacements d’appât et expliquons ce qui peut être utilisé le soir même, sans déplacer toute la vie de la maison.',
        photo: photoVille('paris-8', 'parc-monceau.jpg', 'Une allée ombragée du parc Monceau', 'Le **parc Monceau** : dans un logement voisin, l’occupant aide à retrouver le trajet de l’insecte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Sud_Ouest_Parc_Monceau_-_Paris_VIII_(FR75)_-_2021-09-14_-_1.jpg'),
      },
      {
        nom: 'Minuit près des Champs-Élysées : la cuisine s’arrête',
        texte: 'Sur l’**avenue des Champs-Élysées** et dans les rues proches, les restaurants, hôtels et boutiques n’ont pas les mêmes fermetures. Une intervention de nuit commence quand le dernier plan est nettoyé, pas quand la dernière table est servie. Nous coordonnons l’arrêt des appareils utiles, l’accès au sous-sol et la remise en état avant l’équipe du matin.',
        photo: photoVille('paris-8', 'avenue-des-champs-elysees.jpg', 'Les arbres illuminés de l’avenue des Champs-Élysées, la nuit', 'Les **Champs-Élysées** la nuit : une cuisine se traite après son nettoyage et avant la prochaine équipe.', 'Pierre Blaché', 'CC0', 'https://commons.wikimedia.org/wiki/File:Avenue_des_Champs-Elys%C3%A9es,_Paris_12_December_2020.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre indices pour identifier un cafard dans un bureau, un hôtel ou un logement du 8e',
    intro: 'L’agent de ménage, le client et le responsable ne décrivent pas toujours le même insecte. Une fiche courte met tout le monde d’accord : longueur, couleur, heure et support. Ajoutez une photo avant que l’indice ne parte à la poubelle.',
    items: [
      {
        nom: 'Indice 1 : un insecte clair et rapide',
        texte: 'La **blatte germanique** adulte mesure de **13 à 16 mm** et montre deux rayures brunes à l’avant du dos. Dans une salle de pause, elle peut se glisser sous une machine à boissons ou une fontaine. Elle vit à l’intérieur, près de l’eau, de la nourriture et d’une source de chaleur. Son passage bref n’indique pas encore où se trouve l’abri.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : un modèle clair, à deux rayures, que l’on cherche sous les appareils.' },
      },
      {
        nom: 'Indice 2 : un gros corps presque noir',
        texte: 'La **blatte orientale**, de **18 à 29 mm**, ne vole pas et marche plus lentement que la précédente. Caves, égouts et canalisations sont ses milieux. Dans un parking ou une réserve basse, son signalement appelle un contrôle des évacuations. Traiter tout l’étage des bureaux serait une réponse disproportionnée sans autre preuve.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : un signalement en sous-sol ne concerne pas automatiquement les étages.' },
      },
      {
        nom: 'Indice 3 : une petite valise brune',
        texte: 'L’oothèque de la germanique mesure **environ 6 mm**. La femelle la conserve sur elle durant une bonne partie des 30 jours d’incubation. Un étui abandonné peut contenir ou avoir contenu une trentaine d’œufs. Ne le confiez pas au courrier interne : photographiez-le, puis gardez-le dans un sachet étiqueté jusqu’à la visite ([formes et tailles](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** portée par la femelle : photographiée et étiquetée, elle devient un indice utile.' },
      },
      {
        nom: 'Indice 4 : de petites silhouettes sans ailes',
        texte: 'Les jeunes blattes de **3 mm** se repèrent mal sur un sol de local technique. Des pièges disposés pendant une fermeture rendent leur présence visible. Si l’un en retient plusieurs, notez l’appareil le plus proche et la date de pose. Le mot « infestation » pourra attendre la vérification du technicien ; le relevé, lui, ne doit pas se perdre.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : un piège daté les révèle après une période sans passage.' },
      },
    ],
  },
  local: {
    titre: 'Le calendrier des cafards dans le 8e : semaine, week-end, saison et changement d’équipe',
    paras: [
      '**Du lundi au vendredi**, on voit surtout les conséquences : une blatte dans la tasse, un insecte sous le photocopieur, un message au service général. Le lieu du signalement n’est pas forcément l’abri. Nous demandons quelles pauses ont eu lieu, où la vaisselle attend et quel appareil fonctionne en continu. Un relevé d’indices, organisé par étage, remplace la chasse improvisée pendant une réunion. Le vendredi, une seule personne rassemble les notes : étage, heure, taille de l’insecte. Elle voit alors si les mêmes lieux reviennent, ce qu’aucun témoin isolé ne peut savoir.',
      '**Le samedi et le dimanche**, un bureau peut rester sans passage alors qu’un hôtel continue de recevoir ses clients. Dans le premier cas, un piège raconte ce qui se produit au calme. Dans le second, la rotation des chambres impose un repérage plus fin. L’Insee recense 155 hôtels et six résidences de tourisme ou hébergements assimilés dans l’arrondissement ; chacun a son propre calendrier d’occupation. Avant une période chargée, la direction peut réserver une chambre témoin et un office au contrôle, plutôt que de chercher une disponibilité le jour où un client se plaint.',
      '**À la rentrée ou après des travaux**, un plateau change d’équipe, une cuisine reçoit de nouveaux meubles, un logement se vide. La nouvelle personne ne connaît pas l’histoire du local. Demandez les dates du dernier traitement et l’emplacement des appâts encore présents. Une machine à café déplacée peut emporter des blattes vers un autre étage, tandis qu’un gel nettoyé par erreur cesse de jouer son rôle. Une étiquette discrète à l’intérieur du placard technique, avec une date et un contact, suffit à transmettre la mémoire du traitement.',
      '**Pendant les congés**, les logements n’ont pas tous le même occupant. L’Insee compte 6 331 résidences secondaires ou logements occasionnels et 3 722 logements vacants dans le 8e, sur 27 411. Nous ne supposons pas que ces portes cachent des cafards. Si une piste conduit toutefois à l’un d’eux, le syndic doit obtenir un accès au lieu de renvoyer le traitement au retour des vacances. Côté familles, un tiers de confiance peut ouvrir et assister à la visite ; il transmet ensuite le compte rendu et vérifie que les pièges restent en place.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Paris 8e (75008) : le déroulé d’une intervention minutée',
    etapes: [
      { t: 'Avant : fixer une heure réaliste', x: 'Nous vérifions l’espèce sur photo et demandons les horaires du lieu. Un T1 ou un T2 débute **dès 120 € TTC** ; un hôtel, des bureaux ou une cuisine professionnelle reçoivent un devis gratuit ([barème cafards](/tarifs/cafards)). Badge, alarme et ascenseur sont notés avant le départ.' },
      { t: 'À l’arrivée : reconstituer la nuit', x: 'Le technicien inspecte les appareils restés en marche, les points d’eau et les déchets. Il compare les pièges avec le témoignage des équipes. S’il n’y a pas encore de piège, il commence par une recherche physique et marque les zones à surveiller. Le client garde un accès clair aux locaux utiles.' },
      { t: 'Pendant : protéger la reprise', x: 'Du **gel appât** est placé sans interrompre inutilement l’usage d’une pièce. La **vapeur sèche** agit dans un angle ou un joint accessible. Si un insecticide professionnel est nécessaire, un titulaire du **Certibiocide** indique le délai avant le retour des occupants. L’équipe du matin reçoit les mêmes informations que celle du soir.' },
      { t: 'Après : dater la suite', x: 'Le compte rendu contient les emplacements, les produits, les accès refusés et la date de lecture. Le contrôle prévu au devis ajuste l’appât si nécessaire. Une **garantie d’un an** couvre les pièces traitées ; un nouvel étage ou un nouveau logement fait l’objet d’une analyse propre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Paris 8e (75008) : cinq cas de figure, heure par heure',
    cas: [
      { t: 'Cas de figure à 7 h 20 : une blatte dans la salle du petit déjeuner', x: 'Un employé la voit près du présentoir. Le buffet est protégé et la zone isolée, sans aérosol. Nous examinons le meuble d’appoint et la machine utilisée avant l’ouverture. L’équipe sert ailleurs si la direction l’a prévu, tandis que le traitement attend le bon délai.' },
      { t: 'Cas de figure à 11 h : le troisième étage signale des insectes', x: 'Le premier message parle de la salle de réunion. La lecture des pièges conduit, deux jours après, vers la tisanerie voisine. Les tables ne sont pas pulvérisées : l’appât vise la cuisine, et le gestionnaire de l’immeuble vérifie si le point d’eau du dessous présente le même signe.' },
      { t: 'Cas de figure à 16 h : la boutique reçoit une livraison', x: 'Le carton n’a pas encore été rangé. On y découvre un insecte clair. La marchandise reste à l’écart dans un emballage fermé, le fournisseur est informé et les autres colis sont regardés. Nous évitons de confondre un arrivage suspect avec une colonie déjà établie dans la réserve.' },
      { t: 'Cas de figure à 21 h : un appartement familial', x: 'Un enfant a vu une grosse blatte noire dans la salle de bains. L’occupant nous montre le siphon et le passage du tuyau. Nous vérifions l’accès au local commun avant d’attribuer l’insecte au logement du dessous. Le traitement ne se décide qu’après cette lecture du lieu.' },
      { t: 'Cas de figure à 1 h 15 : la cuisine a enfin fermé', x: 'Le chef attend l’inspection de la plonge. Les plats sont enlevés, les surfaces refroidissent et le technicien suit les traces sous les appareils. Le gel est posé dans les zones techniques, une vapeur est utilisée sur les joints adaptés, puis l’équipe de jour découvre un plan daté.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Paris 8e : un habitant, une entreprise, un immeuble, qui organise le traitement ?',
    paras: [
      'Le recensement dénombre **9 137 ménages locataires** dans le 8e, soit 52,6 % des résidences principales. Pour eux, l’article 6 de la loi du 6 juillet 1989 prévoit un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Le signalement écrit au propriétaire doit partir dès les premiers éléments, avec une photo et la date. Il ne donne pas le droit d’arrêter le paiement du loyer.',
      'Un bureau peut relever de plusieurs contrats : celui de l’occupant, celui du bâtiment et celui de l’entretien. Avant de désigner un payeur, lisez ce qu’ils prévoient sur les nuisibles et les parties communes. Un prestataire de ménage peut signaler les faits, mais il ne devient pas, de ce seul fait, responsable du foyer. Nous rédigeons un constat, pas une interprétation du contrat.',
      'En copropriété, le **syndic** prend en main les caves, gaines et couloirs. Le coût d’un traitement des parties communes peut entrer dans les **charges récupérables** (service-public.fr). Pour une location contestée, l’**ADIL** explique les textes et le **conciliateur de justice** facilite une discussion. Ni l’un ni l’autre ne remplace un jugement ([distinguer les cas](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'À quel prix commence un traitement des cafards à Paris 8e ?', a: 'À **120 € TTC** pour un T1 ou un T2. Pour des bureaux, un hôtel ou une grande cuisine, nous évaluons gratuitement les zones à inspecter et l’heure d’accès. La nuit et le week-end n’entraînent pas de supplément tarifaire ([page des prix](/tarifs/cafards)).' },
    { q: 'Pouvez-vous traiter une cuisine près des Champs-Élysées après minuit ?', a: 'Oui, si le responsable peut ouvrir et préparer les locaux. Les denrées doivent être protégées et les appareils accessibles. Nous convenons de l’heure de reprise avant de commencer. Une pulvérisation dont le délai serait trop long pour le service du matin est écartée ou reportée.' },
    { q: 'Quel est le meilleur moment pour inspecter un bureau du 8e ?', a: 'Le meilleur moment est celui où l’on peut voir à la fois l’activité et les lieux techniques. Nous interrogeons les équipes dans la journée, puis ouvrons les appareils quand l’espace se libère. Un piège posé la veille d’une fermeture apporte un indice supplémentaire.' },
    { q: 'Un cafard dans une salle de réunion signifie-t-il que tout l’immeuble est infesté ?', a: 'Non. Une observation unique ne donne pas l’étendue. La cuisine la plus proche, les livraisons et les locaux techniques sont vérifiés avant les autres niveaux. Si plusieurs étages relèvent des captures, le gestionnaire peut lancer un contrôle coordonné du bâtiment.' },
    { q: 'Mon hôtel à la Madeleine doit-il fermer pendant le traitement ?', a: 'Pas nécessairement. Avec du gel, l’intervention peut se limiter à un office ou à une chambre disponible. Si un insecticide exige un délai, la zone reste fermée jusqu’à la fin du délai indiqué. La direction reçoit un plan adapté aux chambres réellement concernées.' },
    { q: 'Que faire lorsqu’un client d’hôtel signale un cafard ?', a: 'Remerciez-le pour le signalement, notez la chambre et l’heure, puis isolez l’endroit sans déplacer immédiatement le mobilier. L’équipe contrôle les espaces voisins avec un responsable. Une photo, si le client en a une, aide à éviter une erreur d’identification.' },
    { q: 'Les cafards voyagent-ils avec les passagers de Saint-Lazare ?', a: 'La gare ne suffit pas à expliquer une infestation. Une blatte germanique peut arriver avec un objet, mais elle peut aussi vivre dans un local depuis un moment. Nous recherchons des jeunes, des capsules et des zones chaudes avant de supposer un voyage.' },
    { q: 'Le parc Monceau attire-t-il des cafards dans les appartements voisins ?', a: 'Pour la blatte germanique, non : son milieu est l’intérieur des bâtiments. La blatte orientale appartient davantage aux caves et aux canalisations. Une famille près du parc doit donc regarder sa cuisine et ses évacuations, pas attribuer l’insecte aux allées.' },
    { q: 'Peut-on placer du gel dans une tisanerie utilisée toute la journée ?', a: 'Oui, dans les zones techniques inaccessibles aux doigts et aux aliments. L’appât ne se pose pas sur une table ou dans un tiroir de couverts. Un responsable doit connaître les emplacements et empêcher qu’ils soient lavés ou recouverts par une autre substance.' },
    { q: 'Mon entreprise partage une cuisine avec un autre occupant : comment agir ?', a: 'Commencez par une déclaration commune et un même relevé de pièges. Il faut une personne pour ouvrir, une autre pour valider le devis et des consignes identiques aux deux équipes. Traiter la moitié d’une cuisine partagée n’a guère de sens. Une feuille affichée à l’intérieur du placard rappelle à chacun la date de pose et ce qu’il ne faut pas laver.' },
    { q: 'Un prestataire de ménage peut-il déplacer les pièges à cafards ?', a: 'Il vaut mieux qu’il les laisse au même endroit, puis signale un piège tombé ou plein. L’emplacement donne du sens aux captures. Le technicien fournit un numéro et une date ; le nettoyage reste possible autour, sans noyer l’appât ni coller le piège au mur.' },
    { q: 'Que contrôler avant de déplacer une machine à café entre deux étages ?', a: 'Débranchez-la selon les consignes, videz ses bacs et regardez ses grilles avec une lampe. Si une blatte est visible, gardez la machine sur place jusqu’à l’inspection. La transporter pour la traiter plus tard peut transférer l’infestation à l’étage de destination.' },
    { q: 'Nos travaux de bureau peuvent-ils déranger des cafards déjà présents ?', a: 'Oui. Déplacer un meuble ou ouvrir une cloison peut les faire apparaître ailleurs. Prévenez le chantier, protégez les denrées et conservez un relevé avant et après. Nous évitons aussi de traiter une cloison qui sera retirée quelques heures plus tard. Le bon moment se situe après la dépose des meubles et avant la pose des nouveaux, quand les tuyaux sont encore visibles.' },
    { q: 'Pourquoi le traitement s’étale-t-il alors que l’insecte a été vu une seule nuit ?', a: 'Parce que des jeunes peuvent naître après le premier passage et que l’appât demande du temps. L’université de Californie observe la baisse sur une semaine ou davantage. Un contrôle ultérieur vérifie le résultat au lieu de conclure sur l’absence d’un insecte pendant quelques heures.' },
    { q: 'Une bombe insecticide peut-elle servir entre deux services ?', a: 'Nous le déconseillons. Elle peut disperser les blattes et gêner le futur appât, sans atteindre l’abri. En cuisine, elle ajoute un produit près des denrées. Protégez la zone et appelez : une solution préparée sera plus rapide à gérer qu’une réaction de dernière minute ([limites du fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'Combien de temps faut-il pour contrôler un étage de bureaux ?', a: 'Cela dépend des kitchenettes, des accès et de l’activité observée. Un étage ouvert, avec un seul point d’eau, se contrôle plus vite qu’un ensemble de bureaux verrouillés. Le devis distingue le relevé, le traitement et la visite de suivi pour que ces temps ne soient pas confondus.' },
    { q: 'Que faut-il remettre à un inspecteur d’hygiène ?', a: 'Présentez le plan de lutte, les relevés datés, les attestations et les actions correctives. Le règlement (CE) 852/2004 demande une maîtrise des nuisibles dans les activités alimentaires. Notre document décrit les interventions réalisées ; il ne remplace pas l’autocontrôle de l’établissement.' },
    { q: 'Comment obtenir une intervention urgente dans le 8e ?', a: 'Appelez en indiquant la zone, les personnes présentes et l’échéance : ouverture, réunion ou arrivée. Les **urgences** sont suivies sept jours sur sept. Nous donnons les premiers gestes et vérifions qu’un créneau permet de traiter dans de bonnes conditions.' },
    { q: 'Quels arrondissements voisins du 8e couvrez-vous pour les cafards ?', a: 'À l’est, [Paris 9e](/cafards/paris-9) et [Paris 1er](/cafards/paris-1). Au nord, [Paris 17e](/cafards/paris-17). À l’ouest, [Paris 16e](/cafards/paris-16). Sur l’autre rive, [Paris 7e](/cafards/paris-7). La carte de nos pages se poursuit sous [cafards à Paris](/cafards/paris).' },
    { q: 'Quelles heures indiquer dans une demande de devis ?', a: 'Celles d’ouverture, de ménage et du dernier appareil éteint. Envoyez aussi une photo et le nom du contact par WhatsApp ou au **07 68 07 72 19**. Pour un logement, précisez simplement quand un adulte sera présent. Le devis gratuit pourra alors intégrer un vrai créneau.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P8,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Paris 8e (75008) : l’aide-mémoire avant de fixer l’heure du traitement',
      points: [
        '**Avant l’ouverture** : réserves et cuisines peuvent être inspectées sans clientèle.',
        '**Pendant les bureaux** : identification, pièges et accès se préparent avec un référent.',
        '**Entre deux services** : on contrôle ; on ne pulvérise pas à la hâte.',
        '**Après la fermeture** : les appareils et passages techniques deviennent accessibles.',
        '**Le week-end** : les pièges d’un étage fermé peuvent révéler une activité.',
        '**À la maison** : traitement dès 120 € TTC pour un T1 ou un T2, sur devis gratuit ([prix](/tarifs/cafards)).',
        '**Dans l’année** : une garantie couvre les pièces traitées, avec un contrôle selon le devis.',
      ],
    },
    barometre: 'Le nombre d’emplois est repris de Wikipédia ; les hôtels, logements et ménages viennent de l’Insee. Ces chiffres décrivent l’activité du 8e et ne comptent pas les blattes. Les durées d’action et données d’espèces sont issues de références universitaires ou encyclopédiques. Pour aller au-delà de l’arrondissement, lisez [notre méthode contre les cafards](/services/cafards-blattes).',
    interventionNote: 'Des photos de passages franciliens figurent plus bas. Pour comprendre pourquoi une blatte aperçue la nuit n’est pas le seul indice à retenir, consultez [notre guide des cafards en appartement](/blog/cafards-appartement-causes-solutions).',
    methodes: {
      titre: 'Quel traitement des cafards à Paris 8e entre le premier café et la fermeture ?',
      intro: 'L’horaire ne choisit pas la molécule à notre place, mais il écarte les solutions impossibles à encadrer. Voici ce que nous pouvons prévoir selon l’occupation réelle du lieu.',
      items: [
        { t: 'Le gel, pour ne pas arrêter tout l’étage', x: 'Il se place dans les cavités d’un meuble ou d’une machine et laisse les pièces voisines disponibles. L’appât donne de meilleurs résultats qu’une pulvérisation contre la blatte germanique, selon l’université de Californie. Sa réussite dépend des emplacements et du temps laissé pour agir.' },
        { t: 'La vapeur sèche, quand l’appareil est froid', x: 'Elle demande un support compatible et un accès sûr. Un joint de cuisine, une charnière ou une fissure peuvent être traités après l’arrêt du matériel. Elle n’a pas vocation à remplir un faux plafond ni à désinsectiser une gaine inaccessible.' },
        { t: 'La pulvérisation, avec une vraie fermeture', x: 'Si la surface touchée la justifie, le professionnel **Certibiocide** fixe d’abord le délai de réouverture. Sans cette marge, il choisit une autre méthode. L’accès est signalé pour qu’une équipe arrivée tôt ne rentre pas par erreur.' },
        { t: 'Le colmatage, après la recherche', x: 'Boucher une fente trop tôt peut enfermer le dernier indice utile. Nous voyons si elle relie deux espaces, traitons l’abri, puis comblons les petites ouvertures accessibles. Les reprises de cloison appartiennent au calendrier de l’immeuble.' },
        { t: 'Rien d’improvisé avant une réunion', x: 'Un désodorisant fort, une bombe ou du vinaigre sur l’appât compliquent le diagnostic. Refermez la pièce, retirez la nourriture et attendez une consigne. La réunion peut changer de salle plus vite qu’un foyer.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos cafards de Paris 8e à une société de désinsectisation qui travaille la nuit ?',
      items: [
        { t: 'Pour voir le local au calme', x: 'Une cuisine vide ou un étage sans réunion donne accès à des indices que la journée masque.' },
        { t: 'Pour préserver l’exploitation', x: 'Nous comparons l’heure du traitement avec celle de la reprise avant de confirmer le rendez-vous.' },
        { t: 'Pour ne pas dépendre d’un seul témoin', x: 'Ménage, direction, occupants et pièges apportent chacun une partie de l’information.' },
        { t: 'Pour garder une version commune', x: 'Un compte rendu horodaté évite qu’une équipe jette ce que la précédente devait conserver.' },
        { t: 'Pour connaître les limites', x: 'Une fermeture de deux heures ne permet pas toutes les méthodes. Nous le disons avant de préparer le matériel.' },
        { t: 'Pour revenir au bon moment', x: 'La lecture suivante tient compte du premier traitement et de l’occupation, au lieu d’une date choisie au hasard.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Paris 8e : préparer l’heure creuse, pas une grande opération',
      faire: [
        'Noter l’**heure exacte** du signalement et l’appareil le plus proche.',
        'Préserver le **piège** ou la capsule jusqu’à la photo.',
        'Transmettre les **consignes d’alarme** par un canal sûr.',
        'Prévoir une **zone de repli** pour le petit déjeuner ou la pause.',
        'Mettre les **aliments** hors de la zone à examiner.',
      ],
      eviter: [
        'Annoncer une **réouverture immédiate** avant de connaître le produit.',
        'Débrancher un **équipement sensible** sans son responsable.',
        'Laisser la **clé du sous-sol** avec une équipe absente.',
        'Pulvériser entre deux **clients** pour cacher le problème.',
        'Changer tous les **pièges** de place avant la lecture.',
      ],
      note: 'Un insecte clair s’est montré dans une salle de pause ? Vérifiez d’abord ses traits avec notre page sur le [petit cafard brun](/blog/petit-cafard-marron-clair).',
    },
    tarifsIntro: 'Pour des cafards dans le 8e, le devis précise deux choses que l’on oublie parfois : la fenêtre pendant laquelle nous pouvons travailler et le temps nécessaire avant la reprise. Le tarif dépend de la surface active, de l’espèce et des accès, pas d’une majoration parce qu’il fait nuit.',
    garantie: {
      titre: 'Un cafard revient après la nuit de traitement dans le 8e : que vaut la garantie ?',
      paras: [
        'Une blatte observée le lendemain n’est pas forcément un échec. Transmettez l’heure, la photo et le nombre de captures. Pendant **douze mois**, si une réapparition concerne les pièces traitées, le contrôle et la reprise se font dans les conditions de l’attestation. Un piège non déplacé rend la comparaison plus fiable.',
        'Si l’insecte apparaît dans un autre étage, une nouvelle machine ou le local d’un voisin, nous reconstituons la chronologie. Le premier traitement ne couvre pas automatiquement cette extension. Notre rapport aide néanmoins le gestionnaire à décider s’il faut élargir le devis ou simplement surveiller.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux et restaurants de Paris 8e : tenir un calendrier de lutte contre les cafards',
      intro: 'Une entreprise ne peut pas traiter chaque signalement comme une découverte. Un registre daté permet au responsable de voir si la même pièce revient, si un accès a été refusé et si une action a réellement été vérifiée.',
      items: [
        { t: 'Hôtellerie', x: 'Une date par chambre signalée, un contrôle de l’office et des consignes transmises aux équipes d’étage, avec un suivi des retours clients.' },
        { t: 'Restauration', x: 'Le contrôle se place après le nettoyage et avant la production. Notre [guide du restaurateur](/blog/restaurant-plan-lutte-nuisibles) détaille les documents à conserver.' },
        { t: 'Bureaux', x: 'Pièges dans les tisaneries, responsable par étage et intervention hors réunions. Les captures décident si le bâtiment entier doit être revu, étage par étage.' },
        { t: 'Gestionnaires d’immeubles', x: 'Portes, caves, parkings et locaux à déchets : les accès sont regroupés sur un même calendrier, avec les refus consignés. Un parking se contrôle au bas des murs et autour des grilles d’évacuation.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les cafards à Paris 8e : une routine selon l’heure',
      items: [
        { t: 'Chaque soir', x: 'Rincez les tasses, videz les restes et notez toute flaque sous une machine. L’appareil doit rester propre avant de rester en veille.' },
        { t: 'Chaque vendredi', x: 'Dans un bureau, retirez les fruits et refermez le café. Pour un hôtel ouvert, transmettez plutôt un relevé clair à l’équipe du week-end.' },
        { t: 'À chaque livraison', x: 'Contrôlez le fond du carton et sa bande adhésive avant le rangement. L’emballage vide n’a aucune raison de passer la nuit en réserve.' },
        { t: 'Une fois par trimestre', x: 'Faites relire les pièges, puis comparez les étages. Une surveillance régulière voit mieux un déplacement qu’une recherche organisée après la panique. Si deux relevés de suite sont vides, on garde les pièges et on allège simplement les visites.' },
        { t: 'Après des travaux', x: 'Demandez les plans des tuyaux modifiés et vérifiez les joints avant de fixer le nouveau meuble.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Paris 8e (75008) : quand le prochain rendez-vous est dans quelques heures',
      paras: [
        'Le service du soir approche, une chambre doit être remise ou une réunion commence : l’**urgence** est aussi une question de temps disponible. Expliquez ce qui ne peut pas bouger et ce qui peut fermer. Nous vous dirons si un traitement est réaliste ou s’il faut d’abord protéger et surveiller.',
        'Appelez le **07 68 07 72 19**, sept jours sur sept, ou transmettez la photo sur WhatsApp. L’**exterminateur** doit pouvoir trouver l’accès, le contact et l’heure de reprise à son arrivée. C’est avec ces trois données que le premier passage devient utile, même en pleine nuit.',
      ],
    },
    mairieNote: 'Pour un logement ou un immeuble du **8e**, prévenez en premier le **bailleur** ou le **syndic**. La mairie d’arrondissement peut orienter une situation d’hygiène qui persiste. Pour un hôtel ou un restaurant, le responsable doit traiter le signalement et conserver les preuves de ses actions, sans attendre l’intervention d’un tiers.',
  },
}

export default fiche
