import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95252',
  signes: {
    titre: 'Franconville : six indices de punaises de lit à vérifier avant de changer de matelas',
    intro: 'On accuse la literie, on en rachète une, et les boutons reviennent. Avant toute dépense, prenez vingt minutes et cherchez ces six indices, du sommier jusqu’au rail des rideaux.',
    items: [
      'Un adulte tient dans l’épaisseur d’une carte bancaire et mesure 5 à 7 mm. Dans une résidence des **Fontaines** ou de l’**Europe**, dévissez une patte de la tête de lit : il se loge derrière la rondelle.',
      'Longues de 1,5 à 4,5 mm, les larves ont la couleur du bois clair. Sur un sommier à lattes, inspectez l’embout de plastique qui tient chaque extrémité, un par un.',
      'Un œuf mesure un millimètre et ne roule pas : il est collé. Dans une maison du **vieux bourg**, regardez la gorge des boiseries et la tranche des portes de placard.',
      'La punaise digère sur place et laisse un point sombre. Une rangée de ces points sous le galon du matelas a plus de valeur qu’une tache isolée au milieu du drap.',
      'Une réaction de la peau, rien de plus. Un balcon ouvert sur les **buttes boisées** fait entrer d’autres insectes : vérifiez le lit avant d’incriminer la chambre.',
      'Quand tous les indices tiennent dans la surface d’une main, vous avez trouvé le foyer. Notez sa hauteur et sa distance à l’oreiller, puis laissez-le en l’état.',
    ],
  },
  chiffres: {
    titre: 'Franconville, portrait d’une ville de copropriétés face aux punaises de lit',
    intro: 'Des propriétaires en appartement, des immeubles d’un demi-siècle, des foyers qui se réduisent à une personne : voilà ce que raconte l’Insee. Aucune de ces lignes ne mesure une infestation. Chacune change en revanche la façon de réagir.',
    lignes: [
      { i: 'Propriétaires de leur logement', v: '9 331 ménages, soit 57,3 %', x: 'Ils décident vite, mais seuls. Le risque est d’oublier le voisin et le syndic, que personne ne prévient à leur place.' },
      { i: 'Appartements', v: '13 563, soit 77,7 % du parc', x: 'Avec 10 643 appartements en 2012, la ville a gagné des étages, donc des cloisons communes et des portes à consulter.' },
      { i: 'Construits de 1971 à 1990', v: '6 723, soit 42,1 %', x: 'Des coffrages de radiateur, des placards coulissants, des papiers peints superposés : le décor type d’une fouille franconvilloise.' },
      { i: 'Construits de 1946 à 1970', v: '4 154, soit 26,0 %', x: 'Les premières résidences de la ville. Le carrelage a parfois été recouvert de parquet flottant, dont la périphérie reste ouverte.' },
      { i: 'Femmes vivant seules', v: '3 609 ménages, soit 22,0 %', x: 'Elles étaient 2 586 en 2012. Se faire accompagner par une voisine le jour de la visite est un droit simple à exercer.' },
      { i: 'Habitants de 80 ans et plus', v: '1 725, soit 4,6 %', x: 'Un matelas lourd ne se soulève plus seul. La famille ou l’aide à domicile peut faire ce contrôle en changeant les draps.' },
      { i: 'Logements vacants', v: '1 035, contre 633 en 2012', x: 'Un appartement en vente ou entre deux baux n’a pas de dormeur pour donner l’alerte. Il faut aller voir soi-même.' },
      { i: 'Emménagés depuis deux à quatre ans', v: '3 660 ménages, soit 22,5 %', x: 'Assez récents pour se souvenir d’où viennent les meubles. Cette mémoire aide à dater l’arrivée de l’insecte.' },
      { i: 'Trois-pièces', v: '5 476, soit 33,6 %', x: 'Un tiers des résidences principales. Deux chambres séparées par une cloison mince : on contrôle la seconde même si l’on n’y dort pas.' },
    ],
    note: 'Références : Insee, recensement de 2023. Aucun hôtel ne figure dans la commune au 1er janvier 2026, ce qui n’empêche pas les Franconvillois de voyager. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) rassemble les études sur les ménages français touchés.',
  },
  logements: {
    titre: 'Franconville : adapter le traitement des punaises de lit à la pièce, pas l’inverse',
    intro: 'Un coffrage, un escalier, un lit électrique : c’est un détail qui commande la technique. Voici six logements types et le détail à ne pas manquer dans chacun.',
    lignes: [
      { l: 'Copropriété des années 1960, quatre étages', risque: 'Coffrage de radiateur, parquet flottant sur ancien carrelage', methode: '**Vapeur sèche** en périphérie, froid sur le couchage', preparer: 'Écarter les rideaux du coffrage, vider l’appui de fenêtre' },
      { l: 'Appartement acheté récemment', risque: 'Papier peint décollé, placard laissé par le vendeur', methode: 'Inspection complète avant tout produit', preparer: 'Suspendre la peinture jusqu’au résultat du contrôle' },
      { l: 'Maison du vieux bourg', risque: 'Boiseries, escalier tournant, chambre mansardée', methode: 'Vapeur lente sur le bois, **neige carbonique** sur les matelas', preparer: 'Décrocher les tableaux placés au-dessus des lits' },
      { l: 'Deux-pièces d’une personne seule', risque: 'Lit relevable, table de nuit chargée, fauteuil', methode: 'Froid sur le lit ouvert et sur le fauteuil', preparer: 'Garder à part ordonnances, lunettes et téléphone' },
      { l: 'Chambre des petits-enfants', risque: 'Lit d’appoint, coffre à peluches, tapis de jeu', methode: '**Cryogénie**, sans insecticide près des jouets', preparer: 'Mettre les peluches dans un sac, au congélateur si possible' },
      { l: 'Appartement loué par un particulier', risque: 'Mobilier fourni, matelas ancien', methode: 'Protocole **mixte** si l’alerte a tardé', preparer: 'Prévenir le propriétaire et joindre la liste des meubles' },
    ],
    fin: 'Le prix suit le nombre de pièces et l’étendue du foyer, jamais le quartier. Une photo de la chambre et une phrase sur l’immeuble nous permettent d’établir un devis gratuit, que vous comparez à tête reposée avec les repères de notre [page tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Copropriétaires, grands-parents, musiciens : le guide anti-punaises de lit de Franconville',
    intro: 'Huit pages d’un même carnet. Elles partent d’objets et de moments précis, ceux que l’on croise entre la gare, la vallée et les résidences.',
    blocs: [
      { t: 'Entre le compromis et les clés : trois mois pour poser les bonnes questions', paras: [
        'Vous avez visité un trois-pièces un samedi, à la lumière d’une baie vitrée, avec un agent pressé et un lit parfaitement fait. Personne n’a soulevé la couette, et c’est normal. Mais entre la promesse et l’acte, des semaines s’écoulent, et une seconde visite se demande sans gêne.',
        'Profitez-en pour regarder le bas des murs dans la chambre principale, l’arrière d’une porte coulissante, la jonction entre le parquet flottant et la plinthe. Demandez depuis quand le logement est inoccupé et si un traitement a déjà été réalisé. Interrogez aussi la gardienne ou un voisin croisé dans l’ascenseur : ils savent si un palier a déjà été visité. Un vendeur qui présente une facture et une attestation est un vendeur soigneux. Méfiez-vous plutôt d’une chambre repeinte la semaine précédente, alors que le reste a gardé ses murs jaunis.',
        'Le jour des clés, avant l’arrivée du camion, refaites un tour avec une lampe. Un logement vide se lit en une demi-heure et ne s’offrira plus jamais ainsi. Si vous découvrez un indice, faites venir un professionnel **avant** les meubles et les peintres. L’opération est plus courte dans une pièce nue, et vos matelas n’auront jamais été exposés. Gardez les photos de ce premier tour dans le même dossier que l’acte : elles fixent l’état du logement au jour zéro.',
      ] },
      { t: 'Le coffrage du radiateur, ce meuble que l’on ne considère plus', paras: [
        'Il date de la construction ou d’un bricolage d’il y a trente ans. Une tablette, des lamelles, deux tasseaux vissés au mur. On y pose un cadre et une plante. Derrière, la poussière tiède, un tuyau qui traverse le plancher et, si le lit est proche, un abri à la bonne température.',
        'Soulevez la tablette : elle est rarement fixée. Éclairez vers le bas, puis le long du tuyau. S’il y a des points noirs sur le bois brut, vous tenez une piste sérieuse, car aucun autre visiteur de la maison ne laisse ce dessin régulier. La chaleur d’un radiateur ne tue pas les punaises ; elle accélère simplement leur vie, un mois environ suffisant de l’œuf à l’adulte entre 21 et 27 °C.',
        'Laissez le coffrage monté jusqu’à la visite, vis comprises. Le démonter ferait tomber des insectes sur la moquette, et l’on ne saurait plus ce qui venait d’où. La vapeur sèche passe entre les lamelles, le long des tasseaux, autour du tuyau. Une fois l’affaire terminée, demandez-vous si vous tenez encore à ce meuble : un radiateur nu chauffe mieux et **n’a rien à cacher**.',
      ] },
      { t: 'Étui de violon, sac de danse, costume de scène : le matériel qui passe de main en main', paras: [
        'À la maison Suger, on apprend la musique, la danse et le théâtre. L’élève n’y risque rien de particulier. Son étui, en revanche, rentre le soir, s’ouvre sur le lit, y reste jusqu’au lendemain. La doublure en velours, la pochette de colophane, la sangle repliée forment une suite de petites poches que personne n’inspecte.',
        'Attribuez une chaise à l’instrument. Une chaise, pas le lit, pas la banquette. Ouvrez l’étui une fois par trimestre au-dessus d’une nappe claire, retirez ce qui se retire, passez la lampe dans l’angle du couvercle. Si vous prêtez ou louez un instrument, faites ce contrôle à l’échange, devant l’autre famille. Personne n’y verra une offense si vous dites que vous le faites chaque fois. Une petite carte glissée dans la poche, avec la date et vos initiales, évite même d’en parler.',
        'Pour les costumes, la housse fermée résout presque tout. Un tutu ne passe pas à 60 °C, une cape non plus. On les suspend loin du sol et des couvertures, on regarde les coutures au retour. Et si une trace est découverte ? Isolez l’objet, photographiez, demandez conseil. Ne vaporisez **aucun insecticide** sur un instrument : le vernis en souffrirait davantage que l’insecte.',
      ] },
      { t: 'Deux chambres pour une seule personne : reprendre possession de l’appartement', paras: [
        'Les enfants sont partis, ou le conjoint n’est plus là. On garde le grand lit, on ferme l’autre chambre pour économiser le chauffage. Elle devient la pièce où l’on dépose ce que l’on ne sait pas où mettre. À Franconville, **6 132** ménages se composent d’une seule personne, soit 37,4 % ; chacun a sa porte que l’on n’ouvre plus, et c’est humain.',
        'Le jour où des boutons apparaissent, l’envie est forte de changer de pièce. Résistez. La punaise cherche un dormeur ; si vous partez vers l’autre chambre, elle finit par vous y rejoindre, et le traitement double de surface. Restez, éloignez le lit du mur, mettez des draps clairs, regardez-les au matin.',
        'Demandez à quelqu’un de venir pour la partie physique, soulever le matelas et retourner la table de nuit. Une voisine, un neveu, la gardienne. Le regard d’un tiers rassure autant qu’il aide. Quant à la seconde chambre, ouvrez-la une fois par saison, secouez les rideaux, vérifiez le lit qui attend. Aérez le placard, sortez la couverture de réserve, reposez-la dans un sac fermé. Une pièce visitée quatre fois par an cesse d’être une inconnue. Si vos doutes portent sur la peau plus que sur le lit, notre page compare les [piqûres de punaise, de puce et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference).',
      ] },
      { t: 'Une bête verte sur le balcon : la fausse alerte venue des bois', paras: [
        'À l’automne, des punaises en forme de bouclier se posent sur les façades exposées au soleil et entrent par la fenêtre. Avec les bois des Rinvals et de Saint-Marc de l’autre côté de l’autoroute, le spectacle n’a rien d’étonnant. Elles volent, elles font du bruit, elles sentent mauvais quand on les écrase. Tout l’inverse de celle que l’on redoute.',
        'La punaise de lit est brun rouge, ovale, incapable de voler, et ne se montre guère en plein jour. Vous en trouvez une sur le voilage à midi ? C’est presque certainement une autre. Mettez-la sous un verre, prenez-la en photo de dessus, comparez avec notre article sur les [punaises des bois dans la maison](/blog/punaises-des-bois-maison). Puis ouvrez la fenêtre et rendez-la au paysage.',
        'Cette confusion a un coût quand on s’affole : matelas jeté, bombe vidée, dimanche gâché, voisins alertés pour rien. Elle en a un autre quand on se rassure trop vite, en décidant que la petite chose plate trouvée dans le lit venait elle aussi du balcon. **Le lieu de la découverte pèse lourd.** Sur une vitre, relâchez ; dans une couture, appelez.',
      ] },
      { t: 'Lit relevable, lit médicalisé, lit coffre : quand le sommier a un moteur', paras: [
        'Les sommiers simples se retournent. Ceux qui montent, basculent ou s’ouvrent ont des vérins, des câbles, un boîtier et une toile de protection. On hésite à y mettre les mains, à juste titre. Cette hésitation profite à l’insecte, qui y trouve de l’ombre à quelques centimètres du matelas.',
        'Mettez le lit en position haute ou inclinée, débranchez-le, puis observez sans rien démonter. Les soudures du cadre, les pattes qui retiennent le matelas, l’intérieur des tubes et le tissu agrafé dessous sont les zones utiles. Si le lit est loué par un prestataire de matériel médical, prévenez-le : l’appareil lui appartient et il doit connaître la situation.',
        'Signalez toujours le modèle au moment du devis. La neige carbonique convient à la literie, mais on ne traite pas un moteur comme une couture, et le technicien doit pouvoir préparer son intervention. La personne alitée passe avant le calendrier : dites-nous à quelles heures elle peut être installée dans un fauteuil, et quels soignants viennent. Un créneau **en soirée ou le samedi**, sans majoration, facilite les choses.',
      ] },
      { t: 'Trois copropriétaires dans un escalier : agir sans attendre l’assemblée', paras: [
        'L’assemblée générale se tient une fois par an, les œufs éclosent en une à deux semaines. Les deux calendriers ne sont pas faits pour s’entendre. Dans une résidence, l’appartement relève de celui qui le possède, tandis que les parties communes relèvent du syndic. Rien n’empêche donc trois voisins de se parler dès ce soir.',
        'Réunissez-vous devant les boîtes aux lettres plutôt que chez l’un d’entre vous. Chacun répond à deux questions : ai-je vu un insecte, ai-je hébergé quelqu’un ou acheté un meuble récemment ? Si deux réponses se recoupent, demandez une date commune. Chaque lot aura son devis, son attestation, sa garantie. Vous partagez un agenda, pas une facture. Prévoyez un créneau de secours pour celui qui travaille en horaires décalés : une porte close le jour prévu oblige à tout reprendre.',
        'Envoyez ensuite un message factuel au syndic, avec les numéros de lots volontaires et la date retenue. Il pourra afficher une information neutre et vérifier l’état des gaines. Évitez les accusations par courriel collectif : elles ferment des portes que l’on aura besoin d’ouvrir. Le **traitement des punaises de lit** en copropriété réussit quand le premier concerné a pu le dire sans rougir.',
      ] },
      { t: 'Le train de Paris, la sacoche et le retour à vingt heures', paras: [
        'La gare existe depuis **1846** et la ville s’est faite autour d’elle. Chaque soir, le quai se vide, sac à l’épaule. Faut-il les redouter ? Non, pas plus que la rame. Un trajet dure trop peu et déplace trop de monde pour qu’une colonie s’installe sous un siège. C’est la suite qui mérite un peu d’ordre.',
        'Créez une frontière dans l’entrée : une patère pour le manteau, un banc en bois ou une étagère ajourée pour la sacoche. La veste posée sur le lit « deux minutes » y passe la soirée. Le geste protège aussi des miettes et de la pluie, ce qui aide à convaincre les récalcitrants de la maison.',
        'Si votre métier vous fait dormir ailleurs une nuit par semaine, le bagage change de catégorie. Il a passé la nuit près d’un lit inconnu et se vide directement dans le lave-linge. À l’hôtel, prenez l’habitude de regarder le matelas avant d’ouvrir le bagage. Gardez une petite trousse en toile lisse plutôt qu’un sac matelassé : moins de coutures, moins d’examen. Le sujet des trains et des bus est traité à part, dans notre article sur les [transports en commun](/blog/punaises-de-lit-transports-en-commun).',
      ] },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Franconville : les six temps forts d’un appartement type',
    intro: 'Exemple type : une retraitée, un trois-pièces en copropriété, une chambre d’amis où dort sa petite-fille un week-end sur deux.',
    etapes: [
      { t: 'L’avis à distance', x: 'La petite-fille envoie la photo depuis son téléphone. Nous identifions l’insecte et demandons l’âge du lit, l’étage, la date des premiers boutons.' },
      { t: 'La décision', x: 'Un devis gratuit, deux chambres et un séjour, deux passages compris. La propriétaire le lit avec son fils, puis fixe la date.' },
      { t: 'Le petit rangement', x: 'Draps à 60 °C, table de nuit vidée dans une boîte, dessous de lit dégagé. Les armoires restent pleines et les meubles à leur place.' },
      { t: 'La première séance', x: 'Le lit et le fauteuil au froid, le coffrage et les plinthes à la vapeur. Chaque trace est montrée, chaque geste expliqué avant d’être fait.' },
      { t: 'Le temps des œufs', x: 'On dort chez soi, dans la chambre habituelle. La petite-fille décale sa venue d’une quinzaine, par confort plus que par obligation.' },
      { t: 'Le retour et la garantie', x: 'Entre 10 et 15 jours après, nouveau contrôle et traitement des larves. L’attestation part dans le classeur de la copropriété, la garantie d’un an débute.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Franconville : comment distinguer une entreprise fiable en six points',
    intro: 'Un propriétaire compare les devis d’un plombier ; il peut comparer ceux d’une société de désinsectisation avec la même exigence. Le traitement des punaises de lit se juge sur des écrits. Voici la grille.',
    criteres: [
      { t: 'La lisibilité', x: 'Nom des pièces, méthode, nombre de visites, total : quatre informations sur une seule page. Une ligne « forfait » sans détail ne suffit pas.' },
      { t: 'L’annonce du prix', x: 'Elle précède la venue. Pour un studio ou un T1, comptez **dès 290 € TTC** chez nous ; pour les autres logements, un devis gratuit.' },
      { t: 'Le savoir-faire certifié', x: 'Seul un technicien **Certibiocide** peut employer un insecticide professionnel. Demandez à voir son certificat, la question est banale.' },
      { t: 'La place laissée au froid et à la vapeur', x: 'Un exterminateur équipé peut commencer sans produit et vous dire dans quel cas il devrait en ajouter un.' },
      { t: 'Le deuxième rendez-vous', x: 'Fixé 10 à 15 jours après le premier, il fait partie du prix. Sans lui, les éclosions tardives restent hors d’atteinte.' },
      { t: 'La trace écrite', x: 'Attestation et garantie d’un an : utiles à une vente, à une location, au syndic. Un document daté vaut mieux qu’une bonne poignée de main, même en cas d’urgence.' },
    ],
  },
  faq: [
    { q: 'Doit-on signaler d’anciennes punaises de lit à l’acheteur de son appartement ?', a: 'La franchise reste la meilleure protection : présentez la facture, l’attestation et la date du dernier passage. Un problème traité et documenté inquiète moins qu’une tache découverte après la vente. Pour vos obligations précises, interrogez votre notaire, qui connaît le dossier. De notre côté, l’attestation est remise à chaque client.' },
    { q: 'Une literie neuve suffit-elle à supprimer les punaises de lit ?', a: 'Non, car l’insecte vit aussi dans le cadre, la plinthe ou la table de nuit. Il gagnerait le nouveau matelas en quelques nuits. Faites d’abord traiter la chambre, puis décidez. Notre page [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) aide à trancher selon l’état de la mousse.' },
    { q: 'Les punaises de lit volent-elles ou sautent-elles ?', a: 'Ni l’un ni l’autre : elles marchent. Un insecte qui saute fait penser à une puce, un insecte qui vole à une punaise des bois. Pour voyager loin, la punaise de lit dépend de vos affaires, valise, meuble ou sac. C’est ce qui rend l’inspection des objets si utile.' },
    { q: 'Mon aide à domicile risque-t-elle d’emporter des punaises chez elle ?', a: 'Le risque reste faible si son manteau et son sac ne touchent ni le lit ni le fauteuil. Prévenez-la, prévoyez une patère dans l’entrée et confiez-lui le linge en sac fermé. Elle peut aussi vous alerter : en changeant les draps, elle voit des coutures que vous ne regardez plus.' },
    { q: 'Peut-on faire contrôler un appartement avant de l’acheter à Franconville ?', a: 'Oui, avec l’accord du vendeur, qui doit permettre l’accès. Une inspection visuelle ou une détection canine, sur devis, peut être organisée entre les deux signatures. Elle prend tout son intérêt dans un logement resté meublé ou vide depuis longtemps, où personne ne peut témoigner de piqûres récentes.' },
    { q: 'Combien de temps garder le drap blanc de surveillance ?', a: 'Gardez-le au moins un mois après le second passage. Regardez-le chaque matin les deux premières semaines, puis à chaque changement de draps. Un point noir nouveau se photographie avec la date. Sans piqûre ni trace pendant cette période, vous pouvez ressortir les draps à fleurs sans arrière-pensée.' },
  ],
}
export default plus
