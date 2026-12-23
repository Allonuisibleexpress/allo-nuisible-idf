import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94042', 'Joinville-le-Pont')
const WIKI_VILLE = wiki('Joinville-le-Pont', 'Marne, quartiers, îles, logement, guinguettes, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une ville coupée en deux par la Marne, des îles, un ru creusé pour les canotiers, des guinguettes et un port de plaisance, des villas nées de maisons de week-end : à Joinville-le-Pont, les cafards se logent aussi bien dans une cuisine de bord de l’eau que dans le sous-sol d’un pavillon de Polangis. Nous sommes juste à côté, à Saint-Maurice.',
  societe: {
    titre: 'Société de désinsectisation à Joinville-le-Pont (94340) : deux rives, deux façons d’attraper des cafards',
    paras: [
      'Joinville-le-Pont compte **20 525 habitants** sur **2,29 km²** (Insee), soit près de **9 000 habitants au km²**. La **Marne** la traverse en son milieu : à l’ouest **Joinville-le-Haut**, avec le centre, les quartiers Vautier, des Canadiens, la résidence Espérance et le quai de la Marne ; à l’est **Joinville-le-Bas**, avec Polangis et Palissy, que sépare l’avenue du Général-Gallieni (l’ancienne N 4). Entre les deux, l’**île Fanac** porte le pont de Joinville.',
      'D’après Wikipédia, **77,5 %** des logements étaient des appartements et **22,2 %** des maisons en 2022 : près d’un logement sur quatre est donc une maison. Pour notre **société de désinsectisation**, cela veut dire deux métiers. En immeuble, il faut suivre la **blatte germanique** le long des gaines et des cuisines voisines ; en maison, surveiller la **blatte orientale**, qui monte des caves, des vides sous plancher et des canalisations d’une ville bâtie au bord de l’eau.',
      'Notre base est à **Saint-Maurice**, commune limitrophe : Joinville est notre voisine immédiate, et nous y venons chaque jour de la semaine, tard le soir ou le dimanche s’il le faut, au tarif habituel. D’autres nuisibles ont aussi leur page pour la ville : [dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont), [punaises de lit à Joinville-le-Pont](/punaises-de-lit/joinville-le-pont), [souris à Joinville-le-Pont](/souris/joinville-le-pont), [fourmis à Joinville-le-Pont](/fourmis/joinville-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '9 000 hab/km²', texte: 'à peu de chose près à Joinville-le-Pont (20 525 habitants sur 2,29 km²) : des rues denses de chaque côté de la Marne, où les blattes passent facilement d’un toit à l’autre.', source: GEO },
    { valeur: '22,2 %', texte: 'des logements joinvillais étaient des maisons individuelles en 2022, selon Wikipédia. Sous-sols, buanderies et caves de pavillon sont le domaine de la blatte orientale.', source: WIKI_VILLE },
    { valeur: '12 à 18', texte: 'œufs par ponte chez la blatte orientale, enfermés dans une capsule que la femelle abandonne près de la nourriture. Une seule ponte oubliée dans une cave suffit à relancer la population.', source: WIKI_ORIENTALE },
    { valeur: '7 jours', texte: 'au moins avant qu’un gel appât ne fasse nettement baisser le nombre de blattes visibles, d’après l’université de Californie. Patience : on juge le résultat sur plusieurs semaines.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Joinville-le-Pont : nos zones d’intervention, du pont au ru de Polangis',
    intro: 'La Marne partage la ville en deux ensembles de quartiers, avec l’**île Fanac** au milieu et l’**île des Saints-Pères** le long du canal de Saint-Maur. Côté ouest, le centre et ses immeubles ; côté est, les pavillons de **Polangis** et de **Palissy**. Voici ce que chaque secteur réserve à un technicien qui cherche des blattes.',
    zones: [
      {
        nom: 'Le pont, l’île Fanac et les quais',
        texte: 'Pendant des siècles, le **pont de Joinville** a été le seul passage sur la Marne entre Paris et l’Est ; l’ancienne N 4 le franchit en prenant appui sur l’**île Fanac**, où se trouvent l’école municipale des arts et le club d’aviron. Le long des quais, immeubles, maisons et établissements de bouche vivent au plus près de la rivière, au-dessus de réseaux d’assainissement qui descendent vers elle. Dans les rez-de-chaussée et les caves, c’est l’humidité de ces réseaux qui attire la **blatte orientale** ; dans les cuisines des étages, la germanique arrive plutôt avec les livraisons.',
        photo: photoVille('joinville-le-pont', 'pont-de-joinville-marne.jpg', 'Le pont de Joinville au-dessus de la Marne, entre le Haut et le Bas de la ville', 'Le **pont de Joinville** au-dessus de la Marne : sur les quais, caves et rez-de-chaussée sont les premiers endroits que nous contrôlons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Joinville_-_Joinville-le-Pont_(FR94)_-_2021-02-07_-_1.jpg'),
      },
      {
        nom: 'Polangis et son ru',
        texte: 'Le **ru de Polangis** a été creusé pour les canotiers qui venaient de Paris le dimanche, et il serpente toujours dans le quartier du même nom. Autour, des pavillons avec jardin, sous-sol et cellier. Une maison posée sur un terrain humide, avec un vide sous plancher et des évacuations anciennes, offre à la **blatte orientale** exactement ce qu’elle cherche : fraîcheur, obscurité, eau. Nous commençons par le bas de la maison, siphons et passages de tuyaux compris, avant de monter à la cuisine.',
        photo: photoVille('joinville-le-pont', 'canal-de-polangis.jpg', 'Le canal de Polangis bordé de jardins à Joinville-le-Pont', 'Le **ru de Polangis** et ses jardins : dans les pavillons du quartier, sous-sols et évacuations passent avant la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Polangis_vu_depuis_Quai_Polangis_-_Joinville-le-Pont_(FR94)_-_2021-02-04_-_1.jpg'),
      },
      {
        nom: 'Palissy, de l’autre côté de l’avenue Gallieni',
        texte: 'Le quartier **Palissy** forme avec Polangis le Bas de Joinville, l’avenue du **Général-Gallieni** faisant frontière entre eux. Des villas de Joinville sont, selon Wikipédia, d’anciennes maisons de week-end partagées autrefois entre trois ou quatre familles, puis réunifiées. Une maison qui a connu plusieurs cuisines et plusieurs salles d’eau garde parfois des arrivées et des évacuations oubliées, que nous recherchons parce que les blattes s’y cachent et y circulent.',
        photo: photoVille('joinville-le-pont', 'maisons-lucarnes-persiennes.jpg', 'Deux maisons jumelles à lucarnes, persiennes découpées et toit de tuiles à Joinville-le-Pont', 'Deux **maisons jumelles** à lucarnes : entre pavillons accolés, un mur ou une évacuation commune peut faire passer les blattes.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Joinville-le-Pont_(94)_Maisons_586.jpg'),
      },
      {
        nom: 'Le centre, Vautier et les Canadiens, côté bois de Vincennes',
        texte: 'Sur la rive ouest, **Joinville-le-Haut** réunit le centre, le quartier **Vautier**, celui des **Canadiens** et la **résidence Espérance**, jusqu’à la lisière du **bois de Vincennes**. Copropriétés, petits collectifs et résidences y partagent caves, colonnes et locaux à déchets. En appartement, la **blatte germanique** suit les colonnes d’eau et les gaines : nous traitons le logement et signalons au syndic les points de passage communs.',
        photo: photoVille('joinville-le-pont', 'eglise-saint-charles-borromee.jpg', 'L’église Saint-Charles-Borromée de Joinville-le-Pont, clocher à flèche d’ardoise et immeuble voisin', 'L’**église Saint-Charles-Borromée** et l’immeuble qui la jouxte : en collectif, les blattes passent d’une cuisine à l’autre par les gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Charles_Borrom%C3%A9e_Joinville_Pont_1.jpg'),
      },
      {
        nom: 'Le port de plaisance, l’île des Saints-Pères et les guinguettes',
        texte: 'Le **port de plaisance** occupe l’emplacement d’anciennes piscines découvertes aménagées dans la Marne ; l’**île des Saints-Pères**, bordée par le canal de Saint-Maur, abrite des services de la navigation. Tout près, guinguettes et restaurants dansants s’animent surtout à la belle saison. Une cuisine qui tourne fort l’été puis ralentit l’hiver reste un abri pour les blattes si elle est chauffée : le suivi doit couvrir toute l’année, pas seulement la saison.',
        photo: photoVille('joinville-le-pont', 'port-de-plaisance.jpg', 'Les bateaux amarrés au port de plaisance de Joinville-le-Pont', 'Le **port de plaisance** de Joinville : autour, restaurants et guinguettes dont les cuisines demandent un suivi en toute saison.', 'Lecheminlu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Port_de_plaisance.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Joinville-le-Pont : reconnaître l’espèce en quatre images',
    intro: 'Rive ouest ou rive est, cuisine d’immeuble ou sous-sol de pavillon : à Joinville, les deux grandes blattes des habitations se rencontrent, et elles ne réagissent pas aux mêmes traitements. Ces photos vous aident à les distinguer ; un cliché envoyé sur WhatsApp nous permet de confirmer.',
    items: [
      {
        nom: 'La blatte germanique, l’intruse des cuisines',
        texte: 'Longue de **13 à 16 mm**, d’un brun pâle, elle porte **deux rayures foncées** sur la plaque qui protège l’avant de son corps. Elle n’habite que l’intérieur des bâtiments chauffés et choisit les recoins tièdes d’une cuisine ou d’une salle de bains : moteur de réfrigérateur, socle de lave-vaisselle, dessous d’évier. Dans les appartements de Joinville-le-Haut, c’est elle que nous trouvons d’abord.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun pâle, deux rayures foncées, l’espèce des cuisines joinvillaises en immeuble.' },
      },
      {
        nom: 'La blatte orientale, l’habitante des sous-sols humides',
        texte: 'Nettement plus massive, **18 à 29 mm**, d’un noir brillant ou d’un brun très sombre, elle marche lentement et ne vole pas. Caves, égouts, conduites et vides sanitaires lui conviennent. Dans une ville bâtie au bord de la Marne, avec ses pavillons de Polangis et de Palissy, c’est elle que nous soupçonnons quand un gros insecte surgit d’un siphon de buanderie ou d’une fente au pied d’un mur de cave.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes noires et jeunes plus claires : l’espèce des caves et des pavillons du Bas de Joinville.' },
      },
      {
        nom: 'L’oothèque, la réserve d’œufs',
        texte: 'Une capsule brune en forme de haricot. Chez la germanique, elle fait **environ 6 mm**, contient une trentaine d’œufs et reste fixée à la femelle presque jusqu’à l’éclosion, au bout d’une trentaine de jours. Chez l’orientale, elle est déposée près de la nourriture. Dans les deux cas, ses œufs échappent aux insecticides ([œufs de cafards : où les trouver](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **blatte germanique** femelle portant son **oothèque** : les œufs sont protégés jusqu’à l’éclosion.' },
      },
      {
        nom: 'Les nymphes, ou jeunes blattes',
        texte: 'Les jeunes blattes germaniques mesurent **3 mm environ** au sortir de l’œuf, sombres et **dépourvues d’ailes**. Elles grandissent par mues successives. Repérer plusieurs tailles en même temps, sous l’évier ou derrière la plaque, veut dire que la colonie se renouvelle déjà chez vous ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : sombres, sans ailes, longues de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Joinville-le-Pont en pratique : rivière, maisons réunifiées et cuisines saisonnières',
    paras: [
      'Joinville vit au rythme de la Marne depuis qu’un pont y a été jeté au début du XIIIe siècle, et que des auberges pour bateliers se sont installées sur ses rives. Aujourd’hui encore, une grande partie de la ville est bâtie près de l’eau. Ce n’est pas la rivière qui donne des cafards, mais les **réseaux d’eaux usées** et les **caves humides** qui l’accompagnent : le milieu de prédilection de la blatte orientale, qui entre dans les maisons par les siphons secs et les traversées de canalisations.',
      'Le passé de villégiature a laissé une trace particulière. Wikipédia raconte que des maisons secondaires construites au bord de l’eau étaient divisées en pièces indépendantes pour trois ou quatre familles, avant d’être réunies en villas. Dans une maison ainsi recomposée, il n’est pas rare de trouver une ancienne arrivée d’eau, un siphon de sol oublié ou un conduit inutilisé. Lors de la visite, nous les cherchons : un point d’eau abandonné qui s’assèche ouvre une porte vers le réseau.',
      'Les guinguettes et restaurants des bords de Marne travaillent surtout à la belle saison. L’hiver, une cuisine moins utilisée mais chauffée reste au-dessus de **15 °C**, seuil sous lequel les jeunes blattes germaniques ne deviennent plus adultes (université Rutgers) : la colonie continue de croître sans bruit, et réapparaît en force à la réouverture. Un local laissé froid la freine sans forcément la supprimer. Dans les deux cas, un contrôle avant la reprise évite les mauvaises surprises ([plan de lutte en restauration](/blog/restaurant-plan-lutte-nuisibles)).',
      'Côté transports, la gare du RER A, héritière de la ligne de Vincennes qui amenait les Parisiens au bord de l’eau, et une dizaine de lignes de bus relient Joinville au reste de l’Est parisien. Les blattes ne voyagent pas accrochées aux passagers, mais elles se glissent dans les **cartons**, les **meubles chinés** et l’**électroménager** de seconde main. Inspectez à la lampe tout appareil d’occasion avant de l’installer dans votre cuisine.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Joinville-le-Pont (94340) : notre méthode en quatre étapes',
    etapes: [
      { t: 'L’identification', x: 'Tout commence par un cliché pris au téléphone. Germanique ou orientale, appartement ou pavillon : vous connaissez le tarif avant que nous traversions la Marne (**120 € TTC** minimum pour un T1 ou un T2, devis gratuit pour le reste, voir [nos tarifs](/tarifs/cafards)).' },
      { t: 'La recherche des refuges', x: 'En appartement, le technicien inspecte électroménager, meuble d’évier, plinthes et gaines. En pavillon, il commence par le sous-sol : buanderie, chaufferie, siphons de sol, passages de canalisations, vide sous plancher quand il est accessible.' },
      { t: 'Le traitement', x: 'Un **gel appât** professionnel, posé en très petites quantités sur les trajets des blattes, constitue la base. Si l’infestation est forte, le technicien **Certibiocide** complète avec un **insecticide professionnel** projeté dans les interstices. Près des denrées, la **vapeur sèche** prend la place du produit.' },
      { t: 'Le contrôle et les documents', x: 'Des jeunes sortiront des oothèques que rien n’atteint : la visite de contrôle, dont le devis fixe les conditions, est là pour eux. Le traitement est **garanti douze mois**, et le document remis sert devant un propriétaire, un syndic ou un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Joinville-le-Pont (94340) : cinq situations types',
    cas: [
      { t: 'Des blattes noires dans la buanderie d’un pavillon de Polangis', x: 'Grosses, sombres, lentes, elles sortent le soir près de la machine à laver. Ce sont des **blattes orientales**, montées par un siphon de sol qui ne sert plus. Le traitement porte sur la cave, la buanderie et la salle d’eau ; nous refermons ensuite les passages autour des tuyaux et vous conseillons de remplir ce siphon chaque semaine ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'La cuisine d’un restaurant des bords de Marne', x: 'Réouverture de printemps, et des blattes germaniques derrière le piano de cuisson. Nous passons avant le service, traitons au gel et, si besoin, par pulvérisation ciblée, puis mettons en place un suivi avec registre, conformément au règlement européen sur l’hygiène des denrées alimentaires.' },
      { t: 'Un appartement près de la gare, avec des voisins touchés', x: 'Dans un immeuble de Joinville-le-Haut, plusieurs logements d’une même colonne voient des cafards. Nous traitons l’appartement pour lequel on nous appelle, relevons les passages communs et rédigeons un constat pour le **syndic**, à qui revient le traitement des parties communes ([qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
      { t: 'Une villa ancienne aux pièces éloignées', x: 'Des blattes dans une salle d’eau du premier étage, loin de la cuisine : la maison a peut-être gardé d’anciennes évacuations de l’époque où elle était partagée. Nous suivons ces réseaux, traitons les points d’eau et repérons les conduits à condamner ([cafard dans la chambre](/blog/cafard-dans-la-chambre)).' },
      { t: 'Des remèdes maison sans effet', x: 'Acide borique, bicarbonate, pièges du commerce : les blattes diminuent quelques jours puis reviennent. Ces produits n’atteignent pas les œufs. Nous reprenons avec un gel professionnel et un contrôle, et expliquons ce qui n’a pas fonctionné ([les remèdes maison à l’épreuve](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Joinville-le-Pont : propriétaire, locataire, syndic, qui paie quoi ?',
    paras: [
      'Locataire d’un appartement ou d’une maison, vous êtes protégé par la loi du 6 juillet 1989 : son article 6 impose au propriétaire de livrer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si les cafards étaient déjà là à votre arrivée, ou se sont montrés dans les premiers jours, le traitement lui incombe. Signalez-les par écrit, photos datées jointes.',
      'Une fois installé, la répartition dépend de l’origine. Une colonie née dans votre cuisine, faute d’entretien, se traite à vos frais. Si elle provient d’une **cave commune**, d’un **local à poubelles** ou d’une **colonne** d’immeuble, le traitement doit être commandé par le **syndic** ou le **bailleur** ; dans les parties communes, il est ensuite refacturé aux locataires parmi les **charges récupérables** (service-public.fr).',
      'Propriétaire d’un pavillon à Polangis ou à Palissy, vous traitez chez vous, à votre charge. Mais si la maison accolée est touchée, une démarche commune avec le voisin évite que les blattes ne fassent l’aller-retour par le mur mitoyen. Notre attestation précise les zones traitées et l’origine probable, utile pour en parler.',
    ],
  },
  faq: [
    { q: 'Combien coûte une désinsectisation contre les cafards à Joinville-le-Pont ?', a: 'Le traitement d’un studio ou d’un deux-pièces (T1, T2) part de **120 € TTC**. Maison, restaurant ou surface plus vaste : le chiffrage est offert, établi d’après vos photos ou un échange téléphonique, et vous l’avez en main avant notre venue ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Pouvez-vous intervenir en urgence à Joinville le soir ou le week-end ?', a: 'Oui. Saint-Maurice, où se trouve notre base, touche Joinville : le trajet est court, et les soirées comme les dimanches sont au prix normal. Côté restaurants, nous passons avant le coup de feu ou une fois la salle vidée.' },
    { q: 'J’habite un pavillon au bord du ru de Polangis : suis-je plus exposé aux cafards ?', a: 'Le ru lui-même n’est pas en cause. En revanche, un terrain humide, un sous-sol ou un vide sous plancher et des évacuations anciennes conviennent à la **blatte orientale**. Remplissez régulièrement les siphons peu utilisés et faites boucher les passages de tuyaux au sous-sol.' },
    { q: 'Mon restaurant des bords de Marne travaille surtout l’été : faut-il un suivi en hiver ?', a: 'Oui. Une cuisine chauffée reste au-dessus de 15 °C, et les blattes germaniques continuent de s’y reproduire (université Rutgers). Même un local froid les freine sans forcément les éliminer. Un contrôle avant la réouverture est le minimum.' },
    { q: 'Ma maison est une ancienne maison de week-end réunifiée : pourquoi des cafards loin de la cuisine ?', a: 'Ces maisons, autrefois partagées entre plusieurs familles, gardent parfois des arrivées d’eau ou des évacuations d’origine. Un siphon oublié qui sèche relie la maison au réseau. Nous cherchons ces points d’eau abandonnés et vous indiquons lesquels condamner.' },
    { q: 'Je vis en copropriété près de la gare du RER A : le syndic doit-il intervenir ?', a: 'Si les blattes viennent des parties communes (caves, local à poubelles, colonnes) ou touchent plusieurs logements, oui. Écrivez au syndic avec photos et dates, et demandez à vos voisins d’en faire autant. Votre logement se traite en parallèle.' },
    { q: 'Le bois de Vincennes, tout proche, amène-t-il des cafards ?', a: 'Pas ceux des cuisines : la blatte germanique ne vit qu’à l’intérieur des bâtiments. À Joinville, les pistes à suivre sont les réseaux d’eaux usées, les caves, les cartons et les appareils d’occasion, pas la forêt.' },
    { q: 'J’habite sur les quais de la Marne : les cafards remontent-ils de la rivière ?', a: 'Non, pas de la rivière elle-même. Ils viennent des **égouts** et des **caves humides** proches de l’eau, d’où la blatte orientale remonte par les siphons et les fissures. Nous traitons donc la cave, les salles d’eau et les traversées de conduites.' },
    { q: 'Les cafards disparaissent-ils l’hiver à Joinville ?', a: 'Pas dans un logement chauffé. Sous 15 °C, les jeunes blattes germaniques ne deviennent plus adultes, selon l’université Rutgers, mais une maison habitée reste au-dessus de ce seuil. Mieux vaut traiter dès les premiers signes.' },
    { q: 'Quand le gel commence-t-il à faire effet ?', a: 'Une semaine au moins s’écoule avant que la baisse se voie (université de Californie), et le traitement met encore plusieurs semaines à toucher les jeunes nés ensuite. Voir quelques blattes de plus au début est normal : l’appât les fait sortir.' },
    { q: 'Faut-il sortir de chez soi pendant le traitement ?', a: 'Si le technicien n’emploie que du gel, vous restez. S’il pulvérise, quittez les lieux pour la durée qu’il vous indique et ouvrez grand en revenant ; c’est d’autant plus important avec un tout-petit, une grossesse ou un animal.' },
    { q: 'Pourquoi ne pas utiliser de fumigène avant votre venue ?', a: 'Le nuage chasse les blattes dans les cloisons et les pièces d’à côté, épargne les œufs, puis dégoûte les survivantes du gel. Déjà fait ? Dites-le-nous, le traitement en tiendra compte ([fumigène anti-cafard : nos explications](/blog/fumigene-anti-cafard)).' },
    { q: 'Avoir des cafards, est-ce mauvais pour la santé ?', a: 'Une blatte passe de l’égout ou de la poubelle au plan de travail sans s’arrêter. Ses déjections et ses peaux de mue libèrent des **allergènes**, reconnus pour aggraver l’asthme, chez l’enfant surtout. Mieux vaut ne pas laisser la colonie s’installer.' },
    { q: 'Un traitement sans insecticide est-il possible ?', a: 'Pour une partie de la maison, oui : la **vapeur sèche** nettoie joints et recoins de leurs blattes et de leurs œufs sans rien laisser derrière elle. Quand la colonie loge dans une gaine ou sous un plancher, la vapeur n’y accède pas, et nous vous le dirons franchement.' },
    { q: 'Comment préparer la maison ou l’appartement ?', a: 'Videz le meuble d’évier, enfermez les denrées, laissez un passage derrière le frigo et la cuisinière et, en maison, ouvrez l’accès au sous-sol et à la buanderie. Pas de grand lessivage des plinthes la veille, et aucun spray dans les jours d’avant.' },
    { q: 'Quelle est la durée de la garantie ?', a: 'Douze mois, pièce par pièce. Le retour d’une blatte dans ce délai déclenche une nouvelle visite, la recherche de la cause et un second traitement, à condition que les consignes aient été suivies (aliments fermés, pas d’aérosol sur le gel).' },
    { q: 'Acide borique, bicarbonate : ces solutions marchent-elles ?', a: 'Avec du temps, elles éliminent une partie des adultes ; les œufs, eux, restent bien à l’abri dans leur capsule. Face à une colonie installée, elles repoussent surtout le moment du vrai traitement ([remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Je ne suis pas sûr que ce soit un cafard : comment vérifier ?', a: 'Grillons, coléoptères, punaises : plusieurs insectes y ressemblent. Envoyez-nous une photo nette, nous identifions gratuitement l’insecte ([insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Et autour de Joinville-le-Pont, venez-vous aussi ?', a: 'Oui, notamment à [Saint-Maurice](/cafards/saint-maurice), [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses), [Champigny-sur-Marne](/cafards/champigny-sur-marne), [Nogent-sur-Marne](/cafards/nogent-sur-marne) et dans le [12e arrondissement de Paris](/cafards/paris-12), de l’autre côté du bois, ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment recevoir un prix pour des cafards à Joinville-le-Pont ?', a: 'Composez le **07 68 07 72 19**, ou faites-nous parvenir sur WhatsApp l’image d’un insecte, de ses crottes ou d’une capsule. Espèce, ampleur, solution, montant : vous recevez tout par écrit, sans frais ni obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    RUTGERS_1322,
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
      titre: 'Traitement des cafards à Joinville-le-Pont (94340) : l’essentiel en 7 points',
      points: [
        '**Tarif** : un T1 ou un T2 à partir de 120 € TTC ; pavillon, restaurant ou grand logement sur devis gratuit ([tarifs](/tarifs/cafards)).',
        '**Deux rives, deux espèces** : blatte germanique dans les cuisines d’immeuble, blatte orientale dans les sous-sols des pavillons et des quais.',
        '**Inspection complète** : électroménager, évier, gaines, mais aussi buanderie, chaufferie, siphons et vide sous plancher.',
        '**Trois outils de traitement** : le gel d’abord, l’insecticide pulvérisé dans les fentes si la colonie est grosse, la vapeur quand on veut éviter tout dépôt.',
        '**Un an de garantie** et une attestation remise après l’intervention.',
        '**Restaurants saisonniers** : un suivi toute l’année, contrôle avant la réouverture.',
        '**Voisins de Saint-Maurice** : nous intervenons 7 jours sur 7, urgence comprise.',
      ],
    },
    barometre: 'Les mesures des blattes, la taille de leurs pontes, la température critique et le temps de réponse au gel sont tirés de publications universitaires et de textes officiels (liste en bas). À lire aussi : notre page [cafards et blattes](/services/cafards-blattes) et le guide [de l’œuf à l’adulte](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Nos photos d’intervention sont plus bas sur la page. Pour savoir si l’insecte trouvé dans votre sous-sol est une blatte orientale, voyez [le cafard noir dans la maison](/blog/cafard-noir-maison) ; pour un tout petit insecte sombre, [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre).',
    methodes: {
      titre: 'Traiter les cafards à Joinville-le-Pont : quelle méthode pour quel logement ?',
      intro: 'L’appartement d’une copropriété du centre, la buanderie d’un pavillon de Polangis et la cuisine d’une guinguette ne se traitent pas de la même manière. Le technicien adapte le protocole à ce qu’il trouve.',
      items: [
        { t: 'Le gel appât professionnel', x: 'De minuscules gouttes posées sur les trajets des blattes, consommées puis rapportées au refuge, où elles contaminent la colonie. Les travaux de l’université de Californie le placent devant les sprays ([pourquoi le gel du commerce déçoit](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation ciblée', x: 'Elle intervient quand la colonie est bien implantée : le technicien **Certibiocide** applique un insecticide professionnel à action durable dans les fissures, les coffrages et le bas des murs de cave, à distance de tout ce qui touche la nourriture.' },
        { t: 'La vapeur sèche', x: 'Brûlante et presque sans eau, elle vient à bout des adultes, des jeunes et des oothèques dans les joints et les recoins, sans laisser de produit. Pratique dans les cuisines de restaurant.' },
        { t: 'Le colmatage', x: 'Traversées de tuyaux, siphons oubliés, conduits inutilisés dans les maisons réunifiées : refermer ces passages coupe la route aux blattes venues du réseau ou du voisin.' },
        { t: 'Ce qui ne marche pas', x: 'Les diffuseurs et aérosols vendus en grande surface poussent les blattes à se réfugier ailleurs, ne touchent pas les œufs et gâchent l’appât : un traitement professionnel posé ensuite démarre avec un handicap.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de désinsectisation à Joinville-le-Pont : six raisons',
      items: [
        { t: 'La proximité', x: 'Notre base est à Saint-Maurice, commune voisine : un contrôle ou un retour sous garantie se programme facilement.' },
        { t: 'Un prix annoncé', x: 'Le montant est fixé avant que vous ne bougiez : 120 € TTC au minimum pour un T1 ou un T2, chiffrage offert dans les autres cas.' },
        { t: 'Le bon diagnostic', x: 'Germanique en cuisine ou orientale en sous-sol : nous identifions la blatte pour viser les bons endroits.' },
        { t: 'Des recherches poussées', x: 'Caches de plinthes, trappes, siphons de sol, vides sous plancher : nous allons là où la colonie se cache.' },
        { t: 'Des techniciens certifiés', x: 'Chacun détient le **Certibiocide** et n’emploie que des produits homologués, placés là où enfants et animaux ne vont pas.' },
        { t: 'Un compte rendu écrit', x: 'Utile pour le propriétaire, le syndic, le voisin d’une maison accolée ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Joinville-le-Pont : les gestes utiles et les erreurs',
      faire: [
        'Mettre au sec, dans des bocaux, **farine, sucre, pâtes et croquettes**.',

        'Passer un coup d’éponge sur l’**évier** avant d’aller dormir et laver la vaisselle du dîner.',
        'Fermer et sortir le **sac poubelle** chaque jour.',
        'Remplir d’eau les **siphons** de la buanderie et des pièces peu utilisées.',
        'Prendre une **photo** d’un insecte, de crottes ou d’une oothèque.',
      ],
      eviter: [
        'Les **aérosols** et **fumigènes**, qui dispersent les blattes.',
        'Laver à grande eau **plinthes** et dessous d’évier juste avant le traitement.',
        'Déplacer un **appareil** infesté d’une pièce à l’autre.',
        'Jeter une **oothèque** sans fermer le sac.',
        'Miser sur les **gelées de janvier** : la maison chauffée protège la colonie.',
      ],
      note: 'D’où viennent les blattes d’un appartement, et comment les empêcher d’entrer : [notre article sur les causes](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'À Joinville-le-Pont, le prix varie selon le type de logement (appartement, pavillon, local de restauration), l’espèce, le nombre de pièces concernées et l’importance de l’infestation. Vous le connaissez avant toute intervention, sur photo ou par téléphone.',
    garantie: {
      titre: 'Cafards de retour à Joinville-le-Pont ? Notre garantie d’un an',
      paras: [
        'Une réapparition a une explication, que nous cherchons avant de retraiter. En copropriété, l’appartement du dessus resté infesté, ou la colonne qui n’a pas reçu de traitement ; en pavillon, un siphon de sous-sol qui a séché ou la maison accolée ; en restauration, une livraison contaminée. Il arrive aussi que des oothèques éclosent après le passage, ou qu’une bombe ait été pulvérisée sur le gel.',
        'Pendant **un an**, les pièces traitées restent couvertes : nous revenons, recherchons la cause et retraitons. Si l’origine est hors de chez vous, notre constat écrit vous aide à obtenir l’intervention du syndic, du bailleur ou du voisin.',
      ],
    },
    pros: {
      titre: 'Guinguettes, restaurants et copropriétés de Joinville-le-Pont : un suivi contre les cafards',
      intro: 'D’après Wikipédia, les activités touristiques sont importantes autour de la Marne, avec guinguettes et restaurants dansants, sans compter les commerces du centre. Pour tous ces établissements, une lutte organisée contre les nuisibles est une obligation du droit européen de l’hygiène alimentaire.',
      items: [
        { t: 'Guinguettes et restaurants saisonniers', x: 'Contrôle avant la réouverture, passages hors service pendant la saison, registre et attestation pour les contrôles.' },
        { t: 'Restaurants et snacks à l’année', x: 'Plonge, fourneaux, chambres froides : plan de lutte et calendrier de passages adapté à l’activité.' },
        { t: 'Commerces de bouche', x: 'Boulangeries, épiceries, traiteurs : vérification des arrivages, traitement des arrière-boutiques et des abords des fours.' },
        { t: 'Syndics et bailleurs', x: 'Traitement d’une colonne ou d’un bâtiment entier, sous-sols et locaux à ordures inclus, avec une fiche pour chaque appartement visité.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre maison de Joinville sans cafards',
      items: [
        { t: 'Les siphons', x: 'Versez de l’eau chaque semaine dans ceux du sous-sol, de la buanderie et des pièces peu utilisées : un siphon sec ouvre la porte au réseau.' },
        { t: 'Les aliments', x: 'Tout ce qui se mange va dans un contenant étanche, y compris les croquettes du chien ; plaques de cuisson et grille-pain sont débarrassés de leurs miettes.' },
        { t: 'Les passages', x: 'Mastic autour des canalisations, conduits inutilisés condamnés, joints de cave refaits.' },
        { t: 'Les cartons et les papiers', x: 'Ne stockez pas cartons et vieux papiers au sous-sol : ils gardent l’humidité et abritent les oothèques.' },
        { t: 'La surveillance', x: 'Trois pièges englués, posés au pied du lave-linge, contre le réfrigérateur et dans le meuble d’évier, trahissent le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Joinville-le-Pont (94340) : votre exterminateur vient de la commune voisine',
      paras: [
        'Une colonie si dense qu’elle se montre à midi, une guinguette qui rouvre dans trois jours, un bébé ou un enfant asthmatique sous le même toit : nous considérons ces **urgences** comme prioritaires, week-end compris.',
        'Un appel au **07 68 07 72 19**, ou une image transmise par WhatsApp, et l’affaire est lancée. Comme nous partons de Saint-Maurice, à deux pas de la limite communale, le prix et l’horaire vous sont donnés tout de suite ; le technicien commence le traitement dès sa première visite, matériel complet à bord.',
      ],
    },
    mairieNote: 'À Joinville-le-Pont, des cafards dans une cave commune ou un local à poubelles relèvent en premier lieu du syndic ou du bailleur. Faute de traitement, quand l’état sanitaire du bâtiment se dégrade, la mairie, garante de la salubrité locale, peut être prévenue.',
  },
}
export default fiche
