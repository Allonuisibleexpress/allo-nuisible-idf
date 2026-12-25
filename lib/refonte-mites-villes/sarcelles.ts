// Mites à Sarcelles (25/12/2026). Angle : le jumeau. Dans la ville où des milliers d’appartements ont été bâtis d’un même élan, on cherche ce qui se ressemble : le paquet acheté en double, le pull voisin, le placard identique de l’étage du dessus ; et au village, la maison qui ne ressemble à aucune autre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sarcelles.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95585', 'Sarcelles')
const INSEE = { label: 'Insee, comparateur de territoires, Sarcelles (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95585' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un paquet de farine est infesté ? Regardez son jumeau, acheté le même jour. Un pull est troué ? Regardez celui qui le touche. À Sarcelles, où des milliers de logements sont nés sur les mêmes plans, nous cherchons les mites par ressemblance : ce qui a servi une fois de cachette sert de modèle pour trouver la suivante.',
  societe: {
    titre: 'Société de désinsectisation à Sarcelles (95200) : trouver le jumeau du foyer de mites',
    paras: [
      'Quand on découvre des **mites**, on règle leur compte à l’endroit où on les a vues, puis on souffle. C’est là que l’infestation se rattrape. La denrée jetée avait une sœur au fond du placard, le gilet lavé pendait contre une veste de la même laine. Notre **société de désinsectisation** applique une règle simple : un foyer trouvé oblige à chercher **son double**. C’est moins spectaculaire qu’un nuage de produit, et bien plus utile.',
      'La ville invite à ce raisonnement. Sur **8,42 km²** et pour **59 173 habitants** (Insee), Sarcelles réunit deux mondes. D’un côté, le grand ensemble de **Lochères**, bâti de 1955 à 1976, avec ses appartements qui se répètent d’un escalier à l’autre. De l’autre, le **village**, au bord du Petit Rosne, où chaque maison a été agrandie, percée, réparée à sa façon. Dans le premier, l’expérience d’un logement éclaire le suivant. Dans le second, il faut repartir de zéro.',
      'Nos techniciens **Certibiocide** viennent de **Saint-Maurice** par l’A86 et l’A1, tous les jours, sans facturer davantage le soir ou le week-end. Si l’insecte que vous avez vu ne vole pas et vous pique la nuit, notre page [punaises de lit à Sarcelles](/punaises-de-lit/sarcelles) vous conviendra mieux ; si ce sont vos sacs de riz qui sont percés à coups de dents, voyez la [dératisation à Sarcelles](/deratisation/sarcelles).',
    ],
  },
  chiffres: [
    { valeur: '12 368', texte: 'logements dans le grand ensemble de Lochères, construit de 1955 à 1976 : des cuisines jumelles, empilées et accolées.', source: wiki('Sarcelles', 'Lochères') },
    { valeur: '59 173', texte: 'habitants à Sarcelles sur 8,42 km², soit 7 028 par km² : entre deux cuisines, il n’y a parfois qu’une dalle ou une cloison.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'pour le cycle de la mite alimentaire, avec une durée typique de 50 : deux paquets contaminés ensemble ne se révèlent pas toujours en même temps.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'environ, la chaleur que préfèrent les larves de la mite des vêtements. Une étagère près d’une colonne de chauffage s’en approche.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Sarcelles : logements en série, maisons sans pareilles',
    intro: 'Pour chaque secteur, une question : peut-on s’appuyer sur ce que l’on a vu ailleurs, ou faut-il tout redécouvrir ? La réponse change la durée de l’inspection, pas le sérieux du traitement.',
    zones: [
      {
        nom: 'Lochères et la place de France, l’appartement qui se répète',
        texte: 'Wikipédia y compte **dix sous-quartiers**, des Sablons-Saint-Paul aux Flanades. Dans un même bâtiment, l’évier, le placard et la gaine tombent au même endroit d’un étage à l’autre. Si une larve a trouvé un angle à son goût chez vous, le même angle existe au-dessus et au-dessous. Voilà pourquoi un voisin prévenu gagne du temps : on peut lui dire **où regarder**, pas seulement de se méfier. Chez vous, commencez par les réserves de semoule, de riz et de légumes secs.',
        photo: photoVille('sarcelles', 'place-france.jpg', 'Sculpture de la place de France à Sarcelles, entourée d’immeubles, sous la pluie', 'La **place de France**, à Lochères : dans des immeubles aux plans répétés, la cachette des mites d’un logement aide à inspecter le suivant.', 'Luc Bentz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Place_de_France_%C3%A0_Sarcelles_en_f%C3%A9vrier_2009.JPG'),
      },
      {
        nom: 'Le village, la maison qui ne ressemble à aucune autre',
        texte: 'Rue étroite, enduits, persiennes, soubassements de moellons : l’habitat bas du **XIXe siècle** s’est transformé maison par maison. Un placard muré ici, une trappe là, une cave qui passe sous la voisine. Aucun modèle ne tient. Nous demandons alors à l’occupant de nous guider, car lui seul connaît le réduit derrière l’escalier ou la malle du grenier. La **mite des vêtements** aime ces lieux où dort un tapis, une couverture, une boîte à chapeaux.',
        photo: photoVille('sarcelles', 'rue-des-pilliers.jpg', 'Rue étroite du village de Sarcelles, maisons crépies aux persiennes vert pâle et trottoirs pavés', 'La **rue des Pilliers**, au village : chaque maison ancienne a ses propres recoins, à visiter avec celui qui l’habite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pilliers_-_Sarcelles_(FR95)_-_2023-11-19_-_1.jpg'),
      },
      {
        nom: 'Chauffour et les Chardonnerettes, deux cuisines pour une maison',
        texte: 'Au nord, les pavillons offrent de la place, et la place crée des doubles : un second réfrigérateur, un second placard, une étagère de secours au garage. Le **stock du garage** est le frère oublié de celui de la cuisine. Il contient les paquets de réserve, les croquettes, les graines du jardin. Quand la **mite alimentaire** réapparaît malgré un placard irréprochable, nous descendons voir l’autre. Deux inventaires, faits le même jour, valent mieux qu’un seul recommencé trois fois.',
        photo: photoVille('sarcelles', 'chauffour.jpg', 'Carte postale ancienne : chemin de terre et petit pont de pierre entre des haies à Chauffour, Sarcelles', '**Chauffour** autrefois : dans les pavillons du nord de la ville, la réserve du garage se contrôle en même temps que la cuisine.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Sarcelles.Chauffour.jpg'),
      },
      {
        nom: 'Le Mont-de-Gif et le Haut-du-Roi, la chambre et son grenier',
        texte: 'À l’est, d’autres maisons, d’autres couples de pièces : la chambre et les **combles** juste au-dessus. Les larves de la mite des vêtements mangent la laine de l’armoire, mais aussi les **plumes** d’un nid vide sous les tuiles. Trouver des trous en bas sans foyer en bas, c’est une invitation à lever la tête. Tant qu’il est occupé, un nid ne se dérange pas ; une fois abandonné, il se retire et l’emplacement s’aspire.',
        photo: photoVille('sarcelles', 'haut-du-roi-etang.jpg', 'Carte postale ancienne : rochers et grands arbres au bord de l’étang du Haut-du-Roi à Sarcelles', 'L’**étang du Haut-du-Roi** sur une carte ancienne : dans les maisons, un nid vide sous le toit peut nourrir les mites de l’armoire.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Sarcelles.Haut_du_Roi.Etang.jpg'),
      },
      {
        nom: 'Les commerces, de l’ancienne nationale aux galeries',
        texte: 'Une carte ancienne montre déjà des boutiques près du petit pont du Rosne. Aujourd’hui, les immeubles de la place de France ont leurs **galeries commerciales**. Dans une réserve, tout est en série : dix sacs du même moulin, vingt boîtes du même lot. Un sac suspect condamne donc à ouvrir ses semblables. Nous le faisons avec le commerçant, étiquette en main, pour isoler **un lot** plutôt que d’accuser tout le stock.',
        photo: photoVille('sarcelles', 'petit-pont.jpg', 'Photographie ancienne d’un petit pont de pierre sur le Petit Rosne à Sarcelles, avec des commerces', 'Le **petit pont** et ses commerces d’autrefois : dans une réserve, un sac infesté oblige à contrôler tout le lot.', 'Auteur inconnu', 'CC0', 'https://commons.wikimedia.org/wiki/File:Sarcelles_-_Petit_pont_(avec_commerces)_(route_nationale_n%C2%B016).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Sarcelles : deux insectes de même nom, faux jumeaux',
    intro: 'On les appelle pareil, on les imagine parentes, on les traite à tort de la même façon. Mises côte à côte, elles n’ont pourtant presque rien en commun.',
    items: [
      {
        nom: 'La fausse jumelle de la cuisine',
        texte: 'Ailes repliées, elle montre **deux couleurs** : un gris clair devant, un ton cuivré derrière. On la croise au-dessus de l’évier ou sur une porte de placard. Le papillon ne s’attaque pas à la nourriture, il la choisit pour ses **100 à 300 œufs**. En français savant, c’est la pyrale des fruits secs.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos, reconnaissable à ses ailes partagées en deux tons.' },
      },
      {
        nom: 'La même, quand elle a fini son vol',
        texte: 'Retrouvée au fond d’un plat ou sur un rebord, elle perd de l’éclat, jamais son dessin en deux parties. Elle a rarement été seule. Ouvrez le paquet le plus proche, **puis son semblable** : fils de soie, grumeaux, larve **blanc sale à rosée** qui atteint 12 à 14 mm. Un coin de plafond proche peut porter les cocons.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : après elle, on ouvre deux paquets, le suspect et son double.' },
      },
      {
        nom: 'La fausse jumelle de l’armoire',
        texte: 'Unie, blonde, brillante, elle mesure **7 à 10 mm**. À la moindre clarté, elle se glisse dans un pli. Aucun repas pour l’adulte : ce sont les larves, issues de **40 à 50 œufs** par femelle, qui ont besoin de laine, de soie, de fourrure, de plumes, de feutre ou de cuir. La farine la laisse indifférente.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une seule couleur dorée, et une nette préférence pour l’ombre.' },
      },
      {
        nom: 'Le vêtement abîmé et son voisin',
        texte: 'Un trou au col, un fourreau de **soie** dans la couture, des grains de la même teinte que la maille : le doute n’est plus permis. Écartez alors la pièce qui touchait celle-ci, puis la suivante. Si vous récoltez des mues velues sans un seul fil, changez de suspect : l’anthrène a les mêmes goûts.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine attaqué** : on contrôle ensuite les vêtements qui étaient serrés contre lui.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites reviennent à Sarcelles quand on s’arrête au premier foyer',
    paras: [
      'Le premier piège est le **paquet double**. Une promotion, un achat pour une grande tablée, et deux ou trois exemplaires du même produit se retrouvent rangés à des endroits différents. L’un donne des larves, on le jette. L’autre, touché en même temps, peut rester muet des semaines, puisque le cycle va de 30 à 300 jours. À Sarcelles, les ménages de familles représentaient **66,8 %** du total en 2023 (Insee) : quand on cuisine pour plusieurs, vérifier les achats par paires devient un réflexe utile.',
      'Le deuxième est le **vêtement voisin**. La mite des vêtements s’intéresse à la transpiration et aux endroits calmes. Un manteau de laine et l’écharpe glissée dans sa manche partagent les deux. Laver l’un sans regarder l’autre laisse la moitié du travail. Nous conseillons de vider un **segment entier** de penderie, de part et d’autre de la pièce atteinte, puis de l’inspecter sur un drap clair avant tout traitement du meuble.',
      'Le troisième tient au **bâti**. D’après Wikipédia, **78,1 %** des logements de la ville datent de 1949 à 1974. Des appartements du même âge ont des gaines, des coffrages et des placards du même âge, avec des jeux aux mêmes endroits. Un papillon de cuisine peut passer d’un logement à l’autre par une porte ou une gaine. Ce n’est pas une fatalité, seulement une raison de comparer les observations sur un palier avant de conclure.',
      'Le dernier est le **temps**. En 2023, **58 %** des ménages sarcellois vivaient dans leur logement depuis dix ans ou plus (Insee). En dix ans, on accumule des réserves en double, des tapis de rechange, des couvertures d’appoint. Rien d’anormal. Mais ces objets de secours, par définition, ne servent pas, et un lainage qui ne sert pas est celui que les larves ont le loisir de manger.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Sarcelles (95200) : un foyer, son double, puis le contrôle',
    etapes: [
      { t: 'Comparer les photos', x: 'Vous envoyez la vôtre, nous la confrontons aux deux espèces et aux insectes que l’on confond avec elles. Le prix suit : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis pour un logement complet ou un local professionnel ([les tarifs mites](/tarifs/mites)).' },
      { t: 'Trouver le premier foyer', x: 'Le technicien part du dernier signe vu et resserre : pièce, meuble, étagère, paquet. Pour les textiles, il suit la même logique jusqu’à la couture. Il cherche des larves ou de la soie, car un papillon posé ne prouve pas une origine.' },
      { t: 'Trouver le second', x: 'Même produit ailleurs, même matière à côté, même réserve au garage ou à la cave : chaque découverte impose une vérification en miroir. Si elle ne donne rien, tant mieux, nous ne traitons que ce qui doit l’être.' },
      { t: 'Traiter, puis observer', x: '**Aspiration** des fentes et des cocons, **vapeur sèche** sur les supports adaptés, **insecticide professionnel** dans les interstices si l’infestation s’est dispersée. Aliments, linge et literie restent hors du champ. Des **pièges à phéromones** servent ensuite de témoins, et la **garantie d’un an** démarre.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Sarcelles (95200) : cinq histoires de doubles',
    cas: [
      { t: 'Deux paquets de semoule, un seul jeté', x: 'Situation type dans un appartement de Lochères : la cuisine a été nettoyée à fond et les papillons reviennent un mois plus tard. Le second paquet était dans l’entrée, avec les packs d’eau. Nous le sortons, puis nous traitons les deux emplacements.' },
      { t: 'L’armoire des parents et celle des enfants', x: 'Imaginons un pull troué dans la première et rien de visible dans la seconde. Pourtant, une couverture de laine passe de l’une à l’autre selon la saison. Elle serait examinée en premier, puis les deux meubles aspirés, le plus atteint traité dans ses rainures.' },
      { t: 'Trois paliers, le même angle de plafond', x: 'Dans ce scénario, trois familles d’un escalier voient des larves au même endroit de leur cuisine. Une visite commune, organisée avec le bailleur, permettrait de repérer le logement où les denrées sont le plus touchées et de traiter les autres selon leurs signes réels.' },
      { t: 'Le tapis du salon et son frère de la cave', x: 'Une maison du village, un tapis mangé sur un bord. Un second, roulé en bas depuis longtemps, peut être le véritable élevage. Le technicien le déroulerait dehors, sur une bâche, avant de dire s’il se sauve ou s’il part.' },
      { t: 'Le lot de farine d’un commerce', x: 'Un sac montre des fils. Tous ceux du même arrivage sont ouverts et classés avec le gérant, les autres mis à distance. Les rayonnages sont aspirés et traités en dehors des heures de vente, avec une attestation pour le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Sarcelles : locataire ou bailleur, qui prend le traitement en charge ?',
    paras: [
      'Plus de la moitié des ménages sarcellois, **52,6 %**, habitaient un logement HLM loué vide en 2023 (Insee). La première question est donc : que dit-on au bailleur ? Si les mites viennent de provisions ou de lainages de la famille, le traitement est normalement à la charge du **locataire**.',
      'Il en va autrement quand le logement était **déjà infesté** à la remise des clés. L’article 6 de la loi du 6 juillet 1989 oblige à louer un bien exempt de nuisibles et de parasites, et l’absence d’animaux nuisibles fait partie des critères du logement décent. Écrivez vite, joignez une photo datée, gardez un double de votre courrier.',
      'Quand plusieurs logements présentent les mêmes signes, l’affaire change d’échelle. Le **bailleur** ou le **syndic** peut commander un contrôle groupé, et la désinsectisation des parties communes compte parmi les charges récupérables. Notre guide résume [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement contre les mites à Sarcelles ?', a: 'Le tarif débute à **120 € TTC** pour une pièce. S’il faut reprendre la cuisine et la penderie, un pavillon ou une réserve de magasin, nous vous remettons un devis gratuit ([tarifs et détails](/tarifs/mites)).' },
    { q: 'J’ai jeté le paquet infesté et j’en ai encore : qu’ai-je oublié ?', a: 'Son jumeau, peut-être. Cherchez le même produit ailleurs, puis tout ce qui était rangé contre lui. Pensez aux larves déjà parties : elles se transforment dans une fente ou au plafond, loin du paquet.' },
    { q: 'Mon voisin du dessus, aux Flanades, a des mites : dois-je m’inquiéter ?', a: 'Vérifiez plutôt que de vous inquiéter. Demandez-lui où il les a vues et regardez au même endroit chez vous. Des denrées en bocaux fermés réduisent nettement ce qu’un papillon de passage peut trouver. S’il y a des larves chez vous aussi, un traitement coordonné des deux cuisines a du sens.' },
    { q: 'Le bailleur peut-il organiser le traitement de tout un escalier de Lochères ?', a: 'Oui, s’il l’estime utile. Nous proposons alors de contrôler chaque cuisine et de ne traiter que celles qui présentent des signes. Chaque logement visité peut recevoir son attestation, avec ou sans traitement.' },
    { q: 'Ma maison du village a une cave humide et des tapis : que faire contre les mites ?', a: 'Remontez les tapis en laine après les avoir contrôlés dehors, puis nettoyez-les. Une cave tranquille et sombre laisse les larves travailler sans témoin. Si le tapis est déjà atteint, montrez-le-nous en photo avant de le déplacer : selon sa matière, le traitement passera par la vapeur sèche ou par le froid.' },
    { q: 'Je garde du riz et des croquettes au garage, aux Chardonnerettes : est-ce une erreur ?', a: 'Non, à condition que les contenants ferment vraiment. Un sac replié ne protège pas. Contrôlez cette réserve en même temps que la cuisine : si l’une est touchée, l’autre l’est peut-être aussi, et le traitement doit couvrir les deux.' },
    { q: 'Je cultive une parcelle aux jardins familiaux : mes graines risquent-elles quelque chose ?', a: 'Les graines sèches et les légumineuses font partie des aliments de la mite alimentaire. Conservez-les en bocal. Un petit sachet douteux passe quatre jours au congélateur, à **−18 °C**, avant d’être rangé.' },
    { q: 'Intervenez-vous dans les commerces de la place de France ?', a: 'Oui, avant l’ouverture ou après la fermeture, week-end compris. Nous contrôlons les arrivages, les réserves et l’arrière-boutique. L’attestation rejoint les documents demandés lors d’un contrôle d’hygiène.' },
    { q: 'Deux pulls identiques, un seul troué : comment est-ce possible ?', a: 'Même matière ne veut pas dire même histoire. L’un a pu être porté puis rangé sans lavage, ce qui attire les larves, l’autre non. Lavez les deux, inspectez les coutures et rangez-les séparément.' },
    { q: 'Les mites de la cuisine peuvent-elles passer aux vêtements ?', a: 'Non. La larve de l’une vit de denrées sèches, celle de l’autre de fibres animales. Si vous avez les deux, vous avez deux foyers, à traiter chacun à sa manière. Cet article explique [leurs différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Un papillon doré mort dans le lustre, est-ce une mite des vêtements ?', a: 'Il faudrait le voir : elle évite la lumière, et un papillon attiré par une lampe est plutôt un autre insecte. Regardez si l’aile porte deux couleurs. Dans le doute, photographiez-le sur une feuille blanche.' },
    { q: 'Faut-il jeter les conserves et les bocaux du placard infesté ?', a: 'Non. Essuyez-les, contrôlez le couvercle et l’étiquette, puis remettez-les sur une étagère propre. Seuls partent les produits souillés et ceux qui étaient mal fermés à côté.' },
    { q: 'La lessive à basse température tue-t-elle les larves ?', a: 'Ne comptez pas dessus. L’université du Kentucky recommande un lavage à chaud, un nettoyage à sec ou un passage au sèche-linge. Vérifiez l’étiquette, et choisissez le froid prolongé pour ce qui ne supporte pas la chaleur.' },
    { q: 'Combien de temps un manteau doit-il rester au froid ?', a: 'Au moins **deux semaines**, à une température de −18 à −20 °C, dans un emballage étanche. Cette durée vient des recommandations d’English Heritage. Un congélateur trop rempli ou ouvert sans cesse n’est pas idéal.' },
    { q: 'Les mites sont-elles un signe de saleté ?', a: 'Non. La mite alimentaire arrive avec des provisions neuves, celle des vêtements profite d’un lainage oublié. Une cuisine impeccable peut être touchée. Le véhicule banalisé reste possible si vous préférez ne pas en parler.' },
    { q: 'Risque-t-on une maladie ou des piqûres ?', a: 'Ni l’une ni l’autre des deux mites ne pique, et l’on ne leur connaît pas de maladie transmise. Des réactions allergiques sont possibles avec la mite des vêtements. En cas de gêne, parlez-en à un médecin.' },
    { q: 'Pourquoi poser des pièges si vous avez déjà traité ?', a: 'Pour comparer. Une colle qui se remplit moins chaque semaine confirme que la population baisse. Le piège ne prend que des mâles, il ne remplace donc pas le traitement et ne règle rien tout seul.' },
    { q: 'Que faire de vieilles boules blanches trouvées dans une malle ?', a: 'Les mettre de côté, hors de portée des enfants, sans les répandre. Le paradichlorobenzène que contenaient d’anciennes boules n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. La lavande et le cèdre ne viennent pas à bout de larves installées.' },
    { q: 'Allez-vous aussi autour de Sarcelles ?', a: 'Oui : [Garges-lès-Gonesse](/mites/garges-les-gonesse), [Villiers-le-Bel](/mites/villiers-le-bel), [Saint-Brice-sous-Forêt](/mites/saint-brice-sous-foret), [Montmagny](/mites/montmagny), [Stains](/mites/stains) et [Saint-Denis](/mites/saint-denis). Notre [service mites](/services/mites) présente l’ensemble.' },
    { q: 'Comment réserver votre exterminateur à Sarcelles ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp. Joignez deux photos : le signe principal et le meuble entier. Avec ces deux vues, nous donnons un premier avis et le prix du traitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Sarcelles', 'Lochères, village, sous-quartiers, âge du parc de logements'),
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
      titre: 'Se débarrasser des mites à Sarcelles (95200) : la méthode des doubles en 7 points',
      points: [
        '**Un paquet infesté** : ouvrez aussi celui du même achat.',
        '**Un lainage troué** : contrôlez ceux qui le touchaient.',
        '**Une cuisine traitée** : vérifiez la réserve du garage, de la cave ou de l’entrée.',
        '**Un voisin touché** : comparez les endroits, les plans se ressemblent.',
        '**Une seule pièce atteinte** : traitement dès 120 € TTC ([voir les prix](/tarifs/mites)).',
        '**Un résultat suivi** : pièges témoins, attestation et garantie 1 an.',
        '**Une urgence** : réponse 7j/7, sans majoration en soirée ni le dimanche.',
      ],
    },
    barometre: 'Chaque donnée de cette page a sa source, à retrouver tout en bas. Si vous voulez creuser une seule des deux espèces, choisissez : [la mite de la cuisine](/blog/mites-alimentaires-cuisine) ou [la mite de l’armoire](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Plusieurs petits insectes se ressemblent à l’œil nu. Avant de vider une pièce, passez par [notre outil de reconnaissance en photos](/identifier-nuisible).',
    methodes: {
      titre: 'Quelle élimination des mites pour votre logement de Sarcelles ?',
      intro: 'Deux foyers du même insecte peuvent demander deux outils différents, selon ce qui les porte. Voici notre panoplie et la place de chacun.',
      items: [
        { t: 'Le tri par familles de produits', x: 'Farines ensemble, légumes secs ensemble, fruits secs ensemble. On repère mieux un double oublié, et l’on jette seulement ce qui est atteint.' },
        { t: 'L’aspiration minutieuse', x: 'Trous d’étagère, dos de tiroir, glissières, bord de tapis : l’embout passe des deux côtés du meuble, pas seulement du côté visible.' },
        { t: 'La vapeur sèche', x: 'Une chaleur forte et brève qui convient aux étagères, aux canapés et aux tapis résistants. Elle demande une main lente et ne laisse aucun produit.' },
        { t: 'Le froid pour les pièces délicates', x: 'Un lainage fin, une étole de soie ou un col de fourrure y séjournent en sac fermé. On les traite par lots, pour ne rien laisser en arrière.' },
        { t: 'L’insecticide en appoint', x: 'Réservé aux fissures et aux plinthes, posé par un technicien Certibiocide quand les larves ont essaimé. Il ne va ni sur la nourriture, ni sur le linge.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Sarcelles : ce que vous y gagnez',
      items: [
        { t: 'Une recherche en miroir', x: 'Chaque foyer trouvé est suivi d’une seconde vérification. C’est notre manière d’éviter qu’un traitement réussi d’un côté soit défait de l’autre.' },
        { t: 'Un prix donné d’abord', x: 'Dès 120 € TTC, fixé après vos photos et avant notre départ.' },
        { t: 'Des horaires larges', x: 'Soirs, samedis, dimanches : le même tarif, pour les familles comme pour les boutiques.' },
        { t: 'L’expérience de l’immeuble', x: 'Nous savons parler à un gardien, à un bailleur ou à un syndic, et leur fournir ce qu’ils attendent.' },
        { t: 'Le respect de vos affaires', x: 'Un tapis de famille ou une réserve de fête ne se jette pas sans discussion.' },
        { t: 'Une trace écrite', x: 'Attestation pour chaque intervention et garantie d’un an.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Sarcelles : dix réflexes utiles contre les mites',
      faire: [
        'Rassembler les **produits identiques** au même endroit.',
        'Fermer chaque paquet douteux dans son **propre sac**.',
        'Isoler le lainage atteint **et son voisin** de cintre.',
        'Photographier l’**angle du plafond** si des larves y montent.',
        'Demander au **palier** si quelqu’un a vu la même chose.',
      ],
      eviter: [
        'Donner le **second paquet** à un proche sans l’ouvrir.',
        'Descendre un tapis troué à la **cave commune**.',
        'Vaporiser un insecticide sur des **vêtements** ou un matelas.',
        'Racheter les **mêmes réserves** avant la fin du traitement.',
        'Conclure trop vite parce qu’**un** foyer a été trouvé.',
      ],
      note: 'Si les dégâts sont dans la laine et que vous ne voyez aucun fil de soie, l’insecte peut être un [anthrène](/blog/anthrenes-origine-traitement). Même garde-robe, autre larve.',
    },
    tarifsIntro: 'À Sarcelles, le coût d’un traitement contre les mites dépend du nombre de foyers à reprendre, donc de ce que révèle la vérification en miroir. Un studio et une maison à garage n’ont pas le même devis, et vous connaissez le vôtre à l’avance.',
    garantie: {
      titre: 'La garantie d’un an à Sarcelles : et si un second foyer se réveillait ?',
      paras: [
        'Des cocons formés avant notre venue peuvent libérer leurs derniers papillons après le traitement. Observez, comptez, et laissez les pièges en place : une courbe qui descend est une bonne nouvelle.',
        'Un nouveau paquet filandreux ou un autre pull troué signale un foyer resté discret. La garantie court pendant **un an** : nous revenons, nous cherchons le double qui manquait, et nous traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces et gestionnaires de Sarcelles : raisonner par lot contre les mites',
      intro: 'Dans un stock, rien n’existe en un seul exemplaire. C’est une difficulté, et c’est aussi ce qui permet d’isoler proprement ce qui est atteint. Voir aussi [notre offre aux professionnels](/professionnels).',
      items: [
        { t: 'Boulangers et restaurateurs', x: 'Contrôle par arrivage, rayonnages traités à vide, pièges numérotés. Le règlement (CE) n° 852/2004 attend des professionnels qu’ils maîtrisent les nuisibles là où se préparent les aliments.' },
        { t: 'Épiceries et grossistes', x: 'Riz, épices, fruits secs, légumineuses : nous partons de la référence suspecte et remontons à ses sœurs de palette.' },
        { t: 'Bailleurs et syndics', x: 'Une colonne de cuisines se visite dans la foulée, avec un relevé des signes par logement pour ne traiter que l’utile.' },
        { t: 'Écoles et salles associatives', x: 'Costumes, tapis de jeu en laine, réserves de goûter : un inventaire commun précède toute intervention, hors de la présence du public.' },
      ],
    },
    prevention: {
      titre: 'Une fois les mites parties : cinq habitudes contre les doubles oubliés',
      items: [
        { t: 'Un seul endroit par produit', x: 'Tout le riz ensemble, toute la farine ensemble. Un stock éparpillé est un stock que l’on ne contrôle pas.' },
        { t: 'Un bocal, puis le suivant', x: 'On n’ouvre le deuxième paquet qu’une fois le premier terminé, et on le regarde avant de le verser.' },
        { t: 'De l’espace entre les cintres', x: 'Des vêtements qui respirent se surveillent mieux. Les lainages lavés vont en housse, un par un ou par petites séries.' },
        { t: 'Les textiles de secours sortis chaque année', x: 'Couverture d’appoint, tapis de rechange : on les déplie, on les aspire, on décide s’ils servent encore.' },
        { t: 'Un mot aux voisins', x: 'Dire que l’on a eu des mites n’a rien de honteux, et cela peut éviter à l’étage du dessus de les découvrir trop tard.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Sarcelles (95200) : un appel, deux vérifications',
      paras: [
        'Certaines situations n’attendent pas : une réserve de commerce envahie à l’approche d’une fête, des larves dans la nourriture d’un tout-petit, un vêtement de cérémonie troué. Nous prenons ces appels en **urgence**, sept jours sur sept.',
        'Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur de mites** vous demande ce que vous avez trouvé, puis où pourrait être son double. Vous isolez les deux, nous venons traiter à Sarcelles au prix annoncé.',
      ],
    },
    mairieNote: 'La **mairie** de Sarcelles ne traite pas les mites d’un logement. En location, l’interlocuteur est le **bailleur** ; en copropriété, le **syndic** pour les parties communes. Le service d’hygiène peut être saisi lorsqu’un logement dégradé ou un local à l’abandon pose un problème à tout l’immeuble.',
  },
}

export default fiche
