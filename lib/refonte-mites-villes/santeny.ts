// Mites à Santeny (25/12/2026). Angle : la pompe à incendie. Le village garde le petit bâtiment de sa pompe : on traite les mites comme un feu couvant (alerte, combustible, coupe-feu, extinction, braises, ronde).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/santeny.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94070', 'Santeny')
const WIKI_VILLE = wiki('Santeny', 'forêt, Réveillon, habitat, lieux et monuments')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Santeny a conservé le bâtiment de sa vieille pompe à incendie. L’image nous plaît : une infestation de mites couve longtemps, fume un peu, puis s’étend. Les papillons sont la fumée. Nous cherchons le foyer, nous retirons ce qui l’alimente, nous l’éteignons, et nous surveillons les braises.',
  societe: {
    titre: 'Société de désinsectisation à Santeny (94440) : traiter les mites comme un feu qui couve',
    paras: [
      'Personne n’éteint un incendie en agitant la main dans la fumée. C’est pourtant ce que l’on fait quand on chasse les papillons d’une cuisine. Le foyer d’une **mite alimentaire** se trouve dans une denrée sèche, celui d’une **mite des vêtements** dans une fibre animale. Tant que ce combustible reste en place, tout recommence. Une **société de désinsectisation** apporte donc une lampe et un aspirateur avant d’apporter un produit.',
      'Le village donne du champ à l’insecte. **3 913 habitants** se partagent un peu plus de **10 km²**, soit 390 par km² (Insee), entre la forêt de Notre-Dame et la vallée du Réveillon. En 2020, **76,9 %** des logements étaient des maisons individuelles, d’après Wikipédia. Avec un abri au fond du terrain, un garage et des combles, le départ de feu peut se situer à trente mètres de la fumée.',
      'Nos équipes roulent depuis Saint-Maurice, week-end compris, sans changer leurs prix. Elles sont formées au **Certibiocide** et prennent le temps du diagnostic, car deux autres insectes provoquent de fausses alertes : l’anthrène, qui perce les lainages sans tisser ([anthrènes à Santeny](/anthrenes/santeny)), et la fourmi, qui visite les mêmes placards en file indienne ([fourmis à Santeny](/fourmis/santeny)).',
    ],
  },
  chiffres: [
    { valeur: '390', texte: 'habitants au km² à Santeny. Quand les maisons sont si espacées, un foyer de mites a plus de chances d’être chez soi que chez le voisin.', source: GEO },
    { valeur: '76,9 %', texte: 'de maisons individuelles en 2020 : abris, garages et combles s’ajoutent aux placards parmi les départs possibles.', source: WIKI_VILLE },
    { valeur: '30 à 300 jours', texte: 'l’écart entre un cycle rapide et un cycle lent chez la mite alimentaire. Un foyer peut couver très longtemps avant de flamber.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ : la température où les larves de la mite des vêtements se développent le mieux. Un placard contre un conduit chaud attise le problème.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Départs de mites à Santeny : la carte des foyers possibles, du lavoir à la lisière',
    intro: 'Une ronde de surveillance suit toujours le même circuit. Le nôtre passe par cinq lieux du village, et chacun rappelle un combustible différent.',
    zones: [
      {
        nom: 'La pompe à incendie : apprendre à donner l’alerte',
        texte: 'Meulière, brique et toit de tuiles : ce petit local servait à répondre vite. Avec les mites, on répond trop tard quand on banalise la première fumée. **Un papillon dans la cuisine** n’est pas un hasard de saison, une aile dorée dans la chambre non plus. Donnez-vous une règle simple : au deuxième insecte, on ouvre les paquets ; au premier trou, on déplie toute la pile. C’est à ce stade que l’extinction coûte le moins d’efforts.',
        photo: photoVille('santeny', 'pompe-a-incendie.jpg', 'Petit bâtiment de meulière et de brique de l’ancienne pompe à incendie de Santeny', 'L’**ancienne pompe à incendie** : contre les mites aussi, l’alerte donnée tôt limite les dégâts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_Pompe_Incendie_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La cour du Lavoir : la laine que l’on n’a pas lavée',
        texte: 'Le lavoir communal date de 1881, et le vieux village l’entoure de ruelles étroites. Laver reste la meilleure façon de **mouiller le combustible**. Une écharpe portée puis pliée garde des traces de transpiration, qui attirent les larves vers le col et les coutures. Dans ces maisons anciennes, où l’armoire peut se trouver contre un mur chauffé, le danger double. Lavage à chaud quand l’étiquette le permet, nettoyage à sec sinon, et seulement ensuite le rangement.',
        photo: photoVille('santeny', 'cour-du-lavoir.jpg', 'Rosiers rouges et maisons anciennes le long de la cour du Lavoir', 'La **cour du Lavoir** : un lainage propre attire moins les larves de la mite des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Lavoir_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
      {
        nom: 'La ferme des Lyons : le grain et le nid',
        texte: 'Un colombier domine cette ancienne ferme. Des pigeons, du grain : tout l’univers des deux mites tient là. Le parallèle domestique est vite fait. Un sac pour les poules alimente la **mite alimentaire**, un nid déserté sous une tuile nourrit la **mite des vêtements** par ses plumes. Si vous habitez un corps de bâtiment ancien, ces deux points passent avant la penderie. Nous montons à la trappe et nous descendons au cellier avant d’ouvrir le premier tiroir.',
        photo: photoVille('santeny', 'ferme-des-lyons-colombier.jpg', 'Colombier de l’ancienne ferme des Lyons à Santeny', 'La **ferme des Lyons et son colombier** : plumes au toit, grain au sol, deux aliments pour deux mites.', 'Pline', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dovecote_of_the_ancien_farm_builiding_des_Lyons_in_Santeny_P1080961.JPG'),
      },
      {
        nom: 'Le chemin Noir : l’abri de la lisière',
        texte: 'Large allée sous les arbres, le chemin Noir s’enfonce dans la forêt de Notre-Dame. Dans un jardin de lisière, l’abri peut réunir une vieille couverture, une peau pour la chaise longue, un mélange de graines. Chacun de ces objets est un petit bois sec. L’université du Kentucky classe les **graines pour oiseaux** parmi les aliments infestés de la mite de cuisine. Un seau couvert, posé loin de la maison et vidé à la belle saison, suffit à séparer le feu de la grange.',
        photo: photoVille('santeny', 'chemin-noir.jpg', 'Le chemin Noir, large allée de la forêt de Notre-Dame', 'Le **chemin Noir** : dans un abri de jardin, couverture et graines sont deux combustibles à éloigner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Noir_-_Santeny_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Le chemin des Vignes : la maison où tout communique',
        texte: 'Du vignoble d’autrefois, il reste un nom de rue et des haies bien taillées. Dans un pavillon, la cuisine ouvre sur le garage, l’escalier sur le palier, le palier sur les chambres. Rien n’arrête un papillon. On installe donc des **coupe-feu** à l’échelle du placard : un bocal à joint autour de chaque denrée, une housse close autour de chaque lainage de valeur. Un départ reste ainsi enfermé là où il est né, et le traitement se limite à un meuble.',
        photo: photoVille('santeny', 'chemin-des-vignes.jpg', 'Haies basses et arbustes taillés du chemin des Vignes', 'Le **chemin des Vignes** : dans une maison ouverte, bocaux et housses jouent le rôle de coupe-feu.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Vignes_-_Santeny_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Santeny : reconnaître la fumée, les braises et les brûlures',
    intro: 'Quatre images, quatre stades d’alerte. L’espèce indique la nature du combustible, donc l’endroit où porter les premiers secours.',
    items: [
      {
        nom: 'La fumée de la cuisine : ailes grises et cuivrées',
        texte: 'Voici la **pyrale des fruits secs**, dite mite alimentaire. Le début de l’aile est pâle, la fin tire sur le métal chaud. Ce papillon ne touche pas à vos plats. Il prévient que des larves se sont nourries quelque part, dans des céréales, des légumes secs, du chocolat ou des croquettes. Plus vous en comptez, plus le feu est ancien.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : premier signal d’un foyer dans les denrées sèches.' },
      },
      {
        nom: 'La cendre : un adulte tombé sur l’étagère',
        texte: 'Un insecte mort ne veut pas dire que tout est fini. Une femelle a pu laisser **100 à 300 œufs** avant de tomber. Cherchez autour : grains collés, voile dans un pli, petite chenille pâle qui se dirige vers le haut du mur. Tant que ces trois indices existent, le foyer est actif.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** n’est pas une fin : ses œufs peuvent déjà être dans un paquet.' },
      },
      {
        nom: 'L’étincelle de la penderie : la mite dorée',
        texte: 'Un éclat jaune paille, moins d’un centimètre, et déjà plus rien. La **mite des vêtements** déteste être vue. Ne guettez pas son vol, guettez ses larves : un corps crème, un étui de soie, un pli grignoté. Elles rongent laine, plumes, soie, fourrure, cuir et feutre, à l’abri d’un pli que personne n’ouvre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une étincelle dorée qui fuit dès que l’armoire s’ouvre.' },
      },
      {
        nom: 'Les brûlures : trous et plaques dans la laine',
        texte: 'Les bords sont irréguliers, comme roussis, mais l’étoffe n’a jamais vu une flamme. Des **grains de la couleur du fil** et des tubes blanchâtres accusent les larves. Regardez le col, puis les pièces voisines. En présence de peaux velues abandonnées, sans soie, l’incendiaire est un anthrène, et l’enquête prend un autre chemin.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites** : les grains sombres dans la trame sont des crottes de larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un foyer de mites se rallume dans une maison santenoise',
    paras: [
      'Parce que l’on a oublié les **braises**. Après un grand nettoyage, les placards brillent. Mais la larve de la mite alimentaire avait quitté la denrée pour s’enfermer dans un cocon, à la jonction du mur et du plafond, derrière un joint, dans la gorge d’un volet roulant. Elle en ressort papillon, avec tout ce qu’il faut pour repartir. Un traitement sérieux couvre la pièce entière, pas seulement l’étagère.',
      'Parce qu’il existait un **second foyer**. Dans une propriété, on peut garder des réserves à plusieurs endroits : cuisine, cellier, abri. Éteindre l’un en laissant l’autre donne quelques semaines de calme, le temps d’un cycle. Le cas typique tourne autour de cinquante jours. Si vos papillons reviennent avec cette régularité, cherchez une deuxième adresse et non un paquet de plus.',
      'Parce que l’on a **soufflé dessus**. Secouer un tapis infesté au milieu du salon, transporter une brassée de pulls à travers la maison, vider un sac de farine douteuse dans la poubelle ouverte de la cuisine : chaque geste disperse œufs et larves. L’ordre compte. On enferme d’abord, on déplace ensuite, on nettoie en dernier.',
      'Parce que la maison est **restée chaude et vide**. En hiver, quand le chauffage maintient une vingtaine de degrés, la mite alimentaire ne marque aucune pause. Une armoire de chambre d’amis, elle, peut rester fermée d’un Noël à l’autre. Les vêtements que l’on porte chaque semaine sont rarement atteints ; ceux qui attendent les invités brûlent en silence.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Santeny (94440) : de l’alerte à la dernière ronde',
    etapes: [
      { t: 'L’alerte', x: 'Vous appelez ou vous envoyez une photo. Nous identifions l’espèce, estimons l’étendue et vous donnons les gestes qui empêchent la propagation. Le tarif est connu à ce moment : **dès 120 € TTC** pour une pièce, devis gratuit pour une propriété ([grille tarifaire des mites](/tarifs/mites)).' },
      { t: 'La reconnaissance', x: 'Le technicien fait le tour complet : cuisine, cellier, chambres, combles, garage, abri. Il localise le foyer principal, vérifie s’il en existe un second et délimite un périmètre. Rien n’est traité au hasard.' },
      { t: 'L’extinction', x: 'Le combustible est emballé et évacué. Suivent l’**aspiration** des larves et des cocons, la **vapeur sèche** sur les étagères et les tapis résistants, le **froid** pour les textiles sensibles. L’**insecticide** intervient au besoin dans les fissures, à l’écart des denrées, des habits et de la literie.' },
      { t: 'La ronde', x: 'Des pièges à phéromones montent la garde pendant plusieurs semaines. Ils retiennent des mâles et signalent une braise mal éteinte. Notre **garantie 1 an** prend alors le relais : nouvelle recherche, et nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Santeny (94440) : cinq départs de feu, en situation type',
    cas: [
      { t: 'Le cellier et l’abri, deux foyers pour une maison', x: 'Imaginons des papillons qui reviennent tous les deux mois malgré des bocaux neufs. Le cellier est sain. Dans l’abri, un seau de graines pour les mésanges est devenu une toile. Il sort en premier. Le traitement porte ensuite sur l’abri et les angles du cellier, avec un piège à chaque adresse.' },
      { t: 'La chambre d’amis et son édredon', x: 'Situation type : un édredon de plumes, une couverture de laine, un lit que l’on refait deux fois l’an. Des larves crème marchent sur le drap. L’édredon est isolé et passe au froid s’il est récupérable, la couverture part au nettoyage, le sommier et la plinthe sont aspirés puis traités.' },
      { t: 'La fumée venue du conduit', x: 'Supposons des mites dorées dans un salon à cheminée. Aucun lainage en vue, mais des plumes tombées d’un nid abandonné dans la souche. Après vérification que le nid est inoccupé, il est retiré, le foyer de la cheminée aspiré et les tapis proches contrôlés sur l’envers.' },
      { t: 'La maison rouverte après l’hiver', x: 'Dans ce scénario, les occupants rentrent d’une longue absence. Le garde-manger est resté plein, le chauffage en veille. Une dizaine de papillons les accueille. On trie avant de défaire les valises : denrées atteintes dehors, cocons aspirés, traitement des fentes, puis courses neuves en bocaux.' },
      { t: 'La cuisine d’une salle de réception', x: 'Cas imaginé : à deux jours d’un repas, des larves sont vues dans un bac de semoule. Le lot est écarté, les autres sacs sont ouverts un à un, la réserve est vidée et traitée dans ses fissures. L’exploitant reçoit une attestation et des consignes de stockage.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Santeny : qui règle l’intervention, selon l’origine du foyer ?',
    paras: [
      'Après un feu, on cherche la cause avant de parler d’argent. Pour des mites, c’est pareil. En 2020, **75,6 %** des habitants étaient propriétaires de leur logement, d’après Wikipédia : l’occupant et le payeur sont alors une seule personne, et la cause importe surtout pour éviter une reprise.',
      'Chez un **locataire**, un foyer né dans ses provisions ou ses tapis lui revient. S’il couvait avant son arrivée, il peut se retourner vers le bailleur, que la loi du 6 juillet 1989 (article 6) oblige à délivrer un logement décent, exempt d’espèces nuisibles et de parasites. Les cocons anciens, les papillons vus dès la première semaine et les photos datées sont les meilleurs témoins. Service-public.fr résume ces obligations.',
      'Dans les **résidences**, plus rares ici puisque les appartements représentaient 22 % des logements, un foyer en partie commune est l’affaire du syndic. La désinsectisation y est une charge récupérable auprès des locataires. Le compte rendu du technicien précise la cause et le lieu. Pour aller plus loin : [location, copropriété et nuisibles, la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement anti-mites à Santeny ?', a: 'Le prix d’appel est de **120 € TTC** pour une seule pièce. Quand plusieurs foyers existent, dans la maison et l’abri par exemple, le devis gratuit détaille chaque zone. Chaque traitement est expliqué sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Deux papillons dans la cuisine, est-ce déjà une alerte sérieuse ?', a: 'Oui, assez pour ouvrir tous les paquets. Plus on voit d’insectes, plus l’infestation est ancienne, observe l’université du Kentucky. Deux papillons laissent espérer un foyer jeune, donc un traitement limité à un placard.' },
    { q: 'Ma maison de Santeny borde la forêt : les mites des vêtements en sortent-elles ?', a: 'Elles arrivent plutôt avec un textile ou depuis un nid d’oiseau laissé sous le toit. La lisière joue donc un rôle indirect. Un contrôle des tuiles et des caissons, hors période de nidification, vaut mieux qu’une fenêtre fermée tout l’été.' },
    { q: 'J’ai un poulailler et une réserve de grain : comment éviter de nourrir des mites ?', a: 'Achetez des quantités que vous finissez vite, gardez-les dans un fût à couvercle étanche et lavez-le entre deux sacs. Placez-le dans un abri éloigné de la cuisine. Au moindre fil entre les grains, sortez le sac et prévenez-nous.' },
    { q: 'Un ancien conduit de cheminée peut-il abriter le foyer ?', a: 'C’est possible si des oiseaux y ont niché : les plumes restées sur place nourrissent la mite des vêtements. L’indice est un vol près de l’âtre, sans lainage dans la pièce. Nous regardons le conduit accessible et les tapis alentour.' },
    { q: 'Nous partons tout l’été : que faire pour ne pas retrouver des mites à Santeny ?', a: 'Terminez les paquets ouverts, mettez le reste en bocaux, sortez les croquettes et les graines. Côté penderie, lavez les lainages avant de les enfermer. Au retour, inspectez avant de recharger les placards : c’est à ce moment que l’alerte est la plus claire.' },
    { q: 'La vieille ferme que j’habite a des murs très épais : cela complique-t-il le traitement ?', a: 'Les murs ne gênent pas, les cavités si. Niches, placards maçonnés, lambris et planchers disjoints offrent des loges aux cocons. L’aspiration des joints prend plus de temps, et le technicien choisit la vapeur ou un produit ciblé selon le support.' },
    { q: 'Peut-on brûler ou composter un paquet infesté ?', a: 'Restez simple : un sac bien noué, déposé avec les ordures à l’extérieur. Évitez le compost, trop proche de l’abri et de ses réserves. Quant au feu, laissons-le à notre comparaison.' },
    { q: 'Pourquoi les chenilles se retrouvent-elles au plafond ?', a: 'Une fois leur croissance terminée, les larves de mite alimentaire abandonnent la nourriture et grimpent. L’angle supérieur du mur leur sert à tisser un cocon. Ce sont les braises de notre image : à aspirer sans tarder.' },
    { q: 'Dans quels produits la mite alimentaire se cache-t-elle en priorité ?', a: 'Les farines grossières ont sa préférence. Suivent les fruits secs, les noix, le chocolat, le lait en poudre, la semoule, les croquettes et les graines. Pensez aussi aux pâtes, au thé, aux épices et aux décorations en épis.' },
    { q: 'La mite des vêtements s’en prend-elle aux canapés et aux fauteuils ?', a: 'Oui, quand le revêtement est en laine ou en cuir, ou le garnissage en plumes. Soulevez les coussins, inspectez les coutures et le dessous. Une assise utilisée chaque jour risque moins qu’un fauteuil d’angle toujours vide.' },
    { q: 'Combien d’œufs une mite des vêtements pond-elle ?', a: 'De 40 à 50 en général. Le chiffre paraît modeste à côté de la mite alimentaire, mais les larves peuvent manger pendant des mois. Une seule ponte dans un manteau de prix suffit à justifier une vérification de la penderie.' },
    { q: 'Risque-t-on des piqûres ou une maladie ?', a: 'Ni l’une ni l’autre des deux mites ne pique, et on ne leur connaît pas de maladie à transmettre. Des allergies sont décrites pour la mite des vêtements. Si vous avez des boutons, regardez plutôt du côté des [puces à Santeny](/puces/santeny).' },
    { q: 'Quatre jours de congélation, est-ce assez pour tout ?', a: 'Pour un petit sac de graines à −18 °C, oui, selon l’université du Kentucky. Pour un textile, English Heritage demande au moins deux semaines entre −18 et −20 °C. Le contenant doit être étanche dans les deux situations.' },
    { q: 'Le cèdre et les sachets peuvent-ils servir de coupe-feu ?', a: 'Non. Le cèdre se montre rarement efficace, d’après la même université, et un parfum ne retient ni larve ni œuf. Le vrai coupe-feu est mécanique : une fermeture étanche autour d’une denrée saine ou d’un vêtement propre.' },
    { q: 'Que penser des boules antimites d’autrefois ?', a: 'Celles au paradichlorobenzène n’ont plus leur place dans une maison : l’Union européenne interdit cette substance comme biocide depuis 2008. Ne les brûlez pas, ne les remettez pas en service, et faites contrôler le textile qu’elles accompagnaient.' },
    { q: 'Un piège à phéromones peut-il éteindre seul un foyer ?', a: 'Non, c’est un détecteur. Il attire les mâles d’une espèce donnée et ne touche pas aux larves. Nous l’utilisons après le traitement pour savoir si une braise subsiste, et où.' },
    { q: 'Vous occupez-vous des mites dans les villages autour de Santeny ?', a: 'Oui : [mites à Marolles-en-Brie](/mites/marolles-en-brie), [mites à Mandres-les-Roses](/mites/mandres-les-roses), [mites à Villecresnes](/mites/villecresnes), [mites à Sucy-en-Brie](/mites/sucy-en-brie) et [mites à La Queue-en-Brie](/mites/la-queue-en-brie). La page [service mites](/services/mites) présente notre façon de faire.' },
    { q: 'Le déplacement jusqu’à Santeny coûte-t-il plus cher le week-end ?', a: 'Non, le soir, le samedi et le dimanche sont au tarif courant. Précisez l’emplacement de la maison et les bâtiments à visiter, abri compris, afin que le technicien prévoie le bon matériel.' },
    { q: 'Quels renseignements accélèrent la venue d’un exterminateur ?', a: 'Une photo de l’insecte, une du dégât, et votre propre chronologie : premier papillon, premier tri, retour du vol. Avec cela, un appel au **07 68 07 72 19** suffit pour vous donner un prix et préparer la visite.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Santeny (94440) : les sept consignes affichées au mur',
      points: [
        '**Alerte** : un deuxième papillon ou un premier trou déclenche la recherche.',
        '**Combustible** : denrées sèches pour l’une, laine et plumes pour l’autre.',
        '**Confinement** : on enferme avant de déplacer.',
        '**Extinction** : aspiration, vapeur sèche, froid, produit limité aux fissures.',
        '**Braises** : cocons au plafond, œufs dans un ourlet, second foyer à l’abri.',
        '**Coût** : dès 120 € TTC la pièce, devis gratuit sinon ([tarifs](/tarifs/mites)).',
        '**Permanence** : urgence reçue 7j/7, garantie d’un an.',
      ],
    },
    barometre: 'Températures, pontes et durées sont tirées des documents cités en fin de page, que vous pouvez consulter librement. Pour approfondir le versant textile, lisez [mites des vêtements : origine, traitement et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Fausse alerte possible ? Vérifiez votre insecte avec [notre aide à l’identification](/identifier-nuisible) : charançon, anthrène et mite ne laissent pas les mêmes traces.',
    methodes: {
      titre: 'Élimination des mites à Santeny : choisir le bon moyen d’extinction',
      intro: 'On n’arrose pas une friteuse, on ne chauffe pas une soie. Chaque support a son moyen, et le technicien le choisit pièce par pièce.',
      items: [
        { t: 'Priver de combustible', x: 'Évacuer l’aliment souillé, isoler le lainage atteint, retirer le nid vide. Sans nourriture, les larves suivantes ne trouvent pas de relais.' },
        { t: 'Aspirer les braises', x: 'Angles de plafond, trous d’étagère, lattes de sommier, bords de tapis : un embout étroit retire cocons et larves, puis le sac est fermé et sorti.' },
        { t: 'Vapeur sèche', x: 'Chaleur brève et maîtrisée sur le bois verni, le carrelage, la moquette. Elle agit au contact, donc le passage est lent et complet.' },
        { t: 'Grand froid', x: 'Pour les fourrures, les soies et les tricots de famille. Deux semaines au minimum, dans un emballage étanche, entre −18 et −20 °C.' },
        { t: 'Insecticide de précision', x: 'Utilisé par un technicien Certibiocide lorsque le feu a gagné les fentes. Quelques points d’application, un délai à respecter, aucune pulvérisation dans l’air.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler une société de désinsectisation avant que les mites s’étendent',
      items: [
        { t: 'Trouver le second foyer', x: 'C’est la cause discrète des reprises. Nous visitons toutes les annexes, même celles que vous croyez hors de cause.' },
        { t: 'Éviter la dispersion', x: 'Confiner, puis déplacer : ce réflexe professionnel évite de transporter les larves de la cave à la chambre.' },
        { t: 'Payer le juste périmètre', x: 'Le traitement d’un placard reste au prix d’une pièce. Le devis ne s’étend que si la reconnaissance le montre.' },
        { t: 'Préserver les matières', x: 'Une étole ne reçoit pas le traitement d’une étagère. Le technicien annonce le risque avant de choisir.' },
        { t: 'Garder le silence', x: 'Dans un village, tout se remarque. Un véhicule sans marquage est possible, sur simple demande.' },
        { t: 'Disposer d’une preuve', x: 'Attestation d’intervention, cause supposée du foyer et conseils écrits, pour vous ou pour un bailleur.' },
      ],
    },
    attente: {
      titre: 'Premiers secours contre les mites à Santeny, en attendant le technicien',
      faire: [
        '**Enfermer** le paquet ou le lainage atteint, sans le secouer.',
        '**Couper la route** : bocaux fermés, porte du cellier tirée.',
        '**Inspecter** l’abri, le garage et la chambre d’amis.',
        '**Conserver** un insecte dans un tube ou sous un verre.',
        '**Prévenir** les autres occupants avant qu’ils ne jettent tout.',
      ],
      eviter: [
        'Balayer les larves vers une **autre pièce**.',
        'Lancer un **fumigène** ou une bombe près des aliments.',
        'Vider la réserve dans la **poubelle de la cuisine**.',
        'Suspendre des **parfums** en espérant asphyxier la penderie.',
        'Déclarer le feu éteint au premier soir **sans papillon**.',
      ],
      note: 'Des trous, des mues poilues, aucune toile : l’alerte est réelle, l’espèce différente. Consultez [le dossier anthrènes](/blog/anthrenes-origine-traitement) avant d’appeler.',
    },
    tarifsIntro: 'Le coût d’un traitement contre les mites à Santeny dépend du nombre de foyers et de la distance qui les sépare : une cuisine seule reste au tarif d’une pièce, une propriété avec cellier et abri passe sur devis.',
    garantie: {
      titre: 'Reprise de feu : comment joue la garantie contre les mites à Santeny',
      paras: [
        'Une braise n’est pas un incendie. Un papillon isolé, sorti d’un cocon tardif, ne trouvera rien à alimenter si le tri a été bien fait. Relevez le piège, regardez les bocaux, laissez passer quelques jours.',
        'Plusieurs vols en une semaine, une larve sur un mur ou un trou neuf changent la donne. Prévenez-nous : la **garantie d’un an** déclenche une nouvelle reconnaissance et, si besoin, un nouveau traitement. Elle va de pair avec vos coupe-feu : denrées closes, lainages lavés, graines à distance.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Santeny : prévenir la propagation dans un stock',
      intro: 'Dans une réserve, un foyer passe d’un sac à l’autre sans que personne ne le voie. Nous préparons un devis et une visite à heures creuses ([prestations professionnelles](/professionnels)).',
      items: [
        { t: 'Cuisines et restaurants', x: 'Isolement du lot touché, contrôle des sacs voisins, traitement des fissures après le service. La lutte contre les nuisibles découle du règlement (CE) n° 852/2004.' },
        { t: 'Salles de réception', x: 'Nappes, tapis, réserve sèche : une vérification entre deux événements évite une découverte devant les convives.' },
        { t: 'Centres équestres et élevages', x: 'Granulés, couvertures de laine et feutres de selle réunissent les deux combustibles. Chaque local est inspecté séparément.' },
        { t: 'Hébergements de tourisme', x: 'Couettes en plumes et plaids : examen des coutures, vapeur sèche ou froid, sans immobiliser l’ensemble des chambres.' },
      ],
    },
    prevention: {
      titre: 'La ronde des saisons : cinq précautions contre les mites pour les Santenois',
      items: [
        { t: 'Vider l’abri au printemps', x: 'Les restes de graines d’hiver ne passent pas l’été. Le seau se lave et se remplit seulement à l’automne.' },
        { t: 'Laver avant l’été', x: 'Écharpes, bonnets, gilets : tout ce qui a été porté se nettoie avant de dormir six mois.' },
        { t: 'Installer des coupe-feu', x: 'Bocal à joint pour la denrée, housse close pour l’étoffe. Un foyer enfermé reste petit.' },
        { t: 'Aérer la chambre d’amis', x: 'On défait le lit, on retourne la couverture, on aspire dessous. Quelques gestes, entre deux visites.' },
        { t: 'Inspecter la toiture', x: 'Quand les oiseaux sont partis, un ancien nid se retire. Les plumes ne servent plus de réserve aux larves.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Santeny (94440) : la ligne reste ouverte 7j/7',
      paras: [
        'Une réserve professionnelle à sauver, un costume de cérémonie attaqué, des larves qui tombent d’un plafond : à ce stade, chaque jour compte. Dites « **urgence** » au téléphone, et nous commençons par le confinement, que vous pouvez faire vous-même.',
        'Le **07 68 07 72 19** est joignable en semaine, le soir et le week-end. Un **exterminateur** examine vos photos sur WhatsApp, chiffre le traitement et prend la route de Santeny au moment convenu.',
      ],
    },
    mairieNote: 'La **mairie de Santeny** n’est pas compétente pour un placard ou une armoire privés. L’**occupant**, le **bailleur** ou le **syndic** agit selon l’origine du foyer. Prévenez-la toutefois si une habitation abandonnée ou insalubre entretient des insectes autour d’elle.',
  },
}

export default fiche
