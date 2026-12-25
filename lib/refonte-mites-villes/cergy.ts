// Mites à Cergy (25/12/2026). Angle : le passeur. Au village, la maison du passeur rappelle le bac sur l’Oise ; une mite traverse rarement seule, quelqu’un ou quelque chose la transporte (sac, carton, vêtement, mur mitoyen). On cherche qui l’a fait passer et l’on ferme le passage.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/cergy.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95127', 'Cergy')
const INSEE = { label: 'Insee, comparateur de territoires, Cergy (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95127' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Au vieux village de Cergy, une maison à colombages rappelle le métier du passeur, qui menait les voyageurs d’une rive de l’Oise à l’autre. Les mites aussi ont leurs passeurs : un sac de riz, un carton de déménagement, un manteau d’occasion, une cloison percée. Nous cherchons lequel les a menées chez vous, nous traitons, et nous fermons la traversée.',
  societe: {
    titre: 'Mites à Cergy (95000) : une société de désinsectisation qui cherche le passeur',
    paras: [
      'Devant une étagère infestée, la question utile n’est pas « comment ont-elles osé ? » mais « **qui les a transportées ?** ». Une larve de mite ne franchit pas la ville pour s’inviter chez vous. Elle voyage dans une denrée, dans un textile, dans un meuble, ou profite d’un logement collé au vôtre. Notre **société de désinsectisation** commence par ce voyage : si le passeur reste en service, le meilleur traitement du monde recommencera au prochain chargement.',
      'Cergy est une ville où l’on arrive et d’où l’on repart. Elle compte **70 906 habitants** sur **14,55 km²** (Insee), trois gares du RER A, des résidences, une université, des hameaux de pierre et des quartiers sortis de terre avec la ville nouvelle. Les affaires y circulent comme les gens. La **mite alimentaire** embarque avec les provisions ; la **mite des vêtements** préfère la laine, les plumes et la fourrure, au fond d’un sac que personne n’ouvre.',
      'Le trajet, nous le faisons depuis **Saint-Maurice**, 7 jours sur 7, au même prix le soir et le week-end, avec des techniciens certifiés **Certibiocide**. D’autres voyageurs clandestins ont leur propre page : les [punaises de lit à Cergy](/punaises-de-lit/cergy), qui aiment les bagages, et les [rats et souris à Cergy](/deratisation/cergy).',
    ],
  },
  chiffres: [
    { valeur: '41,2 %', texte: 'des ménages cergyssois avaient emménagé depuis moins de cinq ans en 2023. Chaque arrivée apporte des cartons, et chaque carton peut servir de barque.', source: INSEE },
    { valeur: '70 906', texte: 'habitants à Cergy sur 14,55 km², soit 4 872 par km², entre fermes de village, maisons en bande et résidences sur dalle.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'pour que les œufs de la mite alimentaire éclosent. Un paquet contaminé acheté le lundi peut déjà contenir des larves deux semaines après.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, la longueur maximale d’une larve de mite des vêtements : assez petite pour voyager dans un ourlet sans être remarquée.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Cergy : par où passent-elles, du village à Cergy-le-Haut ?',
    intro: 'Chaque partie de la ville a son passeur le plus probable. Ce n’est pas une statistique, seulement une hypothèse tirée du bâti, et c’est par elle que nous ouvrons l’enquête avant de la confirmer ou de l’abandonner.',
    zones: [
      {
        nom: 'Cergy-Village : le passeur vient du toit',
        texte: 'Autour des vieilles rues, les fermes en pierre de taille ont été restaurées, mais elles gardent leurs volumes : cave, grange, grenier. Ici, le passeur peut avoir des ailes. Un **nid d’oiseau** abandonné sous les tuiles contient des plumes, et ces plumes nourrissent les larves de la **mite des vêtements**, qui gagnent ensuite les chambres. Un coffre ancien remonté d’une cave joue le même rôle. Nous demandons donc à voir le haut et le bas de la maison avant d’ouvrir la penderie.',
        photo: photoVille('cergy', 'maison-passeur.jpg', 'La maison du passeur à Cergy, maison basse à colombages et toit de tuiles plates au bord de la rue', 'La **maison du passeur**, souvenir du bac sur l’Oise : dans une maison ancienne, un nid vide ou un vieux coffre peut faire entrer les mites.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cergy_(95),_maison_du_passeur,_rue_Pierre-Vogler.jpg'),
      },
      {
        nom: 'Ham, Gency, le Brûloir : le passeur dort dans la grange',
        texte: 'Les anciens hameaux de la boucle de l’Oise ont des dépendances, des prés, parfois des animaux. Si vous y entreposez des **graines**, de l’aliment pour poules ou un sac de croquettes, la **mite alimentaire** a trouvé son embarcadère. Elle passe ensuite du bâtiment à la cuisine, au gré d’une porte ouverte ou d’un seau rapporté. Trier les placards sans visiter la grange revient à écouter la moitié de l’histoire.',
        photo: photoVille('cergy', 'ferme-ham.jpg', 'Ancienne ferme du hameau de Ham à Cergy, murs de moellons, volets rouges et grand toit de tuiles moussues', 'Une ancienne **ferme de Ham** : un sac de graines gardé dans une dépendance peut alimenter les mites de la cuisine.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cergy_(95),_Ham,_ancienne_ferme,_rue_de_Neuville_-_rue_de_la_Plaine.jpg'),
      },
      {
        nom: 'Saint-Christophe et l’Axe majeur : le passeur, c’est le mur',
        texte: 'Le quartier est né avec sa gare, en **1985**. Maisons de ville en bande et petits collectifs s’y touchent, ce qui multiplie les voisins de cloison. Un papillon de cuisine peut profiter d’une fenêtre, d’une porte ou d’une gaine commune. Avant de désigner l’autre côté du mur, nous vérifions pourtant le vôtre : la réserve de riz, les fruits secs, les pâtes. Une fois votre logement mis hors de cause, l’échange avec le voisin se fait sur des faits.',
        photo: photoVille('cergy', 'passerelle.jpg', 'La passerelle rouge de l’Axe majeur à Cergy, portique carré et garde-corps dans l’axe des étangs', 'La **passerelle rouge de l’Axe majeur** : entre deux logements mitoyens, une gaine ou une porte ouverte suffit au papillon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Passerelle_Axe_Majeur_-_Cergy_(FR95)_-_2020-09-05_-_1.jpg'),
      },
      {
        nom: 'Port-Cergy : le passeur prend le large',
        texte: 'Des résidences claires, des bateaux de plaisance à quai : les affaires peuvent aller du logement au bateau et revenir. Une couverture de laine, un pull marin, un coussin de plumes, un fond de biscuits peuvent rester à bord entre deux sorties. **Calme, ombre et laine**, il n’en faut pas plus à la mite des vêtements. Si vos trous apparaissent après une saison sur l’eau, contrôlez les sacs qui reviennent avant de les vider dans l’armoire.',
        photo: photoVille('cergy', 'port-cergy.jpg', 'Port-Cergy, immeubles à façade claire et tourelle d’angle au bord de l’eau, un bateau amarré', '**Port-Cergy** : une couverture de laine qui revient d’un bateau se contrôle avant de rejoindre la penderie.', 'Pline', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Port_de_Cergy_P1090759.JPG'),
      },
      {
        nom: 'Cergy-le-Haut : le passeur est en carton',
        texte: 'Le plus récent des trois quartiers de gare date de **1994**. Des murs jeunes, des placards nets, et des mites quand même : elles sont venues avec le **déménagement**. Un paquet de semoule voyagé d’une cuisine à l’autre, un tapis roulé, un lot de vêtements jamais redéballé. L’avantage d’un logement récent, c’est que la liste des suspects est courte. Nous ouvrons les cartons restés fermés, puis les étagères qui ont reçu leur contenu.',
        photo: photoVille('cergy', 'promenade-deux-bois.jpg', 'Grande pelouse, saule et pergolas blanches le long d’un bois, promenade des Deux Bois à Cergy-le-Haut', 'La **promenade des Deux Bois**, à Cergy-le-Haut : dans un logement récent, les mites peuvent être arrivées dans un carton.', 'D Chauvin - Ville de Cergy', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cergy_Hauts_de_Cergy_promenade_2_bois_D_Chauvin.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Passager de la cuisine ou de la penderie ? Identifier les mites à Cergy',
    intro: 'Savoir quel insecte a fait le voyage, c’est déjà savoir dans quel bagage regarder. Les ailes, la taille et l’endroit tranchent presque tous les cas.',
    items: [
      {
        nom: 'La voyageuse des provisions',
        texte: 'La mite alimentaire porte un manteau en deux parties : le haut **gris clair**, le bas **cuivré**. On la remarque sur un mur, près d’un placard ou d’une lampe. Sa femelle pond de **100 à 300 œufs** à portée de la nourriture. Elle ne grignote pas elle-même : le passager gourmand, c’est la larve, cachée dans le paquet.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** voyage dans les denrées sèches ; ses ailes ont deux couleurs bien séparées.' },
      },
      {
        nom: 'La voyageuse arrivée à terme',
        texte: 'Morte au fond d’un tiroir ou d’un carton de vaisselle, elle indique une étape du trajet. Cherchez autour une chenille **blanc sale à rosée** de 12 à 14 mm, ou un cocon dans un coin haut : la larve quitte sa denrée avant de se transformer. Un cocon vide derrière une étagère prouve un passage, pas forcément une présence actuelle.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans un carton : le signe que ses provisions ont voyagé avec elle.' },
      },
      {
        nom: 'La clandestine des lainages',
        texte: 'De **7 à 10 mm**, dorée, sans dessin sur l’aile, la mite des vêtements se tait et se terre. Elle évite la lumière, ce qui explique qu’on la découvre en dépliant un pull ou en vidant une valise. L’adulte ne se nourrit pas. Ses **40 à 50 œufs**, eux, donneront des larves affamées de laine, de soie ou de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, clandestine dorée des sacs et des valises que l’on n’ouvre plus.' },
      },
      {
        nom: 'Ce qu’elle laisse sur le quai',
        texte: 'Trous sans forme, poils rasés, fourreaux ou plaques de **soie**, grains colorés comme l’étoffe : la larve signe son séjour. Commencez par le col et les revers, là où la transpiration a marqué le tissu. Si vous ne trouvez que des peaux velues et aucun fil, le passager est sans doute une larve d’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves de mites** dans un lainage : tissu troué, petits grains, fibres manquantes.' },
      },
    ],
  },
  local: {
    titre: 'Quatre passeurs qui font entrer les mites dans un logement cergyssois',
    paras: [
      '**Le sac de courses.** C’est le plus banal. Une denrée peut être contaminée avant l’achat, dans un emballage intact en apparence. Farine, semoule, noix, légumes secs, épices, chocolat, croquettes : la mite alimentaire accepte une longue liste. Le passeur ne prévient pas, mais on peut lui imposer une douane : un **bocal en verre fermé** par produit. Si l’un d’eux était porteur, l’éclosion reste enfermée avec lui et vous la voyez au travers.',
      '**Le carton.** À Cergy, un ménage sur six environ avait emménagé depuis moins de deux ans en 2023 (Insee). Un déménagement mélange tout : le reste de riz de l’ancien appartement, le tapis roulé, la couette de plumes, les livres. Un carton « à trier plus tard » offre à la mite des vêtements ce qu’elle cherche, de l’ombre et du calme. Elle peut mettre d’**un mois à deux ans** pour boucler son cycle, bien assez pour que l’on oublie d’où elle est venue.',
      '**L’objet d’une autre vie.** Manteau d’occasion, chapeau de feutre, fauteuil récupéré, tapis donné par un proche : chacun porte l’histoire d’une armoire que vous n’avez jamais vue. Il n’y a pas lieu de s’en priver. Un lavage à chaud, un passage au sèche-linge ou un nettoyage à sec, avant l’entrée dans la penderie, vaut mieux qu’une découverte à l’automne.',
      '**Le voisinage.** Avec **82,6 %** d’appartements (Insee, 2023), la ville ajoute un passeur collectif : la gaine, le palier, la cuisine partagée d’une résidence. Une cuisine commune cumule les paquets de plusieurs personnes, et il suffit d’un étourdi. Dans ce cas, nous conseillons au gestionnaire une visite de tous les casiers le même jour plutôt que des tris individuels en ordre dispersé.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Cergy (95000) : fermer la traversée en quatre étapes',
    etapes: [
      { t: 'Le récit du voyage', x: 'Avant le rendez-vous, vous racontez ce qui est entré chez vous ces derniers mois : courses en gros, meuble, colis, retour d’étudiant, vêtements donnés. Une photo de l’insecte complète le tableau. Nous annonçons l’espèce et le prix, **dès 120 € TTC** pour une pièce ([grille des tarifs mites](/tarifs/mites)).' },
      { t: 'L’inspection des bagages', x: 'Le technicien commence par les suspects cités, puis remonte la chaîne : paquet, étagère, meuble, pièce. Côté textile, il retourne les tapis, ouvre les housses, palpe les doublures. Nous cherchons un foyer actif, pas seulement un ancien passage.' },
      { t: 'Le débarquement', x: 'Tout ce qui est perdu quitte le logement en sac clos. Les fentes, charnières et plinthes sont **aspirées** ; la **vapeur sèche** suit sur les supports qui la tolèrent. Si des larves se sont dispersées, un **insecticide ciblé** est déposé dans les interstices, à distance des aliments, du linge et du couchage.' },
      { t: 'La douane', x: 'Des **pièges à phéromones** signalent une éventuelle reprise. Nous réglons avec vous les entrées futures : bocaux, quarantaine des textiles d’occasion, cartons ouverts sans attendre. La **garantie 1 an** et l’attestation accompagnent la suite, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Cergy (95000) : cinq traversées types',
    cas: [
      { t: 'La colocation et ses trois étagères', x: 'Situation type : trois personnes, trois réserves, des papillons pour tout le monde. Chacun accuse l’étagère voisine. Le technicien ouvre tout, dans l’ordre, et peut remonter à un paquet de fruits secs oublié par une personne déjà partie. Un seul traitement pour la cuisine, un rangement en bocaux nominatifs ensuite.' },
      { t: 'La chambre d’étudiant et la valise de laine', x: 'Imaginons une valise fermée depuis la rentrée, avec un pull et une couverture au fond. À l’ouverture, un petit papillon blond s’échappe. Le contenu part au lavage à chaud ou au froid selon l’étiquette, la valise et le placard sont aspirés, les plinthes contrôlées.' },
      { t: 'Le manteau de seconde main', x: 'Acheté en bon état, accroché entre deux vestes, il présente des trous nouveaux au bout de quelques mois. Le col cachait peut-être des larves. Nous contrôlerions les pièces voisines, le fond du meuble et le tapis, avant de décider de l’étendue du traitement.' },
      { t: 'La ferme restaurée et ses pulls troués', x: 'Dans ce cas imaginé, la penderie est saine et les trous continuent. La trappe du grenier donne la réponse : un nid vide contre la charpente. Il serait retiré, l’endroit aspiré, puis les chambres situées dessous traitées dans leurs fentes.' },
      { t: 'La réserve d’un restaurant du Grand Centre', x: 'Un arrivage de farine suspecte, un service à assurer. Nous viendrions avant l’ouverture ou après la fermeture, pour isoler le lot avec le responsable, contrôler les sacs qui l’ont touché, nettoyer les rayonnages et laisser une attestation.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Cergy : qui paie quand le passeur est inconnu ?',
    paras: [
      'Le principe est simple : celui dont les affaires ont fait entrer les mites prend le traitement à sa charge. Dans un logement occupé depuis longtemps, il s’agit en général de l’**occupant**, qui a choisi ses provisions et rangé ses lainages.',
      'Reste la preuve, et elle se joue **à l’arrivée**. **66,2 %** des ménages de Cergy étaient locataires en 2023 (Insee). Selon l’article 6 de la loi du 6 juillet 1989, le logement remis doit être exempt d’espèces nuisibles et de parasites ; service-public.fr rattache cette absence à la notion de logement décent. Une photo des placards vides prise à l’état des lieux évite des semaines d’échanges.',
      'En résidence gérée ou en copropriété, une cuisine commune, une gaine ou un comble relèvent du **gestionnaire** ou du **syndic**. La désinsectisation des parties communes peut ensuite entrer dans les charges récupérables. Nous rédigeons une attestation qui nomme l’insecte et les pièces traitées, utile à tous ([les règles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour un traitement anti-mites à Cergy ?', a: 'Le prix part de **120 € TTC** pour une cuisine ou une penderie. Un logement entier, une cuisine collective ou un commerce demande un devis, gratuit et établi d’après vos photos ([tarifs mites](/tarifs/mites)).' },
    { q: 'Comment savoir par où les mites sont entrées dans mon appartement de Cergy ?', a: 'En listant ce qui est arrivé chez vous avant le premier papillon : achat en vrac, colis, meuble, vêtement donné. Le foyer se trouve en général près de l’un de ces objets. Si la liste ne donne rien, on regarde du côté du palier et des gaines.' },
    { q: 'Je loue une chambre en résidence étudiante : à qui signaler des mites ?', a: 'Au gestionnaire, par écrit et avec une photo, surtout si la cuisine est commune. Ne videz pas seul le casier des autres. Une inspection et un traitement de l’ensemble évitent que le même paquet recontamine tout le monde.' },
    { q: 'Je quitte mon logement de Cergy : comment ne pas emmener les mites ?', a: 'Ouvrez chaque denrée avant de la mettre en carton et jetez ce qui est douteux. Lavez les lainages, puis emballez-les propres et fermés. À l’arrivée, le carton de cuisine s’ouvre en premier, pas en dernier.' },
    { q: 'Le tapis que l’on m’a donné peut-il infester ma maison de Saint-Christophe ?', a: 'Oui, s’il contient de la laine et n’a jamais été contrôlé. Regardez l’envers et les bords, à la lampe : soie, grains, zones rasées. Au moindre signe, gardez-le roulé dans un plastique fermé et envoyez-nous une photo : le traitement dépendra de la matière.' },
    { q: 'Les graines gardées pour les poules, à Gency ou à Ham, attirent-elles les mites ?', a: 'Des grains secs dans un sac ouvert conviennent à la mite alimentaire. Un bac fermé, vidé et nettoyé avant chaque nouveau sac, limite le risque. Si des papillons volent dans la remise, son traitement se fait en même temps que celui de la cuisine.' },
    { q: 'Une couverture rangée dans un bateau à Port-Cergy peut-elle être mangée ?', a: 'Si elle est en laine et reste dans l’ombre, oui. Rapportez-la à la maison en fin de saison, lavez-la, puis rangez-la dans une housse close. Le retour d’un sac de bord est un bon moment pour contrôler ce qu’il contient.' },
    { q: 'Intervenez-vous dans une cuisine partagée ou un foyer à Cergy ?', a: 'Oui. Nous fixons la date avec le gestionnaire, chacun libère son étagère et nous passons l’ensemble en revue. Le règlement intérieur peut ensuite imposer des boîtes fermées : c’est la meilleure protection pour la suite.' },
    { q: 'En quoi la mite des vêtements diffère-t-elle de celle de la cuisine ?', a: 'Elle est unie et dorée, ne vole pas vers la lampe et ses larves ne touchent ni au riz ni à la farine. L’autre a deux couleurs et ignore votre penderie. Pour aller au détail : [les deux mites comparées](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Les larves peuvent-elles traverser un sachet en plastique ?', a: 'Un plastique fin ou un sachet pincé ne constitue pas une fermeture sérieuse. Préférez le verre ou une boîte rigide à joint. L’objectif est double : empêcher d’entrer et empêcher de sortir.' },
    { q: 'Un seul papillon, est-ce déjà une invasion ?', a: 'Pas nécessairement, il a pu entrer par une fenêtre. Mais il justifie dix minutes de contrôle dans les denrées sèches. S’il est suivi d’un deuxième au même endroit, l’hypothèse du visiteur isolé tombe.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune n’est connue à ce jour, et elles ne piquent pas. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes. Un aliment souillé se jette, par hygiène.' },
    { q: 'Pourquoi trouve-t-on des larves loin du paquet infesté ?', a: 'Parce qu’elles partent d’elles-mêmes. Une fois nourrie, la larve de mite alimentaire abandonne la denrée et grimpe vers l’angle du plafond pour tisser son cocon. L’endroit où vous la voyez est une arrivée, pas un départ.' },
    { q: 'Mon pull en coton est troué, est-ce une mite ?', a: 'C’est peu probable : les larves cherchent la laine, la soie, la fourrure, les plumes, le feutre ou le cuir. Regardez plutôt les pièces voisines qui contiennent ces matières. Une photo de l’étiquette et du trou évite un traitement inutile.' },
    { q: 'Le froid de l’hiver arrête-t-il les mites alimentaires ?', a: 'Pas dans un logement chauffé. À partir d’une vingtaine de degrés, les papillons sortent toute l’année. En revanche, un petit sac passé quatre jours au congélateur, à **−18 °C**, est débarrassé de ce qu’il portait.' },
    { q: 'Que valent les sachets de cèdre glissés dans une valise ?', a: 'Peu de chose contre des larves : l’université du Kentucky juge le cèdre rarement efficace. Ce qui protège une valise, c’est un contenu propre et une fermeture étanche. Quant aux vieilles boules au paradichlorobenzène, elles sont interdites comme biocide dans l’Union depuis 2008.' },
    { q: 'Combien de temps laisser un lainage au congélateur ?', a: 'Comptez **deux semaines au minimum**, entre −18 et −20 °C, dans un sac étanche. C’est la durée recommandée par English Heritage pour des textiles. En dessous, on prend le risque de ranger un vêtement encore habité.' },
    { q: 'Mes affaires seront-elles aspergées pendant le traitement ?', a: 'Non. Ni le linge, ni la literie, ni la nourriture ne reçoivent d’insecticide. Le produit, lorsqu’il est utile, va dans les fentes du meuble et le long des plinthes. Les textiles suivent leur propre circuit : lavage, nettoyage à sec, vapeur ou froid.' },
    { q: 'Vous déplacez-vous dans les villes voisines de Cergy ?', a: 'Oui : [Pontoise](/mites/pontoise), [Osny](/mites/osny), [Vauréal](/mites/vaureal) et [Éragny-sur-Oise](/mites/eragny-sur-oise) reçoivent la même équipe. Pour la méthode générale, voyez notre page [traitement des mites](/services/mites).' },
    { q: 'Que préparer avant votre arrivée à Cergy ?', a: 'Un accès au meuble ou à la penderie, et la liste de ce qui est entré chez vous récemment. Ne jetez pas tout : un paquet suspect fermé dans un sac renseigne le technicien. Pour réserver, appelez votre **exterminateur** au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Cergy', 'village, hameaux, quartiers de gare, Axe majeur'),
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
      titre: 'Se débarrasser des mites à Cergy (95000) : ce qu’il faut retenir en 7 points',
      points: [
        '**Une mite est transportée** : cherchez l’objet ou l’aliment arrivé juste avant elle.',
        '**Deux circuits** : les denrées sèches pour la mite alimentaire, la laine et les plumes pour celle des vêtements.',
        '**Chez soi d’abord** : on contrôle son logement avant de regarder le voisin.',
        '**Traitement complet** : tri, aspiration, vapeur sèche, froid, insecticide dans les fentes si besoin.',
        '**Tarif** : dès 120 € TTC la pièce, devis gratuit au-delà ([détail](/tarifs/mites)).',
        '**Suivi** : pièges de contrôle, attestation, garantie 1 an.',
        '**Urgence** : 7j/7, aucune majoration en soirée ou le week-end.',
      ],
    },
    barometre: 'Nos chiffres sur le cycle, les œufs et le froid viennent d’universités et d’organismes publics listés plus bas. Pour comprendre chaque voyage en détail : [d’où sortent les mites de cuisine](/blog/mites-alimentaires-cuisine) et [comment les mites gagnent une armoire](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez l’insecte sous un verre mais aucun nom à lui donner ? La galerie [identifier un nuisible](/identifier-nuisible) permet de comparer avant de nous écrire.',
    methodes: {
      titre: 'Quel traitement anti-mites selon ce qui a servi de passeur à Cergy ?',
      intro: 'Un paquet, un tapis et une cloison ne se traitent pas de la même manière. Nous partons du support contaminé et nous lui associons l’outil qui convient.',
      items: [
        { t: 'Le passeur est un aliment : on l’écarte', x: 'La denrée infestée ne se soigne pas, elle sort. L’étagère, elle, s’aspire jusque dans ses perforations. Les produits voisins sont ouverts et reclassés un à un.' },
        { t: 'Le passeur est un meuble : vapeur sèche', x: 'Un buffet ou un fauteuil d’occasion se traite à la chaleur, joint après joint, quand le bois ou le tissu le permet. Aucun produit, mais aucune protection durable non plus.' },
        { t: 'Le passeur est un lainage : lavage ou froid', x: 'Le lavage à chaud et le sèche-linge pour ce qui les supporte, le nettoyage à sec ou le froid prolongé pour la soie, la fourrure et les mailles fines.' },
        { t: 'Le passeur est le bâtiment : insecticide ciblé', x: 'Fente de plinthe, dos de placard, passage de tuyau : un technicien Certibiocide y dépose le produit utile, en petite quantité, une fois la pièce préparée.' },
        { t: 'Et pour la suite : le piège témoin', x: 'Il attire des mâles et rien d’autre. On ne lui demande pas d’éliminer, seulement de dire si quelqu’un traverse encore.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier vos mites à Cergy',
      items: [
        { t: 'L’origine avant le produit', x: 'Nous remontons au transporteur. C’est ce qui sépare une élimination durable d’un simple répit.' },
        { t: 'Un avis sur photo', x: 'Espèce et prix sont donnés à distance, sans frais, dès que l’image est lisible.' },
        { t: 'Des techniciens certifiés', x: 'Chaque intervenant détient le Certibiocide et explique ce qu’il fait avant de le faire.' },
        { t: 'Un tarif sans surprise d’horaire', x: 'Le dimanche coûte le même prix que le mercredi, à partir de 120 € TTC.' },
        { t: 'L’habitude du collectif', x: 'Résidences, colocations, copropriétés : nous savons organiser un contrôle à plusieurs.' },
        { t: 'Un engagement écrit', x: 'Garantie d’un an et attestation à transmettre à qui la demande. Véhicule banalisé si vous le préférez.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Cergy : bloquer les allers et retours',
      faire: [
        'Enfermer le **paquet suspect** dans un sac noué, hors de la cuisine.',
        'Garder **un insecte**, même mort, ou sa photo.',
        'Dresser la **liste des objets** entrés depuis trois mois.',
        'Emballer séparément chaque **lainage atteint**.',
        'Prévenir les **colocataires** ou le gestionnaire si la cuisine est partagée.',
      ],
      eviter: [
        'Donner ou prêter un **textile** de l’armoire touchée.',
        'Transporter les **provisions** chez un proche « pour les mettre à l’abri ».',
        'Traiter soi-même les **étagères** avec un aérosol insecticide.',
        'Laisser un carton de cuisine **ouvert** au milieu de la pièce.',
        'Rapporter un **sac de graines** entamé dans le logement.',
      ],
      note: 'Pas de papillon, pas de soie, mais des peaux de larves velues au pied d’un tapis : lisez notre article sur [les anthrènes](/blog/anthrenes-origine-traitement), un autre passager des lainages.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Cergy tient compte de trois éléments : l’espèce, le nombre de supports contaminés et la présence ou non d’une cuisine partagée. Il est fixé avant le déplacement.',
    garantie: {
      titre: 'Et si une mite refait la traversée ? Notre garantie à Cergy',
      paras: [
        'Dans les jours qui suivent le traitement, un papillon peut encore éclore d’un cocon ancien. Ce n’est pas forcément une nouvelle arrivée, et des aliments bien enfermés lui laissent peu d’endroits où pondre.',
        'Si les signes reprennent, larves, fils de soie ou trous neufs, appelez : pendant **un an**, nous revenons enquêter et retraiter si besoin. Nous vérifierons notamment si un nouvel objet a ouvert un second passage.',
      ],
    },
    pros: {
      titre: 'Professionnels de Cergy : contrôler ce qui entre, protéger ce qui est stocké',
      intro: 'L’Insee compte **2 079 établissements employeurs** dans la commune fin 2024. Quand on vend, cuisine ou loge, la marchandise reçue est le premier passeur à surveiller.',
      items: [
        { t: 'Restauration et boulangerie', x: 'Un point de contrôle à la livraison, puis en réserve. Nous traitons les rayonnages et gardons une trace écrite, comme l’attend le règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Dix hôtels et une résidence de **520 places** selon l’Insee : literie de plumes, plaids et moquettes demandent un contrôle entre deux séjours, chambre après chambre.' },
        { t: 'Résidences pour étudiants', x: 'Cuisines communes et chambres libérées en fin d’année se visitent d’un seul tenant. Le gestionnaire reçoit une attestation par local traité.' },
        { t: 'Boutiques de vêtements et seconde main', x: 'Chaque dépôt peut porter des larves. Nous traitons la réserve et conseillons un sas de quarantaine avant la mise en rayon ([nos services aux professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination : tenir la douane chez soi à Cergy',
      items: [
        { t: 'Un bocal par denrée', x: 'Transparent, avec un joint. On voit ce qui se passe et rien ne circule d’un produit à l’autre.' },
        { t: 'Une quarantaine pour l’occasion', x: 'Vêtement, tapis ou coussin d’une autre maison : nettoyage d’abord, penderie ensuite.' },
        { t: 'Des cartons ouverts dans le mois', x: 'Ceux qui contiennent de la laine ou de la nourriture passent avant la vaisselle et les livres.' },
        { t: 'Des bagages vidés jusqu’au fond', x: 'Après un voyage, aspirez la valise et lavez l’écharpe restée dans la poche.' },
        { t: 'Un œil sur la toiture', x: 'Hors saison de nidification, un nid vide se retire. Les plumes sont un pont vers vos lainages.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Cergy (95000) : quand la traversée doit s’arrêter ce soir',
      paras: [
        'Des larves dans la cuisine d’une résidence, un déménagement prévu demain, un stock de boutique qui se troue : ces cas sont traités en **urgence**, sept jours sur sept, sans supplément pour l’heure tardive ni pour le jour férié.',
        'Composez le **07 68 07 72 19** ou envoyez une image sur WhatsApp. Un **exterminateur de mites** vous indique quoi enfermer et quoi ne pas déplacer, puis fixe le prix du traitement et le passage à Cergy, par l’A86 et l’A15.',
      ],
    },
    mairieNote: 'Pour un logement privé de Cergy, la **mairie** n’intervient pas contre des mites. Adressez-vous au **bailleur**, au gestionnaire de la résidence ou au **syndic**. Si l’insalubrité d’un logement est en cause et que rien ne bouge, un signalement au service d’hygiène de la commune devient légitime.',
  },
}

export default fiche
