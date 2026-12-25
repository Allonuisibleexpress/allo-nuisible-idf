// Mites à Herblay-sur-Seine (25/12/2026). Angle : le manteau et le cabas. La ville a une rue des Froids-Manteaux et une halle de marché : on suit deux objets, le manteau de laine de la patère à la housse, le cabas de la halle au bocal, et l’on repère à quelle étape les mites montent à bord.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/herblay-sur-seine.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95306', 'Herblay-sur-Seine')
const INSEE = { label: 'Insee, comparateur de territoires, Herblay-sur-Seine (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95306' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Il existe à Herblay-sur-Seine une rue des Froids-Manteaux. Le vôtre est-il au chaud, ou déjà grignoté ? Pour chasser les mites, nous suivons deux objets ordinaires : le manteau, de la patère à la housse, et le cabas, du marché au placard. À une étape du trajet, l’insecte est monté à bord. C’est là que nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Herblay-sur-Seine (95220) : le manteau, le cabas et les mites',
    paras: [
      'Rien ne permet de dire ici d’où vient le nom de la **rue des Froids-Manteaux**, mais il donne une bonne idée de départ. Un manteau de laine passe l’hiver dehors, sur le dos, et le reste de l’année enfermé. Il ne risque presque rien dans le premier cas. Dans le second, il devient un garde-manger pour les larves de la **mite des vêtements**. Tout se joue entre le dernier jour où on l’enlève et le premier où on le remet.',
      'Le cabas raconte l’histoire de l’autre insecte, la **mite alimentaire**. Il revient chargé de farine, de noix, de semoule, puis chaque paquet part vers un rangement : placard, cellier, garage. Herblay-sur-Seine compte **31 779 habitants** sur **12,59 km²** (Insee), avec une **halle** au centre, une vaste zone commerciale près de l’A15 et des maisons pour plus de la moitié des logements. Les trajets peuvent y être longs, les rangements multiples, et une denrée se perdre en route.',
      'Notre **société de désinsectisation** vient de **Saint-Maurice**, par l’A86 puis l’A15, avec des techniciens **Certibiocide**, sept jours par semaine et sans supplément du soir. Une bête qui court dans la cuisine ou un bruit dans la cloison sortent de ce sujet : pour les rongeurs, voyez la [dératisation à Herblay-sur-Seine](/deratisation/herblay-sur-seine), et pour les nuits de piqûres, les [punaises de lit à Herblay-sur-Seine](/punaises-de-lit/herblay-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '53,6 %', texte: 'des logements herblaysiens étaient des maisons en 2023 : un manteau y a le choix entre l’entrée, la penderie, le grenier et le sous-sol.', source: INSEE },
    { valeur: '31 779', texte: 'habitants à Herblay-sur-Seine sur 12,59 km², soit 2 525 par km², des quais de Seine aux Buttes Blanches.', source: GEO },
    { valeur: '−18 °C', texte: 'pendant 4 jours : le traitement par le froid d’un petit sac de graines ou de farine que l’on soupçonne, d’après l’université du Kentucky.', source: UKY_612 },
    { valeur: '2 ans', texte: 'la durée que peut atteindre le cycle de la mite des vêtements. Un manteau remisé deux hivers de suite lui en laisse le temps.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Herblay-sur-Seine : cinq adresses où le trajet s’arrête',
    intro: 'La commune réunit plus d’une quinzaine de quartiers, séparés par l’autoroute et par le coteau. Nous les regroupons ici selon l’endroit où finissent, chez vous, la laine et les provisions.',
    zones: [
      {
        nom: 'Le Village, sous les patères',
        texte: 'Rue des Froids-Manteaux, rue de l’Enfer, place du Montcel : les maisons anciennes du **Village** se touchent, et l’entrée peut y être étroite. Imaginons des vestes superposées derrière une porte, année après année. Celle du dessus sort, celles du dessous ne voient plus le jour. Les larves choisissent justement ce qui ne bouge pas. Nous décrochons **toute la rangée**, pas seulement la pièce trouée, et nous regardons le mur et la plinthe derrière elle.',
        photo: photoVille('herblay-sur-seine', 'froids-manteaux.jpg', 'Une maison basse à façade courbe et grande porte de bois sombre, rue des Froids-Manteaux à Herblay-sur-Seine', 'La **rue des Froids-Manteaux** : dans une entrée du Village, le manteau du dessous est celui que les mites préfèrent.', 'Pierre Poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Herblay_(95),_rue_des_Froids-Manteaux.JPG'),
      },
      {
        nom: 'Le centre-ville et sa halle, le départ du cabas',
        texte: 'Autour de la **place du marché** s’alignent les commerces. Fruits secs au détail, farine, épices, chocolat : un produit peut être contaminé avant d’arriver dans votre sac, sans que le marchand le sache. Rien ne se voit à l’achat. Ce qui change tout, c’est l’heure qui suit. Un **bocal** rempli dès le retour garde le problème pour lui seul. Un sachet roulé et coincé dans le placard le partage avec toute l’étagère.',
        photo: photoVille('herblay-sur-seine', 'halle-charpente.jpg', 'La halle d’Herblay-sur-Seine, charpente de bois apparente, toit de tuiles et lanterneau vitré', 'La **halle d’Herblay-sur-Seine** : après le marché, un bocal fermé empêche les mites alimentaires de passer d’un sachet à l’autre.', 'BastienM', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Herblay_-_Halle.jpg'),
      },
      {
        nom: 'Les Quais de Seine, la villa et le vestiaire du jardin',
        texte: 'Vers 1900, des familles ont fait construire au bord du fleuve de belles villas. Bow-windows, balcons, dépendances : voilà des coins où peuvent dormir un plaid, un coussin de plumes, une couverture. Si la malle du pavillon de jardin n’est ouverte qu’aux beaux jours, elle mérite le même contrôle que la penderie, de préférence **avant** de rapporter son contenu à l’étage.',
        photo: photoVille('herblay-sur-seine', 'quai-genie-2.jpg', 'Une villa rose aux balcons et bow-windows de bois ouvragé, quai du Génie à Herblay-sur-Seine, avec une vigne vierge rouge', 'Une villa du **quai du Génie** : plaids et coussins des dépendances peuvent transporter des larves de mites jusqu’aux chambres.', 'Patrice78500', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_du_G%C3%A9nie_n%C2%B02_Herblay.jpg'),
      },
      {
        nom: 'Le coteau et les Fontaines, du grenier au sous-sol',
        texte: 'Sur la pente, une maison a parfois une entrée en haut et une autre en bas. Le cabas remonte par l’une, le stock descend par l’autre. On finit par avoir deux cuisines sans l’avoir décidé : celle où l’on prépare et celle où l’on entasse. Quand les papillons volent dans la première alors que ses placards sont nets, la seconde devient notre priorité. Au grenier, même logique avec un **nid** abandonné, dont les plumes nourrissent les mangeuses de laine.',
        photo: photoVille('herblay-sur-seine', 'cotes-frette-mur.jpg', 'Mur de moellons du chemin des côtes de La Frette à Herblay-sur-Seine, arbres et petite construction en bois', 'Le **chemin des côtes de La Frette** : dans une maison de pente, la réserve du sous-sol se contrôle en même temps que la cuisine.', 'Pierre Poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Herblay_(95),_chemin_des_c%C3%B4tes_de_La_Frette_2.jpg'),
      },
      {
        nom: 'La gare, les Chênes et les Bayonnes, le placard d’entrée',
        texte: 'Autour de la **gare** et dans les quartiers bâtis plus récemment, le logement peut comporter un placard intégré près de la porte. Si vous y suspendez les vestes, si vous y rangez les chaussures de cuir, le bonnet, l’écharpe et les gants, il devient le concentré de ce qu’une larve apprécie, dans le noir. Une porte coulissante a un rail, un fond de placard a des joints : l’embout de l’aspirateur, puis notre traitement, vont jusque-là.',
        photo: photoVille('herblay-sur-seine', 'gare.jpg', 'Le bâtiment de brique et de pierre de la gare d’Herblay', 'La **gare d’Herblay** : dans un logement voisin, un placard d’entrée peut réunir laine, cuir et obscurité, tout ce qu’aime la mite des vêtements.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_d%27Herblay_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Herblay-sur-Seine : laquelle voyage dans le cabas, laquelle dans le manteau ?',
    intro: 'Elles ne se croisent jamais. Quatre images permettent de savoir quel objet inspecter en premier, et un cliché envoyé sur WhatsApp lève le dernier doute.',
    items: [
      {
        nom: 'La passagère du cabas',
        texte: 'Avant d’être un papillon, elle a été un œuf dans une denrée. Adulte, elle porte des ailes à **deux tons**, pâles puis cuivrés. Elle se repère le soir, posée sur un mur de cuisine. Une seule pondeuse laisse **100 à 300 œufs** derrière elle : si vous en voyez voler plusieurs, l’infestation n’est plus toute récente.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, venue avec les provisions : son aile change de couleur à mi-longueur.' },
      },
      {
        nom: 'Celle que l’on retrouve sèche au fond du placard',
        texte: 'Elle ressemble à un éclat de bois, et l’on manque de la jeter avec les miettes. Regardez mieux : la partie avant reste claire, la partie arrière brune. Son corps signale l’étagère à vider en premier. Cherchez à côté des **voiles de soie** qui relient les grains, et une chenille d’un blanc sale ou rosé.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : le placard où elle gît est le premier à vider.' },
      },
      {
        nom: 'La passagère du manteau',
        texte: 'Petite, **dorée**, presque élégante, elle craint le jour. Vous décrochez une veste, quelque chose glisse vers le bas : c’est elle. Sa bouche ne lui sert pas à manger. Ce sont ses petits, crème et discrets, qui percent la laine, le feutre, la fourrure, et parfois le cuir d’une paire de gants.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dérangée, elle file dans un pli au lieu de voler vers la fenêtre.' },
      },
      {
        nom: 'Le manteau après son passage',
        texte: 'Le col d’abord, parce qu’il a touché la peau. Puis les poches, les revers, le bas des manches. On trouve un **étui de soie** collé à la fibre, des granules de la couleur du drap, une surface râpée avant même le premier trou. Aucune soie, mais de fines peaux hérissées de poils ? Une larve d’anthrène a pu se servir à la même table.',
        photo: { ...PH_DEGATS, legende: 'Un lainage **attaqué par les mites** : fibres coupées court, grains sombres, puis le trou.' },
      },
    ],
  },
  local: {
    titre: 'D’où viennent les mites d’Herblay-sur-Seine : les moments où tout bascule',
    paras: [
      '**Quand on accroche.** Un vêtement porté garde de la transpiration, et cela suffit à le rendre attirant. Remis en circulation le lendemain, il ne craint pas grand-chose. Accroché « en attendant », puis recouvert, il entre dans la zone dangereuse. La règle tient en une phrase : ce qui ne sortira plus avant l’automne passe au lavage avant de passer au placard.',
      '**Quand on vide le cabas.** Le tri se fait debout, vite, avec d’autres idées en tête. C’est pourtant l’instant où l’on peut encore isoler une denrée. La mite alimentaire accepte la farine, surtout grossière, le riz, les légumes secs, le cacao, le thé, les fruits à coque. Elle ne fait aucune différence entre le sachet du marché et celui du supermarché.',
      '**Quand on déménage à l’intérieur de chez soi.** Un enfant change de chambre, le bureau devient dressing, le vieux tapis part au sous-sol. Selon l’Insee, **37,7 %** des résidences principales de la commune ont cinq pièces ou plus. Dans un grand logement, on peut être tenté de déplacer plutôt que de trier, et un objet infesté voyage alors d’une pièce saine à une autre.',
      '**Quand on reçoit, ou que l’on hérite.** Un manteau de fourrure donné par une parente, un fauteuil récupéré, une composition de fleurs séchées offerte : l’objet arrive avec son passé. Inspectez-le près d’une fenêtre, coutures écartées, avant de lui donner une place. Et **quand on part en vacances**, la penderie reste tranquille pendant des semaines : autant n’y laisser que du linge propre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Herblay-sur-Seine (95220) : nous refaisons le trajet avec vous',
    etapes: [
      { t: 'Vous racontez, nous écoutons', x: 'Où l’insecte est-il apparu ? Qu’avez-vous acheté, reçu, déplacé ? Avec une photo et deux réponses, l’espèce est connue et le montant posé : à partir de **120 € TTC** la pièce, devis gratuit dès qu’il y en a plusieurs ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Nous remontons le parcours', x: 'Côté laine : patère, placard d’entrée, penderie, malle, combles. Côté cuisine : placard, cellier, garage, gamelles. Chaque halte est ouverte, éclairée, notée. Le foyer se trouve là où l’objet est resté immobile le plus longtemps.' },
      { t: 'Nous traitons la halte infestée', x: 'L’aspirateur retire œufs et cocons, la **vapeur sèche** passe sur les étagères et les tapis solides, le **froid** prend en charge les belles pièces. Un produit professionnel complète le traitement dans les fentes si les larves se sont éparpillées, à l’écart du linge et des vivres.' },
      { t: 'Nous rouvrons la route', x: 'Vous recevez l’ordre dans lequel remettre les choses en place, des pièges de contrôle et une attestation. La **garantie** court sur un an ; un nouveau passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Herblay-sur-Seine (95220) : cinq trajets types',
    cas: [
      { t: 'Le manteau du fond, jamais redescendu', x: 'Scénario classique d’une maison familiale : trois générations de vestes sur la même tringle. Celle du fond est percée, les autres semblent bonnes. Nous les sortons une à une, séparons ce qui se lave, ce qui va au froid et ce qui est perdu, puis traitons la tringle, le fond et le sol du placard.' },
      { t: 'Les noix du panier d’automne', x: 'Imaginons une corbeille de noix posée sur un buffet pour la décoration. Personne ne la mange, personne ne la surveille. Des papillons apparaissent dans la salle à manger, et l’on fouille la cuisine en vain. La corbeille est le foyer : elle part en sac fermé, puis nous contrôlons les angles de la pièce.' },
      { t: 'La résidence neuve et son placard intégré', x: 'Un appartement récent n’a pas de passé, ses occupants en ont un. Dans ce cas type, l’écharpe tricotée arrivée avec les cartons a suffi. Rail, joints, dessous de l’étagère haute : la surface à traiter est petite, le traitement reste ciblé.' },
      { t: 'Le sous-sol qui sert d’épicerie', x: 'Prenons des provisions achetées en quantité près de la Patte-d’Oie et rangées en bas. Un sac de riz contaminé, et la descente quotidienne à la réserve ramène un papillon en haut. Nous traitons le sous-sol en premier, la cuisine ensuite, jamais l’inverse.' },
      { t: 'La fourrure sous housse ajourée', x: 'Une housse en tissu fin protège de la poussière, pas forcément des larves si elle ferme mal. Dans cette situation imaginée, le poil se détache par plaques. Examen à la lumière, froid sous emballage étanche, traitement de l’armoire : la pièce peut parfois être sauvée, et nous disons quand elle ne le peut pas.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, propriétaire, copropriété : à qui revient la note des mites à Herblay-sur-Seine ?',
    paras: [
      'Dans la commune, l’Insee compte **64,7 %** de ménages propriétaires de leur logement : pour eux, la question est vite réglée, ils commandent et paient le traitement. Un locataire dont les mites viennent de ses courses ou de ses lainages est logé à la même enseigne.',
      'Il en va autrement lorsque l’insecte **attendait dans les placards**. Le bailleur doit remettre un logement que n’occupent ni nuisibles ni parasites : c’est l’article 6 de la loi du 6 juillet 1989, repris dans la définition du logement décent sur service-public.fr. Signalez la chose par écrit dès les premiers jours, images datées à l’appui.',
      'Local à vélos, combles communs, gaine d’immeuble : le **syndic** décide et fait intervenir. Le coût d’une désinsectisation des parties communes peut ensuite être répercuté dans les charges. Nous mettons par écrit où se trouvait le foyer, ce qui évite de discuter dans le vide. Le partage est expliqué dans [ce guide sur la location et la copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des mites à Herblay-sur-Seine ?', a: 'La première pièce démarre à **120 € TTC**, cuisine ou penderie. Une maison avec sous-sol et combles demande un devis : il est gratuit et se fait sur photos ([voir les tarifs](/tarifs/mites)).' },
    { q: 'Mon manteau de laine est troué : puis-je le porter en attendant ?', a: 'Le porter ne présente pas de danger, ces larves ne piquent pas. Mais ne le remettez pas sur la même tringle le soir. Mettez-le dans un sac fermé, faites-le nettoyer, et gardez-le hors du placard tant que celui-ci n’a pas été traité.' },
    { q: 'Les mites alimentaires peuvent-elles venir du marché d’Herblay-sur-Seine ?', a: 'De n’importe quel achat, marché ou grande surface, sans que cela dise quoi que ce soit du commerçant. Un produit peut être porteur avant la vente. Votre meilleur réflexe : transvaser dès le retour, et regarder le fond du sachet vide.' },
    { q: 'J’habite une villa des bords de Seine : que contrôler en premier ?', a: 'Les pièces que vous n’utilisez qu’une partie de l’année. Coussins de plumes, plaids, tapis roulé dans une dépendance : si la laine y dort, commencez par là. L’armoire de la chambre vient ensuite.' },
    { q: 'Le placard d’entrée de mon appartement neuf est infesté : est-ce un défaut de construction ?', a: 'Non, les mites arrivent avec un objet ou en volant. Un immeuble récent ne les fabrique pas et ne les arrête pas. Montrez-nous l’intérieur du placard en photo, rail et angle haut compris : le traitement en dépend.' },
    { q: 'Faites-vous les maisons du coteau, avec leurs escaliers et leurs niveaux ?', a: 'Oui. Signalez-nous le nombre de niveaux et les annexes au moment du devis. L’inspection suit la maison de bas en haut, et la réserve du sous-sol passe avant la cuisine quand elle contient des vivres.' },
    { q: 'J’achète en gros à la Patte-d’Oie : est-ce une erreur ?', a: 'Pas en soi. Divisez le gros paquet dès l’arrivée dans plusieurs bocaux, au lieu d’ouvrir le sac et de le refermer pendant des mois. Notez la date sur chacun. S’il y a une mauvaise surprise, elle restera dans un seul récipient.' },
    { q: 'Dans quel ordre traiter si j’ai des mites dans l’entrée et dans la cuisine ?', a: 'Ce sont deux traitements séparés, que nous pouvons mener lors du même déplacement. L’ordre importe surtout pour le rangement : rien ne revient dans une pièce avant que son traitement soit terminé et le délai respecté.' },
    { q: 'Qu’est-ce qui distingue une mite d’un simple papillon de nuit ?', a: 'La taille et l’endroit. Un papillon entré par la fenêtre cherche à ressortir. Une mite revient chaque soir au même mur ou au même placard. Notre comparatif [cuisine ou penderie, comment trancher](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aidera à la nommer.' },
    { q: 'Combien de temps vit une infestation dans un paquet oublié ?', a: 'Tant qu’il reste à manger et qu’il fait assez chaud, elle se renouvelle. Le cycle dure en général autour de cinquante jours et peut descendre à vingt-cinq. Un sachet resté derrière un tiroir depuis l’été a pu nourrir plusieurs générations.' },
    { q: 'Pourquoi le col est-il toujours touché le premier ?', a: 'Parce que la peau y laisse de la sueur, et que cette trace attire les larves. Poignets, aisselles et coutures suivent. Un nettoyage avant rangement retire cet appât.' },
    { q: 'Une couette en plumes peut-elle avoir des mites ?', a: 'Oui, la plume fait partie de leur menu, au même titre que la soie ou la fourrure. Examinez les coutures et le fond de la housse. Lavez-la à chaud si l’étiquette l’autorise. Nous ne pulvérisons jamais de produit sur une literie.' },
    { q: 'Combien de temps laisser un vêtement au congélateur ?', a: 'Deux semaines au minimum, dans un sac étanche, entre −18 et −20 °C. Un court séjour rassure sans tuer. À la sortie, attendez que le sac ait repris la température de la pièce pour l’ouvrir.' },
    { q: 'Des sachets de lavande dans les poches protègent-ils un manteau ?', a: 'Nous ne vous le conseillons pas comme protection : une odeur n’enlève ni œuf ni larve. Même le cèdre est rarement efficace selon l’université du Kentucky. Un manteau propre dans une housse étanche est mieux gardé.' },
    { q: 'Que valent les vieilles boules blanches trouvées dans une armoire ?', a: 'N’y touchez pas plus que nécessaire. Certaines contenaient du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Ne les remettez pas en service.' },
    { q: 'Les mites vont-elles s’attaquer à mes vêtements en coton ?', a: 'Leurs larves recherchent la laine, la soie, le poil et la plume. Un trou dans un tee-shirt a en général une autre cause, l’usure ou un accroc par exemple. Un tissu mélangé avec de la laine peut en revanche les intéresser.' },
    { q: 'Combien de pièges faut-il pour s’en débarrasser ?', a: 'Aucun nombre n’y suffirait. Un piège à phéromones retient des mâles et laisse les femelles pondre. Nous en posons pour lire l’évolution après le traitement, jamais à sa place.' },
    { q: 'Après votre passage, quand puis-je ranger mes provisions ?', a: 'Une fois l’étagère sèche et, si un produit a été appliqué dans les fentes, après le délai que le technicien vous indique. Rangez en bocaux, en commençant par ce que vous consommez chaque semaine. Le reste attendra une étagère vérifiée.' },
    { q: 'Vous déplacez-vous dans les communes autour d’Herblay-sur-Seine pour des mites ?', a: 'Oui, jusqu’à la rive d’en face. Pages voisines : [Montigny-lès-Cormeilles](/mites/montigny-les-cormeilles), [Conflans-Sainte-Honorine](/mites/conflans-sainte-honorine), [Éragny-sur-Oise](/mites/eragny-sur-oise), [Saint-Ouen-l’Aumône](/mites/saint-ouen-l-aumone) et [Achères](/mites/acheres). Pour toute autre ville, voyez [notre service contre les mites](/services/mites).' },
    { q: 'Comment obtenir un rendez-vous rapidement ?', a: 'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp avec une photo du manteau, du paquet ou de l’insecte. Un **exterminateur** vous donne le prix et vous propose un créneau, y compris le samedi et le dimanche.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Herblay-sur-Seine', 'quartiers, coteau, halle, gare, zone de la Patte-d’Oie, villas des bords de Seine'),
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
      titre: 'Mites à Herblay-sur-Seine (95220) : sept repères pour s’en débarrasser',
      points: [
        '**Un manteau** immobile et porté sans être lavé attire la mite des vêtements.',
        '**Un cabas** peut rapporter la mite alimentaire, quel que soit le magasin.',
        '**Le foyer** est l’endroit où l’objet s’est arrêté : placard d’entrée, sous-sol, malle, corbeille.',
        '**Pour se débarrasser des mites**, on traite cette halte, puis on contrôle les suivantes.',
        '**Le prix** : dès 120 € TTC la pièce, devis gratuit pour une maison ([tarifs](/tarifs/mites)).',
        '**Aucun produit** sur les vivres, les vêtements ou le lit.',
        '**En urgence** aussi le soir et le week-end, avec une garantie d’un an.',
      ],
    },
    barometre: 'Les tailles, les durées et les températures données ici viennent d’universités, d’encyclopédies et d’organismes publics, tous listés plus bas. Côté cabas, lisez [mites alimentaires : origine et solutions](/blog/mites-alimentaires-cuisine). Côté manteau, [mites des vêtements : les comprendre et les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une carapace, des antennes très longues, une bête qui saute ? Ce n’est pas une mite. Passez par [l’identification en images](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-mites pour un manteau, un placard ou un sous-sol ?',
      intro: 'Le matériau décide, et votre avis compte. Voici les moyens dont dispose le technicien, du plus simple au plus technique.',
      items: [
        { t: 'Aspirer lentement', x: 'Rails de portes, trous de taquets, dessous de tringle, plis d’un tapis. Le flexible retire ce qui est là, le sac plein est emporté hors de la maison. Aucun autre traitement ne donne de résultat si celui-ci est bâclé.' },
        { t: 'Chauffer à la vapeur', x: 'Une vapeur peu humide traverse les joints et les tissus résistants. Elle convient à un fond de placard, à une moquette, à un fauteuil. Elle laisse la surface sans résidu, et sans protection pour la suite.' },
        { t: 'Refroidir longtemps', x: 'C’est le vrai froid manteau : deux semaines au moins, entre −18 et −20 °C, sous plastique étanche. Cachemire, soie et fourrure y gagnent d’éviter la chaleur.' },
        { t: 'Appliquer un insecticide', x: 'Seulement par le technicien, seulement dans les interstices, seulement si le foyer s’est étendu. Il vous dit quand rouvrir la pièce et comment la ventiler.' },
        { t: 'Poser des témoins', x: 'Un piège à phéromones près de la tringle ou de l’étagère. S’il reste vide semaine après semaine, l’élimination des mites se confirme.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de désinsectisation qui suit la piste jusqu’au bout',
      items: [
        { t: 'Nous cherchons l’étape', x: 'Pas seulement la pièce. Savoir où l’objet s’est arrêté évite de traiter une maison entière pour un seul placard.' },
        { t: 'Nous chiffrons sur images', x: 'Le prix du traitement est annoncé avant le déplacement, week-end compris, sans majoration.' },
        { t: 'Nous traitons la matière', x: 'Un drap épais, une fourrure et une étagère laquée ont chacun leur méthode, que le technicien vous explique.' },
        { t: 'Nous respectons les objets', x: 'Une veste de famille se manipule avec soin. Avant de proposer de la jeter, nous regardons si elle peut être sauvée.' },
        { t: 'Nous restons discrets', x: 'Vous préférez une voiture anonyme devant la grille ? Demandez-la en prenant rendez-vous.' },
        { t: 'Nous écrivons ce que nous faisons', x: 'Pièces, espèce, méthode : l’attestation sert au bailleur, au syndic ou à un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant le passage à Herblay-sur-Seine : ce qui aide, ce qui complique',
      faire: [
        'Décrocher **un vêtement à la fois**, au-dessus d’un drap clair.',
        'Vider les **poches** : une boule de laine y suffit aux larves.',
        'Regarder le **fond des sachets** à la lampe avant de les refermer.',
        'Rassembler les **graines et croquettes** dans un bac fermé.',
        'Écrire d’où vient **l’objet arrivé en dernier** chez vous.',
      ],
      eviter: [
        'Déplacer la **rangée de manteaux** dans une autre chambre.',
        'Mélanger les **courses du jour** avec un placard suspect.',
        'Parfumer la penderie pour **couvrir le problème**.',
        'Arroser l’étagère de **bombe insecticide** achetée en rayon.',
        'Garder par sentiment une **corbeille décorative** infestée.',
      ],
      note: 'Si le lainage est percé sans fil ni étui de soie, notre article sur [l’anthrène du tapis et des lainages](/blog/anthrenes-origine-traitement) décrit l’autre hypothèse.',
    },
    tarifsIntro: 'Une tringle d’entrée et une maison sur trois niveaux ne demandent pas le même temps. À Herblay-sur-Seine, le prix du traitement se calcule sur le nombre de haltes à contrôler, l’espèce et les matières.',
    garantie: {
      titre: 'Garantie d’un an : si les mites reprennent la route à Herblay-sur-Seine',
      paras: [
        'Le premier hiver après l’intervention sert de vérification grandeur nature : on ressort les manteaux, on rouvre la malle. Un papillon isolé juste après le traitement n’inquiète pas, il achève un cycle déjà engagé. Regardez plutôt s’il y a des **étuis récents** ou des trous nouveaux.',
        'Dans ce cas, un message et une photo suffisent. Nous reprenons le parcours à partir de la dernière halte connue, nous cherchons l’objet passé entre les mailles et nous traitons encore si besoin. Cela vaut pendant **douze mois**, pour l’une ou l’autre mite.',
      ],
    },
    pros: {
      titre: 'Commerces et entreprises d’Herblay-sur-Seine : du quai de livraison au rayon',
      intro: 'Avec la zone de la Patte-d’Oie, le long de la RD14, et les boutiques du centre, la marchandise circule. Nous l’inspectons là où elle s’arrête, aux heures creuses ([interventions pour les professionnels](/professionnels)).',
      items: [
        { t: 'Alimentation et vrac', x: 'Le carton reçu, le silo, l’étagère du fond : trois arrêts, trois contrôles. Le règlement (CE) n° 852/2004 impose de se prémunir contre les nuisibles là où l’on manipule des denrées.' },
        { t: 'Restauration', x: 'Farines, riz, épices rangés près d’une source de chaleur. Nous isolons les lots, traitons les fentes, posons des témoins et laissons une trace pour le plan d’hygiène.' },
        { t: 'Habillement et ameublement', x: 'Un arrivage de laine ou un tapis repris à un client se met à part avant d’entrer en réserve. Nous traitons les portants et les cabines après la fermeture.' },
        { t: 'Salles et loges', x: 'Costumes, rideaux, fauteuils : une réserve ouverte deux fois l’an est un vestiaire idéal pour les larves. L’inspection se programme hors représentation, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Prévention à Herblay-sur-Seine : bien ranger le manteau, bien vider le cabas',
      items: [
        { t: 'Un dernier lavage avant la housse', x: 'Fermeture complète, tissu propre et sec. Une housse dont la glissière bâille ne sert à rien.' },
        { t: 'Un tour de rôle sur la tringle', x: 'Faites passer devant ce qui était derrière. Un vêtement remué et porté est rarement attaqué.' },
        { t: 'Le bocal avant le placard', x: 'Au retour du marché, la denrée sèche ne se pose pas : elle se transvase.' },
        { t: 'Une réserve courte', x: 'Mieux vaut trois kilos que l’on finit que dix que l’on oublie au sous-sol.' },
        { t: 'Un œil sur le toit et les malles', x: 'Un nid vide s’enlève, une malle s’ouvre au moins une fois par saison. Les mites détestent être dérangées.' },
      ],
    },
    urgence: {
      titre: 'Mites en urgence à Herblay-sur-Seine (95220)',
      paras: [
        'Une fourrure de famille qui perd ses poils, un baptême dans trois jours et un costume percé, une réserve de commerce envahie : il y a des **urgences** qui ne souffrent pas la semaine d’attente. Nous répondons soir et week-end, au tarif habituel.',
        'Composez le **07 68 07 72 19** ou envoyez vos images sur WhatsApp. L’**exterminateur** vous dit quoi mettre en sac tout de suite, quoi laisser en place, et quand il peut venir, du Village aux Buttes Blanches.',
      ],
    },
    mairieNote: 'Pour des mites chez un particulier, la **mairie** d’Herblay-sur-Seine n’a pas à intervenir. Tournez-vous vers le **bailleur** ou le **syndic** ; le service d’hygiène communal, lui, s’occupe des logements insalubres et des locaux abandonnés qui gênent tout un voisinage.',
  },
}

export default fiche
