// Mites à Fontainebleau (25/12/2026). Angle : le bloc. Dans la capitale de l’escalade sur rocher, on aborde un foyer de mites comme un bloc de grès : regarder d’en bas, choisir sa voie, tester chaque prise, prévoir la chute, puis recommencer proprement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/fontainebleau.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77186', 'Fontainebleau')
const INSEE = { label: 'Insee, dossier complet, Fontainebleau (77186) : logements par catégorie, type, époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77186' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Devant un bloc de grès, le grimpeur ne se jette pas sur la roche : il recule, lit les prises, choisit une voie et prépare sa réception. À Fontainebleau, nous abordons un foyer de mites avec la même patience. Regarder d’abord, toucher ensuite, traiter quand le passage est clair, et vérifier que l’on est bien arrivé en haut.',
  societe: {
    titre: 'Société de désinsectisation à Fontainebleau (77300) : lire l’infestation de mites avant d’y mettre les mains',
    paras: [
      'Le geste le plus répandu devant un papillon consiste à vider un placard dans la minute. C’est un départ sans lecture : on déplace les larves, on efface les indices, on s’épuise. Notre **société de désinsectisation** commence plus bas, au pied du mur. Où l’insecte se pose-t-il ? Qu’y a-t-il au-dessous de lui, aliment ou laine ? Quel support entoure la cachette, bois ciré, pierre, mélaminé, laine ? Quelques minutes de lecture évitent des heures de tri.',
      'Deux voies se présentent. Par la cuisine, on suit la **mite alimentaire**, de la farine ou des fruits secs jusqu’à l’angle du plafond. Par la chambre, on suit la **mite des vêtements**, de l’étoffe jusqu’au dessous du tapis. La ville compte **15 583 Bellifontains** (Insee) dans une clairière au milieu de la plus vaste commune d’Île-de-France. On y trouve des appartements anciens, des villas et des meublés, et chaque surface se lit différemment.',
      'L’A6 relie Saint-Maurice à la forêt, et nos techniciens, tous titulaires du **Certibiocide**, l’empruntent chaque jour de la semaine. Un vieux logement peut poser deux problèmes à la fois. Pour des boutons alignés au réveil, lisez [punaises de lit à Fontainebleau](/punaises-de-lit/fontainebleau) ; pour des trottinements au-dessus d’un plafond, voyez [dératisation à Fontainebleau](/deratisation/fontainebleau).',
    ],
  },
  chiffres: [
    { valeur: '1 822', texte: 'résidences principales de Fontainebleau datent d’avant 1919, soit 23,2 % du parc recensé : parquets, plinthes hautes et placards muraux, donc des cachettes à lire une par une.', source: INSEE },
    { valeur: '686', texte: 'résidences secondaires ou logements occasionnels en 2023. Dans un logement fermé, personne n’est là pour voir le premier papillon.', source: INSEE },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte. À cette taille, il faut s’approcher de la paroi pour distinguer une prise d’une ombre.', source: WIKI_TINEOLA },
    { valeur: '300 jours', texte: 'au plus long pour un cycle de mite alimentaire, contre trente au plus court : un foyer froid et calme n’est pas forcément éteint.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Fontainebleau : cinq lieux, cinq voies pour atteindre le foyer',
    intro: 'La forêt couvre plus de neuf dixièmes de la commune ; la ville se serre en son centre. D’un secteur à l’autre, la « paroi » change : boiserie, pierre, plâtre ou placard récent.',
    zones: [
      {
        nom: 'Les abords du château',
        texte: 'Autour du **palais**, hôtels, restaurants et immeubles anciens se partagent les rues. Les plafonds peuvent y être hauts, et les larves de la mite alimentaire montent précisément vers le plafond. Une échelle fait donc partie de notre matériel, au même titre que la lampe. Lisez la paroi depuis le sol : une rangée de petits points clairs contre la corniche donne la verticale à suivre jusqu’à la réserve.',
        photo: photoVille('fontainebleau', 'chateau.jpg', 'Lithographie ancienne de la cour d’honneur du château de Fontainebleau', 'Le **château de Fontainebleau** sur une lithographie ancienne : dans les immeubles voisins aux plafonds hauts, les cocons de mites se cherchent à l’échelle.', 'Philippe Benoist, d’après Guérard', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Fontainebleau_Cour_principale_ou_Cour_des_Adieux_-_estampe_-_btv1b53024565t.jpg'),
      },
      {
        nom: 'La rue Grande et le centre',
        texte: 'La **rue Grande** aligne ses commerces au pied d’immeubles anciens. Entre deux lames d’un parquet ancien, la fissure retient des fibres de laine, des plumes, des miettes. Nous testons la lame avant d’y envoyer de la vapeur : un bois gondolé ou ciré ne s’attaque pas de front. L’aspirateur ouvre la voie, le reste du traitement suit.',
      },
      {
        nom: 'Le rond-point de l’Obélisque et les quartiers sud',
        texte: 'Là où les anciennes nationales 6 et 7 se croisent, l’**obélisque** marque l’entrée des quartiers de villas. Une maison sur deux ou trois niveaux est un bloc à plusieurs faces. On peut l’aborder par la cave, par le garage, par le grenier. Choisissez une seule face à la fois et finissez-la. Passer du grenier à la cuisine puis revenir au garage, c’est risquer de transporter soi-même des larves d’un étage à l’autre.',
        photo: photoVille('fontainebleau', 'obelisque.jpg', 'L’obélisque au centre du rond-point de Fontainebleau', 'L’**obélisque du rond-point** : dans une villa des quartiers sud, la recherche des mites se fait un niveau après l’autre.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ob%C3%A9lisque_de_Marie-Antoinette_%C3%A0_Fontainebleau_le_12_septembre_2014.jpg'),
      },
      {
        nom: 'Les maisons de lisière et la forêt',
        texte: 'Un tableau ancien de la **forêt** suffit à rappeler ce que voient les maisons de bordure. Un nid abandonné sous un auvent, des graines pour les mésanges, un plaid de pique-nique en laine : trois prises que la mite peut utiliser. Le nid se retire quand les oiseaux l’ont quitté, les graines passent dans un bidon étanche, le plaid se lave au retour. Si la source est dehors, le traitement de la penderie seule ne tiendrait pas ; il faut donc régler les deux. La lecture commence dehors, au bord du toit.',
        photo: photoVille('fontainebleau', 'corot.jpg', 'Tableau ancien représentant la forêt de Fontainebleau et ses arbres', 'La **forêt de Fontainebleau** en peinture : près de la lisière, un nid d’oiseau vide sous un toit peut nourrir des mites.', 'Jean-Baptiste Camille Corot', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Forest_of_Fontainebleau-1830-Jean-Baptiste-Camille_Corot.jpg'),
      },
      {
        nom: 'La mare aux Évées et le retour de balade',
        texte: 'Au nord du massif, la **mare aux Évées** se trouve loin de tout placard. La forêt abrite une grande variété d’insectes ; un papillon posé sur votre veste au retour n’est donc pas une preuve d’infestation. Ce que vous rapportez à surveiller tient plutôt dans le sac : fruits secs entamés, barres de céréales, chaussettes et bonnet de laine humides de sueur. Videz-le en rentrant, poches comprises.',
        photo: photoVille('fontainebleau', 'mare-aux-evees.jpg', 'La mare aux Évées au milieu des arbres, en forêt de Fontainebleau', 'La **mare aux Évées** : après une sortie en forêt, un sac garde des fruits secs et des lainages qui peuvent intéresser les mites.', 'Bruegel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mare_aux_Ev%C3%A9es.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Fontainebleau : lire les quatre prises avant de choisir sa voie',
    intro: 'Approchez-vous sans toucher. L’insecte ou la trace que vous voyez décide de la direction, cuisine ou penderie. Faites une photo avant tout geste, car une paroi nettoyée ne se lit plus.',
    items: [
      {
        nom: 'Première prise : l’aile à deux grès',
        texte: 'Clair d’un côté, cuivre de l’autre, comme une roche dont on aurait cassé la croûte. Ce contraste appartient à la **mite alimentaire**. Posée, elle ne bouge guère et se laisse photographier. Tracez une ligne imaginaire vers le bas : placard, corbeille de fruits à coque, gamelle, boîte de thé. Le premier aliment sec rencontré est la prise suivante.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos, claire puis cuivrée : elle indique la voie de la cuisine.' },
      },
      {
        nom: 'Deuxième prise : l’insecte tombé',
        texte: 'Sur l’étagère, un corps sec aux ailes décolorées. On devine encore où finit le gris et où commence le brun. C’est une prise ancienne : elle montre qu’un passage a existé, pas qu’il sert toujours. Un grumeau de semoule tenu par de la soie, ou une **larve claire à peine rosée**, d’un peu plus d’un centimètre, prouverait que la voie sert encore.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire tombée morte** : un indice du passé, à confirmer par des fils ou des larves.' },
      },
      {
        nom: 'Troisième prise : l’éclair doré',
        texte: 'Vous soulevez un manteau, quelque chose glisse vers le noir. Dorée et sans dessin, la **mite des vêtements** ne tient pas à la lumière. Elle ne ronge rien elle-même : sa bouche ne lui sert plus. L’endroit qu’elle quitte vaut mieux que celui où elle va. Arrêtez-vous là, éclairez la doublure et le bas de la housse.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : on examine l’endroit qu’elle vient de quitter, pas celui où elle se cache.' },
      },
      {
        nom: 'Quatrième prise : la laine érodée',
        texte: 'Une étoffe rongée a son relief. Creux irréguliers, bord aminci, **grains sombres ou colorés comme le tissu**, tuyaux de soie accrochés au pli : les larves aiment les cols, les coutures et les revers. Si vous trouvez des peaux hérissées de poils et pas de soie, vous êtes sur la voie d’à côté, celle de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **laine mangée par des larves de mites** : le relief du tissu change avant même que le trou n’apparaisse.' },
      },
    ],
  },
  local: {
    titre: 'Fontainebleau, ville de blocs : quatre erreurs de grimpeur face aux mites',
    paras: [
      '**Partir trop vite.** On voit un papillon, on jette tout le riz. Le lendemain, un autre. La farine complète, les noix et les croquettes n’ont pas été ouvertes, et la poubelle contient des aliments sains. Regardez d’abord où se concentrent les insectes, et à quelle hauteur. Plus on en voit, plus l’affaire est ancienne, selon l’université du Kentucky : une réserve oubliée depuis l’an dernier est alors plus suspecte que l’achat de samedi.',
      '**Forcer sur une prise fragile.** Un logement d’avant 1919 peut avoir des boiseries, des papiers, des parquets collés par le temps. Un tapis de famille et une étole de soie sont du même ordre. Les frotter, les chauffer trop fort ou les arroser d’un produit cause parfois plus de dégâts que l’insecte. Nous essayons sur un coin caché, puis nous choisissons : vapeur si le support tient, froid ou simple aspiration dans le cas contraire.',
      '**Oublier la face cachée.** Un bloc se contourne avant d’être grimpé. Un meuble aussi. Le dos de l’armoire, le dessous du buffet, l’arrière d’un miroir ou d’un cadre : c’est là que les larves fixent leur soie, à l’abri des passages. Si le meuble est trop lourd, ne vous blessez pas. Nous glissons un embout plat et un miroir de poche, et nous décidons ensemble s’il faut le déplacer.',
      '**Quitter le pied trop tôt.** Trois jours sans papillon, on range le tapis de réception. Or la mite alimentaire peut mettre de trente à trois cents jours à boucler son cycle, et celle des vêtements jusqu’à deux ans. Dans une maison que l’on n’occupe qu’en fin de semaine, la surveillance doit être régulière et courte plutôt qu’intense et rare. Notez vos relevés sur le même papier, collé dans le placard.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Fontainebleau (77300) : quatre temps, de la lecture au sommet',
    etapes: [
      { t: 'Lire', x: 'Vous nous envoyez la paroi en image : vue large, puis détail. Nous reconnaissons l’espèce et nous donnons le prix, **dès 120 € TTC** pour une cuisine ou une penderie. Une villa, un hôtel ou plusieurs pièces relèvent d’un devis gratuit ([tarifs des traitements anti-mites](/tarifs/mites)).' },
      { t: 'Tester', x: 'Le technicien ouvre, soulève, éclaire. Il vérifie la solidité des bois, des enduits et des étoffes, et confirme la source : paquet, tapis, nid, vêtement. Le traitement ne commence pas avant cette étape, qui prend le temps qu’il faut.' },
      { t: 'Passer', x: '**Aspiration** des fentes et des cocons, **vapeur sèche** là où le support tient, **froid** pour ce qui est précieux, **insecticide** professionnel dans les fissures si la voie reste occupée. Les aliments, les vêtements et la literie sont tenus à l’écart du produit.' },
      { t: 'Assurer la réception', x: 'Des **pièges à phéromones** disent s’il reste des mâles. Une attestation, des conseils de rangement et une **garantie d’un an** vous protègent d’une chute ; un nouveau passage est prévu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Fontainebleau (77300) : cinq blocs à résoudre, situations types',
    cas: [
      { t: 'La corniche hors de portée', x: 'Situation type dans un appartement ancien : des cocons s’alignent sous une corniche, tout en haut. Le réflexe serait de les décrocher au balai. Nous montons, nous les aspirons, puis nous redescendons la ligne jusqu’à un compotier de noix décoratives. Le compotier part, la corniche est nettoyée, la fente du placard mural traitée.' },
      { t: 'La maison de week-end', x: 'Imaginons une villa ouverte deux jours sur quatorze. Le tapis du salon s’éclaircit sous le canapé. Personne n’a rien vu, car la mite fuit la lumière et les absents ne voient rien. Le tapis est aspiré sur ses deux faces, la vapeur est testée, les plinthes sont traitées, et un piège reste en place entre deux séjours.' },
      { t: 'Le sac de grimpe', x: 'Prenons un sac rangé dans une penderie, avec un bonnet, une polaire et un reste de fruits secs. Le bonnet de laine est percé, les fruits secs sont pris dans la soie : deux mites pour un seul sac. Les fruits se jettent, le bonnet se lave ou passe au froid, le bas de la penderie est aspiré puis traité.' },
      { t: 'La chambre d’hôtel aux tentures', x: 'Supposons une chambre où des rideaux de laine touchent le sol. Des larves occupent l’ourlet. Les tentures sont décrochées et envoyées au nettoyage à sec, la moquette est traitée à la vapeur le long du mur, et les chambres mitoyennes sont inspectées avant de rouvrir.' },
      { t: 'Le bureau d’un cavalier', x: 'Cas de figure possible dans une ville où le cheval compte : couverture de laine, tapis de selle en feutre, cuir et sac de grain dans la même pièce. Nous séparons la nourriture des matières, nous examinons les coutures, puis un traitement ciblé atteint les fentes du plancher. Le grain va dans un bidon fermé.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Fontainebleau : qui tient la corde, occupant, bailleur ou syndic ?',
    paras: [
      '**L’occupant** assure lui-même sa voie quand la source est à lui : provisions, tapis, manteaux, matériel. Propriétaire de la villa ou locataire du studio, il fait intervenir l’entreprise et la paie. Dans une résidence secondaire, c’est donc le propriétaire des lieux qui s’en occupe.',
      '**Le bailleur** prend le relais si l’infestation précédait le bail. La **loi du 6 juillet 1989** exige, dans son article 6, un logement exempt d’espèces nuisibles et de parasites, et le site Service-public.fr rattache ce point à la décence. À Fontainebleau, 54,6 % des ménages sont locataires (Insee, 2023). Un état des lieux précis, avec photos des placards ouverts, évite les discussions.',
      '**Le syndic** intervient sur ce que tous partagent : caves, combles, toiture. Une désinsectisation de ces parties communes peut être répercutée dans les charges. Nous adressons l’attestation à la personne de votre choix. Pour en savoir plus : [locataire, propriétaire, copropriété, qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les papillons de la forêt de Fontainebleau peuvent-ils manger mes pulls ?', a: 'Un papillon entré par la fenêtre n’est pas forcément une mite, et ce sont des larves, non des adultes, qui mangent la laine. La mite des vêtements vit dans les maisons, près des textiles. Photographiez l’insecte avant de vous inquiéter.' },
    { q: 'À combien s’élève le traitement d’une pièce à Fontainebleau ?', a: 'Il débute à **120 € TTC**, cuisine ou penderie. Hauteur sous plafond, nombre de niveaux et textiles à soigner peuvent justifier un devis, toujours gratuit et envoyé avant la visite.' },
    { q: 'Mes placards muraux datent d’avant 1919 : faut-il les démonter ?', a: 'Rarement. Nous aspirons les rainures, nous éclairons le fond et nous testons la vapeur sur une partie cachée. Si un vide reste hors d’atteinte, un insecticide posé dans la fente évite de casser une boiserie ancienne.' },
    { q: 'Notre maison n’est ouverte que le week-end : comment surveiller les mites ?', a: 'Faites un tour court à chaque arrivée : angles du plafond, bas de la penderie, bord du tapis. Notez ce que vous voyez. Ne laissez ni farine ouverte, ni lainage porté, et confiez-nous la pose d’un piège de contrôle après le traitement.' },
    { q: 'Je grimpe chaque semaine : mon matériel peut-il attirer les mites ?', a: 'Une corde ou un tapis synthétique, non. Un bonnet de laine, des chaussettes humides de sueur ou des fruits secs, oui. Videz le sac, lavez les lainages et gardez l’en-cas dans une boîte fermée.' },
    { q: 'Les plafonds sont très hauts chez moi : comment vérifier s’il y a des cocons ?', a: 'Utilisez des jumelles ou le zoom d’un téléphone, avec une lampe rasante. Cherchez de petites masses claires dans l’angle. Ne grimpez pas sur une chaise posée sur une table : le technicien vient avec une échelle.' },
    { q: 'Un hôtel proche du château peut-il faire traiter une chambre sans fermer l’étage ?', a: 'Oui, si l’inspection montre que les chambres voisines sont saines. Nous privilégions alors la vapeur dans la pièce, les textiles à traiter par le froid quittent la chambre, et nous convenons d’un horaire discret.' },
    { q: 'Faut-il jeter un tapis ancien dont un bord est rongé ?', a: 'Pas sans avis. Aspirez les deux faces, puis emballez-le. Si la trame est solide, il peut être sauvé par la vapeur ou le froid. Un restaurateur de tapis dira ensuite si le bord se répare.' },
    { q: 'Comment suivre une larve sans la perdre ?', a: 'Regardez d’où elle vient, pas où elle va. Sur un mur de cuisine, elle monte ; la nourriture est donc plus bas. Marquez l’endroit avec un petit papier adhésif, puis ouvrez ce qui se trouve à la verticale.' },
    { q: 'Mes croquettes sont dans un sac refermable : est-ce une protection ?', a: 'Elle dépend de la fermeture. Une glissière encrassée de poudre ne joint plus. Versez les croquettes dans un bac rigide à joint, après avoir vérifié qu’aucune soie ne les relie.' },
    { q: 'Les mites aiment-elles le coton et le lin ?', a: 'Leurs larves recherchent les matières animales : laine, soie, plumes, fourrure, cuir, feutre. Un drap de lin troué a sans doute une autre histoire. Un mélange contenant de la laine doit être examiné.' },
    { q: 'Peut-on passer un vêtement au four pour tuer les larves ?', a: 'Non, vous risqueriez l’incendie ou un tissu perdu. Utilisez le lavage à chaud, le sèche-linge ou le nettoyage à sec, selon l’étiquette. Pour une étoffe délicate, préférez deux semaines au moins entre −18 et −20 °C.' },
    { q: 'Est-ce dangereux d’avoir avalé une larve dans du muesli ?', a: 'C’est désagréable, mais cette mite n’est pas connue pour transmettre une maladie. Ne finissez pas le paquet. En cas d’allergie, de douleur ou de doute, appelez un professionnel de santé.' },
    { q: 'J’ai une armoire en cèdre : suis-je protégé ?', a: 'N’y comptez pas trop. L’université du Kentucky décrit le cèdre comme rarement efficace. Une armoire reste sûre parce que les vêtements y entrent propres et qu’on l’inspecte, pas à cause de son bois.' },
    { q: 'Que valent les anciennes boules blanches trouvées dans une malle ?', a: 'Rien de bon. Si elles sont au paradichlorobenzène, leur usage comme biocide est interdit dans l’Union européenne depuis 2008. Sortez la malle, aérez-la, et montrez-nous plutôt les lainages qu’elle contient.' },
    { q: 'Pourquoi ne pas traiter tout l’appartement par précaution ?', a: 'Parce qu’un produit placé là où il n’y a rien n’apporte rien. Nous traitons les voies que l’insecte emprunte, et nous vérifions les autres. C’est plus juste, et plus facile à vivre pour vous.' },
    { q: 'Dois-je quitter mon logement pendant l’intervention ?', a: 'Avec l’aspiration, la vapeur ou le froid, il suffit de libérer la pièce. Si un insecticide est utilisé, le technicien vous indique combien de temps attendre avant d’y revenir, enfants et animaux compris.' },
    { q: 'Comment savoir que l’on est vraiment venu à bout des mites ?', a: 'Aucune larve nouvelle, plus de fils frais, des pièges qui restent vides sur plusieurs relevés. Le calme de quelques jours ne prouve rien. Votre garantie d’un an laisse le temps de le vérifier.' },
    { q: 'Intervenez-vous aussi à Avon et autour de la forêt ?', a: 'Oui. Deux communes qui touchent Fontainebleau ont leur page : [les mites à Avon](/mites/avon) et [les mites à Dammarie-les-Lys](/mites/dammarie-les-lys). Pour les autres, partez de notre page [traitement des mites en Île-de-France](/services/mites).' },
    { q: 'Quelle photo vous aide le plus ?', a: 'Celle qui montre la trace et ce qui l’entoure. Prenez du recul, puis approchez-vous. Envoyez les deux par WhatsApp au **07 68 07 72 19**, avec le nombre de pièces et l’âge approximatif du logement. Le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Fontainebleau', 'ville-clairière, forêt, escalade, rue Grande, obélisque, transports'),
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
      titre: 'Se débarrasser des mites à Fontainebleau (77300) : sept conseils avant de s’élancer',
      points: [
        '**Lire avant de vider** : une photo, une hauteur, une verticale.',
        '**Deux voies** : la cuisine pour l’aile bicolore, la penderie pour l’aile dorée.',
        '**Tester le support** : boiserie, soie ou tapis ancien ne se traitent pas comme une étagère.',
        '**Contourner les meubles** : la soie se trouve derrière et dessous.',
        '**Un tarif lisible** : 120 € TTC pour commencer, devis pour une villa ou un hôtel ([tous les prix mites](/tarifs/mites)).',
        '**Un produit seulement dans les fentes**, jamais sur la nourriture ou le linge.',
        '**Un an de garantie** et des rendez-vous possibles 7j/7, urgence du dimanche comprise.',
      ],
    },
    barometre: 'Les données de cette page se vérifient : recensement de l’Insee, travaux d’universités, recommandations d’un organisme de conservation, articles encyclopédiques. La liste suit la FAQ. Si votre voie passe par la penderie, lisez aussi [d’où viennent les mites des vêtements et comment les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Première prise incertaine ? La page [identifier un nuisible](/identifier-nuisible) propose des photos à comparer, et l’article [mite alimentaire, mite des vêtements : les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous met sur la bonne voie.',
    methodes: {
      titre: 'Élimination des mites à Fontainebleau : choisir la prise selon la roche',
      intro: 'Un parquet du centre, un tapis de villa et une cuisine récente ne se traitent pas pareil. La solidité du support compte plus que l’âge du logement. Le même traitement peut réussir sur une étagère et abîmer la boiserie posée juste au-dessus, d’où l’essai que nous faisons à chaque changement de matière.',
      items: [
        { t: 'La prise sûre : l’aspiration', x: 'Elle convient partout, même sur un enduit fragile, avec une brosse douce. Elle dégage les fissures, les corniches et les lisières de tapis, et permet de voir ce qui reste.' },
        { t: 'La prise franche : la vapeur sèche', x: 'Forte chaleur, peu d’eau. Elle s’emploie sur une pierre, un carrelage, un bois sain, une moquette solide. Nous l’évitons sur une cire ancienne ou une teinture instable.' },
        { t: 'La prise lente : le froid', x: 'Pour la soie, le feutre, la fourrure, le tricot fin. L’objet est emballé sans air inutile, reste au moins quinze jours au froid, puis se réchauffe dans son sac avant d’être déballé.' },
        { t: 'La prise de secours : l’insecticide', x: 'Lorsque les larves occupent une cavité où rien d’autre ne passe. Le technicien l’applique au trait, dans une pièce préparée, et vous indique quand la retrouver.' },
        { t: 'Le regard d’en bas : le piège', x: 'Il compte des mâles et rien d’autre. Relevé calmement, il indique si la voie est libre ou s’il faut repartir du pied.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi s’encorder avec notre société de désinsectisation à Fontainebleau',
      items: [
        { t: 'Une lecture commune', x: 'Nous vous montrons ce que nous voyons, et vous comprenez le chemin de l’insecte.' },
        { t: 'Un prix avant l’effort', x: 'Il est donné sur images, et un dimanche ne le fait pas monter.' },
        { t: 'Le respect des matériaux', x: 'Corniche, parquet, tapisserie : un essai précède toujours le traitement.' },
        { t: 'Un choix de méthodes complet', x: 'Du simple aspirateur au produit professionnel, avec une préférence pour ce qui convient au support.' },
        { t: 'Un véhicule neutre', x: 'Il est possible de venir sans inscription, si votre rue ou votre établissement le demande.' },
        { t: 'Un an de suivi', x: 'Garantie, conseils de rangement et attestation accompagnent la fin des travaux.' },
      ],
    },
    attente: {
      titre: 'Au pied du bloc : que faire à Fontainebleau avant l’arrivée du technicien ?',
      faire: [
        'Photographier la **pièce entière**, puis chaque trace.',
        'Marquer d’un **papier adhésif** l’endroit des larves.',
        'Mettre sous **sac fermé** l’aliment ou le lainage suspect.',
        'Laisser l’accès aux **murs et aux corniches**.',
        'Vérifier **sacs, malles et vestes** d’extérieur.',
      ],
      eviter: [
        'Décrocher les cocons au **balai**, au-dessus du plan de travail.',
        'Déplacer seul une **armoire trop lourde**.',
        'Poncer ou cirer un **parquet infesté** avant la visite.',
        'Chauffer une étoffe ancienne au **fer** sans l’avoir testée.',
        'Asperger un **tapis de famille** avec un produit du commerce.',
      ],
      note: 'Sur le parquet, des larves velues plutôt que des vers lisses ? Changez de voie et lisez [l’anthrène : d’où il vient, comment on le traite](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Hauteur des plafonds, fragilité des étoffes, nombre de niveaux : à Fontainebleau, ces trois points pèsent davantage que la surface. Le prix du traitement vous est donné sur photo, avant tout déplacement.',
    garantie: {
      titre: 'En cas de chute : la garantie d’un an contre les mites à Fontainebleau',
      paras: [
        'Un papillon qui sort d’un cocon ancien, dans les semaines suivantes, ne remet pas tout en cause. Laissez le piège en place, relevez la date, et gardez vos denrées fermées.',
        'Si l’insecte reprend la même voie, ou en ouvre une autre, un appel suffit. Nous revenons lire la paroi, chercher la prise qui nous a échappé et traiter de nouveau si besoin. La garantie s’applique pendant **un an**.',
      ],
    },
    pros: {
      titre: 'Professionnels de Fontainebleau : hôtels, restaurants et boutiques face aux mites',
      intro: 'Le château et la forêt attirent des visiteurs toute l’année. Pour un établissement, une mite sur une nappe ou un trou dans une couverture se remarque.',
      items: [
        { t: 'Hôtels et chambres d’hôtes', x: 'Tentures, moquettes, couvertures de laine : contrôle d’une chambre et de ses voisines, traitement entre deux occupations, devis selon le nombre de portes.' },
        { t: 'Restaurants et salons de thé', x: 'Farines, noix, chocolat et thés en vrac se vérifient avec vous. Vous conservez une attestation, en cohérence avec les règles d’hygiène du règlement (CE) n° 852/2004.' },
        { t: 'Antiquaires et boutiques de textile', x: 'Tapis, sièges garnis de laine, vêtements anciens : une pièce entrante attend à l’écart, le temps d’un examen. Le stock se traite en dehors des heures d’ouverture.' },
        { t: 'Écuries et selleries', x: 'Grain d’un côté, feutre, cuir et laine de l’autre. Nous séparons les zones, nous traitons les fentes et nous restons à distance des animaux. D’autres métiers sont présentés page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq prises à garder propres après le traitement des mites à Fontainebleau',
      items: [
        { t: 'Le pied du placard', x: 'Les miettes y tombent, les larves en partent. Un coup d’aspirateur régulier au bas des portes vaut mieux qu’un grand ménage annuel.' },
        { t: 'Le sommet des meubles', x: 'Rien de comestible ni de laineux au-dessus de l’armoire. La poussière, elle, s’enlève deux fois l’an.' },
        { t: 'Le sac du retour', x: 'Vidé, secoué dehors, rangé ouvert. Les provisions retournent au bocal, les lainages au lavage.' },
        { t: 'La housse de saison', x: 'On n’y met qu’un vêtement propre et sec, et on la ferme bien. Une housse trouée ne protège plus rien.' },
        { t: 'Le dessous du tapis', x: 'Roulez un bord, aspirez, déroulez, puis changez de côté la fois suivante. Vingt centimètres suffisent pour voir si quelque chose y vit.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Fontainebleau (77300) : quand on ne peut plus rester au pied',
      paras: [
        'Une chambre louée pour le soir, une réserve de restaurant atteinte avant un service, une tapisserie de famille qui se défait : l’**urgence** demande une lecture rapide, pas un geste brusque. Notre ligne reste ouverte tous les jours, en soirée et les jours fériés aussi, sans majoration.',
        'Au **07 68 07 72 19**, ou par photo sur WhatsApp, l’**exterminateur** vous guide pour isoler ce qui doit l’être, chiffre le traitement et convient d’un passage à Fontainebleau.',
      ],
    },
    mairieNote: 'Les mites d’un logement bellifontain ne sont pas traitées par la **mairie**. L’interlocuteur est le **propriétaire**, le **syndic** ou, pour vos propres affaires, vous-même. Un immeuble délaissé où des oiseaux et des insectes s’installent peut en revanche lui être signalé.',
  },
}

export default fiche
