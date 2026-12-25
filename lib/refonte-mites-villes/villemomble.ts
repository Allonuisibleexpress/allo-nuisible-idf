// Mites à Villemomble (25/12/2026). Angle : ce qui bouge et ce qui ne bouge plus. Les larves s’installent dans l’objet immobile (sac entamé, tapis sous le meuble, manteau jamais remis) ; remettre les choses en mouvement, puis traiter ce qui est resté en place.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villemomble.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93077', 'Villemomble')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le gilet que vous mettez chaque semaine n’a rien ; celui du fond, jamais remis depuis des années, est en dentelle. Même histoire en cuisine, où le paquet de tous les jours reste sain quand celui du dessus se remplit de fils. À Villemomble, nous cherchons ce qui n’a pas bougé : c’est là que les mites s’installent, et là que porte notre traitement.',
  societe: {
    titre: 'Société de désinsectisation à Villemomble (93250) : les mites aiment ce qui reste en place',
    paras: [
      'Un détail relevé par l’université du Kentucky résume bien l’affaire : les vêtements **portés régulièrement** sont rarement abîmés par les mites. Une larve met du temps à grandir et n’a guère ses chances dans un vêtement secoué, aéré, lavé. Il lui faut un objet **immobile** : un manteau oublié, un tapis coincé sous un buffet, un sachet de noix repoussé au fond. Notre **société de désinsectisation** passe donc votre logement en revue avec une question simple : depuis quand cet objet est-il là ?',
      'Villemomble réunit deux façons de vivre. La ville est faite de zones pavillonnaires et d’immeubles, sur le flanc nord du **plateau d’Avron** et jusqu’aux voies du tram-train. Un pavillon a de la place, et la place permet de garder. Un appartement en a peu, et l’on y empile. Dans les deux cas, une partie des affaires cesse de circuler, et deux insectes peuvent en profiter : la **mite alimentaire** dans les denrées sèches, la **mite des vêtements** dans les fibres animales.',
      'Nos techniciens, titulaires du **Certibiocide**, arrivent de Saint-Maurice, tous les jours de la semaine, soir et week-end au même tarif. Si vous trouvez des emballages rongés avec des crottes tout autour, pensez plutôt à des rongeurs : voyez [la dératisation à Villemomble](/deratisation/villemomble).',
    ],
  },
  chiffres: [
    { valeur: '29 795', texte: 'habitants à Villemomble, 7 378 par km² sur un territoire de 4,04 km² : une petite ville bien remplie, de pavillons comme d’immeubles.', source: GEO },
    { valeur: '40 à 50 œufs', texte: 'déposés par une femelle de mite des vêtements, sur un lainage que rien ne vient déranger.', source: UKY_609 },
    { valeur: '50 jours', texte: 'la durée typique du cycle de la mite alimentaire : moins de deux mois d’oubli suffisent à une génération.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au minimum, entre −18 et −20 °C, pour qu’un textile atteint soit traité par le froid : l’immobilité peut aussi jouer contre les larves.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Des Coquetiers au plateau d’Avron : où dorment les réserves à mites de Villemomble',
    intro: 'On distingue sept quartiers à Villemomble. Pour nous, la frontière utile passe ailleurs : entre les objets qui servent et ceux qui attendent. Voici ce que nous demandons à voir, secteur par secteur.',
    zones: [
      {
        nom: 'Le quartier de l’Église, autour de Saint-Louis',
        texte: 'L’**église Saint-Louis**, inaugurée en 1901, donne son nom au secteur. Maisons de ville et petits collectifs y voisinent, avec des caves et des jardinets. Dans une maison de ville, le palier de l’étage accueille facilement une armoire de trop. Nous ouvrons celle-là avant la penderie de la chambre : les affaires du moment sont en mouvement, celles de l’armoire du palier peuvent attendre depuis dix ans.',
        photo: photoVille('villemomble', 'saint-louis.jpg', 'Le porche de l’église Saint-Louis de Villemomble', 'L’**église Saint-Louis de Villemomble** : dans les maisons de ville voisines, l’armoire que l’on n’ouvre plus passe en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Louis_Villemomble_5.jpg'),
      },
      {
        nom: 'La mairie, le château et le bas du plateau d’Avron',
        texte: 'Offert à la commune en 1875, le **château seigneurial** a gardé des sous-sols voûtés de pierre. Une cave ancienne de ce genre, chez un particulier, paraît faite pour conserver. Elle conserve aussi les ennuis : un tapis de laine posé là, bien roulé, devient au fil des mois un garde-manger que nul ne dérange. Le remonter sans l’avoir examiné reviendrait à livrer les larves à domicile.',
        photo: photoVille('villemomble', 'chateau-facade.jpg', 'Le château de Villemomble, façade claire, toit d’ardoise à lucarnes et grille en fer forgé', 'Le **château de Villemomble** : sous une maison ancienne, un tapis en réserve s’examine avant de remonter au salon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Villemomble_-_Villemomble_(FR93)_-_2026-09-22_-_1.jpg'),
      },
      {
        nom: 'Les rues pavillonnaires de Notre-Dame-d’Espérance',
        texte: 'Brique, pignons de bois et grand toit de tuiles : l’**église Notre-Dame-d’Espérance** se fond parmi les pavillons. Ici, la réserve s’appelle garage. Si vous y tenez un sac de croquettes de quinze kilos, regardez à quelle vitesse il descend. Un sac fini en deux semaines pose peu de problèmes ; un sac acheté en promotion, qui traîne tout un trimestre, laisse à la mite alimentaire le temps de se reproduire.',
        photo: photoVille('villemomble', 'notre-dame-esperance-2.jpg', 'L’église Notre-Dame-d’Espérance de Villemomble, grand toit de tuiles, pignons en bois et campanile de brique', '**Notre-Dame-d’Espérance**, au milieu des pavillons : au garage, un sac de croquettes qui dure trop longtemps devient un foyer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_Esp%C3%A9rance_Villemomble_1.jpg'),
      },
      {
        nom: 'Autour du parc de la Garenne',
        texte: 'Le **parc de la Garenne** domine la ville, sur d’anciennes carrières. On y voit un petit chalet de planches aux portes closes, et votre jardin a peut-être le sien, en plus petit. Quand une cabane garde des graines pour oiseaux, une couverture de pique-nique en laine ou un nid vide sous son toit, elle mérite une inspection. Les papillons font ensuite le trajet jusqu’à la cuisine par une porte ouverte.',
        photo: photoVille('villemomble', 'garenne-cabane.jpg', 'Chalet en planches brunes aux portes blanches fermées, au bord d’une allée du parc de la Garenne à Villemomble', 'Le **parc de la Garenne** et son chalet fermé : chez vous, l’abri de jardin fait partie de l’enquête sur les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Garenne_Villemomble_12.jpg'),
      },
      {
        nom: 'Les Coquetiers, les Marnaudes et les immeubles',
        texte: 'À l’ouest et au nord-ouest, le **T4** dessert Les Coquetiers, et la ville mêle pavillons et immeubles. Dans un appartement, l’objet immobile est à portée de main : valise au-dessus du placard, couette de plumes sous le lit, paquet de lentilles derrière la cocotte. Nous commençons par ces trois endroits, puis nous contrôlons les fentes du meuble de cuisine et l’angle du plafond.',
        photo: photoVille('villemomble', 'platane.jpg', 'Grand platane au tronc marbré au bord d’une rue de Villemomble, immeubles récents en arrière-plan', 'Un **platane de Villemomble** devant des immeubles récents : en appartement, la valise et la couette de réserve se vérifient aussi.', 'Gil-Ray.B', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Platane_de_Villemomble_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux mites à Villemomble : l’une vole dans la cuisine, l’autre court dans la laine',
    intro: 'Le mouvement vous renseigne autant que la couleur. Observez l’insecte quelques secondes avant de le capturer : sa façon de se déplacer oriente déjà la recherche.',
    items: [
      {
        nom: 'Celle qui traverse la pièce en volant',
        texte: 'La **mite alimentaire** se montre : elle passe au-dessus de la table, se pose sur un placard, repart. Ses ailes sont **claires près du corps, cuivrées vers l’extrémité**. Son activité dépend de la chaleur, car le papillon n’apparaît qu’autour de **20 °C**. En logement chauffé, le calendrier ne l’arrête donc pas, et vous pouvez en voir au réveillon.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** à l’arrêt entre deux vols : une moitié d’aile claire, une moitié cuivrée.' },
      },
      {
        nom: 'Celle que l’on ramasse, ailes repliées',
        texte: 'Un papillon mort dans un saladier ou une lampe garde sa bicoloration, même ternie. Il a fini sa course, sa descendance commence peut-être la sienne : de **100 à 300 œufs** par femelle. Cherchez alors un paquet dont le contenu ne coule plus librement. Une farine qui tient en bloc, un riz relié par des fils : quelque chose y a tissé.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : reste à savoir quel paquet, dans la cuisine, s’est mis à faire des fils.' },
      },
      {
        nom: 'Celle qui détale dans les plis',
        texte: 'Vous écartez deux cintres et un point **doré** file vers le bas : voilà la **mite des vêtements**. Elle mesure moins d’un centimètre, évite le jour et ne s’attarde pas en l’air. L’adulte vit sans manger. Le danger pour vos lainages vient de ses larves, **blanc crème**, qui peuvent atteindre environ 1,3 cm et se tiennent cachées dans l’étoffe.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, petite et dorée : elle préfère courir se cacher que voler autour de vous.' },
      },
      {
        nom: 'Ce qu’elles laissent sur place',
        texte: 'Un tissu qui n’a pas bougé porte des marques groupées : plusieurs trous dans la même zone, au **col**, sous un **revers**, le long d’une **couture**, avec des tubes de soie collés et des crottes assorties à la teinture. Les larves aiment les endroits imprégnés de **transpiration**. Un vêtement que l’on range après une seule soirée peut donc être le premier touché.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites** regroupés : le lainage est resté assez longtemps au même endroit pour les nourrir.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un placard villemomblois devient un nid à mites',
    paras: [
      'Jusque dans les années 1980, la gare de **Villemomble-Escale** voyait passer des marchandises. Une bonne cuisine fonctionne comme elle : les denrées arrivent, stationnent peu, repartent. Les ennuis débutent quand un wagon reste en gare. Un demi-paquet de semoule gardé « pour une prochaine fois », un chocolat à pâtisser, un thé que personne n’apprécie : la **mite alimentaire** peut boucler un cycle en **25 jours** seulement si la chaleur est là.',
      'La penderie, elle, obéit aux années plus qu’aux semaines. On peut y accumuler ce que l’on ne met plus sans se décider à donner : costume de mariage, pull tricoté par une parente, étole. La **mite des vêtements** peut étaler son développement sur **deux ans**. Elle dispose donc de tout le temps nécessaire, et l’on découvre les dégâts le jour où l’on cherche une tenue pour une cérémonie.',
      'Le mobilier lourd fixe aussi les choses. Un canapé, une bibliothèque, un lit coffre posés sur un **tapis de laine** créent une zone que ni les pas ni l’aspirateur n’atteignent. Le milieu du tapis bouge sous vos pieds, le pourtour dort. C’est ce pourtour que les larves consomment. Nous proposons de déplacer le meuble avec vous, ne serait-ce que de cinquante centimètres : la réponse s’y trouve peut-être.',
      'Dernier cas, le **nid abandonné**. Un oiseau s’installe sous une tuile ou derrière un volet, élève sa couvée et part. Restent des plumes et des débris que rien ne dérange. Les larves de la mite des vêtements s’y nourrissent, puis des adultes gagnent les chambres. À Villemomble, où les pavillons ne manquent pas, une infestation de penderie sans cause apparente nous fait lever les yeux vers le toit.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Villemomble (93250) : quatre étapes, du repérage au contrôle',
    etapes: [
      { t: 'Le premier échange', x: 'Racontez-nous ce que vous voyez et depuis quand, photos à l’appui. Nous identifions l’espèce et donnons un prix : **à partir de 120 € TTC** pour une cuisine ou une penderie. Le devis d’un logement complet ne coûte rien ([grille des tarifs](/tarifs/mites)).' },
      { t: 'L’inventaire des objets dormants', x: 'Avec vous, le technicien liste ce qui n’a pas servi depuis des mois : paquets, tapis, cartons, manteaux, literie de réserve. Chaque élément est ouvert ou retourné. C’est dans cette liste que nous cherchons le foyer.' },
      { t: 'Le traitement du foyer et de son entourage', x: 'On sort ce qui est perdu, on isole ce qui se sauve. **Aspiration** des fentes, **vapeur sèche** sur étagères, plinthes et tapis compatibles, **grand froid** pour les étoffes délicates. L’**insecticide** professionnel reste limité aux fissures, loin de la nourriture, des habits et des lits.' },
      { t: 'La remise en circulation', x: 'Rien ne retourne à sa place sans avoir été nettoyé. Un **piège à phéromones** surveille la suite en attrapant les mâles restants. Vous conservez une attestation et une **garantie de douze mois**, avec un passage supplémentaire si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villemomble : cinq scènes types et notre réponse',
    cas: [
      { t: 'Le sac acheté en promotion', x: 'Scène type d’un pavillon : quinze kilos de croquettes au garage, un vieux chien qui mange peu. Au bout de quelques mois, des papillons volent près de la chaudière. Nous ferions jeter le sac, nous traiterions les angles du garage, puis nous vérifierions la cuisine par précaution.' },
      { t: 'La commode de la chambre d’amis', x: 'Personne n’y dort, personne n’ouvre les tiroirs. Le jour où des invités arrivent, les couvertures de laine sont trouées. Dans ce cas type, la literie part au lavage à chaud ou au froid, la commode est aspirée et ses rainures reçoivent le traitement, tiroirs sortis.' },
      { t: 'Une cuisine refaite, des mites d’avant', x: 'Imaginons des meubles neufs posés contre d’anciens murs. Les cocons logés dans l’angle du plafond n’ont pas été retirés et des papillons sortent dans une pièce sans un seul paquet infesté. Il faudrait alors traiter le tour de la pièce, et non vider une fois de plus les placards.' },
      { t: 'L’appartement dont on revient peu', x: 'Un logement des Coquetiers occupé de loin en loin garde un fond d’épicerie et quelques lainages. Tout y est immobile, donc tout s’y contrôle. Nous proposerions de vider l’épicerie, de traiter les deux pièces puis de laisser un piège, à relever à chaque séjour.' },
      { t: 'Le salon de thé et son vieux stock', x: 'Des boîtes de thé, d’épices et de fruits secs, certaines rarement vendues. Le commerçant voit un papillon en vitrine. Nous examinerions les références les plus lentes en premier, nous isolerions les boîtes touchées et le traitement des étagères se ferait salle fermée.' },
    ],
  },
  quiPaie: {
    titre: 'Qui prend en charge le traitement des mites dans un logement de Villemomble ?',
    paras: [
      'La question se règle en remontant à l’objet. S’il est à vous (votre farine, votre tapis, vos manteaux), le traitement est à vos frais, que vous soyez **propriétaire occupant** ou **locataire**. Le bailleur n’a aucune obligation sur le contenu de vos armoires.',
      'S’il était là avant vous, la réponse s’inverse. Un logement doit être remis **exempt de nuisibles et de parasites** : c’est l’article 6 de la loi du 6 juillet 1989, et l’un des critères du logement décent. Un placard mural garni de cocons, une moquette de laine déjà rongée à l’arrivée se signalent au propriétaire par écrit, avec des photos datées.',
      'S’il se trouve dans un espace partagé (local à vélos, cave collective, combles communs), le **syndic** ou le gestionnaire doit être prévenu. La dépense de désinsectisation des communs peut être récupérée sur les charges. Pour les cas intermédiaires, consultez [qui paie contre les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie), puis transmettez notre attestation.',
    ],
  },
  faq: [
    { q: 'Pourquoi les mites mangent-elles toujours le vêtement que je ne porte pas ?', a: 'Parce qu’il est au calme. Un habit porté est secoué, exposé au jour, lavé. L’autre laisse aux larves le temps de grandir. Sortez tous vos lainages, même les oubliés, et triez entre ce que vous remettrez et ce que vous donnerez une fois nettoyé.' },
    { q: 'Combien faut-il prévoir pour un traitement contre les mites à Villemomble ?', a: 'Une seule pièce est traitée **dès 120 € TTC**. Un pavillon avec garage et sous-sol, ou plusieurs chambres, demande un devis, toujours gratuit ([prix détaillés](/tarifs/mites)). Vous connaissez la somme avant notre venue.' },
    { q: 'À partir de quand un paquet ouvert devient-il risqué ?', a: 'Il n’existe pas de date fixe, mais un repère : en cuisine chauffée, une génération de mites alimentaires peut se développer en 25 jours. Un paquet ouvert que l’on ne finira pas dans le mois est mieux dans un bocal à joint.' },
    { q: 'Mon pavillon près de la Garenne a un chalet de jardin : peut-il héberger des mites ?', a: 'Oui, s’il contient des graines, des croquettes, une couverture de laine ou un nid vide. Videz-le de ces denrées, aspirez les angles et rangez les textiles dans la maison, propres et enveloppés.' },
    { q: 'J’ai une cave voûtée sous ma maison : puis-je y conserver un tapis ?', a: 'Mieux vaut l’éviter pour la laine. Si vous n’avez pas d’autre place, faites-le nettoyer, enfermez-le dans une housse étanche et déroulez-le à intervalles réguliers. Un tapis déjà attaqué se traite sur place, sans traverser la maison.' },
    { q: 'Mes mites arrivent-elles par la fenêtre depuis les arbres du parc Jean-Mermoz ?', a: 'Un papillon entré du jardin ou du parc est possible, mais il ne s’installe pas dans votre farine pour autant. Avant de soupçonner le dehors, comparez les ailes avec nos photos. Si l’insecte est bicolore, sa source se trouve dans une réserve de nourriture.' },
    { q: 'Nous habitons un immeuble des Marnaudes : comment savoir si le voisin est concerné ?', a: 'Rangez tout en contenants fermés, puis observez pendant deux à trois semaines. Si des papillons continuent d’entrer alors que rien ne les nourrit chez vous, parlez-en au gardien ou au bailleur : le traitement doit alors viser l’autre logement.' },
    { q: 'Déplacer les meubles peut-il disperser les larves ?', a: 'Oui, si l’on secoue un tapis ou un lainage atteint dans la pièce. Glissez le meuble doucement, photographiez, puis aspirez avant de rouler le tapis. Le sac de l’aspirateur sort ensuite du logement.' },
    { q: 'J’ai hérité de vêtements et de fourrures : comment les accueillir ?', a: 'Dans une pièce à part, en sacs fermés. Inspectez les cols, les doublures et les emmanchures à la lumière. Les pièces saines se nettoient avant de rejoindre la penderie ; les pièces douteuses attendent un avis ou un séjour au froid.' },
    { q: 'La valise rangée au-dessus de l’armoire peut-elle être en cause ?', a: 'Cela arrive quand on y a glissé une écharpe, des chaussons de feutre ou un sachet de noix. Ouvrez-la complètement, poches comprises, et passez l’aspirateur dans les coutures.' },
    { q: 'Est-ce que les mites peuvent attaquer une couette ou un oreiller ?', a: 'Une garniture de **plumes** peut les nourrir, une garniture synthétique non. Le linge utilisé et lavé régulièrement est peu exposé. La couette de secours, elle, se lave et s’enferme dans une housse avant l’été.' },
    { q: 'Dois-je jeter tout ce qui se trouvait dans le placard infesté ?', a: 'Non. Ouvrez chaque paquet au-dessus d’un plat clair. Fils, larves, grumeaux : dehors, en sac noué. Intact et étanche : on garde. Un petit sachet de graines auquel vous tenez peut passer quatre jours à −18 °C.' },
    { q: 'Une larve marche au plafond, que faut-il faire ?', a: 'La photographier, l’aspirer, puis chercher à la verticale en dessous et dans les placards voisins. Elle a fini de se nourrir et voyage pour tisser son cocon. Son départ se situe dans un aliment, que vous n’avez peut-être pas ouvert depuis longtemps.' },
    { q: 'Les mites sont-elles dangereuses pour un bébé ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre des maladies. La mite des vêtements peut en revanche déclencher des réactions allergiques chez certaines personnes. En cas de gêne respiratoire ou cutanée, consultez un médecin.' },
    { q: 'Les plaquettes collantes à phéromones règlent-elles le problème ?', a: 'Elles n’attrapent que des mâles. Les femelles fécondées et les larves ne sont pas concernées. Leur intérêt est de montrer si la population baisse, une fois le traitement effectué et la source retirée.' },
    { q: 'J’ai retrouvé des boules antimites dans une malle : puis-je m’en servir ?', a: 'Non. Les plus anciennes peuvent contenir du **paradichlorobenzène**, dont l’usage comme biocide est interdit dans l’Union européenne depuis 2008. Refermez-les dans leur emballage, aérez la malle et tenez-les loin des enfants.' },
    { q: 'Quels textiles supportent la vapeur sèche ?', a: 'Les tapis résistants, les sièges et les moquettes, après essai sur un coin caché. La soie, la fourrure et les laines fines passent plutôt par le froid ou le nettoyage à sec. Le technicien tranche avec vous, étiquette en main.' },
    { q: 'La même équipe peut-elle passer chez mes parents, dans la ville d’à côté ?', a: 'Oui. Nous traitons les mites dans les communes limitrophes : [Rosny-sous-Bois](/mites/rosny-sous-bois), [Bondy](/mites/bondy), [Le Raincy](/mites/le-raincy), [Gagny](/mites/gagny), [Neuilly-Plaisance](/mites/neuilly-plaisance), [Neuilly-sur-Marne](/mites/neuilly-sur-marne) et [Les Pavillons-sous-Bois](/mites/les-pavillons-sous-bois).' },
    { q: 'Combien de temps dure la garantie, et que couvre-t-elle ?', a: 'Un an. Si des larves ou des papillons reviennent en nombre dans la pièce traitée, nous reprenons l’inspection et nous repassons si besoin. Elle suppose que les consignes de rangement aient été suivies.' },
    { q: 'Qui appeler à Villemomble pour des mites un samedi soir ?', a: 'Composez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. Un exterminateur vous répond, évalue la situation et vous donne le prix, sans supplément lié à l’heure.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villemomble', 'quartiers, plateau d’Avron, gares, château, églises'),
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
      titre: 'Sept choses à savoir sur les mites avant d’appeler, à Villemomble',
      points: [
        '**L’objet immobile est le suspect** : paquet oublié, tapis sous un meuble, manteau du fond.',
        '**Ce qui sert chaque semaine** est rarement touché.',
        '**La mite alimentaire vole**, la mite des vêtements se cache : deux recherches distinctes.',
        '**Dès 120 € TTC** la pièce, prix donné sur photo ou par téléphone.',
        '**Traitement anti-mites complet** : tri, aspiration, vapeur sèche, froid, produit dans les fentes.',
        '**Pièges à phéromones** : pour contrôler le résultat, pas pour l’obtenir.',
        '**Urgence** acceptée tous les jours, garantie d’un an, attestation sur demande.',
      ],
    },
    barometre: 'Les durées et les températures données ici viennent de sources publiques, réunies au bas de la page. Deux lectures les complètent : [comment les mites arrivent dans une cuisine](/blog/mites-alimentaires-cuisine) et [ce qui attire celles des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Si vous n’avez vu que des trous, sans insecte, notez le nom de la matière et l’endroit exact du vêtement. Avec la page [identifier un nuisible](/identifier-nuisible), cela permet déjà d’écarter plusieurs pistes.',
    methodes: {
      titre: 'Se débarrasser des mites à Villemomble : la bonne méthode pour chaque objet',
      intro: 'Un sac de riz se jette, un tapis de famille se soigne, une étagère se traite. Nous raisonnons objet par objet, puis pièce par pièce, avec tous les outils du métier.',
      items: [
        { t: 'Trier', x: 'C’est l’étape la moins technique et la plus décisive. Tant que l’aliment ou le lainage nourricier reste en place, aucun traitement ne tient.' },
        { t: 'Aspirer', x: 'Sous les meubles déplacés, dans les perforations d’étagère, au creux des plinthes. L’appareil retire œufs, larves et cocons au lieu de les étaler.' },
        { t: 'Passer la vapeur sèche', x: 'Très chaude et peu mouillante, elle convient aux surfaces dures, aux sièges et à certains tapis. Son action s’arrête avec le jet, donc nous travaillons lentement et sans sauter de zone.' },
        { t: 'Envoyer au froid', x: 'Pour les habits de cérémonie, les fourrures, les feutres. Le textile doit rester emballé et immobile dans le congélateur, sans être sorti avant terme.' },
        { t: 'Appliquer un insecticide dans les fissures', x: 'Seulement si les larves ont quitté leur objet de départ. Le technicien cible les joints et l’arrière des meubles et vous indique quand réintégrer la pièce.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Villemomble : ce que vous y gagnez',
      items: [
        { t: 'Une question de plus', x: 'Nous demandons depuis quand un objet est rangé. Cette réponse mène au foyer plus vite qu’une pulvérisation générale.' },
        { t: 'Deux bras pour déplacer', x: 'Commode, canapé, lit coffre : nous regardons dessous avec vous, au lieu de travailler autour.' },
        { t: 'Un coût annoncé', x: 'Vous donnez votre accord sur un prix connu, pas sur une estimation improvisée dans l’entrée.' },
        { t: 'Une réponse adaptée au logement', x: 'Studio, copropriété, pavillon : le protocole tient compte des voisins, des annexes et des accès.' },
        { t: 'De la réserve', x: 'Sur demande, aucun logo sur le véhicule. Ce que contiennent vos placards ne regarde pas la rue.' },
        { t: 'Un après', x: 'Pièges, consignes, garantie d’un an : nous restons joignables quand le doute revient.' },
      ],
    },
    attente: {
      titre: 'D’ici à notre venue à Villemomble : ce qu’il faut bouger, ce qu’il faut laisser',
      faire: [
        'Écrire la liste des **objets oubliés** : tapis, valises, cartons, vieux sachets.',
        'Placer les denrées douteuses dans un **sac bien fermé**, à la poubelle extérieure.',
        'Garder un **insecte** ou une larve dans un petit bocal.',
        'Mettre à part, en **housse**, les lainages encore sains.',
        'Dégager l’accès aux **plinthes** et aux placards concernés.',
      ],
      eviter: [
        'Donner ou vendre un **vêtement troué** sans l’avoir traité.',
        'Monter du garage un **sac de croquettes** douteux.',
        'Battre un **tapis** sur le balcon ou dans l’escalier.',
        'Multiplier les **parfums** et sachets odorants dans l’armoire.',
        'Repousser le tri parce que l’on voit **moins de papillons**.',
      ],
      note: 'Vous pensez avoir les deux espèces à la fois ? C’est possible, et elles se traitent séparément. Notre page [reconnaître les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à attribuer chaque dégât.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Villemomble suit trois critères : combien de pièces, quels objets à sauver, quels meubles à déplacer. Deux photos et une courte description permettent de le fixer.',
    garantie: {
      titre: 'Garantie anti-mites à Villemomble : douze mois pour vérifier que rien ne bouge',
      paras: [
        'Le traitement fini, la population s’éteint par étapes. Des cocons tissés avant notre passage peuvent encore s’ouvrir. Un papillon le lundi, un autre la semaine suivante, puis plus rien : ce déroulé est normal et ne demande que de la patience.',
        'L’inverse doit vous alerter. Si le piège se garnit davantage à chaque relevé, si une étagère propre se couvre de fils, écrivez-nous. Durant l’**année de garantie**, nous cherchons quel objet nous a échappé et nous traitons ce point si besoin. Les denrées en boîtes et les lainages lavés restent votre part du travail.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Villemomble : les stocks lents sous surveillance',
      intro: 'Dans un commerce, la référence qui se vend mal est la plus exposée. Notre [service aux professionnels](/professionnels) intervient sur devis, avec une attestation à chaque visite.',
      items: [
        { t: 'Cafés et salons de thé', x: 'Thés, cacao, biscuits, fruits secs : nous contrôlons les boîtes à rotation lente et les fentes des meubles de présentation.' },
        { t: 'Restaurants et cantines', x: 'La réserve sèche doit être tenue à l’abri des insectes, comme le demande la réglementation européenne sur l’hygiène des denrées (n° 852/2004). Nous inspectons, traitons et laissons des pièges de suivi.' },
        { t: 'Dépôts-vente et retoucheries', x: 'Chaque arrivage peut introduire des larves. Une zone tampon, un examen des coutures et un traitement des rayonnages limitent la contagion d’une pièce à l’autre.' },
        { t: 'Écoles de musique et de danse', x: 'Feutres, housses doublées, costumes et tapis peuvent passer l’été sans être touchés. Nous vérifions ces réserves avant la reprise.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites à Villemomble : faire tourner ce que l’on garde',
      items: [
        { t: 'Finir avant de racheter', x: 'Un étage du placard pour les paquets entamés, un autre pour les neufs. On ne monte au second qu’une fois le premier vide.' },
        { t: 'Porter, laver ou donner', x: 'Un lainage qui n’est pas ressorti en deux hivers mérite une décision. Donné propre, il fera plaisir ; oublié, il nourrira des larves.' },
        { t: 'Changer les meubles de place', x: 'Au printemps et à l’automne, décalez le canapé et le lit de quelques dizaines de centimètres et aspirez la bande libérée.' },
        { t: 'Acheter à la mesure de l’animal', x: 'Un petit sac de croquettes vite fini vaut mieux qu’un grand qui s’éternise. Entre deux repas, il se referme dans une caisse à joint.' },
        { t: 'Dater ce que l’on range', x: 'Une étiquette sur la housse ou le bocal indique depuis combien de temps il attend. C’est l’information qui manque toujours le jour où les mites se montrent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villemomble (93250) : quand il faut agir vite',
      paras: [
        'Vous partez en voyage dans quelques jours, vous attendez la livraison d’un tapis neuf, ou votre magasin ouvre lundi : certaines dates ne se déplacent pas. Signalez votre **urgence** dès le premier message, nous organisons le traitement autour d’elle, week-end compris.',
        'Un appel au **07 68 07 72 19** ou une photo sur WhatsApp, et notre **exterminateur de mites** vous donne le nom de l’insecte, le prix et la marche à suivre avant sa visite à Villemomble.',
      ],
    },
    mairieNote: 'Les services de la **mairie** ne traitent pas les mites des particuliers à Villemomble. Pour un appartement loué, écrivez au **bailleur** ; pour des communs, au **syndic**. L’insalubrité d’un immeuble, en revanche, peut faire l’objet d’un signalement auprès de la commune.',
  },
}

export default fiche
