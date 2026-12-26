// Mites à Cormeilles-en-Parisis (25/12/2026). Angle : le temps de prise. La butte de Cormeilles a nourri des carrières de gypse et des fours à plâtre : poudre, pâte, prise, bloc. Une infestation passe par les mêmes états ; plus on agit tôt, plus elle se défait facilement.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/cormeilles-en-parisis.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95176', 'Cormeilles-en-Parisis')
const INSEE = { label: 'Insee, comparateur de territoires, Cormeilles-en-Parisis (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95176' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le plâtre fraîchement gâché se travaille ; une fois pris, il faut le casser. Une infestation de mites suit la même pente. À Cormeilles-en-Parisis, ville de gypse et de fours à plâtre, nous vous aidons à savoir où en est la vôtre, encore souple ou déjà dure, et à choisir le traitement qui convient.',
  societe: {
    titre: 'Société de désinsectisation à Cormeilles-en-Parisis (95240) : agir avant que les mites ne prennent',
    paras: [
      'La butte de Cormeilles a donné du **gypse** pendant des siècles. Tout plâtrier connaît la suite : une poudre, un peu d’eau, une pâte docile, puis un bloc. Le moment où l’on peut encore corriger est court. Les **mites** offrent une fenêtre comparable. Au premier paquet touché, un tri attentif et un traitement localisé viennent à bout du problème. Quand plusieurs générations se sont succédé, les cocons occupent les angles, les larves ont changé de pièce, et il faut reprendre tout le mur.',
      'Il y a deux matières, donc deux chantiers. L’une se mange : c’est le terrain de la **mite alimentaire**, de la farine aux croquettes. L’autre se porte ou se foule aux pieds : laine, soie, feutre et cuir appartiennent à la **mite des vêtements**. Notre **société de désinsectisation** commence par vous dire laquelle est chez vous, puis à quel stade elle en est. La ville compte **27 292 habitants** sur **8,43 km²** (Insee), de la crête boisée jusqu’à la Seine : les logements, eux non plus, ne sortent pas tous du même moule.',
      'Nos techniciens, titulaires du **Certibiocide**, partent de **Saint-Maurice** et passent par l’A86, en semaine comme le week-end. Des bruits de pattes dans la cloison n’annoncent jamais des mites : lisez alors [dératisation à Cormeilles-en-Parisis](/deratisation/cormeilles-en-parisis). Des piqûres au réveil non plus : la page [punaises de lit à Cormeilles-en-Parisis](/punaises-de-lit/cormeilles-en-parisis) vous répondra mieux.',
    ],
  },
  chiffres: [
    { valeur: '51,5 %', texte: 'des logements cormeillais sont des maisons (Insee, 2023). Garage, sous-sol, cellier : trois endroits où une infestation peut durcir sans que personne n’y passe.', source: INSEE },
    { valeur: '27,3 %', texte: 'des résidences principales datent des années 2006 à 2020. Un mur récent n’arrête pas un paquet contaminé, mais il laisse moins de fissures à explorer.', source: INSEE },
    { valeur: '50 jours', texte: 'environ séparent l’œuf du papillon dans un cycle ordinaire de mite alimentaire. La fourchette complète va de 30 à 300 jours.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au minimum à une température de −18 à −20 °C : le délai conseillé pour assainir un textile par le froid, dans un sac étanche.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Cormeilles-en-Parisis : à quel stade, dans quel quartier ?',
    intro: 'De la crête à la berge, la commune descend de 170 à 22 mètres et change plusieurs fois de visage. L’âge des murs et la taille des réserves nous disent où une infestation a pu mûrir sans être vue.',
    zones: [
      {
        nom: 'Le vieux bourg, ses cours et ses celliers',
        texte: 'Passage couvert, cour pavée, murs de moellons : dans le **centre ancien**, les pièces se sont ajoutées au fil des époques. Un cellier peut donner sur la cuisine, un réduit sur l’escalier. Les murs irréguliers offrent de vraies fissures, et la larve de **mite alimentaire** y trouve la place d’un cocon. Ici, l’aspirateur à embout fin passe le long de chaque joint avant tout traitement. Une tablette posée contre la pierre se dépose, on regarde derrière, on la remet ensuite.',
        photo: photoVille('cormeilles-en-parisis', 'passage-voute.jpg', 'Passage sous un plafond de bois ouvrant sur une cour pavée et une maison aux volets bleus', 'Une **cour du vieux Cormeilles** derrière son passage couvert : dans un cellier frais et sombre, une réserve de farine peut faire lever des mites.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Cormeilles-en-Parisis_Cour_466.jpg'),
      },
      {
        nom: 'Les Bois-Rochefort, le pavillon et la chambre d’étudiant',
        texte: 'Au sud de la ville, les **Bois-Rochefort** réunissent des pavillons aux toits rouges et une résidence étudiante de 150 logements. Deux échelles, un même matériau : le paquet entamé. Côté maison, le sac de croquettes du garage. Côté studio, la semoule rangée au-dessus des plaques chauffantes, dans la partie la plus tiède de la pièce. La chaleur accélère tout. Un cycle peut alors tenir en **vingt-cinq jours**, d’après l’université du Kentucky.',
        photo: photoVille('cormeilles-en-parisis', 'bois-rochefort.jpg', 'Pavillons à toits rouges du quartier des Bois-Rochefort, à Cormeilles-en-Parisis', 'Les **Bois-Rochefort** : dans un pavillon récent, le garage attenant peut devenir le point de départ de mites alimentaires.', 'Auteur inconnu', 'FAL', 'https://commons.wikimedia.org/wiki/File:Cormeilles_en_parisis_down_houses.jpg'),
      },
      {
        nom: 'Seine Parisii, le quartier qui sort de terre',
        texte: 'Là où se dressaient les silos d’une cimenterie, un quartier et son **port de plaisance** prennent place au bord du fleuve. L’appartement est neuf, le mobilier ne l’est pas forcément. Un fauteuil hérité, un tapis venu de l’ancien logement, un carton de provisions : la mite emménage avec vous. Si vous possédez un bateau, pensez aussi aux coussins et aux plaids de laine laissés à bord. Ouvrez, regardez, puis rangez, dans cet ordre.',
        photo: photoVille('cormeilles-en-parisis', 'seine-velo.jpg', 'Piste cyclable, saules et immeubles neufs au bord de la Seine à Cormeilles-en-Parisis', 'Les **bords de Seine** et leurs immeubles neufs : ce sont les cartons du déménagement, pas les murs, qui peuvent amener des mites.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:La_Seine_%C3%A0_v%C3%A9lo_%C3%A0_Cormeilles_le_long_de_Seine_parisii.jpg'),
      },
      {
        nom: 'Les rues en pente du Martray',
        texte: 'Quand la rue grimpe, la maison suit. Une pièce de plain-pied côté chaussée se retrouve enterrée côté jardin. Cette partie basse, fraîche et peu éclairée, accueille facilement un vieux tapis ou une malle. L’université du Kentucky mentionne précisément les **tapis entreposés en cave** parmi les origines d’une infestation de mites des vêtements. Nous commençons donc par le niveau où vous passez le moins, puis nous remontons vers les chambres.',
        photo: photoVille('cormeilles-en-parisis', 'martray.jpg', 'Vieille maison de moellons et haut mur de clôture dans une rue en pente de Cormeilles-en-Parisis', 'Une **rue en pente** du vieux Cormeilles : une maison bâtie sur plusieurs niveaux demande une visite à chaque étage.', 'Jean-no', 'FAL', 'https://commons.wikimedia.org/wiki/File:Cormeilles-en-Parisis_12_martray.jpg'),
      },
      {
        nom: 'Les villas proches de la gare',
        texte: 'Le chemin de fer est arrivé en **1892**, et des villas fantaisistes avec lui. Ces maisons ont des armoires hautes, des combles, des chambres qui changent d’usage. Une **mite des vêtements** peut y vivre longtemps dans l’ombre, puisqu’elle évite la lumière. Sous le toit, un nid d’oiseau vide lui fournit des plumes. Nous vérifions les combles si l’accès le permet, puis le dressing, puis la moquette ou le parquet le long des murs.',
        photo: photoVille('cormeilles-en-parisis', 'folie.jpg', 'Villa de meulière et de brique colorée derrière une grille, à Cormeilles-en-Parisis', 'Une **villa de meulière et de brique** à Cormeilles : ses combles et ses grandes armoires laissent aux mites des vêtements le temps de s’étendre.', 'Jean-no', 'FAL', 'https://commons.wikimedia.org/wiki/File:Cormeilles-en-Parisis_11_folie.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Cormeilles-en-Parisis : lire l’insecte, puis le stade',
    intro: 'Le même papillon peut signaler un début ou une vieille affaire. Ces quatre images vous aident à nommer l’espèce et à repérer les signes qui datent l’infestation. Pour un avis gratuit, envoyez la vôtre par WhatsApp.',
    items: [
      {
        nom: 'Le papillon de la cuisine, gris et cuivre',
        texte: 'La **pyrale des fruits secs** se reconnaît à ses ailes en deux couches de couleur, claire vers la tête, **cuivrée vers l’extrémité**. Un seul individu peut venir d’un paquet tout juste rapporté. Cinq ou six en une semaine racontent autre chose : selon l’université du Kentucky, plus les insectes sont visibles, plus l’infestation est ancienne.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée : un gris clair d’un côté, un brun cuivré de l’autre, comme deux couches superposées.' },
      },
      {
        nom: 'Le même, sec et terni',
        texte: 'Un papillon mort sur une tablette signifie qu’un **cycle entier** s’est achevé dans le secteur. Cherchez les étapes précédentes : grumeaux tenus par de la soie, larve claire à rosée de 12 à 14 mm, petit cocon dans la rainure du meuble. Si vous trouvez les trois, le stade de la poudre est dépassé.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : la retrouver derrière une boîte indique qu’une génération au moins est déjà passée par là.' },
      },
      {
        nom: 'Le papillon doré de la penderie',
        texte: 'Petite, unie, **dorée**, elle court plus qu’elle ne vole et cherche le pli le plus proche. Sa longueur ne dépasse pas **10 mm**. L’adulte vit sans manger : l’étoffe disparaît sous la dent des larves. Comme il fuit la lampe, on le remarque tard, et la penderie a parfois une longueur d’avance sur vous.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un reflet doré, moins d’un centimètre, et une préférence marquée pour l’ombre.' },
      },
      {
        nom: 'La laine creusée',
        texte: 'Avant le trou, il y a l’usure : une zone rase, un duvet disparu. Puis viennent le percement, les **étuis de soie** collés à la couture et des crottes de la teinte de l’étoffe. À ce stade, la larve a pu grandir plusieurs mois. Si vous voyez des dépouilles velues et aucune soie, orientez-vous vers l’anthrène, qui ronge les mêmes matières.',
        photo: { ...PH_DEGATS, legende: '**Dégâts de larves de mites** dans un lainage : la trame s’amincit par endroits avant de céder.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une infestation de mites durcit dans une maison cormeillaise',
    paras: [
      'Une première raison tient aux **emménagements**. En 2023, un ménage sur trois environ vivait dans son logement depuis moins de cinq ans (Insee). Un déménagement remue tout, puis fige tout : les cartons « à trier plus tard » restent au sous-sol, le tapis roulé attend une pièce qui n’est pas prête. Ce sont des mois offerts à la mite des vêtements, dont le cycle peut s’étirer jusqu’à **deux ans** selon la chaleur et la nourriture.',
      'La seconde vient du **volume**. Plus d’un tiers des résidences principales de la commune ont cinq pièces ou davantage. Dans une grande maison, le premier papillon passe inaperçu : on l’aperçoit au salon, on l’écrase, on n’y pense plus. Le foyer, lui, continue de prendre dans le garage. Notez la pièce où vous en voyez un second. Deux points sur le plan de la maison valent mieux qu’une impression générale.',
      'La troisième est la **chaleur**. En dessous d’une vingtaine de degrés, la mite alimentaire ne donne pas de papillon ; au-dessus, elle enchaîne les générations, même quand la butte est sous la neige. Côté penderie, les larves préfèrent des températures proches de **28 °C**. Le placard adossé au conduit de chaudière et l’étagère au-dessus du four sont donc les premiers endroits où nous posons la main.',
      'La dernière est l’**erreur de matériau**. Du ruban adhésif sur un sachet, un sac en tissu pour les pulls, un couvercle qui ne ferme pas tout à fait : ces rangements tiennent la poussière dehors, pas les insectes. Du verre ou une boîte rigide à joint pour les denrées, une housse intacte pour les textiles propres, et l’infestation suivante n’aura plus rien à quoi s’accrocher.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Cormeilles-en-Parisis (95240) : quatre temps, du souple au dur',
    etapes: [
      { t: 'Évaluer le stade', x: 'Quelques questions et deux ou trois photos : quel insecte, depuis quand, dans combien de pièces ? Nous situons l’infestation et vous donnons le tarif. Il débute à **120 € TTC** pour une pièce ; une maison complète ou un local professionnel passe par un devis ([détail des prix](/tarifs/mites)).' },
      { t: 'Mettre le foyer à nu', x: 'Le technicien dégage ce qui recouvre : sacs, bocaux, piles de linge, bas de rideaux, tapis. Il suit la soie et les crottes jusqu’à la source. Dans les maisons de la ville, le niveau semi-enterré et le garage font partie de la visite, sauf si vous nous assurez qu’ils sont vides.' },
      { t: 'Casser ce qui a pris', x: 'Les cocons s’arrachent à l’**aspirateur**, les surfaces solides et les tapis résistants passent à la **vapeur sèche**, les étoffes délicates au **froid**. Un **insecticide professionnel** complète le travail au fond des fissures, quand les larves se sont dispersées. Aucun aliment, aucun vêtement, aucun drap n’en reçoit.' },
      { t: 'Vérifier que rien ne reprend', x: 'Des **pièges à phéromones** témoignent de la présence, ou non, de mâles. Vous recevez des consignes adaptées à vos rangements et, si besoin, une attestation. La **garantie d’un an** démarre ; elle prévoit notre retour et un nouveau traitement si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Cormeilles-en-Parisis (95240) : cinq infestations, du plus frais au plus ancien',
    cas: [
      { t: 'Encore de la poudre : un sachet, un papillon', x: 'Imaginons un paquet de muesli ouvert dimanche, des fils au fond, un seul papillon dans la pièce. Vous êtes au début. Le sachet part dehors, ses voisins sont ouverts un à un, l’étagère est aspirée. Envoyez-nous une photo du reste du placard : nous vous disons si une visite se justifie.' },
      { t: 'La pâte se forme : des larves au plafond', x: 'Situation type, trois semaines plus tard. Des vers clairs se promènent à la jonction du mur et du plafond de la cuisine. Ils ont quitté la nourriture pour filer leur cocon. Jeter le paquet ne suffit plus, car la génération suivante est déjà sur les murs. Notre traitement vise les angles et les meubles hauts, puis les fentes.' },
      { t: 'Le dressing d’un pavillon, un hiver de retard', x: 'Un pull percé, puis un deuxième, puis une écharpe. Dans un tel cas, nous vidons le dressing par matière : le coton d’un côté, la laine et la soie de l’autre. Seule la seconde pile intéresse la mite. Les pièces lavables sont lavées à chaud, les autres vont au nettoyage à sec ou au froid, et le meuble est traité vide.' },
      { t: 'Déjà pris : la cave et le tapis oublié', x: 'Prenons un tapis de laine roulé au sous-sol lors de l’emménagement, jamais redéroulé. L’envers est couvert d’étuis, les bords sont nus. L’infestation a eu le temps de gagner les cartons voisins. L’**exterminateur** isole le tapis, dit franchement s’il est récupérable, puis traite le local entier, plinthes et tablettes comprises.' },
      { t: 'Dur comme un bloc : le logement resté fermé', x: 'Maison en vente, succession, longue absence : on rouvre et des papillons s’échappent des deux côtés, cuisine et chambres. Ce type de chantier se découpe en zones. Nous commençons par ce qui nourrit, denrées puis lainages, avant les surfaces. Une attestation peut accompagner la remise des clés.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Cormeilles-en-Parisis : qui supporte le coût, et à partir de quand ?',
    paras: [
      'Le **moment de l’apparition** compte autant que l’insecte. Si les mites surviennent alors que vous occupez les lieux depuis longtemps, à cause d’un aliment ou d’un textile qui vous appartient, la dépense vous revient en principe. Deux ménages cormeillais sur trois sont propriétaires de leur logement : pour eux, la question ne se pose guère.',
      'Un locataire qui trouve des cocons **le jour de l’état des lieux** a une autre réponse. D’après la loi du 6 juillet 1989 (article 6), le logement loué doit être exempt d’espèces nuisibles et de parasites. L’administration reprend cette exigence dans sa définition du logement décent, sur service-public.fr. Faites inscrire ce que vous voyez sur le document, prenez des photos, et adressez un courrier au bailleur sans laisser passer les semaines.',
      'En **copropriété**, un foyer situé dans une partie commune se traite à la demande du syndic. Pour un immeuble loué, la désinsectisation de ces espaces fait partie des charges récupérables. Les situations intermédiaires, comme un nid sous une toiture partagée, sont expliquées dans notre guide [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement contre les mites à Cormeilles-en-Parisis ?', a: 'Le premier prix est de **120 € TTC**, pour une cuisine ou une penderie. Plus l’infestation est avancée, plus il y a de pièces à reprendre : nous passons alors par un devis gratuit. La page [prix du traitement des mites](/tarifs/mites) précise ce qui le fait varier.' },
    { q: 'Pourquoi parler de plâtre à propos de mites ?', a: 'Parce que la ville en a vécu : le gypse de la butte a longtemps alimenté des carrières et des fours. L’image est utile. Une infestation récente se défait vite, comme un mélange encore mou. Quand elle a « pris » dans plusieurs pièces, il faut davantage de travail.' },
    { q: 'À quoi voit-on que l’infestation est ancienne ?', a: 'Au nombre et à la variété des traces. Des papillons morts à côté de papillons vivants, des larves de plusieurs tailles, des cocons vides dans les charnières, de la soie dans plus d’un paquet : tout cela parle de plusieurs générations. Un unique sachet touché évoque plutôt un début.' },
    { q: 'Mon logement de Seine Parisii est neuf : comment puis-je avoir des mites ?', a: 'Elles n’ont pas besoin de vieux murs. Un paquet acheté, un fauteuil de famille, un carton de lainages les transportent. L’avantage du neuf est ailleurs : des surfaces lisses et peu de fissures, donc une recherche plus rapide autour des meubles et des textiles.' },
    { q: 'Je loue une chambre dans une résidence étudiante : que faire d’abord ?', a: 'Ouvrez vos paquets, jetez l’infesté dans un sac noué, gardez une photo. Prévenez ensuite le gestionnaire par écrit, surtout si votre arrivée est récente. Dans une petite pièce, éloignez les lainages du coin cuisine : les deux mites n’ont pas le même menu, mais elles partagent la même obscurité.' },
    { q: 'Notre maison est à flanc de butte, avec un niveau à moitié enterré : est-ce un risque pour les tapis ?', a: 'C’est surtout l’oubli qui présente un risque. Une pièce sombre où l’on ne va plus protège les larves. N’y laissez aucune laine sans l’avoir nettoyée et enfermée dans une housse étanche, et prévoyez de la rouvrir au moins à chaque saison.' },
    { q: 'J’ai laissé un plaid et des coussins sur mon bateau, au port : dois-je m’inquiéter ?', a: 'Regardez les étiquettes. La laine et les plumes peuvent être attaquées, les fibres synthétiques ne sont pas l’aliment recherché. Rapportez les pièces concernées, examinez coutures et plis, lavez ce qui peut l’être, puis rangez-les à la maison dans un sac fermé.' },
    { q: 'Peut-on traiter un pavillon des Bois-Rochefort pendant que nous y vivons ?', a: 'Oui, pièce par pièce. Le technicien vous indique ce qu’il faut vider et combien de temps attendre avant de réutiliser un placard traité. Si la vapeur ou le froid suffisent dans une zone, l’attente se limite au séchage ou au retour à température ambiante.' },
    { q: 'Mon garage sent la croquette et je vois des papillons : le lien est-il sûr ?', a: 'Il est vraisemblable, pas certain. Versez le sac dans un grand bac clair : larves, amas et fils se voient tout de suite. S’il est sain, regardez les graines pour oiseaux et les vieux cartons. S’il est touché, sortez-le et passez l’aspirateur dans les angles.' },
    { q: 'Combien d’œufs une mite alimentaire peut-elle pondre ?', a: 'Entre **100 et 300** selon les observations rassemblées par Wikipédia. L’éclosion intervient au bout de deux jours dans la chaleur, de quatorze dans des conditions moins bonnes. D’où l’intérêt de ne pas laisser un paquet suspect « en observation » dans le placard.' },
    { q: 'Quels aliments faut-il ouvrir en premier ?', a: 'Les **farines grossières**, d’abord, que l’insecte préfère. Puis la semoule, les noix, les fruits secs, le chocolat, le lait en poudre et la nourriture des animaux. Continuez avec les légumes secs, les pâtes, le thé et les épices. Notre article sur [les mites de cuisine](/blog/mites-alimentaires-cuisine) donne d’autres repères.' },
    { q: 'Un paquet jamais ouvert peut-il contenir des larves ?', a: 'Oui, la contamination peut précéder l’achat. Tournez le sachet face à la fenêtre : de fins filaments ou une poudre anormalement collée doivent vous alerter. En cas de doute sur un petit paquet, isolez-le dans une boîte fermée plutôt que de le remettre en rayon chez vous.' },
    { q: 'Les mites des vêtements abîment-elles aussi le coton et le lin ?', a: 'Leur alimentation est animale : laine, soie, fourrure, plumes, feutre, cuir. Une chemise de coton trouée a donc très probablement une autre histoire. Pour savoir quoi protéger, triez votre armoire par **composition** avant de trier par saison.' },
    { q: 'Par où commencer le tri d’une penderie ?', a: 'Par les cols, les revers et les coutures des pièces de laine les moins portées. Mettez de côté tout ce qui montre un fil de soie, un étui ou des grains colorés. Le reste passe au lavage ou reste enfermé jusqu’à notre visite. Travaillez au-dessus d’un drap clair, facile à secouer dehors.' },
    { q: 'Une nuit au congélateur suffit-elle pour un pull ?', a: 'Non. Les recommandations d’English Heritage parlent d’au moins **quatorze jours**, sac étanche, entre **−18 et −20 °C**. En sortie, laissez le sac fermé revenir à la température de la pièce. Pour plusieurs manteaux, mieux vaut nous demander quelle solution convient.' },
    { q: 'Faut-il préférer la vapeur ou un produit ?', a: 'Cela dépend du stade. Un foyer limité, sur des supports solides, s’accommode bien de l’aspiration et de la **vapeur sèche**. Des larves dispersées derrière des meubles fixes peuvent justifier un insecticide ciblé en complément. Le technicien vous présente son choix sur place, avant de commencer.' },
    { q: 'Les mites transmettent-elles des maladies ?', a: 'Aucune n’est connue pour les deux espèces, qui ne piquent pas non plus. La mite des vêtements peut en revanche provoquer des **réactions allergiques** chez certaines personnes. Parlez-en à un médecin en cas de gêne ; de notre côté, nous retirons larves, soies et poussières à l’aspirateur.' },
    { q: 'Combien de papillons est-il normal de voir après le traitement ?', a: 'Quelques-uns, sortis de cocons déjà formés. L’important est la pente : les observations s’espacent, puis cessent. Si vous en comptez davantage d’une semaine à l’autre, si une larve fraîche apparaît, appelez-nous. La garantie d’un an couvre cette reprise.' },
    { q: 'Travaillez-vous dans les villes autour de Cormeilles-en-Parisis ?', a: 'Oui : [Argenteuil](/mites/argenteuil), [Sannois](/mites/sannois), [Franconville](/mites/franconville), [Montigny-lès-Cormeilles](/mites/montigny-les-cormeilles), [Sartrouville](/mites/sartrouville) et [Maisons-Laffitte](/mites/maisons-laffitte). Ailleurs dans la région, consultez [notre service contre les mites](/services/mites).' },
    { q: 'Que préparer avant d’appeler un exterminateur de mites à Cormeilles-en-Parisis ?', a: 'La date du premier papillon, une photo nette et le nombre de pièces où vous en avez vu. Avec cela, l’**exterminateur** situe le stade et annonce un prix. Le numéro : **07 68 07 72 19**, joignable tous les jours, ou WhatsApp pour les images.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Cormeilles-en-Parisis', 'butte, gypse, Bois-Rochefort, Seine Parisii, gare, logement'),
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
      titre: 'Se débarrasser des mites à Cormeilles-en-Parisis (95240) : sept repères',
      points: [
        '**Au premier papillon**, ouvrez les paquets : c’est le stade où tout reste simple.',
        '**Au premier trou**, sortez toute la laine, pas seulement la pièce abîmée.',
        '**Zones à ne pas oublier ici** : garage, niveau semi-enterré, combles, cartons d’emménagement.',
        '**Traitement** : aspiration, vapeur sèche, froid ou insecticide ciblé, selon le stade et la matière.',
        '**Tarif** : 120 € TTC pour commencer, devis gratuit pour plusieurs pièces ([grille](/tarifs/mites)).',
        '**Garantie** : un an, avec retour et nouveau passage si besoin.',
        '**Urgence** : appels et visites 7j/7, aucun supplément en soirée ni le dimanche.',
      ],
    },
    barometre: 'Nos chiffres viennent de l’Insee, d’universités et d’institutions citées en fin de page. Pour comparer les deux insectes en détail, ouvrez [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Vous ne savez pas si votre bestiole est une mite ? Passez par [notre outil d’identification](/identifier-nuisible) : quelques photos de comparaison lèvent bien des doutes.',
    methodes: {
      titre: 'Élimination des mites à Cormeilles-en-Parisis : quel outil pour quel stade ?',
      intro: 'On n’attaque pas une pâte fraîche au burin, ni un bloc au chiffon. Voici comment nous graduons les moyens, sans jamais en imposer un par habitude.',
      items: [
        { t: 'Au départ, la main et l’aspirateur', x: 'Ouvrir, vider, jeter l’infesté, aspirer rainures et charnières. Au tout début, ce travail bien fait enlève l’essentiel. Le contenu de l’aspirateur sort ensuite du logement, dans un sac fermé.' },
        { t: 'Sur les surfaces dures, la vapeur sèche', x: 'Le jet chaud entre dans les joints de tablettes et le long des plinthes. Il convient aussi aux tapis épais et aux assises qui tolèrent la température. Aucun produit ne reste, donc aucun effet prolongé : la précision du geste fait tout.' },
        { t: 'Pour les étoffes fragiles, le froid', x: 'Fourrure, soie, tricot fin, chapeau de feutre : la chaleur les marque, le gel les respecte s’il est tenu assez longtemps. L’emballage doit être hermétique, à l’aller comme au retour.' },
        { t: 'Quand le mal est diffus, l’insecticide ciblé', x: 'Il se place là où l’aspirateur n’atteint pas : dos de caissons fixes, fissures de murs anciens, dessous de plinthes. Le technicien l’applique lui-même et vous donne le délai avant de remettre vaisselle ou linge.' },
        { t: 'Après coup, les pièges', x: 'Ils renseignent, ils ne nettoient pas. Seuls les **mâles** répondent au leurre, et d’une espèce à la fois. Une courbe de captures qui retombe confirme que la prise est rompue.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier vos mites à Cormeilles-en-Parisis',
      items: [
        { t: 'Un avis sur le stade, pas seulement sur l’insecte', x: 'Savoir où en est l’infestation évite deux erreurs : traiter trop large pour un sachet, trop court pour une maison.' },
        { t: 'Des moyens gradués', x: 'Nous disposons de toutes les méthodes. Le début se règle au plus simple, et l’insecticide n’entre en scène que s’il apporte quelque chose.' },
        { t: 'Le sous-sol fait partie du travail', x: 'Garage, niveau bas, combles : dans une ville de maisons, une **société de désinsectisation** qui s’arrête à la cuisine laisse la moitié du chantier.' },
        { t: 'Un prix qui ne glisse pas', x: 'Annoncé après vos photos, il reste le même à la visite, y compris un jour férié.' },
        { t: 'Des explications en clair', x: 'Ce que nous trouvons, nous vous le montrons. Vous saurez reconnaître un cocon la prochaine fois.' },
        { t: 'De la discrétion et un papier', x: 'Véhicule sans marquage si vous le souhaitez, attestation pour un bailleur, un acheteur, un syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'À Cormeilles-en-Parisis, les gestes qui ralentissent les mites avant notre visite',
      faire: [
        'Dater le **premier papillon** et compter les pièces où vous en avez vu.',
        'Refermer dans des **boîtes à joint** tout ce qui est encore sain.',
        'Sortir de la maison le paquet infesté, **sac noué**.',
        'Rassembler les lainages au même endroit et repérer ceux qui portent de la **soie**.',
        'Dégager l’accès au **garage**, au sous-sol ou aux combles.',
      ],
      eviter: [
        'Laisser un paquet douteux **« pour voir »** encore une semaine.',
        'Pulvériser un produit sur les **matelas** ou les vêtements.',
        'S’en tenir à un **coup d’éponge** : il n’atteint pas les cocons des fentes.',
        'Déménager les cartons touchés vers une **autre pièce**.',
        'Jeter un **tapis de valeur** sans avis : il est parfois récupérable.',
      ],
      note: 'Trous dans la laine, petites dépouilles poilues, aucun fil ? Vous avez peut-être affaire à un autre insecte, présenté dans notre article [origine et traitement des anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Cormeilles-en-Parisis, deux infestations de la même espèce peuvent demander un travail très différent : un placard pris tôt, ou trois niveaux visités du sous-sol aux combles. C’est pourquoi nous demandons des photos et une date avant d’annoncer le prix du traitement.',
    garantie: {
      titre: 'Et si les mites reprennent à Cormeilles-en-Parisis ? La garantie, étape par étape',
      paras: [
        'D’abord, distinguer un reste d’une reprise. Un papillon solitaire, dans les premières semaines, sort d’un cocon ancien et ne trouve plus rien pour nourrir sa descendance. Un piège de contrôle, posé chez vous après le traitement, aide à faire la différence.',
        'Ensuite, nous prévenir. Larves nouvelles, soie fraîche, lainage propre à nouveau rasé : la **garantie d’un an** s’applique. Nous revenons chercher le point qui a échappé à la première visite, garage et sous-sol compris, puis nous traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Professionnels de Cormeilles-en-Parisis : ne pas laisser les mites prendre dans le stock',
      intro: 'Commerces du centre, restaurants et loisirs des Bois-Rochefort, activités du bord de Seine : dans une réserve, une journée d’attente se compte en sacs. Découvrez [nos interventions pour les professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et cafés', x: 'Contrôle de la réserve sèche, mise à l’écart des lots, traitement des fissures après le service. L’hygiène des denrées relève du règlement (CE) n° 852/2004, qui impose une lutte organisée contre les nuisibles.' },
        { t: 'Magasins d’alimentation', x: 'Le bas des rayonnages, les invendus et les produits pour animaux sont inspectés en priorité. Nous plaçons des pièges de contrôle et expliquons à l’équipe comment les lire.' },
        { t: 'Résidences et hébergements', x: 'Kitchenettes, tapis, couvertures : nous examinons les logements entre deux occupants et remettons un constat par chambre au gestionnaire.' },
        { t: 'Ateliers, sellerie et nautisme', x: 'Feutre, cuir, coussins de plume ou de laine : ces matières se gardent en stock pendant des mois. Nous traitons le local vide et conseillons un rangement hermétique par lot.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement anti-mites : garder la main avant que rien ne prenne',
      items: [
        { t: 'Contrôler à l’entrée', x: 'Un regard à travers chaque sachet au retour du marché ou du magasin. Le paquet suspect ne rejoint pas les autres.' },
        { t: 'Transvaser sans attendre', x: 'Le bocal à joint dès l’ouverture, date écrite sur le couvercle. Vous saurez ce qui traîne.' },
        { t: 'Donner une échéance aux cartons', x: 'Un carton de textiles non ouvert après l’emménagement se trie dans l’année. Ce qui est en laine se lave, puis se range sous housse.' },
        { t: 'Aérer les réserves lointaines', x: 'Garage, niveau bas, combles : on y va à date fixe, avec l’aspirateur et une lampe, pas seulement quand on cherche quelque chose.' },
        { t: 'Garder un témoin', x: 'Un piège dans la cuisine, renouvelé selon la notice, signale un retour. Il ne traite rien, mais il vous fait gagner le début de l’histoire.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Cormeilles-en-Parisis (95240) : quand chaque semaine compte',
      paras: [
        'Une infestation ne se compte pas en heures, mais certaines situations n’attendent pas : des larves dans la réserve d’un restaurant, un état des lieux qui approche, un manteau de fourrure déjà entamé. Pour ces **urgences**, nous répondons tous les jours, soirées comprises, au tarif habituel.',
        'Le **07 68 07 72 19** et WhatsApp restent les voies les plus rapides. Décrivez, photographiez, demandez : vous repartez avec un nom d’insecte, un prix et une date de passage à Cormeilles-en-Parisis.',
      ],
    },
    mairieNote: 'Les mites d’un logement privé ne sont pas du ressort de la **mairie** de Cormeilles-en-Parisis. Tournez-vous vers votre **bailleur** ou votre **syndic**, ou vers nous si vous êtes chez vous. La commune peut être saisie quand un bâtiment dégradé pose un problème d’hygiène à tout le voisinage.',
  },
}

export default fiche
