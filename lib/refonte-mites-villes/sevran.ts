// Mites à Sevran (25/12/2026). Angle : stade par stade. Œuf, larve, cocon, papillon : à chaque stade sa cachette et son geste, dans la ville de l’ancienne poudrerie, où l’on coupe la mèche avant qu’elle n’atteigne le suivant.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sevran.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93071', 'Sevran')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Œuf, larve, cocon, papillon : une mite prend quatre formes, avec une cachette pour chacune. À Sevran, nous ne poursuivons pas seulement ce qui vole. Nous cherchons où en est l’infestation dans votre cuisine ou votre penderie, puis nous coupons la chaîne à l’endroit où elle est la plus fragile.',
  societe: {
    titre: 'Mites à Sevran (93270) : une société de désinsectisation qui vise les quatre stades',
    paras: [
      'Tapez dans vos mains, le papillon tombe, et rien n’est réglé. Il ne représente que la **dernière étape**. Avant lui, il y a eu un œuf, puis une larve qui a mangé, puis un cocon. Tant que l’un de ces trois stades reste en place, la suite est écrite. C’est pourquoi notre **société de désinsectisation** pose à chaque visite la même question : lesquels sont présents chez vous, et où ?',
      'Deux espèces suivent ce parcours, sans se croiser. La **mite alimentaire** le fait dans la farine, le riz, les fruits secs ou les croquettes. La **mite des vêtements** le fait dans la laine, la soie, la fourrure et les plumes. À Sevran, qui compte **52 535 habitants** sur **7,26 km²** (Insee), un logement sur trois est une maison, d’après Wikipédia : le parcours peut commencer dans une cuisine des **Beaudottes** comme dans le garage d’un pavillon de **Freinville**.',
      'L’équipe est titulaire du **Certibiocide** et basée à **Saint-Maurice**. Elle se déplace tous les jours, soirées et week-ends compris, sans supplément. Pour d’autres visiteurs, la ville a ses pages : [punaises de lit à Sevran](/punaises-de-lit/sevran) si vous vous réveillez avec des piqûres, [dératisation à Sevran](/deratisation/sevran) si les paquets sont déchirés plutôt que tissés de soie.',
    ],
  },
  chiffres: [
    { valeur: '52 535', texte: 'habitants à Sevran, 7 240 au km² : un tissu où grands ensembles et pavillons se succèdent, avec des réserves très différentes.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire : le premier stade est le plus discret et l’un des plus courts.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, c’est la longueur que peut atteindre la larve de la mite des vêtements, seul stade qui mange votre laine.', source: UKY_609 },
    { valeur: '20 °C', texte: 'environ sont nécessaires pour que le papillon de la mite alimentaire se forme : un logement chauffé les fournit toute l’année.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Les mites à Sevran, quartier par quartier : à quel stade les surprend-on ?',
    intro: 'Dix quartiers, d’après Wikipédia, et plusieurs époques de construction. Nous en avons retenu cinq visages. À chacun correspond un moment du cycle que le logement tend à cacher.',
    zones: [
      {
        nom: 'Le centre-ville : l’œuf rapporté des courses',
        texte: 'Le noyau ancien de Sevran entoure la mairie et le marché. C’est par les achats que commence l’histoire d’une mite alimentaire : un **œuf** ne se voit pas, et un sachet peut être porteur avant même d’arriver chez vous. Aucun commerçant ne peut le garantir, aucun client ne peut le deviner. La réponse se trouve dans votre cuisine, avec un **bocal à joint** : si éclosion il y a, elle reste enfermée au lieu de gagner toute l’étagère.',
        photo: photoVille('sevran', 'hotel-de-ville.jpg', 'L’hôtel de ville de Sevran, sa façade claire, ses lucarnes, sa grille et ses drapeaux', 'L’**hôtel de ville de Sevran** : dans le centre comme ailleurs, les œufs de la mite alimentaire peuvent arriver avec un paquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Sevran_3.jpg'),
      },
      {
        nom: 'Beaudottes, Rougemont, Pont-Blanc : la larve en route',
        texte: 'Les **Beaudottes** se sont bâties de 1957 à 1992, **Rougemont** a reçu deux mille logements entre 1960 et 1974. En appartement, la **larve** de mite alimentaire se remarque quand elle quitte son paquet et traverse le mur de la cuisine. Elle peut trouver refuge derrière un caisson, sous un plan de travail, dans un trou de cheville. Si une gaine ou une porte palière relie deux cuisines, le voisin mérite d’être averti : traiter un seul côté laisse parfois l’autre moitié du cycle intacte.',
        photo: photoVille('sevran', 'gare.jpg', 'Le bâtiment de la gare de Sevran-Beaudottes', 'La **gare de Sevran-Beaudottes** : en appartement, une larve sur le mur annonce des cocons au plafond.', 'F-VALSO', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_beaudottes.jpg'),
      },
      {
        nom: 'Freinville et les Trèfles : le cocon oublié dans un pavillon',
        texte: 'Ces deux quartiers pavillonnaires ont grandi autour des usines et du rail, à partir de la fin du XIXe siècle. Une maison de cet âge peut avoir un grenier, une cave, une remise, trois pièces où l’on peut passer des mois sans entrer. Le **cocon** s’y fait oublier. Celui de la mite des vêtements attend dans un tapis roulé, un carton de chapeaux ou un nid d’oiseau déserté ; celui de la mite alimentaire, au-dessus d’un sac de graines.',
        photo: photoVille('sevran', 'route-aulnay.jpg', 'Carte postale ancienne : la route d’Aulnay à Freinville, des maisons à étage et une chaussée de terre', 'La **route d’Aulnay à Freinville**, autrefois : grenier et cave sont les deux pièces où un cocon passe inaperçu.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Sevran-Freinville_-_Route_d_Aulnay.jpg'),
      },
      {
        nom: 'Perrin et l’écluse : le papillon qui s’éloigne',
        texte: 'Le long du **canal de l’Ourcq**, pavillons du début du XXe siècle et copropriétés plus récentes se côtoient. À la belle saison, fenêtres ouvertes, on accuse vite le canal ou les arbres. Regardez donc de plus près. Un **papillon** gris et cuivré qui se pose chaque soir sur le même mur de cuisine ne vient pas des berges : il vient d’un aliment, chez vous ou tout près. Notez la pièce où il apparaît, pas celle où vous l’attrapez.',
        photo: photoVille('sevran', 'ecluse-pavillons.jpg', 'L’écluse de Sevran sur le canal de l’Ourcq, un bajoyer de béton, des maisons basses et un arbre aux feuilles d’automne', 'L’**écluse de Sevran** et ses maisons basses : le papillon de cuisine naît dans un placard, pas au bord de l’eau.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cluse_Sevran_-_Sevran_(FR93)_-_2021-10-16_-_3.jpg'),
      },
      {
        nom: 'Les Sablons, près de la Poudrerie : tous les stades à la fois',
        texte: 'Au nord du **parc de la Poudrerie**, les **Sablons** réunissent des pavillons construits à partir des années 1980. Si vous nourrissez les oiseaux du jardin, le sac de graines posé au garage peut héberger **œufs, larves, cocons et papillons** en même temps. C’est le signe d’une infestation installée. Un tri partiel n’en retire qu’une partie. Le sac entier quitte la maison, puis nous traitons les fentes autour de l’endroit où il se trouvait.',
        photo: photoVille('sevran', 'arc-transmission.jpg', 'Un arc de brique et de pierre au-dessus d’un chemin forestier au parc de la Poudrerie de Sevran', 'L’**arc de transmission de la Poudrerie** : pour arrêter des mites, on interrompt le passage d’un stade au suivant.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Arc_Transmission_1875_Parc_Poudrerie_-_Sevran_(FR93)_-_2026-07-22_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quel stade de la mite avez-vous affaire ? Quatre photos commentées',
    intro: 'L’adulte se remarque le premier, parce qu’il bouge. Les quatre images qui suivent servent aussi à deviner ce que l’on ne voit pas : ce qui a eu lieu avant, ce qui se prépare après.',
    items: [
      {
        nom: 'L’adulte de la cuisine, prêt à pondre',
        texte: 'Ailes repliées, **base gris clair, bout cuivré** : la mite alimentaire est ici au terme de son parcours. Elle ne touchera pas à vos provisions. Son rôle est de laisser une descendance de **100 à 300 œufs**. Si vous en voyez un, supposez qu’il y en a eu d’autres, et ouvrez les paquets le jour où vous le trouvez.',
        photo: { ...PH_PYRALE, legende: 'Dernier stade du cycle : cette **mite alimentaire adulte** ne mange plus, elle se reproduit.' },
      },
      {
        nom: 'L’adulte mort, témoin d’un cycle bouclé',
        texte: 'Trouvé sec sous une étagère, il raconte qu’une génération est allée jusqu’au bout. Cherchez alors la suivante : une chenille **blanc sale ou rosée**, de **12 à 14 mm** à la fin de sa croissance, ou les **fils** qu’elle tend dans un sachet. Sans ces indices, il peut s’agir d’un reste ancien. Avec eux, le foyer est actif.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire sans vie** : le stade d’après se cherche dans les paquets, pas sur l’étagère.' },
      },
      {
        nom: 'L’adulte de la penderie, qui se dérobe',
        texte: 'Petit, de **7 à 10 mm**, d’une teinte **dorée** régulière, il file dans un pli dès que la porte s’ouvre. Lui non plus ne se nourrit pas. Il laisse **40 à 50 œufs** au plus près de la laine ou des plumes. Le délai qui suit est très variable, d’**un mois à deux ans** : c’est ce qui rend cette espèce si trompeuse.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements adulte** : elle ne troue rien elle-même, ses larves s’en chargent.' },
      },
      {
        nom: 'La signature du seul stade qui mange',
        texte: 'Trous, zones pelées, **tubes ou nappes de soie**, crottes de la teinte de l’étoffe : tout cela est l’œuvre de la **larve**. Regardez les cols, les revers et les coutures, où la sueur l’attire. Un dégât sans soie, accompagné de petites peaux velues, renvoie à un autre coupable, l’anthrène, dont le traitement se prépare différemment.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage abîmé par des larves** : le stade adulte est passé avant, ou viendra après.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui permet au cycle de recommencer dans un logement sevranais',
    paras: [
      '**La chaleur, d’abord.** Le cycle de la mite alimentaire s’étire de 30 à 300 jours selon les conditions, avec une durée typique de 50. L’université du Kentucky cite même 25 jours dans les cas les plus rapides. Autrement dit, une cuisine chauffée en plein hiver laisse passer une génération pendant que l’on se demande encore d’où venait le premier papillon. Attendre le froid ne sert à rien, il reste dehors.',
      '**La nourriture, ensuite.** Seule la larve en a besoin. La priver de son repas, c’est arrêter la machine. Pour la cuisine, cela veut dire retrouver le bon paquet parmi les farines, semoules, noix, chocolats, thés, croquettes, et ne pas oublier les décorations en épis. Pour la chambre, cela veut dire penser à l’écharpe tombée derrière la commode autant qu’aux pulls bien pliés.',
      '**Le calme, surtout.** Un cocon a besoin que l’on ne le dérange pas. Dans un immeuble de Montceleux, il se glissera peut-être dans la charnière d’un meuble haut ; dans une maison des Primevères, sous le bord d’un tapis que l’on n’a pas soulevé depuis l’emménagement. Les vêtements que l’on porte régulièrement sont rarement atteints, à l’inverse de ceux qui attendent une occasion.',
      '**Le relais, enfin.** Œufs, larves, cocons et adultes peuvent coexister, décalés de quelques semaines. Vous nettoyez un samedi, tout semble propre, et de nouveaux papillons apparaissent trois semaines plus tard : ils étaient déjà là, à un stade invisible. C’est la raison d’être d’un **contrôle après traitement**, qui vérifie que la génération suivante ne prend pas la place de la précédente.',
    ],
  },
  intervention: {
    titre: 'Élimination des mites à Sevran (93270) : comment nous coupons la chaîne',
    etapes: [
      { t: 'Situer l’infestation', x: 'Au téléphone et sur photo, nous établissons l’espèce et les stades visibles. Quelques adultes, des larves au mur, des trous anciens ou récents : chaque réponse change l’ampleur du travail. Le tarif démarre à **120 € TTC** pour une pièce ; au-delà, un devis gratuit précise le montant ([tarifs du traitement des mites](/tarifs/mites)).' },
      { t: 'Supprimer le stade qui mange', x: 'Sur place, priorité aux larves. Le technicien cherche leur nourriture : paquet, tapis, fourrure, nid, sac de croquettes. Ce qui est perdu quitte le logement dans un sac clos, ce qui peut être sauvé est mis à part. Sans nourriture, le cycle n’a plus d’avenir.' },
      { t: 'Déloger œufs et cocons', x: 'Ce sont les deux stades immobiles. L’**aspiration** les arrache aux fentes, la **vapeur sèche** atteint ceux qui résistent sur les surfaces compatibles, le **froid** s’occupe des étoffes délicates. Si des recoins restent hors de portée, un **insecticide** y est déposé avec précision, loin des aliments, des habits et des lits.' },
      { t: 'Guetter les adultes', x: 'Les **pièges à phéromones** ne capturent que des mâles. C’est peu pour éliminer, c’est assez pour savoir. Leur relevé montre si un relais a échappé au traitement. La **garantie d’un an** s’appuie sur cette surveillance : nouveau passage si besoin, attestation remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sevran : cinq cas types, du premier au dernier stade',
    cas: [
      { t: 'Stade invisible : le paquet encore intact', x: 'Imaginons un sachet de noix acheté la veille, avec un fil suspect sous l’emballage. Rien ne vole encore. Le sac part à la poubelle extérieure, les produits voisins sont vérifiés, l’étagère passe à l’aspirateur. Un appel nous permet de dire si une visite est utile ou si la surveillance suffit pour le moment.' },
      { t: 'Stade larvaire : des chenilles sur le carrelage', x: 'Dans ce cas type, elles descendent d’un meuble haut et se dispersent. Le réflexe est de frotter le mur ; mieux vaut lever les yeux vers le placard. Nous vidons le meuble, repérons le paquet, aspirons le trajet des larves jusqu’au plafond et traitons les jonctions.' },
      { t: 'Stade du cocon : la maison restée fermée', x: 'Un pavillon inoccupé pendant plusieurs mois, un tapis de laine dans le salon, des chrysalides sous la bordure. À la réouverture, le chauffage relancerait tout. Le tapis se traite sur ses deux faces, le parquet et les plinthes ensuite, puis chaque armoire est contrôlée.' },
      { t: 'Stade adulte : un ballet autour de la hotte', x: 'Plusieurs papillons chaque soir : à ce niveau, l’infestation n’en est plus à ses débuts. Nous partons du principe que tous les stades sont là, y compris dans une seconde pièce. Tri complet, vapeur sèche, fentes traitées et piège témoin composent alors l’intervention.' },
      { t: 'Tous les stades dans une réserve professionnelle', x: 'Une épicerie sèche où des lots anciens côtoient des arrivages récents donne à chaque génération de quoi vivre. Nous inspectons par rangées, séparons les denrées atteintes avec l’exploitant, traitons les pieds de rayonnage et suivons les captures dans le temps.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Sevran : à qui revient la dépense, bailleur ou occupant ?',
    paras: [
      'Le stade de l’infestation aide aussi à répondre à cette question. Des adultes et des cocons **dès l’entrée dans les lieux** ne peuvent pas venir de vos premières courses. L’article 6 de la loi du 6 juillet 1989 impose au bailleur un logement exempt d’espèces nuisibles et parasites, exigence reprise dans la définition du logement décent (service-public.fr). Prenez des photos le jour de l’état des lieux et écrivez au propriétaire.',
      'Quand les mites apparaissent **au fil de l’occupation**, la logique s’inverse : l’aliment ou le lainage d’origine vous appartient, la dépense aussi, sauf accord avec le propriétaire. Un locataire peut toujours signaler le problème, ne serait-ce que pour permettre au bailleur d’avertir les logements voisins.',
      'Dans un ensemble collectif, un foyer situé **hors des appartements** (toiture, local commun) relève du gestionnaire. La désinsectisation de ces parties figure parmi les charges récupérables. Nous détaillons dans l’attestation les stades observés et l’emplacement du foyer, deux éléments qui simplifient la discussion ([bailleur ou locataire : le point complet](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien de stades compte la vie d’une mite ?', a: 'Quatre : œuf, larve, cocon (la chrysalide y est enfermée) et papillon. Seule la larve abîme vos denrées ou vos vêtements. Un traitement qui oublie l’un des quatre laisse une chance à l’infestation de repartir.' },
    { q: 'Quel stade de la mite est le plus facile à éliminer ?', a: 'La larve de cuisine, tant qu’elle est dans son paquet : on sort l’aliment et tout part avec lui. Une fois dispersée dans les fentes pour former son cocon, elle demande une aspiration précise et, si besoin, un traitement professionnel.' },
    { q: 'Quel budget prévoir pour un traitement anti-mites à Sevran ?', a: 'Une cuisine ou une penderie se traite à partir de **120 € TTC**. Pour une maison entière ou un commerce, le devis est gratuit et précède toute intervention ([tarifs mites](/tarifs/mites)).' },
    { q: 'J’habite aux Beaudottes : les larves peuvent-elles passer d’un appartement à l’autre ?', a: 'Les larves cherchent surtout un angle où se transformer. Les adultes, eux, volent et franchissent une porte ou une gaine. Si vos denrées sont saines et enfermées dans des bocaux, signalez la situation au gardien ou au bailleur.' },
    { q: 'Le bois de la Poudrerie envoie-t-il des mites dans les maisons des Sablons ?', a: 'Ne cherchez pas la cause sous les arbres. La mite alimentaire se développe dans des denrées sèches, chez vous. Le lien possible avec le jardin est ailleurs : graines pour oiseaux stockées au garage, ou nid déserté sous la toiture, qui profite plutôt à la mite des vêtements.' },
    { q: 'Mon pavillon de Freinville a une cave : que dois-je y vérifier ?', a: 'Les tapis roulés, les couvertures, les cartons de vêtements et les réserves de nourriture. Cherchez de la soie, des trous, des grains colorés. Une cave calme et sombre laisse à la mite des vêtements tout le temps de boucler son cycle.' },
    { q: 'Les papillons de ma cuisine viennent-ils du canal de l’Ourcq ?', a: 'Non, si leurs ailes sont grises puis cuivrées et s’ils reviennent chaque soir. Leur larve a grandi dans un aliment sec. Avant de fermer les fenêtres, ouvrez les placards.' },
    { q: 'Mon logement de Rougemont doit être rénové : faut-il traiter avant ou après les travaux ?', a: 'Avant. Déposer un meuble ou un revêtement disperse larves et cocons, et les cartons les emmènent ailleurs. On supprime le foyer, puis l’on démonte. Prévenez le bailleur de la présence de mites en même temps que du calendrier.' },
    { q: 'Les œufs de mite sont-ils visibles ?', a: 'Ne comptez pas dessus : vous remarquerez plutôt la soie, les grumeaux ou les larves. C’est pour cela que l’on écarte aussi les paquets mal fermés situés juste à côté d’un paquet atteint, même s’ils paraissent sains.' },
    { q: 'Combien de temps un cocon peut-il attendre ?', a: 'La durée dépend de la température et de l’espèce. Pour la mite des vêtements, le cycle complet va d’un mois à deux ans. Un placard tranquille depuis longtemps n’est donc pas forcément un placard assaini.' },
    { q: 'Le congélateur agit-il sur tous les stades ?', a: 'C’est l’intérêt du froid, à condition de respecter la durée. Pour un petit sac de graines : quatre jours à −18 °C, d’après l’université du Kentucky. Pour un textile : deux semaines ou plus, entre −18 et −20 °C, dans un emballage étanche, selon English Heritage.' },
    { q: 'Un lavage de pull enlève-t-il les œufs et les larves ?', a: 'Un lavage à chaud, un nettoyage à sec ou un passage au sèche-linge en viennent à bout quand l’étiquette le permet. Le problème vient des pièces que l’on ne peut pas laver ainsi, et de l’armoire elle-même, où des larves peuvent rester.' },
    { q: 'Pourquoi les pièges n’attrapent-ils que certains papillons ?', a: 'Parce qu’ils diffusent une odeur de femelle : seuls les mâles y répondent. Aucun œuf, aucune larve, aucun cocon n’est concerné. Un piège rempli indique un foyer actif, pas un foyer éteint.' },
    { q: 'Une bombe insecticide tue-t-elle les larves cachées dans la farine ?', a: 'Non, et elle contamine votre placard. Les larves sont à l’intérieur du paquet, les cocons dans les fentes. L’aliment se jette. Le produit professionnel, quand il est nécessaire, se place dans les interstices, jamais au contact des denrées.' },
    { q: 'Le cèdre ou les vieilles boules bloquent-ils l’éclosion ?', a: 'Rien ne permet d’y compter. L’efficacité du cèdre est rarement au rendez-vous, d’après l’université du Kentucky. Quant aux boules au paradichlorobenzène, l’Union européenne ne les autorise plus comme biocide depuis 2008.' },
    { q: 'Y a-t-il un danger si un enfant avale une larve ?', a: 'La mite alimentaire n’est associée à aucune maladie connue. L’incident est surtout désagréable. Jetez le reste du paquet, et demandez conseil à un médecin ou à un pharmacien si l’enfant est allergique ou s’il présente un symptôme.' },
    { q: 'Faut-il quitter le logement pendant le traitement ?', a: 'Cela dépend de la méthode. L’aspiration et la vapeur sèche ne l’imposent pas. Si un insecticide est appliqué, le technicien vous indique combien de temps laisser la pièce au repos avant d’y revenir, avec une attention particulière pour les enfants et les animaux.' },
    { q: 'Comment être sûr que le cycle est interrompu ?', a: 'Par l’absence de larves et de dégâts neufs, plus encore que par celle des papillons. Un adulte tardif, sorti d’un cocon oublié, est possible. Des captures qui diminuent puis cessent confirment que la chaîne est rompue.' },
    { q: 'Votre équipe se déplace-t-elle autour de Sevran ?', a: 'Oui. Des pages dédiées existent pour les villes limitrophes : [Aulnay-sous-Bois](/mites/aulnay-sous-bois), [Livry-Gargan](/mites/livry-gargan), [Vaujours](/mites/vaujours) et [Villepinte](/mites/villepinte). Pour le reste de la région, consultez [notre service contre les mites](/services/mites).' },
    { q: 'Que faut-il préparer avant de vous appeler ?', a: 'Dites-nous ce que vous avez vu (papillon, larve, soie, trou), depuis quand, et dans quelle pièce. Une photo aide à tout préciser. Notre **exterminateur** vous répond au **07 68 07 72 19**, par téléphone ou WhatsApp, et le devis ne coûte rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Sevran', 'dix quartiers, logement, canal de l’Ourcq, parc de la Poudrerie'),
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
      titre: 'Se débarrasser des mites à Sevran : la méthode en sept lignes',
      points: [
        '**L’œuf** arrive avec un paquet, un lainage ou un tapis : on l’enferme ou on l’aspire.',
        '**La larve** est la seule à manger : retirez-lui sa nourriture et le cycle s’arrête.',
        '**Le cocon** se cache dans un angle, une charnière, un ourlet : c’est lui que l’on oublie.',
        '**Le papillon** signale le problème, il n’en est pas la cause.',
        '**Coût** : à partir de 120 € TTC, devis gratuit pour une maison ou un local ([tarifs](/tarifs/mites)).',
        '**Suivi** : garantie d’un an, pièges témoins, attestation sur demande.',
        '**Urgence** : une réponse sept jours sur sept, soirée comprise, sans majoration.',
      ],
    },
    barometre: 'Les durées et les tailles citées ici proviennent de travaux universitaires et de sources publiques, dont la liste figure plus bas. Pour suivre chaque espèce de près : [tout sur les mites de cuisine](/blog/mites-alimentaires-cuisine) et [tout sur les mites de penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une larve sans papillon, un papillon sans larve ? Comparez avec [notre outil d’identification](/identifier-nuisible), puis avec le tableau de [l’article sur les deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Quel traitement contre quel stade ? Les outils de nos techniciens',
      intro: 'Un procédé efficace sur une larve peut être sans effet sur un papillon. Voilà pourquoi une intervention en associe plusieurs, dans un ordre précis.',
      items: [
        { t: 'Le retrait du foyer : contre les larves', x: 'Écarter l’aliment ou l’étoffe où elles se nourrissent supprime d’un coup le plus grand nombre d’entre elles. C’est le premier geste, et le plus décisif.' },
        { t: 'L’aspiration : contre œufs et cocons', x: 'Elle détache ce qui est collé dans une rainure, sous une tablette ou au bord d’un tapis. Le sac ne reste pas dans la maison après le passage.' },
        { t: 'La vapeur sèche : contre ce qui reste accroché', x: 'La chaleur atteint les stades immobiles sur les surfaces et les tissus qui l’acceptent. Elle ne protège pas pour la suite, d’où un travail méthodique, sans oublier un angle.' },
        { t: 'Le froid : contre tous les stades d’un textile', x: 'Un châle en soie ou un col de fourrure passe au froid, bien emballé. Le temps d’exposition compte autant que la température : une durée écourtée peut laisser des survivants.' },
        { t: 'L’insecticide et le piège : contre les retardataires', x: 'Le premier, posé dans les interstices par un technicien Certibiocide, atteint les larves dispersées. Le second attire les mâles survivants et sert de tableau de bord.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Sevran',
      items: [
        { t: 'Nous datons l’infestation', x: 'Les stades présents disent si elle débute ou si elle dure. Le traitement s’ajuste à cette réponse.' },
        { t: 'Nous annonçons le coût', x: 'Vous connaissez le prix du traitement avant notre arrivée, identique en semaine et le dimanche.' },
        { t: 'Nous visitons les annexes', x: 'Garage, cave, grenier : un tiers des logements de la ville sont des maisons, et leurs recoins comptent.' },
        { t: 'Nous adaptons le procédé', x: 'Avec enfants, animaux ou textiles fragiles, vapeur et froid passent avant l’insecticide dès que c’est possible.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans inscription peut être demandé. Les mites entrent aussi chez les gens très soigneux.' },
        { t: 'Nous revenons si besoin', x: 'La garantie d’un an couvre la génération que personne n’avait vue.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Sevran : ralentir le cycle sans le disperser',
      faire: [
        'Enfermer le **paquet atteint** dans un sac, puis le sortir.',
        'Aspirer les **larves du mur** et vider l’appareil dehors.',
        'Placer les **denrées saines** dans des récipients à joint.',
        'Mettre le **lainage troué** seul, dans un emballage étanche.',
        'Garder une **photo de chaque stade** que vous observez.',
      ],
      eviter: [
        'Se contenter de **tuer les papillons** un par un.',
        'Déplacer le **tapis atteint** d’une chambre à l’autre.',
        'Pulvériser un produit **sur le linge de lit**.',
        'Baisser le **chauffage** en espérant que tout s’arrête.',
        'Donner des vêtements **sans les avoir examinés**.',
      ],
      note: 'Larve poilue, lainage troué, aucune soie : ce n’est pas une mite. Notre dossier sur [l’anthrène](/blog/anthrenes-origine-traitement) décrit son parcours et la façon de le stopper.',
    },
    tarifsIntro: 'À Sevran, le prix tient à l’avancement de l’infestation autant qu’à la surface. Un paquet repéré tôt et une maison où tous les stades cohabitent n’appellent pas le même traitement. Vous avez le montant avant de vous engager.',
    garantie: {
      titre: 'La garantie à Sevran : un an, soit plusieurs générations de mites alimentaires',
      paras: [
        'Un traitement se juge dans la durée. Un cycle typique dure cinquante jours. En douze mois, une infestation mal éteinte aurait donc tout le temps de se manifester. C’est le sens de cette durée : elle nous engage bien au-delà du dernier papillon aperçu.',
        'Si une larve neuve apparaît, prévenez-nous avec une photo. Nous comparons avec les observations du premier passage, nous revenons si besoin et nous reprenons la recherche là où elle s’était arrêtée. En contrepartie, denrées closes et lainages propres restent la règle à la maison.',
      ],
    },
    pros: {
      titre: 'Mites dans un local professionnel à Sevran : protéger le stock, puis le suivre',
      intro: 'Un stock renouvelé sans contrôle offre aux mites un cycle ininterrompu. Nous intervenons sur devis, à l’heure qui gêne le moins votre activité.',
      items: [
        { t: 'Commerces du marché et du centre', x: 'Fruits secs, épices, farines, légumineuses : contrôle des arrivages et des fonds de bac, traitement des fentes du local, pièges relevés à date fixe.' },
        { t: 'Cuisines collectives', x: 'L’hygiène des denrées est encadrée par le règlement (CE) n° 852/2004. Notre attestation documente le passage et les mesures prises.' },
        { t: 'Vente et dépôt de vêtements', x: 'Un manteau porteur de larves met les autres en péril. Quarantaine, froid ou vapeur sèche, puis traitement des bas de cloison.' },
        { t: 'Gestionnaires de résidences', x: 'Plusieurs cuisines touchées sur la même colonne : nous proposons une visite groupée et un constat logement par logement ([interventions pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des mites à Sevran : un geste par stade',
      items: [
        { t: 'Contre l’œuf : enfermer', x: 'Tout ce qui est sec et entamé va dans un contenant rigide à joint, dès le retour des courses.' },
        { t: 'Contre la larve : affamer', x: 'Des quantités raisonnables, des paquets terminés, des croquettes dans un bac étanche.' },
        { t: 'Contre le cocon : aspirer', x: 'Les angles hauts, les trous d’étagère et l’envers des tapis entrent dans le ménage de saison.' },
        { t: 'Contre le papillon : ouvrir l’œil', x: 'Un seul spécimen justifie une inspection complète le soir même, avant que d’autres ne suivent.' },
        { t: 'Contre tous : nettoyer avant de ranger', x: 'Un manteau part propre dans sa housse. La sueur oubliée au col est une invitation pour la mite des vêtements.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sevran : agir avant la génération suivante',
      paras: [
        'Quand les larves descendent sur la table, quand une couverture de famille part en lambeaux ou quand un commerce attend sa livraison, chaque semaine compte. Nous traitons ces appels en **urgence**, le week-end comme en semaine, et le tarif reste le même.',
        'Joignez-nous au **07 68 07 72 19** ou par WhatsApp. L’**exterminateur** qui vous répond évalue le stade atteint, vous dit quoi enfermer et quoi laisser en place, puis fixe avec vous un passage à Sevran.',
      ],
    },
    mairieNote: 'Un problème de mites chez un particulier n’est pas du ressort de la **mairie** de Sevran. Voyez d’abord votre **bailleur** ou votre **syndic**. Le service communal d’hygiène peut être saisi si un logement insalubre ou un local abandonné sert de foyer à tout un bâtiment.',
  },
}

export default fiche
