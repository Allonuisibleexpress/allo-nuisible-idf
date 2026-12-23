import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Bussy-Saint-Georges, refonte du 23/12/2026. Angle : on vient d’emménager et on découvre des fourmis (ce que l’on hérite d’un
// balcon, d’une dalle, d’un jardin, d’un vieux mur ou d’un voisinage de verdure).
// Faits : Insee RP 2023 (77058 : ancienneté d’emménagement, 9 006 appartements, 3 280 maisons, périodes, statut, 4 hôtels et
// 434 chambres), geo.api.gouv.fr, article Wikipédia (ville nouvelle depuis 1985, occupation des sols 2018, parc du Génitoy et lacs
// artificiels, forêt de Ferrières, vieux village, genêts du Génitoy, parcs d’activités, golf, climat).
// 41,3 % = (1 620 + 3 126) / 11 504 ; 90,4 % = (6 435 + 3 534) / 11 028 ; 33,7 % = (1 242 + 2 640) / 11 504.
// Aucune commune limitrophe n’a de page fourmis : Champs-sur-Marne est citée comme proche, en disant qu’elle ne touche pas Bussy.
// Écartés : entreprises et personnes nommées, lieux de culte, crèches, date de la tour, emplacement exact du sentier photographié.
const GEO = geo('77058', 'Bussy-Saint-Georges')
const WIKI_VILLE = wiki('Bussy-Saint-Georges', 'ville nouvelle de Marne-la-Vallée, occupation des sols, vieux village, parc et ferme du Génitoy, forêt de Ferrières, parcs d’activités, climat')
const INSEE_BSG = { label: 'Insee, dossier complet, Bussy-Saint-Georges (77058) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77058' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Les cartons sont à peine ouverts et une file traverse déjà la cuisine. À Bussy-Saint-Georges, quatre ménages sur dix vivent dans leur logement depuis moins de cinq ans : la scène n’a rien d’extraordinaire. Ces fourmis étaient peut-être là avant vous. Nous vous aidons à comprendre d’où elles viennent, à prévenir la bonne personne et à éliminer la colonie.',
  societe: {
    titre: 'Société de désinsectisation à Bussy-Saint-Georges (77600) : vous découvrez les lieux, nous aussi',
    paras: [
      'Un logement que l’on connaît depuis vingt ans livre ses secrets : on sait quelle fenêtre ferme mal et quel mur prend l’eau. Quand on vient d’arriver, on ne sait rien. Or à Bussy-Saint-Georges, **4 746 ménages** sur 11 504, soit **41,3 %**, étaient installés depuis moins de cinq ans au recensement de 2023 (Insee). La ville compte **27 498 habitants**, et une partie d’entre eux apprend encore à lire sa propre cuisine.',
      'Pour une **société de désinsectisation**, cette situation change l’entretien. Au lieu de demander « depuis quand les voyez-vous ? », nous demandons ce que vous avez trouvé en arrivant : bacs de plantes sur le balcon, terrasse posée par un prédécesseur, plinthe repeinte, trappe jamais ouverte. Le technicien fait alors le tour avec vous. À la fin, vous savez d’où sort la file, mais aussi où se trouvent la gaine et les joints à surveiller.',
      'Nous venons de **Saint-Maurice**, sept jours sur sept, en soirée si vos journées sont prises par l’installation. Tous les techniciens détiennent le **Certibiocide**. Un nouveau logement peut réserver d’autres découvertes : des piqûres alignées au réveil se traitent sur la page [punaises de lit à Bussy-Saint-Georges](/punaises-de-lit/bussy-saint-georges), et des sauts autour des chevilles sur la page [puces à Bussy-Saint-Georges](/puces/bussy-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '41,3 %', texte: 'des ménages de Bussy occupent leur logement depuis moins de cinq ans (Insee, 2023). Le recensement ne parle pas de fourmis ; il dit simplement combien de personnes ignorent encore l’histoire de leurs murs.', source: INSEE_BSG },
    { valeur: '90,4 %', texte: 'des résidences principales ont été achevées entre 1991 et 2020 (Insee, 2023). Récent ne veut pas dire étanche : une ouvrière de quelques millimètres passe là où un joint s’est décollé.', source: INSEE_BSG },
    { valeur: '3 à 5 mm', texte: 'c’est la longueur d’une ouvrière Lasius niger, la fourmi noire des jardins. Elle franchit sans effort un espace que vous ne verrez qu’en vous mettant à genoux avec une lampe.', source: WIKI_LASIUS },
    { valeur: '12 mois', texte: 'sur douze : la fourmi pharaon vit toute l’année dans les immeubles chauffés. Emménager en décembre ne protège donc pas d’une mauvaise surprise dans la salle de bains.', source: WIKI_PHARAON },
  ],
  quartiers: {
    titre: 'Fourmis à Bussy-Saint-Georges : cinq héritages possibles quand on emménage',
    intro: 'On hérite d’un logement avec ses abords. Balcon, dalle, jardin, vieux mur, parc voisin : chacun peut avoir hébergé une colonie avant votre arrivée, ou n’avoir aucun lien avec elle. Cette visite de la ville sert à poser les bonnes questions, pas à désigner des adresses.',
    zones: [
      {
        nom: 'Au pied des résidences : la dalle et la haie',
        texte: 'Avec **9 006 appartements** pour 3 280 maisons (Insee, 2023), près de trois logements sur quatre se trouvent ici en collectif. Au rez-de-chaussée, regardez par la fenêtre avant de regarder l’évier. Une promenade dallée, une haie basse, un jardinet contre la façade : une colonie de fourmis noires peut y loger et passer sous votre baie. Dans les étages, cette piste devient moins évidente et nous examinons d’abord le balcon et les gaines.',
        photo: photoVille('bussy-saint-georges', 'promenade-oiseraie.jpg', 'Promenade dallée entre des arbres et une résidence blanche à balcons, à Bussy-Saint-Georges', 'La **promenade de l’Oiseraie** : dalles, haie, façade, trois éléments à observer quand on emménage au rez-de-chaussée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Oiseraie_-_Bussy-Saint-Georges_(FR77)_-_2025-08-01_-_1.jpg'),
      },
      {
        nom: 'Bacs de bois et jardinières : le cadeau du précédent occupant',
        texte: 'À l’entrée de la **passerelle Nautilus**, de longues jardinières en bois courent le long de l’allée. Sur un balcon, le même équipement est parfois laissé par la personne qui part. Avant de le garder, videz une poignée de terre, regardez dessous et tapotez les planches. Terre qui grouille : le nid est sans doute dans le bac. Planches molles et sciure : pensez à la charpentière. Rien de tout cela : arrosez et profitez.',
        photo: photoVille('bussy-saint-georges', 'passerelle-nautilus.jpg', 'La passerelle Nautilus de Bussy-Saint-Georges, arches blanches en spirale au-dessus d’une allée bordée de jardinières', 'Les jardinières de la **passerelle Nautilus** : chez vous, un bac hérité se vérifie avant d’être collé à la porte-fenêtre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passerelle_Nautilus_-_Bussy-Saint-Georges_%28FR77%29_-_2025-08-09_-_1.jpg'),
      },
      {
        nom: 'Avenue du Golf : le jardin que d’autres ont planté',
        texte: 'Pelouses, grands arbres et hautes haies accompagnent l’**avenue du Golf**. Dans une maison, le jardin reçu en même temps que les clés a déjà ses habitants. Laissez-lui une saison avant de tout bouleverser. Repérez les dalles qui bougent, la bordure d’où sort de la terre fine, l’arbuste qui touche le volet. Seule la colonie dont les ouvrières entrent dans la maison appelle un traitement ; les autres font partie du terrain.',
        photo: photoVille('bussy-saint-georges', 'avenue-golf.jpg', 'L’avenue du Golf bordée d’arbres à Bussy-Saint-Georges', 'L’**avenue du Golf** entre ses pelouses : un jardin reçu avec la maison se découvre avant de se traiter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Golf_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Le bâti ancien : un mur plus âgé que la ville nouvelle',
        texte: 'Bussy a gardé une église achevée à la fin du XVIe siècle, un lavoir et quelques murs que l’urbanisme de 1985 n’a pas effacés. Sur le sentier de notre photo, l’enduit écaillé laisse voir la pierre ; en face, une canisse et des lauriers. Si vous achetez dans le bâti ancien, seulement **105** résidences principales d’avant 1919 selon l’Insee, regardez les fentes à hauteur de main. Une file peut y disparaître et ressortir dans la pièce du fond.',
        photo: photoVille('bussy-saint-georges', 'chemin-bergers.jpg', 'Sentier d’herbe entre un vieux mur à l’enduit écaillé et une haie de laurier doublée d’une canisse, à Bussy-Saint-Georges', 'Le **chemin des Bergers** et son enduit écaillé : dans une maison ancienne, chaque fente se suit du doigt avant d’être rebouchée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Bergers_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Le parc du Génitoy : un voisin vert à laisser vivre',
        texte: 'Le nom viendrait des **genêts** qui poussaient là en abondance. Aujourd’hui, le parc offre des allées sablées, des pelouses et des lacs artificiels au sud de la ville. On y croise des fourmis en marchant, et cela n’a rien d’un avertissement pour les logements voisins. Au retour, inspectez plutôt votre propre seuil. Ce que vous rapportez de la promenade se secoue sur le paillasson ; ce qui entre en file chaque jour vient d’un nid proche.',
        photo: photoVille('bussy-saint-georges', 'parc-genitoy-allee.jpg', 'Une large allée sablée bordée de pelouses et d’arbres dans le parc du Génitoy à Bussy-Saint-Georges', 'Une allée du **parc du Génitoy** : les fourmis du sable et de l’herbe sont chez elles, inutile d’y chercher les vôtres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_G%C3%A9nitoy_-_Bussy-Saint-Georges_%28FR77%29_-_2025-08-09_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Faire connaissance : les quatre fourmis possibles dans un logement de Bussy-Saint-Georges',
    intro: 'Vous ne connaissez pas encore vos voisins de palier, voici déjà celles qui pourraient partager l’adresse. Leur taille se lit sur une photo prise à côté de l’une de vos nouvelles clés.',
    items: [
      {
        nom: 'Celle qui habitait le jardin : la fourmi noire (Lasius niger)',
        texte: 'Une ouvrière foncée de **3 à 5 mm**, une colonie de 5 000 à 15 000 individus selon la saison, une reine qui peut atteindre une vingtaine d’années. Faites le calcul : le nid sous la terrasse est peut-être plus ancien que votre bail. Changer d’éponge ou de produit ménager n’y fera rien. Il faut un appât que les ouvrières ramènent chez elles, déposé là où elles passent déjà.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Bussy, sa reine a pu s’installer sous la terrasse bien avant votre déménagement.' },
      },
      {
        nom: 'Celle qui habitait l’immeuble : la fourmi pharaon (Monomorium pharaonis)',
        texte: 'Elle est jaune pâle, ne dépasse pas **2,5 mm** et ne dépend d’aucun jardin. Immeubles chauffés, résidences, hôpitaux : son territoire est intérieur. Un nouvel occupant peut la prendre pour une poussière et la découvrir en rangeant sa trousse de toilette. Ne vaporisez rien, vous n’atteindriez que les ouvrières visibles. Demandez discrètement au voisin d’à côté s’il en voit aussi, puis envoyez-nous une image.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : en appartement, elle n’a pas suivi vos cartons par la pelouse, elle vit dans le bâtiment.' },
      },
      {
        nom: 'Celle qui révèle un défaut caché : la charpentière (Camponotus ligniperda)',
        texte: 'Une fourmi de **7 à 15 mm** au pied d’une porte-fenêtre en bois, d’un bac ou d’un abri de jardin doit vous faire chercher l’humidité. Elle y creuse des galeries, et la sciure qui tombe trahit l’endroit. Les ailées sortent surtout en mai et en juin. Dans un logement que l’on découvre, elle a au moins un mérite : elle montre un bois **humide ou abîmé** que personne n’avait signalé.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : si elle vous accueille, faites vérifier le bois avant de poser le nouveau parquet.' },
      },
      {
        nom: 'Celle qui habitait l’allée : la fourmi des gazons (Tetramorium)',
        texte: 'Brun foncé et de petite taille, elle se tient dans l’herbe, sous les dalles et entre les pavés. Sur le chemin qui mène à votre porte, elle ne vous doit rien et ne vous coûte rien. Son cas change lorsque le seuil est fendu et qu’elle explore l’entrée. Un point d’appât, un joint repris ensuite, et chacun retrouve son côté de la porte.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : entre les dalles d’une résidence, on la contourne ; dans l’entrée, on l’appâte.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des fourmis dans une ville aussi neuve que Bussy-Saint-Georges ?',
    paras: [
      'Une ville neuve n’est pas posée sur un terrain vide. En 1968, l’Insee recensait **210 logements** à Bussy ; ils sont **12 394** en 2023. Depuis 1985, la commune fait partie du périmètre de la ville nouvelle de Marne-la-Vallée, et les chantiers s’y sont succédé. La terre, elle, est toujours là, sous les pelouses et autour des dalles. Les fourmis du sol n’ont besoin ni d’un vieux mur ni d’un bâtiment négligé.',
      'La verdure fait partie du décor : en 2018, **28,9 %** du territoire était couvert de forêts et 25,6 % de terres arables, d’après Wikipédia. La forêt de Ferrières, l’étang de la Broce et les pelouses du Génitoy se visitent sans crainte. Au jardin, les fourmis aèrent le sol et recyclent les débris, explique l’université du Kentucky, qui réserve le traitement aux colonies qui entrent ou qui causent des dégâts.',
      'Les murs de trente ans méritent un regard, sans dramatiser. **58,4 %** des résidences principales datent de 1991 à 2005 (Insee). Depuis, un store a pu être fixé, une fibre tirée, une baie remplacée. Chaque perçage dont le tour n’a pas été rebouché peut servir. L’université du Kentucky conseille de suivre la piste, puis de calfeutrer seuils, fenêtres et passages de câbles ou de tuyaux.',
      'Il faut enfin compter avec les petites surfaces. Un tiers des résidences principales, **33,7 %**, n’a qu’une ou deux pièces (Insee, 2023). Dans un studio, la cuisine, le bureau et le lit se partagent quelques mètres. Une file y paraît énorme, alors que le traitement tient parfois dans une seule fente. L’espace réduit a un avantage : on trouve plus vite l’entrée. Il a une exigence : aucune nourriture ne doit concurrencer l’appât.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bussy-Saint-Georges (77600) : la visite que vous auriez aimé faire avant de signer',
    etapes: [
      { t: 'Le questionnaire d’arrivée', x: 'Quand avez-vous eu les clés ? Qu’a laissé l’ancien occupant ? Quelle pièce donne sur une dalle ou un balcon ? Avec ces réponses et une photo par WhatsApp, nous donnons un avis et un tarif : **dès 120 € TTC** en appartement, devis gratuit pour une maison, un jardin ou un local ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Le tour du propriétaire, ou du locataire', x: 'L’espèce est identifiée, puis la file remontée jusqu’à son entrée. Le technicien ouvre la trappe que vous n’aviez pas remarquée, éclaire l’arrière de l’évier, soulève un bac, regarde la dalle. Vous l’accompagnez et prenez des notes, elles vous resserviront.' },
      { t: 'La pose de l’appât', x: 'Le **gel professionnel** adapté à la fourmi est placé sur son passage, hors de portée des enfants et des animaux. Les ouvrières l’emportent au nid et la reine en reçoit sa part, d’où l’élimination de la colonie. Un nid accessible dans la terre, un bac ou une boiserie est traité sur place.' },
      { t: 'La remise en ordre', x: 'La baisse est en général visible sous **48 heures** ; l’extinction demande parfois plusieurs semaines. Les entrées sont fermées ensuite, avec un contrôle et un second passage si besoin. Vous recevez une attestation et une garantie d’**un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bussy-Saint-Georges (77600) : cinq situations types de nouveaux arrivants',
    cas: [
      { t: 'Situation type 1 : la première nuit au rez-de-chaussée', x: 'Le matelas est par terre, une file noire longe déjà la baie. Le joint du rail s’est décollé sur quelques centimètres. Nous posons le gel à cet endroit, conseillons de surélever les cartons de nourriture et prévoyons la reprise du joint après l’arrêt des passages.' },
      { t: 'Situation type 2 : le studio meublé près de la gare', x: 'Le locataire découvre des fourmis claires derrière la bouilloire. Le meublé appartient au bailleur, la gaine à l’immeuble. L’occupant envoie ses photos au propriétaire, l’exterminateur confirme l’espèce et l’appât est placé près de l’arrivée d’eau.' },
      { t: 'Situation type 3 : la maison au jardin en friche', x: 'Trois colonies dans l’herbe, une seule qui entre. Elle suit une branche appuyée contre le volet. Nous traitons son point d’entrée et la partie du nid accessible. Les deux autres restent en place, et la branche part au compost.' },
      { t: 'Situation type 4 : le vieux bac de balcon', x: 'La jardinière laissée par le précédent occupant fuit sur le plancher et perd de la sciure. De grandes fourmis en sortent le soir. Les galeries sont traitées, le bac évacué, le bois du balcon examiné pour vérifier qu’il est sain.' },
      { t: 'Situation type 5 : le local commercial repris avant l’ouverture', x: 'Pendant les travaux, une file apparaît dans la future réserve. C’est le bon moment : les étagères sont vides et les passages visibles. Le traitement précède l’arrivée des denrées, puis les percements sont rebouchés par le corps de métier concerné.' },
    ],
  },
  quiPaie: {
    titre: 'Des fourmis dès l’emménagement à Bussy-Saint-Georges : à qui le dire, et qui paie ?',
    paras: [
      'En location, la date joue pour vous si vous écrivez vite. Des fourmis présentes dès les premiers jours laissent penser que la colonie était déjà installée. L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement **décent**, exempt d’infestation de nuisibles et de parasites. Envoyez un message daté avec des photos, demandez une réponse écrite et conservez l’échange. À Bussy, **46,4 %** des ménages sont locataires (Insee, 2023).',
      'Vous avez acheté ? Vous rejoignez les **51,5 %** de ménages propriétaires, et le traitement de votre logement vous revient en principe. Relisez toutefois les documents reçus lors de la vente si un bois est abîmé, et parlez-en au professionnel qui vous a accompagné. Dans un immeuble, distinguez votre lot de ce qui est commun : gaine, hall, façade et pied de bâtiment passent par le **syndic**.',
      'Le nouveau venu ignore parfois comment joindre le gestionnaire. Cherchez son nom dans le hall ou sur l’avis de charges. La désinsectisation des parties communes compte parmi les charges récupérables, selon service-public.fr. En cas de blocage, l’ADIL informe gratuitement et le conciliateur de justice peut être saisi. Notre article [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) complète ce résumé.',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager à Bussy et il y a des fourmis : que faire le premier jour ?', a: 'Photographiez-les, marquez leur point d’entrée et mettez la nourriture dans des boîtes fermées. Prévenez ensuite le bailleur, ou le syndic si une partie commune est en cause. Ne videz pas d’aérosol dans l’appartement : vous perdriez la piste, qui est votre meilleur indice.' },
    { q: 'Les fourmis ont-elles pu arriver dans mes cartons ?', a: 'Quelques ouvrières, peut-être. Une file organisée qui sort d’un mur ou d’un seuil fait plutôt penser à une colonie déjà proche. Vérifiez d’abord les objets venus d’un jardin : pots, coussins, bois. Laissez-les dehors ou sur le balcon le temps d’un examen.' },
    { q: 'Mon appartement a moins de dix ans : est-ce une malfaçon ?', a: 'La présence de fourmis ne le prouve pas. Un joint qui se rétracte ou un perçage oublié leur suffit. Si vous constatez aussi une fissure, une infiltration ou un bois qui gondole, signalez-le par écrit au syndic ou au constructeur. Notre attestation décrit les zones traitées, elle ne remplace pas une expertise.' },
    { q: 'Quel tarif pour un studio ou un deux-pièces à Bussy-Saint-Georges ?', a: 'Le traitement d’un appartement commence à **120 € TTC**. Nous confirmons le montant après avoir vu vos photos, avant le rendez-vous. Pour une maison, une terrasse, un hôtel ou une boutique, le devis est gratuit et tient compte des accès et de l’espèce.' },
    { q: 'L’état des lieux est signé : est-il trop tard pour signaler les fourmis ?', a: 'Non, signalez-les sans attendre. Un écrit daté, avec des images, montre à quel moment vous les avez vues. Indiquez la pièce et l’endroit. L’ADIL peut vous dire quelle forme donner à votre demande si le bailleur ne répond pas ou conteste.' },
    { q: 'Je reprends les plantes de l’ancien locataire : dois-je m’en méfier ?', a: 'Un peu, le temps d’une inspection. Soulevez le pot, regardez la soucoupe, grattez la surface de la terre. Si des dizaines d’ouvrières s’agitent, éloignez la plante de la porte-fenêtre et envoyez-nous une photo. Une plante sans activité peut rejoindre le salon sans précaution particulière.' },
    { q: 'Mon logement est au quatrième étage : comment une fourmi de jardin y monte-t-elle ?', a: 'Par une façade, un bac de balcon ou un passage technique, et la jardinière est la première chose à soulever. Si l’insecte est jaune pâle et minuscule, il ne vient pas d’un jardin. La hauteur ne protège donc pas, mais elle réduit la liste des endroits à examiner.' },
    { q: 'La forêt de Ferrières ou les lacs du Génitoy amènent-ils des fourmis dans les logements ?', a: 'Ce n’est pas la première piste à suivre. Ces espaces abritent des insectes, comme tout milieu vert, mais une file dans votre entrée part d’un point bien plus proche. Cherchez-le à quelques pas : bordure, dalle, haie, bac. Le parc peut continuer d’être votre promenade du dimanche.' },
    { q: 'Nous allons poser un parquet : faut-il traiter avant ou après ?', a: 'Avant, si une file circule. Un revêtement neuf cacherait la fente et compliquerait la recherche. Laissez la zone ouverte jusqu’à la disparition des ouvrières, faites reprendre le joint ou la fissure, puis posez. Prévenez l’artisan pour qu’il ne recouvre pas les points d’appât.' },
    { q: 'Des fourmis dans une boîte électrique : qui doit intervenir ?', a: 'N’y introduisez ni gel, ni bombe, ni tournevis. Coupez le circuit si un appareil fonctionne mal et faites venir un électricien. Nous traitons la piste autour, à distance des conducteurs. Signalez cette situation dès l’appel, même si les ouvrières semblent peu actives.' },
    { q: 'Je loue pour quelques mois seulement : cela vaut-il la peine de traiter ?', a: 'Une colonie ne tient pas compte de la durée du bail. Prévenez le propriétaire, car c’est son bien qui est concerné, et ne commandez rien à ses frais sans accord. Une intervention simple dans une pièce peut vous rendre la cuisine agréable pour le reste du séjour.' },
    { q: 'Des fourmis ailées sortent d’une cloison trois semaines après mon arrivée : est-ce inquiétant ?', a: 'C’est à prendre au sérieux, car un nid peut se trouver dans le bâtiment. Gardez un insecte dans un pot et notez l’endroit exact. L’[outil d’identification](/identifier-nuisible) donne une première idée. Si un bois est creusé, ne le poncez pas et ne le peignez pas : nous devons le voir avant de proposer un traitement.' },
    { q: 'Le fumigène laissé dans le placard par l’ancien occupant peut-il servir ?', a: 'Mieux vaut le rapporter en déchèterie, avec les autres produits dont vous ignorez l’âge. L’université du Kentucky constate que ces diffuseurs n’atteignent pas les insectes cachés. Vous auriez dérangé tout le logement pour un nid resté intact.' },
    { q: 'Combien de temps avant de retrouver une cuisine normale ?', a: 'Vous pouvez y cuisiner pendant le traitement, en rangeant tout après usage. Les passages diminuent en général sous **48 heures**. L’université de Californie situe la nette baisse entre cinq et dix jours et rappelle qu’une colonie peut résister plusieurs semaines. Attendez ce terme pour remplir les étagères du bas.' },
    { q: 'Avec un chat qui explore déjà tout, où mettez-vous le gel ?', a: 'Là où sa patte ne passe pas : fente, arrière de plinthe, vide derrière un meuble fixe. Montrez-nous ses cachettes et l’endroit de sa gamelle. Pendant quelques jours, une porte fermée peut être la solution la plus simple. Les emplacements vous sont tous indiqués.' },
    { q: 'Le gardien me dit que l’immeuble a déjà été traité : est-ce possible d’en avoir encore ?', a: 'Oui. Demandez quelle espèce avait été trouvée, à quelle date et dans quels logements. Un traitement du hall n’atteint pas forcément une colonie de façade. Ces renseignements nous évitent de recommencer à zéro et permettent au syndic de comparer les deux passages.' },
    { q: 'Puis-je obtenir une intervention urgente le dimanche de mon déménagement ?', a: 'Vous pouvez nous appeler, nous travaillons aussi le dimanche. Décrivez ce qui fait l’urgence : lit d’enfant envahi, denrées touchées, ailées qui sortent d’une cloison. Nous convenons alors d’un créneau. En attendant, montez le lit loin du mur concerné et gardez les draps au-dessus du sol.' },
    { q: 'Les restaurants et hôtels de Bussy peuvent-ils être traités de nuit ?', a: 'L’horaire se discute avec chaque établissement, tôt le matin ou après la fermeture. Le gel ne demande pas de vider le bâtiment. Il est placé loin des denrées, et l’attestation est remise au responsable pour ses documents d’hygiène.' },
    { q: 'Je cherche encore mon logement dans le secteur : quelles communes couvrez-vous ?', a: 'Toute la Seine-et-Marne nous est accessible, dont Bussy-Saint-Martin, Guermantes, Collégien, Ferrières-en-Brie, Jossigny et Chanteloup-en-Brie, qui touchent Bussy. À l’ouest, sans être limitrophe, [Champs-sur-Marne](/fourmis/champs-sur-marne) a sa page. La méthode est la même partout : [traitement des fourmis](/services/fourmis).' },
    { q: 'Que dois-je garder comme papiers après le traitement ?', a: 'L’attestation, vos premières photos et les échanges avec le bailleur ou le syndic. La garantie d’**un an** porte sur les zones traitées, mentionnées sur le document. Si la file reprend au même endroit, joignez-le à votre message : le technicien retrouvera aussitôt l’espèce et les points d’appât.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_BSG, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Bussy-Saint-Georges (77600) : 7 choses à savoir avant de vider les cartons',
      points: [
        '**Ce n’est pas forcément récent** : la colonie peut être là depuis des années.',
        '**Écrivez dès la découverte** au bailleur ou au syndic, avec une photo datée.',
        '**Ne pulvérisez pas** : la file montre le trou que vous cherchez.',
        '**Vérifiez l’héritage** : bacs, dalles, branches, bois du balcon.',
        '**Une fourmi jaune pâle** concerne peut-être aussi les voisins.',
        '**Dès 120 € TTC** en appartement, maison et local sur devis gratuit ([détail des tarifs](/tarifs/fourmis)).',
        '**Un an de garantie** sur les zones traitées, avec attestation.',
      ],
    },
    barometre: 'Les données de logement citées viennent du recensement, les tailles et délais d’universités ou d’articles encyclopédiques. Une installation récente n’indique rien sur la présence de fourmis ; elle rend seulement leur origine plus difficile à deviner seul.',
    interventionNote: 'Pour mettre un nom sur la fourmi qui vous a accueilli, feuilletez les [espèces de fourmis d’Île-de-France](/fourmis). Si elle a des ailes, l’article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) est le bon point de départ.',
    methodes: {
      titre: 'Traitement anti-fourmis à Bussy-Saint-Georges : apprivoiser le logement, éliminer la colonie',
      intro: 'Nous partons d’un lieu que personne ne connaît bien, vous compris. La méthode consiste donc à éclairer d’abord, à traiter ensuite, et à vous laisser un logement plus lisible qu’à votre arrivée.',
      items: [
        { t: 'Lire le bâtiment', x: 'Gaine, trappe, rail de baie, sortie de câble : le technicien localise les points de passage possibles et raye ceux qui sont sains. La liste se réduit en quelques minutes, surtout dans une petite surface.' },
        { t: 'Appâter sur mesure', x: 'Un gel pour la fourmi noire, un autre choix pour la pharaon : le traitement dépend de l’espèce, de la pièce et de ses occupants. Quelques touches suffisent si elles sont sur la bonne ligne.' },
        { t: 'Traiter ce qui a été laissé', x: 'Bac de terre habité, planche creusée, dalle mobile : le nid accessible est traité directement. L’objet sans valeur peut ensuite être évacué, après l’accord du bailleur s’il lui appartient.' },
        { t: 'Garder les bons gestes', x: 'Pas d’aérosol, pas de lavage de la piste, pas de miettes concurrentes. Ces trois règles tiennent sur un papier collé au réfrigérateur, entre l’adresse de l’école et le code de la porte.' },
        { t: 'Refermer proprement', x: 'Quand la circulation a cessé, seuils et percements sont calfeutrés. La végétation est écartée des murs, comme le recommande l’université de Californie. Vous saurez désormais où regarder au printemps.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Bussy-Saint-Georges : ce que nous apportons à un nouvel habitant',
      items: [
        { t: 'Un premier avis facile à comprendre', x: 'Une photo, une réponse en français courant : l’espèce probable, ce qu’il faut faire et ce qu’il ne faut pas toucher.' },
        { t: 'Un tarif connu d’avance', x: 'Vous avez assez de factures d’installation. L’appartement débute à 120 € TTC, le reste passe par un devis gratuit.' },
        { t: 'Un technicien qui explique', x: 'Certifié Certibiocide, il montre les accès, les gaines et les joints au lieu de travailler dans son coin.' },
        { t: 'Une preuve écrite', x: 'L’attestation indique l’espèce et les zones traitées, utile face à un bailleur, un syndic ou un inspecteur.' },
        { t: 'Des rendez-vous compatibles', x: 'Soirées et week-ends sont possibles, entre la livraison du canapé et le passage de l’électricien.' },
        { t: 'De la discrétion', x: 'Vous n’avez pas envie de rencontrer le voisinage avec un fourgon marqué ? Demandez le véhicule banalisé.' },
      ],
    },
    attente: {
      titre: 'Entre deux cartons à Bussy-Saint-Georges : préparer la venue du technicien',
      faire: [
        'Ouvrir en premier le carton **« cuisine »** et fermer les denrées.',
        'Laisser un passage libre devant l’**évier** et la baie.',
        'Rechercher la **trappe** de gaine et la signaler.',
        'Réunir les **bacs et pots** hérités au même endroit.',
        'Noter le nom du **syndic** ou du gestionnaire.',
      ],
      eviter: [
        'Repeindre ou poncer la **plinthe** d’où elles sortent.',
        'Coller un **meuble** contre la fente active.',
        'Utiliser un **produit sans étiquette** trouvé sous l’évier.',
        'Jeter la **terre d’un bac** dans la cour commune.',
        'Accuser le **voisin** avant de connaître l’espèce.',
      ],
      note: 'La file court déjà entre l’évier et la cafetière ? L’article [fourmis dans la cuisine : s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser) liste ce que vous pouvez faire avec une éponge et trois bocaux.',
    },
    tarifsIntro: 'À Bussy-Saint-Georges, le devis varie avec l’étage, la présence d’un jardin ou d’un balcon, le nombre de pièces visitées par les fourmis et l’état des bois. Précisez votre date d’arrivée et votre statut, locataire ou propriétaire : nous rédigerons le document au bon nom.',
    garantie: {
      titre: 'Garantie d’un an à Bussy-Saint-Georges : un premier printemps plus serein',
      paras: [
        'Le premier printemps dans un logement est celui des découvertes. Si, dans l’année, la même fourmi réapparaît dans une **zone traitée**, prévenez-nous : le technicien contrôle le passage et complète le traitement. L’attestation fait foi pour les emplacements. Un aérosol pulvérisé sur l’appât ou un perçage neuf au même endroit doivent nous être signalés.',
        'Une pièce que nous n’avons pas traitée, une autre espèce ou une colonie laissée au jardin sortent de ce cadre. Dans ce cas, nous refaisons un diagnostic à partir de vos photos et nous vous disons franchement si une intervention est utile. La garantie dure **un an**, quelle que soit la saison du traitement.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, commerces et résidences de Bussy-Saint-Georges : traiter sans gêner l’activité',
      intro: 'Les professionnels aussi prennent possession de locaux qu’ils n’ont pas construits. Un repérage au moment de l’installation évite de découvrir la première file devant un client.',
      items: [
        { t: 'Hôtels', x: 'L’Insee recense quatre hôtels et **434 chambres**. Le voyageur vient d’arriver, il remarque tout. Notez le numéro de chambre et la pièce d’eau concernée ; nous examinons aussi les chambres attenantes.' },
        { t: 'Restaurants et commerces alimentaires', x: 'La maîtrise des nuisibles est prévue par le règlement (CE) 852/2004. Nous traitons hors présence du public, à distance des aliments, et remettons une attestation.' },
        { t: 'Bureaux des parcs d’activités', x: 'Deux parcs s’étendent au sud, au bord de l’A4 (Wikipédia). Dans des bureaux, le coin café et les plantes en pot sont les premiers éléments vérifiés, avant les faux plafonds.' },
        { t: 'Syndics de résidences récentes', x: 'Un signalement isolé peut venir d’un balcon, trois signalements superposés d’une gaine. Nous aidons à faire la différence et traitons les parties communes sur commande du syndic.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Bussy-Saint-Georges : cinq vérifications de la première année',
      items: [
        { t: 'Le carnet du logement', x: 'Notez où se trouvent gaine, trappe et percements. Une page suffit, et elle servira pour les fourmis comme pour une fuite.' },
        { t: 'Le premier arrosage', x: 'Après avoir arrosé le balcon, regardez où l’eau s’écoule. Un bois qui reste mouillé deux jours est à corriger.' },
        { t: 'Les branches au contact', x: 'Taillez ce qui touche un volet ou une descente. En copropriété, demandez au syndic si l’arbre dépend des communs.' },
        { t: 'Le tour des câbles', x: 'Après la pose de la fibre ou d’un store, passez le doigt autour du percement et faites reboucher le vide.' },
        { t: 'Les contenants définitifs', x: 'Remplacez les paquets entamés du déménagement par des bocaux. Le sucre et les céréales y gagnent, les ouvrières y perdent.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bussy-Saint-Georges (77600) : quand le nouveau logement devient inconfortable',
      paras: [
        'Passer une soirée avec trois fourmis sur le plan de travail n’a rien de grave. Un lit d’enfant traversé par une file, des denrées professionnelles touchées ou des insectes ailés qui sortent d’un mur constituent en revanche une **urgence**. Mettez à l’abri ce qui doit l’être et gardez une photo de la piste, prise avant tout nettoyage.',
        'Le **07 68 07 72 19** est ouvert chaque jour, soirées comprises, et WhatsApp reçoit les images. Indiquez l’étage, le code d’entrée et l’endroit où stationner. L’exterminateur quitte Saint-Maurice avec des appâts pour plusieurs espèces : même si vous ne savez pas laquelle vous a précédé, il pourra commencer le traitement.',
      ],
    },
    mairieNote: 'Les fourmis des parcs, des promenades et des trottoirs de Bussy-Saint-Georges ne demandent aucune démarche. Un nouvel habitant contacte d’abord son bailleur ou son syndic. La mairie peut être utile si un logement présente un vrai problème de salubrité, au-delà de quelques insectes.',
  },
}
export default fiche
