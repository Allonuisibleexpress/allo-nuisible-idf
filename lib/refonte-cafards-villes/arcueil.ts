import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94003', 'Arcueil')
const WIKI_VILLE = wiki('Arcueil', 'vallée de la Bièvre, habitat HLM, cité-jardin, commerces, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Résidences HLM de sept étages au plus, cité-jardin de pavillons accolés, vieilles fermes du centre, commerces de l’avenue Laplace et de l’ex-RN20 : Arcueil empile les époques sur les deux versants de la Bièvre, et les blattes profitent de chacune. Nous partons du bâtiment pour choisir le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Arcueil (94110) : une vallée, trois siècles de bâti',
    paras: [
      'Arcueil réunit **22 200 habitants** sur **2,33 km²** (Insee), soit environ **9 500 habitants au km²**. La commune couvre surtout les pentes de la **vallée de la Bièvre**, entre les plateaux de Longboyau et de Montrouge, avec l’**A6** à l’est et l’ex-**RN 20** à l’ouest, qui la sépare des Hauts-de-Seine. Wikipédia la décrit comme urbanisée à plus de **90 %**, avec une juxtaposition de styles : brique, maisons de maître, immeubles en béton, bâtiments neufs, friches industrielles.',
      'Ce mélange compte pour qui traque les cafards. Une maison de maître a une cave voûtée et des canalisations d’origine ; un immeuble des années 1960 a des gaines et une chaufferie collective ; un bâtiment récent a des faux plafonds et des coffrages techniques. Chacun offre aux blattes des chemins différents, et notre **société de désinsectisation** ne pose pas le même diagnostic d’une rue à l’autre. La **blatte germanique** se loge dans les cuisines chauffées, la **blatte orientale** dans le bas des bâtiments anciens du fond de vallée.',
      'L’équipe vient de **Saint-Maurice**, tous les jours de la semaine, soir et week-end inclus, sans supplément. À Arcueil, nous intervenons également contre d’autres nuisibles : [dératisation à Arcueil](/deratisation/arcueil), [punaises de lit à Arcueil](/punaises-de-lit/arcueil), [souris à Arcueil](/souris/arcueil), [acariens à Arcueil](/acariens/arcueil).',
    ],
  },
  chiffres: [
    { valeur: '9 500 hab/km²', texte: 'à peu près à Arcueil (22 200 habitants pour 2,33 km²) : assez pour que des logements serrés se transmettent leurs blattes par les murs et les réseaux.', source: GEO },
    { valeur: '45 %', texte: 'de logements sociaux dans la commune en 2010, selon Wikipédia, surtout dans des résidences basses. Pour un locataire, la question du gestionnaire à prévenir se pose dès la première blatte.', source: WIKI_VILLE },
    { valeur: '228', texte: 'logements dans la cité-jardin de l’Aqueduc, bâtie de 1921 à 1923 sous forme de pavillons groupés par 2 à 6 (Wikipédia). Des maisons accolées, donc des murs et des tuyaux en commun.', source: WIKI_VILLE },
    { valeur: '30 000', texte: 'descendants : ce que peut engendrer en un an une seule blatte germanique femelle quand rien ne la freine, d’après l’université de Californie. Le temps joue contre vous.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Arcueil : ce que nous inspectons, d’un versant de la Bièvre à l’autre',
    intro: 'La ville compte six quartiers dotés d’un conseil (**Henri-Barbusse**, **Jean-Macé et la Cité-jardins**, **Joliot-Curie**, **Jules-Ferry**, **Laplace**, **plateau Kergomard**), mais Wikipédia note que les habitants se repèrent plutôt aux cités HLM. Nous faisons pareil : voici cinq secteurs, cinq façons dont les blattes s’installent.',
    zones: [
      {
        nom: 'Le Chaperon-Vert et les résidences HLM',
        texte: 'Arcueil compte environ **38 %** de son parc locatif en HLM, dans des cités qui dépassent rarement **sept étages** : le **Chaperon-Vert**, partagé avec Gentilly, mais aussi les résidences des Irlandais, Auguste-Delaune, Clément-Ader, Raspail ou Émile-Zola. Un immeuble bas compte moins d’appartements par colonne qu’une tour, mais lorsque plusieurs cages d’escalier partagent les caves et le local à ordures, les blattes y circulent autant à l’horizontale, par le sous-sol, qu’à la verticale. Notre écrit de fin de visite aide le locataire à obtenir du bailleur un traitement de l’ensemble.',
        photo: photoVille('arcueil', 'avenue-chaperon-vert.jpg', 'L’avenue du Chaperon-Vert à Arcueil', 'L’**avenue du Chaperon-Vert** : dans les résidences basses, les caves communes relient parfois plusieurs cages d’escalier, et les blattes avec.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Chaperon_Vert_-_Arcueil_(FR94)_-_2022-05-15_-_1.jpg'),
      },
      {
        nom: 'La cité-jardin de l’Aqueduc et ses pavillons accolés',
        texte: 'Construite entre **1921 et 1923**, la cité-jardin de l’Aqueduc regroupait **228 logements** en pavillons de 2 à 6 maisons, avec école, stade et coopérative d’alimentation ; **43 pavillons** d’origine subsistent. Entre maisons accolées, un mur mitoyen, une descente d’eaux usées ou un vide sous plancher suffisent à faire passer des blattes d’un foyer à l’autre. Quand un voisin de rangée en signale aussi, nous conseillons de traiter les maisons ensemble plutôt que l’une après l’autre.',
        photo: photoVille('arcueil', 'maisons-rue-maxime-bacquet.jpg', 'Pavillons à toits de tuiles, murs de meulière, volets verts et treillages rue Maxime-Bacquet dans la cité-jardin d’Arcueil', 'Les **pavillons groupés** de la cité-jardin, rue Maxime-Bacquet : des maisons accolées, où une colonie peut franchir le mur mitoyen.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Maxime_Bacquet_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
      {
        nom: 'Laplace, la gare et l’avenue commerçante',
        texte: 'Le quartier **Laplace** s’organise autour de la gare du **RER B** et de l’**avenue Laplace**, l’un des deux pôles de commerces de proximité de la ville selon Wikipédia. Restaurants, épiceries et boulangeries y reçoivent chaque matin cartons et cagettes, le moyen de transport favori de la blatte germanique. Une réserve encombrée derrière une boutique, chauffée par les vitrines réfrigérées, lui offre gîte et couvert. Nous intervenons rideau baissé, avec un registre et une attestation pour l’inspection sanitaire.',
        photo: photoVille('arcueil', 'gare-rer-b-laplace.jpg', 'La gare de Laplace sur la ligne B du RER à Arcueil', 'La **gare de Laplace**, sur le RER B : autour, les commerces livrés chaque jour, une porte d’entrée possible pour les blattes germaniques.', 'ArséniureDeGallium', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:RER_B-Laplace1.jpg'),
      },
      {
        nom: 'Le fond de vallée, de la rue de la Convention au parc du Coteau',
        texte: 'La Bièvre a été canalisée en **1913**, puis couverte au début des années 1950 en aval de la rue de l’Ardenay. En amont, la **rue de la Convention**, ouverte en 1900, suit le tracé de la rivière couverte. Depuis **2022**, un tronçon d’environ **600 mètres** coule de nouveau à l’air libre au **parc du Coteau**. Les immeubles et maisons bâtis au plus bas de la vallée vivent au-dessus de conduites humides : c’est là que la **blatte orientale**, sombre et lente, remonte par les sous-sols et les siphons négligés.',
        photo: photoVille('arcueil', 'bievre-parc-du-coteau.jpg', 'La Bièvre à ciel ouvert dans le parc du Coteau à Arcueil', 'La **Bièvre** de nouveau à ciel ouvert au parc du Coteau : au fond de la vallée, l’humidité des conduites attire la blatte orientale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Bi%C3%A8vre_Parc_Coteau_Bi%C3%A8vre_-_Arcueil_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'Le centre historique, entre l’église Saint-Denys et les aqueducs',
        texte: 'Autour de l’église **Saint-Denys**, de la **maison des Gardes** et jusqu’aux **aqueducs Médicis et Belgrand** qui séparent Arcueil de Cachan, le vieux centre garde des fermes, des maisons anciennes et des cours. C’est aussi le second pôle commerçant de la ville. Dans ces bâtiments, une cave voûtée, un mur de pierre ou un réseau plusieurs fois repris laissent facilement des interstices. Le technicien y examine le sous-sol aussi longuement que la cuisine.',
        photo: photoVille('arcueil', 'ferme-rue-de-la-fontaine.jpg', 'Ancienne ferme aux toits de tuiles brunes, porte charretière verte et volets bleus rue de la Fontaine à Arcueil', 'Une **ancienne ferme**, rue de la Fontaine : dans le bâti ancien du centre, caves et vieux réseaux comptent autant que la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_18-20_Rue_Fontaine_-_Arcueil_(FR94)_-_2026-10-18_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Arcueil ? Quatre photos pour trancher',
    intro: 'Dans une cuisine de résidence HLM, on s’attend à la petite blatte claire ; dans le cellier d’une maison du fond de vallée, plutôt à la grosse noire. Les deux ne se cachent pas au même endroit et ne se traitent pas pareil. Regardez ces images, ou envoyez-nous un cliché du vôtre.',
    items: [
      {
        nom: 'Blatte germanique : petite, claire, rapide',
        texte: 'Couleur caramel, longue de **13 à 16 mm** à l’âge adulte, marquée de **deux traits noirs** longitudinaux sur l’avant du corps. Elle fuit la lumière à grande vitesse et ne survit pas dehors : moteurs de frigo, cafetières, fours, joints d’évier sont ses refuges. C’est l’espèce que nous traitons dans les appartements arcueillais, au **gel** en premier lieu.',
        photo: { ...PH_GERMANIQUE, legende: 'Une **blatte germanique** adulte : couleur caramel, deux traits sombres, l’hôte habituel des cuisines d’Arcueil.' },
      },
      {
        nom: 'Blatte orientale : grosse, noire, lente',
        texte: 'Bien plus grosse, **18 à 29 mm**, presque noire et luisante, elle avance sans hâte et ne s’envole jamais. Elle aime le frais : caves, regards, égouts, tuyauteries. Dans les maisons du centre ancien et les rez-de-chaussée du fond de vallée, elle surgit d’une bonde ou d’une fente de dallage. Son oothèque contient **12 à 18 œufs**.',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales**, adultes noires et jeunes roussâtres : l’espèce des sous-sols du bas d’Arcueil.' },
      },
      {
        nom: 'L’oothèque : une capsule brune bien cachée',
        texte: 'Une petite boîte brune et côtelée, d’**environ 6 mm** chez la blatte germanique, qui protège **18 à 50 œufs**, une trentaine en moyenne. La femelle la garde contre elle presque jusqu’à l’éclosion, environ un mois après la ponte. En voir une, c’est savoir que des dizaines de jeunes vont sortir ([la vie d’un cafard, de l’œuf à l’adulte](/blog/cycle-de-vie-cafard)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** au bout de l’abdomen d’une **blatte germanique** femelle : des dizaines d’œufs à l’abri.' },
      },
      {
        nom: 'Les jeunes : minuscules et sans ailes',
        texte: 'Tout juste éclos, ils ne dépassent guère **3 mm**, foncés et **dépourvus d’ailes**. Ils se montrent près de l’évier ou sous le micro-ondes, où on les prend pour des fourmis. Des jeunes de tailles variées, c’est le signe d’une reproduction en cours ([reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: 'Des **jeunes blattes germaniques** : foncées, sans ailes, à peine quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Arcueil de près : bâti d’époques mêlées, axes commerçants et rivière couverte',
    paras: [
      'Sur un même trottoir arcueillais se suivent parfois un immeuble de brique, une maison de maître, une résidence en béton et une ancienne friche réhabilitée. Pour la blatte germanique, la jonction entre deux bâtiments d’époques différentes peut être une aubaine : un mur repris, un fourreau de câble mal rebouché, une gaine ajoutée après coup. Lors de la visite, nous regardons donc aussi les **murs mitoyens** et les **traversées de réseaux**, pas seulement l’évier.',
      'L’ex-**RN 20**, devenue **RD 920**, concentre l’activité commerciale de l’ouest de la ville, avec un centre commercial de taille modeste et, au carrefour de la **Vache-Noire**, l’un des cinq plus grands centres commerciaux du Val-de-Marne d’après Wikipédia. Ce n’est pas un foyer en soi, mais un flux : livraisons, emballages, appareils achetés et transportés. Déballer un micro-ondes neuf dans l’entrée et descendre le carton aussitôt évite d’offrir un abri à une éventuelle passagère clandestine.',
      'La Bièvre, elle, n’a jamais quitté le fond de la vallée. Canalisée puis couverte sur une grande partie de la commune, elle ne se voit qu’au parc du Coteau, mais son lit enterré et les collecteurs voisins entretiennent une humidité que recherche la **blatte orientale**. Dans les rez-de-chaussée et les caves du bas d’Arcueil, un siphon de sol qui n’est jamais rempli peut suffire à la faire monter : un verre d’eau par semaine dans chaque siphon inutilisé est une précaution qui ne coûte rien.',
      'Enfin, les immeubles collectifs sont chauffés tout l’hiver. Or la blatte germanique ne bloque son développement qu’en dessous de **15 °C**, d’après l’université Rutgers : dans un appartement chauffé, ses générations s’enchaînent sans répit d’une saison à l’autre. Un cafard vu en décembre près d’un radiateur n’est pas un égaré, c’est le signal d’une colonie qui prospère ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Arcueil (94110) : les quatre temps de l’intervention',
    etapes: [
      { t: 'Le tarif sur photo', x: 'Votre photo nous dit quelle blatte vous avez et à peu près où elle se cache. Nous vous annonçons alors le montant : **120 € TTC** minimum pour un T1 ou un T2, sur devis pour une maison de la cité-jardin, un commerce ou un logement plus grand ([prix cafards](/tarifs/cafards)).' },
      { t: 'La traque du foyer', x: 'Lampe frontale, miroir télescopique, tournevis pour les caches de plinthes : le technicien suit les traces (crottes, mues, oothèques vides) jusqu’au refuge. Dans le bâti ancien du centre, il descend à la cave ; en résidence, il vérifie la gaine et le local à déchets.' },
      { t: 'Le traitement', x: 'Le **gel appât** professionnel vient en premier, en petits points là où les blattes passent. Face à une colonie dense, un technicien **Certibiocide** ajoute un **insecticide professionnel** pulvérisé dans les fissures et derrière les meubles fixes. Près des denrées, la **vapeur sèche** remplace le produit.' },
      { t: 'Le contrôle', x: 'Les oothèques résistent aux produits : des jeunes peuvent apparaître après le passage. D’où le contrôle, dont les modalités figurent au devis. **Garantie un an**, et attestation écrite pour le propriétaire, le bailleur ou les services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Arcueil (94110) : cinq exemples types',
    cas: [
      { t: 'Un appartement de résidence HLM, des blattes chez les voisins aussi', x: 'Plusieurs locataires d’une même cage en voient, chacun traite de son côté avec des produits du commerce, sans résultat. Les blattes vont et viennent par la cave et les colonnes. Nous traitons le logement de la personne qui nous appelle et listons les passages, pour que le bailleur organise une intervention par bâtiment ([qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie)).' },
      { t: 'Une maison de la cité-jardin', x: 'Le voisin de rangée a eu des cafards l’an dernier, ils sont maintenant chez vous. Entre pavillons accolés, la colonie passe par le mur mitoyen et les évacuations. Nous traitons la maison, colmatons les traversées de tuyaux et conseillons de vérifier les autres pavillons du groupe.' },
      { t: 'Un restaurant de l’avenue Laplace', x: 'Plonge, hotte, chambre froide et réserve : une cuisine professionnelle cumule chaleur, eau et denrées. Nous passons en dehors du service, organisons un suivi régulier et remettons au gérant les pièces écrites attendues par la réglementation européenne sur l’hygiène des aliments ([plan de lutte pour restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Le gros cafard noir dans une vieille maison du centre', x: 'Un insecte noir, lent, de plus de deux centimètres, au bas des marches qui mènent au sous-sol : voilà une **blatte orientale**. Nous traitons la cave, le cellier et les pièces d’eau, vérifions regards et siphons, et vous indiquons les fissures à reboucher ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
      { t: 'Un traitement maison qui a empiré la situation', x: 'Gel acheté en grande surface, puis fumigène par-dessus : les blattes ont boudé l’appât et se sont dispersées dans les cloisons. Nous repartons de zéro avec un gel professionnel posé sur des surfaces propres, et nous expliquons pourquoi le mélange a échoué ([pourquoi le gel ne marche pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Arcueil : qui doit financer le traitement, du bailleur social au locataire ?',
    paras: [
      'Avec **45 %** de logements sociaux en 2010, la question se pose en premier lieu face à un bailleur social. La règle de départ est la même pour tous : l’article 6 de la loi du 6 juillet 1989 oblige le propriétaire à louer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes présentes à la remise des clés, ou repérées aussitôt après l’emménagement, engagent donc en principe sa responsabilité, et sa bourse.',
      'En cours de location, on regarde d’où vient le problème. Un foyer limité à votre cuisine, sans lien avec le reste de l’immeuble, relève en général de votre entretien. Une infestation qui part de la **cave commune**, du **local à ordures** ou d’une **colonne** partagée doit être traitée par le **bailleur** ou le **syndic**. Les dépenses de désinsectisation des parties communes entrent dans les **charges récupérables** (service-public.fr), réparties ensuite entre locataires.',
      'Dans la cité-jardin ou une maison louée du centre, il n’y a pas de parties communes : le propriétaire est votre seul interlocuteur. Écrivez-lui, joignez des photos datées et, après notre passage, notre attestation, qui indique les pièces traitées et l’origine probable. C’est la pièce qui fait avancer un dossier.',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les cafards à Arcueil ?', a: 'Il faut compter **120 € TTC** au minimum pour un T1 ou un T2. Pour une maison, un commerce ou un appartement plus grand, nous chiffrons gratuitement à partir d’une photo ou d’un appel, et vous recevez le montant avant toute visite ([nos prix](/tarifs/cafards)).' },
    { q: 'Venez-vous en urgence à Arcueil le soir ou le week-end ?', a: 'Oui : les créneaux tardifs et dominicaux sont facturés comme les autres. Notre base de Saint-Maurice dessert Arcueil régulièrement. Pour un restaurant ou une boutique, nous venons avant l’ouverture ou après la fermeture.' },
    { q: 'Je loue au Chaperon-Vert côté Arcueil : à qui signaler les blattes ?', a: 'Au **bailleur** de votre résidence, par écrit, photos à l’appui. Le grand ensemble est partagé avec Gentilly, mais peu importe la commune : caves, colonnes et locaux à ordures sont des parties communes dont le traitement lui revient.' },
    { q: 'Mon voisin de la cité-jardin a des cafards : vont-ils venir chez moi ?', a: 'C’est possible. Les pavillons de la cité-jardin sont groupés par 2 à 6, avec des murs et parfois des évacuations en commun. Surveillez le dessous de l’évier et l’arrière des appareils, posez un piège collant, et si une blatte apparaît, traitez rapidement, idéalement en même temps que votre voisin.' },
    { q: 'La Bièvre a été rouverte au parc du Coteau : y a-t-il plus de cafards près de la rivière ?', a: 'La rivière à l’air libre n’est pas en cause. Ce sont les **conduites humides** du fond de vallée, où la Bièvre reste couverte sur une grande partie de son cours, qui conviennent à la **blatte orientale**. Les sous-sols et rez-de-chaussée bas sont donc à surveiller, surtout leurs siphons.' },
    { q: 'Traitez-vous les commerces de l’avenue Laplace et du centre historique ?', a: 'Bien sûr, de la sandwicherie à l’épicerie fine. Le passage a lieu boutique fermée, et l’exploitant conserve plan de lutte, cahier des visites et attestation. Le règlement (CE) 852/2004 fait des procédures contre les nuisibles une obligation pour les exploitants alimentaires.' },
    { q: 'Je vis dans une vieille maison près de l’église Saint-Denys : d’où viennent ces gros cafards noirs ?', a: 'Très probablement du sous-sol. La **blatte orientale** vit dans les caves, les regards et les canalisations, et entre par une fissure, un trou autour d’un tuyau ou un siphon sec. Le traitement porte sur la cave et les pièces d’eau, avec colmatage des passages.' },
    { q: 'Traitez-vous les bureaux et leurs espaces de restauration à Arcueil ?', a: 'Oui. Une cafétéria, une kitchenette d’étage ou un distributeur offrent chaleur, eau et miettes. Nous intervenons en dehors des heures de travail, et le traitement s’accompagne d’une attestation pour le gestionnaire de l’immeuble.' },
    { q: 'J’ai acheté un appareil d’occasion et je vois des cafards depuis : est-ce lié ?', a: 'C’est tout à fait possible : la blatte germanique se cache dans les moteurs et les recoins chauds de l’électroménager. Débranchez l’appareil, inspectez-le à la lampe à l’extérieur du logement, et envoyez-nous une photo. Ne le déplacez pas dans une autre pièce, vous y déplaceriez la colonie.' },
    { q: 'Le froid de l’hiver suffit-il à faire partir les cafards ?', a: 'Pas dans un logement chauffé. Selon l’université Rutgers, la blatte germanique ne cesse de se développer qu’en dessous de 15 °C environ, une température qu’une cuisine habitée n’atteint pas. La colonie continue donc de grossir pendant tout l’hiver.' },
    { q: 'Au bout de combien de temps le gel fait-il effet ?', a: 'L’université de Californie compte au moins **sept jours** avant une diminution visible, et il faut plusieurs semaines pour toucher les jeunes nés après le passage. Quelques blattes de plus dans les premiers jours, c’est l’appât qui les attire hors de leur cachette.' },
    { q: 'Mon chat ou mon chien peut-il rester à la maison ?', a: 'Avec le gel, oui : il est placé dans des recoins hors de leur portée. Si une pulvérisation est nécessaire, éloignez les animaux pendant la durée indiquée par le technicien, retirez les gamelles et couvrez l’aquarium éventuel. Signalez-nous vos animaux dès l’appel.' },
    { q: 'J’ai déjà utilisé un fumigène : est-ce un problème ?', a: 'Pas insurmontable, mais signalez-le dès l’appel. Le fumigène disperse les blattes dans les cloisons sans détruire les œufs, et ses résidus peuvent rendre le gel moins attirant. Nous adaptons l’emplacement et la quantité d’appât ([fumigène contre les cafards : bonne idée ?](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards rendent-ils malade ?', a: 'Ils circulent entre ordures, canalisations et plans de travail, et souillent ce qu’ils touchent. Ce qu’ils laissent derrière eux, crottes et fragments de carapace, renferme des **allergènes** capables d’aggraver un asthme, chez l’enfant en particulier. Une raison suffisante pour ne pas laisser une colonie s’installer.' },
    { q: 'Peut-on traiter sans insecticide ?', a: 'En partie. La **vapeur sèche** élimine insectes et oothèques dans les recoins accessibles, sans déposer de produit. Pour une colonie installée dans une gaine ou un double cloisonnement, nous vous dirons honnêtement si le gel ou une pulvérisation reste indispensable.' },
    { q: 'Que faire avant l’arrivée du technicien ?', a: 'Sortez tout ce qui encombre le meuble d’évier, rangez la nourriture dans des contenants fermés, dégagez l’accès à l’arrière du frigo et de la cuisinière. Ne lavez pas les plinthes à grande eau et n’appliquez aucun produit dans les jours précédents : cela gênerait le gel.' },
    { q: 'Combien de passages faut-il ?', a: 'Cela dépend de l’ampleur de l’infestation et de l’espèce. Le premier passage traite l’ensemble des foyers trouvés ; un contrôle est prévu selon ce qu’indique le devis, pour atteindre les jeunes sortis des oothèques. Tout est précisé avant l’intervention.' },
    { q: 'Que garantit votre intervention ?', a: 'Les pièces traitées sont couvertes douze mois. Une réapparition dans ce délai, et nous revenons chercher la cause avant de traiter de nouveau. La garantie suppose de suivre nos conseils (nourriture fermée, pas d’aérosol sur le gel) et de nous avertir sans attendre.' },
    { q: 'Intervenez-vous dans les communes voisines d’Arcueil ?', a: 'Oui, notamment à [Gentilly](/cafards/gentilly), [Cachan](/cafards/cachan) et [Villejuif](/cafards/villejuif), dans tout le [Val-de-Marne](/cafards/val-de-marne), et côté [Hauts-de-Seine](/cafards/hauts-de-seine), de l’autre côté de l’ex-RN 20.' },
    { q: 'Des blattes dans mon logement à Arcueil : comment avoir un prix ?', a: 'Appelez le **07 68 07 72 19** ou glissez sur WhatsApp une image de ce que vous avez trouvé, insecte, crottes ou capsule. En retour, vous saurez de quelle blatte il s’agit, ce que le traitement implique et combien il coûte, par écrit et sans rien vous engager.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Arcueil (94110) : le résumé en 7 points',
      points: [
        '**Prix** : un T1 ou un T2 démarre à 120 € TTC ; maisons, boutiques et grands logements sont chiffrés gratuitement ([tarifs](/tarifs/cafards)).',
        '**Germanique ou orientale** : la première dans les cuisines des résidences, la seconde dans les caves du fond de vallée et du centre ancien.',
        '**Recherche du refuge** : appareils, évier, plinthes, gaines, caves, murs mitoyens des pavillons.',
        '**Gel professionnel** d’abord, **insecticide pulvérisé** quand la colonie est dense, **vapeur sèche** quand on veut éviter tout produit.',
        '**Douze mois de garantie**, et un document écrit laissé à chaque visite.',
        '**Résidences HLM** : caves et locaux à ordures se traitent à la demande du bailleur.',
        '**Du lundi au dimanche**, urgence incluse, sans surcoût pour un passage tardif ou dominical.',
      ],
    },
    barometre: 'Les tailles, le nombre d’œufs, le seuil de température et le délai d’action du gel indiqués ici viennent d’universités et de textes officiels, cités en fin de page. Pour approfondir : notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) et le guide [cafard dans la chambre](/blog/cafard-dans-la-chambre).',
    interventionNote: 'Des photos de cuisines traitées par nos techniciens figurent plus bas. Un doute sur l’insecte ? Consultez [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards) et [œufs de cafards : les reconnaître](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    methodes: {
      titre: 'Quelle méthode contre les cafards à Arcueil : gel, insecticide ou vapeur ?',
      intro: 'Une cuisine de résidence HLM, un pavillon accolé de la cité-jardin et la cave voûtée d’une maison ancienne ne demandent pas les mêmes outils. Le technicien explique ce qu’il fait, et pourquoi.',
      items: [
        { t: 'Gel appât professionnel', x: 'Les blattes croisent ces petits points sur leur route, s’en nourrissent puis regagnent l’abri, où le produit atteint le reste du groupe. Pour l’université de Californie, il fait mieux qu’un insecticide pulvérisé ([quand le gel ne fonctionne pas](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'Insecticide professionnel pulvérisé', x: 'Pour les infestations installées, un technicien **Certibiocide** traite les fissures, plinthes, coffrages et arrières de meubles fixes avec un produit rémanent. Jamais sur les plans de travail ni la vaisselle.' },
        { t: 'Vapeur sèche', x: 'Projetée à haute température avec très peu d’eau, elle tue blattes et oothèques dans les joints, rails de tiroirs et recoins, sans résidu. Idéale près des denrées et dans les cuisines de commerce.' },
        { t: 'Colmatage', x: 'Dans le bâti mêlé d’Arcueil, les traversées de tuyaux et les jonctions entre murs d’époques différentes laissent des passages. Les boucher prolonge l’effet du traitement.' },
        { t: 'Ce que nous déconseillons', x: 'Les aérosols et diffuseurs grand public : ils font fuir les blattes plus loin, chez vous ou chez le voisin, et contaminent le gel, qui devient moins appétent.' },
      ],
    },
    pourquoi: {
      titre: 'Arcueil : six motifs de confier vos blattes à notre société de désinsectisation',
      items: [
        { t: 'Un montant connu d’avance', x: 'Le chiffre est posé par écrit avant notre venue, d’après vos photos ; un T1 ou un T2 démarre à 120 € TTC.' },
        { t: 'Un diagnostic d’espèce', x: 'Petite blatte des cuisines ou grosse blatte des caves : le traitement ne vise pas les mêmes endroits.' },
        { t: 'Le refuge, pas seulement l’insecte', x: 'Nous ouvrons caches, plinthes et trappes pour atteindre la colonie, là où les bombes ne vont pas.' },
        { t: 'Des produits professionnels encadrés', x: 'Techniciens **Certibiocide**, produits autorisés en France, appliqués loin de la portée des enfants et des animaux.' },
        { t: 'Une attestation exploitable', x: 'Elle sert face au bailleur, au propriétaire, au syndic ou lors d’une inspection d’hygiène.' },
        { t: 'Une équipe du Val-de-Marne', x: 'De notre base de Saint-Maurice, un retour à Arcueil pour contrôle se cale sans difficulté, du plateau Kergomard au fond de vallée.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Arcueil : à faire et à ne pas faire',
      faire: [
        'Enfermer **pâtes, sucre, céréales et aliments pour animaux** dans des contenants étanches.',
        'Essuyer l’**évier** et ne laisser aucune vaisselle sale la nuit.',
        'Sortir la **poubelle** tous les soirs, sac noué.',
        'Jeter les **cartons** d’emballage au lieu de les stocker.',
        'Garder une **photo** de ce que vous avez vu, cela suffit pour chiffrer.',
      ],
      eviter: [
        'Vider une **bombe** ou allumer un **fumigène** : la colonie part se cacher plus loin.',
        'Nettoyer à grande eau les **plinthes** et le dessous d’évier juste avant le passage.',
        'Déplacer l’**électroménager** infesté dans une autre pièce.',
        'Laisser une **oothèque** dans la poubelle sans la fermer.',
        'Penser que **l’hiver** réglera tout : le logement est chauffé.',
      ],
      note: 'Pour savoir si ce que vous avez vu est un jeune cafard : [bébé cafard : le reconnaître](/blog/bebe-cafard-reconnaitre).',
    },
    tarifsIntro: 'À Arcueil, le prix dépend de la surface concernée, de l’espèce, de l’importance de la colonie et du type de lieu (appartement, pavillon, commerce, bureau). Nous vous le donnons dès l’échange de photos ou l’appel, bien avant de nous déplacer.',
    garantie: {
      titre: 'Cafards revenus à Arcueil ? Comment fonctionne notre garantie',
      paras: [
        'Si des blattes se montrent de nouveau, nous en cherchons d’abord la raison. En résidence, nous pensons d’abord à un appartement voisin jamais traité, ou à la cave partagée ; dans la cité-jardin, au pavillon d’à côté ; dans le centre ancien, à un siphon ou à une fissure de cave. Parfois aussi, des œufs ont éclos après le traitement, ou un produit du commerce a gâché le gel.',
        'Pendant **un an**, chaque pièce traitée reste couverte : un retour des blattes nous fait repasser pour constater, puis retraiter. Quand l’origine est extérieure à votre logement, notre constat écrit le précise, ce qui vous permet de demander au bailleur, au syndic ou au voisin d’agir à son tour.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et bailleurs d’Arcueil : contrats de suivi contre les cafards',
      intro: 'Entre l’avenue Laplace, le centre historique, l’ex-RN 20 et les entreprises de la commune, Arcueil ne manque pas de lieux où l’on cuisine et stocke des denrées. Le règlement européen sur l’hygiène alimentaire impose aux exploitants une lutte organisée contre les nuisibles.',
      items: [
        { t: 'Restaurants et snacks', x: 'Interventions hors service, plan de lutte, registre des passages et attestations pour les contrôles sanitaires.' },
        { t: 'Commerces de bouche', x: 'Boulangeries, épiceries, primeurs : contrôle des arrivages et des arrière-boutiques, appâts posés près des fours et des groupes froids.' },
        { t: 'Bureaux et restauration d’entreprise', x: 'Cafétérias, offices d’étage, cuisines collectives : passages en dehors des heures de bureau.' },
        { t: 'Bailleurs et syndics', x: 'Une résidence entière ou une seule cage, sous-sols et locaux à ordures inclus ; chaque appartement visité fait l’objet d’une fiche.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des cafards dans votre logement d’Arcueil',
      items: [
        { t: 'Pas d’eau disponible', x: 'Faites réparer les fuites, essuyez l’évier le soir, remplissez chaque semaine les siphons des pièces peu utilisées, surtout en sous-sol.' },
        { t: 'Pas de nourriture à portée', x: 'Contenants fermés, gamelles rentrées la nuit, miettes ramassées sous le grille-pain et les plaques.' },
        { t: 'Des passages fermés', x: 'Mastic autour des tuyaux, joints refaits entre murs, caches remis sur les gaines : surtout dans les pavillons accolés.' },
        { t: 'Moins de cartons', x: 'Ils gardent la chaleur et l’humidité, et servent de support aux oothèques. Descendez-les dès qu’ils sont vides.' },
        { t: 'Des pièges témoins', x: 'Un piège collant derrière le réfrigérateur, un autre sous l’évier : au moindre retour, vous le saurez tout de suite.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Arcueil (94110) : notre société de désinsectisation arrive vite',
      paras: [
        'Blattes qui courent sur les murs en pleine journée, restaurant à la veille d’un contrôle d’hygiène, logement avec un nourrisson ou une personne allergique : ces **urgences** sont prioritaires, tous les jours de la semaine.',
        'Un coup de fil au **07 68 07 72 19**, ou un cliché envoyé par WhatsApp, et nous fixons ensemble le tarif et le créneau. L’**exterminateur de cafards** qui se déplace emporte gel, pulvérisateur et générateur de vapeur : le traitement commence dès son arrivée.',
      ],
    },
    mairieNote: 'À Arcueil, des blattes dans les parties communes se signalent d’abord au bailleur ou au syndic. Si le problème persiste et que l’hygiène de l’immeuble est compromise, la mairie peut être sollicitée au titre de la salubrité publique.',
  },
}
export default fiche
