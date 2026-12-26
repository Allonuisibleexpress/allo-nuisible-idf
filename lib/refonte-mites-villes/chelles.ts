// Mites à Chelles (25/12/2026). Angle : le ver plutôt que le papillon. Dans la ville d’une ancienne vermicellerie, la page suit la larve : ce qu’elle mange, où elle marche, ce qu’elle laisse, comment l’arrêter.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chelles.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77108', 'Chelles')
const INSEE = { label: 'Insee, dossier complet, Chelles (77108) : logements par type et statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77108' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Chelles a eu sa vermicellerie, et une carte postale en garde l’image. Quand un petit ver pâle se promène entre les pâtes et le riz, personne ne pense au vermicelle : on pense aux mites, et l’on a raison. C’est lui qui mange, lui qui troue, lui qui se cache. Notre traitement commence donc par le ver, pas par le papillon.',
  societe: {
    titre: 'Société de désinsectisation à Chelles (77500) : suivez le ver, il mène au foyer',
    paras: [
      'Un papillon va où il veut. Une larve, elle, reste près de sa table. C’est pour cela que notre **société de désinsectisation** s’intéresse d’abord à elle : la trouver, c’est tenir le foyer. À la cuisine, elle vit dans la farine, la semoule, le chocolat ou les fruits secs. À la penderie, elle vit dans la laine, la soie, la plume, le feutre ou le cuir. Deux larves, deux espèces, et aucun échange possible entre leurs menus.',
      'Le logement chellois lui laisse le choix du décor. L’Insee recense ici **24 563 logements**, dont **41,3 %** de maisons et **57,3 %** d’appartements. Dans une maison, la larve peut manger au garage et vous montrer son papillon au salon. Dans un appartement, elle fait tout le trajet dans la même pièce, du paquet au plafond. L’enquête n’a donc ni la même durée ni le même point de départ.',
      'Nos techniciens **Certibiocide** rejoignent Chelles depuis Saint-Maurice par l’A4, chaque jour, week-end compris. Ils savent aussi reconnaître les faux vers : les larves de puces, par exemple, vivent au sol près du panier de l’animal, ce qui relève de la page [puces à Chelles](/puces/chelles). Et si l’insecte court au lieu de ramper, regardez du côté des [cafards à Chelles](/cafards/chelles).',
    ],
  },
  chiffres: [
    { valeur: '41,3 %', texte: 'des logements de Chelles sont des maisons (10 152 en 2023) : garage, combles et abri offrent à une larve des garde-manger que l’on visite peu.', source: INSEE },
    { valeur: '12 à 14 mm', texte: 'la taille du ver de la cuisine quand il a fini de grandir. Blanc sale ou rosé, il se voit très bien sur un mur peint.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, au plus, pour le ver de la penderie. Blanc crème, il reste dans son fourreau de soie, au cœur du tissu.', source: UKY_609 },
    { valeur: '25 jours', texte: 'le tour de cycle le plus court dans un garde-manger : une ponte passée inaperçue au début du mois peut donner des papillons avant la fin.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Chelles : où la larve trouve sa table, du centre à la Marne',
    intro: 'Une larve ne connaît pas les noms de quartier, mais elle profite de ce que chacun lui offre : un placard plein, un tapis tranquille, un grenier sans visite. Cinq situations locales pour orienter les recherches.',
    zones: [
      {
        nom: 'Dans tous les placards : l’héritage de la vermicellerie',
        texte: 'Pâtes, semoule, farine : ce que produisait une **vermicellerie** reste au menu de la mite alimentaire, d’après les listes d’aliments publiées. Le carton d’un paquet de coquillettes ne lui oppose pas grand-chose. Ouvrez ceux du fond, secouez-les au-dessus d’une assiette claire et cherchez une forme qui bouge ou une **poussière qui s’accroche en fils**. Un paquet lisse au dehors peut être habité au dedans, et son voisin aussi.',
        photo: photoVille('chelles', 'vermicellerie-carte.jpg', 'Haute usine de brique à pignons, l’ancienne vermicellerie de Chelles, sur une carte postale', 'L’ancienne **vermicellerie de Chelles** : pâtes et semoule figurent toujours parmi les aliments des mites de cuisine.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Chelles_-_La_vermicellerie.jpg'),
      },
      {
        nom: 'La gare, le marché et l’avenue de la Résistance',
        texte: 'Commerces, réserves et appartements se superposent autour de **Chelles-Gournay**. Une larve ne traverse pas une rue, mais un sachet acheté le matin la dépose le soir dans votre cuisine. Dans un immeuble, son papillon peut ensuite changer d’étage par la cage d’escalier. Quand vous trouvez des vers, posez-vous une seule question : depuis quand ce paquet est-il ouvert ? Selon la réponse, l’affaire est récente ou déjà bien installée.',
        photo: photoVille('chelles', 'gare.jpg', 'Bâtiment voyageurs de la gare de Chelles-Gournay, vu de l’extérieur', 'La **gare de Chelles-Gournay** : dans les immeubles du centre, un paquet entamé peut nourrir des larves pendant des semaines.', 'Eole99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:GareChelles.jpg'),
      },
      {
        nom: 'Gambetta et le vieux bourg',
        texte: 'Wikipédia présente **Gambetta** comme le quartier le plus ancien de la ville. Maisons de ville, cours, caves : le ver de la penderie y dispose de lieux calmes. Il apprécie l’envers d’une carpette, le fond d’un coffre, l’intérieur d’un chapeau. Il laisse derrière lui des **étuis de soie** et des crottes de la couleur de la laine. Une lampe rasante les fait ressortir.',
        photo: photoVille('chelles', 'musee-ancienne-mairie.jpg', 'Ancienne mairie devenue musée, façade de pierre, horloge et toiture d’ardoise, à Chelles', 'L’**ancienne mairie**, repère du quartier Gambetta : dans une maison ancienne, la larve de la mite des vêtements aime les coffres et l’envers des tapis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_Alfred_Bonno_-_Chelles_%28FR77%29_-_2025-09-04_-_1.jpg'),
      },
      {
        nom: 'Le Mont-Chalats, les Coudreaux et les Abbesses',
        texte: 'Dans ces quartiers de **pavillons**, la larve de cuisine peut dîner loin de la cuisine. Un sac de graines pour les mésanges, des croquettes au sous-sol, une boîte de noix du jardin : chacun suffit à élever une génération. Sous les tuiles, un nid vide lui préfère l’autre espèce, qui mange les plumes. Nous faisons le tour des annexes avant de toucher aux étagères, car traiter la pièce où volent les papillons ne prive aucun ver de son repas.',
        photo: photoVille('chelles', 'mail-chalats.jpg', 'Pelouse plantée de jeunes arbres et chemin en courbe au mail du Mont Chalâts, à Chelles', 'Le **mail du Mont Chalâts**, au milieu des pavillons : graines du jardin et croquettes du garage nourrissent aussi des larves de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Mont_Chal%C3%A2ts_-_Chelles_(FR77)_-_2025-02-23_-_1.jpg'),
      },
      {
        nom: 'Les bords de Marne et la Grande Prairie',
        texte: 'Villas anciennes près de l’eau, résidences plus récentes un peu plus haut : les tapis et les fauteuils garnis voisinent avec les dressings. Une larve de mite des vêtements reste où la laine ne bouge pas, sous un pied de lit ou derrière un canapé. Si une partie du logement n’est occupée que par moments, elle gagne du temps. Rouvrir, éclairer, soulever : ces trois gestes la dérangent davantage qu’un parfum posé dans l’armoire.',
        photo: photoVille('chelles', 'villa-1881.jpg', 'Longue façade rosée d’une maison datée de 1881, non loin de la Marne, à Chelles', 'Une **villa de 1881** près de la Marne : sous un meuble qui ne bouge jamais, la larve dévore la laine sans être dérangée.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Villa_en_bord_de_Marne_1881.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Chelles : les parents, et ce que leurs vers ont fait',
    intro: 'Deux vers pâles se confondent vite, leurs parents non : reconnaissez l’adulte et vous saurez quelle pièce fouiller. Voici les deux papillons, puis la trace que laissent leurs petits.',
    items: [
      {
        nom: 'Le parent du ver de cuisine',
        texte: 'Ailes **gris clair** près de la tête, **cuivre** vers l’arrière : la pyrale des fruits secs se pose sur les murs et les portes de placard. Elle ne grignote rien, mais une femelle sème **100 à 300 œufs** au plus près des denrées. Deux à quatorze jours après, les vers sont là, trop petits pour être vus sans chercher.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** : ce papillon ne mange pas vos pâtes, ses larves s’en chargent.' },
      },
      {
        nom: 'Le même, après sa mort',
        texte: 'Un cadavre dans le bac à couverts mérite une minute d’attention. Les écailles s’effacent, la **frontière entre les deux teintes** demeure. Regardez ensuite au-dessus : si de petits cocons garnissent l’angle du plafond, des vers sont montés là pour se transformer et l’élevage dure depuis plus d’une génération.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : levez la tête, ses descendants tissent leurs cocons à la jointure du mur et du plafond.' },
      },
      {
        nom: 'Le parent du ver de penderie',
        texte: 'Petit (**7 à 10 mm**), doré, sans dessin, il file vers l’ombre dès que la porte s’ouvre. Sa bouche ne lui sert pas : l’adulte ne se nourrit plus. Une femelle confie **40 à 50 œufs** à un lainage, une fourrure ou un coussin de plumes, puis les larves prennent le relais pour un mois, parfois pour deux ans.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un adulte doré qui jeûne, des larves qui dévorent la laine.' },
      },
      {
        nom: 'La signature du ver de penderie',
        texte: 'Trous sans forme, zones râpées, **tubes de soie** couchés dans le tissu : la larve travaille aux endroits marqués par la transpiration, col, poignet, aisselle, puis dans les coutures. Un ver **velu** et des peaux abandonnées, sans la moindre soie, désignent un autre mangeur de laine, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine entamé** : trous, fibres coupées et crottes assorties trahissent la larve, même absente.' },
      },
    ],
  },
  local: {
    titre: 'La vie d’un ver dans une maison ou un appartement de Chelles',
    paras: [
      'Il naît minuscule, au contact de sa nourriture. Dans un paquet de semoule ou une tablette de chocolat aux noix, il mange, file de la soie, grossit. Tant qu’il reste là, vous ne voyez rien, sinon une matière qui colle un peu. Les farines **grossières** ont sa préférence, selon l’université du Kentucky, mais son régime va du lait en poudre au thé, des épices au café. Une étagère bien garnie est, pour lui, une rue commerçante.',
      'Repu, il **quitte la table**. C’est le moment où vous le découvrez, en marche sur le carrelage ou au plafond. Enfin visible, il vous indique une direction : le foyer se trouve là d’où il vient, presque à la verticale ou dans le meuble voisin. Il s’arrête dans un angle, tisse un cocon, devient papillon si la pièce approche **20 °C**. Le chauffage lui permet de le faire en plein hiver.',
      'Le ver de penderie vit autrement. Il ne sort pas, ne grimpe pas, ne se montre pas. Il traîne son étui de soie dans l’épaisseur d’un tapis ou d’un manteau et préfère une chaleur proche de **28 °C**. Un vêtement porté chaque semaine le dérange trop ; un châle roulé en boule derrière des boîtes lui va très bien. Vous ne le trouverez qu’en le cherchant, lampe à la main, étoffe retournée.',
      'Le plus étonnant est la **source**. Dans une ville où quatre logements sur dix sont des maisons, elle peut se loger dehors ou presque : nid d’oiseau abandonné sous une rive de toit, vieux tapis au sous-sol, sac de graines dans l’abri. Les larves naissent là, et vous ne voyez que les adultes qui en reviennent. Un traitement limité à la chambre ou à la cuisine laisse alors l’élevage intact.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Chelles (77500) : comment nous remontons jusqu’au ver',
    etapes: [
      { t: 'Voir la bête', x: 'Un cliché du ver, du papillon ou du trou nous parvient par WhatsApp. Nous nommons l’espèce, ou nous vous disons que ce n’est pas une mite. Le montant suit : pour une seule pièce, cuisine ou penderie, il commence à **120 € TTC** ; maison entière et commerce sont chiffrés sur devis ([détail des prix](/tarifs/mites)).' },
      { t: 'Retrouver sa table', x: 'Le technicien part de l’endroit où la larve a été vue et recule : étagère, paquet, annexe. Côté textile, il retourne tapis, coussins et doublures. Il montre ce qu’il trouve, pour que vous sachiez reconnaître un foyer.' },
      { t: 'Supprimer larves et cocons', x: 'Les denrées touchées sont évacuées, l’**aspirateur** passe dans les angles et les trous de taquets, la **vapeur sèche** achève ce qui reste sur les supports capables de l’endurer. Les lainages délicats passent par le **froid**. Un **insecticide** peut compléter le travail dans les interstices, sans jamais approcher la nourriture, les habits ni le lit.' },
      { t: 'Vérifier l’absence de relève', x: 'Un **piège à phéromones** ne capture que des mâles, mais il renseigne : vide, il rassure ; garni, il nous fait revenir au besoin. Une attestation peut être remise au bailleur ou au syndic, et la **garantie 1 an** démarre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Chelles (77500) : cinq vers, cinq histoires types',
    cas: [
      { t: 'Le ver dans le paquet de coquillettes', x: 'Situation type : on prépare le dîner, quelque chose bouge dans la casserole. Le paquet file à la poubelle, mais trois autres, intacts en apparence, sont touchés aussi. Nous contrôlons toute la rangée, puis les fentes du meuble, avant d’autoriser le retour des provisions.' },
      { t: 'Le ver au plafond de la cuisine', x: 'Imaginons une famille qui en décroche deux ou trois chaque soir. Le balai ne sert à rien : la relève monte tous les jours. En suivant la verticale, on tombe sur un pot de fruits secs oublié au-dessus de la hotte. Une fois la source sortie, le traitement des angles met fin au défilé.' },
      { t: 'Le ver sous le tapis du séjour', x: 'Dans ce cas type, seul le bord caché par le canapé est rongé. Les larves évitent les endroits piétinés. Les deux faces sont aspirées, la vapeur sèche passe si les teintures tiennent, et le meuble change de place pour que la zone cesse d’être tranquille.' },
      { t: 'Le ver venu du nid', x: 'Supposons un pavillon où des pulls se trouent dans une chambre sous les combles. L’armoire est saine, le nid vide coincé sous la toiture ne l’est pas. Retirer ses plumes et ses débris hors période de nidification, traiter les passages, laver les lainages : le trajet est coupé.' },
      { t: 'Le ver dans la réserve d’un commerçant', x: 'Un boulanger imaginaire repère des fils dans un sac de farine. Il met la palette à part et appelle. La réserve est inspectée avant l’aube ou après la fermeture, les lots sains sont séparés, les fissures traitées, et un écrit reste disponible pour un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Chelles : qui paie, le logé, le loueur ou la copropriété ?',
    paras: [
      'À Chelles, **55,7 %** des ménages possèdent leur logement (Insee). Pour eux, pas de débat : le propriétaire occupant commande et règle. Le locataire se trouve dans la même position quand le ver est sorti de ses propres courses ou de sa propre armoire, puisque l’infestation tient à ce qu’il a rangé chez lui.',
      'L’affaire change si les larves avaient emménagé avant lui. Un bailleur doit livrer un logement sans nuisibles ni parasites : c’est l’article 6 de la **loi du 6 juillet 1989**, et la notion de logement décent, présentée par service-public.fr, dit la même chose des animaux nuisibles. Un état des lieux, une photo datée et une lettre pèsent plus lourd qu’une conversation dans l’entrée.',
      'Enfin, quand la source occupe un espace partagé, local vélos ou toiture par exemple, c’est au **syndic** d’agir. Les frais de désinsectisation des communs peuvent se retrouver dans les charges locatives. Pour préparer votre courrier, servez-vous de notre guide [location, copropriété : qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-mites à Chelles ?', a: 'Pour une cuisine ou une penderie, le prix part de **120 € TTC**. Un pavillon entier ou une réserve demandent un devis, toujours gratuit. Notre page [tarifs mites](/tarifs/mites) explique ce qui fait varier la somme.' },
    { q: 'J’ai trouvé un ver dans mes pâtes : tout le placard est-il perdu ?', a: 'Non. Conserves, bouteilles et bocaux à joint intact se gardent. Le reste s’ouvre, se regarde et se secoue au-dessus d’une assiette. Jetez ce qui contient des fils, des grumeaux ou des larves, et ce qui était ouvert juste à côté.' },
    { q: 'Le ver blanc de ma cuisine peut-il attaquer mes pulls ?', a: 'Non, il ne digère pas la laine. La larve de la mite alimentaire reste fidèle aux denrées sèches. Si vos pulls sont troués en même temps, deux espèces cohabitent ; notre page [reconnaître les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à les séparer.' },
    { q: 'Dans mon pavillon des Coudreaux, je stocke des graines pour oiseaux : est-ce risqué ?', a: 'Elles comptent parmi les aliments cités par l’université du Kentucky. Versez-les dans un bidon à couvercle étanche et surveillez le fond du sac précédent. Un petit volume suspect peut passer quatre jours au congélateur, à −18 °C.' },
    { q: 'Un nid vide sous ma toiture peut-il envoyer des vers dans la chambre ?', a: 'Oui, c’est une source reconnue de mites des vêtements : les larves y mangent les plumes. Attendez que les oiseaux soient partis, puis faites retirer les débris. Nous contrôlons en même temps les textiles rangés sous les combles.' },
    { q: 'Je m’installe dans une résidence étudiante de Chelles : que vérifier d’abord ?', a: 'Le haut des placards, les trous des étagères et les charnières, avant de déballer vos courses. Un cocon ou un papillon se photographie avec la date du jour, puis se signale au gestionnaire. Rangez ensuite vos denrées dans des boîtes fermées.' },
    { q: 'La foire photo et les brocantes : un vieil étui en feutre peut-il apporter des mites ?', a: 'C’est possible avec tout objet garni de feutre, de laine ou de cuir. Ouvrez-le au jour, regardez les coutures une à une et cherchez de petits étuis de soie. Un doute ? Gardez-le dans un sac fermé et envoyez-nous une photo.' },
    { q: 'Les marécages d’autrefois expliquent-ils les mites de Chelles ?', a: 'Non. Le nord de la ville fut marécageux, d’après Wikipédia, mais ces insectes ne vivent pas de l’eau. Ils vivent de ce que nous rangeons. Un placard et une armoire bien fermés comptent plus que l’histoire du sol.' },
    { q: 'Vous déplacez-vous le dimanche dans le quartier du Mont-Chalats ?', a: 'Oui, comme dans le reste de la commune, sans supplément. Si votre rue est étroite ou si vous préférez la discrétion, dites-le en réservant : nous venons alors avec un véhicule sans inscription.' },
    { q: 'Pourquoi le ver monte-t-il au plafond ?', a: 'Parce qu’il a terminé son repas. Il cherche un endroit sec et tranquille pour tisser son cocon, et la jointure du mur avec le plafond lui convient. Nettoyez-la, mais cherchez surtout le paquet dont il est sorti.' },
    { q: 'Comment repérer une larve de mite des vêtements ?', a: 'Retournez l’étoffe sous une lumière forte. Vous verrez un petit tube de soie, un corps blanc crème, des crottes de la teinte du lainage. Si rien ne bouge mais que les trous s’agrandissent, les larves viennent peut-être d’un tapis ou d’un vêtement voisin.' },
    { q: 'Les vers meurent-ils au lave-linge ?', a: 'Oui, quand l’étiquette autorise un lavage chaud ou un passage au sèche-linge. Pour la laine fragile, choisissez le nettoyage à sec ou le froid : quinze jours au minimum entre −18 et −20 °C, dans un sac étanche. Un cycle tiède rapide ne garantit rien.' },
    { q: 'Faut-il aussi se débarrasser des papillons ?', a: 'Les supprimer un à un ne change pas l’issue, car l’essentiel se passe hors de votre vue, dans la nourriture ou la laine. Se débarrasser des mites veut dire supprimer la source, puis les cocons. Les derniers papillons disparaissent ensuite sans descendance.' },
    { q: 'Les pièges vendus pour les mites attrapent-ils les vers ?', a: 'Non, aucune larve ne s’y laisse prendre. Leur odeur attire les mâles adultes d’une espèce donnée. Nous nous en servons comme d’un témoin, avant et après le traitement, pour savoir si la population baisse vraiment.' },
    { q: 'Un ver avalé par mégarde présente-t-il un danger ?', a: 'La mite alimentaire n’est liée à aucune maladie connue. Le désagrément est réel, la nourriture souillée va à la poubelle, et l’on en reste là. Si un trouble apparaît ou si une personne allergique est concernée, demandez conseil à un médecin.' },
    { q: 'Mon chat a une gamelle toujours pleine : est-ce un foyer possible ?', a: 'La gamelle vidée chaque jour, peu ; le sac ouvert à côté, oui. Les croquettes nourrissent les larves de cuisine. Transvasez-les dans un contenant fermé, aspirez autour, et pensez à l’ancien sac entamé derrière la machine à laver.' },
    { q: 'Utilisez-vous un insecticide dans tous les cas ?', a: 'Non. Un foyer limité se règle avec le tri, l’aspiration et la vapeur sèche. Le produit intervient quand les larves se sont dispersées dans les fentes. Nous vous expliquons ce choix, l’endroit traité et le délai avant de remettre les affaires en place.' },
    { q: 'Que penser des boules et des blocs de cèdre retrouvés dans une vieille armoire ?', a: 'Le cèdre protège rarement, d’après l’université du Kentucky. Les vieilles boules, elles, peuvent contenir du paradichlorobenzène, retiré des usages biocides dans l’Union européenne en 2008. Ne les remettez pas en service, et ne comptez pas dessus pour arrêter une larve.' },
    { q: 'Intervenez-vous aussi chez nos voisins de Gagny ou de Vaires-sur-Marne ?', a: 'Oui. Plusieurs communes qui touchent Chelles ont déjà leur page : [mites à Gagny](/mites/gagny), [Montfermeil](/mites/montfermeil), [Coubron](/mites/coubron), [Gournay-sur-Marne](/mites/gournay-sur-marne), [Champs-sur-Marne](/mites/champs-sur-marne), [Noisiel](/mites/noisiel) et [Vaires-sur-Marne](/mites/vaires-sur-marne).' },
    { q: 'Comment photographier un ver aussi petit ?', a: 'Posez-le sur une feuille blanche, à côté d’une pièce de monnaie, près d’une fenêtre. Faites une image nette, puis une seconde de l’endroit où il se trouvait. Envoyez-les sur WhatsApp ou décrivez-le au **07 68 07 72 19** : l’avis et le devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Chelles', 'quartiers, espaces verts, gare, hydrographie'),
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
      titre: 'Se débarrasser des mites à Chelles (77500) : le ver en sept lignes',
      points: [
        '**Il est seul à manger** : l’adulte ailé ne touche ni à vos denrées ni à vos lainages.',
        '**Celui de la cuisine marche** : il quitte l’aliment et grimpe pour tisser son cocon.',
        '**Celui de la penderie se terre** : fourreau de soie, plis sombres, dessous de tapis.',
        '**Sa table est le vrai foyer** : paquet, sac de graines, écharpe oubliée ou nid vide.',
        '**Notre traitement** : évacuation, aspiration, vapeur sèche, froid, produit localisé si nécessaire.',
        '**Le prix** : 120 € TTC au départ pour une pièce, [grille détaillée ici](/tarifs/mites).',
        '**Une urgence ?** Semaine, soir ou dimanche, même tarif, et un an de garantie.',
      ],
    },
    barometre: 'Tailles, délais et températures sont repris de publications consultables, citées sous l’article. Deux lectures prolongent cette page : [les vers et papillons de la cuisine](/blog/mites-alimentaires-cuisine) et [les larves qui trouent les vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre ver a des poils, des pattes visibles partout ou une carapace ? Ce n’est sans doute pas une mite. Comparez-le aux photos de notre page [quel est ce nuisible ?](/identifier-nuisible) avant de vider quoi que ce soit.',
    methodes: {
      titre: 'Élimination des mites à Chelles : cinq façons d’atteindre une larve',
      intro: 'Une larve se protège par la soie, l’épaisseur du tissu ou la profondeur d’une fente. Le bon outil est celui qui parvient jusqu’à elle sans abîmer ce qui l’entoure.',
      items: [
        { t: 'La priver de repas', x: 'Jeter la denrée ou assainir le lainage supprime la génération en cours et la suivante. Aucun autre geste n’a un effet aussi large avec si peu de matériel.' },
        { t: 'L’aspirer', x: 'Premier geste du traitement sur place : décrocher les cocons et vider les rainures. Le contenu est emballé et quitte les lieux avec nous ou avec vos ordures, bien fermé.' },
        { t: 'La chauffer', x: 'La vapeur sèche traverse un tapis épais ou le pied d’une étagère. Nous la réservons aux matières qui la supportent, après un essai sur un coin discret.' },
        { t: 'La geler', x: 'Une larve enfouie dans une étole de soie ne sera pas atteinte par une brosse. Le froid y parvient, à condition de lui laisser deux semaines pleines : ce traitement demande de la patience, pas de produit.' },
        { t: 'La bloquer dans sa fente', x: 'Quand les vers se sont éparpillés derrière les meubles, un insecticide professionnel est appliqué en quantité mesurée dans les interstices, par un technicien Certibiocide.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Chelles : ce que vous gagnez à nous appeler',
      items: [
        { t: 'Un œil exercé', x: 'Nous distinguons un ver de mite d’une larve d’anthrène ou de puce, ce qui change tout le traitement.' },
        { t: 'Une source trouvée', x: 'La visite se termine quand l’origine est comprise. Un traitement posé avant cela serait un pari.' },
        { t: 'Des annexes prises au sérieux', x: 'Garage, abri, sous-sol, combles : dans une ville de pavillons, la moitié de l’enquête s’y déroule.' },
        { t: 'Un montant clair', x: 'Vous l’avez par écrit avant le rendez-vous, et l’heure de passage ne le fait pas grimper.' },
        { t: 'Une solution sans produit quand elle suffit', x: 'Jeune enfant, volière, personne asthmatique : la vapeur et le froid passent alors en premier.' },
        { t: 'Un lien après la visite', x: 'Un nouveau ver dans l’année ? Votre garantie est toujours là, avec un numéro qui répond.' },
      ],
    },
    attente: {
      titre: 'Vous avez trouvé un ver à Chelles : que faire avant notre venue ?',
      faire: [
        'Le garder dans un **petit pot fermé** ou le photographier de près.',
        'Marquer d’un ruban l’**endroit exact** où il marchait.',
        'Ouvrir les paquets du **meuble le plus proche**, un par un.',
        'Retourner le **tapis** et les coussins en laine de la pièce.',
        'Sortir les denrées atteintes dans un **sac solidement noué**.',
      ],
      eviter: [
        'Laver le plafond **sans chercher** le paquet d’origine.',
        'Vaporiser un produit dans le **meuble à provisions**.',
        'Remettre au placard un sachet **tamisé** à la hâte.',
        'Porter les lainages troués chez un **proche** pour les stocker.',
        'Boucher un trou d’étagère où des **cocons** vivent encore.',
      ],
      note: 'Le ver trouvé dans votre pull porte des touffes de poils ? Notre article sur [la larve d’anthrène](/blog/anthrenes-origine-traitement) vous sera plus utile que cette page.',
    },
    tarifsIntro: 'Une larve dans un seul placard ou des vers dans trois pièces, ce n’est pas le même traitement. Le prix à Chelles suit donc l’étendue du foyer, l’espèce et la fragilité des objets. Vous le connaissez avant de confirmer.',
    garantie: {
      titre: 'Un ver après le traitement à Chelles ? Voici comment joue la garantie',
      paras: [
        'Une larve qui avait déjà quitté l’aliment peut réapparaître quelques jours plus tard, sur un mur ou sous la forme d’un papillon. Elle appartient à l’ancienne génération. Retirez-la, notez-le, et observez si d’autres suivent.',
        'Si le défilé reprend, ne changez pas toute la cuisine : appelez-nous. La **garantie 1 an** permet de rechercher la table manquante, celle que personne n’avait vue, et de reprendre le traitement au bon endroit si besoin.',
      ],
    },
    pros: {
      titre: 'Commerçants et gestionnaires chellois : des vers dans la réserve ou les textiles',
      intro: 'Un client qui trouve une larve dans un produit ne revient pas. Le règlement (CE) n° 852/2004 fait de la maîtrise des nuisibles une règle d’hygiène, et nous laissons la preuve écrite de chaque traitement.',
      items: [
        { t: 'Boulangers, pâtissiers, épiciers', x: 'Examen des sacs, des silos et des recoins sous palettes. Les lots atteints sont isolés avant tout traitement des fissures.' },
        { t: 'Cantines et restaurants', x: 'Passage avant l’ouverture ou en fin de service, avec des pièges témoins placés hors des zones de préparation.' },
        { t: 'Hébergements meublés', x: 'Chelles compte trois hôtels et une résidence de tourisme d’après l’Insee. Tapis, plaids et rideaux y sont vérifiés entre deux séjours.' },
        { t: 'Syndics et bailleurs', x: 'Inspection de logements qui communiquent, compte rendu par appartement et attestation. Demandez votre devis depuis la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes chelloises pour ne plus nourrir de vers',
      items: [
        { t: 'Le contenant avant l’étagère', x: 'Rien ne se range dans son sachet d’origine. Une boîte à joint garde les larves dedans si elles y sont, dehors si elles n’y sont pas.' },
        { t: 'Le tour du garage', x: 'Graines, croquettes et noix se contrôlent en même temps que le garde-manger, sinon elles passent entre les mailles.' },
        { t: 'Les étoffes retournées', x: 'À chaque changement de saison, l’envers des tapis et l’intérieur des doublures voient la lumière.' },
        { t: 'Le lavage avant le repos', x: 'Un lainage rangé avec des traces de sueur attire la ponte. Nettoyé, il perd l’essentiel de son attrait.' },
        { t: 'Le toit surveillé', x: 'Une fois les oiseaux envolés, un nid abandonné se retire. Ses plumes ne serviront pas de premier repas.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Chelles (77500) : des vers partout, qui appeler ?',
      paras: [
        'Une dizaine de larves au plafond un soir de réception, une livraison de farine à refuser ou non, un tapis de famille qui s’effiloche : dans ces moments, une réponse rapide évite des pertes. L’**urgence** est traitée tous les jours, sans tarif de nuit ni de dimanche.',
        'Appelez le **07 68 07 72 19**. Votre **exterminateur** vous demande une image, vous indique quoi mettre à l’écart, puis convient d’une heure de passage à Chelles.',
      ],
    },
    mairieNote: 'La **mairie** de Chelles n’envoie pas d’équipe pour des vers dans un placard privé. Tournez-vous vers votre **propriétaire**, votre **syndic** ou une entreprise. Son service d’hygiène peut en revanche être saisi quand un logement indigne ou un bâtiment délaissé entretient des insectes chez les voisins.',
  },
}

export default fiche
