// Mites à Bobigny (25/12/2026). Angle : qui fait quoi (occupant, technicien, gardien, bailleur), dans une ville de dalles et de tours où l’on agit à plusieurs.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bobigny.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93008', 'Bobigny')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Contre les mites, à Bobigny, chacun a sa part : vous ouvrez les placards, nous traitons les fentes, le bailleur ou le syndic s’occupe des communs. Quand les rôles sont clairs, l’affaire avance. Dites-nous ce que vous avez vu, photo à l’appui : nous nommons l’insecte et nous vous disons par qui commencer.',
  societe: {
    titre: 'Mites à Bobigny (93000) : une société de désinsectisation, et des rôles bien partagés',
    paras: [
      'Un papillon gris et cuivré dans la cuisine et un pull de laine percé ne se confient pas à la même enquête. Le premier signale la **mite alimentaire**, dont les larves grandissent dans vos provisions. Le second accuse la **mite des vêtements**, dont les larves rongent les fibres animales. Dans les deux affaires, notre **société de désinsectisation** se charge du diagnostic et du traitement ; vous gardez la main sur ce qui vous appartient, paquets et textiles.',
      'Bobigny compte **56 927 habitants** sur **6,78 km²** (Insee). D’après Wikipédia, **75,3 %** des logements étaient des appartements en 2021, et le centre est fait de tours d’habitation autour de la mairie et de la préfecture. Un même bâtiment réunit donc des occupants, un bailleur ou un syndic, un gardien parfois. Les mites, elles, ne lisent pas les noms sur les boîtes aux lettres. Savoir **qui prévient, qui trie et qui traite** fait gagner un temps précieux.',
      'Nos techniciens **Certibiocide** partent de Saint-Maurice et se déplacent tous les jours, dimanche compris, sans majoration le soir. Si l’insecte n’a pas d’ailes, la piste change : des boutons au réveil orientent vers les [punaises de lit à Bobigny](/punaises-de-lit/bobigny), une file d’insectes sur le plan de travail vers les [fourmis à Bobigny](/fourmis/bobigny).',
    ],
  },
  chiffres: [
    { valeur: '8 399 hab./km²', texte: 'la densité de Bobigny, pour 56 927 habitants : derrière chaque cloison, une autre cuisine et une autre penderie.', source: GEO },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C pour un petit sac de graines que l’on veut garder : votre part du travail, sans aucun produit.', source: UKY_612 },
    { valeur: '40 à 50 œufs', texte: 'pour une femelle de mite des vêtements : elle les dépose là où ses larves auront à manger.', source: UKY_609 },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire prête à quitter la nourriture. À cette taille, vous pouvez la photographier.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Dalles, pavillons, canal : par où commencer contre les mites à Bobigny',
    intro: 'Wikipédia décrit trois visages : des **zones d’activité** au sud et à l’ouest, un **habitat collectif dense** au centre, des **pavillons anciens** au nord et au nord-est. Pour chacun, voici la première chose à faire et la personne à prévenir.',
    zones: [
      {
        nom: 'Karl-Marx, Paul-Éluard, Chemin-Vert : le centre sur dalle',
        texte: 'L’hôtel de ville de **1974** s’élève au milieu des tours. En appartement, la première tâche vous revient : **ouvrir les paquets un par un**, avant même de laver l’étagère. La seconde est pour nous : passer dans les trous de tablettes, les charnières, l’angle du plafond. Si rien d’infesté n’est trouvé chez vous et que des papillons arrivent encore du palier, c’est au gestionnaire d’entrer en scène.',
        photo: photoVille('bobigny', 'chemin-vert.jpg', 'Les tours d’habitation autour de la dalle du Chemin-Vert à Bobigny', 'La **dalle du Chemin-Vert** : dans une tour, on trie d’abord chez soi, puis on prévient le palier si les mites persistent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Chemin_Vert_-_Bobigny_(FR93)_-_2022-08-06_-_1.jpg'),
      },
      {
        nom: 'Pablo-Picasso et la préfecture',
        texte: 'Le quartier **Pablo-Picasso** date de **1983** ; métro et tramway s’y croisent, à deux pas de la **préfecture**. Bureaux, commerces et logements se côtoient, et le placard de la salle de repos n’est à personne. Dans une entreprise, désignez **un responsable des denrées** : c’est lui qui vide le tiroir à biscuits et la boîte de thé avant notre passage. Sans cela, chacun attend que l’autre le fasse.',
        photo: photoVille('bobigny', 'prefecture.jpg', 'Les étages en gradins de la préfecture de la Seine-Saint-Denis à Bobigny', 'La **préfecture** : dans un bureau, le placard commun a besoin d’un responsable, sinon les mites alimentaires en profitent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Pr%C3%A9fecture_Seine_Saint_Denis_-_Bobigny_(FR93)_-_2025-01-25_-_1.jpg'),
      },
      {
        nom: 'Le nord pavillonnaire et Pierre-Sémard',
        texte: 'Près de Drancy, des maisons bâties au début du XXe siècle, selon Wikipédia. Ici, vous êtes à la fois l’occupant et, si la maison est à vous, le syndic : **combles, garage, abri et toiture** dépendent de vous seul. Un nid d’oiseau abandonné sous les tuiles peut nourrir la **mite des vêtements**, un sac de graines entamé la mite alimentaire. Nous contrôlons ces annexes quand elles sont accessibles.',
        photo: photoVille('bobigny', 'allee-des-pensees.jpg', 'Des pavillons crépis de jaune et des haies de lierre dans l’allée des Pensées à Bobigny', 'L’**allée des Pensées** : dans un pavillon, la recherche des mites passe aussi par le garage et les combles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Pens%C3%A9es_-_Bobigny_(FR93)_-_2021-05-20_-_1.jpg'),
      },
      {
        nom: 'L’ancien hôtel de ville et le bourg reconstruit',
        texte: 'Détruit en **1870**, le village a été rebâti, et son ancienne mairie de brique et de pierre date de la fin du XIXe siècle. Dans une maison d’âge respectable, les coupables possibles changent : plancher disjoint, armoire massive, tapis au long cours. **Déplacer le meuble** est le geste qui nous aide le plus. Les larves de mites des vêtements choisissent le bord de tapis que rien ne dérange.',
        photo: photoVille('bobigny', 'ancienne-mairie.jpg', 'La façade de brique et de pierre de l’ancien hôtel de ville de Bobigny', 'L’**ancien hôtel de ville** : dans le bâti d’avant-guerre, soulever le tapis et écarter l’armoire révèle les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_H%C3%B4tel_Ville_Bobigny_10.jpg'),
      },
      {
        nom: 'Les Vignes, la Folie et le canal de l’Ourcq',
        texte: 'La zone d’activité des **Vignes** touche le **canal de l’Ourcq** ; la **Folie**, elle, est un quartier de logements. Pour un entrepôt, le partage est simple : l’exploitant isole les lots douteux, nous inspectons les murs, les rayonnages et les recoins. **Aucun produit n’est posé sur une marchandise alimentaire**, et l’intervention se cale hors de vos heures de travail.',
        photo: photoVille('bobigny', 'canal-ourcq.jpg', 'Le canal de l’Ourcq à Bobigny, son chemin de halage et une rangée de cyprès', 'Le **canal de l’Ourcq** à Bobigny : dans les locaux d’activité riverains, un seul lot infesté peut entretenir les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Bobigny_(FR93)_-_2026-05-24_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À vous de regarder : quatre photos pour reconnaître les mites à Bobigny',
    intro: 'Cette étape est la vôtre, et elle ne demande qu’un téléphone. Comparez votre insecte ou votre tissu à ces images. Si vous hésitez, envoyez le cliché par WhatsApp : nous tranchons gratuitement.',
    items: [
      {
        nom: 'Vivante, dans la cuisine : la pyrale des fruits secs',
        texte: 'Des ailes repliées comme un petit toit, **pâles près de la tête et couleur de cuivre à l’autre bout** : c’est elle. Ne la poursuivez pas avec un torchon, photographiez-la posée. Sa présence pose une seule question utile : de quel paquet est-elle sortie ? Cherchez du côté de la semoule, du riz, des noix, du cacao ou des croquettes, puis dans la décoration en épis si vous en avez une.',
        photo: { ...PH_PYRALE, legende: 'Une **mite alimentaire** posée : photographiez-la avant de la chasser, l’image vaut une identification.' },
      },
      {
        nom: 'Morte, au fond du placard',
        texte: 'Un papillon sec sur une tablette est un renseignement, pas un soulagement. Il dit qu’une génération est déjà passée par là. L’université du Kentucky le résume ainsi : **plus on voit d’insectes, plus l’infestation est ancienne**. Notez l’étagère, comptez les insectes, gardez-en un dans un verre retourné. Ces trois détails aident le technicien à choisir où commencer.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : l’étagère où vous la trouvez indique où ouvrir les premiers paquets.' },
      },
      {
        nom: 'Dorée et discrète : la mite des vêtements',
        texte: 'Plus petite, de **7 à 10 mm**, et d’une seule teinte blonde. La lampe ne l’attire pas : elle file au contraire vers le pli le plus sombre. Vous la croiserez en décrochant un manteau, pas en préparant le dîner. L’adulte ne mange rien ; ses larves, d’un **blanc crème**, se chargent de la laine, de la soie, du feutre et des plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, uniformément dorée : on la surprend dans la penderie, rarement près d’une lampe.' },
      },
      {
        nom: 'La preuve sur le tissu',
        texte: 'Parfois l’insecte reste invisible et seul le lainage parle. Fibres broutées par plaques, **fourreaux de soie**, grains minuscules teintés comme l’étoffe : la larve est passée au col, sous un revers, le long d’une couture. Ne brossez pas tout de suite. Une photo nette de la zone suffit pour écarter l’**anthrène**, qui abîme les mêmes lainages mais laisse des mues velues et aucune soie.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des mites** : photographiez les trous et les petits grains sombres avant de brosser.' },
      },
    ],
  },
  local: {
    titre: 'Mites en immeuble : pourquoi agir chacun dans son coin ne donne rien',
    paras: [
      'Imaginons un palier de quatre appartements. Le premier a jeté sa farine, le deuxième pulvérise une bombe, le troisième n’a rien dit, le quatrième est en voyage. Un mois après, les papillons sont là. La mite alimentaire **vole**, franchit une porte ouverte, et un seul paquet oublié chez un voisin entretient tout l’étage. À l’inverse, quatre placards contrôlés la même semaine donnent une réponse nette. Ce n’est pas une question de propreté, c’est une question de **calendrier commun**.',
      'Le partage vaut aussi à l’intérieur du logement. Dans une famille, une personne range les courses, une autre remplit la gamelle, une troisième descend les couvertures à la cave. Personne n’a la vue d’ensemble, et c’est ainsi que les croquettes échappent au grand tri. Avant notre venue, faites le tour ensemble : **chacun nomme ses réserves**, y compris le sachet de noix du bureau et l’écharpe restée dans un sac de sport.',
      'Il y a enfin la part du technicien, celle que l’on ne peut pas vous demander. Une larve nourrie quitte le paquet et part tisser son cocon **en hauteur**, à la jonction du mur et du plafond. Elle peut se loger derrière une plinthe de meuble ou dans un trou de vis. Nettoyer la planche ne l’atteint pas. Nous apportons l’aspirateur à embout fin, la vapeur sèche et, s’il le faut, un insecticide réservé aux fentes.',
      'La météo n’est d’aucune aide. Dans une pièce chauffée à une **vingtaine de degrés**, la mite alimentaire continue de donner des papillons en plein hiver, d’après Wikipédia. Son cycle dure en moyenne une cinquantaine de jours, mais il peut s’étirer jusqu’à trois cents. Attendre le printemps revient donc à laisser une ou plusieurs générations de plus s’installer dans les placards balbyniens.',
    ],
  },
  intervention: {
    titre: 'Votre part, notre part : un traitement anti-mites à Bobigny en quatre étapes',
    etapes: [
      { t: 'Vous signalez, nous chiffrons', x: 'Une photo de l’insecte ou du trou, votre quartier, le nombre de pièces concernées. En retour, vous recevez le nom de l’espèce et un prix : **dès 120 € TTC pour une pièce**, cuisine ou penderie, sur devis pour un logement complet ou un local ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Vous dégagez, nous inspectons', x: 'Sortez les denrées des placards et laissez-les sur la table, même celles qui vous semblent saines. Dans la chambre, libérez le sol le long des murs. Le technicien ouvre, retourne, éclaire, et remonte jusqu’à **la source** : un paquet, un tapis, un nid, une réserve d’animal.' },
      { t: 'Nous traitons, vous triez avec nous', x: 'Le tri se fait à deux : ce qui est souillé part, ce qui est sain attend en boîte fermée. Nous aspirons ensuite les fentes, passons la **vapeur sèche** sur les surfaces qui la supportent, réservons le **froid** aux textiles délicats. L’insecticide ciblé vient en dernier, sur les recoins vides, à l’écart des aliments, des vêtements et du lit.' },
      { t: 'Vous observez, nous répondons', x: 'Des **pièges à phéromones** restent en place comme témoins : ils captent des mâles et montrent si l’activité baisse. Vous les relevez, vous nous donnez le chiffre. S’il remonte, la **garantie 1 an** prévoit un nouveau passage si besoin. Une attestation est remise à qui doit la transmettre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Bobigny : cinq situations types et le rôle de chacun',
    cas: [
      { t: 'Une tour, trois cuisines, un seul coupable', x: 'Situation type : trois voisins voient des papillons et chacun soupçonne les deux autres. Celui dont le placard contient des fils de soie héberge le foyer. Nous proposons de contrôler les trois cuisines dans la foulée, puis de traiter celle qui en a besoin. Les deux autres ferment leurs denrées en bocaux.' },
      { t: 'Le logement remis avec des cocons', x: 'Imaginons un emménagement : les meubles de cuisine sont propres, mais de petits fourreaux blancs bordent le plafond. L’occupant photographie et écrit au bailleur avant de remplir les étagères. De notre côté, une cuisine vide se traite plus simplement, et l’attestation nomme l’espèce.' },
      { t: 'La salle de pause d’un service', x: 'Trois boîtes de thé, un paquet de sucre, des biscuits de l’an dernier : personne ne sait à qui ils sont. Cas type d’un foyer collectif. Un responsable vide l’armoire la veille, nous traitons une fois les bureaux fermés, puis une seule règle s’affiche : tout ce qui s’ouvre va en boîte.' },
      { t: 'Le tapis de la chambre et l’armoire qu’on ne bouge plus', x: 'Un tapis de laine se dégarnit au ras du mur. Dans ce cas type, l’occupant libère l’armoire, nous la déplaçons avec lui, et la bande de tapis cachée révèle les larves. Aspiration sur les deux faces, vapeur sèche si la fibre l’accepte, traitement des plinthes derrière le meuble.' },
      { t: 'Un pavillon, un garage, deux gamelles', x: 'La cuisine est irréprochable, les papillons reviennent tout de même. Imaginons que le sac de croquettes soit au garage, simplement roulé : le foyer est là, et le papillon entre par la porte de communication. On jette le sac, on aspire le coin, on traite les fissures, et la suite se stocke en bidon à joint.' },
    ],
  },
  quiPaie: {
    titre: 'Occupant, bailleur, syndic : qui paie contre les mites à Bobigny ?',
    paras: [
      'Commençons par le cas le plus simple. Les mites sont arrivées dans un paquet de semoule ou se sont nourries d’un manteau rangé trop longtemps : l’**occupant** prend le traitement à sa charge, qu’il soit locataire ou propriétaire. Le bailleur n’a pas de prise sur le contenu de vos placards.',
      'Le **bailleur** redevient concerné si le problème précède votre arrivée. L’article 6 de la loi du 6 juillet 1989 lui demande de louer un logement sans nuisibles ni parasites, et la fiche officielle sur le logement décent va dans le même sens. Il faut pouvoir le montrer : photos prises à l’état des lieux, message écrit, date. Notre attestation complète le dossier sans prendre parti.',
      'Pour un hall, une gaine, une cave commune ou un nid sous la toiture, adressez-vous au **syndic** ou au gestionnaire. La désinsectisation des parties communes peut ensuite figurer dans les charges récupérables auprès des locataires, d’après service-public.fr. Nous avons réuni les cas litigieux dans un article : [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon voisin de tour a des mites alimentaires : dois-je faire quelque chose ?', a: 'Oui, et tout de suite, même sans papillon chez vous. Mettez vos farines, votre riz et vos fruits secs en bocaux, puis regardez l’angle du plafond de la cuisine. Si tout est net, une surveillance vaut mieux qu’un traitement inutile.' },
    { q: 'Faut-il prévenir le gardien ou le bailleur quand on a des mites à Bobigny ?', a: 'Pour un placard infesté, ce n’est pas une obligation. Prévenez-les si plusieurs paliers sont touchés, si l’insecte semble venir d’une gaine ou d’un local commun, ou s’il était là à votre arrivée. Un message écrit avec photo évite les malentendus.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Bobigny ?', a: 'Il démarre à **120 € TTC pour une pièce**, cuisine ou penderie. Un appartement entier, un pavillon avec annexes ou un local d’activité se chiffrent sur devis, gratuitement, d’après vos photos. Le détail est sur notre page [prix du traitement des mites](/tarifs/mites).' },
    { q: 'J’habite sur la dalle Karl-Marx et je n’ai pas de cave : les mites des vêtements peuvent-elles s’installer ?', a: 'Oui. Elles n’ont besoin que d’un lainage laissé tranquille : une couverture en haut d’un placard, un manteau sous housse ouverte, le tapis sous le lit. L’absence de cave réduit simplement la liste des endroits à contrôler.' },
    { q: 'Mon pavillon du nord de Bobigny a un nid sous le toit : qui doit le retirer ?', a: 'Chez vous, c’est à vous de l’organiser, une fois le nid définitivement vide. Ses plumes peuvent nourrir des larves de mites des vêtements. Nous pouvons contrôler les combles s’ils sont accessibles, puis traiter autour.' },
    { q: 'Pouvez-vous traiter un bureau près de la préfecture après sa fermeture ?', a: 'Oui, le soir comme le week-end, sans supplément. Prévoyez une personne pour ouvrir, vider l’armoire à provisions et refermer. Pour une administration ou une entreprise, l’intervention fait l’objet d’un devis.' },
    { q: 'Un local d’activité des Vignes stocke des denrées : que risque-t-il avec des mites ?', a: 'De perdre des lots, et de se retrouver en défaut : le règlement européen n° 852/2004 impose de maîtriser les organismes nuisibles là où l’on manipule des denrées. Isolez le lot suspect, notez sa provenance, puis appelez-nous pour inspecter le bâtiment.' },
    { q: 'Je reprends un appartement à la Folie : que vérifier avant de ranger mes courses ?', a: 'Les trous d’étagères, le dessus des meubles hauts et le bord du plafond. Un petit fourreau de soie collé là-haut signifie qu’une larve s’y est transformée. Prenez la photo avant d’essuyer : elle vous servira auprès du propriétaire.' },
    { q: 'Que dois-je préparer avant la venue du technicien ?', a: 'Pour la cuisine, videz les placards concernés sur la table et ne jetez pas encore les paquets douteux, sauf s’ils grouillent : dans ce cas, un sac noué dehors. Pour la penderie, dégagez les plinthes et regroupez les lainages dans des sacs fermés.' },
    { q: 'Pourquoi écraser les papillons ne change-t-il rien ?', a: 'Parce qu’ils ont peut-être déjà pondu, et que leurs œufs sont dans la nourriture. Une seule femelle de mite alimentaire en laisse de **100 à 300**. Le travail utile consiste à sortir l’aliment infesté du logement, puis à traiter les cachettes des larves.' },
    { q: 'Quels aliments la mite de cuisine préfère-t-elle ?', a: 'Les farines grossières ont sa faveur, d’après l’université du Kentucky. Viennent aussi les fruits secs, le chocolat, le lait en poudre, la semoule, les pâtes, les légumes secs, le thé et les épices. Pensez aux aliments pour animaux, rangés ailleurs et donc oubliés. Plus de détails dans [notre guide des mites de cuisine](/blog/mites-alimentaires-cuisine).' },
    { q: 'Les larves de mites s’attaquent-elles au coton ou au synthétique ?', a: 'Leur menu, ce sont les matières animales : laine, soie, fourrure, plumes, feutre, cuir. Un vêtement taché de sueur les attire davantage qu’un vêtement propre. Si le trou est dans un drap en coton, cherchez une autre explication avant de payer un traitement.' },
    { q: 'Que faire d’un manteau troué auquel je tiens ?', a: 'Enfermez-le dans un sac étanche et envoyez-nous une photo. Selon l’étiquette, il ira au nettoyage à sec, au lavage à chaud ou au froid : au moins **deux semaines entre −18 et −20 °C**, durée conseillée par English Heritage pour les collections. Aucun insecticide ne sera appliqué dessus.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'On ne leur en connaît pas, et ni l’une ni l’autre ne pique. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes. En cas de gêne respiratoire ou de plaques, parlez-en à un médecin ; de notre côté, nous retirons la source.' },
    { q: 'Puis-je me contenter de pièges collants achetés en magasin ?', a: 'Non, car ils ne prennent que des **mâles**. Les femelles déjà fécondées pondent, les larves mangent, et le piège se remplit pendant que le foyer grossit. Entre nos mains, il a une autre fonction : vérifier qu’un traitement a porté ses fruits.' },
    { q: 'Les anciennes boules blanches de l’armoire de mes parents sont-elles utilisables ?', a: 'Laissez-les de côté. Le paradichlorobenzène qui composait certaines d’entre elles n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Le bois de cèdre, lui, est rarement efficace. Un lainage lavé puis enfermé est bien mieux protégé.' },
    { q: 'Un traitement sans insecticide est-il envisageable ?', a: 'Oui, quand le foyer est limité et accessible : tri, aspiration, vapeur sèche, froid pour les textiles. Si les larves se sont dispersées dans les fentes, nous proposons un produit ciblé, posé hors de portée des enfants et des animaux. Vous donnez votre accord avant.' },
    { q: 'Quand saurai-je si le traitement a réussi ?', a: 'Suivez deux signes : le nombre de papillons captés, qui doit baisser, et l’absence de larves neuves. Un papillon tardif peut sortir d’un cocon déjà formé. Si la baisse s’interrompt, appelez-nous pendant l’année de garantie.' },
    { q: 'Traitez-vous aussi les mites dans les communes voisines de Bobigny ?', a: 'Oui : [Drancy](/mites/drancy) au nord, [La Courneuve](/mites/la-courneuve) au nord-ouest, [Pantin](/mites/pantin) à l’ouest, [Romainville](/mites/romainville) et [Noisy-le-Sec](/mites/noisy-le-sec) au sud, [Bondy](/mites/bondy) à l’est. Toute la méthode est décrite sur notre page [traitement des mites](/services/mites).' },
    { q: 'Qui appeler pour se débarrasser des mites à Bobigny un dimanche ?', a: 'Nous, au **07 68 07 72 19**, ou par WhatsApp avec une photo. Le tarif du dimanche est celui de la semaine. Dites ce que vous avez déjà jeté ou lavé : cela évite de chercher un indice qui n’existe plus.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Bobigny', 'urbanisme, quartiers, habitat, canal de l’Ourcq, transports'),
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
      titre: 'Se débarrasser des mites à Bobigny (93000) : qui fait quoi, en 7 points',
      points: [
        '**Vous** : photographier l’insecte, ouvrir les paquets, isoler les lainages.',
        '**Nous** : nommer l’espèce, trouver la source, traiter les fentes et les cachettes.',
        '**Le bailleur ou le syndic** : les parties communes et les mites présentes avant votre arrivée.',
        '**Prix** : dès 120 € TTC pour une pièce, devis gratuit au-delà ([tarifs](/tarifs/mites)).',
        '**Outils** : aspiration, vapeur sèche, froid, insecticide ciblé, pièges de surveillance.',
        '**Limite claire** : aucun produit sur les aliments, les vêtements ou la literie.',
        '**Urgence** : réponse 7j/7, même prix le soir et le week-end, garantie 1 an.',
      ],
    },
    barometre: 'Aucun nombre de cette page n’est estimé par nous : population, taille des larves, pontes et températures viennent des sources indiquées en bas. Pour approfondir côté laine, voyez [origine, traitement et prévention des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous n’avez vu qu’une larve, sans papillon ? L’outil [identifier un nuisible](/identifier-nuisible) vous aide à éliminer les fausses pistes en quelques images avant de nous écrire.',
    methodes: {
      titre: 'Élimination des mites : ce que chaque méthode règle, et ce qu’elle laisse à faire',
      intro: 'Une méthode n’est jamais bonne ou mauvaise en soi. Chacune accomplit une tâche précise et en laisse une autre de côté ; c’est leur enchaînement qui compte.',
      items: [
        { t: 'Trier et aspirer', x: 'Règle l’essentiel : la nourriture des larves et les cocons visibles disparaissent. Laisse à faire : ce qui est enfoncé dans un joint ou derrière un meuble fixé.' },
        { t: 'Passer la vapeur sèche', x: 'Règle le cas des tablettes, des plinthes et des tapis qui supportent la chaleur. Laisse à faire : la protection des jours suivants, qu’elle n’assure pas.' },
        { t: 'Mettre au froid', x: 'Règle le sort des étoffes fragiles, sans lavage ni frottement. Laisse à faire : la penderie elle-même, qu’il faut traiter pendant que les vêtements sont absents.' },
        { t: 'Appliquer un insecticide ciblé', x: 'Règle les larves dispersées dans les interstices. Laisse à faire : le tri, qu’aucun produit ne remplace. Seul le technicien l’applique, sur des zones vidées.' },
        { t: 'Poser des pièges à phéromones', x: 'Règle une question, pas une infestation : reste-t-il des mâles en vol ? Laisse à faire : tout le travail d’élimination, déjà accompli par les étapes précédentes.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre équipe prend à sa charge à Bobigny',
      items: [
        { t: 'L’identification', x: 'Vous n’avez pas à devenir entomologiste : une photo, et vous savez à quelle mite vous avez affaire.' },
        { t: 'La recherche ingrate', x: 'Vis d’étagères, dessous de meubles, bords de tapis : ce sont nos genoux sur le carrelage, pas les vôtres.' },
        { t: 'Le dialogue avec l’immeuble', x: 'Notre attestation dit ce qui a été vu et traité, dans des mots qu’un bailleur ou un syndic peut utiliser.' },
        { t: 'Un prix annoncé avant', x: 'À partir de 120 € TTC pour une pièce ; vous l’acceptez ou non, sans déplacement préalable.' },
        { t: 'La discrétion', x: 'Un véhicule banalisé est possible sur demande, pour que votre palier n’en sache que ce que vous lui direz.' },
        { t: 'L’après', x: 'Un an de garantie, et un interlocuteur qui connaît déjà votre dossier si une larve reparaît.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Bobigny : votre liste, sans excès de zèle',
      faire: [
        'Prendre en photo **l’insecte et l’endroit**, de près puis de loin.',
        'Poser toutes les denrées ouvertes **sur la table**, réserves d’animaux comprises.',
        'Nouer dans un sac le paquet **manifestement infesté** et le descendre.',
        'Mettre les lainages troués **à part**, dans un sac étanche.',
        'Demander au **palier** si d’autres ont vu des papillons.',
      ],
      eviter: [
        'Vaporiser un aérosol **au-dessus des aliments**.',
        'Tout jeter **avant la photo** : la preuve part avec la poubelle.',
        'Prêter ou donner un lainage venu d’une **armoire infestée**.',
        'Remettre les provisions sur une étagère **seulement essuyée**.',
        'Accuser un voisin **sans avoir ouvert ses propres paquets**.',
      ],
      note: 'Vos trous n’ont ni soie ni papillon alentour ? L’autre suspect a son article : [reconnaître et traiter l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Trois éléments fixent le prix à Bobigny : l’espèce, le nombre de pièces à traiter et l’état des lieux que vous nous décrivez. Le reste, comme l’heure ou le jour de l’intervention, n’entre pas dans le calcul.',
    garantie: {
      titre: 'Garantie 1 an : ce qui nous revient, ce qui dépend de vous',
      paras: [
        'Notre part : si l’activité reprend dans les pièces traitées au cours de l’année, nous reprenons l’inspection là où elle s’était arrêtée et nous traitons à nouveau si besoin. Vous n’avez pas à démontrer d’où viennent les larves, seulement à nous montrer ce que vous voyez.',
        'La vôtre : garder les denrées ouvertes en boîtes hermétiques, laver les lainages avant de les ranger, signaler vite une capture inhabituelle. Un ou deux papillons dans les premières semaines peuvent provenir de cocons antérieurs au traitement ; une petite larve vive dans un paquet neuf mérite, elle, un appel.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux, entrepôts : les mites chez les professionnels de Bobigny',
      intro: 'Dans une entreprise, la difficulté tient moins à l’insecte qu’à l’organisation. Voici qui associer selon le métier, avant de demander un devis sur notre page [professionnels](/professionnels).',
      items: [
        { t: 'Restauration', x: 'Associez le chef et la personne qui réceptionne les livraisons. Nous contrôlons les réserves sèches, nous traitons hors service et nous laissons un écrit pour le contrôle d’hygiène.' },
        { t: 'Commerces alimentaires', x: 'Le responsable de rayon connaît les rotations lentes : c’est là que nous regardons d’abord. Les lots suspects sont écartés avant tout traitement du local.' },
        { t: 'Bureaux et services', x: 'Une personne vide l’armoire commune, une autre ouvre la porte le soir. Nous traitons la cuisine d’étage et, si besoin, la moquette de laine ou les sièges garnis.' },
        { t: 'Hébergements', x: 'La lingerie et les couvertures de laine se vérifient avec l’équipe d’entretien. Vapeur sèche entre deux occupations, puis surveillance par pièges.' },
      ],
    },
    prevention: {
      titre: 'Une fois les mites parties : cinq tâches à se répartir à la maison',
      items: [
        { t: 'Celui qui range les courses', x: 'Transvase farine, semoule et riz dans des bocaux à joint, et note la date d’ouverture.' },
        { t: 'Celui qui nourrit l’animal', x: 'Ferme le bidon de croquettes ou de graines après chaque ration, et le vide avant de le remplir.' },
        { t: 'Celui qui fait la lessive', x: 'Lave ou fait nettoyer les lainages portés avant leur mise au repos, puis les enferme.' },
        { t: 'Celui qui passe l’aspirateur', x: 'Soulève le bord des tapis et tire le canapé de temps à autre : la larve déteste être dérangée.' },
        { t: 'Celui qui jette', x: 'Se débarrasse des bouquets d’épis poussiéreux et des paquets dont plus personne ne sait l’âge.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Bobigny : qui appeler, que dire',
      paras: [
        'Des larves découvertes dans le repas d’un enfant, une réserve à livrer, un vêtement de cérémonie troué : ces cas passent en **urgence**. Composez le **07 68 07 72 19**, tous les jours, en soirée aussi. Trois phrases suffisent : ce que vous avez vu, dans quelle pièce, depuis quand.',
        'Un **exterminateur** vous indique ce qu’il faut isoler dès maintenant, annonce le prix du traitement et convient d’un passage avec vous. En attendant, évitez de tout nettoyer : les indices en place nous mènent plus vite au foyer.',
      ],
    },
    mairieNote: 'La **mairie de Bobigny** n’envoie pas de technicien pour les mites d’un appartement : c’est l’affaire de l’**occupant**, du **bailleur** ou du **syndic**. Vous pouvez en revanche contacter le service municipal d’hygiène si un logement insalubre, laissé sans soin, alimente les insectes de tout un immeuble.',
  },
}

export default fiche
