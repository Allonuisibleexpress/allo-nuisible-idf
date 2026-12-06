// Refonte des pages « Destruction de nid de frelons et de guêpes + département » (06/12/2026, demande de l'utilisateur :
// toutes les pages au même style que la dératisation). Même type que les pages ville (RefontePun avec `blocs`), affiché
// par components/DepartementServicePage.tsx quand une entrée existe. Titre de page et H1 inchangés.
// Règles : aucun chiffre inventé (Insee, Wikipédia, textes officiels), pas de tiret long, biocides jamais
// « naturel / sans danger / non toxique », aucune société ni personne nommée, garantie frelons et guêpes : 3 mois.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { DepSlug } from '@/lib/departements-services'

export const REFONTE_FRELONS_DEP: Partial<Record<DepSlug, RefontePun>> = {
  'val-de-marne': {
    maj: '2026-12-06',
    accroche: 'Le Val-de-Marne, c’est la Seine et la Marne qui se rejoignent à Alfortville, la Bièvre, le Réveillon et le Morbras, le bois de Vincennes, les parcs départementaux, les îles de la Marne, les forêts du sud-est et 2 600 hectares d’espaces verts : un terrain idéal pour les guêpes et les frelons. Notre base est à Saint-Maurice, au centre du département, et chacune des 47 communes a sa page détaillée.',
    societe: {
      titre: 'Société de destruction de nids de guêpes et de frelons dans le Val-de-Marne (94) : nous sommes basés à Saint-Maurice',
      paras: [
        'Selon le découpage administratif de l’Insee, le Val-de-Marne réunit **1 426 929 habitants** dans **47 communes**, sur environ **245 km²**. Créé en **1964**, le département s’étage d’une trentaine de mètres d’altitude au bord de Paris à **126 mètres** sur le plateau de Villejuif, rappelle Wikipédia.',
        'Entre ces deux niveaux, tout ce qu’une reine recherche au printemps : des **immeubles anciens** aux corniches profondes près de Paris, des **cités** aux coffres de volets innombrables, des rues entières de **pavillons avec jardin**, des **berges arborées** le long de la Seine et de la Marne, et au sud-est des **forêts**, des **vergers** et des **champs** sur le rebord du plateau de la Brie.',
        'Notre **société de destruction de nids de guêpes et de frelons** est installée à **Saint-Maurice**, au cœur de la boucle de la Marne : aucune commune du 94 n’est loin. Nous intervenons **7j/7**, et pour un **nid de frelons** nous sommes sur place **en général dans l’heure**, au même tarif le soir et le week-end. Le **traitement** est porté au contact du nid, à l’échelle, à la perche télescopique de **23 mètres** ou en nacelle sur devis. **Véhicule discret sur simple demande.**',
        'Le tarif est fixé avant de partir, sur photo : **89 € TTC** pour un nid accessible, **149 € TTC** à la perche, **199 € TTC** en toiture, combles ou cheminée ([le détail des tarifs](/tarifs/guepes-frelons)). Chaque nid détruit est garanti **3 mois**. Tout savoir sur notre méthode : [destruction de nids de guêpes et de frelons](/services/guepes-frelons).',
      ],
    },
    chiffres: [
      { valeur: '1 426 929', texte: 'habitants dans les 47 communes du Val-de-Marne, selon les populations légales diffusées par l’Insee.', source: { label: 'Découpage administratif (Insee), geo.api.gouv.fr : département 94, communes, populations légales et surfaces', url: 'https://geo.api.gouv.fr/departements/94/communes?fields=nom,population,surface' } },
      { valeur: '2 600 ha', texte: 'd’espaces verts et naturels, soit environ 22 m² par habitant : parcs départementaux, bois, coulées vertes et jardins où les colonies trouvent abri et nourriture (Wikipédia).', source: { label: 'Wikipédia, Val-de-Marne (géographie, patrimoine naturel, transports)', url: 'https://fr.wikipedia.org/wiki/Val-de-Marne' } },
      { valeur: '5', texte: 'cours d’eau : la Seine et la Marne, qui se rejoignent entre Charenton-le-Pont et Alfortville, puis la Bièvre, le Réveillon et le Morbras. Leurs rives arborées accueillent les nids secondaires de frelons asiatiques (Wikipédia).', source: { label: 'Wikipédia, Val-de-Marne (géographie, patrimoine naturel, transports)', url: 'https://fr.wikipedia.org/wiki/Val-de-Marne' } },
      { valeur: '2004', texte: 'année de l’arrivée du frelon asiatique en France, d’après le Muséum national d’Histoire naturelle ; il est aujourd’hui installé dans toute l’Île-de-France.', source: { label: 'Muséum national d’Histoire naturelle, Le frelon asiatique (frelonasiatique.mnhn.fr)', url: 'https://frelonasiatique.mnhn.fr/home' } },
    ],
    quartiers: {
      titre: 'Nids de guêpes et de frelons dans le Val-de-Marne (94) : le département secteur par secteur',
      intro: 'Nous avons découpé le 94 en huit secteurs, selon les paysages qui attirent les guêpes et les frelons. Chaque commune a sa page, avec ses lieux, ses risques et notre façon d’intervenir : cliquez sur votre ville.',
      zones: [
        {
          nom: 'Le confluent et la Seine, d’Ivry à Villeneuve-Saint-Georges',
          texte: 'La Marne se jette dans la Seine à la pointe d’Alfortville ; le fleuve longe ensuite quais, parcs riverains, entrepôts et zones d’activité jusqu’à la sortie du département. Les grands arbres des berges portent les nids d’été des frelons asiatiques, les façades et les toits plats abritent les guêpes. Nos pages : [nid de frelons à Alfortville](/destruction-nid-frelon/alfortville), [guêpes et frelons à Ivry-sur-Seine](/destruction-nid-frelon/ivry-sur-seine), [destruction de nids à Vitry-sur-Seine](/destruction-nid-frelon/vitry-sur-seine), [frelons asiatiques à Choisy-le-Roi](/destruction-nid-frelon/choisy-le-roi), [nid de guêpes à Villeneuve-le-Roi](/destruction-nid-frelon/villeneuve-le-roi), [frelons à Ablon-sur-Seine](/destruction-nid-frelon/ablon-sur-seine) et [destruction de nids à Villeneuve-Saint-Georges](/destruction-nid-frelon/villeneuve-saint-georges).',
          photo: { src: '/villes/alfortville/confluent-seine-marne.jpg', alt: 'Le confluent de la Seine et de la Marne à la pointe nord d’Alfortville', legende: 'Le **confluent** : la Marne rejoint la Seine à la pointe de la ville.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Confluence_Seine_Marne_Alfortville_1.jpg' },
        },
        {
          nom: 'La boucle de Saint-Maur, notre secteur de base',
          texte: 'Notre camion part d’ici. La Marne dessine une grande boucle autour de Saint-Maur, bordée de quais plantés, de villas aux jardins clos et de résidences ; Créteil y ajoute son lac et ses îles. Pavillons anciens, avant-toits et coffres de volets : les guêpes y fondent leurs nids dès avril. Nos pages : [destruction de nids à Saint-Maurice](/destruction-nid-frelon/saint-maurice), [frelons à Charenton-le-Pont](/destruction-nid-frelon/charenton-le-pont), [nid de guêpes à Maisons-Alfort](/destruction-nid-frelon/maisons-alfort), [frelons asiatiques à Joinville-le-Pont](/destruction-nid-frelon/joinville-le-pont), [guêpes et frelons à Saint-Maur-des-Fossés](/destruction-nid-frelon/saint-maur-des-fosses), [nid de frelons à Créteil](/destruction-nid-frelon/creteil) et [destruction de nids à Bonneuil-sur-Marne](/destruction-nid-frelon/bonneuil-sur-marne).',
          photo: { src: '/villes/saint-maur-des-fosses/promenade-des-anglais.jpg', alt: 'La Marne et un grand arbre au bord de la promenade des Anglais à Saint-Maur-des-Fossés', legende: 'La **promenade des Anglais** : grands arbres au-dessus de l’eau.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Promenade_Anglais_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg' },
        },
        {
          nom: 'La Marne des guinguettes, de Nogent à Chennevières',
          texte: 'Îles boisées, guinguettes, coteaux de pavillons tournés vers l’eau et grands parcs comme celui du Tremblay : les berges de la Marne amont offrent aux frelons asiatiques des cimes hautes et un garde-manger permanent. Les nids secondaires y apparaissent à la chute des feuilles. Nos pages : [nid de frelons à Nogent-sur-Marne](/destruction-nid-frelon/nogent-sur-marne), [guêpes et frelons au Perreux-sur-Marne](/destruction-nid-frelon/le-perreux-sur-marne), [destruction de nids à Bry-sur-Marne](/destruction-nid-frelon/bry-sur-marne), [frelons asiatiques à Champigny-sur-Marne](/destruction-nid-frelon/champigny-sur-marne), [nid de guêpes à Chennevières-sur-Marne](/destruction-nid-frelon/chennevieres-sur-marne) et [frelons à Villiers-sur-Marne](/destruction-nid-frelon/villiers-sur-marne).',
          photo: { src: '/villes/champigny-sur-marne/ile-de-la-marne.jpg', alt: 'Une île boisée au milieu de la Marne à Champigny-sur-Marne', legende: 'Les **îles de la Marne** : réserves naturelles boisées face aux jardins riverains.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Champigny_-_Champigny-sur-Marne_(FR94)_-_2020-10-14_-_2.jpg' },
        },
        {
          nom: 'Le bois de Vincennes et les portes de Paris',
          texte: 'Immeubles serrés, cours intérieures, squares et lisière du bois de Vincennes : ici, les nids se cachent dans les balcons, les jardinières, les murs anciens et les combles d’immeubles, et l’intervention se prépare avec le syndic. Les douves du château de Vincennes rappellent que la vieille pierre aux joints creusés attire les guêpes. Nos pages : [destruction de nids à Vincennes](/destruction-nid-frelon/vincennes), [frelons à Saint-Mandé](/destruction-nid-frelon/saint-mande), [nid de guêpes à Fontenay-sous-Bois](/destruction-nid-frelon/fontenay-sous-bois), [guêpes et frelons au Kremlin-Bicêtre](/destruction-nid-frelon/le-kremlin-bicetre) et [nid de frelons à Gentilly](/destruction-nid-frelon/gentilly).',
          photo: { src: '/villes/vincennes/douves-du-chateau.jpg', alt: 'Les douves engazonnées et les murs du château de Vincennes', legende: 'Les **douves du château** : murs de pierre aux joints creux.', credit: 'Thierry de Villepin', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:94_Ch%C3%A2teau_de_Vincennes_-_douves.jpg' },
        },
        {
          nom: 'La vallée de la Bièvre et le plateau de Villejuif',
          texte: 'La Bièvre, longtemps enterrée, réapparaît par endroits à ciel ouvert ; au-dessus, le plateau de Villejuif culmine à 126 mètres. Coteaux plantés, cités-jardins, pavillons en meulière et la roseraie de L’Haÿ-les-Roses : un secteur fleuri où les guêpes viennent chercher le nectar et les frelons leurs proies. Nos pages : [nid de frelons à Arcueil](/destruction-nid-frelon/arcueil), [guêpes et frelons à Cachan](/destruction-nid-frelon/cachan), [destruction de nids à L’Haÿ-les-Roses](/destruction-nid-frelon/l-hay-les-roses), [frelons à Fresnes](/destruction-nid-frelon/fresnes), [nid de guêpes à Villejuif](/destruction-nid-frelon/villejuif) et [frelons asiatiques à Chevilly-Larue](/destruction-nid-frelon/chevilly-larue).',
          photo: { src: '/villes/arcueil/bievre-a6.jpg', alt: 'La Bièvre à ciel ouvert dans le parc du Coteau à Arcueil', legende: 'La **Bièvre** à ciel ouvert, sous l’A6a.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Ruisseau_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2022-05-19_-_5.jpg' },
        },
        {
          nom: 'Orly, Rungis et Thiais : le pôle d’activité',
          texte: 'Aéroport, marché d’intérêt national, entrepôts, centres commerciaux, mais aussi parcs urbains et vieux bourgs : les nids s’y logent sous les bardages, les acrotères et les auvents de quais, autant que dans les grands arbres des parcs. Pour les entreprises, nous intervenons en dehors des heures d’activité, avec un compte rendu écrit. Nos pages : [destruction de nids à Rungis](/destruction-nid-frelon/rungis), [nid de frelons à Thiais](/destruction-nid-frelon/thiais) et [guêpes et frelons à Orly](/destruction-nid-frelon/orly).',
          photo: { src: '/villes/orly/parc-georges-melies-allee.jpg', alt: 'Une allée sablée sous les grands arbres du parc Georges-Méliès à Orly', legende: 'Le **parc Georges-Méliès** : une allée sous les feuillages.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Parc_Georges_M%C3%A9li%C3%A8s_-_Orly_(FR94)_-_2022-06-05_-_1.jpg' },
        },
        {
          nom: 'L’arc boisé, du Morbras aux forêts de Notre-Dame et de Grosbois',
          texte: 'Au sud-est, la ville rencontre la forêt : forêt de Notre-Dame, domaine de Grosbois, bois de la Grange, vallon du Morbras. Lisières, chênes, haies de pavillons et abris de jardin réunissent tous les emplacements de nids, du sol jusqu’aux cimes. Nos pages : [nid de frelons à Sucy-en-Brie](/destruction-nid-frelon/sucy-en-brie), [guêpes et frelons à Boissy-Saint-Léger](/destruction-nid-frelon/boissy-saint-leger), [destruction de nids à Ormesson-sur-Marne](/destruction-nid-frelon/ormesson-sur-marne), [frelons à Noiseau](/destruction-nid-frelon/noiseau), [nid de guêpes à La Queue-en-Brie](/destruction-nid-frelon/la-queue-en-brie), [frelons asiatiques au Plessis-Trévise](/destruction-nid-frelon/le-plessis-trevise), [destruction de nids à Limeil-Brévannes](/destruction-nid-frelon/limeil-brevannes) et [nid de frelons à Valenton](/destruction-nid-frelon/valenton).',
          photo: { src: '/villes/sucy-en-brie/parc-du-morbras.jpg', alt: 'Le Morbras sous les arbres du parc départemental à Sucy-en-Brie', legende: 'Le **parc du Morbras** : berges arborées le long de la rivière.', credit: 'Poulpy', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Parc_du_Morbras,_Sucy-en-Brie_-_Morbras_River.jpg' },
        },
        {
          nom: 'La vallée du Réveillon et le plateau briard',
          texte: 'Les dernières terres agricoles du département, sur le versant du plateau de la Brie : champs, vergers, fermes anciennes, villages aux murs de pierre et coulée verte du Tégéval. Granges, greniers et vieux murs accueillent le frelon européen ; les haies et les arbres fruitiers, le frelon asiatique. Nos pages : [destruction de nids à Villecresnes](/destruction-nid-frelon/villecresnes), [nid de frelons à Santeny](/destruction-nid-frelon/santeny), [guêpes et frelons à Mandres-les-Roses](/destruction-nid-frelon/mandres-les-roses), [frelons à Périgny](/destruction-nid-frelon/perigny) et [nid de guêpes à Marolles-en-Brie](/destruction-nid-frelon/marolles-en-brie).',
          photo: { src: '/villes/villecresnes/colza.jpg', alt: 'Un champ de colza en fleurs bordé d’un bosquet près de Villecresnes', legende: 'Le **plateau** : colza en fleurs et bosquets.', credit: 'Romain.D.C', licence: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Champs_de_colza_-_panoramio_(1).jpg' },
        },
      ],
    },
    local: {
      titre: 'Guêpes et frelons dans le Val-de-Marne (94) : ce qui distingue le département',
      paras: [
        'Wikipédia décrit le Val-de-Marne comme une **plaine alluviale** : c’est là que la Seine reçoit la Marne, entre Charenton-le-Pont et Alfortville. Trois rivières plus modestes complètent le réseau : la **Bièvre** à l’ouest, le **Réveillon** et le **Morbras** au sud-est.',
        'L’eau compte pour les guêpes et les frelons : les ouvrières y boivent, y récoltent de quoi refroidir le nid en été, et les arbres des rives offrent au frelon asiatique les hauteurs qu’il recherche pour son nid d’été.',
        'L’altitude moyenne est d’environ **50 mètres** : une trentaine au bord de Paris, **126 mètres** sur le plateau de Villejuif. Sur les coteaux, les jardins en terrasse et les talus exposés au sud conviennent aux guêpes qui nichent dans le sol.',
        'Le département conserve **2 600 hectares** d’espaces verts et naturels. Il est propriétaire d’une vingtaine d’entre eux : parcs départementaux, jardins comme la roseraie de L’Haÿ-les-Roses, espaces naturels sensibles et coulées vertes.',
        'Ces parcs accueillent les familles, et c’est en fin d’été, quand les colonies sont les plus peuplées, que les guêpes rôdent autour des aires de pique-nique et des poubelles. Un nid repéré dans un parc public se signale à son gestionnaire.',
        'Le **lac de Créteil**, plan d’eau d’environ **40 hectares**, est aménagé pour les oiseaux migrateurs ; ses rives arborées et ses roselières font partie des terrains de chasse des frelons autour de la ville.',
        'Le contraste de densité est saisissant : Wikipédia relève en 2013 plus de **26 000 habitants au km²** à Vincennes, contre **367** à Santeny. D’un bout à l’autre du 94, on passe de l’immeuble haussmannien au corps de ferme.',
        'Près de Paris, les nids se logent dans les **corniches**, les **balcons**, les **jardinières** et les **coffres de volets roulants** des immeubles ; en copropriété, l’intervention se décide avec le syndic.',
        'Dans les quartiers pavillonnaires, de Saint-Maur au Plessis-Trévise, les cibles changent : **avant-toits**, **lambrequins**, **abris de jardin**, **haies** taillées, **tas de bois**, **terre meuble** des massifs.',
        'Les grands ensembles du département multiplient les **coffres de volets** et les **joints de dilatation** : une reine peut y fonder sa colonie sans être vue, jusqu’au jour où le volet ne descend plus.',
        'Au sud-est, sur le versant du plateau de la Brie, subsistent des **espaces agricoles**, des vergers et des fermes : granges et greniers abritent le frelon européen, les fruits tombés attirent guêpes et frelons en septembre.',
        'Les lisières de la **forêt de Notre-Dame**, du domaine de **Grosbois** et des bois du sud-est concentrent les gros arbres où le frelon asiatique installe ses nids secondaires, dans le haut des cimes.',
        'Pour rejoindre tout le département depuis Saint-Maurice, nos techniciens empruntent l’**A4** vers l’est, l’**A86** d’est en ouest et l’**A6** vers le sud, que Wikipédia décrit comme les trois grands axes routiers du 94.',
        'Le **frelon asiatique** se reconnaît à son corps sombre, à l’unique anneau orangé de son abdomen et à ses pattes jaunes à l’extrémité. Il bâtit au printemps un petit nid primaire, puis un grand nid secondaire, rond ou en poire, perché en hauteur.',
        'Le **frelon européen**, plus grand, brun et jaune, préfère l’obscurité : arbre creux, grenier, conduit de cheminée, double cloison. Il vole aussi la nuit et se cogne aux fenêtres éclairées.',
        'La **guêpe commune** et la **guêpe germanique** fabriquent un nid gris en papier de bois, dans un toit, un mur ou un terrier. La **guêpe poliste** se contente d’un petit rayon ouvert sous une tuile ou un rebord.',
        'Le climat du Val-de-Marne est océanique, avec des orages d’été et moins de **650 mm** de pluie par an (Wikipédia). Les colonies se développent de mai à septembre, culminent à la fin de l’été et meurent avec les premiers froids, à l’exception des futures reines.',
        'Ces reines hivernent à l’abri : repli de store, pile de pots, tas de bois, cabanon. Les nids vides de l’hiver ne sont jamais réoccupés ; ce sont ces reines qui fonderont les nids d’avril.',
        'La **loi n° 2025-237 du 14 mars 2025** organise un plan national de lutte contre le frelon asiatique, décliné dans chaque département par le préfet. Après chaque intervention, nous remettons un compte rendu : espèce, emplacement, date, produit.',
        'Les sapeurs-pompiers du département se réservent aux situations où une vie est en jeu. Pour un nid chez un particulier, dans une copropriété ou une entreprise, c’est à une société de désinsectisation d’intervenir.',
        'L’Assurance maladie demande d’appeler le **15** ou le **112** en cas de piqûre dans la bouche ou la gorge, de piqûres multiples, de gonflement du visage ou de gêne respiratoire.',
        'Où que vous soyez dans le 94, le camion se gare au plus près et le technicien finit à pied si la rue est étroite. **Véhicule discret sur simple demande.**',
      ],
    },
    intervention: {
      titre: 'Traitement d’un nid de guêpes ou de frelons dans le Val-de-Marne (94) : notre intervention',
      etapes: [
        { t: 'Votre photo, notre prix', x: 'Un cliché du nid pris de loin suffit : nous identifions l’espèce, estimons la hauteur et annonçons le tarif, **89, 149 ou 199 € TTC**, avant de prendre la route.' },
        { t: 'Le départ de Saint-Maurice', x: 'Notre base est au centre du département : A4, A86 ou A6 selon votre commune, avec perche, échelles et combinaison intégrale à bord.' },
        { t: 'Le traitement au cœur du nid', x: 'Un technicien titulaire du **Certibiocide** introduit l’insecticide professionnel dans l’orifice ou au centre du nid, là où se trouvent la reine et le couvain.' },
        { t: 'Le contrôle et la garantie', x: 'L’activité s’arrête en règle générale dans la journée. Des allées et venues après 48 heures ? Nous revenons sans frais : **garantie 3 mois**.' },
      ],
    },
    cas: {
      titre: 'Exterminateur de guêpes et de frelons dans le Val-de-Marne : les situations que nous traitons',
      cas: [
        { t: 'Un nid de frelons asiatiques au sommet d’un peuplier des bords de Marne', x: 'Perche de 23 mètres depuis la berge ou le jardin, nacelle sur devis au-delà.' },
        { t: 'Des guêpes dans le coffre de volet d’une cité', x: 'Injection par la fente du coffre, sans démontage ; volet utilisable le soir même.' },
        { t: 'Une colonie sous les tuiles d’un pavillon en meulière', x: 'Traitement par les combles ou par le toit, au tarif toiture.' },
        { t: 'Des frelons européens dans le grenier d’une ferme du plateau briard', x: 'Recherche de l’entrée, injection dans la cavité, poutres et isolant préservés.' },
        { t: 'Un nid de guêpes dans le sol d’un square ou d’un jardin', x: 'Poudre déposée à l’entrée du terrier, périmètre tenu à l’écart.' },
        { t: 'Un nid sous l’auvent d’un quai de livraison à Rungis ou Orly', x: 'Intervention hors des heures d’activité, compte rendu écrit pour l’entreprise.' },
      ],
    },
    quiPaie: {
      titre: 'Nid de guêpes ou de frelons dans le 94 : qui doit payer ?',
      paras: [
        'Dans une **maison**, l’occupant fait intervenir le professionnel ; un locataire prévient son propriétaire, surtout si le nid est dans la toiture.',
        'En **copropriété** ou en **logement social**, façades, toitures, cours et espaces verts relèvent du **syndic** ou du **bailleur** ; balcons, jardinières et volets, de l’occupant.',
        'Les **communes** traitent leurs écoles, crèches, parcs et bâtiments ; le **Département du Val-de-Marne** s’occupe de ses parcs départementaux et de ses collèges ; la **région**, des lycées.',
        'Berges, voies ferrées, autoroutes et sites d’activité dépendent de leurs **gestionnaires**. Les pompiers n’interviennent que si une vie est menacée.',
      ],
    },
    faqComplete: true,
    // 06/12/2026 : FAQ écrite pour le département, aucune réponse reprise d’une page ville.
    faq: [
      { q: 'Quel est le prix d’une destruction de nid de guêpes ou de frelons dans le Val-de-Marne ?', a: 'Le même dans les 47 communes : 89 € TTC pour un nid accessible, 149 € TTC à la perche, 199 € TTC en toiture, combles ou cheminée, nacelle sur devis ([tarifs](/tarifs/guepes-frelons)).' },
      { q: 'Intervenez-vous dans toutes les communes du 94 ?', a: 'Oui, de Vincennes à Santeny et d’Ivry à Villeneuve-Saint-Georges, depuis notre base de Saint-Maurice. Chaque commune a sa page, listée plus haut.' },
      { q: 'En combien de temps arrivez-vous pour un nid de frelons ?', a: 'En général dans l’heure, le soir et le week-end compris, car Saint-Maurice est au centre du département.' },
      { q: 'Les pompiers du Val-de-Marne détruisent-ils encore les nids ?', a: 'Ils se réservent aux situations de danger immédiat pour une personne. Pour un nid chez vous, il faut faire appel à une entreprise de désinsectisation.' },
      { q: 'Un nid de frelons asiatiques est en haut d’un arbre au bord de la Marne ?', a: 'Envoyez-nous une photo : la perche atteint 23 mètres, et au-delà nous chiffrons une nacelle. Voir [notre nid à 12 mètres en vidéo](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne).' },
      { q: 'Je suis en copropriété près de Paris, qui commande l’intervention ?', a: 'Pour la façade, la toiture ou la cour, le syndic ; pour votre balcon, vos jardinières ou votre volet, vous-même.' },
      { q: 'Le volet roulant de mon appartement bourdonne ?', a: 'Une colonie occupe le coffre. Ne le manœuvrez plus, fermez la fenêtre : nous injectons le produit par la fente, sans démonter.' },
      { q: 'Des guêpes sortent d’un trou dans ma pelouse ?', a: 'C’est un nid souterrain. Ne versez rien et ne bouchez pas l’entrée : nous déposons une poudre insecticide à l’orifice ([nid de guêpes, que faire ?](/blog/nid-de-guepes-que-faire)).' },
      { q: 'Comment distinguer un frelon asiatique d’un frelon européen ?', a: 'L’asiatique est sombre avec un seul anneau orangé et des pattes jaunes au bout ; l’européen est plus grand, brun et jaune, et vole aussi la nuit ([frelon asiatique](/blog/frelon-asiatique-tout-savoir), [frelon européen](/blog/frelon-europeen-tout-savoir)).' },
      { q: 'Faut-il faire détruire un nid découvert en hiver ?', a: 'Un nid vide de l’hiver n’est jamais réoccupé ; il n’y a rien à traiter. S’il reste de l’activité en novembre, appelez-nous ([nid de frelon en hiver](/blog/nid-de-frelon-en-hiver)).' },
      { q: 'Proposez-vous un contrat aux entreprises d’Orly, de Rungis ou de Créteil ?', a: 'Oui : interventions en dehors des heures d’ouverture, périmètre balisé et compte rendu écrit ([professionnels](/professionnels)).' },
      { q: 'Intervenez-vous aussi dans les départements voisins ?', a: 'Oui : [Paris](/destruction-nid-frelon/paris), [Seine-Saint-Denis](/destruction-nid-frelon/seine-saint-denis), [Hauts-de-Seine](/destruction-nid-frelon/hauts-de-seine), [Essonne](/destruction-nid-frelon/essonne) et [Seine-et-Marne](/destruction-nid-frelon/seine-et-marne).' },
    ],
    sources: [
      { label: 'Découpage administratif (Insee), geo.api.gouv.fr : département 94, communes, populations légales et surfaces', url: 'https://geo.api.gouv.fr/departements/94/communes?fields=nom,population,surface' },
      { label: 'Wikipédia, Val-de-Marne (géographie, climat, démographie, transports, patrimoine naturel)', url: 'https://fr.wikipedia.org/wiki/Val-de-Marne' },
      { label: 'Muséum national d’Histoire naturelle, Le frelon asiatique (frelonasiatique.mnhn.fr)', url: 'https://frelonasiatique.mnhn.fr/home' },
      { label: 'Loi n° 2025-237 du 14 mars 2025 visant à endiguer la prolifération du frelon asiatique (AIDA, Ineris)', url: 'https://aida.ineris.fr/reglementation/loi-ndeg-2025-237-140325-visant-a-endiguer-proliferation-frelon-asiatique-a' },
      { label: 'Ministère de la Transition écologique, dossier de presse du 27 mars 2026 : plan national de lutte contre le frelon asiatique', url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/27.03.2026-DP-frelon.pdf' },
      { label: 'Assurance maladie (ameli.fr), Piqûres de guêpes, d’abeilles, de frelons et de bourdons : que faire ?', url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' },
    ],
    blocs: {
      essentiel: {
        titre: 'Guêpes et frelons dans le Val-de-Marne (94) : l’essentiel',
        points: [
          '**Tarif fixé sur photo** : 89, 149 ou 199 € TTC, identique dans les 47 communes ([tarifs](/tarifs/guepes-frelons)).',
          '**Base à Saint-Maurice**, au centre du département : frelons traités en général dans l’heure.',
          '**7j/7**, soir et week-end au même prix.',
          '**Perche de 23 mètres**, nacelle sur devis.',
          '**Garantie 3 mois**, technicien Certibiocide, compte rendu écrit.',
          '**Véhicule discret** sur simple demande.',
        ],
      },
      barometre: 'Besoin d’identifier l’insecte ? Nos guides : [frelon asiatique](/blog/frelon-asiatique-tout-savoir), [frelon européen](/blog/frelon-europeen-tout-savoir) et [guêpes](/blog/guepes-tout-savoir).',
      interventionNote: 'Nos chantiers filmés dans le 94 et alentour : [un nid à 12 mètres à Champigny](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne), [un nid dans une cheminée à Nogent](/blog/nid-frelons-cheminee-nogent-sur-marne), [toutes nos interventions](/nos-interventions).',
      methodes: {
        titre: 'Traitement des nids dans le Val-de-Marne : la méthode selon l’emplacement',
        intro: 'Du coffre de volet d’un immeuble de Vincennes au chêne d’une lisière de Sucy, c’est la position du nid qui décide de l’outil et du tarif.',
        items: [
          { t: 'Volets roulants, nichoirs, cabanons', x: 'Injection directe dans la cavité. Dès 89 € TTC.' },
          { t: 'Pelouses, massifs, murs de pierre', x: 'Poudre au trou d’envol ou injection dans le joint. Dès 89 € TTC.' },
          { t: 'Arbres de berge, avant-toits, balcons hauts', x: 'Perche télescopique jusqu’à 23 mètres. Dès 149 € TTC.' },
          { t: 'Toitures, combles, cheminées', x: 'Accès par l’intérieur ou par la couverture. Dès 199 € TTC.' },
          { t: 'Cimes des parcs et des forêts', x: 'Nacelle, chiffrée sur devis à partir de votre photo.' },
        ],
        note: 'Une personne allergique dans le foyer ou l’immeuble ? Dites-le dès l’appel, nous adaptons l’ordre de passage.',
      },
      pourquoi: {
        titre: 'Pourquoi les Val-de-Marnais font appel à nous',
        intro: 'Une entreprise du département, installée à Saint-Maurice.',
        items: [
          { t: 'Proximité', x: 'Aucune commune du 94 n’est loin de notre base.' },
          { t: 'Prix connu d’avance', x: 'Annoncé sur photo, sans supplément le soir ni le week-end.' },
          { t: 'Équipement', x: 'Perche de 23 mètres, échelles, combinaisons, nacelle sur devis.' },
          { t: 'Discrétion', x: 'Camion sans marquage si vous le demandez.' },
          { t: 'Traçabilité', x: 'Compte rendu pour le syndic, le bailleur ou l’entreprise.' },
          { t: 'Garantie', x: 'Trois mois sur chaque nid détruit.' },
        ],
      },
      attente: {
        titre: 'En attendant notre exterminateur dans le Val-de-Marne',
        faire: [
          'Fermer les **fenêtres** du côté du nid.',
          'Mettre **enfants** et animaux à l’abri.',
          'Prendre une **photo** de loin.',
          'Libérer l’**accès** au jardin, au balcon ou aux combles.',
          'Prévenir les **voisins** ou le gardien.',
        ],
        eviter: [
          'Ni **eau**, ni feu, ni fumée.',
          'Pas de **bombe** insecticide du commerce.',
          'Ne pas **boucher** l’entrée du nid.',
          'Pas de **tondeuse** ni de taille-haie à côté.',
          'Ne jamais **décrocher** ni frapper le nid.',
        ],
        note: 'Piqûre en attendant ? [Les bons gestes](/blog/piqure-guepe-frelon-que-faire).',
      },
      tarifsIntro: 'Dans tout le Val-de-Marne, le prix dépend uniquement de la position du nid : nous vous l’annonçons sur photo, avant de partir de Saint-Maurice.',
      garantie: {
        titre: 'Garantie 3 mois sur chaque nid traité dans le 94',
        paras: [
          'Les ouvrières qui rentrent au nid traité transportent le produit jusqu’à la reine et aux larves : la colonie s’éteint en quelques heures.',
          'Si le **nid** reste actif **48 heures** après notre passage, nous revenons sans frais pendant **3 mois**.',
          'Un nouveau nid fondé ailleurs par une autre reine, plus tard dans la saison, fait l’objet d’une nouvelle intervention.',
        ],
      },
      pros: {
        titre: 'Syndics, bailleurs, collectivités et entreprises du Val-de-Marne',
        intro: 'Résidences, cités, établissements scolaires, zones d’activité d’Orly-Rungis, commerces : créneaux adaptés et rapport écrit.',
        items: [
          { t: 'Syndics et bailleurs sociaux', x: 'Façades, toitures, espaces verts, coffres de volets. Voir [nos contrats](/professionnels).' },
          { t: 'Commerces et restaurants', x: 'Terrasses, stores, cours arrière.' },
          { t: 'Entrepôts et sites logistiques', x: 'Bardages, acrotères, auvents de quais.' },
        ],
      },
      prevention: {
        titre: 'Prévenir les nids dans le Val-de-Marne : six gestes de saison',
        intro: 'Valables pour un appartement près de Paris comme pour un pavillon du plateau briard.',
        liste: [
          '**Février** : ranger stores, pots et tas de bois où hivernent les reines.',
          '**Mars** : ouvrir cabanons, garages et greniers restés fermés.',
          '**Avril** : manœuvrer tous les volets roulants, surtout ceux qui ne servent pas.',
          '**Mai** : inspecter avant-toits, corniches et dessous de balcons.',
          '**Août** : fermer les poubelles, ramasser les fruits tombés.',
          '**Novembre** : repérer dans les arbres nus les nids de l’été.',
        ],
        note: 'Plus de conseils : [nid de guêpes, que faire ?](/blog/nid-de-guepes-que-faire).',
      },
      urgence: {
        titre: 'Urgence guêpes et frelons dans le Val-de-Marne : société de désinsectisation 7j/7',
        intro: 'Piqûre, personne allergique, insectes dans la maison, nid au-dessus d’une entrée d’école : nous intervenons dans la journée, partout dans le 94.',
        items: [
          { t: 'Tarif sur photo', x: 'Un cliché pris à distance suffit.' },
          { t: 'Une société de destruction de nids basée à Saint-Maurice', x: 'Au centre du département, en général dans l’heure pour les frelons.' },
          { t: 'Un exterminateur de frelons et de guêpes équipé', x: 'Combinaison intégrale, perche, nacelle sur devis.' },
          { t: 'Une entreprise qui garantit son travail', x: '3 mois de garantie sur chaque nid.' },
        ],
      },
      mairieNote: 'Dans le Val-de-Marne, chaque commune fait traiter ses écoles, ses crèches, ses parcs et ses bâtiments ; le Département s’occupe de ses parcs départementaux et de ses collèges, la région des lycées. Les berges, voies ferrées et autoroutes relèvent de leurs gestionnaires. En copropriété ou en logement social, c’est le syndic ou le bailleur qui commande l’intervention ; dans une maison, c’est l’occupant. Départements voisins : [Paris](/destruction-nid-frelon/paris), [Seine-Saint-Denis](/destruction-nid-frelon/seine-saint-denis), [Hauts-de-Seine](/destruction-nid-frelon/hauts-de-seine), [Essonne](/destruction-nid-frelon/essonne), [Seine-et-Marne](/destruction-nid-frelon/seine-et-marne).',
    },
  },
// __DEPS__
}

export const refonteFrelonsDep = (d: DepSlug): RefontePun | undefined => REFONTE_FRELONS_DEP[d]
