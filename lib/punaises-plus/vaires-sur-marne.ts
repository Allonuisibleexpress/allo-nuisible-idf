import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77479',
  signes: {
    titre: 'Six indices de punaises de lit à relever dans une maison ou un appartement de Vaires-sur-Marne',
    intro: 'À Vaires, on habite longtemps au même endroit : la chambre a ses habitudes, le lit n’a pas bougé depuis des années. Raison de plus pour le décoller du mur et le regarder comme si vous le voyiez pour la première fois.',
    items: [
      'Plate comme une lentille tant qu’elle n’a pas mangé, gonflée et plus rouge ensuite. Dans un pavillon, visitez d’abord le bois de lit hérité : chevilles, dos du panneau, pieds tournés.',
      'Elles changent cinq fois de stade avant l’âge adulte. Leurs peaux vides, légères comme une pelure, s’accumulent au fond du cadre ou dans l’ourlet du cache-sommier.',
      'On les prend pour des grains de sel oubliés. Regardez sous les agrafes du tissu, au revers du sommier, là où la main ne passe jamais pendant le ménage.',
      'Brunes ou noires, groupées, elles suivent les coutures. Au **parc de l’Aulnay**, pensez à la plinthe et au tour des prises, du côté où l’appartement touche le suivant.',
      'Parfois en ligne, parfois isolées, elles démangent ou pas. Une peau âgée réagit moins : chez un parent, fiez-vous au drap plutôt qu’à ses bras.',
      'Adultes, œufs et taches réunis sur quelques centimètres : vous tenez le point de départ. Une photo de près, une de loin, et le matelas reste où il est.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Vaires-sur-Marne : neuf chiffres pour comprendre une ville d’habitués',
    intro: 'Le recensement ignore les insectes, mais il raconte très bien les maisons. Celui de Vaires dessine une commune où l’on reste, où l’on vieillit chez soi et où l’on héberge ses proches, faute d’hôtel. Chaque ligne a une conséquence concrète.',
    lignes: [
      { i: 'Ménages installés depuis dix ans ou plus', v: '3 135, soit 52,6 %', x: 'Dix ans de placards remplis : on ne vide pas tout, on trie par pièce et l’on isole ce qui a touché le lit.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '18,5 ans', x: 'Le mobilier a l’âge des murs. Les cachettes aussi : assemblages, dos d’armoire, vieux lambris.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun', x: 'Les visiteurs dorment donc chez l’habitant, sur le canapé ou dans l’ancienne chambre du fils.' },
      { i: 'Maisons', v: '2 501, soit 39,8 % des logements', x: 'Un escalier, un palier, des portes fermées : chaque chambre se lit séparément, dans l’ordre des piqûres.' },
      { i: 'Cinq pièces ou plus', v: '1 823, soit 30,6 % des résidences principales', x: 'Il reste de la place pour les invités, et pour ces lits de secours que personne n’inspecte.' },
      { i: 'Logements achevés de 1946 à 1970', v: '1 761, soit 30,5 %', x: 'Des colonnes partagées et des plinthes rapportées : le contrôle suit la gaine, d’un étage à l’autre.' },
      { i: 'Femmes vivant seules', v: '1 264, contre 868 en 2012', x: 'Un second regard manque pour confirmer le doute : celui d’une voisine, ou le nôtre sur photo, fait l’affaire.' },
      { i: 'Habitants de 80 ans ou plus', v: '746, soit 5,4 %', x: 'La préparation doit rester légère. Dites-nous ce que la personne peut faire, nous adaptons le reste.' },
      { i: 'Familles monoparentales', v: '782, soit 13,0 % des ménages', x: 'Un parent, plusieurs lits et peu de temps : la liste de préparation doit tenir dans une soirée.' },
    ],
    note: 'Insee, recensement de 2023 ; équipement hôtelier au 1er janvier 2026. Ces données décrivent un cadre de vie et ne disent rien du nombre de foyers touchés. La part nationale, elle, figure dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Vaires-sur-Marne : le bon traitement selon votre toit',
    intro: 'Pavillon d’avant-guerre, immeuble de 1968, petit collectif des Pêcheurs : les cachettes changent, donc l’outil aussi. Voici six cas de figure et ce que nous préconisons dans chacun.',
    lignes: [
      { l: 'Pavillon du centre-ville, trois chambres', risque: 'Lit en bois plein, armoire à corniche, chambre laissée vide', methode: '**Vapeur** dans les assemblages, froid sur matelas et oreillers', preparer: 'Dresser la liste des dormeurs des derniers mois, invités compris' },
      { l: 'Appartement du parc de l’Aulnay', risque: 'Plinthes, coffrage de la colonne, chambre mitoyenne', methode: 'Contrôle des logements voisins, protocole **mixte** dans les fentes', preparer: 'Signaler au syndic ou au bailleur les étages où l’on se plaint' },
      { l: 'Petit collectif de la ZAC des Pêcheurs', risque: 'Tête de lit fixée au mur, dressing ouvert', methode: '**Cryogénie** sur la literie et les vêtements suspendus', preparer: 'Dévisser la tête de lit seulement si vous avez l’outil sous la main' },
      { l: 'Deux-pièces d’un actif, à côté de la gare', risque: 'Lit, sac de travail, fauteuil où s’empilent les habits', methode: 'Froid sur les tissus, vapeur au ras du sol', preparer: 'Suspendre le sac hors de la chambre, laver ce qui a dormi sur le fauteuil' },
      { l: 'Chambre d’amis d’une maison des bords de Marne', risque: 'Canapé-lit, couvertures de laine, matelas roulé', methode: 'Neige carbonique, puis inspection des chambres d’à côté', preparer: 'Fermer la porte, ne pas ranger les couvertures ailleurs' },
      { l: 'Logement social occupé de longue date', risque: 'Sommier tapissier, placards pleins, canapé du salon', methode: 'Traitement pièce par pièce, visite groupée si l’étage est touché', preparer: 'Écrire au bailleur, puis trier un seul placard à la fois' },
    ],
    fin: 'Aucune de ces lignes ne vous correspond tout à fait ? Dites-nous l’année approximative du bâtiment, le nombre de lits et depuis quand cela démange. Le prix vous est donné avant le rendez-vous, et la [page des tarifs](/tarifs/punaises-de-lit) en explique la construction.',
  },
  guide: {
    titre: 'Vaires-sur-Marne : garder une maison habitée de longue date à l’abri des punaises de lit',
    intro: 'Pensez à l’écluse du canal de Chelles : on n’y passe pas d’un niveau à l’autre sans marquer un arrêt. Une maison gagne à fonctionner ainsi. Sept scènes de la vie vairoise, avec le bon arrêt au bon endroit.',
    blocs: [
      {
        t: 'Les amis viennent voir les courses : loger du monde quand la ville n’a pas d’hôtel',
        paras: [
          'Vaires ne compte aucun hôtel au 1er janvier 2026, et son stade nautique attire du monde de loin. Résultat, le lit d’appoint est chez vous. Recevoir reste un plaisir ; il suffit d’un sas. Installez une chaise ou une petite table dans la pièce des invités, pour que **la valise ne touche ni le sol ni le matelas**. Vous passez pour un hôte attentionné, et vous l’êtes. Ajoutez une corbeille à couvercle pour les vêtements portés, et laissez le lit d’appoint à une main du mur.',
          'Dites les choses avec légèreté. « Il y a une corbeille pour ton linge » passe mieux qu’un interrogatoire sur le dernier voyage. Au moment du départ, défaites le lit vous-même, à la lumière du jour. Draps dans la machine à 60 °C, coup d’œil au pli du matelas, vérification du rail si c’est un convertible. Trois minutes, pas davantage.',
          'La vraie difficulté vient des semaines suivantes. Un œuf met 7 à 15 jours à éclore, et la chambre d’amis reste fermée jusqu’à la visite d’après. Personne n’y dort, donc personne ne s’y gratte. Inscrivez un second contrôle sur le calendrier, quinze jours après le départ, puis un autre avant la prochaine arrivée. Notre article sur le [canapé et les punaises de lit](/blog/punaises-de-lit-canape) montre où regarder dans un mécanisme.',
        ],
      },
      {
        t: 'Dix-huit ans dans les mêmes murs : la maison pleine n’est pas une maison sale',
        paras: [
          'Un propriétaire vairois habite chez lui depuis 18,5 ans en moyenne. Au fil du temps, une chambre d’enfant devient une réserve, un placard se remplit de couettes, le dessous du lit accueille ce qui ne rentre plus ailleurs. La punaise se moque de l’ordre et de la poussière, elle cherche un dormeur. En revanche, **l’encombrement ralentit la recherche** : plus il y a d’objets autour du lit, plus elle a d’abris à deux pas de vous.',
          'Procédez par cercles. Premier cercle, le lit et ce qui se trouve dessous. Deuxième cercle, les chevets, le fauteuil, les rideaux. Troisième cercle, l’armoire et le reste. On trie le premier avant même de penser au deuxième. Chaque objet sort dans un sac fermé, étiqueté du nom de la pièce, et y reste jusqu’à l’avis du technicien.',
          'Ne descendez rien à la cave. Ne donnez rien non plus, pas maintenant : une couverture offerte de bon cœur peut contaminer une autre maison. Même les livres peuvent attendre : une étagère éloignée du lit passe après la literie dans l’ordre des priorités. Le grand débarras viendra plus tard, une fois le traitement des punaises de lit terminé et le second passage effectué. Ce jour-là, vous jetterez par choix et non par panique, et vous garderez peut-être le lit que vous alliez sacrifier.',
        ],
      },
      {
        t: 'Vider la maison des parents : l’armoire normande, le sommier et les souvenirs',
        paras: [
          'Situation type, un frère et une sœur se partagent le contenu d’un pavillon de famille. On se répartit la table, les lampes, les lits. L’émotion occupe la place de la prudence, et le meuble part dans une voiture sans avoir été retourné. Pourtant, une maison restée close après un départ n’est pas forcément une maison vide d’insectes : un adulte peut tenir plusieurs mois sans se nourrir.',
          'Avant tout partage, examinez **la chambre où quelqu’un dormait en dernier**. Tirez le lit vers le milieu de la pièce, relevez le matelas, regardez les angles du sommier et l’envers de la tête de lit. Rien ? Les autres meubles sont a priori moins exposés, mais ceux de la même pièce méritent le même soin, tiroir par tiroir, y compris le petit chevet que tout le monde se dispute. Quelque chose ? Tout le monde repose ce qu’il a dans les bras.',
          'Un traitement des punaises de lit mené avant le partage laisse moins de regrets que deux interventions, plus tard, dans deux appartements. Nous pouvons intervenir dans un logement inoccupé si une personne nous ouvre ; l’attestation datée rassurera les héritiers comme un futur acquéreur. Pour les draps brodés, les rideaux et les vêtements gardés par affection, suivez les indications de notre page sur le [traitement des textiles](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Parc de l’Aulnay : quand le problème monte par la colonne',
        paras: [
          'Des immeubles de 1968, des appartements superposés, des conduits qui les traversent de bas en haut. Vu par un insecte plat de quelques millimètres, un tel bâtiment ressemble moins à une série de portes qu’à une échelle. Quand les traces se concentrent près d’un coffrage de tuyaux ou d’une prise, et non autour du lit, **la question devient collective**.',
          'La bonne démarche tient en trois informations : la pièce touchée, le mur concerné, la date des premiers signes. Donnez-les au syndic ou au bailleur, avec une image. Il peut alors faire contrôler les appartements qui partagent ce mur, au-dessus, au-dessous et à côté, sans déranger tout l’immeuble. Évitez l’affichette accusatrice dans l’ascenseur ; elle fait taire ceux dont on aurait besoin. Un traitement des punaises de lit coordonné entre deux ou trois portes règle mieux l’affaire que trois commandes passées chacun dans son coin.',
          'De votre côté, gardez vos portes de chambre fermées, continuez à dormir dans votre lit et renoncez aux aérosols. Un fumigène fait fuir les insectes, y compris vers la gaine, donc vers le voisin que vous essayez justement de protéger. Nous expliquons ce mécanisme dans l’article sur les [fumigènes anti-punaises](/blog/fumigene-punaises-de-lit). Un appel tôt coûte moins cher à l’immeuble qu’un silence de trois mois.',
        ],
      },
      {
        t: 'Stages de rame, tournois, déplacements : le sac de sport passe au contrôle',
        paras: [
          'Entre l’île de loisirs, le handball et le tennis, un ado vairois change de vestiaire plusieurs fois par semaine. Le vestiaire n’est pas le problème : personne n’y dort. Le **week-end de compétition avec nuitée**, si. Dortoir, gîte, matelas posés dans un gymnase, dix sacs ouverts côte à côte ; voilà un vrai mélange d’affaires.',
          'Organisez le retour comme un rinçage de matériel après une sortie sur l’eau. Tout s’arrête au même endroit, par exemple devant la machine à laver. La tenue tourne à 60 °C si l’étiquette l’accepte, le duvet aussi. Ce qui ne supporte pas la chaleur passe au congélateur, à −20 °C pendant 72 heures au moins. Le sac vide se retourne et s’inspecte, coutures et fond rigide compris.',
          'Pour le matériel qui ne rentre ni dans la machine ni dans le congélateur, une lampe et dix minutes suffisent : les gilets, les genouillères, le dessous des semelles amovibles. Reste à en parler au club si votre enfant revient marqué. Un message simple à l’encadrant suffit : lieu, date, photo. Les autres parents vérifieront leur propre sac et vous éviterez au groupe une seconde nuit au même endroit. Pour trier entre moustique de bord de l’eau et punaise de dortoir, voyez notre page sur les [piqûres de punaises de lit](/blog/piqures-de-punaises-de-lit).',
        ],
      },
      {
        t: 'Un parent très âgé, une chambre au rez-de-chaussée : aider sans brusquer',
        paras: [
          'La ville compte 746 habitants de 80 ans ou plus. Quand l’un d’eux a des punaises, c’est en général quelqu’un d’autre qui le découvre : une fille en visite, une voisine, l’aide qui change les draps. Le premier réflexe est d’emmener la personne dormir ailleurs. Mauvaise pioche : elle perd ses repères, et ses affaires emportent peut-être l’insecte dans une deuxième maison.',
          'Commencez par la rassurer sur deux points. Aucune maladie connue n’est transmise par la punaise de lit, selon l’Anses. Et **personne n’a mal tenu sa maison**. Ensuite, réduisez l’effort demandé : un sac de linge par jour plutôt que tout le même après-midi, les papiers importants laissés à leur place, le téléphone et les lunettes à portée de main.',
          'Le rendez-vous se prend au nom de la famille si c’est plus simple. Indiquez l’étage, la présence d’un fauteuil roulant, l’heure de la sieste ou des soins. Le traitement des punaises de lit s’organise autour de ces horaires, et non l’inverse. La neige carbonique sur la literie et la vapeur au pied des murs suffisent dans bien des chambres, sans insecticide. Nous avons raconté [une intervention chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) : elle vous donnera une idée du rythme.',
        ],
      },
      {
        t: 'Garage, cabanon, dessous d’escalier : les faux refuges du matelas suspect',
        paras: [
          'Dans un pavillon, il y a toujours un endroit où « mettre ça en attendant ». C’est la tentation numéro un, et elle complique tout. Le matelas traverse le palier, l’escalier, la cuisine ; il frôle les manteaux, se pose contre les cartons de Noël. Vous aviez une chambre à traiter, vous avez maintenant **un itinéraire entier à surveiller**.',
          'Laissez donc la literie en place et rendez le lit moins accessible en attendant : quelques centimètres d’écart avec le mur, une couette qui ne traîne pas, aucun sac dessous. Si vous devez absolument jeter une pièce, emballez-la sous film plastique dans la chambre, fermez au ruban adhésif et signalez clairement la raison sur l’emballage. Quelqu’un pourrait la ramasser pour une chambre d’étudiant.',
          'Quant aux recettes maison entreposées dans le cabanon, elles mériteraient d’y rester. Poudres épandues à la louche, sprays entamés, mélanges trouvés en vidéo : ils retardent l’intervention et brouillent les pistes. Indiquez-nous franchement ce que vous avez déjà utilisé et où, nous en tiendrons compte. Le détail des gestes utiles est dans [préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traiter une maison infestée de punaises de lit à Vaires-sur-Marne : les six temps forts',
    intro: 'Imaginons un pavillon du quartier République. Les parents ont été piqués, la chambre d’amis a servi à la Toussaint, un adolescent dort au bout du couloir.',
    etapes: [
      { t: 'Le doute devient une photo', x: 'Une tache suspecte sur la taie, un insecte au bout du ruban adhésif : vous envoyez l’image. Un technicien vous dit s’il s’agit bien d’une punaise de lit.' },
      { t: 'La maison racontée au téléphone', x: 'Nombre d’étages, lits occupés, dernier invité. C’est ce récit qui permet de chiffrer un pavillon sans déplacement préalable, et le devis suit par écrit.' },
      { t: 'La soirée de préparation', x: 'Draps à 60 °C, couvertures de la chambre d’amis en sac fermé, passage dégagé autour des trois lits. Les armoires restent pleines.' },
      { t: 'Première matinée sur place', x: 'Inspection du couloir vers les chambres, puis traitement là où il y a des traces. Vapeur pour le lit ancien, neige carbonique pour les matelas et le convertible.' },
      { t: 'La contre-visite', x: 'Entre dix et quinze jours plus tard, les jeunes larves sont sorties des œufs. Nous refaisons les mêmes gestes aux mêmes endroits, sans facture supplémentaire.' },
      { t: 'Une année sous garantie', x: 'Vous recevez encore des amis, normalement. Si une punaise se montre dans une pièce traitée, un appel suffit pour que nous revenions la contrôler.' },
    ],
  },
  choisir: {
    titre: 'À qui confier ses punaises de lit à Vaires-sur-Marne ? Six vérifications qui prennent peu de temps',
    intro: 'Fatigué par de mauvaises nuits, on dirait oui au premier venu. Gardez cette liste près du téléphone et cochez, tranquillement, avant de donner votre adresse.',
    criteres: [
      { t: 'La somme est connue avant la visite', x: 'Pour un studio ou un T1, notre tarif part de **290 € TTC**. Un pavillon se chiffre gratuitement, d’après vos photos et le nombre de chambres.' },
      { t: 'Le devis nomme les pièces', x: '« Traitement maison » ne veut rien dire. Exigez la liste : chambre 1, palier, canapé. Vous saurez ce qui est traité et ce qui est seulement contrôlé. En cas de question, un an plus tard, c’est cette liste qui fera foi.' },
      { t: 'La seconde visite est prévue d’emblée', x: 'Les œufs éclosent en 7 à 15 jours. Une société de désinsectisation qui travaille sérieusement fixe donc deux dates, et les compte dans le même prix.' },
      { t: 'Le technicien est certifié', x: 'Le **Certibiocide** encadre l’usage des produits professionnels. Même si votre logement se traite par le froid, demandez-le : il renseigne sur le métier de votre interlocuteur.' },
      { t: 'On vous parle de vos meubles', x: 'Un lit de famille, un sommier tapissier, un canapé neuf n’appellent pas le même geste. Un exterminateur attentif vous dira ce qui se sauve, et comment.' },
      { t: 'Tout finit par un écrit', x: 'Attestation datée, garantie d’un an, pièces concernées. Rangez-les avec les papiers de la maison : ils serviront si vous louez ou vendez un jour.' },
    ],
  },
  faq: [
    { q: 'Une chambre inoccupée depuis des mois peut-elle abriter des punaises de lit ?', a: 'Oui, car un adulte peut jeûner plusieurs mois en attendant un dormeur. C’est le cas typique de la chambre d’amis ou de celle d’un enfant parti étudier. Avant d’y installer quelqu’un, soulevez le matelas, éclairez les angles du sommier et le dos de la tête de lit. Un second contrôle, deux semaines après la venue de chaque invité, complète utilement le premier.' },
    { q: 'J’hérite d’une armoire et d’un lit anciens : comment les vérifier ?', a: 'Faites-le sur place, avant le transport. Retirez les tiroirs, éclairez l’intérieur des assemblages et le dos des panneaux, passez un pinceau clair dans les rainures. Des points noirs, des peaux vides ou des œufs collés doivent tout arrêter. Un meuble en bois touché n’est pas perdu : la vapeur sèche atteint les fentes sans tremper le bois.' },
    { q: 'Combien de personnes faut-il prévenir si l’on a reçu du monde ?', a: 'Celles qui ont dormi chez vous depuis les premières traces, et celles chez qui vous avez dormi. Un message bref suffit : ce que vous avez trouvé, quand, et le conseil de regarder leur lit. Inutile de remonter à deux ans. Cette franchise évite les allers-retours de l’insecte entre deux maisons amies, chacune croyant l’autre épargnée.' },
    { q: 'Peut-on traiter une seule chambre dans un pavillon ?', a: 'Oui, si l’inspection montre que les autres sont saines. Nous regardons toutes les pièces où l’on dort avant de décider, puis nous limitons le traitement à celles qui portent des indices. Les chambres épargnées sont contrôlées de nouveau au second passage. Le devis indique clairement les pièces traitées, car la garantie d’un an s’y rattache.' },
    { q: 'Que faire en urgence la nuit où l’on découvre une punaise dans son lit ?', a: 'Capturez-la sous un ruban adhésif, prenez une photo, changez les draps et recouchez-vous dans la même chambre. Pas de matelas dans le jardin, pas d’aérosol à deux heures du matin. Envoyez l’image quand vous voulez : nous travaillons 7j/7, soirs et week-ends sans majoration, et nous vous proposerons un créneau avec un prix écrit.' },
    { q: 'Les animaux de la maison peuvent-ils ramener des punaises de lit ?', a: 'Ce n’est pas la voie habituelle : la punaise de lit vit près des couchages, pas dans le pelage. Le panier posé au pied du lit, lui, peut offrir une cachette. Lavez sa housse à 60 °C et inspectez ses coutures. Si votre chien ou votre chat se gratte, pensez plutôt aux puces, dont la recherche et le traitement sont différents.' },
  ],
}
export default plus
