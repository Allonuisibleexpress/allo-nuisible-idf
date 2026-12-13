// Page « Destruction de nid de guêpes + département » (13/12/2026, demande de l'utilisateur) : /destruction-nid-guepes/<dép>,
// même modèle que les pages guêpes des villes (RefontePun avec `blocs`), affichée par components/DepartementServicePage.tsx (s = 'guepes').
// Une page n'existe que si le département figure dans DEPS_GUEPES (lib/departements-services.ts) ET a une entrée ici.
// Règles : aucun chiffre inventé (Insee, Wikipédia, textes officiels), pas de tiret long, biocides jamais « naturel / sans danger /
// non toxique », aucune société ni personne nommée, prix 89 / 149 / 199 € TTC, garantie 3 mois.
import type { Source } from '@/lib/refonte-deratisation'
import type { RefontePun } from '@/lib/refonte-punaises'
import type { DepSlug } from '@/lib/departements-services'
import { G_MNHN_ID, G_MNHN_BIO, G_INPN, G_UCIPM, G_KENTUCKY, G_AMELI, G_BXL, G_WIKI_VULGARIS, G_WIKI_GERMANICA, G_WIKI_POLISTE } from '@/lib/refonte-guepes'

const W = 'https://commons.wikimedia.org/wiki/File:'
const geo = (code: string, nom: string): Source => ({ label: `Découpage administratif (Insee), geo.api.gouv.fr : commune ${code}, ${nom}`, url: `https://geo.api.gouv.fr/communes?code=${code}&fields=nom,code,codesPostaux,population,surface` })
const insee = (code: string, nom: string): Source => ({ label: `Insee, comparateur de territoires, ${nom} (RP 2023)`, url: `https://www.insee.fr/fr/statistiques/1405599?geo=COM-${code}` })
const wiki = (titre: string, detail: string): Source => ({ label: `Wikipédia, ${titre} (${detail})`, url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/’/g, "'").replace(/ /g, '_'))}` })

export const REFONTE_GUEPES_DEP: Partial<Record<DepSlug, RefontePun>> = {
  'val-de-marne': {
    maj: '2026-12-13',
    accroche: 'Dans le Val-de-Marne, un nid de guêpes s’installe rarement là où on le cherche : derrière le coffre d’un volet à Créteil, sous une tuile de meulière à Saint-Maur, au ras d’une pelouse à Sucy-en-Brie. Notre équipe part de Saint-Maurice, au centre du département, et chacune des 47 communes possède sa page guêpes. Voici comment les colonies se logent dans le 94, et comment nous les éliminons.',
    societe: {
      titre: 'Destruction de nid de guêpes dans le Val-de-Marne (94) : une équipe installée au cœur du département',
      paras: [
        'Le Val-de-Marne réunit **1 426 929 habitants** et **625 703 ménages** (Insee, recensement 2023) sur **245 km²** (Wikipédia). Avec **5 823,5 habitants au km²**, une colonie de guêpes logée dans un mur ou une haie concerne vite plusieurs foyers : le voisin du dessus, la cour commune, la terrasse d’à côté.',
        'Notre **entreprise de désinsectisation** travaille depuis Saint-Maurice, au **6 bis rue du Val d’Osne**. De là, l’A4, l’A86 et l’A6, que Wikipédia présente comme les grands axes routiers du département, desservent toutes les communes. Comptez **en général moins d’une heure** entre votre appel et l’arrivée du technicien, **7j/7**. Cas d’**urgence** (une chambre envahie, un nid juste au-dessus de l’entrée, un proche allergique) : départ immédiat, dès réception de la photo.',
        'Sur place, un technicien **Certibiocide**, vêtu d’une **tenue de protection intégrale**, mène le **traitement**. Le produit professionnel entre **par le trou d’envol** et l’enveloppe de papier reste entière : chaque ouvrière qui rentre en transporte jusqu’au couvain et à la reine. Si on peut l’atteindre, le nid est décroché après coup. Le tarif se fixe sur photo, **à partir de 89 € TTC** ([la grille complète](/tarifs/guepes-frelons)).',
        'Le frelon dispose de sa propre page départementale : [destruction de nid de frelons dans le Val-de-Marne](/destruction-nid-frelon/val-de-marne). Le service complet est présenté sur notre page [guêpes et frelons](/services/guepes-frelons). Dans le 94, la même équipe s’attaque aussi à [les rats](/deratisation/val-de-marne), [les punaises de lit](/punaises-de-lit/val-de-marne), [les souris](/souris/val-de-marne) et [les cafards](/cafards/val-de-marne).',
      ],
    },
    chiffres: [
      { valeur: '138 188', texte: 'maisons, soit 20,4 % des logements du département (Insee, 2023) : toitures, combles, abris de jardin et pelouses, les cachettes préférées des guêpes communes.', source: { label: 'Insee, dossier complet du département du Val-de-Marne (94) : population, logements, équipements', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=DEP-94' } },
      { valeur: '29,9 %', texte: 'des résidences principales ont été achevées entre 1946 et 1970 (Insee, 2023) : l’époque des grands ensembles, de leurs loggias, de leurs balcons et de leurs joints de façade.', source: { label: 'Insee, dossier complet du département du Val-de-Marne (94) : population, logements, équipements', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=DEP-94' } },
      { valeur: '672', texte: 'écoles recensées dans le département en 2025 (Insee, base permanente des équipements) : la rentrée scolaire arrive pile quand les nids comptent le plus d’ouvrières.', source: { label: 'Insee, dossier complet du département du Val-de-Marne (94) : population, logements, équipements', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=DEP-94' } },
      { valeur: '18', texte: 'communes sur 47 viennent de l’ancienne Seine-et-Oise, les 29 autres de l’ancien département de la Seine (Wikipédia) : des communes plus périurbaines, marquées par la ruralité et les espaces forestiers, selon la même source.', source: { label: 'Wikipédia, Val-de-Marne (histoire, géographie, climat, tourisme, patrimoine)', url: 'https://fr.wikipedia.org/wiki/Val-de-Marne' } },
    ],
    quartiers: {
      titre: 'Nid de guêpes dans le Val-de-Marne : huit secteurs pour 47 communes',
      intro: 'Nous avons regroupé les communes du 94 selon ce qui compte pour une reine de guêpe au printemps : le type de bâti, les jardins, les parcs, les coteaux. Chaque secteur est illustré par une photo prise dans l’une de ses communes. Cliquez sur votre ville pour ouvrir sa page détaillée.',
      zones: [
        {
          nom: 'Les portes de Paris et la lisière du bois de Vincennes',
          texte: 'Immeubles anciens, résidences en brique, cours plantées et squares au pied des façades : ici, le nid de guêpes se cache dans le bâti plus que dans la terre. Au square des Ormes, à Saint-Mandé, haies taillées, jardinières aux fenêtres et balcons en surplomb offrent chacun un recoin sec. Une poliste peut suspendre son ombrelle sous une rambarde ; une guêpe commune préfère un joint creux ou un coffre de volet. Prévenez le syndic dès que les allées et venues se répètent au même point. Les pages du secteur : [nid de guêpes à Vincennes](/destruction-nid-guepes/vincennes), [guêpes à Saint-Mandé](/destruction-nid-guepes/saint-mande), [destruction de nid à Fontenay-sous-Bois](/destruction-nid-guepes/fontenay-sous-bois), [Saint-Maurice, notre commune de base](/destruction-nid-guepes/saint-maurice), [guêpes à Charenton-le-Pont](/destruction-nid-guepes/charenton-le-pont) et [nid de guêpes à Joinville-le-Pont](/destruction-nid-guepes/joinville-le-pont).',
          photo: { src: '/villes/val-de-marne/square-des-ormes-saint-mande.jpg', alt: 'Allée, pelouse, haies et résidences à balcons du square des Ormes à Saint-Mandé', legende: 'Le **square des Ormes** à Saint-Mandé : balcons, jardinières et haies au pied des immeubles.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Square_Ormes_-_Saint-Mand%C3%A9_(FR94)_-_2021-01-23_-_2.jpg' },
        },
        {
          nom: 'La Seine amont, d’Ivry à Choisy-le-Roi',
          texte: 'Le long de la Seine, les anciennes communes industrielles mêlent cités, immeubles récents, rues de pavillons et grands parcs municipaux. Le parc de la mairie de Choisy-le-Roi associe pelouse, bassin, grands arbres et un hôtel de ville en pierre coiffé d’ardoises et de lucarnes. En fin d’été, quand les colonies réclament du sucre, les guêpes tournent autour des bancs, des goûters et des corbeilles. Leurs nids se trouvent ailleurs : sous une toiture, dans un talus, derrière un muret du quartier. Les pages : [nid de guêpes à Ivry-sur-Seine](/destruction-nid-guepes/ivry-sur-seine), [destruction de nid de guêpes à Vitry-sur-Seine](/destruction-nid-guepes/vitry-sur-seine), [guêpes à Alfortville](/destruction-nid-guepes/alfortville), à la pointe du confluent, [nid de guêpes à Maisons-Alfort](/destruction-nid-guepes/maisons-alfort) et [guêpes à Choisy-le-Roi](/destruction-nid-guepes/choisy-le-roi).',
          photo: { src: '/villes/val-de-marne/parc-de-la-mairie-choisy.jpg', alt: 'Pelouse, bassin et grands arbres devant l’hôtel de ville de Choisy-le-Roi', legende: 'Le **parc de la mairie** à Choisy-le-Roi : pelouse, bassin et toitures d’ardoise.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Parc_Mairie_-_Choisy-le-Roi_(FR94)_-_2021-03-09_-_2.jpg' },
        },
        {
          nom: 'La vallée de la Bièvre et le plateau de Villejuif',
          texte: 'La Bièvre a creusé ici une vallée bordée de coteaux, et Wikipédia situe sur le plateau de Villejuif le point le plus haut du département, à 126 mètres. L’article consacré à Cachan précise que la commune occupe toute la largeur de la vallée, d’un coteau à l’autre. Rue des Vignes, la maison photographiée marie meulière, brique et bandeaux enduits sous un toit de tuiles à larges débords : joints creux, dessous de toit et combles peu visités pour les reines. Les jardins en pente laissent la terre meuble aux guêpes qui nichent dans le sol. Les communes : [nid de guêpes au Kremlin-Bicêtre](/destruction-nid-guepes/le-kremlin-bicetre), [guêpes à Gentilly](/destruction-nid-guepes/gentilly), [destruction de nid à Arcueil](/destruction-nid-guepes/arcueil), [nid de guêpes à Cachan](/destruction-nid-guepes/cachan), [guêpes à Villejuif](/destruction-nid-guepes/villejuif) et [nid de guêpes à L’Haÿ-les-Roses](/destruction-nid-guepes/l-hay-les-roses).',
          photo: { src: '/villes/val-de-marne/rue-des-vignes-cachan.jpg', alt: 'Maison en meulière et brique à toit de tuiles entourée de jardins rue des Vignes à Cachan', legende: 'La **rue des Vignes** à Cachan : meulière, brique et débords de toit.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Maison_73_Rue_Vignes_-_Cachan_(FR94)_-_2026-10-24_-_2.jpg' },
        },
        {
          nom: 'Le sud-ouest, de Fresnes à la Seine d’Ablon',
          texte: 'Entre le marché international de Rungis, l’aéroport d’Orly ouvert au public en 1947 (Wikipédia) et les berges de la Seine à Ablon, ce secteur juxtapose zones d’activité, cités, vieux bourgs et quartiers de pavillons. Au parc municipal de Fresnes, ce vieux parapet de pierre couvert de lichens et de lierre, au bord d’un chemin de gravier, montre ce qu’une reine recherche : des fissures sèches, abritées de la pluie, au ras de l’herbe. Sur les sites d’activité, les nids se glissent sous les bardages et les auvents. Les pages : [nid de guêpes à Fresnes](/destruction-nid-guepes/fresnes), [guêpes à Chevilly-Larue](/destruction-nid-guepes/chevilly-larue), [destruction de nid à Rungis](/destruction-nid-guepes/rungis), [nid de guêpes à Thiais](/destruction-nid-guepes/thiais), [guêpes à Orly](/destruction-nid-guepes/orly), [nid de guêpes à Villeneuve-le-Roi](/destruction-nid-guepes/villeneuve-le-roi) et [guêpes à Ablon-sur-Seine](/destruction-nid-guepes/ablon-sur-seine).',
          photo: { src: '/villes/val-de-marne/grotte-parc-municipal-fresnes.jpg', alt: 'Vieux parapet de pierre couvert de lichens et de lierre dans le parc municipal de Fresnes', legende: 'Le **parc municipal** de Fresnes : vieille maçonnerie fissurée au ras de l’herbe.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Grotte_Jardin_Parc_Municipal_-_Fresnes_(FR94)_-_2022-05-29_-_2.jpg' },
        },
        {
          nom: 'Les boucles de la Marne, de Saint-Maur à Champigny',
          texte: 'Quais plantés, villas tournées vers l’eau, îles et guinguettes : les bords de Marne sont le pays des grandes maisons à jardin. Quai de Champagne, au Perreux-sur-Marne, cette villa blanche à balcons, ses cheminées, la tourelle d’ardoise voisine et le muret de meulière doublé d’une haie résument les cachettes possibles : souches de cheminée, arêtiers, lucarnes, haies épaisses, cabanon au fond du terrain. Les arbres fruitiers attirent les guêpes à la fin de l’été, tout comme les pique-niques au bord de l’eau. Les communes : [nid de guêpes à Saint-Maur-des-Fossés](/destruction-nid-guepes/saint-maur-des-fosses), [guêpes à Nogent-sur-Marne](/destruction-nid-guepes/nogent-sur-marne), [destruction de nid au Perreux-sur-Marne](/destruction-nid-guepes/le-perreux-sur-marne), [nid de guêpes à Bry-sur-Marne](/destruction-nid-guepes/bry-sur-marne) et [guêpes à Champigny-sur-Marne](/destruction-nid-guepes/champigny-sur-marne).',
          photo: { src: '/villes/val-de-marne/quai-de-champagne-le-perreux.jpg', alt: 'Villa blanche à balcons derrière une grille et un muret de meulière quai de Champagne au Perreux-sur-Marne', legende: 'Le **quai de Champagne** au Perreux-sur-Marne : cheminées, balcons et haies.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Maison_31_quai_Champagne_-_Le_Perreux-sur-Marne_(FR94)_-_2020-08-25_-_1.jpg' },
        },
        {
          nom: 'Créteil et la vallée centrale, jusqu’à Villeneuve-Saint-Georges',
          texte: 'La préfecture et son lac d’environ 40 hectares (Wikipédia), le port de Bonneuil, puis les coteaux de Valenton, de Limeil-Brévannes et de Villeneuve-Saint-Georges : un secteur de dalles, de cités, de zones d’activité et de quartiers pavillonnaires en pente. Wikipédia compte à Valenton environ 84 hectares d’espaces verts publics sur 531. Au parc Jacques-Duclos, cette prairie d’herbes hautes au pied d’arbres touffus illustre un sol non tondu où une colonie souterraine peut passer l’été sans être remarquée. Les pages : [nid de guêpes à Créteil](/destruction-nid-guepes/creteil), [guêpes à Bonneuil-sur-Marne](/destruction-nid-guepes/bonneuil-sur-marne), [destruction de nid à Valenton](/destruction-nid-guepes/valenton), [nid de guêpes à Limeil-Brévannes](/destruction-nid-guepes/limeil-brevannes) et [guêpes à Villeneuve-Saint-Georges](/destruction-nid-guepes/villeneuve-saint-georges).',
          photo: { src: '/villes/val-de-marne/parc-jacques-duclos-valenton.jpg', alt: 'Prairie d’herbes hautes au pied de grands arbres dans le parc Jacques-Duclos à Valenton', legende: 'Le **parc Jacques-Duclos** à Valenton : herbes hautes et sol peu remué.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Parc_Jacques_Duclos_Valenton_2.jpg' },
        },
        {
          nom: 'Le plateau pavillonnaire, de Villiers à Sucy-en-Brie',
          texte: 'Sur le rebord du plateau, d’anciens domaines ont été découpés en lotissements : Wikipédia date de 1857 le morcellement de celui du Plessis-Trévise et signale de nouveaux quartiers pavillonnaires dans les années 1970. Avenue du Plessis-Trévise, la photo oppose une maison en moellons de meulière, coiffée de tuiles, à un pavillon récent habillé de clins. Le vieux mur offre ses fissures, le neuf ses coffres de volets et ses dessous de toit ; haies taillées et massifs complètent la liste. Les communes : [nid de guêpes à Villiers-sur-Marne](/destruction-nid-guepes/villiers-sur-marne), [guêpes au Plessis-Trévise](/destruction-nid-guepes/le-plessis-trevise), [destruction de nid à Chennevières-sur-Marne](/destruction-nid-guepes/chennevieres-sur-marne), [nid de guêpes à Ormesson-sur-Marne](/destruction-nid-guepes/ormesson-sur-marne), [guêpes à La Queue-en-Brie](/destruction-nid-guepes/la-queue-en-brie), [nid de guêpes à Noiseau](/destruction-nid-guepes/noiseau) et [destruction de nid à Sucy-en-Brie](/destruction-nid-guepes/sucy-en-brie).',
          photo: { src: '/villes/val-de-marne/avenue-du-plessis-trevise.jpg', alt: 'Maison en moellons de meulière et pavillon récent derrière des clôtures avenue du Plessis-Trévise', legende: 'L’**avenue du Plessis-Trévise** : vieille meulière et pavillon neuf côte à côte.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Avenue_Plessis_Tr%C3%A9vise_-_Le_Plessis-Tr%C3%A9vise_(FR94)_-_2022-03-17_-_2.jpg' },
        },
        {
          nom: 'La vallée du Réveillon et les villages du sud-est',
          texte: 'Wikipédia situe ici les quelques terres agricoles que garde encore le département, côté plateau de la Brie, et la densité descendait en 2013 à 367 habitants au km² à Santeny. La ferme de Monsieur, à Mandres-les-Roses, inscrite aux monuments historiques, aligne grange, tour ronde et dépendances autour d’une cour : vieilles charpentes, greniers et sous-toitures, où personne ne viendra troubler une colonie avant l’automne. Vergers, potagers et compost attirent les ouvrières en septembre. Les pages : [nid de guêpes à Boissy-Saint-Léger](/destruction-nid-guepes/boissy-saint-leger), [guêpes à Marolles-en-Brie](/destruction-nid-guepes/marolles-en-brie), [destruction de nid à Villecresnes](/destruction-nid-guepes/villecresnes), [nid de guêpes à Santeny](/destruction-nid-guepes/santeny), [guêpes à Mandres-les-Roses](/destruction-nid-guepes/mandres-les-roses) et [nid de guêpes à Périgny](/destruction-nid-guepes/perigny).',
          photo: { src: '/villes/val-de-marne/ferme-de-monsieur-mandres.jpg', alt: 'Cour, grange et tour ronde de la ferme de Monsieur à Mandres-les-Roses', legende: 'La **ferme de Monsieur** à Mandres-les-Roses : grange, greniers et vieilles charpentes.', credit: 'Racinaire', licence: 'CC BY-SA 3.0', page: W + 'Ferme_de_Monsieur_%C3%A0_Mandres-les-Roses.JPG' },
        },
      ],
    },
    local: {
      titre: 'Guêpes dans le Val-de-Marne : ce que le territoire change pour les colonies',
      paras: [
        'Wikipédia décrit un département **très contrasté** : d’anciennes communes ouvrières au centre, des bords de Marne résidentiels, et au sud-est des communes marquées par la ruralité et les forêts. Pour les guêpes, ce contraste se lit dans le bâti. Les recoins d’un immeuble de Charenton-le-Pont n’ont rien de commun avec ceux d’une ferme de Périgny.',
        'L’Insee le chiffre : en 2023, **77,5 %** des logements du Val-de-Marne sont des appartements et **20,4 %** des maisons. En immeuble, la colonie choisit un coffre de volet roulant, une gaine de ventilation, le faux plafond d’un hall ou le vide derrière l’habillage d’un balcon. En maison, elle gagne les combles, le dessous des tuiles, l’abri de jardin ou la pelouse.',
        'Faux plafonds, espace laissé entre une fenêtre et son volet, gaines d’aération : le Muséum national d’Histoire naturelle cite ces trois cachettes chez les guêpes communes, qui veulent un abri obscur et invisible. L’université de Californie complète avec le creux des murs et des plafonds. On croirait lire la description d’une résidence du 94.',
        'Le parc de logements a de l’âge. Selon l’Insee, **5,0 %** des résidences principales datent d’avant 1919, **11,0 %** de 1919 à 1945 et **29,9 %** de 1946 à 1970. Wikipédia rappelle qu’à la création du département, les habitants vivaient surtout dans de petits pavillons bâtis entre la fin du XIXe siècle et les années 1930, et que la meulière est typique de la banlieue parisienne. Joints creusés par le temps, tuiles déplacées, combles où l’on ne monte guère : ces maisons offrent aux reines l’embarras du choix.',
        'L’autre grand héritage, ce sont les grands ensembles, mis en chantier au sortir de la Seconde Guerre mondiale (Wikipédia). Leurs façades répètent les mêmes fenêtres à l’infini. Une reine peut fonder son nid dans un coffre de volet resté immobile en avril ; la colonie n’est découverte qu’en juillet, le jour où le tablier refuse de descendre ou qu’une guêpe surgit dans la chambre.',
        'Ces logements sont en bonne partie loués : **54,0 %** des résidences principales sont occupées par des locataires et **26,2 %** sont des logements HLM loués vides, contre **43,7 %** de ménages propriétaires (Insee, 2023). Dans une résidence, le premier réflexe est donc de prévenir le gardien ou le bailleur, qui commande l’intervention pour la façade et les parties communes.',
        'Le relief compte aussi. L’altitude moyenne tourne autour de 50 mètres, avec une trentaine de mètres au bord de Paris et 126 sur le plateau de Villejuif (Wikipédia). Les coteaux de la Bièvre, de la Seine et de la Marne portent des jardins en pente et des talus ensoleillés, où la terre sèche et meuble convient aux nids souterrains.',
        'Le climat est océanique dégradé : moins de 650 mm de pluie par an, des maxima de précipitations l’été sous forme d’orages et moins de 11 jours de neige par an en moyenne, détaille Wikipédia. Les reines qui ont hiverné à l’abri reprennent leur vol au printemps, dès que les températures remontent, et bâtissent seules les premières alvéoles avec du bois mâché.',
        'Une colonie de guêpes ne dure qu’**une saison**, rappelle le Muséum. À l’automne ou au début de l’hiver, toutes les ouvrières disparaissent ; seules les jeunes reines fécondées passent la mauvaise saison, cachées loin du nid, qui **ne servira plus jamais**. Le gros nid gris repéré en décembre sous la charpente d’un grenier de Villecresnes peut donc rester où il est : aucun traitement n’est utile.',
        'Bruxelles Environnement explique ce qui change quand l’été s’achève : la population du nid culmine, les larves se font rares, et les adultes délaissent les proies pour les aliments sucrés. Dans le Val-de-Marne, c’est la saison des guêpes autour des terrasses de café, des étals des marchés, des treilles, des poubelles et des corbeilles des parcs.',
        'L’université de Californie note que les guêpes défendent leur colonie avec d’autant plus de vigueur que la saison avance, quand le nid grossit et que la nourriture se raréfie. Un nid de guêpes toléré en juin au fond d’un jardin de Noiseau peut réagir avec violence en septembre au passage d’une tondeuse ou d’un taille-haie.',
        'Selon Wikipédia, **2 600 hectares** d’espaces verts subsistent dans le 94, environ **22 m²** par habitant, et une vingtaine de sites appartiennent au Département lui-même : parcs départementaux, roseraie, coulées vertes. La roseraie de L’Haÿ-les-Roses, fondée en 1894, passe pour la toute première roseraie du monde. Des guêpes nichent dans un jardin public ? Prévenez son gestionnaire plutôt que d’intervenir.',
        'L’Insee recense dans le Val-de-Marne **672 écoles**, **141 collèges**, **62 lycées** d’enseignement général ou technologique et **41 lycées** professionnels ou agricoles (base permanente des équipements, 2025). La rentrée de septembre coïncide avec le pic des colonies : cours de récréation, préaux, haies d’enceinte et locaux à poubelles se surveillent dès la fin août.',
        'Les moins de 15 ans sont **266 353**, soit **18,7 %** de la population (Insee, 2023). Pour un enfant, l’Assurance maladie considère les piqûres comme multiples à partir de **4 ou 5**, alors qu’il en faut plus de 20 chez un adulte. Bac à sable, balançoire, trampoline : un nid installé à côté se traite sans attendre l’automne.',
        'Le département compte aussi **862 boulangeries-pâtisseries** et **875 épiceries ou supérettes** (Insee, 2025). En septembre, vitrines de viennoiseries, étals de fruits et conteneurs des commerces attirent les ouvrières en quête de sucre. Le nid, lui, se trouve ailleurs : dans une toiture, un mur ou un jardin du quartier.',
        'La Seine et la Marne se rejoignent entre Charenton-le-Pont et Alfortville, et la Bièvre, le Réveillon et le Morbras complètent le réseau (Wikipédia). Les promenades qui longent ces rivières, avec leurs bancs et leurs pelouses, deviennent en fin d’été des lieux de pique-nique où les guêpes s’invitent : gardez les boissons fermées et ne buvez jamais à une canette restée ouverte.',
        'Hors danger immédiat, les sapeurs-pompiers ne se déplacent plus pour un nid chez un particulier. Logement, copropriété, commerce, entreprise : dans le 94, c’est le métier d’une société de désinsectisation.',
        'Dans les rues étroites des centres anciens comme dans les allées des résidences, le technicien gare son véhicule au plus près et finit à pied avec son matériel. **Véhicule discret sur simple demande**, et photo du nid par WhatsApp pour fixer le prix avant de venir.',
      ],
    },
    intervention: {
      titre: 'Traitement d’un nid de guêpes dans le Val-de-Marne : quatre étapes',
      etapes: [
        { t: 'Une photo, un prix', x: 'Un cliché pris à distance, du nid ou de l’endroit où passent les guêpes, envoyé par WhatsApp : cela suffit pour reconnaître l’espèce, prévoir l’accès et vous donner le prix (**89, 149 ou 199 € TTC**). Le devis est gratuit.' },
        { t: 'Le trajet depuis Saint-Maurice', x: 'Le technicien charge perche télescopique, échelles et combinaison intégrale ; il arrive en général en moins d’une heure, où que vous soyez dans le 94.' },
        { t: 'L’injection par l’entrée', x: 'Le technicien, titulaire du **Certibiocide**, fait pénétrer le produit professionnel par le trou d’envol sans abîmer l’enveloppe ; chaque guêpe qui rentre se contamine à son tour. Accessible, le nid est ensuite décroché.' },
        { t: 'La garantie de 3 mois', x: 'En quelques heures, plus rien ne bouge. Le **même nid** est encore actif au bout de **48 heures** ? Retour gratuit. Bailleur, syndic ou établissement reçoivent une attestation.' },
      ],
    },
    cas: {
      titre: 'Exterminateur de guêpes dans le Val-de-Marne : six situations types',
      cas: [
        { t: 'Un coffre de volet roulant habité dans une cité de Vitry ou de Créteil', x: 'Volet immobilisé, fenêtre fermée : le produit passe par la fente du coffre, sans démontage. La trappe intérieure reste close jusqu’à la fin de l’activité.' },
        { t: 'Des guêpes qui sortent d’un trou dans la pelouse d’un pavillon de Saint-Maur', x: 'Nid souterrain : poudre insecticide déposée à l’entrée, enfants et animaux tenus à l’écart le temps indiqué par le technicien.' },
        { t: 'Une ombrelle de poliste au-dessus d’une porte au Perreux-sur-Marne', x: 'Petit nid sans enveloppe, mais placé sur un passage : traité puis décroché, au tarif du nid accessible.' },
        { t: 'Un nid sous les tuiles d’une maison en meulière à Cachan', x: 'Accès par les combles ou par la couverture selon la photo, au tarif toiture, dès 199 € TTC.' },
        { t: 'Un va-et-vient dans le mur d’une grange du plateau briard', x: 'Recherche de l’orifice, injection dans la cavité ; aucune mousse expansive avant la fin du traitement.' },
        { t: 'Des guêpes sous l’auvent d’un commerce ou d’un quai à Rungis', x: 'Passage en dehors des heures d’ouverture, périmètre balisé, attestation pour l’exploitant.' },
      ],
    },
    quiPaie: {
      titre: 'Nid de guêpes dans le 94 : qui règle la facture',
      paras: [
        'En maison, c’est le propriétaire ou l’occupant qui fait venir le professionnel et paie l’intervention.',
        'Si vous êtes locataire, informez le bailleur : un logement décent est une obligation que lui impose la loi n° 89-462 du 6 juillet 1989, et un nid logé dans la toiture ou les murs peut donc lui revenir. Notre guide [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas.',
        'En copropriété, façades, toitures, cours et espaces verts sont des parties communes : le syndic commande. Pour un nid limité à votre balcon ou à votre volet, le règlement de copropriété précise qui prend la charge.',
        'La mairie s’occupe des parcs, de la voirie et des bâtiments communaux ; une résidence, un hôpital ou une entreprise, de son propre terrain par son gestionnaire. Les pompiers n’interviennent qu’en cas de danger immédiat.',
      ],
    },
    faqComplete: true,
    faq: [
      { q: 'Combien coûte la destruction d’un nid de guêpes dans le Val-de-Marne ?', a: 'Tout dépend de l’endroit où se trouve le nid, pas de la commune. À hauteur d’homme : dès 89 € TTC. À atteindre à la perche télescopique, jusqu’à 23 mètres : dès 149 € TTC. Sous la toiture, dans les combles ou une cheminée : dès 199 € TTC. Plus haut encore, nacelle sur devis ([nos tarifs guêpes et frelons](/tarifs/guepes-frelons)).' },
      { q: 'En combien de temps arrivez-vous dans ma commune du 94 ?', a: 'Notre base est à Saint-Maurice. Le trajet est court vers Charenton-le-Pont, Créteil ou Joinville-le-Pont, plus long vers Santeny, Mandres-les-Roses ou Ablon-sur-Seine. Dans tous les cas, nous intervenons en général en moins d’une heure, 7j/7.' },
      { q: 'Intervenez-vous dans les 47 communes du Val-de-Marne ?', a: 'Oui, sans exception. Chaque commune a sa page guêpes, listée par secteur plus haut sur cette page, et notre [zone d’intervention dans le Val-de-Marne](/zones/val-de-marne) récapitule tous nos services.' },
      { q: 'Qui paie un nid de guêpes en copropriété ?', a: 'Pour la façade, la toiture, la cour ou les espaces verts, c’est le syndic, au titre des parties communes. Pour un nid limité à un balcon ou à un coffre de volet, reportez-vous au règlement de copropriété. Nous établissons l’attestation au nom de celui qui commande.' },
      { q: 'Je loue un logement HLM : à qui signaler le nid ?', a: 'Au gardien ou directement au bailleur, avec une photo et l’emplacement exact. Le bailleur fait intervenir l’entreprise de son choix ; en attendant, gardez la fenêtre fermée et ne touchez pas au volet.' },
      { q: 'La mairie détruit-elle les nids dans les parcs et les écoles ?', a: 'Oui, pour ses propres espaces : parcs, voirie, écoles, gymnases et bâtiments communaux. Signalez-lui le nid sans tenter de le déloger. Chez un particulier, la commune n’intervient pas ([services aux collectivités](/mairies-collectivites)).' },
      { q: 'Les pompiers du Val-de-Marne se déplacent-ils encore pour un nid ?', a: 'Ils se réservent aux situations où quelqu’un est en danger immédiat. Maison, immeuble, boutique : le nid relève alors d’une société de désinsectisation.' },
      { q: 'Des guêpes entrent et sortent d’un trou dans ma pelouse : que faire ?', a: 'C’est un nid souterrain. Ne versez rien dedans, ne bouchez pas l’entrée et ne tondez plus autour. Balisez la zone et envoyez-nous une photo : le technicien dépose une poudre insecticide à l’orifice. Conseils : [nid de guêpes, que faire ?](/blog/nid-de-guepes-que-faire)' },
      { q: 'Un petit nid ouvert pend sous mon avant-toit : est-ce dangereux ?', a: 'C’est une poliste : un rayon d’alvéoles sans enveloppe, accroché par un pédoncule. Wikipédia la dit peu agressive, tout en signalant qu’elle peut piquer si l’on s’en approche à moins d’un mètre. Accroché au-dessus d’une porte ou d’une fenêtre, ce nid mérite donc un traitement.' },
      { q: 'Mon volet roulant bourdonne : puis-je encore l’utiliser ?', a: 'Non : ne le touchez plus, gardez fenêtre et porte closes, laissez la trappe intérieure fermée. Le nid se traite par la fente du coffre ([guêpes dans un coffre de volet roulant](/blog/guepes-coffre-volet-roulant)).' },
      { q: 'Puis-je boucher le trou d’entrée en attendant votre passage ?', a: 'Non, jamais. D’après l’université du Kentucky, une colonie emmurée cherche une autre issue et peut percer vers l’intérieur : les guêpes débouchent alors dans la pièce, par une plinthe, une prise ou le plafond. La fente se rebouche une fois le nid mort.' },
      { q: 'À quelle période les guêpes posent-elles le plus de problèmes dans le 94 ?', a: 'De la fin juillet à septembre : la colonie est alors à son maximum et les ouvrières recherchent le sucre, selon Bruxelles Environnement. C’est aussi la période où un nid dérangé réagit le plus fort.' },
      { q: 'Faut-il faire détruire un nid de guêpes découvert en hiver ?', a: 'Inutile. Selon le Muséum, les ouvrières meurent dès l’automne et le nid abandonné ne revit pas l’année suivante. S’il vous gêne, décrochez-le ([nid en hiver, faut-il le détruire ?](/blog/nid-de-frelon-en-hiver)).' },
      { q: 'Comment savoir s’il s’agit d’un nid de guêpes ou de frelons ?', a: 'Fiez-vous à l’orifice. Guêpes communes : un trou minuscule, à la base. Frelon européen : une large ouverture, en bas aussi. Frelon asiatique : une entrée sur le côté (Muséum). Les autres indices sont dans [notre guide pour reconnaître un nid](/blog/nid-guepes-ou-frelons-reconnaitre) ; si c’est un frelon, rendez-vous sur [notre page frelons du 94](/destruction-nid-frelon/val-de-marne).' },
      { q: 'Le nid est-il retiré après le traitement ?', a: 'Oui quand il est accessible : sous un abri, dans une haie, sous un avant-toit. Logé au fond d’un mur ou sous une toiture, il peut rester en place ; la colonie est morte et le nid ne sera jamais réoccupé.' },
      { q: 'Que couvre votre garantie de 3 mois ?', a: 'Elle porte sur le nid que nous avons traité. Encore des guêpes qui entrent et sortent au même endroit passé 48 heures ? Le technicien repasse gratuitement, dans la limite de 3 mois. Une colonie neuve, bâtie plus loin par une autre reine, se traite en revanche comme une nouvelle demande.' },
      { q: 'Une guêpe m’a piqué dans la bouche : que faire ?', a: 'Composez le 15 ou le 112, comme le recommande l’Assurance maladie, et sucez un glaçon en attendant les secours. Le même numéro s’impose face à des piqûres en série (au-delà de 20 pour un adulte, dès 4 ou 5 pour un enfant), à un gonflement du visage, à un malaise ou à une gêne pour respirer ([piqûre de guêpe : les bons gestes](/blog/piqure-guepe-frelon-que-faire)).' },
      { q: 'Travaillez-vous pour les commerces et les entreprises du Val-de-Marne ?', a: 'Oui : restaurants à terrasse, boulangeries, entrepôts du pôle Orly-Rungis, bureaux, résidences gérées. Passage hors des heures d’ouverture et attestation écrite ([offres professionnelles](/professionnels)).' },
      { q: 'Pouvez-vous venir discrètement ?', a: 'Oui : véhicule discret sur simple demande. Dans une résidence ou un commerce, nous convenons d’un créneau calme avec le gardien ou le responsable.' },
    ],
    sources: [
      { label: 'Insee, dossier complet du département du Val-de-Marne (94) : population, logements, équipements', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=DEP-94' },
      { label: 'Insee, comparateur de territoires : département du Val-de-Marne (94)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=DEP-94' },
      { label: 'Wikipédia, Val-de-Marne (histoire, géographie, climat, transports, tourisme, patrimoine)', url: 'https://fr.wikipedia.org/wiki/Val-de-Marne' },
      { label: 'Wikipédia, Cachan (géographie)', url: 'https://fr.wikipedia.org/wiki/Cachan' },
      { label: 'Wikipédia, Valenton (géographie)', url: 'https://fr.wikipedia.org/wiki/Valenton' },
      { label: 'Wikipédia, Le Plessis-Trévise (histoire)', url: 'https://fr.wikipedia.org/wiki/Le_Plessis-Tr%C3%A9vise' },
      { label: 'Wikipédia, Mandres-les-Roses (ferme de Monsieur)', url: 'https://fr.wikipedia.org/wiki/Mandres-les-Roses' },
      { label: 'Légifrance, loi n° 89-462 du 6 juillet 1989 tendant à améliorer les rapports locatifs', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310' },
      G_MNHN_ID, G_MNHN_BIO, G_UCIPM, G_KENTUCKY, G_AMELI, G_BXL, G_WIKI_VULGARIS, G_WIKI_GERMANICA, G_WIKI_POLISTE,
    ],
    blocs: {
      essentiel: {
        titre: 'Nid de guêpes dans le Val-de-Marne : ce qu’il faut retenir',
        points: [
          '**Prix annoncé sur photo**, identique dans les 47 communes : dès 89, 149 ou 199 € TTC selon l’accès.',
          '**Départ de Saint-Maurice**, au centre du 94 : en général moins d’une heure, 7j/7.',
          '**Produit déposé par le trou d’envol**, sans éventrer le nid, qui est décroché lorsqu’on peut l’atteindre.',
          '**Technicien Certibiocide** en tenue de protection intégrale.',
          '**Garantie 3 mois** : nouveau passage offert si le nid traité reste habité au-delà de 48 heures.',
          '**Attestation** pour le bailleur, le syndic ou l’établissement ; véhicule discret sur demande.',
        ],
      },
      barometre: 'Pour reconnaître l’insecte avant d’appeler : [tout savoir sur les guêpes](/blog/guepes-tout-savoir) et [nid de guêpes ou de frelons, les indices qui ne trompent pas](/blog/nid-guepes-ou-frelons-reconnaitre).',
      interventionNote: 'Deux chantiers filmés montrent la méthode : [un nid caché sous une tuile en Essonne](/blog/nid-guepes-sous-tuile-essonne) et [un gros nid au plafond d’un abri de jardin à Gretz-Armainvilliers](/blog/nid-guepes-gretz-armainvilliers). Toutes nos vidéos sont sur [nos interventions](/nos-interventions).',
      methodes: {
        titre: 'Élimination d’un nid de guêpes dans le Val-de-Marne : l’outil selon la cachette',
        intro: 'D’un coffre de volet à Ivry-sur-Seine à une pelouse d’Ormesson-sur-Marne, c’est la position du nid qui décide du matériel et du tarif.',
        items: [
          { t: 'Coffre de volet, boîte aux lettres, abri de jardin', x: 'Injection directe par la fente ou l’orifice. Dès 89 € TTC.' },
          { t: 'Pelouse, talus, rocaille', x: 'Poudre insecticide déposée à l’entrée du terrier. Dès 89 € TTC.' },
          { t: 'Avant-toit, gouttière, haut de façade', x: 'Perche télescopique jusqu’à 23 mètres, sans monter sur le toit. Dès 149 € TTC.' },
          { t: 'Tuiles, combles, cheminée, vide de mur', x: 'Accès par l’intérieur ou par la couverture. Dès 199 € TTC.' },
          { t: 'Façade d’immeuble hors de portée de la perche', x: 'Nacelle, chiffrée sur devis d’après votre photo.' },
        ],
        note: 'Quelqu’un d’allergique dans le logement ? Précisez-le dès votre premier message, nous organisons l’ordre de passage en conséquence.',
      },
      pourquoi: {
        titre: 'Pourquoi confier votre nid à notre société de désinsectisation du Val-de-Marne',
        intro: 'Une équipe du département, qui connaît ses toitures, ses cités et ses jardins.',
        items: [
          { t: 'Proximité', x: 'Saint-Maurice est au centre du 94 : aucune commune n’est hors de portée.' },
          { t: 'Transparence', x: 'Tarif annoncé sur photo, devis gratuit.' },
          { t: 'Matériel', x: 'Perche de 23 mètres, échelles, combinaison intégrale, nacelle sur devis.' },
          { t: 'Méthode', x: 'Produit professionnel par l’entrée du nid, jamais de pulvérisation au hasard sur la façade.' },
          { t: 'Discrétion', x: 'Véhicule discret sur simple demande.' },
          { t: 'Suivi', x: 'Garantie 3 mois et attestation écrite.' },
        ],
      },
      attente: {
        titre: 'Avant l’arrivée de notre exterminateur dans le Val-de-Marne',
        faire: [
          'Fermer **fenêtres** et portes du côté du nid.',
          'Garder **enfants** et animaux à l’intérieur, loin du point d’entrée.',
          'Photographier le **va-et-vient** de loin, au zoom.',
          'Laisser le **volet** dans sa position actuelle.',
          'Prévenir le **gardien**, le syndic ou les voisins proches.',
        ],
        eviter: [
          '**Boucher** l’entrée : les guêpes ressortiraient à l’intérieur.',
          'Verser de l’**eau** ou de l’essence, allumer un feu.',
          'Vider une **bombe** insecticide sur la façade.',
          'Passer la **tondeuse** ou le taille-haie à côté.',
          'Ouvrir la **trappe** du coffre « pour voir ».',
        ],
        note: 'Une piqûre en attendant ? [Les gestes utiles](/blog/piqure-guepe-frelon-que-faire).',
      },
      tarifsIntro: 'De Vincennes à Périgny, une seule règle dans le Val-de-Marne : le montant varie selon la hauteur et l’accès du nid, et vous le connaissez sur photo avant que le camion ne quitte Saint-Maurice.',
      garantie: {
        titre: 'Garantie de 3 mois sur chaque nid de guêpes traité dans le Val-de-Marne',
        paras: [
          'Le produit déposé à l’entrée gagne l’intérieur du nid avec les ouvrières qui rentrent : la colonie s’éteint en quelques heures, reine et larves comprises.',
          'Pendant **3 mois**, si des guêpes circulent toujours par l’entrée du **même nid** passé **48 heures**, le technicien revient gratuitement.',
          'Rien n’empêche une reine voisine de bâtir plus tard une colonie à un autre endroit : ce nid-là demandera un nouveau passage. La conduite à tenir face à n’importe quel nid est résumée dans [nid de guêpes : que faire ?](/blog/nid-de-guepes-que-faire)',
        ],
      },
      pros: {
        titre: 'Syndics, bailleurs, écoles et commerces du Val-de-Marne',
        intro: 'Résidences, cités, établissements scolaires, restaurants à terrasse, entrepôts du pôle Orly-Rungis : créneaux adaptés et attestation écrite.',
        items: [
          { t: 'Syndics et bailleurs', x: 'Façades, toitures, coffres de volets, espaces verts. Voir [nos offres professionnelles](/professionnels).' },
          { t: 'Collectivités', x: 'Écoles, crèches, parcs, gymnases : intervention hors présence du public ([mairies et collectivités](/mairies-collectivites)).' },
          { t: 'Commerces et restaurants', x: 'Terrasses, stores, cours arrière, locaux à poubelles.' },
          { t: 'Entrepôts et sites d’activité', x: 'Bardages, auvents de quai, acrotères.' },
        ],
      },
      prevention: {
        titre: 'Moins de guêpes dans le Val-de-Marne : le calendrier de prévention',
        intro: 'Ces gestes valent pour un deux-pièces à Alfortville comme pour une maison de village à Santeny.',
        liste: [
          '**Mars** : rouvrir cabanons, garages et greniers fermés tout l’hiver.',
          '**Avril** : faire monter et descendre chaque volet roulant, y compris ceux des pièces inoccupées.',
          '**Mai** : inspecter avant-toits, gouttières et dessous de balcon, où naissent les petits nids.',
          '**Juin** : repérer les trous dans la pelouse et les talus avant de tondre.',
          '**Août** : couvrir poubelles et compost, ramasser les fruits tombés, servir les boissons dans des verres.',
          '**Décembre** : retirer les vieux nids vides et reboucher les fentes inutiles.',
        ],
        note: 'D’après l’Assurance maladie, les bouteilles de sirop ne changent quasiment rien au nid, et elles piègent bien d’autres insectes. Plus de conseils : [guêpes dans le coffre de volet roulant](/blog/guepes-coffre-volet-roulant).',
      },
      urgence: {
        titre: 'Urgence guêpes dans le Val-de-Marne : notre entreprise de désinsectisation 7j/7',
        intro: 'Guêpes dans une chambre, nid au-dessus d’une entrée, enfant ou personne allergique à proximité : nous partons de Saint-Maurice dès réception de la photo.',
        items: [
          { t: 'Une société de désinsectisation du 94', x: 'Basée à Saint-Maurice, en général sur place en moins d’une heure.' },
          { t: 'Un exterminateur équipé', x: 'Combinaison intégrale, perche de 23 mètres, nacelle sur devis.' },
          { t: 'Un prix connu avant le départ', x: 'Annoncé sur photo, devis gratuit.' },
          { t: 'Un suivi réel', x: 'Garantie 3 mois, attestation écrite, second passage gratuit si l’activité du nid dure plus de 48 heures.' },
        ],
      },
      mairieNote: 'Dans le Val-de-Marne, chaque mairie fait traiter ses parcs, sa voirie, ses écoles et ses bâtiments ; le gestionnaire d’une résidence, d’un hôpital ou d’un site d’activité commande l’intervention sur son terrain. Chez un particulier, c’est le propriétaire ou l’occupant ; en copropriété, le syndic. Nous intervenons aussi dans les départements voisins : [Paris](/destruction-nid-frelon/paris), [Seine-Saint-Denis](/destruction-nid-frelon/seine-saint-denis), [Hauts-de-Seine](/destruction-nid-frelon/hauts-de-seine), [Essonne](/destruction-nid-frelon/essonne) et [Seine-et-Marne](/destruction-nid-frelon/seine-et-marne).',
    },
  },
}

export const refonteGuepesDep = (d: DepSlug): RefontePun | undefined => REFONTE_GUEPES_DEP[d]
