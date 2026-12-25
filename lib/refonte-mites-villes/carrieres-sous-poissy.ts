// Mites à Carrières-sous-Poissy (25/12/2026). Angle : le sas. L’écluse de la Dérivation ne garde jamais ses deux portes ouvertes ; un logement sans mites a, lui aussi, un lieu d’attente entre le dehors et le placard.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/carrieres-sous-poissy.txt, infos.py et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78123', 'Carrières-sous-Poissy')
const INSEE = { label: 'Insee, dossier complet, Carrières-sous-Poissy (78123) : logements par type et époque, emménagement, statut, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78123' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une écluse a deux portes et ne les ouvre jamais ensemble : ce qui arrive patiente dans le sas. À Carrières-sous-Poissy, où celle de la Dérivation a donné naissance à une île, l’idée vaut pour vos placards. Nous traitons les mites déjà passées, puis nous vous aidons à installer un sas pour les suivantes.',
  societe: {
    titre: 'Société de désinsectisation à Carrières-sous-Poissy (78955) : les mites sont entrées, et maintenant ?',
    paras: [
      'Un paquet de riz, un plaid d’occasion, un carton venu d’un autre logement : tout cela franchit votre porte et rejoint directement le placard. Il n’y a qu’une porte, jamais de sas. La **mite alimentaire** passe avec les denrées sèches, la **mite des vêtements** avec la laine, la plume, le feutre ou la fourrure. Une fois à l’intérieur, chacune ouvre son propre bassin.',
      'Notre **société de désinsectisation** intervient dans les deux sens. Vers l’aval d’abord : repérer la réserve infestée, l’évacuer, assainir les fentes où les larves sont allées se transformer. Vers l’amont ensuite : décider avec vous de l’endroit où un achat ou un vêtement attendra désormais son contrôle. Un traitement sans cette seconde moitié laisse la porte battante.',
      'Les techniciens, tous **Certibiocide**, partent de **Saint-Maurice** et gagnent la rive droite de la Seine par l’A86 et l’A14. Soir, samedi, dimanche : le prix ne bouge pas. Vous cherchez un autre insecte ou un rongeur ? Voyez [punaises de lit à Carrières-sous-Poissy](/punaises-de-lit/carrieres-sous-poissy) et [dératisation à Carrières-sous-Poissy](/deratisation/carrieres-sous-poissy).',
    ],
  },
  chiffres: [
    { valeur: '40,2 %', texte: 'des résidences principales de la ville ont été achevées entre 2006 et 2020 : du neuf en quantité, donc des emménagements et des cartons.', source: INSEE },
    { valeur: '41,8 %', texte: 'des ménages carriérois sont arrivés dans leur logement depuis moins de cinq ans.', source: INSEE },
    { valeur: '4 jours', texte: 'à −18 °C : la durée du sas pour un petit sac de graines ou de céréales.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C : la durée du sas pour un textile en laine, bien emballé.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Carrières-sous-Poissy : où installer le sas, de Saint-Blaise à la Dérivation',
    intro: 'La commune occupe l’intérieur d’une boucle de la Seine, avec un bourg ancien, des quartiers récents, des étangs et une île habitée. L’entrée des mites et leur cachette changent selon l’endroit, le principe des deux portes reste le même.',
    zones: [
      {
        nom: 'L’écluse et les Bords-de-Seine',
        texte: 'Un long bassin de pierre, des arbres, le fleuve au bout : le quartier vit à côté d’un sas grandeur réelle. Dans les logements récents construits près du fleuve, le sas peut tenir sur une tablette : une caisse rigide, à couvercle, où les achats secs attendent d’être ouverts et versés en bocaux. Ce petit détour évite de mêler un sachet douteux aux réserves saines. Quand le mal est fait, nous contrôlons d’abord le **placard le plus chaud**, près du four ou du réfrigérateur.',
        photo: photoVille('carrieres-sous-poissy', 'ecluse.jpg', 'Le long bassin maçonné de l’écluse de la Dérivation, bordé d’arbres', 'L’**écluse de la Dérivation** : deux portes, jamais ouvertes ensemble. Un bon modèle pour l’arrivée des courses.', 'Frederic Masson', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecluse_derivation.JPG'),
      },
      {
        nom: 'L’île de la Dérivation',
        texte: 'Île artificielle, habitée, exposée aux crues : quand un sous-sol est menacé par l’eau, on peut être tenté de monter ses affaires à l’étage dans l’urgence. Un tapis ou un sac de couvertures arrive alors dans une chambre **sans contrôle**, avec ses éventuelles larves. Prévoyez l’inverse : une pièce de transit, un drap clair au sol, un regard sur chaque pli avant de ranger. Pour une maison de l’île, notre visite inclut le garage et les combles.',
        photo: photoVille('carrieres-sous-poissy', 'derivation.jpg', 'Des maisons alignées au bord de la Seine sur l’île de la Dérivation', 'Les maisons de l’**île de la Dérivation** : un tapis remonté du sous-sol se contrôle avant d’entrer dans une chambre.', 'frederic masson', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ile_derivation.jpg'),
      },
      {
        nom: 'Saint-Louis, les Étangs et la Galiotte',
        texte: 'L’étang de la **Galiotte** et ses cabanes au bord de l’eau rappellent qu’un lieu de loisir est aussi un lieu de stockage. Si vous possédez un cabanon ou un abri, une couverture de laine, un coussin de plumes ou un paquet de biscuits peuvent y attendre d’une saison à l’autre. Rapportés à la maison, ils passent **par le sas** : un sac fermé, un examen en pleine lumière, puis le lavage ou la poubelle. Les biscuits entamés, eux, ne font pas le voyage du retour.',
        photo: photoVille('carrieres-sous-poissy', 'galiotte.jpg', 'L’étang de la Galiotte et ses cabanes en bois sur la rive opposée', 'L’**étang de la Galiotte** : la couverture qui revient d’un cabanon mérite un examen avant l’armoire.', 'Laurentre', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Etang_de_la_Galiotte.jpg'),
      },
      {
        nom: 'Le parc du Peuple de l’herbe et ses lisières',
        texte: 'Prairie, plan d’eau, sentier : le parc est un lieu de promenade. Si vous y sortez un chien, pensez à ce qui l’attend au retour : ses **croquettes** forment une réserve à part, facile à négliger quand le sac est grand et que le fond n’est jamais vidé. C’est l’un des aliments cités par l’université du Kentucky pour la mite de cuisine. Un seau hermétique, lavé et séché avant chaque remplissage, joue ici le rôle de la seconde porte.',
        photo: photoVille('carrieres-sous-poissy', 'peuple-de-l-herbe.jpg', 'Un promeneur sur le sentier du parc du Peuple de l’herbe, devant un plan d’eau', 'Le **parc du Peuple de l’herbe** : au retour de la promenade, pensez au sac de croquettes, réserve appréciée des mites.', 'Georgia GARCIA', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:PPDH_Promenade.jpg'),
      },
      {
        nom: 'Le bourg, Saint-Blaise et les Arpents',
        texte: 'D’anciennes **carrières de moellons** servent encore de caves à certains habitants, d’après Wikipédia. Une cave est fraîche et tranquille : parfaite pour des bouteilles, mauvaise pour la laine. L’obscurité et le calme conviennent aux larves de la mite des vêtements, et un tapis roulé contre un mur de pierre peut les entretenir longtemps. Si vos pulls s’abîment dans les étages, demandez-vous ce qui est resté en bas. Dans le bourg comme à Saint-Blaise, nous proposons donc de commencer la visite par le sous-sol, s’il y en a un, puis de remonter pièce après pièce jusqu’à la penderie.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Carrières-sous-Poissy : contrôler l’identité à l’entrée',
    intro: 'Un éclusier regarde ce qui se présente avant de manœuvrer. Faites de même : couleur de l’aile, taille, lieu de la rencontre. Quatre images pour vérifier les papiers de votre visiteur.',
    items: [
      {
        nom: 'Passagère des denrées : la mite aux ailes bicolores',
        texte: 'Tête et base des ailes **grises**, extrémité **brun cuivré** : la **pyrale des fruits secs** ne ressemble à aucune autre petite bête de cuisine. Elle voyage à l’état d’œuf ou de larve, dans le paquet, et sort papillon chez vous. Sa ponte, **100 à 300 œufs**, éclot en deux à quatorze jours.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale** adulte : entrée invisible dans un paquet, repérée seulement une fois ses ailes déployées.' },
      },
      {
        nom: 'La même, au terme du voyage',
        texte: 'Un corps sec sur un rail de tiroir n’est pas anodin : il laisse penser qu’un cycle s’est achevé dans la pièce ou tout près. Avant de le jeter, regardez autour. Des **fils blanchâtres** relient les céréales, une larve d’un peu plus d’un centimètre longe la corniche, un cocon ferme l’angle du plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : l’aile reste bicolore, le diagnostic reste possible.' },
      },
      {
        nom: 'Passagère des lainages : la mite dorée',
        texte: 'Elle mesure de **7 à 10 mm**, luit comme du laiton et déteste être éclairée. Une fois adulte, elle ne prend plus aucune nourriture. Son bagage dangereux, ce sont ses **40 à 50 œufs**, posés à même la fibre. Vous la croiserez dans un placard calme plutôt que dans une pièce de passage, et rarement autour d’une lampe.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : discrète à l’entrée, elle se remarque surtout quand on déplace un manteau.' },
      },
      {
        nom: 'Marchandise abîmée : la laine percée',
        texte: 'Des trous d’inégale largeur, un duvet disparu par plaques, de fines boulettes de la **couleur du tissu** : la larve est passée. Elle peut encore se trouver là, cachée dans un étui de soie sous le revers. Si vous ne voyez que des peaux velues abandonnées, le coupable est un **anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Une **laine percée** : ce que l’on découvre quand un textile est entré sans contrôle, puis resté immobile.' },
      },
    ],
  },
  local: {
    titre: 'Par quelles portes les mites entrent dans un logement carriérois',
    paras: [
      '**La porte des cartons.** Carrières-sous-Poissy a changé de taille : 6 169 logements en 2012, 8 978 en 2023 selon l’Insee. Derrière ces chiffres, des foyers qui s’installent, et des caisses qui passent d’une cuisine à une autre avec, parfois, leurs épices et leurs fonds de farine. Emménager est le meilleur moment pour trier, et le pire pour ranger vite. Un seul carton d’épicerie ouvert sur le plan de travail, contrôlé, puis vidé avant de passer au suivant : voilà un sas qui ne coûte rien.',
      '**La porte des courses.** Elle s’ouvre plusieurs fois par semaine. Un paquet peut contenir des œufs avant même d’être acheté, sans que rien ne le montre. Le sas consiste à ne jamais poser un achat sec directement sur une réserve ouverte. Versez, regardez, fermez. Si le doute porte sur un petit sac de graines, le congélateur à −18 °C offre un sas de **quatre jours**.',
      '**La porte des bonnes affaires.** Un fauteuil de récupération, un manteau de seconde main, un tapis donné par une tante : ces objets ont eu une vie avant vous. Pour un textile lavable, le lavage à chaud fait office d’écluse. Pour une fourrure ou un feutre, il faut **deux semaines de grand froid** au minimum, dans un sac étanche.',
      '**La porte du toit.** On l’oublie, car on ne l’ouvre pas soi-même. Un **nid** délaissé dans une avancée de toiture ou un coffre de volet contient des plumes, dont se nourrissent les larves de la mite des vêtements. Dans une ville où près d’un quart des logements sont des maisons, cette quatrième porte mérite un contrôle, une fois les oiseaux partis. En immeuble, c’est au gestionnaire de vérifier la toiture ; signalez-lui un nid visible depuis votre fenêtre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Carrières-sous-Poissy (78955) : la manœuvre complète',
    etapes: [
      { t: 'Porte d’amont : le diagnostic', x: 'Vous nous montrez l’insecte ou le dégât sur WhatsApp. Nous disons laquelle des deux mites est entrée et à quel prix nous pouvons la faire sortir : **120 € TTC, prix de départ** pour une cuisine ou une chambre, devis offert pour le reste ([tarifs du traitement des mites](/tarifs/mites)).' },
      { t: 'Le bassin : la recherche', x: 'Lampe à la main, le technicien inspecte ce qui est stocké, puis ce qui l’entoure : taquets, rails, plinthes, doublures, dessous de tapis. Au fil de la visite, il distingue les objets qui peuvent rester, ceux qui doivent patienter dans un sac et ceux qui partent.' },
      { t: 'La vidange : le traitement', x: 'Les larves et cocons sont **aspirés**. Les surfaces compatibles passent à la **vapeur sèche**, les étoffes sensibles au **froid**. Les vides inaccessibles reçoivent, si nécessaire, un **insecticide professionnel** appliqué avec précision. Rien n’en est déposé sur une denrée, un vêtement ou une literie.' },
      { t: 'Porte d’aval : la remise en service', x: 'Vous regarnissez les placards selon nos consignes. Un **piège à phéromones** surveille les mâles pendant ce temps. L’attestation vous est remise, et la **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Carrières-sous-Poissy (78955) : cinq passages types',
    cas: [
      { t: 'Le premier appartement, trois mois plus tard', x: 'Cas type d’un jeune ménage : logement neuf, cartons d’épicerie transférés tels quels, papillons au printemps. La source est un sachet de noix venu de l’ancienne adresse. Après le tri, les trous des meubles sont aspirés et les fentes traitées.' },
      { t: 'La maison de l’île après une alerte de crue', x: 'Imaginons des tapis montés en hâte dans une chambre. L’eau n’est pas venue, mais des mites dorées se montrent. Les tapis redescendent dans une pièce vide, sont aspirés des deux côtés, puis soignés selon leur fibre. La chambre est contrôlée du lit aux plinthes, car des larves tombées d’un tapis peuvent y rester.' },
      { t: 'Le manteau acheté d’occasion', x: 'Imaginez-le en laine épaisse, suspendu le soir même parmi les autres. Quelques mois passent, un col voisin s’éclaircit. Dans cette situation type, on isole chaque lainage, on nettoie ce qui peut l’être et on traite le meuble vide. Le prochain achat attendra dans un sac, le temps d’être lavé, nettoyé ou passé au froid.' },
      { t: 'La cave taillée dans la pierre', x: 'Bouteilles à gauche, malle à droite. La malle contient un tapis et des rideaux de laine. Un adulte s’en échappe à l’ouverture. Le contenu est trié sur place pour ne rien remonter d’infesté, puis la malle est aspirée, traitée et laissée ouverte.' },
      { t: 'La salle associative et ses costumes', x: 'Théâtre, chorale : dans ce scénario, une réserve de costumes se partage entre plusieurs groupes. Un chapeau de feutre rongé alerte la responsable. Nous examinons l’ensemble, séparons les matières animales des tissus synthétiques, puis traitons le local vide, sur devis. Les pièces délicates passent au froid avant de retrouver leur cintre.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Carrières-sous-Poissy : à qui incombe le coût du traitement ?',
    paras: [
      'Suivez la porte. Ce que l’occupant a fait entrer, denrées ou textiles, reste à **sa charge**, traitement compris. Cette règle d’usage s’applique au locataire comme au propriétaire qui habite chez lui.',
      'Ce qui était déjà dans le bassin au moment de la remise des clés engage le **bailleur**. Il doit un logement décent, sans infestation d’espèces nuisibles et parasites, en vertu de l’article 6 de la loi du 6 juillet 1989. La ville compte **59,4 % de ménages locataires** (Insee, 2023) : si vous venez de signer, ouvrez les meubles vides avant d’y poser quoi que ce soit, et gardez des photos.',
      'Le **syndic**, enfin, tient les portes communes : toiture, caves, local à poussettes. Les frais de désinsectisation de ces espaces peuvent figurer dans les charges récupérables. Les démarches, situation par situation, sont abordées dans notre guide [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les mites à Carrières-sous-Poissy ?', a: '**120 € TTC** est le prix de départ, pour une pièce. Une maison, un logement entier ou une réserve professionnelle font l’objet d’un devis offert, établi sur photos ([page tarifs](/tarifs/mites)).' },
    { q: 'En quoi consiste exactement un sas contre les mites ?', a: 'C’est une étape entre l’achat et le placard : une caisse fermée pour les denrées, un sac étanche pour les textiles. On y contrôle, on lave ou l’on congèle, puis on range. Rien ne va directement de la rue à l’étagère.' },
    { q: 'J’emménage dans un programme neuf : que dois-je faire des provisions de mon ancien logement ?', a: 'Triez-les **avant** le départ. Tout paquet ouvert, collant ou parcouru de fils reste derrière vous, dans un sac fermé. Le reste voyage en bocaux. Vous éviterez peut-être un premier traitement anti-mites dans une cuisine qui n’a jamais servi. Même tri pour les lainages : lavés avant le carton, pas après.' },
    { q: 'Ma maison de l’île a un garage où je garde des graines : est-ce raisonnable ?', a: 'Oui, dans un bidon à joint, rempli en petite quantité et vidé jusqu’au fond avant d’être regarni. Un sac en papier ou en toile, non. Si des papillons bicolores volent déjà dans le garage, videz-le de tout aliment avant notre visite.' },
    { q: 'Peut-on stocker de la laine dans une cave creusée dans la roche ?', a: 'Mieux vaut éviter. Le calme et l’obscurité profitent aux larves. Si vous n’avez pas d’autre place, lavez d’abord, choisissez une housse étanche et ouvrez-la régulièrement pour contrôler les plis.' },
    { q: 'Le tapis de mon cabanon sent le renfermé, faut-il craindre des mites ?', a: 'L’odeur ne prouve rien. Retournez-le en plein jour et regardez la trame, les bords, les franges. Des tubes de soie ou des crottes colorées sont de vrais indices. Dans le doute, laissez-le dehors dans un sac et envoyez une photo.' },
    { q: 'Les étangs et la Seine favorisent-ils les mites ?', a: 'Aucune donnée ne permet de le soutenir. Les moucherons du bord de l’eau ne sont pas des mites. Fiez-vous aux ailes : bicolores pour celle des aliments, dorées et unies pour celle des lainages. Regardez aussi l’heure et le lieu : un insecte qui sort d’un placard fermé ne vient pas de la berge.' },
    { q: 'Mon voisin du dessus a eu des mites : dois-je faire traiter aussi ?', a: 'Commencez par contrôler. Sans larve, sans soie et sans papillon chez vous, un traitement n’a pas d’objet. Fermez vos denrées en bocaux et restez attentif pendant quelques semaines. Si un adulte se présente, ouvrez vos réserves une par une.' },
    { q: 'D’où sortent les papillons si tous mes paquets sont intacts ?', a: 'D’un produit auquel vous ne pensez pas : tisane, épices, chocolat oublié, fleurs séchées, nourriture de l’animal. Ou de cocons déjà formés dans une fente. Une larve quitte sa nourriture avant de se transformer.' },
    { q: 'La mite alimentaire peut-elle s’attaquer à mes pulls ?', a: 'Non. Ses larves vivent de denrées sèches et ne digèrent pas votre garde-robe. L’inverse est vrai aussi : la mite des vêtements ignore la semoule. Si les deux pièces sont touchées, il y a deux infestations, et deux traitements à prévoir le même jour.' },
    { q: 'Comment laver un vêtement où j’ai trouvé des larves ?', a: 'À la température la plus haute permise par l’étiquette, puis au sèche-linge si la fibre l’accepte. Le nettoyage à sec convient aux pièces structurées, manteaux et costumes. Transportez-le jusqu’à la machine dans un sac fermé.' },
    { q: 'Et si la laine ne supporte ni l’eau chaude ni le sèche-linge ?', a: 'Choisissez le froid : sac étanche, congélateur entre −18 et −20 °C, **quatorze jours au moins**. Sortez le sac sans l’ouvrir et laissez-le tiédir. Vous l’ouvrirez une fois revenu à la température de la pièce, pour examiner les coutures et retirer les traces de soie avant de ranger le vêtement.' },
    { q: 'Un sachet parfumé dans l’armoire remplace-t-il un traitement ?', a: 'Non. Une odeur ne retire ni œufs ni larves, et même le bois de cèdre s’avère rarement efficace selon l’université du Kentucky. Les anciennes boules au paradichlorobenzène sont, elles, interdites comme biocide en Europe depuis 2008.' },
    { q: 'Peut-on se passer d’insecticide ?', a: 'Dans une infestation limitée, le tri, l’aspiration, la vapeur sèche et le froid peuvent faire l’essentiel. Dès que les larves se sont réparties dans des vides, un produit ciblé devient utile. Le choix se discute sur place, support par support.' },
    { q: 'Combien de papillons faut-il voir pour parler d’infestation ?', a: 'Un seul justifie un contrôle, plusieurs soirs de suite confirment une source. Plus vous en comptez, plus l’histoire est ancienne. Cherchez alors un paquet commencé il y a longtemps, pas celui de la semaine.' },
    { q: 'Les mites transmettent-elles quelque chose à l’homme ?', a: 'Aucune maladie connue, et aucune piqûre. La mite des vêtements peut en revanche déclencher une réaction allergique chez certaines personnes. Si vous toussez ou si votre peau réagit, consultez un médecin, puis faites traiter la pièce.' },
    { q: 'Quand peut-on ranger la cuisine après le traitement ?', a: 'Après une aspiration et une vapeur sèche, dès que les surfaces sont sèches. Après un insecticide dans les fentes, au terme du délai annoncé par le technicien. Profitez-en pour verser chaque denrée dans son bocal définitif.' },
    { q: 'La garantie joue-t-elle si les mites reviennent au bout de six mois ?', a: 'Oui, elle vaut **un an**. Appelez, décrivez ce que vous voyez, envoyez une image. Nous vérifions s’il s’agit du même insecte, nous reprenons la recherche et nous traitons à nouveau si besoin.' },
    { q: 'Allez-vous aussi dans les villes d’en face ?', a: 'Oui. De l’autre côté du fleuve, voyez [mites à Poissy](/mites/poissy) et [mites à Achères](/mites/acheres). Pour toute autre commune de la région, partez de la page [désinsectisation des mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous un dimanche ?', a: 'Comme un mardi : au **07 68 07 72 19** ou par message WhatsApp. Le tarif est identique. Ayez sous la main une photo et le nom de votre quartier, le devis n’en sera que plus rapide.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Carrières-sous-Poissy', 'île et écluse de la Dérivation, quartiers, carrières, étangs'),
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
      titre: 'Se débarrasser des mites à Carrières-sous-Poissy (78955) : 7 consignes d’éclusier',
      points: [
        '**Identifier** : papillon bicolore en cuisine, papillon doré près des lainages.',
        '**Retenir** : aucun achat sec, aucun textile ancien ne va droit au placard.',
        '**Évacuer** : le produit infesté sort dans un sac fermé, et ne revient pas.',
        '**Assainir** : aspiration, vapeur sèche, froid, insecticide localisé au besoin.',
        '**Chiffrer** : 120 € TTC pour commencer, devis offert ([tarifs](/tarifs/mites)).',
        '**Surveiller** : un piège compte les mâles, la garantie court sur un an.',
        '**Appeler** : urgence possible chaque jour, au même prix le soir et le week-end.',
      ],
    },
    barometre: 'Les durées de congélation, de ponte et de développement reprises ici sont sourcées en bas de page. Pour préparer votre sas, lisez aussi [comment les mites alimentaires arrivent en cuisine](/blog/mites-alimentaires-cuisine) et [comment protéger ses vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Contrôle d’identité difficile ? Comparez votre insecte avec les photos de la page [identifier un nuisible](/identifier-nuisible) ou avec [les deux mites mises face à face](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Quel traitement anti-mites à Carrières-sous-Poissy ? Cinq manœuvres possibles',
      intro: 'Une écluse se manœuvre selon le bateau et le niveau de l’eau. Un traitement se règle selon la matière et l’étendue de l’infestation. Voici ce que nous pouvons engager, seul ou combiné, une fois la source trouvée et les placards vidés.',
      items: [
        { t: 'L’aspiration, à chaque passage', x: 'Elle vide le bassin de ce qui bouge et de ce qui dort : larves, œufs, cocons. Les glissières, les taquets et le revers des tapis sont repris deux fois.' },
        { t: 'La vapeur sèche, sur support solide', x: 'Un jet très chaud, peu mouillant, qui pénètre un joint ou une moquette. L’effet est immédiat et ne dure pas, d’où un parcours sans trou.' },
        { t: 'Le froid, pour ce qui craint la chaleur', x: 'Un vrai sas, long et silencieux. Il suppose un sac fermé, un appareil assez froid et le respect du délai jusqu’au dernier jour.' },
        { t: 'L’insecticide, dans les vides', x: 'Derrière un meuble fixé, sous une plinthe, dans une rainure. Un technicien certifié l’applique une fois le placard vide, et fixe l’heure de réouverture.' },
        { t: 'Le piège à phéromones, en vigie', x: 'Il annonce les passages de mâles. Il n’en empêche aucun, ce qui en fait un bon observateur et un mauvais remède.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Carrières-sous-Poissy : ce que vous y gagnez',
      items: [
        { t: 'Un traitement et une organisation', x: 'Nous repartons quand vous savez où un achat douteux doit attendre, pas seulement quand la pièce est traitée.' },
        { t: 'Un coût fixé d’entrée', x: 'Il est donné avant la visite, à partir de 120 € TTC, et ne varie pas selon l’heure.' },
        { t: 'Un œil sur le neuf et sur l’ancien', x: 'Appartement livré récemment, pavillon, cave de pierre : la recherche change, la rigueur reste.' },
        { t: 'Des méthodes combinées', x: 'Mécaniques, thermiques ou chimiques, dans l’ordre qui convient à vos matériaux et aux personnes du foyer.' },
        { t: 'Une venue sans bruit', x: 'Véhicule neutre disponible à la demande, pour garder l’affaire entre nous.' },
        { t: 'Une preuve de passage', x: 'L’attestation convient à un bailleur, à une copropriété ou à un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Mites à Carrières-sous-Poissy : fermer les portes avant notre arrivée',
      faire: [
        'Suspendre toute **nouvelle entrée** dans le placard touché.',
        'Dédier une **caisse à couvercle** aux courses en attente.',
        'Enfermer les lainages suspects par **petits lots**.',
        'Repérer le **premier endroit** où vous avez vu l’insecte.',
        'Inspecter ce qui vient d’une **cave**, d’un abri ou d’un don.',
      ],
      eviter: [
        'Vider un placard dans un **autre placard**.',
        'Noyer les rails sous un **aérosol** acheté en rayon.',
        'Transporter un tapis atteint **sans l’emballer**.',
        'Débrancher trop tôt le **congélateur** qui sert de sas.',
        'Accuser l’immeuble avant d’avoir ouvert **vos paquets**.',
      ],
      note: 'Un lainage troué sans fil de soie, des mues poilues sur le rebord de la fenêtre : lisez notre article sur [les anthrènes](/blog/anthrenes-origine-traitement), autre passager clandestin des maisons.',
    },
    tarifsIntro: 'À Carrières-sous-Poissy, le tarif d’un traitement contre les mites tient à trois portes : l’espèce, les pièces touchées, les objets à soigner à part. Nous le calculons d’après vos images, sans engagement.',
    garantie: {
      titre: 'Une année de garantie contre les mites à Carrières-sous-Poissy',
      paras: [
        'Quand les portes se ferment, il reste toujours un peu d’eau dans le bassin. Un papillon sorti d’un ancien cocon, quelques jours après le traitement, correspond à ce reste. Il disparaît, et les suivants se font plus rares. Gardez vos bocaux fermés et le piège en place pendant cette période.',
        'Si le niveau remonte, avec des larves ou des captures qui s’accumulent, vous êtes couvert pendant **un an** : nouvelle recherche, nouveau traitement si besoin, et vérification du sas mis en place.',
      ],
    },
    pros: {
      titre: 'Commerces, hébergements et associations de Carrières-sous-Poissy : un sas professionnel',
      intro: 'Une zone d’activité, un hôtel, une résidence de tourisme de 276 lits, des salles associatives : chaque livraison et chaque séjour est une porte. Les interventions se font sur devis, à l’heure qui vous arrange.',
      items: [
        { t: 'Métiers de bouche', x: 'Une zone de réception distincte de la réserve, un contrôle des sacs, un traitement des fentes loin des denrées. Le règlement (CE) n° 852/2004 fixe le cadre d’hygiène.' },
        { t: 'Hébergement', x: 'Moquettes, plaids, oreillers de plumes : inspection par étage, vapeur sèche dans les chambres libres, suivi de la lingerie.' },
        { t: 'Vêtements et friperies', x: 'Les arrivages de laine d’occasion attendent à part. Nous traitons l’arrière-boutique et vous conseillons sur le délai de froid.' },
        { t: 'Collectivités et clubs', x: 'Costumes, tapis, coussins partagés : un état des lieux, un traitement du local, un document à conserver.' },
      ],
    },
    prevention: {
      titre: 'Faire durer le sas : cinq règles contre le retour des mites',
      items: [
        { t: 'Une seule porte à la fois', x: 'On ne range un achat qu’après avoir refermé les bocaux déjà en place.' },
        { t: 'Un délai pour l’occasion', x: 'Textile de seconde main : lavage à chaud, nettoyage à sec ou grand froid, avant la penderie.' },
        { t: 'Un fond de sac jeté', x: 'Croquettes, graines, farine : on ne verse pas du neuf sur du vieux.' },
        { t: 'Un tapis qui bouge', x: 'Soulevez-le à chaque grand ménage et passez l’aspirateur sur le revers.' },
        { t: 'Une cave sans laine', x: 'Bouteilles et outils, oui. Couvertures et tapis, seulement propres et hermétiquement emballés.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Carrières-sous-Poissy (78955) : la ligne reste ouverte',
      paras: [
        'Un aliment pour nourrisson parcouru de larves, une livraison à refuser ou à accepter, un tapis de valeur découvert infesté : ces **urgences** se gèrent d’abord par téléphone. Nous vous disons quoi enfermer et où, tous les jours de la semaine, sans majoration.',
        'Le numéro : **07 68 07 72 19**, voix ou WhatsApp. Un **exterminateur** Certibiocide prend vos photos en compte, chiffre le traitement et convient d’un passage avec vous.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement ou une maison de Carrières-sous-Poissy, inutile de saisir la **mairie** : le **propriétaire**, le **bailleur** ou le **syndic** sont les bons contacts. Elle peut être alertée, en revanche, sur un logement insalubre ou un bâtiment abandonné qui gêne le voisinage.',
  },
}

export default fiche
