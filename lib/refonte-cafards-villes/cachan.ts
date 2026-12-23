// Cafards à Cachan (94230), page refondue le 18/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94016) et dossier maquettes/outils/derat-blocs/dossiers/cachan.txt (extraits Wikipédia).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94016', 'Cachan')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une Bièvre enterrée sous les immeubles de la Plaine, un réseau de chaleur géothermique qui chauffe une partie importante des bâtiments, des studios d’étudiants près de la gare Arcueil-Cachan et les maisons du Coteau : à Cachan, les blattes trouvent de la chaleur en toute saison. Notre travail consiste à remonter jusqu’au foyer avant de traiter.',
  societe: {
    titre: 'Société de désinsectisation à Cachan (94230) : une petite ville très dense au fond de la vallée de la Bièvre',
    paras: [
      'Avec **31 103 habitants** sur seulement **2,79 km²** (Insee), Cachan dépasse les **11 100 habitants au km²**. La commune occupe toute la largeur de la vallée de la **Bièvre**, d’un coteau à l’autre, entre le plateau de Longboyau à l’est et celui de Châtillon à l’ouest. Selon Wikipédia, les logements collectifs représentent **75 %** des résidences principales, contre **23 %** de pavillons : trois ménages sur quatre vivent donc en immeuble, cuisine contre cuisine.',
      'Cette densité suffit à expliquer bien des infestations. La **blatte germanique**, un insecte blond-brun incapable de vivre au-dehors, voyage de logement en logement le long des canalisations, des gaines électriques et des joints de plinthes. Plus bas, dans les caves et le long des anciens bras de rivière, la **blatte orientale**, sombre et lourde, remonte des collecteurs. Avant d’ouvrir la moindre cartouche de gel, notre **société de désinsectisation** cherche à savoir laquelle des deux vous rend visite, et par quel chemin.',
      'Nos techniciens arrivent de **Saint-Maurice** et travaillent à Cachan sept jours sur sept, soirées et fins de semaine incluses. La même équipe y traite aussi rats, punaises, souris et puces, comme le détaillent nos autres pages : [dératisation à Cachan](/deratisation/cachan), [punaises de lit à Cachan](/punaises-de-lit/cachan), [souris à Cachan](/souris/cachan) et [puces à Cachan](/puces/cachan).',
    ],
  },
  chiffres: [
    { valeur: '11 160 hab/km²', texte: 'à Cachan (31 103 habitants sur 2,79 km²), soit plus du double de Thiais ou de Villeneuve-Saint-Georges. Plus les logements sont serrés, plus une colonie trouve vite un voisin à coloniser.', source: GEO },
    { valeur: '75 %', texte: 'des résidences principales sont des logements collectifs, d’après Wikipédia. Colonnes d’eau, gaines et locaux à poubelles partagés : ce sont les routes de la blatte germanique.', source: wiki('Cachan', 'logement') },
    { valeur: '53 %', texte: 'des habitants sont locataires (Wikipédia). Pour eux, savoir qui doit payer le traitement, du bailleur ou de l’occupant, est l’une des premières questions : la réponse est plus bas sur cette page.', source: wiki('Cachan', 'logement') },
    { valeur: '1 semaine', texte: 'au moins avant que le nombre de blattes visibles ne baisse nettement avec un gel appât, d’après l’université de Californie. Le résultat se mesure sur plusieurs semaines, à mesure que les jeunes sortent des capsules.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Cachan : la Bièvre, le centre, la gare et les coteaux passés en revue',
    intro: 'Cachan compte sept quartiers : le **Centre-ville**, le **Coteau**, la **Cité-Jardins**, la **Plaine-la Prairie**, la **Grange Ory**, **Saint-Jean** et **les Lumières**. Selon que vous habitez au-dessus de l’ancien lit de la rivière, près de la gare ou sur une pente plantée de pavillons, les blattes choisissent d’autres refuges.',
    zones: [
      {
        nom: 'La Plaine et l’ancien lit de la Bièvre',
        texte: 'Au fond de la vallée, la Bièvre coule désormais sous terre : son cours amont a été recouvert en 1910 jusqu’au moulin de Cachan, ses deux bras réunis et enterrés en 1900 en aval, et le bras mort couvert en 1952 avant d’être en partie remis en valeur en 2006 par la promenade des **Rives de Bièvre**. Des immeubles reposent aujourd’hui sur ce tracé. Ouvrages enterrés, réseaux d’assainissement et caves : c’est là que nous cherchons en priorité la blatte orientale, capable de remonter par les regards et les siphons des rez-de-chaussée.',
        photo: photoVille('cachan', 'rives-bievre.jpg', 'La promenade des Rives de Bièvre à Cachan', 'La **promenade des Rives de Bièvre** suit un ancien bras de la rivière : sous ces quartiers, collecteurs et caves abritent la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Rives_Bi%C3%A8vre_-_Cachan_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'Le Centre-ville, autour de la mairie',
        texte: 'Sous le beffroi de l’**hôtel de ville**, inauguré en 1935, et autour du **parc Raspail**, le plus grand de la commune, le centre réunit commerces, restaurants et immeubles de plusieurs époques. La **dalle du marché de la Plaine** et le parking souterrain qu’elle recouvre ont été réaménagés en 2005. Dans les boutiques alimentaires comme dans les appartements au-dessus, nous examinons d’abord les réserves, les moteurs de vitrines et les colonnes d’eau qui desservent les étages.',
        photo: photoVille('cachan', 'hotel-de-ville.jpg', 'Le beffroi de l’hôtel de ville de Cachan', 'Le **beffroi de la mairie** : au centre, quand un commerce de bouche occupe le bas d’un immeuble, nous vérifions les colonnes et la réserve.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Cachan_4.jpg'),
      },
      {
        nom: 'La gare Arcueil-Cachan et les logements étudiants',
        texte: 'Au nord, la gare **Arcueil-Cachan** du RER B sera rejointe par une station de la **ligne 15**, et un nouveau quartier se construit tout autour. La commune accueille aussi plusieurs établissements d’enseignement supérieur, donc des studios, des chambres et des colocations. Dans un petit logement, la kitchenette, le réfrigérateur posé sous le plan de travail et le micro-ondes sont les refuges favoris de la blatte germanique, qui peut arriver avec des cartons de rentrée ou un appareil de seconde main.',
        photo: photoVille('cachan', 'gare-arcueil-cachan.jpg', 'L’accès à la gare Arcueil-Cachan, rue de la Gare à Cachan', 'L’accès à la **gare Arcueil-Cachan** : studios, colocations et emménagements de rentrée font voyager les oothèques.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Acc%C3%A8s_Gare_Arcueil_Cachan_Rue_Gare_-_Cachan_(FR94)_-_2026-10-18_-_1.jpg'),
      },
      {
        nom: 'La Cité-Jardins',
        texte: 'Construite au début des années 1920 près de Bourg-la-Reine, la **Cité-Jardins** associe immeubles et grandes pelouses arborées. Les espaces verts n’attirent pas les blattes d’intérieur : ce qui compte, ce sont les **caves**, les **locaux à poubelles** et les conduits qui relient les logements d’une même entrée. Lorsqu’un habitant nous appelle, nous vérifions s’il est seul concerné ou si l’escalier entier l’est, car le traitement n’a pas la même ampleur.',
        photo: photoVille('cachan', 'cite-jardins.jpg', 'Pelouses et immeubles de la Cité-Jardins à Cachan', 'Les immeubles de la **Cité-Jardins** : derrière les pelouses, ce sont les caves et les conduits communs qui comptent pour les blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Jardins_Quartier_Gros_-_Cachan_(FR94)_-_2026-10-24_-_1.jpg'),
      },
      {
        nom: 'Le Coteau, la Grange Ory et Saint-Jean',
        texte: 'Sur les pentes, autour du jardin panoramique, des **vignes du coteau** et de l’église **Saint-Jean**, dominent les pavillons et les petits collectifs. Une maison à pignon de la Grange Ory n’a pas de gaine commune, mais nous y inspectons la **cave**, la chaufferie ou le cellier, les siphons rarement utilisés et les tuyaux qui traversent les murs. Les deux espèces y sont possibles : l’orientale au sous-sol, la germanique dans une cuisine où l’on a rapporté un carton ou un appareil déjà colonisé.',
        photo: photoVille('cachan', 'rue-grange-ory.jpg', 'Maisons à pignon, toits de tuiles et consoles de bois sous l’avant-toit rue de la Grange-Ory à Cachan', 'Les maisons de la **rue de la Grange-Ory** : dans les pavillons du coteau, la cave et les siphons sont les premières entrées à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Sud_Rue_Grange_Ory_-_Cachan_(FR94)_-_2026-10-18_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître un cafard à Cachan : 4 photos pour ne pas se tromper d’espèce',
    intro: 'Le cafard d’une kitchenette près de la gare et celui qui surgit d’un siphon dans une cave de la Plaine ne sont pas cousins proches. Regardez la taille, la teinte et le lieu de la rencontre ; et si l’insecte s’est enfui trop vite, ses déjections ou une capsule d’œufs nous renseignent tout autant.',
    items: [
      {
        nom: 'Blatte germanique : petite, claire, rapide',
        texte: 'Adulte, elle tient sur un ongle (**13 à 16 mm**), porte une robe brun clair et **deux rayures foncées** bien nettes à l’arrière de la tête. Elle file au moindre éclairage et ne s’éloigne jamais des pièces chauffées : derrière le frigo, sous l’évier, dans le moteur du lave-vaisselle, au creux d’une charnière. Dans les immeubles cachanais, c’est de loin l’espèce la plus courante ([petit cafard marron clair : de quoi s’agit-il](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte et ses deux rayures foncées : l’espèce des cuisines d’immeuble.' },
      },
      {
        nom: 'Blatte orientale : grosse, noire, sans vol',
        texte: 'Comptez **18 à 29 mm** pour cette espèce **presque noire**, à la carapace brillante, qui avance lentement et **ne vole pas**. Son domaine : caves, vides sanitaires et réseaux d’égout, là où l’air reste frais et humide. À Cachan, c’est elle qui apparaît au rez-de-chaussée des immeubles bâtis sur l’ancien tracé de la Bièvre ou dans les sous-sols des maisons du coteau ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Adultes noirs et larves rougeâtres de **blatte orientale**, l’espèce qui hante caves et collecteurs.' },
      },
      {
        nom: 'Oothèque : l’étui qui protège les œufs',
        texte: 'Une petite gaine brune, en forme de grain de café allongé. Celle de la blatte germanique fait **environ 6 mm** et loge **une trentaine d’œufs** (le nombre varie entre 18 et 50) ; la mère la conserve sous elle presque jusqu’à l’éclosion, puis la lâche dans un recoin. Chez la blatte orientale, la capsule ne contient que 12 à 18 œufs et se retrouve vite déposée à côté d’une réserve alimentaire. En découvrir une, pleine ou vide, prouve que l’insecte se reproduit chez vous ([œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore accrochée à une **blatte germanique** femelle : une trentaine de futurs cafards.' },
      },
      {
        nom: 'Jeunes blattes : la colonie en croissance',
        texte: 'À la naissance, la jeune blatte ne dépasse pas **3 mm** ; elle est foncée, sans ailes, et grandit en muant plusieurs fois. Repérer en même temps de toutes petites et de plus grandes révèle une population qui se renouvelle depuis un moment. À ce stade, attendre ne fait qu’agrandir la colonie ([comment reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Plusieurs **larves de blatte germanique**, aptères, à différents stades de mue.' },
      },
    ],
  },
  local: {
    titre: 'Cachan au quotidien : géothermie, Bièvre enterrée et encombrants',
    paras: [
      'Une particularité locale pèse lourd : d’après Wikipédia, **une partie importante des bâtiments** de la ville est chauffée par une **centrale géothermique** proche du centre, et le réseau de chaleur continue de s’étendre. Pour les habitants, c’est un confort ; pour la blatte germanique, c’est l’assurance d’une température stable dans les gaines et les cuisines. Comme son développement ne ralentit vraiment qu’en dessous de **15 °C** (université Rutgers), un immeuble bien chauffé lui permet de se reproduire sans pause, de janvier à décembre.',
      'L’eau a aussi façonné la ville. En 1900, Cachan comptait **130 blanchisseries**, et encore **75** en 1937, à l’époque où la Bièvre faisait vivre l’économie locale (Wikipédia). De ce passé restent des terrains bas, des ouvrages souterrains et des réseaux qui se croisent sous la Plaine. La blatte orientale aime ces milieux : si vous habitez au rez-de-chaussée ou au premier étage de ce secteur, contrôlez vos siphons et fermez les passages de tuyaux vers la cave ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'La ville gère elle-même, en régie, l’enlèvement des **ordures ménagères** et des **encombrants**. C’est utile pour se débarrasser d’un vieux meuble de cuisine ou d’un appareil infesté : ne le laissez pas traîner dans la cave ou le local commun, faites-le enlever. À l’inverse, évitez de récupérer sur le trottoir un micro-ondes, un four ou un meuble bas : ce sont des cachettes idéales pour des oothèques, qui écloront ensuite chez vous.',
      'Enfin, le quartier qui se construit autour de la gare Arcueil-Cachan et l’arrivée de la ligne 15 vont amener de nouveaux habitants. Un logement neuf n’est pas à l’abri : les blattes y entrent avec les cartons, l’électroménager déplacé d’un ancien appartement ou les livraisons. Le premier mois, gardez un œil sur l’arrière du réfrigérateur et sous l’évier ; au moindre insecte, une photo nous permet de vérifier s’il s’agit bien d’un cafard ([les insectes qu’on confond avec lui](/blog/insectes-qui-ressemblent-aux-cafards)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Cachan (94230) : quatre temps, du premier message au contrôle',
    etapes: [
      { t: 'Vous nous montrez, nous chiffrons', x: 'Un cliché envoyé par WhatsApp (insecte, déjections, capsule) ou un coup de téléphone au 07 68 07 72 19 suffit à identifier l’espèce ; le prix vous est donné avant toute visite. Le traitement d’un T1 ou d’un T2 commence **dès 120 € TTC** ; pour un appartement plus grand, une maison ou une boutique, nous établissons un devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Nous cherchons le foyer', x: 'Lampe frontale et miroir télescopique, notre technicien démonte les caches de plinthes, ouvre les trappes et inspecte les moteurs. Dans un immeuble de la Plaine ou de la Cité-Jardins, il suit la **colonne d’eau** vers la cave ; dans un studio, il commence par la kitchenette.' },
      { t: 'Nous traitons là où ils vivent', x: 'Le **gel appât** professionnel se dépose goutte à goutte dans les fentes que les blattes empruntent. Si la colonie est très importante, notre intervenant **Certibiocide** complète ce traitement avec un **insecticide professionnel**, projeté seulement dans les plinthes, les gaines et les recoins. La **vapeur sèche** sert près des aliments, sans produit, et nous indiquons les fissures à **colmater**.' },
      { t: 'Nous revenons vérifier', x: 'Les œufs logés dans les oothèques n’éclosent pas tous avant notre passage. Selon ce que prévoit le devis, une visite de contrôle permet de compléter le traitement. Une **attestation** détaillée vous est laissée, et les pièces concernées restent couvertes **un an** par notre garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Cachan (94230) : cinq demandes types',
    cas: [
      { t: 'Le studio d’un étudiant près de la gare', x: 'Les cafards apparaissent quelques semaines après la rentrée, autour de la plaque et du petit frigo. Nous cherchons le foyer dans les appareils chauds et dans les cartons jamais déballés. Un passage au gel, un nettoyage sous l’électroménager et la suppression des cartons peuvent régler un cas de ce type sans quitter le logement plus de quelques heures.' },
      { t: 'L’appartement d’un immeuble social', x: 'Le locataire a vu des blattes chez lui et chez le voisin de palier. Avec onze bailleurs sociaux présents dans la commune selon Wikipédia, la première démarche consiste à prévenir le gestionnaire concerné, par écrit. Après le traitement de votre appartement, notre constat écrit l’aidera à décider d’une action sur toute la montée.' },
      { t: 'La cave d’un immeuble bâti sur l’ancien lit de la rivière', x: 'Un gros insecte noir et lent au pied de l’escalier de cave ou près d’un regard : une **blatte orientale** venue du réseau. Nous traitons la cave et les parties basses, vérifions l’état des siphons et désignons les traversées de murs à rendre étanches.' },
      { t: 'La boutique alimentaire du centre', x: 'Boulangerie, épicerie, restaurant ou traiteur : la chaleur des fours, l’eau de la plonge et les cartons livrés chaque matin réunissent tout ce que recherche la blatte germanique. Le technicien passe rideau baissé et laisse un plan de lutte, un registre tenu à jour et une attestation ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le meuble récupéré qui a tout déclenché', x: 'Un buffet, un four ou un micro-ondes rapporté d’un vide-grenier, et deux semaines après, la cuisine grouille de minuscules blattes. Les oothèques voyagent cachées dans les recoins de l’objet. Nous traitons l’appareil s’il peut être conservé, sinon nous conseillons de le faire enlever par le service des encombrants.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Cachan : qui finance le traitement, du bailleur, du locataire ou de la copropriété ?',
    paras: [
      'Plus d’un habitant sur deux étant locataire, la question concerne une bonne partie de la ville. La loi du 6 juillet 1989, en son article 6, met à la charge du bailleur la remise d’un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Lorsque les blattes précédaient votre emménagement, ou se déclarent dans les toutes premières semaines, le coût du traitement lui incombe en principe. Prévenez-le par courrier, photos datées en pièces jointes.',
      'Une fois installé, la logique change. Une colonie née dans votre cuisine, sans lien avec l’immeuble, est en principe à vos frais. En revanche, quand plusieurs logements de la même entrée sont touchés, ou que les insectes sortent des **parties communes** (caves, local à poubelles, gaines), c’est au bailleur ou au syndic de faire intervenir un professionnel. D’après service-public.fr, cette dépense de désinsectisation, quand elle concerne les parties communes, fait partie des **charges récupérables**.',
      'Pour les propriétaires occupants, qui représentent **44 %** des habitants selon Wikipédia, le syndic organise le traitement des parties communes et chaque copropriétaire celui de son lot. Une action coordonnée, décidée en assemblée ou à la demande du conseil syndical, coûte moins cher qu’une succession de passages isolés ([qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour un traitement contre les cafards à Cachan ?', a: 'Pour un T1 ou un T2, le tarif démarre **à 120 € TTC**. Un grand appartement, une maison du coteau, une colonie installée de longue date ou un local commercial donnent lieu à un devis gratuit, chiffré avant notre déplacement sur la base de vos photos ([nos prix](/tarifs/cafards)).' },
    { q: 'Mon immeuble est chauffé par la géothermie : les cafards y vivent-ils toute l’année ?', a: 'Oui. La blatte germanique cesse quasiment de se développer en dessous de 15 °C (université Rutgers), une température que les cuisines et les gaines d’un immeuble raccordé au réseau de chaleur n’atteignent jamais. Elle se reproduit donc en continu, hiver compris : n’espérez pas qu’un mois de janvier froid règle le problème.' },
    { q: 'J’habite dans la Plaine, au-dessus de l’ancienne Bièvre : pourquoi des gros cafards noirs ?', a: 'Parce que la rivière, enterrée par étapes entre 1900 et 1952, a laissé des ouvrages souterrains et des réseaux d’assainissement sous ce secteur. La **blatte orientale** y vit et remonte par les regards, les siphons secs et les passages de tuyaux des rez-de-chaussée. Il faut traiter les parties basses et fermer ces accès, pas seulement la cuisine.' },
    { q: 'Je suis étudiant en studio à Cachan : comment me débarrasser des cafards ?', a: 'Un studio se traite en général en une seule visite, au gel, et vous pouvez alors y rester. Dégagez l’accès à la kitchenette et au réfrigérateur, jetez les cartons de déménagement et rangez la nourriture dans des boîtes. Des cafards déjà installés quand vous avez pris les clés ? C’est alors, en principe, au propriétaire ou à la résidence de régler la note.' },
    { q: 'Mon logement social est infesté : qui dois-je contacter ?', a: 'Le bailleur qui gère votre immeuble, par écrit, avec photos et dates. Cachan compte onze bailleurs sociaux : écrivez à celui dont le nom figure sur votre quittance. Quand l’infestation déborde de votre appartement (hall, caves, voisins), c’est lui qui doit faire traiter le bâtiment.' },
    { q: 'J’habite la Cité-Jardins : les pelouses et les arbres attirent-ils les cafards ?', a: 'Non. Les blattes des appartements ne vivent pas dans l’herbe : elles ont besoin de chaleur et d’eau à l’intérieur. Dans la Cité-Jardins comme ailleurs, ce sont les caves, les locaux à poubelles et les conduits communs qui leur servent de base. Nous commençons par là.' },
    { q: 'Je tiens un commerce près du marché de la Plaine : quelles sont mes obligations ?', a: 'Toute activité alimentaire relève du règlement (CE) n° 852/2004, qui exige des **procédures de lutte contre les nuisibles**. Concrètement, il vous faut un plan écrit, un prestataire qui passe régulièrement, un cahier de suivi et des justificatifs pour l’inspecteur. Nos visites ont lieu en dehors des horaires d’accueil du public.' },
    { q: 'Puis-je récupérer un meuble ou un appareil déposé aux encombrants ?', a: 'C’est déconseillé. Un four, un micro-ondes, un réfrigérateur ou un meuble de cuisine abandonné peut cacher des oothèques invisibles à l’œil nu, qui écloront chez vous quelques semaines plus tard. Si vous le faites malgré tout, inspectez-le dehors, à la lampe, avant de le monter.' },
    { q: 'Ma maison du Coteau a une cave : par où les blattes entrent-elles ?', a: 'Par le bas, en premier lieu : un siphon de cave ou de cellier qui sèche, un regard mal jointé, une fente au pied d’un mur, un tuyau qui traverse la maçonnerie sans être calfeutré. Arrosez de temps à autre les siphons oubliés et bouchez les traversées au mortier ou au mastic.' },
    { q: 'Un logement neuf près de la gare peut-il avoir des cafards ?', a: 'Oui. Les murs neufs n’en contiennent pas, mais les blattes arrivent avec les cartons, l’électroménager qui a déjà servi ou les livraisons. Contrôlez l’arrière des appareils avant de les brancher et videz les cartons rapidement ; au moindre doute, une photo nous suffit pour identifier l’insecte.' },
    { q: 'Pouvez-vous intervenir en urgence à Cachan ?', a: 'Oui, et sans majoration : nous travaillons tous les jours, en soirée comme le dimanche. Indiquez-nous s’il s’agit d’un commerce alimentaire, d’un logement avec un nourrisson ou d’une personne asthmatique : ces situations passent en priorité.' },
    { q: 'Quelle différence entre les deux espèces de cafards pour le traitement ?', a: 'La germanique, petite et claire, se traite surtout dans la cuisine et la salle de bains, au gel, au plus près des appareils et des points d’eau. L’orientale, grosse et noire, oblige à intervenir à la cave, dans les siphons et autour des canalisations, au besoin avec une pulvérisation ciblée. Un mauvais diagnostic mène à un traitement inutile.' },
    { q: 'Le traitement est-il gênant pour les occupants ?', a: 'Peu. Le gel se pose en quantités infimes dans des interstices hors d’atteinte, et vous pouvez rester chez vous. Si une pulvérisation s’impose, on quitte les pièces concernées pour quelques heures et l’on aère au retour ; le technicien précise le délai et l’allonge en présence d’un bébé, d’une femme enceinte ou d’un animal.' },
    { q: 'Pourquoi en vois-je encore quelques-uns après votre passage ?', a: 'Rien d’anormal : l’appât les fait sortir, puis elles meurent dans les jours suivants. D’après l’université de Californie, la baisse devient nette après sept jours ou davantage. Les jeunes issus des dernières capsules peuvent encore se montrer pendant quelques semaines.' },
    { q: 'Faut-il éviter les bombes et fumigènes avant votre venue ?', a: 'Oui. Leur nuage fait migrer la colonie vers les cloisons et les appartements mitoyens sans toucher le nid, et leurs dépôts dégoûtent les blattes du gel. Si vous en avez déjà utilisé, précisez-le-nous ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Les blattes présentent-elles un danger pour la santé ?', a: 'Elles promènent sur les aliments ce qu’elles ont touché dans les poubelles et les égouts ; leurs crottes et leurs exuvies renferment en outre des **allergènes** susceptibles d’aggraver l’asthme. Sans être une urgence vitale, une infestation dans une cuisine justifie d’agir sans tarder.' },
    { q: 'Peut-on traiter les cafards à Cachan sans insecticide ?', a: 'En partie : la **vapeur sèche**, projetée à haute température, tue insectes et œufs dans les joints, sous les meubles et dans les recoins accessibles. Elle convient aux petites infestations et aux abords des aliments. Pour une colonie installée dans une gaine, nous vous expliquerons pourquoi un gel reste nécessaire.' },
    { q: 'Quelle garantie après votre intervention ?', a: 'Une **garantie d’un an** couvre les pièces traitées. Au premier retour d’insectes, un technicien repasse, identifie l’origine et refait le traitement. Elle suppose que les conseils remis soient appliqués : nourriture enfermée, poubelle fermée, aucun aérosol sur les appâts.' },
    { q: 'Travaillez-vous aussi dans les communes voisines de Cachan ?', a: 'Oui, notamment à [Arcueil](/cafards/arcueil), avec qui Cachan partage la gare et l’aqueduc, à [L’Haÿ-les-Roses](/cafards/l-hay-les-roses), en amont sur la Bièvre, ainsi qu’à [Villejuif](/cafards/villejuif), sur le plateau voisin. Nous couvrons aussi l’ensemble du département ([cafards dans le Val-de-Marne](/cafards/val-de-marne)).' },
    { q: 'Par quel moyen obtenir votre devis à Cachan ?', a: 'Deux possibilités : une photo par WhatsApp, ou un appel au **07 68 07 72 19**. Vous recevez l’espèce probable, la méthode prévue et un chiffrage écrit, gratuit, qui ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    RUTGERS_1322,
    GEO,
    wiki('Cachan', 'géographie, Bièvre, logement, transports, politique environnementale'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Cachan (94230) : 7 informations à retenir',
      points: [
        '**Un T1 ou un T2 dès 120 € TTC**, devis gratuit pour un logement plus grand, une maison ou une boutique ([tarifs](/tarifs/cafards)).',
        '**Immeubles chauffés en continu**, notamment par le réseau géothermique : les blattes s’y reproduisent toute l’année.',
        '**Blatte orientale** dans les caves de la Plaine et du coteau, **germanique** dans les cuisines et les studios.',
        '**Le nid d’abord** : appareils, évier, colonne d’eau, cave, siphons.',
        '**Gel appât** en premier choix, pulvérisation ciblée si nécessaire, **vapeur sèche** à proximité des aliments.',
        '**Garantie d’un an** et attestation écrite à présenter au bailleur, au syndic ou lors d’une inspection.',
        '**Sept jours sur sept**, soir et week-end compris, sans supplément.',
      ],
    },
    barometre: 'Taille, nombre d’œufs, délai d’efficacité : les données citées ici viennent d’universités américaines et de textes officiels, jamais d’estimations maison. Pour approfondir, consultez notre dossier [cafards et blattes](/services/cafards-blattes) ou l’article sur [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Des clients nous ont envoyé des photos de leur cuisine après notre passage : vous les trouverez plus bas. Une blatte vue dans une chambre ? Lisez [cafard dans la chambre : ce que cela signifie](/blog/cafard-dans-la-chambre).',
    methodes: {
      titre: 'Cafards à Cachan : quel traitement pour quel logement ?',
      intro: 'Une kitchenette d’étudiant, une cave au-dessus de l’ancienne Bièvre et l’arrière-boutique d’une boulangerie ne réclament pas les mêmes moyens. Voici ce que nous utilisons, et dans quels cas.',
      items: [
        { t: 'Gel appât professionnel', x: 'Il agit par ingestion : les blattes le mangent, regagnent leur abri et y contaminent leurs congénères. Les travaux de l’université de Californie montrent qu’un appât bien placé surpasse les pulvérisations. Encore faut-il savoir où le mettre ([pourquoi le gel du commerce peut échouer](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'Insecticide en pulvérisation ciblée', x: 'Pour une infestation lourde ou une cave colonisée par la blatte orientale. Notre technicien **Certibiocide** oriente le produit professionnel, à action prolongée, vers les fentes, les gaines et le dessous des plinthes, loin des plans de travail.' },
        { t: 'Vapeur sèche', x: 'Très chaude et presque sans eau, elle détruit adultes et oothèques dans les joints de carrelage, les rails de tiroirs et les dos d’appareils, sans déposer de produit. Idéale dans une boutique alimentaire.' },
        { t: 'Colmatage des accès', x: 'Passages de tuyaux, coffrages entrouverts, plinthes décollées : chaque ouverture laissée libre est une route pour les blattes du voisin ou de la cave. Chaque point repéré vous est montré, avec la façon de le boucher.' },
        { t: 'Aérosols et fumigènes : à proscrire', x: 'Ils font fuir les insectes plus loin dans les murs et chez les voisins, sans atteindre les œufs, puis rendent le gel répulsif. Le problème paraît réglé quelques jours, avant de revenir plus étendu.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de désinsectisation à Cachan : six arguments concrets',
      items: [
        { t: 'Le tarif annoncé d’avance', x: 'Dès 120 € TTC pour un T1 ou un T2, devis gratuit pour le reste, transmis avant de venir.' },
        { t: 'Une identification sérieuse', x: 'Petite blatte de cuisine ou grosse blatte de cave : la réponse change la méthode, nous ne la devinons pas.' },
        { t: 'Le temps de chercher', x: 'Moteurs, coffrages, colonnes, caves : la colonie se cache rarement là où on la voit passer.' },
        { t: 'Des intervenants formés', x: 'Titulaires du **Certibiocide**, ils manipulent des produits professionnels autorisés, glissés dans des recoins que ni les petits ni les animaux n’atteignent.' },
        { t: 'Des papiers en règle', x: 'Chaque visite se conclut par une attestation, à transmettre au propriétaire, à la copropriété ou à un inspecteur.' },
        { t: 'Une base toute proche', x: 'De Saint-Maurice à Cachan, le trajet est court : revenir pour un contrôle ne pose aucune difficulté.' },
      ],
    },
    attente: {
      titre: 'Cafards à Cachan : que faire en attendant notre arrivée ?',
      faire: [
        'Ranger **sucre, céréales, farine** et nourriture d’animal dans des récipients à couvercle.',
        'Laver la **vaisselle** le soir même et sécher l’évier.',
        'Vider la **poubelle** chaque jour, couvercle fermé.',
        'Faire enlever les **meubles et appareils** inutiles plutôt que de les stocker à la cave.',
        'Prendre une **photo** nette d’un insecte ou de ses crottes.',
      ],
      eviter: [
        'Déclencher un **fumigène** ou vaporiser une bombe.',
        'Lessiver les **plinthes** la veille, ce qui effacerait les traces dont le technicien a besoin.',
        'Ramasser un **appareil** abandonné sur le trottoir.',
        'Transporter un objet infesté dans **une autre pièce**.',
        'Compter sur **janvier** : avec la géothermie, les cuisines restent tièdes.',
      ],
      note: 'Bicarbonate, acide borique, huiles : ce qu’on peut en attendre est expliqué dans notre article sur [les remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).',
    },
    tarifsIntro: 'À Cachan, le prix varie selon la taille du logement, l’espèce en cause et l’étendue de l’infestation. Vous le connaissez avant que nous nous déplacions.',
    garantie: {
      titre: 'Des cafards de retour à Cachan ? Comment s’applique notre garantie',
      paras: [
        'Durant l’année qui suit, toute réapparition dans les pièces traitées nous fait revenir : constat, recherche de la cause, traitement complémentaire. Prévenez-nous dès les premiers signes, sans pulvériser quoi que ce soit en attendant.',
        'Dans une ville aussi dense que Cachan, nous cherchons aussi la cause hors de chez vous : appartement voisin non traité, cave commune, carton ou appareil rapporté. Nous vous remettons alors un compte rendu qui facilite une démarche auprès du bailleur ou du syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, restauration et résidences de Cachan : un plan de lutte contre les blattes',
      intro: 'Boulanger, restaurateur ou épicier : vos clients ne voient pas votre réserve, mais l’inspecteur, si. Les textes européens sur l’hygiène alimentaire exigent une lutte contre les nuisibles organisée et tracée.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Cuisine, plonge, chambre froide : visites hors service, plan écrit, registre et attestation à chaque passage.' },
        { t: 'Boulangeries et épiceries', x: 'Fournils, réserves, cartons de livraison : contrôle des arrivages et gel dans les zones chaudes.' },
        { t: 'Résidences étudiantes et foyers', x: 'Kitchenettes et cuisines collectives : traitement de toutes les chambres d’un même couloir pour éviter les retours.' },
        { t: 'Bailleurs et syndics', x: 'Campagnes menées entrée par entrée, sous-sols et locaux à déchets inclus, et un relevé pour chaque appartement.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des blattes à Cachan',
      items: [
        { t: 'Assécher', x: 'Un robinet qui goutte ou un joint fatigué sous l’évier abreuve les blattes : faites réparer, et essuyez l’évier le soir.' },
        { t: 'Enfermer', x: 'Pâtes, biscuits, croquettes : dans des boîtes hermétiques, jamais dans leur emballage ouvert.' },
        { t: 'Calfeutrer', x: 'Chaque interstice autour d’une conduite ou d’un câble est un couloir vers l’appartement d’à côté : un mastic suffit à le fermer.' },
        { t: 'Désencombrer', x: 'Cartons, vieux appareils, piles de journaux : moins il y a de cachettes, moins la colonie a d’abris.' },
        { t: 'Surveiller', x: 'Des plaquettes engluées placées dans les coins sombres de la cuisine trahissent le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Cachan (94230) : intervention rapide, 7 jours sur 7',
      paras: [
        'Une boutique alimentaire qui attend une inspection, des blattes qui courent sur les murs en pleine journée, un logement où vit un bébé ou une personne asthmatique : nous traitons ces **urgences** en priorité, du lundi au dimanche.',
        'Joignez-nous au **07 68 07 72 19** ou par WhatsApp, photo à l’appui : le tarif et l’heure de passage vous sont confirmés aussitôt. L’**exterminateur de cafards** qui se déplace dispose de tout son équipement (appâts, pulvérisateur, vapeur) et commence le traitement sur-le-champ. Pour une boutique, notre exterminateur peut aussi venir en dehors des heures d’ouverture.',
      ],
    },
    mairieNote: 'À Cachan, des blattes dans le hall, la cave ou le local à déchets d’un immeuble se signalent en premier au bailleur ou au syndic, par écrit. Faute de réaction, et si l’état du bâtiment se dégrade, la mairie, chargée de faire respecter les règles de salubrité sur la commune, peut être sollicitée ; pour un appareil ou un meuble infesté à jeter, le service des encombrants de la ville l’enlève.',
  },
}

export default fiche
