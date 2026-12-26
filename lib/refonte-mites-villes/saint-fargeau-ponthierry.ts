// Mites à Saint-Fargeau-Ponthierry (25/12/2026). Angle : le motif et le raccord. Dans la ville d’une ancienne usine de papiers peints, une trace isolée est une tache, une trace qui se répète est un motif ; et les mites logent dans les raccords, là où deux matériaux se rejoignent.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/saint-fargeau-ponthierry.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77407', 'Saint-Fargeau-Ponthierry')
const INSEE = { label: 'Insee, dossier complet, Saint-Fargeau-Ponthierry (77407) : logements par type, époque de construction, nombre de pièces, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77407' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur un papier peint, une tache n’arrive qu’une fois, alors qu’un motif revient à intervalle régulier. Les mites laissent elles aussi un motif : toujours la même heure, la même étagère, le même bord de tapis. À Saint-Fargeau-Ponthierry, où une grande usine a longtemps imprimé des papiers peints, nous lisons ce qui se répète, puis nous traitons les raccords.',
  societe: {
    titre: 'Société de désinsectisation à Saint-Fargeau-Ponthierry (77310) : lire le motif des mites, traiter le raccord',
    paras: [
      'Un papillon un soir de juin peut venir de n’importe où. Un papillon chaque soir au-dessus du même placard dessine quelque chose. C’est cette répétition que notre **société de désinsectisation** vous demande de décrire. Elle indique l’espèce, la pièce, parfois l’étagère, avant même que nous ayons ouvert un paquet. La **mite alimentaire** répète son vol autour des provisions ; la **mite des vêtements** répète ses trous sur un col, une couture, une lisière.',
      'Vient ensuite le raccord, ce mot de tapissier pour la ligne où deux bandes se touchent. Un logement en est plein : plinthe et parquet, étagère et montant, mur et plafond, tapis et canapé. Les larves aiment ces lignes, parce que rien n’y passe, ni l’éponge ni le pied. Des maisons en meulière de Ponthierry aux résidences récentes, les **15 724 Ferréopontains** (Insee) ont des murs très différents, mais tous ont des jonctions.',
      'Sept jours sur sept, l’autoroute A6 amène nos techniciens **Certibiocide** depuis Saint-Maurice. Un motif peut aussi désigner un autre visiteur. Des crottes alignées le long d’une plinthe évoquent un rongeur, dont parle la page [dératisation à Saint-Fargeau-Ponthierry](/deratisation/saint-fargeau-ponthierry). Des piqûres en ligne sur la peau font penser aux [punaises de lit à Saint-Fargeau-Ponthierry](/punaises-de-lit/saint-fargeau-ponthierry).',
    ],
  },
  chiffres: [
    { valeur: '51,4 %', texte: 'des logements de la commune sont des maisons, 48,1 % des appartements. Presque deux moitiés égales, donc deux façons de chercher les raccords.', source: INSEE },
    { valeur: '28,5 %', texte: 'des résidences principales ont été construites entre 2006 et 2020. Un mur neuf a des joints, lui aussi, et une plinthe rapportée garde un vide derrière elle.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'avant l’éclosion des œufs de mite alimentaire : des papillons vus à quelques semaines d’écart peuvent appartenir au même motif.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ, la température la plus favorable aux larves de la mite des vêtements. Un raccord de plinthe près d’un radiateur mérite donc un examen.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Saint-Fargeau-Ponthierry : le motif à repérer, d’un hameau à l’autre',
    intro: 'La commune réunit un village, un bourg industriel et plusieurs hameaux, entre la **Seine** et les terres cultivées. À chaque bâti ses jonctions, et la répétition qui les trahit.',
    zones: [
      {
        nom: 'L’ancienne usine et les cités ouvrières',
        texte: 'Le bâtiment aux grandes baies où l’on fabriquait des **papiers peints** est aujourd’hui un centre culturel, **Les 26 couleurs**. Autour, des maisons accolées ont été bâties pour les ouvriers entre 1913 et 1920. Quand des murs se touchent, une même trace peut apparaître des deux côtés. Si votre voisin voit des papillons aux mêmes heures que vous, dites-le-nous : nous comparons les deux cuisines avant de parler de traitement.',
        photo: photoVille('saint-fargeau-ponthierry', '26-couleurs.jpg', 'L’ancienne usine de papiers peints de Ponthierry, devenue le centre culturel Les 26 couleurs', '**Les 26 couleurs**, ancienne usine de papiers peints : les mites laissent elles aussi un motif, qui se répète au même endroit.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Fargeau-Ponthierry-Usine_Leroy-IMG_4283.jpg'),
      },
      {
        nom: 'Les maisons de ville en meulière',
        texte: 'Façade de pierre, étage, petite cour : ces maisons peuvent avoir un escalier de bois, donc une longue suite de raccords entre marches et contremarches. S’il est couvert d’une moquette ou d’un tapis de laine, regardez le creux de chaque marche. Des fils blancs ou une zone rase qui revient de degré en degré forment un motif très parlant. Le centre de la marche, où l’on pose le pied, n’intéresse pas les larves.',
        photo: photoVille('saint-fargeau-ponthierry', 'meulieres.jpg', 'Une maison de ville en pierre de meulière à Saint-Fargeau-Ponthierry', 'Une **maison en meulière** : sur un tapis d’escalier en laine, les larves de mites mangent le creux des marches, pas le milieu.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Fargeau-Ponthierry_Maison_234.jpg'),
      },
      {
        nom: 'Le vieux Saint-Fargeau, Tilly et Jonville',
        texte: 'Le village et ses hameaux gardent des maisons rurales aux murs peu droits. Un meuble n’y touche pas toujours le mur, et l’on bouche parfois l’espace avec un tasseau ou un joint. Derrière, un sachet de graines a pu glisser. Le motif typique serait celui des larves qui montent, toujours au même angle. Suivez leur ligne vers le bas : le premier interstice rencontré est notre premier arrêt.',
      },
      {
        nom: 'La gare de Ponthierry-Pringy et les résidences',
        texte: 'Deux gares du **RER D** desservent la commune. Aux alentours, des immeubles comme ceux du Mail ou de l’Orangerie. Dans un appartement, les raccords les plus utiles à contrôler sont ceux de la cuisine équipée : jonction du plan de travail, dessous des caissons, silicone fendu. Le motif se lit sur le mur, au-dessus des meubles hauts, là où pendent les cocons.',
        photo: photoVille('saint-fargeau-ponthierry', 'gare.jpg', 'Les quais de la gare de Ponthierry-Pringy sur le RER D', 'La **gare de Ponthierry-Pringy** : dans les appartements voisins, les mites de cuisine se logent entre les caissons et le mur.', 'poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ponthierry-Pringy_IMG_1417.JPG'),
      },
      {
        nom: 'Les bords de Seine et de l’École',
        texte: 'Un seul pont franchit le fleuve entre Corbeil-Essonnes et Melun, et il est ici. La rivière **École** rejoint la Seine un peu en amont. L’eau n’attire pas les mites, mais une maison de rive possède parfois un abri à bateau ou une remise. Coussins de laine, gilets doublés, graines pour les canards : si la même couture s’abîme chaque année, le raccord à inspecter est celui du coffre où l’on range tout cela.',
        photo: photoVille('saint-fargeau-ponthierry', 'seine-pont.jpg', 'La Seine et ses rives boisées vues depuis le pont de Saint-Fargeau-Ponthierry', 'La **Seine à Saint-Fargeau-Ponthierry** : dans une remise au bord de l’eau, coussins et couvertures de laine peuvent nourrir des mites.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Saint-Fargeau-Ponthierry-IMG_4288.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre motifs pour reconnaître les mites à Saint-Fargeau-Ponthierry',
    intro: 'Couleur, taille, place, répétition : regardez dans cet ordre. Deux de ces images montrent la même espèce, vivante puis morte, afin que vous puissiez la reconnaître dans les deux cas.',
    items: [
      {
        nom: 'Une aile imprimée en deux tons',
        texte: 'La base est gris pâle, l’extrémité tire sur le cuivre. Ce dessin ne varie guère d’un individu à l’autre, ce qui en fait un bon signe pour la **mite alimentaire**. Son motif de comportement est aussi net : elle tourne le soir autour d’un même meuble. Si un second insecte identique s’y pose le lendemain, ouvrez le meuble.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et son dessin à deux tons, toujours le même d’un insecte à l’autre.' },
      },
      {
        nom: 'Le même dessin, délavé',
        texte: 'Un papillon mort depuis des semaines perd ses écailles, mais la frontière entre les deux couleurs demeure. Comptez-les : un cadavre par rail de placard, c’est une série. Entre les rayons, vous pourriez voir une **toile légère sur la farine** ou une larve ivoire à reflets roses, longue de 12 à 14 mm, partie chercher un coin haut.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : plusieurs cadavres alignés dans un rail forment déjà une série à prendre au sérieux.' },
      },
      {
        nom: 'Une aile unie, dorée, sans dessin',
        texte: 'Aucun motif sur l’aile, et c’est justement ce qui la distingue. La **mite des vêtements**, longue de 7 à 10 mm, brille comme une paille et évite la lumière. L’adulte n’avale rien. La répétition à chercher n’est pas son vol, que vous verrez à peine, mais les fourreaux que ses larves fixent le long des coutures.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, d’un doré uni : l’absence de dessin sur l’aile la sépare de la mite de cuisine.' },
      },
      {
        nom: 'Une usure qui suit la couture',
        texte: 'Un accroc est placé au hasard. L’attaque des larves suit une ligne : le pli du col, le bord du revers, l’ourlet. Autour, des **grains de la teinte de l’étoffe** et de la soie. Si le tissu montre des mues couvertes de poils et aucun fil, la ligne appartient plutôt à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué par des mites** : les dommages suivent les plis et les coutures au lieu d’être dispersés.' },
      },
    ],
  },
  local: {
    titre: 'Le motif des mites dans un logement de Saint-Fargeau-Ponthierry : ce qui se répète, et pourquoi',
    paras: [
      '**La même heure.** En fin de journée, quand la lampe de la cuisine s’allume, le papillon se voit mieux. S’il en vole un chaque soir, ce n’est sans doute pas toujours le même : d’autres sortent de leurs cocons. Dans un logement chauffé à une vingtaine de degrés, la reproduction ne s’arrête pas en hiver. Une série qui traverse décembre et janvier parle donc d’un foyer intérieur, et non d’insectes entrés par la fenêtre.',
      '**La même hauteur.** Les larves de la mite alimentaire quittent leur aliment et montent. Vous trouvez alors des cocons à la jonction du mur et du plafond, parfois derrière un cadre ou une tringle. Les essuyer efface le dessin, pas la cause. Descendez d’une ligne : placard haut, plan de travail, tiroir. Quelque part sur cette verticale, une farine, un sachet de noix ou un paquet de croquettes alimente la série.',
      '**La même couture.** Trois pulls troués au même endroit intriguent. Un humain use ses coudes ; les larves préfèrent les zones marquées par la sueur et les plis serrés. Des vêtements empilés de la même façon exposent la même partie. Changer la pile de sens ne protège rien. Laver, chauffer ou mettre au froid les pièces atteintes, puis traiter le raccord entre le fond de l’armoire et la plinthe, voilà ce qui rompt la série.',
      '**Le même mois.** Un retour annuel n’a rien de mystérieux. Une couette de plumes sortie à l’automne, une boîte de fruits secs rouverte aux fêtes, un tapis déroulé au salon pour l’hiver : l’objet revient, l’insecte avec lui. Le cycle de la mite des vêtements pouvant s’étirer jusqu’à deux ans, une infestation discrète peut sauter une saison et réapparaître. Notez le mois et l’objet sorti ce jour-là.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Saint-Fargeau-Ponthierry (77310) : décoller, nettoyer, raccorder, surveiller',
    etapes: [
      { t: 'Nous vous faisons décrire la répétition', x: 'Heure, place, nombre de jours, et une photo. L’espèce est identifiée, puis le montant est annoncé : **120 € TTC au départ** pour une cuisine ou une penderie, sur devis gratuit pour plusieurs pièces ou une activité professionnelle ([prix du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Nous suivons la ligne jusqu’à la source', x: 'Sur place, le technicien part du point où le motif est le plus dense. Il ouvre les denrées, soulève les tapis, passe une lame fine dans les jonctions et regarde ce qu’elle ramène : poudre, soie, crottes, cocon.' },
      { t: 'Nous traitons les raccords', x: 'L’**aspirateur** vide la jonction. La **vapeur sèche** y envoie de la chaleur quand le support l’accepte. L’**insecticide professionnel** se glisse dans la fente si des larves restent hors d’atteinte. Le **froid** s’occupe des lainages fins. Vos aliments, vos habits et vos draps ne reçoivent aucun produit.' },
      { t: 'Nous vérifions que la série s’arrête', x: 'Des **pièges à phéromones** notent le passage des mâles. L’attestation et les conseils de rangement vous restent. La garantie dure **un an**, et si besoin, un nouveau passage est prévu.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Saint-Fargeau-Ponthierry (77310) : cinq motifs expliqués, situations types',
    cas: [
      { t: 'Un papillon tous les soirs à la même place', x: 'Situation type : l’insecte se pose au-dessus du lave-vaisselle. La cuisine est rangée, les farines sont neuves. Le raccord entre deux caissons cache un reste de chapelure. Nous aspirons, nous passons la vapeur, puis un traitement ciblé atteint la fente. La série s’interrompt avec les derniers cocons.' },
      { t: 'Des trous alignés sur trois pulls', x: 'Imaginons trois cachemires percés sous le bras droit. Ils étaient pliés l’un sur l’autre, contre le fond du meuble. Des larves vivaient dans la feuillure. Les pulls partent au froid dans des sacs fermés, l’armoire est tirée du mur, la feuillure et la plinthe sont traitées.' },
      { t: 'L’escalier qui se dégarnit', x: 'Prenons une maison en meulière avec un chemin de laine. Dans le creux de six marches, les fibres disparaissent. Les tringles se démontent, le tapis se retourne et s’aspire, la vapeur est essayée sur un coin. Si la trame est trop faible, nous vous le disons, et seul le bois est traité.' },
      { t: 'Les cocons derrière le miroir', x: 'Supposons un couloir sans nourriture, où des cocons s’alignent au dos d’un miroir. Le cellier voisin contient des croquettes. Les larves ont traversé pour trouver une surface en hauteur. Les croquettes sont jetées, le miroir est décroché et nettoyé, les angles du couloir sont aspirés.' },
      { t: 'Une salle municipale et ses rideaux', x: 'Cas imaginé d’un local où l’on range costumes, tapis de jeu et goûters. Deux dessins se superposent, l’un autour des paquets, l’autre au pied des rideaux de laine. Nous les lisons séparément et proposons un devis unique, avec des horaires qui laissent la salle disponible.' },
    ],
  },
  quiPaie: {
    titre: 'Qui règle le traitement des mites à Saint-Fargeau-Ponthierry ? Tout dépend du début de la série',
    paras: [
      'Si la série commence **après votre installation**, avec un achat, un tapis ou un vêtement à vous, le traitement vous revient. Dans une maison, le propriétaire occupant s’en charge ; dans un logement loué, le locataire, puisque ses provisions et ses lainages sont en cause.',
      'Si elle commence **le jour de votre arrivée**, l’article 6 de la **loi du 6 juillet 1989** joue en votre faveur : le bailleur remet un logement sans infestation de nuisibles ou de parasites. La définition du logement décent, présentée par Service-public.fr, le confirme. Datez vos images, conservez un cocon dans une boîte et envoyez un courrier.',
      'Si elle touche **plusieurs logements ou un espace commun**, parlez-en au syndic ou au gestionnaire. Une désinsectisation des parties communes se répartit dans les charges et peut être récupérée auprès des locataires. Des cas concrets figurent dans [location, copropriété et nuisibles : le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien de papillons faut-il voir pour parler d’une infestation ?', a: 'Il n’existe pas de seuil. Un seul peut être entré par hasard. Deux ou trois au même endroit, sur plusieurs jours, font un motif. À ce stade, ouvrez les aliments proches et envoyez-nous une photo.' },
    { q: 'Quel est le coût d’un traitement à Saint-Fargeau-Ponthierry ?', a: 'Il commence à **120 € TTC** pour une pièce. Si la série s’étend à l’escalier, aux chambres et au cellier, un devis gratuit précise le montant total avant que vous décidiez.' },
    { q: 'Des mites peuvent-elles vivre derrière du papier peint ?', a: 'Une larve de mite alimentaire peut chercher un abri dans un lé décollé pour y tisser son cocon. Le papier ne la nourrit pas. La source est ailleurs, dans une denrée. Recoller le lé sans la chercher ne changerait rien.' },
    { q: 'L’ancienne usine de papiers peints a-t-elle un rapport avec les mites du bourg ?', a: 'Rien ne permet de l’affirmer, et le papier n’est l’aliment d’aucune des deux espèces dont nous parlons ici. Votre cuisine et votre penderie donneront une réponse plus sûre que l’histoire industrielle.' },
    { q: 'Mon tapis d’escalier en meulière s’use dans les creux : mites ou passage ?', a: 'Le passage use le milieu et le nez de la marche. Une usure dans le creux, avec des fils ou de petits grains colorés, fait penser aux larves. Photographiez deux marches de suite, bien éclairées.' },
    { q: 'Je vis dans un hameau, entouré de champs : les mites de cuisine viennent-elles des cultures ?', a: 'Non, pas de cette façon. Elles se développent dans des aliments stockés. Du grain gardé dans une grange ou un sac de graines pour les oiseaux peut en revanche devenir une source, à contrôler comme un placard.' },
    { q: 'Pourquoi des cocons apparaissent-ils toujours dans le même angle du plafond ?', a: 'Parce que les larves partent du même aliment et suivent le chemin le plus simple. Aspirez l’angle, puis cherchez en dessous. Tant que le paquet reste en place, le coin se garnira de nouveau.' },
    { q: 'Mes voisins de la même rangée ont aussi des papillons : que faire ?', a: 'Comparez les dates et les aliments touchés. Des achats identiques peuvent l’expliquer. Dans des maisons accolées ou un immeuble, l’idéal est de contrôler les deux logements à la même période, pour qu’une cuisine traitée ne soit pas repeuplée par l’autre.' },
    { q: 'Faut-il refaire les joints de cuisine après le traitement ?', a: 'C’est une bonne mesure, une fois la fente vidée et traitée. Un joint posé avant enferme la nourriture et les cocons. Attendez l’accord du technicien, puis raccordez proprement.' },
    { q: 'Pourquoi mes pulls sont-ils troués toujours au même endroit ?', a: 'Les larves choisissent les zones pliées et celles qui gardent un peu de transpiration. Une pile rangée des années dans le même sens expose donc la même partie. Lavez avant de ranger, et portez vos lainages régulièrement.' },
    { q: 'Les mites reviennent chaque automne : est-ce une nouvelle invasion ?', a: 'Pas nécessairement. Pensez à ce que vous ressortez alors : couette, tapis, manteaux, fruits secs. L’un de ces objets peut héberger des larves depuis le printemps. Contrôlez-le avant qu’il ne rejoigne la chambre ou la cuisine.' },
    { q: 'Le motif s’arrête quelques semaines puis reprend : que comprendre ?', a: 'Une génération s’achève, une autre grandit à l’abri. Pour la mite alimentaire, le cycle tourne autour de cinquante jours, avec de grands écarts selon la chaleur. Une pause n’est pas une guérison, tant que la source n’a pas été trouvée.' },
    { q: 'Ces insectes peuvent-ils nous rendre malades ?', a: 'Aucune maladie connue n’est transmise par les mites, et elles ne piquent pas. Une allergie à la mite des vêtements reste possible. Jetez tout aliment souillé, et parlez à un médecin si des symptômes vous inquiètent.' },
    { q: 'Un diffuseur d’odeur ou du cèdre peuvent-ils casser la série ?', a: 'Non. L’université du Kentucky juge le cèdre rarement efficace. Les larves restent dans leur fourreau et continuent de manger. Seuls le retrait de la source et le soin des textiles y mettent fin.' },
    { q: 'J’ai retrouvé des boules blanches dans l’armoire de mes parents : utiles ou pas ?', a: 'Laissez-les de côté. Le paradichlorobenzène de certaines boules anciennes n’a plus sa place comme biocide dans l’Union européenne depuis 2008. Un nettoyage des tissus et des raccords rend un bien meilleur service.' },
    { q: 'Peut-on sauver une étole en soie trouée ?', a: 'On peut arrêter les larves : au moins deux semaines entre −18 et −20 °C, dans un sac étanche. Le trou, lui, demande une couturière. Ne reposez pas l’étole dans le même tiroir avant qu’il ait été nettoyé.' },
    { q: 'Comment se passe un traitement avec un bébé ou un chat à la maison ?', a: 'Nous privilégions l’aspiration, la vapeur et le froid quand ils conviennent. Si un insecticide est nécessaire, il se limite aux fentes, et la pièce reste fermée le temps que le technicien indique. Signalez-nous l’animal ou l’enfant dès l’appel.' },
    { q: 'Combien de pièges installer ?', a: 'Un ou deux, placés par le technicien. Ils capturent les mâles et montrent si la série continue. En ajouter dix ne supprimerait ni les œufs ni les larves.' },
    { q: 'Venez-vous aussi dans les communes proches, comme Pringy ou Seine-Port ?', a: 'Oui, de part et d’autre du pont et dans tout le sud de la Seine-et-Marne. La page [traitement contre les mites](/services/mites) décrit la méthode et rassemble les villes déjà présentées.' },
    { q: 'Que faut-il préparer avant de vous appeler ?', a: 'Trois informations : où, à quelle heure, depuis combien de jours. Ajoutez une photo de l’insecte et une autre de la jonction ou du tissu touché. WhatsApp et téléphone au **07 68 07 72 19**, devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Saint-Fargeau-Ponthierry', 'hameaux, ancienne usine de papiers peints, gares du RER D, Seine et École'),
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
      titre: 'Se débarrasser des mites à Saint-Fargeau-Ponthierry (77310) : sept repères pour lire et arrêter la série',
      points: [
        '**Une trace seule** est une tache ; plusieurs au même endroit forment un motif.',
        '**Les jonctions** (plinthe, caisson, plafond, lisière) sont les premières à ouvrir.',
        '**Effacer les cocons** ne suffit pas, il faut retrouver l’aliment ou la laine.',
        '**Farines, noix, croquettes** d’un côté ; **laine, soie, plume, cuir** de l’autre.',
        '**Tarif d’entrée** de 120 € TTC pour une pièce, davantage de pièces sur devis ([grille tarifaire](/tarifs/mites)).',
        '**Aucune pulvérisation** sur le linge, le lit ou les provisions.',
        '**Même tarif** le soir et le week-end, y compris pour une urgence ; garantie d’un an.',
      ],
    },
    barometre: 'Nous ne donnons que des mesures vérifiables : logements selon l’Insee, biologie des insectes selon des universités et des encyclopédies, froid selon un organisme du patrimoine. Tout est référencé en fin de FAQ. Pour creuser la question des lainages, lisez [mites des vêtements : origine, traitement, prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Le dessin des ailes ne vous dit rien ? Notre outil [reconnaître un nuisible](/identifier-nuisible) montre d’autres insectes de la maison, et l’article [comment distinguer les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les place côte à côte.',
    methodes: {
      titre: 'Élimination des mites : cinq techniques pour intervenir sur un raccord à Saint-Fargeau-Ponthierry',
      intro: 'Une jonction se nettoie, se chauffe, se protège ou se surveille. Aucune technique ne fait tout. Le technicien choisit d’après la largeur de la fente, la matière et ce qui se trouve à côté.',
      items: [
        { t: 'L’embout plat', x: 'Il descend entre la plinthe et le parquet, sous la lisière du tapis, dans la feuillure de l’armoire. Il retire ce que l’on voit et ce que l’on ne voit pas. Aucun autre traitement ne commence sans lui.' },
        { t: 'La buse de vapeur', x: 'Une chaleur brève, dirigée, sans résidu. Elle convient à un joint de carrelage, un bois sain, un tapis solide. Sur un enduit friable ou un papier peint, elle décollerait plus qu’elle ne traiterait, et nous l’évitons.' },
        { t: 'Le sac au froid', x: 'Pour l’étoffe que l’on ne peut ni laver ni chauffer. Fermé, daté, il reste au congélateur le temps demandé, puis revient doucement à la température de la chambre avant ouverture.' },
        { t: 'Le produit dans la ligne', x: 'Un insecticide réservé aux professionnels, posé le long de la jonction et nulle part ailleurs. Il sert quand l’infestation a gagné des vides que l’on ne peut pas ouvrir.' },
        { t: 'La plaque de contrôle', x: 'Collante et parfumée d’une phéromone, elle ne retient que des mâles. Lue à date fixe, elle dit si le motif continue. Elle accompagne le traitement et ne le remplace pas.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler notre société de désinsectisation pour des mites à Saint-Fargeau-Ponthierry',
      items: [
        { t: 'L’habitude des séries', x: 'Nous savons quelles questions poser pour passer d’un papillon à une source.' },
        { t: 'Le tarif connu d’emblée', x: 'Vos photos suffisent pour l’annoncer, et il ne change pas selon l’heure.' },
        { t: 'Le respect des vieux murs', x: 'Meulière, enduit, papier ancien : la méthode s’adapte au support, avec un essai avant de généraliser.' },
        { t: 'Le choix laissé ouvert', x: 'Sans insecticide si la situation le permet, avec si elle l’exige. Vous savez pourquoi.' },
        { t: 'La discrétion', x: 'Véhicule sans inscription, sur simple demande.' },
        { t: 'Un écrit utile', x: 'L’attestation nomme l’espèce et les endroits traités. Elle sert face à un bailleur, à un syndic ou à un contrôleur.' },
      ],
    },
    attente: {
      titre: 'Avant la visite à Saint-Fargeau-Ponthierry : conserver le motif, préparer l’accès',
      faire: [
        'Photographier les traces **toutes ensemble**, puis une par une.',
        'Noter pendant quelques jours **l’heure et l’endroit** des vols.',
        'Enfermer les paquets **au-dessous des cocons** dans un sac.',
        'Décoller le meuble du mur de **quelques centimètres**, s’il est léger.',
        'Mettre à part les vêtements troués **au même endroit**.',
      ],
      eviter: [
        'Lessiver le plafond **avant** d’avoir fait une image.',
        'Recouvrir une fente de **peinture** ou de silicone.',
        'Vaporiser au hasard un **produit acheté** le long des plinthes.',
        'Tourner le tapis pour **cacher** la partie rongée.',
        'Remettre les pulls **dans la même pile**.',
      ],
      note: 'Pas de soie, mais une série de petites dépouilles poilues sous le tapis ? Regardez du côté de [l’anthrène, origine et traitement](/blog/anthrenes-origine-traitement), qui suit d’autres habitudes.',
    },
    tarifsIntro: 'Longueur des jonctions, nombre de pièces, fragilité des tissus : voilà ce qui fait le prix à Saint-Fargeau-Ponthierry. Nous vous le communiquons avant le déplacement, avec la méthode que nous envisageons.',
    garantie: {
      titre: 'Si le motif réapparaît à Saint-Fargeau-Ponthierry : une garantie d’un an contre les mites',
      paras: [
        'Dans les premières semaines, une ou deux sorties isolées peuvent encore se produire, issues de cocons antérieurs au traitement. Elles s’espacent. Si au contraire elles s’accordent à nouveau sur une heure et un lieu, téléphonez-nous.',
        'Nous relisons alors la série avec vous et nous contrôlons les raccords voisins de ceux déjà ouverts. **Un an** durant, un nouveau passage a lieu si besoin. Il porte sur la cause, non sur les seuls insectes visibles.',
      ],
    },
    pros: {
      titre: 'Professionnels de Saint-Fargeau-Ponthierry : repérer un motif de mites dans un stock ou une salle',
      intro: 'Le long de l’ancienne nationale 7 comme près des gares, un commerce voit défiler des livraisons. Une série de colis touchés en dit plus qu’un colis seul.',
      items: [
        { t: 'Boulangeries et traiteurs', x: 'Fentes du fournil, pieds de pétrin, étagères de farine : un traitement en dehors de la production, et une attestation pour vos obligations d’hygiène (règlement (CE) n° 852/2004).' },
        { t: 'Magasins et animaleries', x: 'Croquettes, graines et friandises se vérifient lot par lot. Si le même fournisseur ou la même palette revient, vous saurez quoi lui signaler.' },
        { t: 'Lieux culturels', x: 'Tentures, tapis de scène et costumes : inspection des coutures et des ourlets, puis froid, vapeur ou nettoyage à sec selon le tissu.' },
        { t: 'Gestionnaires d’immeubles', x: 'Trois signalements dans la même cage d’escalier méritent une visite commune. Le devis couvre logements et communs ; plus d’informations côté [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Rompre la répétition : cinq habitudes après le traitement des mites',
      items: [
        { t: 'Varier la pile', x: 'Dépliez, aérez, portez vos lainages à tour de rôle. Un vêtement qui sert est rarement attaqué.' },
        { t: 'Fermer les jonctions propres', x: 'Une fente vidée peut être rejointoyée. Moins de creux, moins d’abris.' },
        { t: 'Transvaser au retour des courses', x: 'Farine, semoule, noix, croquettes : boîte rigide, couvercle à joint.' },
        { t: 'Suivre la lisière à l’aspirateur', x: 'Le centre du tapis se salit, le bord s’infeste. Passez l’embout sous la bordure et derrière les pieds de meuble.' },
        { t: 'Tenir une date', x: 'Une vérification à l’entrée de l’hiver et une autre au printemps, quand vous échangez les vêtements, repèrent une série à son début.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Saint-Fargeau-Ponthierry (77310) : quand la répétition s’emballe',
      paras: [
        'Dix papillons dans la soirée, des larves sur le mur du salon, un tapis ancien qui perd son bord : n’attendez pas que le dessin soit complet. En **urgence** comme sur rendez-vous, nous répondons tous les jours, soirées et jours fériés compris, sans majoration.',
        'Composez le **07 68 07 72 19** ou envoyez une image sur WhatsApp. L’**exterminateur de mites** de notre équipe vous dit quoi enfermer d’abord, vous indique le tarif et fixe avec vous une date de passage.',
      ],
    },
    mairieNote: 'La **mairie** de Saint-Fargeau-Ponthierry n’a pas à traiter les mites d’un particulier. Le **propriétaire**, le **syndic** ou vous-même restez aux commandes. Un bâtiment vide où pourrissent des denrées, ou un logement insalubre, peut lui être signalé.',
  },
}

export default fiche
