// Mites à Épinay-sur-Seine (25/12/2026). Angle : savoir que c’est vraiment fini. Preuves de départ, contrôle, pièges, délais : comment vérifier qu’une infestation est éteinte.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/epinay-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93031', 'Épinay-sur-Seine')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le dernier papillon date d’une semaine. Est-ce fini, ou est-ce une pause ? Avec les mites, le silence trompe : une larve peut mettre des mois à reparaître. À Épinay-sur-Seine, nous traitons la cuisine ou la penderie, puis nous vous donnons les moyens de vérifier, preuves à l’appui, que l’infestation est éteinte.',
  societe: {
    titre: 'Société de désinsectisation à Épinay-sur-Seine (93800) : traiter les mites, puis le vérifier',
    paras: [
      'Un traitement réussi se constate. Encore faut-il avoir noté l’état de départ : combien de papillons, dans quelle pièce, quel paquet, quel lainage. C’est par là que commence notre **société de désinsectisation**. La **mite alimentaire**, liée aux denrées sèches, et la **mite des vêtements**, liée à la laine, aux plumes et au cuir, n’obéissent pas au même calendrier. Pour la première, on y voit clair en quelques semaines. Pour la seconde, il faut de la patience.',
      'Avec **52 833 habitants** sur **4,58 km²** (Insee), Épinay-sur-Seine est l’une de ces villes où l’on vit près les uns des autres. D’après Wikipédia, **83,3 %** des logements étaient des appartements en 2018. Une cuisine redevenue saine peut donc recevoir la visite d’un papillon venu d’en face. Savoir distinguer **une reprise du foyer et une simple visite** évite de payer pour rien, ou de s’endormir trop tôt.',
      'Nos techniciens **Certibiocide** viennent de Saint-Maurice, week-end compris, sans supplément d’horaire. Des bruits de pattes dans un faux plafond ne sont pas l’œuvre des mites : dans ce cas, lisez [dératisation à Épinay-sur-Seine](/deratisation/epinay-sur-seine). Des piqûres groupées ne le sont pas non plus : voyez [punaises de lit à Épinay-sur-Seine](/punaises-de-lit/epinay-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '11 546', texte: 'habitants par km² à Épinay-sur-Seine : un papillon isolé après traitement peut tout simplement venir d’à côté.', source: GEO },
    { valeur: '83,3 %', texte: 'd’appartements parmi les logements spinassiens en 2018, contre 15 % de maisons : la surveillance gagne à dépasser votre porte.', source: { label: 'Wikipédia, Épinay-sur-Seine (habitat et logement)', url: 'https://fr.wikipedia.org/wiki/%C3%89pinay-sur-Seine' } },
    { valeur: '25 jours', texte: 'pour le cycle le plus court d’une mite alimentaire : un calme de deux semaines ne prouve encore rien.', source: UKY_612 },
    { valeur: '2 ans', texte: 'au plus long pour une mite des vêtements, contre un mois au plus court : un lainage se contrôle longtemps après.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Épinay-sur-Seine : le point de contrôle à surveiller dans chaque quartier',
    intro: 'La ville compte **sept quartiers**, du Cygne d’Enghien à La Briche. Nous n’y posons pas les mêmes questions, parce que les rechutes ne partent pas des mêmes endroits. Pour cinq secteurs, voici **le point à revoir en dernier**, celui qui dit si l’affaire est close.',
    zones: [
      {
        nom: 'Orgemont, La Source, Les Presles : la gaine et le palier',
        texte: 'Dans les grands ensembles, un appartement traité garde des voisins. Le point de contrôle est donc **la limite du logement** : tour de la porte d’entrée, passage des tuyaux sous l’évier. Si le témoin posé dans la cuisine reste vide et que des papillons sont vus dans l’escalier, votre foyer est éteint, et un autre est en cours. C’est au bailleur qu’il faut alors écrire.',
        photo: photoVille('epinay-sur-seine', 'orgemont.jpg', 'Les tours d’Orgemont le long de la ligne de tramway à Épinay-sur-Seine', '**Orgemont** et le tramway T8 : dans une tour, un papillon vu dans l’escalier ne signifie pas que votre cuisine est de nouveau touchée.', 'AirScott', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Epinay-sur-Seine_-_Orgemont_-_2.jpg'),
      },
      {
        nom: 'La cité-jardin Blumenthal : le cuir, le feutre, le grenier',
        texte: 'Des pavillons en meulière voulus dans les années 1910 et 1920 par un **négociant en peaux**, pour les ouvriers de sa tannerie. Le clin d’œil est tout trouvé : la mite des vêtements mange aussi le **cuir**, le feutre et la fourrure. Dans ces maisons, le point de contrôle est au grenier. Une vieille valise ou une paire de gants garnis de laine peut relancer une penderie pourtant propre.',
        photo: photoVille('epinay-sur-seine', 'place-blumenthal.jpg', 'Un pavillon de brique claire et une maison blanche derrière une haie, place Jacques-Blumenthal à Épinay-sur-Seine', 'La **place Jacques-Blumenthal** : dans une maison de cité-jardin, le cuir et le feutre du grenier se contrôlent en dernier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Jacques_Blumenthal_-_%C3%89pinay-sur-Seine_(FR93)_-_2022-08-13_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville : la cuisine que l’on vient d’emménager',
        texte: 'Urbanisé dans les années 1960 à 1980, le centre fait l’objet d’une profonde **rénovation**. Dans un logement où l’on arrive, le point de contrôle est **le haut des murs de la cuisine**. Nettoyez-le le premier jour, prenez une photo, regardez de nouveau un mois plus tard. Un fourreau blanc apparu entre-temps est récent : il vient de chez vous, pas de l’occupant d’avant.',
        photo: photoVille('epinay-sur-seine', 'hotel-de-ville.jpg', 'La façade de pierre claire et les balcons en fer forgé de l’hôtel de ville d’Épinay-sur-Seine', 'L’**hôtel de ville** d’Épinay, au centre : photographier les murs de la cuisine à l’arrivée aide à dater des cocons de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_%C3%89pinay_Seine_1.jpg'),
      },
      {
        nom: 'Autour de Saint-Médard : le dessous des tapis',
        texte: 'L’**église Saint-Médard**, terminée en 1743, rappelle le bourg d’autrefois. Autour, quelques maisons et petits immeubles anciens. Le point de contrôle est au sol : bord des tapis, jour sous la plinthe, planche qui bouge. Deux mois après le traitement, soulevez le même coin qu’au premier jour. **Pas de soie neuve, pas de grain couleur de laine** : le foyer n’a pas repris.',
        photo: photoVille('epinay-sur-seine', 'saint-medard-2.jpg', 'Le clocher de pierre, l’horloge et la flèche d’ardoise de l’église Saint-Médard d’Épinay-sur-Seine', 'Le clocher de **Saint-Médard** : dans le bâti ancien, on revient soulever le même coin de tapis pour vérifier l’absence de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_M%C3%A9dard_-_%C3%89pinay-sur-Seine_(FR93)_-_2022-08-13_-_1.jpg'),
      },
      {
        nom: 'Les berges de Seine : l’abri et la gamelle',
        texte: 'Sans voie routière au bord de l’eau, les **berges** d’Épinay offrent un cadre calme, d’après Wikipédia. Des maisons y côtoient des résidences. Si vous avez un abri, un balcon avec mangeoire ou un chien, le point de contrôle est **la réserve de l’animal**. Une cuisine parfaite ne prouve rien tant que le bidon de croquettes n’a pas été ouvert, vidé et regardé jusqu’au fond.',
        photo: photoVille('epinay-sur-seine', 'promenade-seine.jpg', 'Une allée au bord de la Seine à Épinay-sur-Seine, avec des bancs et des saules', 'La **promenade au bord de la Seine** : côté logement, la réserve de graines ou de croquettes est la dernière à vérifier.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_d%27Epinay_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant et après : ce que montrent quatre photos de mites à Épinay-sur-Seine',
    intro: 'Une photo prise aujourd’hui servira deux fois : pour identifier l’insecte, puis pour comparer dans deux mois. Voici ce qu’il faut regarder sur chaque image, au départ et à l’arrivée. L’avis par WhatsApp est gratuit dans les deux cas.',
    items: [
      {
        nom: 'Un papillon bicolore, vivant',
        texte: 'Avant traitement, il désigne la cuisine : **aile gris clair, puis cuivrée**, c’est la mite alimentaire. Après traitement, le même insecte peut sortir d’un cocon formé plus tôt. Ce n’est donc pas sa présence qui compte, mais **la suite**. Un le lundi, un le jeudi, puis plus aucun : la courbe est bonne. Trois, puis cinq, puis huit : elle ne l’est pas.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** : après un traitement, c’est l’évolution du nombre qui renseigne, pas un individu isolé.' },
      },
      {
        nom: 'Un papillon mort, un placard à relire',
        texte: 'Avant, il vous invite à ouvrir les paquets et à chercher des **grains liés par de la soie**. Après, il fait partie du bilan : retirez-le, notez la date, nettoyez la place. Si un autre le remplace au même endroit, quelque chose alimente encore cette étagère. Une larve de **12 à 14 mm**, blanchâtre ou rosée, serait un indice plus sérieux qu’un cadavre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : enlevez-la après l’avoir photographiée, pour savoir si une autre prend sa place.' },
      },
      {
        nom: 'Un reflet doré dans l’armoire',
        texte: 'La mite des vêtements est discrète avant comme après. Elle mesure moins d’un centimètre et **évite la lumière**. Ne pas l’apercevoir n’est donc pas une preuve. Pour elle, le seul contrôle valable est celui des textiles : on ouvre, on déplie, on passe la main dans les coutures. L’adulte ne mange pas ; un lainage intact vaut tous les affûts.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** se montre peu : contrôlez les lainages plutôt que d’attendre de la voir voler.' },
      },
      {
        nom: 'Un trou qui grandit, ou pas',
        texte: 'Photographiez le dégât avec une pièce de monnaie posée à côté. Un trou ancien garde sa taille ; une attaque en cours laisse, à la visite suivante, **de la soie fraîche et de nouvelles crottes** de la teinte du tissu. Les cols et les coutures sont à relire en premier. Des peaux velues mettraient l’**anthrène** en cause, avec un autre suivi.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites** dans un lainage : une photo avec un repère de taille permet de savoir s’ils progressent.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi l’on crie victoire trop tôt contre les mites',
    paras: [
      'La mite alimentaire vit par vagues. Des papillons volent, pondent, disparaissent ; pendant ce temps, les œufs éclosent et les larves se nourrissent, **invisibles dans la farine**. Entre deux vagues, la cuisine paraît guérie. Selon les sources, un cycle complet peut tenir en vingt-cinq jours ou en réclamer trois cents. Il est donc impossible de conclure sur une seule semaine tranquille.',
      'Avec la mite des vêtements, l’illusion dure plus longtemps encore. Un lainage attaqué au fond d’une malle peut nourrir ses hôtes pendant des mois sans qu’un seul papillon traverse la chambre. On découvre les trous à la première fraîcheur, et l’on accuse la semaine passée, alors que **le départ est bien antérieur**. Dater correctement, c’est aussi savoir jusqu’où remonter dans les placards.',
      'Une troisième erreur vient du froid. Un logement laissé sans chauffage pendant une absence semble débarrassé de ses insectes. Or les papillons de la mite alimentaire n’émergent que si la pièce atteint environ **20 °C**, d’après Wikipédia. On rentre, on rallume les radiateurs, et la cuisine s’anime. Un contrôle n’a de sens que dans une pièce habitée et chauffée normalement.',
      'Enfin, tout le monde n’observe pas de la même façon. Dans un appartement d’Orgemont ou un pavillon de La Briche, l’un voit « des tas de papillons », l’autre « deux ou trois ». Un carnet, une date, un nombre : ce suivi rudimentaire vaut mieux qu’une impression. Il nous permet de vous répondre au téléphone sans revenir pour rien, ou de revenir au bon moment.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Épinay-sur-Seine (93800) : quatre étapes, quatre preuves',
    etapes: [
      { t: 'Preuve n° 1 : l’état de départ', x: 'Vos photos fixent le point zéro : insecte, paquet, trou, plafond. Nous en tirons l’espèce et le prix, **dès 120 € TTC pour une pièce**, cuisine ou penderie. Plusieurs pièces ou un local professionnel donnent lieu à un devis gratuit ([barème des traitements contre les mites](/tarifs/mites)).' },
      { t: 'Preuve n° 2 : la source en main', x: 'Un diagnostic n’est complet que lorsque l’on peut montrer **ce que mangeaient les larves**. Le technicien ouvre les denrées, retourne les tapis, visite la cave ou le grenier. S’il hésite entre deux origines, il vous le dit et les traite toutes les deux.' },
      { t: 'Preuve n° 3 : des fentes propres', x: 'Aspiration jusqu’à ce que l’embout ne ramène plus ni soie ni débris, puis **vapeur sèche** sur ce qui la supporte. Les étoffes délicates partent au **froid**. Un **insecticide ciblé** complète le travail dans les interstices si l’infestation s’est étendue, jamais sur la nourriture, la literie ou les habits.' },
      { t: 'Preuve n° 4 : la courbe qui retombe', x: 'Des **pièges à phéromones** sont installés comme compteurs. Vous notez les captures, nous les interprétons avec vous. Le résultat attendu est une baisse, puis zéro. Pendant **un an**, la garantie couvre une reprise, avec retour du technicien si besoin. L’attestation résume les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Fini ou pas fini ? L’avis de l’exterminateur de mites à Épinay-sur-Seine sur cinq cas types',
    cas: [
      { t: 'Deux papillons, dix jours après le traitement', x: 'Verdict probable : normal. Des cocons formés avant l’intervention arrivent à terme. Dans ce cas type, les denrées sont en bocaux et aucune larve n’a été vue. On note, on laisse le piège en place, on se reparle si le nombre augmente au lieu de diminuer.' },
      { t: 'Une larve dans un paquet acheté hier', x: 'Verdict probable : une nouvelle entrée, pas une rechute. Le paquet est arrivé contaminé. On l’isole, on le jette, on regarde ses voisins immédiats. Si tous étaient en contenants fermés, l’affaire s’arrête là et aucun traitement n’est nécessaire.' },
      { t: 'Un pull lavé, retroué deux mois plus tard', x: 'Verdict probable : pas fini. Imaginons un tiroir où le pull est revenu sans que le meuble ait été aspiré. Les larves vivaient dans la rainure du fond ou dans un second lainage. Nous vidons la commode entière, nous traitons les jointures et nous contrôlons le tapis voisin.' },
      { t: 'Un studio sans papillon depuis l’été', x: 'Verdict : impossible à dire sans regarder. L’occupant n’a pas cuisiné et le chauffage est coupé. Dans cette situation type, nous examinons le plafond, les trous d’étagères et les réserves avant toute conclusion. Une pièce froide et vide donne peu d’indices ; une pièce chauffée en donne davantage.' },
      { t: 'Une réserve de restaurant sans capture depuis un mois', x: 'Verdict : encourageant, à confirmer. Une seule livraison peut tout relancer. Le responsable garde ses relevés, contrôle les sacs à l’arrivée et maintient les denrées couvertes. Ces relevés aident aussi à montrer que les nuisibles sont maîtrisés, comme l’exige le règlement (CE) n° 852/2004.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Épinay-sur-Seine : quelles preuves pour savoir qui doit payer ?',
    paras: [
      'La réponse dépend de ce que l’on peut établir. Une infestation partie d’un paquet, d’une gamelle ou d’un manteau relève de **l’occupant des lieux**. Personne n’ira contester un sac de farine rempli de larves dans votre propre placard : le traitement est alors pour vous.',
      'Si l’insecte vous a précédé, réunissez trois pièces : une **photo datée** des premiers jours, l’état des lieux, un courrier au bailleur. L’article 6 de la loi du 6 juillet 1989 l’oblige à délivrer un logement sans infestation de nuisibles ou de parasites, et service-public.fr range l’absence d’animaux nuisibles parmi les critères de décence. Un mois plus tard, la même photo n’a plus la même force.',
      'Si l’origine est dans une gaine, une cave ou une toiture partagée, transmettez vos relevés au **syndic** ou au bailleur social. Ces dépenses de désinsectisation, pour les parties communes, sont récupérables auprès des locataires. Notre guide pas à pas : [nuisibles en location, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment être sûr que les mites sont parties ?', a: 'Aucun signe unique ne suffit. Réunissez-en trois : des pièges vides pendant plus d’un cycle, des denrées sans soie, des lainages sans trou nouveau. Si les trois concordent dans un logement chauffé, vous pouvez refermer le dossier sereinement.' },
    { q: 'Je vois encore un papillon après le traitement, à Épinay-sur-Seine : faut-il rappeler ?', a: 'Pas pour un seul. Il peut être issu d’un cocon plus ancien, ou arriver du palier. Notez la date et l’endroit. Rappelez-nous si vous en comptez davantage la semaine suivante, ou si vous trouvez une larve vivante.' },
    { q: 'Combien de temps faut-il garder les pièges à phéromones ?', a: 'Assez longtemps pour couvrir au moins un cycle ordinaire, soit une cinquantaine de jours pour la mite alimentaire. Ils ne retiennent que des mâles : un piège vide est rassurant, il ne dispense pas de regarder dans les paquets.' },
    { q: 'Quel est le prix d’une intervention contre les mites à Épinay-sur-Seine ?', a: 'Comptez **120 € TTC** au départ, pour une pièce, cuisine ou penderie. Le devis est gratuit pour un logement complet, une maison ou une activité professionnelle. La page [tarifs mites](/tarifs/mites) explique ce qui fait évoluer ce montant.' },
    { q: 'J’habite Orgemont et l’escalier est plein de papillons : ma cuisine est-elle touchée ?', a: 'Pas nécessairement. Ouvrez vos paquets et regardez l’angle du plafond. Si tout est net, votre logement n’est qu’un lieu de passage. Fermez vos denrées et signalez la situation au bailleur, avec une photo de la cage d’escalier.' },
    { q: 'Dans ma maison de Blumenthal, j’ai de vieux gants de cuir et un feutre : risquent-ils quelque chose ?', a: 'Oui, ces matières font partie de ce que mangent les larves de la mite des vêtements. Sortez-les, examinez les coutures et rangez-les propres dans une boîte close. Refaites le même contrôle à chaque changement de saison.' },
    { q: 'Le centre-ville est en travaux : un chantier fait-il sortir les mites ?', a: 'Un chantier dérange des meubles et des réserves, pas des nids de mites dans la rue. Si des papillons apparaissent chez vous à ce moment-là, le hasard ou un emménagement voisin l’expliquent mieux. Cherchez la nourriture, dans vos placards d’abord.' },
    { q: 'Je pars deux mois et je laisse mon appartement près de la Seine : que vérifier avant ?', a: 'Aucune denrée entamée hors d’une boîte à joint, aucun lainage porté rangé sans lavage, plus de croquettes au fond du sac. Prenez une photo du plafond de la cuisine. À votre retour, attendez que la pièce soit réchauffée pour juger.' },
    { q: 'Pourquoi reste-t-il des fils de soie sur mon mur ?', a: 'Une trace ancienne ne disparaît pas toute seule. Photographiez-la, aspirez-la, puis surveillez la place. Si de nouveaux fils s’y forment, une larve est passée depuis. C’est le moyen le plus simple de séparer le passé du présent.' },
    { q: 'Quel aliment contrôler en dernier avant de conclure ?', a: 'Celui auquel personne ne pense : sachet de graines, décoration d’épis, poudre de cacao, infusion, lait en poudre, croquettes de l’ancien chat. L’inventaire proposé dans [notre article sur les mites de cuisine](/blog/mites-alimentaires-cuisine) évite d’en oublier.' },
    { q: 'Quand puis-je remettre mes vêtements dans l’armoire ?', a: 'Une fois le meuble traité, le délai indiqué écoulé et les textiles assainis. Un lainage revient lavé et sec, nettoyé à sec, ou après son séjour au froid. En remettre un seul sans contrôle suffit à effacer le travail.' },
    { q: 'Le congélateur de ma cuisine peut-il traiter un pull ?', a: 'Oui, s’il descend à **−18 °C** ou un peu plus bas et si le pull, bien emballé, y reste deux semaines ou plus. C’est le minimum retenu par English Heritage pour des collections textiles. Quatre jours suffisent pour un petit sac de graines, pas pour de la laine.' },
    { q: 'Les mites peuvent-elles revenir l’année suivante ?', a: 'Oui, par un nouvel achat ou un textile rapporté, sans lien avec les précédentes. La garantie d’un an couvre les pièces traitées. Au-delà, vos bocaux et vos housses font le travail, avec un coup d’œil régulier aux réserves peu utilisées.' },
    { q: 'Un air parfumé ou du cèdre maintient-il le résultat ?', a: 'Non. L’université du Kentucky juge le cèdre rarement efficace, et un parfum ne détruit pas de larves. Quant aux anciennes boules au paradichlorobenzène, elles sont exclues des biocides autorisés dans l’Union européenne depuis 2008. Le propre et le fermé tiennent mieux dans la durée.' },
    { q: 'Mon enfant a mangé un biscuit avec une larve : que faire ?', a: 'Jetez le paquet et gardez votre calme : cet insecte ne pique pas et aucune maladie transmise n’est connue. Si l’enfant est allergique ou présente un symptôme, appelez un médecin ou un pharmacien. Contrôlez ensuite tout ce qui était rangé à côté.' },
    { q: 'Que contient l’attestation que vous remettez ?', a: 'L’espèce identifiée, les pièces inspectées, le traitement réalisé et la date. Elle est utile à un bailleur, à un syndic, à un acheteur ou lors d’un contrôle d’hygiène. Joignez-y vos relevés de pièges : l’ensemble raconte l’affaire de bout en bout.' },
    { q: 'Faut-il traiter une seconde fois par sécurité ?', a: 'Pas systématiquement. Un passage supplémentaire se décide sur des faits : captures en hausse, larve vivante, soie fraîche. Appliquer un insecticide sans raison n’apporte rien. S’il y a reprise dans l’année, nous revenons dans le cadre de la garantie.' },
    { q: 'Trous dans la laine, mais aucun papillon depuis des mois : mite ou anthrène ?', a: 'Les deux restent possibles. Cherchez la soie : elle désigne la mite. Des mues hérissées de poils désignent l’anthrène. Un gros plan nous permet de trancher. Pour situer les papillons entre eux, voyez [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Vous déplacez-vous contre les mites autour d’Épinay-sur-Seine ?', a: 'Oui : [Saint-Denis](/mites/saint-denis), [Villetaneuse](/mites/villetaneuse), [L’Île-Saint-Denis](/mites/l-ile-saint-denis), et côté Val-d’Oise [Argenteuil](/mites/argenteuil), [Saint-Gratien](/mites/saint-gratien), [Deuil-la-Barre](/mites/deuil-la-barre) et [Montmagny](/mites/montmagny). La démarche générale est sur la page [service mites](/services/mites).' },
    { q: 'Que devrais-je noter avant de vous appeler ?', a: 'La date du premier papillon, le nombre vu cette semaine, la pièce, et ce que vous avez déjà traité ou jeté. Ajoutez une photo. Au **07 68 07 72 19** ou sur WhatsApp, ces quelques lignes nous permettent d’estimer l’ancienneté du foyer.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Épinay-sur-Seine', 'quartiers, cité-jardin Blumenthal, Orgemont, berges de Seine, habitat, transports'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Épinay-sur-Seine (93800) et en être sûr : 7 points',
      points: [
        '**Au départ** : des photos datées, un nombre, une pièce.',
        '**La source** : tant qu’on ne l’a pas trouvée, rien n’est terminé.',
        '**Le traitement** : aspiration, vapeur sèche, froid, insecticide dans les seules fentes.',
        '**Le suivi** : pièges à phéromones sur un cycle au moins, lainages relus deux mois après.',
        '**Le bon signe** : une courbe qui descend, pas un papillon absent une semaine.',
        '**Prix** : dès 120 € TTC pour une pièce ([tarifs](/tarifs/mites)), garantie 1 an.',
        '**Urgence** : joignables 7j/7, sans majoration le soir ni le week-end.',
      ],
    },
    barometre: 'Vérifier vaut aussi pour nous : chaque durée, chaque taille et chaque température de cette page renvoie à un document cité plus bas. Le suivi des lainages est développé dans [mites des vêtements : origine et traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le piège a capturé un insecte qui ne ressemble pas à une mite ? Comparez-le avant de conclure, grâce à [l’outil pour identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites : comment vérifier que chaque méthode a fonctionné',
      intro: 'Une technique se juge à son résultat. Pour chacune, voici le signe que nous attendons et celui qui nous ferait revenir.',
      items: [
        { t: 'Aspiration', x: 'Signe attendu : une rainure nette, sans fil ni grain. Signe d’alerte : de la soie de retour au même endroit. L’embout fin a alors manqué une cavité voisine.' },
        { t: 'Vapeur sèche', x: 'Signe attendu : plus aucune larve mobile sur le tapis ou le caisson. Signe d’alerte : une zone oubliée sous un meuble que l’on n’avait pas pu déplacer.' },
        { t: 'Froid', x: 'Signe attendu : un lainage dont les trous ne s’étendent plus. Signe d’alerte : un séjour écourté ou un sac mal fermé, qui oblige à recommencer.' },
        { t: 'Insecticide ciblé', x: 'Signe attendu : une chute des captures dans les semaines suivantes. Signe d’alerte : un nombre stable, qui trahit une nourriture encore disponible.' },
        { t: 'Pièges à phéromones', x: 'Ils ne sont pas jugés, ils jugent. Leur comptage nous dit si les quatre autres méthodes ont porté, à condition d’être relevé avec régularité.' },
      ],
    },
    pourquoi: {
      titre: 'Un traitement contre les mites que l’on peut contrôler : nos engagements à Épinay-sur-Seine',
      items: [
        { t: 'Nous montrons la source', x: 'Le paquet, le tapis ou le chapeau en cause passe sous vos yeux avant de partir.' },
        { t: 'Nous disons nos doutes', x: 'Quand deux origines sont plausibles, vous le savez, et les deux sont traitées.' },
        { t: 'Nous annonçons le prix d’abord', x: 'Dès 120 € TTC pour une pièce ; un devis gratuit pour tout ce qui dépasse.' },
        { t: 'Nous lisons vos relevés', x: 'Une photo du piège suffit à savoir s’il faut attendre ou reprendre la recherche.' },
        { t: 'Nous restons sobres', x: 'Pas d’insecticide si l’aspiration, la vapeur ou le froid règlent le foyer.' },
        { t: 'Nous signons ce que nous faisons', x: 'Une attestation claire, un véhicule banalisé si vous le demandez, une garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Mites à Épinay-sur-Seine : établir votre point zéro avant notre visite',
      faire: [
        'Compter les papillons vus **en une soirée**, et l’écrire.',
        'Photographier les **quatre angles du plafond** de la cuisine.',
        'Mettre une **étiquette datée** sur chaque bocal rempli.',
        'Isoler les lainages atteints, avec un **repère de taille** en photo.',
        'Demander à un **proche** ce qu’il a vu, et où.',
      ],
      eviter: [
        'Nettoyer les murs **avant d’avoir pris les photos**.',
        'Se fier au calme d’une pièce **sans chauffage**.',
        'Aligner des pièges achetés **au lieu de chercher la source**.',
        'Asperger la penderie d’un **insecticide ménager**.',
        'Mélanger lainages **sains et suspects** dans la même malle.',
      ],
      note: 'Si vos photos révèlent des larves couvertes de poils, changez de piste avec [notre dossier anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix annoncé à Épinay-sur-Seine correspond à un travail vérifiable : des pièces nommées, une source recherchée, un suivi expliqué. Il varie avec le nombre de pièces et l’étendue du foyer, que vos photos de départ aident à mesurer.',
    garantie: {
      titre: 'Garantie 1 an contre les mites : sur quels signes revenons-nous ?',
      paras: [
        'Trois signes nous font revenir pendant l’année : des captures qui remontent plusieurs semaines de suite, une larve vivante dans une pièce traitée, un lainage sain qui se troue. Envoyez une image, la date et l’endroit. Le technicien reprend la recherche à partir de l’attestation et traite de nouveau si besoin.',
        'Deux signes ne justifient pas un déplacement : un papillon unique peu après le traitement, ou un insecte trouvé dans un paquet tout juste acheté. Nous préférons vous le dire au téléphone. Tenir les denrées closes et les textiles propres reste la condition pour que la surveillance ait un sens.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Épinay-sur-Seine : prouver que les mites sont maîtrisées',
      intro: 'Pour une entreprise, traiter ne suffit pas : il faut pouvoir le montrer à un client, un bailleur ou un inspecteur. Les modalités sont réunies sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Relevés de pièges, attestation de traitement, réserve sèche inspectée : des éléments concrets à présenter lors d’un contrôle, en plus d’une cuisine saine.' },
        { t: 'Épiceries, vrac, produits secs', x: 'Contrôle des lots à la réception et suivi par rayon. Une capture se rattache ainsi à une étagère, puis à un fournisseur, au lieu de condamner tout le magasin.' },
        { t: 'Boutiques, pressings, ateliers', x: 'Lainages, cuirs et feutres à vérifier à l’entrée et à la sortie. Le local est traité à vide, les pièces des clients restent hors du circuit des produits.' },
        { t: 'Résidences et hôtels', x: 'Une fiche par chambre, avec l’état des tapis et des couvertures. La vapeur sèche s’emploie entre deux séjours, et le suivi confirme le résultat.' },
      ],
    },
    prevention: {
      titre: 'Un contrôle par saison : cinq rendez-vous pour ne plus avoir de mites',
      items: [
        { t: 'À l’automne, la penderie', x: 'On ressort les pulls, on inspecte cols et coutures, on aspire le fond de l’armoire avant de la remplir.' },
        { t: 'En hiver, le garde-manger', x: 'La cuisine chauffée ne connaît pas de trêve : un tour des paquets ouverts, bocal par bocal.' },
        { t: 'Au printemps, les textiles qui partent se reposer', x: 'Lavage ou nettoyage, séchage complet, housse close. Un vêtement rangé sale est une invitation.' },
        { t: 'En été, la cave et le grenier', x: 'Tapis roulés, cuirs, cartons : ouvrez-les une fois l’an, et retirez les nids laissés vides.' },
        { t: 'Toute l’année, la date', x: 'Une étiquette sur les denrées, une note sur la housse : vous savez depuis quand chaque chose attend.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Épinay-sur-Seine : agir vite, sans effacer les traces',
      paras: [
        'Une réserve à présenter, des larves dans les céréales du petit déjeuner, une tenue de cérémonie menacée : l’**urgence** pousse à tout nettoyer. Prenez d’abord deux photos. Appelez ensuite le **07 68 07 72 19**, joignable en semaine comme le week-end, sans surcoût.',
        'Votre **exterminateur** confirme l’espèce, vous dit quoi sortir du logement et quoi laisser en place, puis chiffre le traitement. Le rendez-vous est pris avec vous, et le suivi commence dès ce premier échange.',
      ],
    },
    mairieNote: 'À Épinay-sur-Seine, la **mairie** n’a pas à traiter les mites d’un logement privé ; tournez-vous vers votre **bailleur**, votre **syndic** ou, chez vous, vers un professionnel. Quand un local insalubre alimente en insectes tout un bâtiment, le service d’hygiène de la commune peut être prévenu.',
  },
}

export default fiche
