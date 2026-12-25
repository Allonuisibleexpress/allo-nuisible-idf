// Mites à Maurepas (25/12/2026). Angle : le mauvais repas. Le nom de la ville veut dire « mauvaise pâture » : contre les mites, on supprime la table, on ne court pas après les convives.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/maurepas.txt, infos.py et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78383', 'Maurepas')
const INSEE = { label: 'Insee, dossier complet, Maurepas (78383) : logements par type, taille et époque, ancienneté d’emménagement, hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78383' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Maurepas, « mauvais repas » : le nom désignait une pâture où les bêtes trouvaient peu à manger. C’est exactement ce qu’il faut servir aux mites. Chez vous, elles ont table ouverte dans un paquet de farine ou dans un col de laine. Nous trouvons le plat, nous débarrassons la table, puis nous traitons la pièce.',
  societe: {
    titre: 'Société de désinsectisation à Maurepas (78310) : servir aux mites un mauvais repas',
    paras: [
      'D’après Wikipédia, le nom de la ville vient de l’ancien français et signifie « **mauvaise pâture** ». L’étymologie donne une ligne de conduite. Un papillon que l’on chasse à la main revient avec ses semblables ; une larve privée de nourriture ne deviendra jamais papillon. Toute notre intervention vise donc l’assiette, pas le convive.',
      'Deux menus existent. La **mite alimentaire** vit de farine, de semoule, de fruits secs, de chocolat ou de croquettes. La **mite des vêtements** se régale de laine, de soie, de plumes, de feutre et de cuir. Ce qui rassasie l’une laisse l’autre indifférente. Notre **société de désinsectisation** commence par savoir laquelle s’est invitée, car vider le garde-manger ne sauvera pas un pull, et laver les pulls ne sauvera pas le riz.',
      'Depuis **Saint-Maurice**, nos techniciens **Certibiocide** rejoignent Maurepas par l’A86 et la N 10, sept jours sur sept, au même prix le soir et le week-end. D’autres insectes préfèrent un repas de sang : ils ont leur page, [punaises de lit à Maurepas](/punaises-de-lit/maurepas). Et si l’on a rongé l’emballage au lieu de le tapisser de soie, consultez la [dératisation à Maurepas](/deratisation/maurepas).',
    ],
  },
  chiffres: [
    { valeur: '60,7 %', texte: 'des résidences principales de la ville ont été bâties entre 1971 et 1990 : des placards et des combles qui ont déjà plusieurs décennies de réserves derrière eux.', source: INSEE },
    { valeur: '32,5 %', texte: 'des logements occupés à l’année comptent cinq pièces ou plus : plus de rangements, donc plus de tables possibles.', source: INSEE },
    { valeur: '0 gramme', texte: 'de laine mangé par la mite des vêtements adulte : elle ne se nourrit pas, ses larves le font pour elle.', source: WIKI_TINEOLA },
    { valeur: '25 jours', texte: 'suffisent parfois à la mite de cuisine, bien au chaud et bien nourrie, pour passer de l’œuf au papillon.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Maurepas : où la table est mise, du vieux village aux Friches',
    intro: 'Petit village agricole jusqu’à la fin des années 1960, Maurepas s’est bâtie en une vingtaine d’années autour de pavillons mitoyens, de petits immeubles, de sentes et d’un centre piétonnier. Cinq secteurs, cinq façons de nourrir des mites sans le vouloir.',
    zones: [
      {
        nom: 'Le vieux village, au pied du donjon',
        texte: 'Le **donjon** en ruine domine des champs et quelques maisons anciennes. Dans ce type de bâti, les combles, la cave et les placards muraux s’additionnent. Un coffre de famille y conserve parfois des draps de laine, un édredon ou un tapis roulé. Pour la larve de la mite des vêtements, c’est un banquet : obscurité, calme, **plumes** et fibres animales. Nous examinons ces pièces de réserve avant même la penderie du quotidien.',
        photo: photoVille('maurepas', 'donjon.jpg', 'Le donjon cylindrique en ruine de Maurepas, à côté d’une ferme et d’un pré', 'Le **donjon de Maurepas** : dans les maisons anciennes, un coffre d’édredons et de tapis peut nourrir des mites pendant des années.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Donjon_de_Maurepas_20.jpg'),
      },
      {
        nom: 'Les Friches et leurs cages d’escalier rondes',
        texte: 'Construit en **1982 et 1983**, le quartier se reconnaît à ses volumes arrondis. En appartement, le repas de la mite alimentaire se prend dans le placard haut, près de la chaleur du four, et le couvert est dressé chez le voisin aussi si une gaine relie les cuisines. Avant de soupçonner qui que ce soit, videz vos propres étagères sur la table. Des larves chez vous désignent votre cuisine ; des adultes seuls laissent la question ouverte. Si plusieurs logements sont concernés, le bailleur a tout intérêt à faire traiter la cage entière.',
        photo: photoVille('maurepas', 'friches.jpg', 'Façades claires et ocre aux tours d’escalier arrondies dans le quartier des Friches à Maurepas', 'Les **Friches** : en immeuble, on inspecte d’abord ses propres étagères, puis on en parle sur le palier.', 'Johann.d', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:WKPDJDA03.JPG'),
      },
      {
        nom: 'Le centre piétonnier et la médiathèque',
        texte: 'Commerces et artisans occupent le centre-ville. Noix, lentilles, muesli : un achat sec peut contenir des œufs avant de passer en caisse. Le risque ne tient pas à la boutique, il tient au **trajet jusqu’au bocal**. Un sachet posé « pour ce soir » sur une étagère y reste parfois jusqu’à l’hiver. Dans les logements du centre, nous regardons les rebords, le dessus des meubles hauts et le panier à pain, trois tables d’appoint que l’on oublie.',
        photo: photoVille('maurepas', 'mediatheque.jpg', 'La façade vitrée et boisée de la médiathèque de Maurepas', 'La **médiathèque de Maurepas**, au centre-ville : un sachet acheté en vrac ne protège rien tant qu’il n’est pas en bocal.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Maurepas_78_M%C3%A9diath%C3%A8que.jpg'),
      },
      {
        nom: 'Les pavillons mitoyens et les sentes',
        texte: 'C’est l’un des visages de la ville nouvelle : une maison accolée, un jardin, parfois un garage. Ici, les mites peuvent dîner **hors de la cuisine**. Croquettes près de la porte, graines pour les mésanges dans l’abri, paquet de semences entamé : la mite des denrées ne lit pas les étiquettes. Un mur mitoyen n’empêche pas de se parler : prévenez le voisin, sans accuser, et comparez ce que chacun a vu. Deux traitements le même jour valent mieux que deux traitements qui se courent après.',
      },
      {
        nom: 'La Villeneuve et les lisières boisées',
        texte: 'Au nord, l’ancien hameau de la **Villeneuve** touche les bois et les champs. Les oiseaux y trouvent des avancées de toit à leur goût. Un nid qu’ils ont quitté reste garni de plumes, et ces plumes sont au menu des larves de mites. Si vos lainages s’abîment dans une chambre sous le toit, regardez au-dessus de l’armoire autant que dedans. Le nid occupé, lui, se laisse tranquille jusqu’au départ des petits. Pendant ce temps, on peut déjà mettre les lainages à l’abri dans des housses fermées et passer l’aspirateur le long du mur.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Maurepas : dis-moi ce que tu manges, je te dirai qui tu es',
    intro: 'Le menu trahit l’insecte aussi sûrement que ses ailes. Rapprochez l’endroit où vous l’avez vu, ce qui s’y trouve à manger, et ces quatre photos. En cas d’hésitation, photographiez l’insecte et le plat : les deux ensemble lèvent le doute, et le traitement commence du bon côté.',
    items: [
      {
        nom: 'Au menu : semoule, noix, chocolat',
        texte: 'La **mite alimentaire**, ou pyrale des fruits secs, porte une robe en deux parties, **grise à la base des ailes, cuivrée vers le bout**. Elle ne touche pas au plat : elle le choisit pour ses petits. Elle y dépose de **100 à 300 œufs**. Quelques jours plus tard, parfois deux semaines, de minuscules chenilles commencent à manger et à filer.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : une aile grise puis cuivrée, et une préférence marquée pour les provisions sèches.' },
      },
      {
        nom: 'Fin de repas sur l’étagère',
        texte: 'Un papillon mort, des miettes soudées, une toile légère tendue entre deux biscuits : le repas est fini, la larve est partie. Elle mesure alors **12 à 14 mm**, tire du blanc sale au rose, et grimpe vers l’angle du mur et du plafond pour fabriquer son cocon. Cherchez donc à deux hauteurs, le paquet en bas, le cocon en haut.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** sur un support clair : le signe probable d’un repas pris dans la pièce, ou juste à côté.' },
      },
      {
        nom: 'Au menu : laine, soie, plume',
        texte: 'Fine, dorée, **longue de 7 à 10 mm**, la **mite des vêtements** ne vole guère quand on allume : elle court se mettre à l’ombre. L’adulte jeûne jusqu’à la fin de sa vie. Le coupable du trou, c’est sa larve blanc crème, qui passe **d’un mois à deux ans** à grignoter avant de se transformer.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** adulte ne mange plus : elle cherche seulement une laine tranquille pour y pondre.' },
      },
      {
        nom: 'Les restes dans l’assiette',
        texte: 'Un tricot mangé garde des restes : bords de trous irréguliers, **crottes teintées** par le fil, tubes de soie sous le col. La larve apprécie un tissu qui porte des traces de **transpiration**, comme on apprécie un plat assaisonné. D’autres restes, des mues hérissées de poils et sans soie, appartiennent à la larve de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage entamé** : les crottes prennent la couleur du tissu dont la larve s’est nourrie.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui nourrit les mites dans un logement maurepasien',
    paras: [
      '**Le plat principal** est rarement caché. C’est le paquet de semoule que l’on rouvre pour un taboulé, le muesli de l’été dernier, la réserve de croquettes. Il nourrit une première génération, puis une autre. Tant que ce plat reste servi, écraser les papillons du salon ne change rien, et l’université du Kentucky insiste sur ce point : on doit trouver l’aliment infesté et s’en défaire.',
      '**Les amuse-bouches** relancent l’appétit après un premier tri. Une tisane, un reste de cacao, trois noix dans une coupe, un épi décoratif, des grains tombés derrière le tiroir. Leur quantité paraît dérisoire à un adulte, pas à une chenille d’un centimètre. Voilà une cause banale de retour, et l’une des moins soupçonnées. Nous finissons donc chaque traitement par une question toute simple : qu’est-ce qui se mange encore dans cette pièce, en dehors du placard ?',
      '**Le garde-manger de laine** se remplit avec les années. À Maurepas, 46,5 % des ménages occupent leur logement depuis dix ans ou plus, et près d’un sur trois dispose d’au moins cinq pièces (Insee, 2023). Si votre maison a de la place, elle a peut-être un coin où un manteau attend, où un tapis roulé dort. Rien de grave, à condition que ces textiles soient **propres et enfermés**. S’ils ne le sont pas, un traitement de la seule penderie laissera le garde-manger intact, et les papillons dorés reviendront.',
      '**La température de service** compte aussi. Il faut environ **20 °C** pour que la mite alimentaire paraisse à l’état de papillon : un séjour chauffé convient en toute saison. Les larves de la mite des vêtements préfèrent encore plus chaud, autour de **28 °C**. Un placard adossé à un radiateur ou à une chaudière mérite donc un contrôle prioritaire, même s’il paraît impeccable.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Maurepas (78310) : débarrasser la table en quatre services',
    etapes: [
      { t: 'La carte', x: 'Papillon, larve ou trou : envoyez ce que vous avez. Nous lisons le menu de l’insecte et vous donnons un prix, **à partir de 120 € TTC** pour une pièce. Une maison de cinq pièces ou une réserve de magasin font l’objet d’un devis sans frais ([le détail des prix](/tarifs/mites)).' },
      { t: 'Le plat', x: 'Chez vous, le technicien ouvre, renverse, éclaire. Farines, boîtes à thé, sacs du garage, coffres, dessous de tapis : tout ce qui se mange est passé en revue. Il montre l’aliment ou le textile en cause, et vous décidez ensemble de son sort.' },
      { t: 'Le nettoyage', x: 'La table est débarrassée, puis nettoyée. **Aspiration** des miettes, des soies et des cocons, **vapeur sèche** sur les meubles et les tapis qui s’y prêtent, **froid** pour les pièces fragiles, **insecticide localisé** dans les fentes si des larves s’y sont dispersées. Vos aliments, vos vêtements et vos matelas restent à l’écart du produit.' },
      { t: 'L’addition et le suivi', x: 'Le montant est celui annoncé. Vous gardez une attestation, un **piège à phéromones** qui signale les mâles encore présents, et une **garantie d’un an** : le technicien repasse si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Maurepas (78310) : cinq situations types, cinq tables à débarrasser',
    cas: [
      { t: 'Le goûter dans le tiroir du bureau', x: 'Situation type : une chambre d’adolescent, des papillons gris et cuivre, une cuisine sans histoire. Un paquet de biscuits et des noix sont au fond d’un tiroir. Le foyer est minuscule, mais il est là, à deux pièces de l’endroit que l’on surveillait. On retire, on aspire les coulisses, on traite les fentes du meuble, et la règle change : plus de provisions hors de la cuisine sans boîte fermée.' },
      { t: 'Le pavillon où le chien mange au garage', x: 'La gamelle, le sac ouvert, les miettes sous l’étagère : trois couverts au même endroit. Dans ce cas imaginé, les larves montent déjà sur le mur du garage. La réserve part, le local est aspiré puis traité, et la cuisine voisine est contrôlée par sécurité.' },
      { t: 'L’édredon du coffre', x: 'Une maison ancienne, un coffre, un édredon de plumes dont l’enveloppe laisse passer un filet de poussière. Des mites dorées sortent à l’ouverture. L’édredon est examiné, isolé, et la famille choisit entre une remise en état et une séparation. Le coffre et le parquet sont traités.' },
      { t: 'Le voisin de sente', x: 'Deux maisons accolées, deux cuisines, des papillons dans les deux. Qui a commencé ? Peu importe, dans ce scénario : on visite les deux le même jour, on trouve une semoule d’un côté, une décoration de blé de l’autre, et l’on supprime les deux tables à la fois.' },
      { t: 'La chambre d’hôtel et son tapis', x: 'Un client signale des bords mangés sous le bureau. Le sol y est rarement aspiré, car le meuble est fixe. Nous le déplaçons, traitons la bordure à la vapeur sèche, vérifions les chambres contiguës et la lingerie. L’hôtel reçoit un devis, puis une attestation par chambre traitée.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Maurepas : qui règle l’addition, propriétaire ou locataire ?',
    paras: [
      'Six ménages sur dix possèdent leur logement à Maurepas (60,3 % en 2023, selon l’Insee). Pour eux, la question est vite réglée : le propriétaire occupant commande et paie le **traitement**, dans sa maison comme dans son appartement.',
      'Pour un **locataire**, tout dépend de qui a mis la table. Des denrées ou des lainages personnels infestés restent à sa charge. En revanche, la loi du 6 juillet 1989, article 6, impose au bailleur de louer un logement décent, exempt d’espèces nuisibles et parasites. Une infestation constatée à l’entrée dans les lieux se signale sans délai, par écrit, avec des photos datées.',
      'Dans un immeuble, le **syndic** prend en main ce qui concerne la toiture, les caves et les locaux partagés, et la désinsectisation de ces parties fait partie des charges que le bailleur peut récupérer. Notre article [qui doit payer quand il y a des nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) passe en revue les cas les plus discutés.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-mites à Maurepas ?', a: 'Le tarif commence à **120 € TTC** pour une pièce, que l’on parle d’un garde-manger ou d’un dressing. Pour une grande maison ou un commerce, le devis est gratuit et tient compte du nombre de réserves ([prix détaillés](/tarifs/mites)).' },
    { q: 'Peut-on affamer des mites en laissant un placard vide ?', a: 'En partie seulement. Sans nourriture, une jeune larve n’ira pas loin, mais un **cocon** n’a plus besoin de manger : il donnera un papillon quand même. Un placard vide doit donc être aspiré et ses fentes traitées avant d’être regarni.' },
    { q: 'Mon pavillon mitoyen partage un mur avec une maison infestée : que risquer ?', a: 'La mite alimentaire vole et peut entrer par une fenêtre ouverte. Elle ne s’installera que si elle trouve à manger. Mettez vos denrées en bocaux, contrôlez le garage et proposez à votre voisin un traitement le même jour si vous trouvez des larves des deux côtés.' },
    { q: 'Je nourris les oiseaux de mon jardin près du bois : comment ranger les graines ?', a: 'Dans un récipient rigide à couvercle étanche, en petite quantité, et loin de la cuisine. Un sac neuf de taille modeste peut passer **quatre jours au congélateur à −18 °C** avant d’être versé, durée conseillée par l’université du Kentucky.' },
    { q: 'Les immeubles des Friches ont-ils plus de mites que les maisons ?', a: 'Rien ne permet de l’affirmer. Ce sont les réserves qui font les mites, pas la forme du bâtiment. En appartement, le voisinage est plus proche ; en maison, les cachettes sont plus dispersées. La recherche change, le principe non.' },
    { q: 'Mon grenier contient un nid vide : dois-je m’en occuper moi-même ?', a: 'Oui si l’accès est facile et si aucun oiseau ne l’occupe : enfermez-le dans un sac, puis aspirez les plumes autour. Sinon, signalez-le au technicien, qui le vérifiera pendant l’inspection avec les textiles rangés à côté.' },
    { q: 'Quels aliments vérifier en premier quand on a peu de temps ?', a: 'Ceux qui sont ouverts, secs et anciens : farine complète, semoule, noix, muesli, chocolat, croquettes. Passez ensuite aux tisanes, épices et légumes secs. Les conserves et les bocaux à joint peuvent attendre.' },
    { q: 'Que valent les cocons aperçus dans l’angle du plafond ?', a: 'Ils prouvent que des larves ont fini de se nourrir. Aspirez-les plutôt que de les gratter, et regardez aussi derrière les tringles et les cadres. Puis cherchez le paquet : sans lui, l’angle se regarnira.' },
    { q: 'Pourquoi le col de mon costume est-il plus mangé que le reste ?', a: 'Parce qu’il a gardé des traces de peau et de sueur, que les larves recherchent. Il offre aussi un pli sombre. Un costume se range **nettoyé**, dans une housse fermée, même s’il n’a servi qu’une fois.' },
    { q: 'Les mites des vêtements mangent-elles le coton ?', a: 'Leurs larves vivent de matières animales : laine, soie, fourrure, plume, feutre, cuir. Un tee-shirt de coton troué vient en général d’un frottement. Un mélange laine et coton, en revanche, peut être attaqué.' },
    { q: 'Peut-on sauver un tapis de laine infesté ?', a: 'Oui, si la trame tient encore. On l’aspire sur ses deux faces, puis on choisit la vapeur sèche ou le froid selon sa fibre et sa teinture. Le sol en dessous reçoit son propre traitement. Quand la trame est coupée, nous vous le disons, car un traitement ne reconstitue pas un tapis : il arrête les larves, il ne rend pas la laine déjà mangée.' },
    { q: 'Comment préparer un pull pour le congélateur ?', a: 'Propre si possible, plié sans le tasser, dans un sac étanche. Comptez **deux semaines au moins, entre −18 et −20 °C**, comme le recommande English Heritage pour les textiles de collection. Attendez qu’il soit revenu à température avant de l’ouvrir.' },
    { q: 'Que penser des pièges vendus contre les mites alimentaires ?', a: 'Ils attirent des mâles, d’une espèce précise, et laissent femelles et larves poursuivre leur repas. Nous en posons aussi, mais **après** le traitement et pour une seule raison : vérifier que les captures cessent.' },
    { q: 'Puis-je remettre des boules antimites dans mon coffre ?', a: 'Pas celles au paradichlorobenzène, dont l’usage biocide est interdit dans l’Union européenne depuis 2008. Quant au cèdre, l’université du Kentucky le juge rarement efficace. Un coffre vidé, aspiré, puis rempli de textiles propres vaut mieux.' },
    { q: 'Manger par erreur une larve rend-il malade ?', a: 'La mite alimentaire n’est pas connue pour transmettre de maladie. Le produit doit tout de même être jeté, car il contient soies et déjections. En cas de trouble ou d’allergie, adressez-vous à un médecin ou à un pharmacien.' },
    { q: 'Le traitement laisse-t-il une odeur ou un produit dans la cuisine ?', a: 'L’aspiration et la vapeur sèche n’en laissent pas. Un insecticide éventuel est limité aux fentes, jamais posé sur les tablettes où l’on range la nourriture. Le technicien vous précise quand réutiliser le meuble.' },
    { q: 'Au bout de combien de temps sait-on que c’est fini ?', a: 'Quand le piège reste vide semaine après semaine et qu’aucune larve ne se montre. Le cycle typique de la mite alimentaire dure environ cinquante jours : laissez passer ce délai avant de conclure.' },
    { q: 'Traitez-vous les commerces de la zone PariWest ?', a: 'Oui, sur devis, avant l’ouverture ou après la fermeture. Alimentation, textile, literie, animalerie : chaque rayon a son menu et sa méthode. Une attestation est remise au responsable du site ([interventions pour les professionnels](/professionnels)).' },
    { q: 'Intervenez-vous aussi à côté de Maurepas ?', a: 'Oui, notamment pour les [mites à Élancourt](/mites/elancourt), commune limitrophe. Pour connaître la méthode et trouver une autre ville d’Île-de-France, ouvrez la page [service mites](/services/mites).' },
    { q: 'Que dire au téléphone pour gagner du temps ?', a: 'Ce que mange l’insecte, à votre avis. « Il sort du riz » ou « mon tapis est troué » oriente mieux que « j’ai des papillons ». Ajoutez une photo sur WhatsApp, ou appelez le **07 68 07 72 19** : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Maurepas (Yvelines)', 'toponymie, quartiers, Friches, urbanisation, PariWest'),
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
      titre: 'Se débarrasser des mites à Maurepas (78310) : le menu en 7 lignes',
      points: [
        '**Deux convives** : l’un mange du sec, l’autre de la laine, jamais l’inverse.',
        '**Seules les larves mangent** : c’est leur assiette qu’il faut retirer.',
        '**Les tables d’appoint** : garage, tisanes, coffre, nid sous le toit.',
        '**Le traitement** : aspiration, vapeur sèche, froid, insecticide dans les fentes.',
        '**L’addition** : dès 120 € TTC une pièce, devis gratuit au-delà ([prix](/tarifs/mites)).',
        '**Le service** : urgence comprise, 7j/7, sans majoration en soirée.',
        '**Le suivi** : garantie d’un an et piège de contrôle.',
      ],
    },
    barometre: 'Aucun chiffre de cette page n’est lancé au hasard : la liste des sources se trouve plus bas. Pour rester à table un moment, voici [d’où viennent les mites de cuisine](/blog/mites-alimentaires-cuisine) et [ce qui attire les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute sur le convive ? Notre page [identifier un nuisible](/identifier-nuisible) aide à mettre un nom sur une petite bête, et ce [tableau des 7 différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) départage les deux mites.',
    methodes: {
      titre: 'Élimination des mites à Maurepas : comment on retire chaque couvert',
      intro: 'Il n’existe pas de recette unique. Un buffet en bois, un tapis d’Orient et un sac de couchage en duvet demandent chacun leur cuisson, ou leur glaçon. Le technicien vous présente les options, vous explique celle qu’il retient et les précautions qui vont avec, puis il commence.',
      items: [
        { t: 'Aspirer les miettes et le reste', x: 'Grains, œufs, fils, cocons : tout ce qui nourrit ou abrite part dans le sac, que nous fermons et sortons. C’est la seule étape présente dans tous nos traitements.' },
        { t: 'Cuire à la vapeur sèche', x: 'Une chaleur vive appliquée lentement sur une tablette, un joint, un tapis résistant. Elle n’apporte aucun produit et n’a pas d’effet prolongé.' },
        { t: 'Garder au froid', x: 'Pour la soie, le duvet, la fourrure. Une housse étanche, deux semaines au minimum, et surtout pas d’ouverture en cours de route.' },
        { t: 'Assaisonner les fentes, elles seules', x: 'Un insecticide à usage professionnel, appliqué par un titulaire du Certibiocide là où la larve se retire. Ni sur le plan de travail, ni sur le linge.' },
        { t: 'Compter les retardataires', x: 'Le piège à phéromones attire les mâles qui volent encore. Il sert à savoir si la table est vraiment vide, pas à la vider.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi inviter notre société de désinsectisation à Maurepas',
      items: [
        { t: 'Nous cherchons le plat', x: 'La source d’abord, le produit ensuite, et seulement s’il est utile.' },
        { t: 'Nous annonçons l’addition', x: 'Dès 120 € TTC, avant le déplacement, sans supplément pour un dimanche.' },
        { t: 'Nous visitons les grandes maisons', x: 'Cinq pièces, un garage, un grenier : le parcours est organisé pour ne sauter aucune réserve.' },
        { t: 'Nous ménageons vos affaires', x: 'Un tapis ancien n’est ni une moquette, ni un paillasson. Chaque matière a son traitement.' },
        { t: 'Nous passons inaperçus', x: 'Dans une sente où tout le monde se croise, un véhicule banalisé peut être demandé.' },
        { t: 'Nous laissons un écrit', x: 'Attestation, conseils adaptés à vos placards et garantie valable un an.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Maurepas : commencer à débarrasser',
      faire: [
        'Vérifier ce qui est **ouvert, sec et ancien** avant tout le reste.',
        'Fermer les aliments **sains** dans des boîtes rigides.',
        'Emballer les restes infestés et les **sortir** le soir même.',
        'Retourner les **tapis** et photographier leurs bords.',
        'Rassembler au même endroit ce qui vient des **coffres** et du grenier.',
      ],
      eviter: [
        'Laisser une **coupe de noix** ou un bouquet d’épis en décoration.',
        'Vaporiser un insecticide sur la **table** ou les plans de travail.',
        'Recoudre un pull troué sans l’avoir **soigné**.',
        'Balayer les larves : l’**aspirateur** les retient, le balai les éparpille.',
        'Remplir le placard « en attendant » de **courses neuves**.',
      ],
      note: 'Votre lainage est mangé, mais vous ne voyez ni fil ni papillon ? Un autre gourmand est possible : [l’anthrène et sa larve velue](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'L’addition d’un traitement contre les mites à Maurepas se lit simplement : une espèce ou deux, une pièce ou plusieurs, des textiles à soigner à part ou non. Une photo suffit pour l’établir.',
    garantie: {
      titre: 'Mites de retour à Maurepas ? La garantie d’un an repasse à table',
      paras: [
        'Après le traitement, un papillon attardé peut encore sortir d’un cocon ancien. Il ne trouve plus rien pour sa descendance et l’histoire s’arrête là. Laissez le piège en place, il vous le confirmera.',
        'Si de nouvelles larves apparaissent, c’est qu’un plat est resté servi quelque part. La garantie couvre **douze mois** : nous revenons le chercher et renouvelons le traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et restaurants de Maurepas : des mites à la carte',
      intro: 'Le centre piétonnier, la zone PariWest au sud-est et trois hôtels totalisant 233 chambres (Insee) composent une clientèle professionnelle variée. Chaque site reçoit un devis et un compte rendu.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Contrôle des réserves sèches avec le cuisinier, mise à l’écart des sacs douteux, traitement des fentes sans contact avec les denrées. L’obligation d’hygiène découle du règlement (CE) n° 852/2004.' },
        { t: 'Magasins de la zone commerciale', x: 'Rayon animalerie, literie, textile : nous cherchons le lot de départ, puis nous protégeons les autres.' },
        { t: 'Hôtels', x: 'Bordures de moquette, plaids, oreillers de plumes. Le passage se cale sur le planning des chambres, étage par étage.' },
        { t: 'Conservatoire, salles de spectacle, associations', x: 'Costumes, tapis de scène, feutres d’instruments : un tri par matière, puis le froid ou la vapeur selon la fragilité.' },
      ],
    },
    prevention: {
      titre: 'Rester une mauvaise pâture : cinq habitudes anti-mites à Maurepas',
      items: [
        { t: 'Servir petit', x: 'Un demi-kilo de semoule fini en quelques semaines vaut mieux que deux kilos qui attendent.' },
        { t: 'Couvrir les plats', x: 'Verre, métal, joint : ce qui ferme mal ne protège pas, même sur l’étagère du haut.' },
        { t: 'Desservir', x: 'Miettes au fond du tiroir, croquettes sous la gamelle : un coup d’aspirateur après chaque vidage.' },
        { t: 'Laver avant de coucher la laine', x: 'Un vêtement propre et enfermé pour l’été n’a plus de goût.' },
        { t: 'Rouvrir les coffres', x: 'Une fois par saison, faites entrer la lumière, secouez les plis, refermez.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Maurepas (78310) : une réponse chaque jour de la semaine',
      paras: [
        'Un repas de famille compromis par des larves, un tapis précieux qui se défait, une cuisine professionnelle à remettre en service : pour vous, l’**urgence** est réelle, et nous répondons en soirée, le week-end et les jours fériés sans changer le tarif.',
        'Écrivez sur WhatsApp ou composez le **07 68 07 72 19**. L’**exterminateur** au bout du fil vous dit quoi jeter, quoi garder, et fixe un passage à Maurepas.',
      ],
    },
    mairieNote: 'Un problème de mites à domicile n’est pas du ressort de la **mairie** de Maurepas. C’est à l’**occupant**, au **bailleur** ou au **syndic** d’agir selon l’origine. Contactez les services municipaux seulement si un logement insalubre ou un local à l’abandon met tout un immeuble en difficulté.',
  },
}

export default fiche
