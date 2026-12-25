// Mites à Lognes (25/12/2026). Angle : les vases communicants. Cinq étangs artificiels, dont plusieurs reliés par le ru Maubuée : ce qui entre dans l’un finit dans le suivant. Un logement a lui aussi ses réserves reliées (cuisine, cellier, penderie, dessous des meubles, balcon ou cave) ; en vider une seule ne fait pas baisser les mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/lognes.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77258', 'Lognes')
const INSEE = { label: 'Insee, dossier complet, Lognes (77258) : logements par type et époque de construction, statut d’occupation, capacité hôtelière, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77258' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Lognes a cinq étangs, et un ru en relie plusieurs : écoper le premier ne sert à rien si le deuxième se déverse dedans. Vos réserves fonctionnent pareil. Un placard vidé se remplit de papillons venus du cellier, une penderie lavée reçoit les larves du tapis d’à côté. Contre les mites, nous cherchons d’abord ce qui communique, puis nous traitons toute la chaîne.',
  societe: {
    titre: 'Société de désinsectisation à Lognes (77185) : les mites passent d’une réserve à l’autre',
    paras: [
      'Les étangs de Lognes ont été creusés pendant la construction de la ville nouvelle, pour recueillir la pluie et en régler le niveau. Aucun ne vit isolé. Dans un appartement, c’est la même chose : le paquet de riz sous l’évier, le sac de croquettes de l’entrée et la boîte de noix du buffet forment **un seul réseau** aux yeux d’une mite. Notre **société de désinsectisation** commence donc par en dresser la carte, avec vous, avant de sortir le moindre appareil.',
      'Il existe d’ailleurs deux réseaux, qui ne se mélangent pas. Celui de la **mite alimentaire** relie tout ce qui est sec et se mange. Celui de la **mite des vêtements** relie tout ce qui vient d’un animal : laine, soie, plume, fourrure, feutre, cuir. Un pull ne contamine pas la farine, et la farine ne menace aucun pull. Savoir dans lequel des deux on se trouve divise la recherche par deux.',
      'La commune compte **15 074 habitants** sur **4 km²** (Insee). Nos techniciens **Certibiocide** la rejoignent par l’A4 depuis Saint-Maurice, y compris le samedi et le dimanche. Si l’insecte pique, ce n’est pas une mite : lisez plutôt la page [punaises de lit à Lognes](/punaises-de-lit/lognes). Et si vos paquets sont percés de l’extérieur, avec des crottes noires autour, c’est un rongeur ([dératisation à Lognes](/deratisation/lognes)).',
    ],
  },
  chiffres: [
    { valeur: '77 %', texte: 'des logements de Lognes sont des appartements (4 941 en 2023) : les réserves y sont rapprochées, donc plus vite reliées entre elles.', source: INSEE },
    { valeur: '56 %', texte: 'des résidences principales ont été achevées entre 1971 et 1990, au moment où le village devenait une ville : des placards qui ont eu le temps de changer de mains.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire. Une réserve voisine laissée ouverte peut être atteinte en peu de temps.', source: WIKI_EN_PLODIA },
    { valeur: '40 à 50 œufs', texte: 'par femelle de mite des vêtements : moins que sa cousine de cuisine, mais assez pour passer d’un lainage à tout un étage d’armoire.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Lognes : quelles réserves communiquent, quartier par quartier',
    intro: 'Le Segrais, Four-Colliberts, la Tour d’Auvergne, Hameaux-Village, la Maillière et le Mandinet : six quartiers, du bourg ancien aux résidences. Selon l’endroit, voici le passage que nous vérifions en premier.',
    zones: [
      {
        nom: 'Le Mandinet, au bord du lac',
        texte: 'Dans le centre urbain, la promenade longe l’eau et les immeubles se font face. Le passage à surveiller est celui de la **cuisine ouverte sur le séjour** : le buffet du salon, avec ses fruits secs d’apéritif et ses chocolats, appartient à la même réserve que le placard au-dessus du four. On trie l’un, on oublie l’autre. Dans ce type de logement, nous comptons les meubles où l’on range à manger, pas les pièces.',
        photo: photoVille('lognes', 'lac-centre.jpg', 'La promenade au bord du lac, dans le centre-ville de Lognes', 'Le **lac du centre de Lognes** : comme l’eau d’un étang à l’autre, les mites passent du placard de la cuisine au buffet du séjour.', 'AntonyB', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Lognes_(promenade_et_lac_en_centre-ville).JPG'),
      },
      {
        nom: 'Autour de la gare du RER A',
        texte: 'Résidences, commerces et parkings se serrent près du quai. Ici, la communication à examiner est **verticale** : gaine technique, trappe de visite, cage d’escalier. Une mite alimentaire vole, et une porte palière ouverte lui suffit. Si vos propres denrées sont saines, bocal après bocal, la réserve qui se déverse chez vous se trouve peut-être au-dessus ou en face. Un mot au gardien ou au syndic devient alors plus utile qu’un troisième nettoyage.',
        photo: photoVille('lognes', 'gare.jpg', 'La gare de Lognes et le plan d’eau qui la borde', 'La **gare de Lognes** et son plan d’eau : dans un immeuble, les mites alimentaires peuvent circuler par les paliers et les gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Lognes_-_Lognes_(FR77)_-_2024-07-20_-_1.jpg'),
      },
      {
        nom: 'Le Segrais et sa médiathèque',
        texte: 'Le quartier accueille en septembre un **troc et puces**. Un manteau, un tapis ou un fauteuil acheté d’occasion ouvre une vanne entre deux maisons : ce qui vivait dans l’ancienne penderie arrive dans la vôtre. L’objet n’est pas à fuir, il est à retenir à l’écart, le temps de regarder les coutures, l’envers, le dessous de l’assise. S’il est en laine, un lavage à chaud ou un nettoyage à sec, selon l’étiquette, referme la vanne.',
        photo: photoVille('lognes', 'mediatheque-segrais.jpg', 'La façade de la médiathèque du Segrais à Lognes', 'La **médiathèque du Segrais**, dans le quartier du troc et puces de Lognes : un lainage d’occasion se contrôle avant de rejoindre la penderie.', 'Davric', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:M%C3%A9diath%C3%A8que_du_Segrais.jpg'),
      },
      {
        nom: 'L’entrée de la forêt et la Maillière',
        texte: 'La forêt du Val Maubuée pousse un chemin jusqu’au centre-ville. Les arbres n’envoient pas de mites alimentaires dans vos placards ; en revanche, les **oiseaux** peuvent relier le dehors au dedans, par deux voies. Les graines qu’on leur destine nourrissent la mite de cuisine. Leurs vieux nids, avec leurs plumes, peuvent abriter la mite des vêtements. Mangeoire, bidon de graines, coffre de volet : trois points à inspecter si vous habitez près des bois.',
        photo: photoVille('lognes', 'foret.jpg', 'Le chemin qui entre dans la forêt du Val Maubuée depuis le centre de Lognes', 'L’entrée de la **forêt du Val Maubuée** : un nid abandonné ou un sac de graines pour oiseaux peut alimenter des mites à l’intérieur.', 'AntonyB', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Lognes_(entr%C3%A9e_de_la_for%C3%AAt_en_centre-ville).JPG'),
      },
      {
        nom: 'Hameaux-Village, le Lognes d’avant 1975',
        texte: 'La commune n’avait que **248 habitants en 1975**. De ce bourg restent des maisons briardes, avec cave ou grenier selon les cas. Entre le bas et le haut, l’escalier fait office de ru : une couverture montée au grenier, puis redescendue pour un invité, transporte ce qu’elle contient. Nous demandons à voir les deux extrémités. Il arrive que la chambre touchée ne soit qu’une étape, et que la vraie réserve soit une malle sous les tuiles.',
      },
    ],
  },
  especes: {
    titre: 'Les mites de Lognes en quatre photos : à quel réseau appartient la vôtre ?',
    intro: 'Deux images concernent la nourriture, deux concernent les textiles. Repérez celle qui ressemble à votre trouvaille : vous saurez quelles réserves ouvrir, et lesquelles laisser tranquilles.',
    items: [
      {
        nom: 'Aile claire, bout de cuivre : le réseau des denrées',
        texte: 'La **pyrale des fruits secs** porte deux teintes, un gris clair près de la tête et un brun cuivré vers l’extrémité. La voir posée sur un mur du salon n’indique pas que le salon est en cause : elle est ailée et s’éloigne de son lieu de naissance. Retenez l’espèce, pas l’endroit. Il faut alors passer en revue **toutes** les denrées sèches du logement.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : où qu’elle se pose dans l’appartement, son réseau est celui des denrées sèches.' },
      },
      {
        nom: 'Un insecte mort au fond d’un tiroir',
        texte: 'Les écailles s’effacent, le contraste des ailes demeure. Un cadavre a un avantage sur un papillon en vol : il ne bouge plus. Regardez à quelle réserve il touche. Près de lui, un **filet de soie** entre deux grains, un amas de farine ou une chenille blanchâtre de 12 à 14 mm confirment que ce tiroir fait partie du circuit.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : le meuble où elle est tombée est à relier aux autres réserves de la maison.' },
      },
      {
        nom: 'Un éclat d’or qui file dans un pli : le réseau des lainages',
        texte: 'Moins d’un centimètre, une couleur blonde sans dessin, et une nette aversion pour la lampe : voilà la **mite des vêtements**. L’adulte ne mange rien. Il indique qu’à proximité se trouve une matière animale peu dérangée. Suivez cette matière de meuble en meuble : le pull, l’écharpe du portemanteau, le plaid, la bordure du tapis.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : son circuit passe par la laine, la soie, la plume et le feutre, jamais par la cuisine.' },
      },
      {
        nom: 'Un tissu rongé : la réserve est déjà entamée',
        texte: 'Trous sans contour net, surface tondue par plaques, grains minuscules qui ont pris la teinte du lainage, petits tubes soyeux : les larves ont mangé ici. Elles s’attaquent d’abord au **col, au revers et aux coutures**. Si vous trouvez des peaux velues et pas un fil de soie, vous avez affaire à l’anthrène, qui partage les mêmes tissus.',
        photo: { ...PH_DEGATS, legende: 'Une **laine rongée par des larves de mites** : le vêtement voisin, sur le même cintre ou la même pile, se vérifie aussi.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi vider un seul placard ne suffit pas contre les mites, à Lognes comme ailleurs',
    paras: [
      'Imaginez deux bassins reliés par un tuyau. Vous pompez dans le premier ; le niveau descend, puis remonte pendant la nuit. Rien d’étonnant, le second l’a rempli. Un **tri de cuisine** échoue de cette façon : le placard du haut est impeccable, mais le paquet de semoule rangé avec les produits ménagers continue de produire des papillons. L’université du Kentucky le résume bien : c’est l’aliment infesté qu’il faut retrouver et détruire, pas l’insecte ailé qu’il faut poursuivre.',
      'Le **tuyau**, dans un logement, prend plusieurs formes. Une larve de mite alimentaire se déplace : une fois rassasiée, elle quitte le paquet et grimpe vers l’angle du plafond pour tisser son cocon, parfois à bonne distance. Un adulte vole. Et vous-même transportez des œufs sans le savoir quand vous changez un sachet d’étagère, quand vous prêtez un plaid, quand vous descendez un carton à la cave. Couper le passage, c’est fermer les denrées en bocal et les lainages propres en housse.',
      'L’histoire de la ville ajoute une nuance. Elle s’est bâtie très vite : 79 logements en 1975, **6 413 en 2023** (Insee). Depuis, une cuisine a pu être refaite, agrandie, transmise d’un occupant au suivant. Un meuble posé devant un ancien, une plinthe rapportée, un faux plafond créent des **vides** que l’on n’imagine pas. Des cocons peuvent s’y trouver sans qu’aucune denrée ne soit à proximité, et le technicien sait où glisser son embout.',
      'Reste la température, qui règle la vitesse du courant. À partir d’environ **20 °C**, la mite alimentaire peut donner des papillons, été comme hiver ; dans une pièce très chaude, son cycle peut tenir en 25 jours. La larve de la mite des vêtements se plaît autour de 28 °C, mais sait aussi patienter, puisque son développement s’étale d’un mois à deux ans. Un réseau alimentaire se manifeste donc vite. Un réseau textile, lui, peut rester muet jusqu’au jour où l’on déplie la bonne couverture.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Lognes (77185) : assécher la chaîne en quatre temps',
    etapes: [
      { t: 'Dessiner le réseau', x: 'Au téléphone ou sur WhatsApp, vous envoyez une photo et vous nous dites où sont vos provisions, vos lainages, vos animaux, votre cave. L’espèce identifiée, le prix est annoncé : **dès 120 € TTC** pour une pièce, sur devis si la chaîne traverse plusieurs pièces ([tarifs du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Trouver le bassin d’origine', x: 'Sur place, nous ouvrons chaque réserve de la liste, des denrées de l’étagère haute au sac posé par terre, ou du premier cintre au dernier tapis. La plus atteinte est généralement la plus ancienne. Elle est mise en sac fermé et sort du logement avant tout le reste.' },
      { t: 'Couper les communications', x: 'Vient le traitement des passages : **aspiration** des rainures, des perçages et des angles de plafond, **vapeur sèche** sur les supports qui l’acceptent, **froid** pour les textiles fragiles, **insecticide ciblé** dans les fentes si l’étendue le justifie. Ni la nourriture, ni les habits, ni la literie n’en reçoivent.' },
      { t: 'Contrôler que le niveau baisse', x: 'Un ou plusieurs **pièges à phéromones** restent en place et comptent les mâles. Des prises qui diminuent puis cessent indiquent que le traitement a porté. Si elles repartent, la **garantie d’un an** nous ramène chez vous. L’attestation pour le bailleur ou le syndic est remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Lognes (77185) : cinq réseaux types à remonter',
    cas: [
      { t: 'La cuisine propre et le buffet oublié', x: 'Situation type : trois week-ends de nettoyage, des étagères nettes, et toujours deux papillons le soir. Dans le séjour attenant, une coupe de noix et un sachet d’amandes décorent le buffet. Les deux meubles ne formaient qu’une réserve. On retire, on aspire les jointures des deux meubles, puis on surveille.' },
      { t: 'Le chat, l’entrée et la semoule', x: 'Imaginons des croquettes versées dans une caisse sans couvercle, près de la porte. Les croquettes comptent parmi les aliments infestés par la mite alimentaire. Les papillons s’en éloignent et pondent près de la semoule, si bien que l’on accuse la cuisine. Le traitement commence par la caisse et finit par les placards, dans cet ordre.' },
      { t: 'Le manteau du troc et puces', x: 'Acheté le dimanche, suspendu le soir même contre un cachemire. Quelques mois plus tard, deux vêtements sont troués, au même niveau de la tringle. Nous séparons, nous traitons la penderie, et chaque lainage part au lavage, au pressing ou au froid selon son étiquette.' },
      { t: 'Deux paliers, une seule colonie', x: 'Cas imaginé dans une résidence : un logement fermé depuis quelques semaines, des denrées restées dedans, et des mites chez les voisins. Traiter l’appartement qui se plaint ne changera rien. Il faut l’accord de l’occupant ou du bailleur pour ouvrir l’autre, d’où l’intérêt d’un signalement écrit et daté.' },
      { t: 'La réserve d’un commerce alimentaire', x: 'Farine, riz, noix, épices : quand les sacs se touchent, un lot infesté se propage à ses voisins. Nous isolons avec l’exploitant ce qui est suspect, inspectons les rayonnages et menons le traitement dans les sols et les fentes, sans contact avec la marchandise.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Lognes : la facture suit-elle le même chemin que les insectes ?',
    paras: [
      'Pas tout à fait. On paie en principe pour **la réserve dont on a l’usage**. Des denrées achetées par l’occupant, des vêtements qui lui appartiennent : le traitement est à sa charge, qu’il soit locataire ou propriétaire. C’est le cas de figure ordinaire, et le bailleur n’a rien à se reprocher.',
      'L’affaire remonte au **propriétaire** quand les mites étaient dans les murs avant le locataire. L’article 6 de la loi du 6 juillet 1989 lui impose de remettre un logement décent, exempt d’infestation d’espèces nuisibles et parasites. Papillons présents à l’état des lieux, cocons dans les meubles fournis : signalez-le par écrit, avec des images datées, avant d’avoir rangé vos propres courses. La question peut se poser pour près d’un ménage sur deux, puisque **47,2 %** sont locataires (Insee).',
      'Reste l’eau commune, si l’on peut dire : local à déchets, couloir de caves, toiture. Là, c’est au **syndic** ou au bailleur de l’immeuble de décider du passage. La désinsectisation de ces parties entre dans les charges récupérables sur les locataires. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation, et notre compte rendu écrit vous sert de pièce.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement contre les mites à Lognes ?', a: 'À partir de **120 € TTC** pour une pièce, cuisine ou penderie. Un logement complet ou un commerce est chiffré sur devis, gratuitement. Le montant est connu avant notre venue et ne change ni le soir ni le week-end : voir [les tarifs](/tarifs/mites).' },
    { q: 'J’ai vidé ma cuisine au Mandinet et les mites reviennent : d’où peuvent-elles sortir ?', a: 'D’une réserve que vous ne rangez pas mentalement dans « la cuisine » : buffet, sac du chien, boîte de thé au bureau, graines sur le balcon, décoration en épis. Si tout cela est sain, il reste les cocons formés dans les fentes et les angles de plafond, qui éclosent après le tri.' },
    { q: 'Les étangs de Lognes attirent-ils les mites ?', a: 'Rien ne permet de l’affirmer. Ces insectes dépendent d’une nourriture précise, denrée sèche ou fibre animale, et non d’un plan d’eau. Si de petits papillons entrent le soir par la fenêtre, il s’agit peut-être d’une tout autre espèce : une photo permet de trancher.' },
    { q: 'Je chine au troc et puces du Segrais : comment éviter de ramener des mites ?', a: 'Regardez le col, les coutures et l’envers avant d’acheter. De retour chez vous, l’objet reste dans un sac fermé jusqu’à son nettoyage. Pour une petite pièce délicate, **deux semaines au moins entre −18 et −20 °C**, sous emballage étanche, constituent une bonne quarantaine.' },
    { q: 'Je fais de grosses courses de riz et de farine : faut-il y renoncer ?', a: 'Non. Répartissez chaque gros sac dans plusieurs récipients hermétiques dès l’achat. Si un sac était infesté, l’incident reste limité à lui. C’est la grande réserve ouverte, où l’on puise pendant des mois, qui met le reste en danger.' },
    { q: 'Ma résidence est récente, près de la gare : puis-je avoir des mites ?', a: 'Oui. Un immeuble neuf ne retient ni les paquets ni les pulls que l’on y apporte. Ses gaines et ses placards intégrés offrent aussi des vides où une larve peut filer son cocon. L’âge du bâtiment change la cachette, pas le risque.' },
    { q: 'Peut-on limiter le traitement à la pièce où je vois les papillons ?', a: 'Le traitement vise la pièce où ils **naissent**, qui n’est pas toujours la même. L’inspection sert à cela. Quand la source et les cocons tiennent dans une seule cuisine, une seule pièce suffit et le prix reste celui d’une pièce.' },
    { q: 'J’ai aussi des trous dans un pull : est-ce la même mite que dans ma farine ?', a: 'Non, ce sont deux espèces sans lien, et deux recherches à mener. La larve de cuisine ne mange pas la laine, celle de la penderie n’a que faire du riz. Le comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à les distinguer.' },
    { q: 'Je mets une fleur séchée ou un bouquet d’épis dans l’entrée : peut-il héberger des mites ?', a: 'Oui, l’université du Kentucky cite ces décorations parmi les supports de la mite alimentaire. On les oublie parce que ce ne sont pas des provisions. Secouez le bouquet au-dessus d’une feuille blanche : des débris, des fils ou une chenille signifient qu’il doit sortir.' },
    { q: 'Quels aliments vérifier en premier ?', a: 'Les plus anciens et les plus grossiers : farine complète, semoule, flocons, fruits secs, noix, puis chocolat, lait en poudre, riz, légumineuses, épices, thé, croquettes. Ouvrez-les un par un, loin des autres, et cherchez la soie avant de chercher l’insecte.' },
    { q: 'Les larves du plafond vont-elles redescendre dans mes placards ?', a: 'La larve qui grimpe a fini de se nourrir. Elle cherche un angle pour son cocon. C’est le papillon issu de ce cocon qui ira pondre près d’une denrée. D’où la règle : on aspire les cocons **et** l’on ferme les aliments.' },
    { q: 'Une mite des vêtements peut-elle passer d’une armoire à l’autre ?', a: 'Oui, soit par l’adulte, soit plus simplement par un vêtement que l’on change de place. Avant de redistribuer le contenu d’une penderie touchée, isolez les pièces suspectes en sac fermé. Ce que l’on porte et lave régulièrement est, lui, rarement atteint.' },
    { q: 'Mon tapis est-il relié au problème de ma penderie ?', a: 'C’est une liaison classique. S’il est en laine, soulevez ses bords et la partie qui passe sous un meuble : l’obscurité et le calme conviennent aux larves. Un tapis infesté peut fournir des mites à toutes les armoires de l’étage.' },
    { q: 'Avez-vous besoin de vaporiser un produit dans mes placards ?', a: 'Pas systématiquement. L’aspiration et la vapeur sèche règlent bien des situations. Quand un insecticide est utile, il va dans les fentes et derrière les meubles, placards vidés, et jamais sur une denrée, un vêtement ou un matelas.' },
    { q: 'Un piège acheté en magasin peut-il assécher l’infestation ?', a: 'Non. Il attire des **mâles** et laisse les femelles, les œufs et les larves continuer. Son intérêt est ailleurs : placé successivement dans plusieurs pièces, il indique où l’activité est la plus forte. Nous l’employons ainsi, comme une jauge.' },
    { q: 'Les boules antimites de ma grand-mère sont-elles utilisables ?', a: 'Mieux vaut s’en abstenir. Le **paradichlorobenzène** qui en composait une partie n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Quant au bois de cèdre, l’université du Kentucky juge son efficacité rare.' },
    { q: 'Les mites présentent-elles un problème pour la santé ?', a: 'Aucune des deux ne pique, et aucune maladie transmise n’est connue. Des réactions allergiques sont possibles avec la mite des vêtements. Un aliment souillé de fils et de déjections se jette. En cas de gêne respiratoire ou de réaction cutanée, demandez un avis médical.' },
    { q: 'Que se passe-t-il si une réserve nous a échappé ?', a: 'Vous nous appelez. Pendant un an, la garantie prévoit un nouveau passage si besoin, et nous reprenons la carte des réserves là où elle était incomplète. Les pièges laissés sur place nous disent par où recommencer.' },
    { q: 'Intervenez-vous aussi autour de Lognes ?', a: 'Oui, notamment à [Noisiel](/mites/noisiel) et à [Torcy](/mites/torcy), toutes deux limitrophes. Pour le reste de l’Île-de-France, tout est sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Comment préparer votre visite ?', a: 'Ne videz pas tout : nous avons besoin de voir l’installation. Rassemblez les photos, notez les pièces concernées et faites la liste de vos réserves, même les plus petites. Un **exterminateur** équipé gagne du temps quand il sait où regarder. Contact : **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Lognes', 'étangs et ru Maubuée, quartiers, ville nouvelle, transports, troc et puces'),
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
      titre: 'Se débarrasser des mites à Lognes (77185) : 7 points pour couper la chaîne',
      points: [
        '**Deux réseaux séparés** : les denrées sèches d’un côté, les matières animales de l’autre.',
        '**Toutes les réserves comptent**, y compris le buffet, la gamelle, la cave et le balcon.',
        '**La source d’abord** : tant qu’elle reste en place, les papillons se renouvellent.',
        '**Le traitement des passages ensuite** : perçages, plinthes, angles du plafond, bords de tapis.',
        '**Prix** : dès 120 € TTC la pièce, devis gratuit pour le reste ([voir les tarifs](/tarifs/mites)).',
        '**Aucun insecticide** sur la nourriture, les vêtements ou la literie.',
        '**En urgence** : tous les jours, soirs et week-ends au même prix, garantie 1 an.',
      ],
    },
    barometre: 'Chaque chiffre de cette page vient d’une source citée plus bas. Vous voulez creuser un seul des deux réseaux ? Lisez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) ou [les mites des vêtements, origine et traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’insecte trouvé ne ressemble à aucune des quatre photos ? Passez par notre page [identifier un nuisible](/identifier-nuisible), qui rassemble les petites bêtes de la maison.',
    methodes: {
      titre: 'Élimination des mites à Lognes : quel outil pour quel maillon ?',
      intro: 'Une chaîne se coupe en plusieurs points, et chaque point demande son outil. Le traitement se décide après l’inspection, et nous vous en donnons la raison.',
      items: [
        { t: 'La recherche et le tri, pour la source', x: 'Lampe, gants, sacs fermés. On ouvre, on regarde, on écarte. Aucune machine ne remplace cette étape, car un paquet infesté continue de produire quoi qu’on fasse autour.' },
        { t: 'L’aspiration, pour les passages', x: 'Elle extrait œufs, larves et cocons des rainures, des charnières et de la bordure des moquettes. Le contenu est emballé puis évacué, afin de ne pas créer un nouveau bassin dans le placard à balais.' },
        { t: 'La vapeur sèche, pour les supports solides', x: 'La chaleur agit au contact sur les étagères, les plinthes, l’envers d’un tapis ou une assise. Elle ne laisse aucun résidu de produit, et il faut donc couvrir toute la surface concernée.' },
        { t: 'Le froid, pour ce que la chaleur abîme', x: 'Soie, cachemire, feutre : sac étanche, congélateur entre −18 et −20 °C, deux semaines au minimum. Pour un petit sac de graines, l’université du Kentucky indique quatre jours à −18 °C.' },
        { t: 'L’insecticide ciblé et les pièges, pour finir', x: 'Le premier agit dans les fentes hors de portée de l’aspirateur. Les seconds mesurent ce qu’il reste de mâles. L’un traite, l’autre vérifie : aucun des deux ne dispense de trouver la réserve.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation plutôt que recommencer un tri',
      items: [
        { t: 'Un regard sur l’ensemble', x: 'Vous connaissez vos placards par cœur, donc vous ne voyez plus ce qui les relie. Le technicien découvre les lieux et pose les questions que l’on ne se pose plus.' },
        { t: 'Deux espèces, une seule visite', x: 'Mites de cuisine et mites de penderie peuvent cohabiter sans se croiser. Nous vérifions les deux circuits lors du même passage si vous avez un doute.' },
        { t: 'Toutes les méthodes dans le véhicule', x: 'Vapeur, aspiration, froid conseillé pour les textiles, insecticide professionnel : rien ne nous oblige à vous vendre l’une plutôt que l’autre.' },
        { t: 'Un tarif annoncé tôt', x: 'La photo et votre description permettent de chiffrer le traitement. Vous l’avez avant de fixer le rendez-vous, sans supplément pour un dimanche.' },
        { t: 'Des voisins qui n’en sauront rien', x: 'Le véhicule peut être banalisé sur simple demande. Avoir des mites n’a rien de honteux, mais c’est à vous de choisir à qui en parler.' },
        { t: 'Un suivi pendant un an', x: 'Garantie, consignes de rangement et attestation pour le propriétaire, le syndic ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Lognes : fermer les vannes sans tout remuer',
      faire: [
        'Mettre en **bocal ou en boîte étanche** chaque denrée qui paraît saine.',
        'Enfermer le paquet suspect dans un **sac noué**, puis le sortir du logement.',
        'Garder un **insecte ou une photo** : l’identification en dépend.',
        'Lister les **réserves secondaires** : bureau, garage, gamelle, déco, cave.',
        'Laisser les lainages touchés **sur place, en sac fermé**, sans les répartir ailleurs.',
      ],
      eviter: [
        'Transférer les paquets douteux dans une **autre pièce**.',
        'Pulvériser un aérosol à proximité de la **nourriture**.',
        'Donner ou vendre un vêtement troué **sans l’avoir nettoyé**.',
        'Se fier au seul **piège à phéromones** pour déclarer la fin du problème.',
        'Jeter le sac de l’aspirateur dans la **poubelle de la cuisine**.',
      ],
      note: 'Des lainages troués, mais pas de soie et pas de papillon ? Vérifiez la piste de [l’anthrène](/blog/anthrenes-origine-traitement) : même table, autre insecte.',
    },
    tarifsIntro: 'À Lognes, le prix d’un traitement anti-mites dépend du nombre de réserves à traiter : une cuisine isolée n’a pas le même devis qu’un appartement où trois pièces sont reliées. Nous le fixons d’après vos photos, avant le déplacement.',
    garantie: {
      titre: 'Un an de garantie anti-mites à Lognes : et si le niveau remonte ?',
      paras: [
        'Après le passage, attendez-vous à croiser un ou deux retardataires. Leur cocon était déjà tissé, bien à l’abri, et ils n’ont trouvé ni partenaire ni denrée ouverte. Leur nombre doit décroître. C’est la **tendance** qui compte, bien davantage qu’un papillon isolé.',
        'Si la tendance s’inverse, prévenez-nous avec une photo du piège ou de l’insecte. Nous revenons, si besoin, chercher la communication qui nous avait échappé et traiter l’endroit. La garantie dure **un an** à partir du traitement, pour les mites de cuisine comme pour celles des vêtements.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces de Lognes : quand les stocks se touchent',
      intro: 'Zone d’activités de Pariest, commerces alimentaires, restaurants, hôtel : à Lognes, bien des locaux professionnels abritent des stocks. Nos offres sont détaillées sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Supermarchés et épiceries', x: 'Riz, farines, légumes secs et épices en rayon ou en réserve : nous cherchons le lot d’origine, puis nous traitons les gondoles vidées et les pieds de rayonnage, hors ouverture au public.' },
        { t: 'Restaurants', x: 'Le règlement (CE) n° 852/2004 demande des procédures contre les organismes nuisibles. Après le traitement, notre attestation et le relevé des pièges rejoignent vos documents d’hygiène.' },
        { t: 'Entrepôts de Pariest', x: 'Un carton qui arrive, un autre qui repart : l’insecte peut suivre. Inspection des zones de stockage de denrées ou de textiles, traitement des sols et des joints, sur devis.' },
        { t: 'Hôtellerie', x: 'Couvertures de laine, moquettes, rideaux : la chambre touchée est contrôlée avec ses voisines et avec la lingerie, puis traitée à la vapeur sèche entre deux clients.' },
      ],
    },
    prevention: {
      titre: 'Garder ses réserves étanches : cinq habitudes après les mites',
      items: [
        { t: 'Un récipient, une denrée', x: 'Verre ou plastique épais, couvercle à joint. Ce qui arrive infesté reste enfermé avec lui-même et ne gagne pas l’étagère.' },
        { t: 'Moins de réserves, mieux connues', x: 'Regroupez les denrées sèches dans un seul meuble. Quatre cachettes réparties dans l’appartement se surveillent mal ; une seule se vérifie en quelques minutes.' },
        { t: 'Les lainages propres avant l’été', x: 'La transpiration attire les larves. Lavez, séchez complètement, puis rangez en housse fermée. Une pièce mise de côté sale met en danger toutes ses voisines.' },
        { t: 'Un tour derrière les meubles', x: 'Passez l’aspirateur sous le lit, le canapé et le bord des tapis à chaque changement de saison. Ces zones calmes relient les pièces entre elles.' },
        { t: 'Un sas pour l’occasion', x: 'Vêtement chiné, fauteuil donné, sac de graines entamé : on contrôle et l’on nettoie avant de ranger, jamais après.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Lognes (77185) : stopper l’écoulement dès maintenant',
      paras: [
        'Des larves dans le lait en poudre, une réserve de magasin où les papillons se multiplient, un tapis de famille qui perd ses fibres : l’**urgence** est de fermer la source, puis d’appeler. Nous intervenons tous les jours, soirées et fins de semaine comprises, sans majoration.',
        'Un message WhatsApp avec photo, ou un appel au **07 68 07 72 19**. Votre **exterminateur de mites** à Lognes identifie l’espèce, vous dit quel sac sortir en premier et vous donne un prix.',
      ],
    },
    mairieNote: 'La **mairie de Lognes** n’a pas à traiter les mites d’un logement privé. Adressez-vous à votre **bailleur** ou à votre **syndic**, par écrit. La commune redevient un interlocuteur utile si un logement à l’abandon ou insalubre entretient des nuisibles dans tout un immeuble.',
  },
}

export default fiche
