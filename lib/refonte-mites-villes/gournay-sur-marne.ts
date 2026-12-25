// Mites à Gournay-sur-Marne (25/12/2026). Angle : le siège. La ville fut assiégée en 1107 : contre les mites, on encercle, on coupe les vivres, on ferme les issues, on prend la place, puis on tient le terrain. Maisons, greniers, pigeonniers.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/gournay-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93033', 'Gournay-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Gournay-sur-Marne a connu un vrai siège, en 1107. Les mites en imposent un plus modeste : elles tiennent le cellier, le grenier ou l’armoire et vivent sur vos provisions. Nous retournons la situation : encercler, couper les vivres, prendre la place, puis la garder. Une photo suffit pour ouvrir la campagne.',
  societe: {
    titre: 'Société de désinsectisation à Gournay-sur-Marne (93460) : lever le siège des mites',
    paras: [
      'Une enluminure des Grandes Chroniques de France montre l’attaque du château de Gournay, il y a plus de neuf siècles. La leçon vaut encore : une place tombe rarement au premier assaut, elle tombe quand elle n’a plus de vivres ni de sortie. Nos adversaires mesurent à peine un centimètre, mais ils sont bien retranchés, au cœur d’un paquet, sous un tapis, dans le duvet d’un nid.',
      'Deux garnisons se rencontrent dans une maison. Celle de la **mite alimentaire** se nourrit de céréales, de fruits secs, de cacao, de croquettes. Celle de la **mite des vêtements** vit de laine, de plume, de soie, de cuir. Elles ne s’entraident pas et ne visent pas les mêmes réserves. Notre **société de désinsectisation** reconnaît le camp adverse avant tout mouvement, sur une image envoyée par WhatsApp.',
      'Gournay compte **7 320 habitants** (Insee), et les maisons y forment encore **58,9 %** des logements en 2023, selon le même institut. Greniers, garages, abris, sous-sols, le périmètre à tenir est donc plus large qu’en appartement. Nos techniciens **Certibiocide** viennent de Saint-Maurice, dimanche compris, avec le matériel des deux espèces.',
    ],
  },
  chiffres: [
    { valeur: '7 320', texte: 'habitants à Gournay-sur-Marne sur 1,68 km², au bord de la rivière et à la frontière de la Seine-et-Marne.', source: GEO },
    { valeur: '58,9 %', texte: 'de maisons parmi les logements en 2023, contre 67,4 % en 2012 : le grenier et le garage font partie du champ de bataille.', source: { label: 'Insee, comparateur de territoires, Gournay-sur-Marne (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-93033' } },
    { valeur: '14 jours', texte: 'au plus pour qu’un œuf de mite alimentaire éclose : la garnison se renouvelle si on lui laisse des vivres.', source: WIKI_EN_PLODIA },
    { valeur: '−18 à −20 °C', texte: 'pendant deux semaines au moins : le froid réduit les larves cachées dans une étoffe que l’on veut sauver.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Gournay-sur-Marne : cinq positions à reconnaître',
    intro: 'Avant d’avancer, on observe le terrain. La commune, faite surtout de maisons, offre aux mites des retraites que l’on n’imagine pas depuis la cuisine. Voici celles que nous vérifions selon le secteur.',
    zones: [
      {
        nom: 'Le parc du château et ses pigeonniers',
        texte: 'Deux tours rondes gardent le souvenir des oiseaux du domaine. Dans les maisons des environs, un pigeon ou un moineau peut s’installer sous un toit sans y être invité. **La position à reconnaître : le nid déserté.** L’université du Kentucky le cite parmi les origines d’une infestation de mites des vêtements, à cause des plumes. Une chambre située juste en dessous est alors la première place menacée, bien avant le dressing du rez-de-chaussée.',
        photo: photoVille('gournay-sur-marne', 'pigeonniers.jpg', 'Une tour ronde, ancien pigeonnier, dans le parc du château de Gournay', 'L’un des **pigeonniers de Gournay** : dans une maison, les plumes d’un nid abandonné peuvent ravitailler les mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_ouest_Mairie_Gournay_Marne_9.jpg'),
      },
      {
        nom: 'Le centre et l’hôtel de ville',
        texte: 'Le long de l’avenue qui traverse la ville du nord au sud, commerces et maisons anciennes se côtoient. Si la vôtre a une cave ou un cellier, les provisions y tiennent longtemps, et la pyrale aussi. **La position à reconnaître : le cellier.** Quand on y descend chercher une bouteille, on ne regarde pas le paquet de noix posé à côté. Nous passons les réserves au peigne fin, conserves exceptées, puis nous remontons vers la cuisine.',
        photo: photoVille('gournay-sur-marne', 'chateau.jpg', 'Le château de Gournay, façade de pierre et de brique, toit d’ardoise et pelouse', 'Le **château**, devenu hôtel de ville : dans une maison ancienne du centre, le cellier est une position que les mites alimentaires tiennent longtemps.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_-_Gournay-sur-Marne_(FR93)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'Les rues bordées d’arbres et leurs pavillons',
        texte: 'Haies taillées, clôtures, garages accolés : la rue des Pervenches donne une bonne idée de ces quartiers. **La position à reconnaître : le garage.** Croquettes en grand format, graines pour les mésanges, moquette de récupération, vieux plaid de laine : tout le ravitaillement des deux espèces peut tenir sur une seule étagère. Si la porte communique avec la maison, les papillons n’ont qu’un seuil à franchir.',
        photo: photoVille('gournay-sur-marne', 'rue-pervenches.jpg', 'Deux rangées d’arbres taillés et des clôtures de jardins, rue des Pervenches', 'La **rue des Pervenches** : le garage d’un pavillon peut ravitailler à la fois les mites de la cuisine et celles des lainages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pervenches_-_Gournay-sur-Marne_(FR93)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'Les bords de Marne',
        texte: 'La rivière traverse la commune et une promenade la longe. Dans une maison proche de l’eau, le rez-de-chaussée bas ou le sous-sol sert parfois de vestiaire : bottes, plaids, gilets de laine pour les soirées fraîches. **La position à reconnaître : le coffre à textiles.** Une fois fermé jusqu’à la saison suivante, il réunit l’ombre et le calme. Ouvrez-le avant de chercher pourquoi votre écharpe est trouée.',
        photo: photoVille('gournay-sur-marne', 'promenade-marne.jpg', 'Un chemin de feuilles mortes, un vieux mur et de grands arbres au bord de la Marne', 'La **promenade des bords de Marne** : un coffre à plaids fermé tout l’hiver convient aux larves de mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Marne_-_Gournay-sur-Marne_(FR93)_-_2025-11-04_-_1.jpg'),
      },
      {
        nom: 'Les ensembles de maisons à garages',
        texte: 'Maisons à lucarnes, garages alignés : dans ces ensembles, les volumes se ressemblent et les murs se touchent. **La position à reconnaître : les combles aménagés**, avec leurs placards bas sous la pente. Si vous y poussez ce qui ne sert plus, pensez à la couette de plumes. Le mur mitoyen intéresse aussi le technicien, sans qu’il faille accuser qui que ce soit : une source chez vous reste l’hypothèse à écarter en premier.',
        photo: photoVille('gournay-sur-marne', 'allee-sequoias.jpg', 'Des portes de garage et des maisons à lucarnes, allée des Séquoias à Gournay', 'L’**allée des Séquoias** : sous une lucarne, le placard bas des combles est une retraite commode pour les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_S%C3%A9quoias_-_Gournay-sur-Marne_(FR93)_-_2021-10-04_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Gournay-sur-Marne : les blasons des deux camps',
    intro: 'On identifiait un chevalier à son écu ; on identifie une mite à son aile. Le dégât compte autant que l’insecte, alors ne jetez rien avant d’avoir pris vos photos.',
    items: [
      {
        nom: 'Premier blason : parti de gris et de cuivre',
        texte: 'Deux champs nets sur l’aile, l’un **gris perle**, l’autre **cuivré** : c’est la **pyrale des fruits secs**, notre mite de cuisine. Elle ne livre pas bataille, elle transmet la place. Chaque femelle y laisse de **100 à 300 œufs**, et l’on croit repousser l’ennemi en tapant dans les mains.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** et son aile en deux champs : l’ennemi du cellier et du garde-manger.' },
      },
      {
        nom: 'Une sentinelle tombée',
        texte: 'Ce papillon sec, sur une étagère de cellier, trahit une position. Tout près doit se trouver un aliment **voilé de soie**, une denrée en grumeaux, ou une larve de **12 à 14 mm** qui monte vers le plafond. Ne nettoyez qu’après avoir fait le tour des paquets : la sentinelle ne garde jamais un placard vide.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** sur une tablette : elle trahit la denrée infestée qui se trouve à proximité.' },
      },
      {
        nom: 'Second blason : tout or',
        texte: 'Un seul ton, l’**or pâle**, et **7 à 10 mm** à peine. La **mite des vêtements** refuse le combat à découvert : à la moindre lumière, elle se replie. Elle ne mange rien, mais ses **40 à 50 œufs** préparent la suite dans un col ou sous un tapis. Un seul adulte aperçu dans la chambre justifie une revue complète des lainages.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, toute dorée : elle se replie à la lumière et laisse ses larves faire les dégâts.' },
      },
      {
        nom: 'Les ruines laissées derrière',
        texte: 'Trame à nu, bord effrangé, **fourreaux de soie**, crottes couleur du tissu : les larves de mites ont tenu la place un moment. Leurs lieux de prédilection sont ceux que la peau a marqués. L’anthrène, autre assiégeant de la laine, ne construit pas de fourreau et abandonne des mues hérissées de poils.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe de laine en ruine** : trous et crottes signent le passage des larves de mites.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une maison gournaysienne tient le siège des mites plus longtemps qu’elle ne le devrait',
    paras: [
      '**Le ravitaillement est dispersé.** Dans un appartement, la nourriture est dans la cuisine. Dans une maison, il y a la réserve du bas, le sac du chien, le bidon pour les oiseaux, le lait en poudre rangé avec les affaires de bébé. Vider le placard principal n’affame personne si une seconde source reste ouverte à dix pas.',
      '**Les remparts sont épais.** Fourreaux de soie, cocons serrés dans une fissure, larves enfoncées dans la farine : un aérosol passe au-dessus. Il fait tomber les adultes en vol et laisse intacte la génération suivante. C’est pourquoi un produit du commerce ne règle pas l’affaire.',
      '**Le temps joue pour l’assiégé.** La mite des vêtements peut étirer son cycle jusqu’à **deux ans** quand les conditions sont médiocres. Une penderie silencieuse n’est donc pas forcément libérée. Quant à la pyrale, une maison chauffée autour de **20 °C** lui permet de se reproduire même en janvier.',
      '**Les renforts entrent par la grande porte.** Tapis chiné, fauteuil d’un parent, sac de noix du marché, vêtements d’occasion : tout cela peut ravitailler l’adversaire. On ne vous demande pas d’y renoncer. Un contrôle à l’entrée, dans le garage ou sur la terrasse, aide à garder l’avantage.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Gournay-sur-Marne (93460) : un siège en quatre manœuvres',
    etapes: [
      { t: 'Reconnaissance', x: 'Vos images nous permettent de nommer l’espèce et d’estimer le terrain. Une pièce est traitée **dès 120 € TTC**. Pour une maison entière, avec grenier et dépendances, ou pour un local d’entreprise, nous rédigeons un devis gratuit ([les prix, expliqués](/tarifs/mites)).' },
      { t: 'Encerclement', x: 'Le technicien délimite la zone tenue par l’insecte. Il part du dernier endroit où vous l’avez vu et élargit en cercle : pièce, pièce voisine, étage du dessous, étage du dessus. Quand un cercle est vierge de toute trace, le traitement n’a pas à aller plus loin.' },
      { t: 'Vivres coupés, place prise', x: 'La denrée ou l’étoffe infestée est retirée. Les refuges sont **aspirés**, les surfaces résistantes traitées à la **vapeur sèche**, les tissus délicats confiés au **froid**. Une dose d’**insecticide**, placée dans une jointure, réduit les larves dispersées si besoin. Ni nourriture, ni vêtement, ni literie n’en reçoit.' },
      { t: 'Garde du terrain', x: 'Un piège à phéromones monte la garde. Il n’arrête que des mâles, mais il prévient. Vous recevez des consignes simples, une **garantie d’un an**, et une attestation lorsque votre bailleur ou un organisme en demande une.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Gournay-sur-Marne : cinq campagnes imaginées',
    cas: [
      { t: 'La cuisine libérée, le garage occupé', x: 'On suppose une cuisine irréprochable, et des papillons tous les soirs. La porte du garage s’ouvre dix fois par jour. Dans ce cas type, le quartier général est le sac de graines posé derrière la tondeuse. Le retirer, traiter l’étagère et fermer le prochain sac dans un bidon : la cuisine n’avait rien à se reprocher.' },
      { t: 'La chambre sous les tuiles', x: 'Deux gilets sont percés, l’armoire est saine. Au-dessus du faux plafond, imaginons un nid vide. Le chantier commencerait là-haut, hors de la période de nidification, avant de revenir aux plinthes de la chambre et aux lainages, triés entre lavage et froid.' },
      { t: 'Le tapis du grand salon', x: 'Il est lourd, il est ancien, il ne bouge jamais. Les larves ont suivi la ligne du buffet. Situation type : on soulève par sections, on aspire l’envers, on traite le sol, puis on choisit la vapeur ou le froid selon l’état des nœuds. Le buffet se vide par la même occasion.' },
      { t: 'La maison rouverte après une succession', x: 'Armoires pleines, manteaux de fourrure, édredons, bocaux d’un autre âge. Dans cette hypothèse, les deux espèces peuvent coexister. Nous procédons pièce par pièce, avec la famille, pour ne pas jeter ce qui compte ni emporter des larves dans une autre maison.' },
      { t: 'La réserve d’un commerçant', x: 'Un carton de fruits secs infesté au milieu d’un stock sain. Scénario fictif, réponse classique : isoler le lot, contrôler les cartons voisins, traiter l’étagère dégagée, surveiller. L’opération se cale un jour de fermeture et ne s’accompagne d’aucun supplément.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement contre les mites à Gournay-sur-Marne : propriétaire, locataire, qui règle ?',
    paras: [
      'Plus de deux ménages sur trois sont **propriétaires** de leur logement à Gournay (**68,6 %**, Insee). Pour eux, la question est vite tranchée : ils décident du moment, de la méthode, et prennent la dépense à leur compte.',
      'Un **locataire** paie s’il a lui-même apporté l’insecte, avec un achat ou un textile. Il n’a pas à payer pour une infestation antérieure à son arrivée : le propriétaire doit fournir un logement décent et indemne de parasites, conformément à l’article 6 de la loi du 6 juillet 1989. Dans une maison louée avec grenier, faites consigner aussi l’état des combles.',
      'Dans les petites copropriétés et les ensembles de maisons, une toiture ou un local peut être **commun**. Le syndic est alors compétent, et la désinsectisation peut être récupérée dans les charges. Notre attestation précise le lieu du foyer, ce qui évite les échanges stériles ; voyez [qui paie quoi, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Ma maison a un grenier, un garage et un abri : faut-il tout traiter ?', a: 'Non, il faut tout regarder, ce qui n’est pas pareil. Le traitement se limite aux endroits où l’on trouve des traces, plus une marge autour. Un grenier vide et propre n’a besoin de rien.' },
    { q: 'Quel est votre tarif contre les mites à Gournay-sur-Marne ?', a: 'Pour une pièce, le prix débute à **120 € TTC**. Une maison avec plusieurs foyers se chiffre sur devis, gratuitement, à partir de vos photos et d’une courte description. Repères détaillés : [tarifs du traitement mites](/tarifs/mites).' },
    { q: 'Des oiseaux nichent sous mon toit : dois-je craindre pour mes pulls ?', a: 'Un nid occupé, on n’y touche pas. Une fois déserté, ses plumes et débris peuvent nourrir des larves de mites. Faites-le retirer hors saison, puis inspectez la pièce située dessous.' },
    { q: 'Je stocke des graines pour les oiseaux du jardin : comment éviter les pyrales ?', a: 'Achetez de petits sacs, versez-les dans un bidon à couvercle étanche et gardez-le loin de la cuisine. Un sachet suspect passe quatre jours au congélateur à −18 °C. Au-delà d’un certain volume, il est plus sage de le jeter.' },
    { q: 'Les mites remontent-elles du sous-sol vers les chambres ?', a: 'Elles le peuvent, en suivant l’escalier ou en voyageant dans un textile. C’est surtout nous qui les transportons, avec un plaid ou un carton. Vérifiez un lainage venu du sous-sol avant de le poser sur un lit.' },
    { q: 'Après le traitement, quand une armoire est-elle vraiment libérée ?', a: 'Lorsqu’on ne trouve plus ni larve ni soie neuve, et que le piège témoin reste vide pendant plusieurs semaines. Pour la mite des vêtements, nous conseillons de prolonger la surveillance : son cycle peut durer d’un mois à deux ans.' },
    { q: 'Que faire d’un manteau de fourrure hérité ?', a: 'N’essayez ni lave-linge ni vapeur. Placez-le dans une enveloppe étanche et montrez-nous l’intérieur du col et la doublure en photo. Le froid prolongé ou un nettoyage spécialisé sont les pistes à étudier, selon l’état du cuir.' },
    { q: 'Mes bocaux sont fermés, d’où viennent les papillons ?', a: 'De ce qui n’est pas en bocal : croquettes, thé, bouquet séché, chocolat à cuire, graines. Ou de cocons formés avant votre rangement. Inspectez les angles hauts et les trous de fixation, puis les réserves des autres pièces.' },
    { q: 'La proximité de la Marne et des arbres multiplie-t-elle les mites ?', a: 'Non, le voisinage de l’eau n’y est pour rien. Les papillons du bord de l’eau ne s’installent pas dans la semoule. Si l’aile est bicolore ou dorée, en revanche, l’insecte est bien domestique. L’outil [identifier un nuisible](/identifier-nuisible) aide à trancher.' },
    { q: 'Un produit en spray acheté au supermarché peut-il débloquer la situation ?', a: 'Non. Il touche ce qui vole et épargne ce qui mange. Il risque en outre de souiller des surfaces alimentaires. Le retrait du foyer et un traitement ciblé des fentes font la différence.' },
    { q: 'Les larves dans un paquet de farine sont-elles dangereuses si l’on en a mangé ?', a: 'La mite alimentaire n’est liée à aucune maladie connue et ne pique pas. L’aliment souillé se jette tout de même. Si vous êtes allergique ou si vous avez des symptômes, votre médecin ou votre pharmacien vous répondra.' },
    { q: 'Le nettoyage à sec détruit-il les larves ?', a: 'Oui, il figure parmi les solutions reconnues par l’université du Kentucky, avec le lavage à chaud et le sèche-linge. Il soigne le vêtement, pas l’armoire. Les deux se traitent dans la même période.' },
    { q: 'Que valent les coffres et armoires en cèdre ?', a: 'Ils ont du charme, mais leur efficacité contre les mites est rarement au rendez-vous, selon la même université. Un coffre bien fermé protège parce qu’il est fermé, à condition que son contenu ait été propre au départ.' },
    { q: 'Puis-je utiliser les vieilles boules blanches trouvées dans la commode ?', a: 'Évitez. Si elles contiennent du paradichlorobenzène, elles sont interdites comme biocide dans l’Union européenne depuis 2008. Et leur odeur dans une chambre n’a jamais remplacé un lainage propre.' },
    { q: 'Combien de papillons un seul foyer peut-il produire ?', a: 'Une femelle de mite alimentaire pond jusqu’à 300 œufs. Tous n’arrivent pas au bout, mais le chiffre explique la vitesse d’une reprise quand un paquet est oublié. C’est la raison pour laquelle nous cherchons aussi les sources secondaires.' },
    { q: 'Le traitement est-il possible si je suis absent en semaine ?', a: 'Oui, le soir ou le week-end, au même prix. Préparez avant la visite l’accès au grenier, au garage et au dessous de l’escalier : le technicien gagne du temps et vous aussi.' },
    { q: 'Comment protéger mes lainages pendant que l’on traite la chambre ?', a: 'Sortez-les triés : les sains dans une housse fermée, les douteux dans un sac à part, les abîmés dans un troisième. Ils ne reviennent qu’une fois nettoyés, et après le feu vert du technicien. Notre article sur les [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) détaille ce tri.' },
    { q: 'Et si ce ne sont pas des mites ?', a: 'Nous vous le disons, et le traitement change. Sur la laine, l’alternative classique est l’anthrène, reconnaissable à ses mues velues et à l’absence de soie. Un dossier lui est consacré : [origine et traitement](/blog/anthrenes-origine-traitement).' },
    { q: 'Quelles sont les communes voisines où vous traitez aussi les mites ?', a: 'Côté Seine-Saint-Denis, [Noisy-le-Grand](/mites/noisy-le-grand) et [Neuilly-sur-Marne](/mites/neuilly-sur-marne) ; côté Seine-et-Marne, [Chelles](/mites/chelles) et [Champs-sur-Marne](/mites/champs-sur-marne). Pour le reste de la région, consultez [le service mites](/services/mites).' },
    { q: 'Que préparer avant de vous appeler ?', a: 'Une photo de l’insecte ou du dégât, le nom de la pièce, la liste des réserves hors cuisine. Appelez le **07 68 07 72 19** ou passez par WhatsApp. Vous aurez un avis et un prix, sans rien devoir pour le devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    { label: 'Insee, comparateur de territoires, Gournay-sur-Marne (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-93033' },
    wiki('Gournay-sur-Marne', 'siège de 1107, château, pigeonniers, Marne'),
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
      titre: 'Se débarrasser des mites à Gournay-sur-Marne : le plan de campagne en 7 points',
      points: [
        '**Reconnaître** : aile grise et cuivre au cellier, aile dorée dans la chambre.',
        '**Encercler** : délimiter la zone au lieu de traiter toute la maison.',
        '**Affamer** : retirer chaque denrée ou lainage qui nourrit les larves.',
        '**Prendre la place** : aspiration, vapeur, froid, et produit dans les seules fentes.',
        '**Garder** : bocaux à joint, housses closes, piège témoin.',
        '**Prévoir** : 120 € TTC au départ pour une pièce, [devis gratuit](/tarifs/mites) pour la maison.',
        '**Compter sur nous** : urgence sept jours sur sept, prix inchangé, garantie d’un an.',
      ],
    },
    barometre: 'Toutes les grandeurs annoncées se vérifient dans les références en bas de page. Pour étudier l’adversaire à loisir : [le dossier sur les mites alimentaires](/blog/mites-alimentaires-cuisine) et [les différences entre les deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'On ne part pas en campagne contre un inconnu. Si votre insecte ne ressemble à aucun de nos blasons, confrontez-le aux photos de la page [identification](/identifier-nuisible).',
    methodes: {
      titre: 'L’arsenal du technicien pour l’élimination des mites',
      intro: 'Un bon arsenal n’est pas celui que l’on emploie en entier. Pour chaque position, une technique, choisie d’après la matière et l’ampleur du traitement.',
      items: [
        { t: 'L’aspiration, pour ouvrir la brèche', x: 'Elle déloge cocons et larves des lames, des coutures de fauteuil et des recoins de grenier. Rien ne la remplace au début du traitement.' },
        { t: 'La vapeur sèche, pour les places solides', x: 'Bois brut, joints, tapis épais, plinthes : la chaleur entre là où l’éponge s’arrête. Une laque ou une soie n’y ont pas leur place.' },
        { t: 'Le froid, pour les otages', x: 'Autrement dit les textiles que l’on veut récupérer intacts : fourrure, châle, édredon. Emballage hermétique, deux semaines au minimum, et de la patience.' },
        { t: 'L’insecticide, en tir de précision', x: 'Un professionnel titulaire du Certibiocide le dépose dans une fente identifiée. Aucun nuage, aucune application sur une étagère à provisions.' },
        { t: 'Le piège, pour la garde', x: 'Il signale un mâle qui rôde encore. On le consulte, on le remplace, on le retire quand il ne sert plus.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Gournay-sur-Marne',
      items: [
        { t: 'Nous savons visiter une maison', x: 'Des combles au garage, la recherche suit un ordre. Rien n’est retourné pour le plaisir.' },
        { t: 'Un traitement limité à l’utile', x: 'Un foyer, une marge autour, et c’est tout. Votre budget et vos textiles s’en portent mieux.' },
        { t: 'Nous annonçons le prix', x: 'Avant la route, avant la mallette. Aucune majoration le soir, le samedi ou le dimanche.' },
        { t: 'Nous respectons les beaux objets', x: 'Tapis noué, fauteuil garni, manteau de famille : la méthode s’adapte à la pièce, pas l’inverse.' },
        { t: 'Nous passons sans bruit', x: 'Un véhicule banalisé est possible, il suffit d’en parler à la réservation.' },
        { t: 'Nous restons engagés', x: 'Pendant douze mois, un appel relance l’enquête, avec un nouveau passage si besoin.' },
      ],
    },
    attente: {
      titre: 'Tenir la position avant notre arrivée à Gournay-sur-Marne',
      faire: [
        'Fermer la **porte intérieure** du garage ou du sous-sol.',
        'Réunir les **réserves dispersées** de la maison en un seul lieu.',
        'Ensacher la denrée ou l’étoffe **atteinte**, sans la secouer.',
        'Dégager l’**échelle** et la trappe des combles.',
        'Mettre de côté les **étiquettes d’entretien** des pièces de valeur.',
      ],
      eviter: [
        'Déloger soi-même un **nid occupé**.',
        'Porter le sac infesté à travers **toute la maison**, ouvert.',
        'Confier le tapis à un **proche** en attendant.',
        'Arroser le **cellier** d’insecticide.',
        'Penser que l’**hiver** réglera la question.',
      ],
      note: 'Une larve velue sur le palier ou près d’une fenêtre n’appartient à aucun des deux camps. Voyez l’article sur [l’anthrène des lainages](/blog/anthrenes-origine-traitement), puis envoyez-nous une image.',
    },
    tarifsIntro: 'Une pièce, une aile de la maison, la demeure entière : à Gournay, l’étendue du siège fixe le prix. Nous préférons réduire le périmètre plutôt que gonfler la facture, et vous savez combien vous paierez avant de fixer la date.',
    garantie: {
      titre: 'Garantie d’un an à Gournay-sur-Marne : si l’ennemi revient',
      paras: [
        'Quelques retardataires sortent encore de leurs cocons dans les semaines qui suivent. Sans vivres, ils ne reprennent rien. Laissez le piège en faction et vos boîtes fermées.',
        'Une larve fraîche, un nouveau trou, un paquet récent couvert de soie : voilà un retour en règle. Vous êtes garanti pendant **un an**, appelez-nous. Nous cherchons la brèche, réserve oubliée ou objet récemment entré, et reprenons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Gournay-sur-Marne : protéger un stock avant l’assaut',
      intro: 'Commerces du centre, zone industrielle et son port, structures d’accueil : la taille du site importe moins que ce qu’il garde. Chaque demande est étudiée sur devis.',
      items: [
        { t: 'Alimentation et restauration', x: 'Réserves sèches contrôlées, lots isolés, étagères traitées à vide. C’est aussi une façon de répondre au règlement (CE) n° 852/2004.' },
        { t: 'Entrepôts et transport', x: 'Palettes de graines, de croquettes ou de textile : inspection à l’arrivée, pièges de surveillance dans les allées, traitement des zones de stockage.' },
        { t: 'Établissements recevant des enfants', x: 'Priorité au tri, à l’aspiration, à la vapeur. Nous intervenons quand les locaux sont vides et fournissons une attestation.' },
        { t: 'Antiquaires, décorateurs, tapissiers', x: 'Laine, crin, plume et feutre arrivent de partout. Une zone d’attente à l’écart du stock protège l’ensemble.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq gardes à monter chez soi',
      items: [
        { t: 'La garde du cellier', x: 'Tout ce qui est sec sous couvercle hermétique, avec une date. Le plus ancien passe devant.' },
        { t: 'La garde du garage', x: 'Croquettes et graines en bidon, jamais en sac ouvert. Le sol dessous reste propre et visible.' },
        { t: 'La garde du toit', x: 'Un regard sous les tuiles quand les oiseaux sont partis. Le nid vide s’enlève avant l’automne suivant.' },
        { t: 'La garde de l’armoire', x: 'Des lainages nettoyés, secs, enfermés, et sortis de temps en temps. Un vêtement que l’on porte se défend tout seul.' },
        { t: 'La garde de la porte', x: 'Le meuble chiné et le tapis d’occasion patientent dehors ou au garage, le temps d’un examen à la lampe.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Gournay-sur-Marne : quand la place risque de tomber',
      paras: [
        'Une robe de cérémonie attaquée, une cuisine envahie avant une réunion de famille, un stock à livrer : certains assauts n’attendent pas. Nous prenons les demandes d’**urgence** tous les jours, fêtes comprises, au tarif habituel.',
        'Composez le **07 68 07 72 19**. Un **exterminateur** vous aide à fermer les issues, vous dit quoi mettre en sac et vous donne le prix du traitement avant de quitter Saint-Maurice.',
      ],
    },
    mairieNote: 'Installée dans le château, la **mairie de Gournay-sur-Marne** ne lève pas ce genre de siège : un domicile privé relève de son **propriétaire**, d’un **bailleur** ou d’un **syndic**. Signalez-lui en revanche une maison abandonnée ou un bâtiment dégradé d’où viendraient des insectes.',
  },
}

export default fiche
