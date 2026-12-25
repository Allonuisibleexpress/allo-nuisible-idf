// Mites à Rambouillet (25/12/2026). Angle : le direct et l’omnibus. Entre Paris et Rambouillet, un train file et l’autre s’arrête partout ; la mite alimentaire boucle son cycle en quelques semaines, celle des vêtements peut prendre deux ans. Deux allures, donc deux façons de surveiller et de traiter. Avec la laine de la Bergerie en toile de fond.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/rambouillet.txt et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78517', 'Rambouillet')
const INSEE = { label: 'Insee, dossier complet, Rambouillet (78517) : maisons et appartements, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78517' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'De Paris à Rambouillet, un train presque direct met une demi-heure, l’omnibus près du double. Les mites ont aussi leurs deux allures. Celle de la cuisine peut boucler sa vie en vingt-cinq jours, celle des lainages prend parfois deux ans. L’une vous surprend, l’autre vous endort. Nous traitons les deux, chacune à son rythme.',
  societe: {
    titre: 'Société de désinsectisation à Rambouillet (78120) : la mite rapide et la mite lente',
    paras: [
      'La **mite alimentaire** est l’express du garde-manger. Trouvez-lui de la chaleur et un sac de semoule, elle enchaîne les générations avant que vous ayez fini le paquet. La **mite des vêtements** prend l’omnibus : elle s’arrête à chaque pli, ronge un col, attend, repart. On découvre la première en quelques jours, la seconde après une saison ou davantage. Le travail d’une **société de désinsectisation** est d’adapter l’urgence du geste et la durée du suivi à cette différence d’allure.',
      'Rambouillet donne une belle illustration des deux menus. La ville abrite la **Bergerie nationale** et ses moutons : la laine et le grain y vont ensemble. Chez vous aussi, à plus petite échelle, il existe une réserve de fibres et une réserve de graines. La première tente les larves de la mite des vêtements, la seconde celles de la mite alimentaire. Avec **27 724 habitants** répartis sur près de **36 km²**, la commune compte assez de maisons, de garages et de greniers pour que ces réserves soient éloignées l’une de l’autre.',
      'Nous intervenons depuis Saint-Maurice, tous les jours de la semaine, avec des techniciens **Certibiocide** et un tarif identique le dimanche. Si l’insecte que vous poursuivez vous a piqué, il ne s’agit d’aucune des deux : la page des [punaises de lit à Rambouillet](/punaises-de-lit/rambouillet) vous sera plus utile. Des bruits dans les combles et des câbles rongés relèvent de la [dératisation à Rambouillet](/deratisation/rambouillet).',
    ],
  },
  chiffres: [
    { valeur: '34,5 %', texte: 'des logements de Rambouillet sont des maisons, soit 4 912 toits, avec ce que cela suppose de combles, de celliers et de garages.', source: INSEE },
    { valeur: '35,87 km²', texte: 'pour 27 724 habitants : une clairière urbaine au milieu de la forêt, où une dépendance n’est jamais bien loin.', source: GEO },
    { valeur: '30 à 300 jours', texte: 'séparent l’œuf du papillon chez la mite alimentaire, une cinquantaine en temps ordinaire : c’est elle, la ligne rapide.', source: WIKI_EN_PLODIA },
    { valeur: 'Jusqu’à 2 ans', texte: 'pour la mite des vêtements quand la chaleur ou la nourriture manque : une ligne lente, où le retard se paie en trous.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Rambouillet : cinq arrêts, du château à la Bergerie',
    intro: 'Le domaine du château a bloqué la ville à l’ouest ; elle s’est donc étendue au sud et à l’est. Centre ancien, petits collectifs, grands secteurs pavillonnaires : à chaque arrêt, une allure de mite domine.',
    zones: [
      {
        nom: 'Le centre ancien, au pied du château',
        texte: 'Les **maisons de ville traditionnelles** du centre ont des escaliers étroits, des parquets et des placards dans l’épaisseur des murs. C’est un parcours idéal pour la mite lente. Une larve s’installe sous un tapis d’escalier ou dans une penderie peu ouverte et progresse sans bruit pendant des mois. Quand le trou apparaît, elle a déjà changé de place. Nous dégageons les bords, regardons sous les nez de marche et suivons les fourreaux de soie plutôt que les seuls dégâts.',
        photo: photoVille('rambouillet', 'chateau.jpg', 'Le château de Rambouillet, ses tours et ses parterres fleuris', 'Le **château de Rambouillet** : dans les maisons du centre ancien, une mite des vêtements peut progresser des mois avant d’être vue.', 'Trougnouf (Benoit Brummer)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet_(DSC_7006).jpg'),
      },
      {
        nom: 'La gare et les appartements de passage',
        texte: 'Près de la **gare**, on part tôt vers Montparnasse et l’on rentre tard. Si votre cuisine reste close toute la journée, la chaleur y fait gagner du temps à la mite rapide : un œuf peut éclore en deux jours. Le soir, un papillon tourne et l’on remet le tri au week-end. Une photo prise tout de suite, un sac noué, et vous avez déjà gagné une correspondance. Nous proposons des rendez-vous en soirée, au prix de la journée.',
        photo: photoVille('rambouillet', 'gare.jpg', 'Le bâtiment de la gare de Rambouillet et son parvis', 'La **gare de Rambouillet** : quand on ne voit sa cuisine que le soir, la mite alimentaire prend vite de l’avance.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rambouillet_-_Gare04.jpg'),
      },
      {
        nom: 'La Clairière, le Pâtis et les pavillons de l’est',
        texte: 'Entre la nationale 10 et la Drouette s’étendent des quartiers de maisons : **la Clairière, le Pâtis, Château-Bazin, la Villeneuve, les Éveuses**. Le garage y accueille facilement des croquettes, un sac de graines, un vieux plaid. Une même étagère peut ainsi porter les deux allures, l’une dans le sac, l’autre dans le plaid. Nous demandons toujours à voir cette étagère-là. Elle explique bien des cuisines triées trois fois pour rien.',
      },
      {
        nom: 'Groussay, la sous-préfecture et les petits collectifs du nord',
        texte: 'Au nord du centre, les quartiers **Groussay**, la Providence ou Grenonvilliers se composent de petits ensembles d’habitat collectif. Quelques logements par cage, une cave chacun : le nombre de voisins est faible, la source se retrouve donc plus aisément. Si deux cuisines voient des papillons la même semaine, il vaut la peine de comparer les denrées, les caves et les dates. Un traitement coordonné évite que la ligne rapide fasse la navette entre deux paliers.',
        photo: photoVille('rambouillet', 'sous-prefecture.jpg', 'Le bâtiment blanc de la sous-préfecture de Rambouillet derrière ses grilles', 'La **sous-préfecture de Rambouillet** : dans les petits immeubles du nord, comparer les dates entre voisins aide à localiser le foyer.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rambouillet_-_Sous-pr%C3%A9fecture01.jpg'),
      },
      {
        nom: 'La Bergerie nationale et les lisières',
        texte: 'Autour de la **Bergerie nationale**, le mouton fait partie du paysage. La laine brute, le feutre, une peau posée sur un fauteuil : les larves de la mite des vêtements mangent toutes ces fibres animales. Si vous filez, si vous tricotez ou si vous gardez une toison, rangez-la propre et enfermée. Côté grain, un seau d’aliment pour animaux sans couvercle convient à la mite alimentaire. Une maison en lisière gagne à traiter ces deux stocks comme des denrées à part entière.',
        photo: photoVille('rambouillet', 'bergerie.jpg', 'La cour royale de la Bergerie nationale de Rambouillet et ses moutons sur l’herbe', 'La **Bergerie nationale** : laine, feutre et peaux gardés à la maison sont au menu des larves de la mite des vêtements.', 'Xenophôn', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cour_Royale_de_la_Bergerie_nationale_de_Rambouillet.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Rambouillet : laquelle est dans votre logement, la rapide ou la lente ?',
    intro: 'L’allure ne se lit pas sur un insecte immobile, mais sa robe la trahit. Deux couleurs sur l’aile, c’est la ligne rapide. Un doré uni, c’est la lente. Une photo sur WhatsApp, et nous vous confirmons gratuitement laquelle voyage chez vous.',
    items: [
      {
        nom: 'La rapide : aile grise, puis cuivre',
        texte: 'La **pyrale des fruits secs** se reconnaît posée sur un mur : **base claire**, bout **cuivré**, limite franche entre les deux. Elle vole le soir dans la cuisine et ne mange rien de vos provisions. Son rôle est de pondre, jusqu’à **300 œufs**. Quand vous la remarquez, ses descendants sont peut-être déjà dans le muesli.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, ligne rapide : une génération peut tenir en vingt-cinq jours si la cuisine est bien chaude.' },
      },
      {
        nom: 'La rapide en fin de course',
        texte: 'Retrouvée sèche derrière un bocal, elle a perdu son éclat mais garde ses **deux teintes**. Ne la jetez pas : elle date le problème. Cherchez aussi ses petits, des chenilles **blanchâtres à rosées** qui atteignent 12 à 14 mm, et les fils qu’elles laissent dans la farine avant de partir vers le plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : si vous en trouvez plusieurs, l’infestation a déjà plus d’une génération.' },
      },
      {
        nom: 'La lente : un reflet d’or dans l’ombre',
        texte: 'La **mite des vêtements** mesure **un centimètre au plus**, dorée de la tête au bout des ailes. Elle **fuit la lumière**, se faufile entre deux pulls et ne prend aucun repas une fois adulte. En revanche sa larve mange pendant des semaines, parfois bien plus longtemps. L’apercevoir une fois l’an ne signifie pas qu’elle est repartie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, ligne lente : on la croise rarement, son développement peut durer deux ans.' },
      },
      {
        nom: 'Le retard constaté : une laine trouée',
        texte: 'Un trou est toujours une nouvelle ancienne. Autour, relevez les **plaques de soie**, les zones pelées et les grains **de même couleur que la maille**. Les coutures, les cols et les revers portent les premières marques. Si l’étoffe est grignotée sans trace de soie et que de petites peaux poilues traînent, la piste mène à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **trous dans une laine** : le dégât d’aujourd’hui raconte une ponte qui remonte à plusieurs semaines ou plusieurs mois.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites prennent de l’avance dans une maison de Rambouillet',
    paras: [
      '**Parce que l’on change peu de logement.** Les propriétaires y vivent depuis plus de dix-sept ans en moyenne (Insee). Une maison habitée longtemps accumule des lainages, des tapis, des couvertures de famille. La mite lente apprécie cette stabilité : personne ne vide le haut de l’armoire, personne ne déplace la malle. Un inventaire par an, même rapide, lui retire son meilleur avantage.',
      '**Parce que les réserves sont dispersées.** Cellier, garage, abri, sous-sol : la denrée et la cuisine ne sont pas dans la même pièce. On trie ce que l’on voit et la mite alimentaire repart d’un sac que l’on n’a pas pensé à ouvrir. Les farines grossières, les fruits à coque, les croquettes et les mélanges pour oiseaux font partie de ses aliments de prédilection, selon l’université du Kentucky.',
      '**Parce que le chauffage efface les saisons.** Dehors, l’hiver de la forêt. Dedans, une cuisine tiède où le papillon éclot dès **20 °C** environ. Attendre les grands froids pour que « ça passe » revient à laisser partir le train. Le froid n’est utile que là où il est maîtrisé, dans un congélateur, avec une durée suffisante.',
      '**Parce que l’on se trompe d’horaire.** Beau temps, un ménage, plus de papillons : on croit l’affaire close. Or une génération entière peut être en route, à l’état d’œuf ou de larve. Un traitement contre les mites ne se juge pas le lendemain. On l’évalue sur plusieurs semaines pour la cuisine, et sur une année pour la penderie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Rambouillet (78120) : départ, correspondances, terminus',
    etapes: [
      { t: 'Avant le départ : l’espèce et le prix', x: 'Une image suffit à distinguer la rapide de la lente. Nous vous donnons alors le montant : **dès 120 € TTC** pour une pièce, un devis si la maison entière, une dépendance ou un commerce est en jeu. La page [tarifs mites](/tarifs/mites) explique ce qui entre dans le calcul.' },
      { t: 'Premier arrêt : la source', x: 'Le technicien consulte avec vous la liste des réserves, puis les ouvre. Pour la cuisine, il part du plafond et redescend vers les paquets. Pour les textiles, il soulève, retourne, écarte. Rien n’est appliqué avant que l’origine soit cernée.' },
      { t: 'Deuxième arrêt : le traitement', x: '**Aspiration** minutieuse, **vapeur sèche** sur étagères, tapis et sièges qui la tolèrent, **insecticide ciblé** dans les fentes si des larves s’y sont réfugiées. Les vêtements suivent une autre voie : lavage à chaud, pressing ou congélation. Aliments, linge et literie restent à l’écart de tout produit.' },
      { t: 'Terminus : la vérification', x: 'Un piège à phéromones confirme l’arrêt des vols de mâles. Pour la mite des vêtements, nous vous indiquons aussi quelles pièces contrôler au changement de saison. Notre **garantie d’un an** couvre les deux allures, la courte comme la longue.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Rambouillet (78120) : cinq situations types',
    cas: [
      { t: 'Le sac de graines du garage', x: 'Imaginons un pavillon de la Clairière où l’on nourrit les mésanges tout l’hiver. Les papillons arrivent dans la cuisine en février. Le mélange est ouvert, rempli de fils. On l’élimine, on traite l’étagère du garage et l’on vérifie que rien n’a encore gagné le placard à céréales.' },
      { t: 'La toison rapportée d’une fête de la laine', x: 'Une toison non lavée posée dans un atelier, puis des trous dans un gilet voisin. Dans ce cas type, la fibre brute est mise au froid dans un sac étanche, l’atelier aspiré, et les pelotes passées en revue une par une.' },
      { t: 'La maison fermée une partie de l’année', x: 'Supposons une résidence secondaire : à la réouverture, des mites dorées sortent d’un canapé. Le temps a joué pour elles. Nous examinons tapis, literie en laine et rideaux avant de traiter les plinthes, puis nous conseillons ce qui doit être lavé avant la prochaine absence.' },
      { t: 'Le voyageur qui remet au samedi', x: 'Un locataire proche de la gare voit deux papillons le lundi, six le vendredi. La ligne rapide ne l’a pas attendu. Un passage en soirée permet de vider le placard atteint, d’assainir les trous d’étagère et de repartir sur des bocaux.' },
      { t: 'Le fournil et ses farines', x: 'Pour une boulangerie, un papillon près des sacs demande une réaction rapide. Nous repérons les lots touchés, les séparons avec l’artisan, traitons les fentes loin des denrées et laissons une attestation pour le classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Rambouillet : qui prend le billet, l’occupant, le bailleur ou le syndic ?',
    paras: [
      'La vitesse de l’insecte aide à répondre. Une **mite alimentaire** découverte deux ans après l’emménagement vient selon toute vraisemblance d’un achat récent : le traitement est à la charge de celui qui vit là.',
      'Si elle vole **dès les premiers jours**, l’infestation a toutes les chances d’être antérieure. L’article 6 de la loi du 6 juillet 1989 engage le bailleur à fournir un logement sans nuisibles ni parasites ; service-public.fr en fait un critère de décence. Même raisonnement pour des dégâts de mites des vêtements dans une moquette déjà posée. Prévenez par lettre, avec des images datées.',
      'Dans un immeuble, la toiture, les couloirs de cave et les locaux partagés dépendent du **syndic**, et la désinsectisation de ces parties peut figurer dans les charges récupérables. Nous vous remettons une attestation précisant l’espèce et l’origine probable. Notre article sur [le partage des frais entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque configuration.',
    ],
  },
  faq: [
    { q: 'À combien revient un traitement contre les mites à Rambouillet ?', a: 'Comptez **120 € TTC** au minimum pour une cuisine ou une penderie. Une maison avec garage et combles, ou un local professionnel, reçoit un devis gratuit sur photos ([voir comment se calcule le prix](/tarifs/mites)).' },
    { q: 'Rambouillet est loin de votre base : vous déplacez-vous quand même ?', a: 'Oui, toutes les Yvelines sont desservies, soirs et week-ends compris. Nous préparons la visite avec vos photos pour que le technicien arrive avec le bon matériel et n’ait pas à découvrir la situation sur place.' },
    { q: 'Je garde de la laine brute près de la Bergerie : comment la protéger ?', a: 'Une fibre lavée, bien sèche et enfermée dans un contenant hermétique est moins exposée qu’une toison posée à l’air libre. Une laine suspecte se met au congélateur **au moins deux semaines** entre −18 et −20 °C, dans un sac clos.' },
    { q: 'Je possède une peau de mouton sur un fauteuil : est-elle menacée ?', a: 'Oui, c’est une fourrure, donc une nourriture possible pour les larves. Déplacez-la, regardez la base du poil et l’assise du siège. Une peau que l’on secoue dehors et que l’on aère de temps en temps leur laisse moins de tranquillité.' },
    { q: 'Mon pavillon du Pâtis touche aux arbres : la forêt apporte-t-elle des mites ?', a: 'Aucune donnée ne le montre. En revanche, un nid abandonné sous votre toiture ou un seau de graines dans l’abri sont de vraies sources possibles. C’est autour de la maison, pas dans les bois, qu’il faut regarder.' },
    { q: 'Je pars travailler à Paris du lundi au vendredi : pouvez-vous venir le soir ?', a: 'Oui, et le tarif ne change pas. Dès votre appel, isolez la denrée suspecte dans un sac noué : c’est le geste qui ralentit le plus une mite alimentaire en attendant le rendez-vous.' },
    { q: 'Au centre-ville, notre immeuble ancien a des parquets disjoints : est-ce un risque ?', a: 'Les fentes offrent un abri aux larves, surtout si des poils et des poussières s’y accumulent. Elles ne créent pas les mites. Un aspirateur à embout fin le long des lames est utile, et notre traitement cible ces interstices quand ils sont occupés.' },
    { q: 'Notre maison de campagne est vide en hiver : que faire avant de partir ?', a: 'Emportez ou jetez les denrées entamées, lavez les plaids et couvertures de laine, puis enfermez-les. Roulez les tapis propres dans une housse étanche. Au retour, commencez par les pièces restées dans le noir.' },
    { q: 'Quelle est la mite la plus difficile à éliminer ?', a: 'Aucune n’est invincible, mais leurs pièges diffèrent. La mite alimentaire est rapide : un paquet oublié et tout recommence. La mite des vêtements est patiente : une larve ignorée peut poursuivre son développement longtemps après que l’on a cessé de chercher.' },
    { q: 'Combien de temps un œuf de mite alimentaire met-il à éclore ?', a: 'De **deux à quatorze jours**. C’est pourquoi un paquet qui semblait sain lundi peut montrer de minuscules larves la semaine suivante. Contrôlez deux fois les denrées qui étaient voisines du foyer.' },
    { q: 'Faut-il vider toute la penderie avant votre visite ?', a: 'Non. Laissez les vêtements en place, car leur position nous renseigne. Séparez seulement les pièces visiblement trouées dans un sac fermé. Nous déciderons ensemble de ce qui part au lavage, au pressing ou au froid.' },
    { q: 'Peut-on sauver un tapis de laine attaqué ?', a: 'Bien des fois, oui, si la trame tient encore. On l’aspire des deux côtés, puis la vapeur sèche ou le froid prennent le relais selon la matière. Lorsque le dessous s’effiloche sur une grande largeur, nous vous le disons sans détour.' },
    { q: 'J’ai mangé des noix où se trouvait une larve : est-ce dangereux ?', a: 'La mite alimentaire n’est liée à aucune maladie connue et ne pique pas. Jetez le sachet, vérifiez les autres fruits à coque et parlez à un médecin si vous êtes allergique ou si un symptôme vous inquiète.' },
    { q: 'Les mites aiment-elles les croquettes pour chien ?', a: 'La mite alimentaire, oui : les aliments secs pour animaux figurent sur sa liste. Videz le sac dans un bac rigide qui ferme bien, sans mélanger le nouveau avec le fond de l’ancien, et nettoyez le bac entre deux.' },
    { q: 'Lavande, cèdre, boules : l’un d’eux remplace-t-il un traitement ?', a: 'Aucun. Le cèdre est rarement efficace d’après l’université du Kentucky, et un parfum n’atteint pas des larves protégées par leur soie. Les boules au **paradichlorobenzène** ne sont plus admises comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Le piège à phéromones sert-il aussi pour la mite des vêtements ?', a: 'Un piège n’attire qu’une seule espèce : celui de la cuisine ne vous apprendra rien sur la penderie. Il capture des mâles et permet de suivre l’évolution. La ponte, elle, continue tant que la source n’est pas retirée.' },
    { q: 'Comment distinguer un accroc d’un trou de mite ?', a: 'Un accroc est net, avec un fil tiré. Un trou de larve a des bords rongés et s’accompagne de petits grains, d’un voile de soie ou d’une zone rasée. En cas de peaux velues à proximité, lisez [notre page sur les anthrènes](/blog/anthrenes-origine-traitement).' },
    { q: 'Quand saurai-je que c’est terminé ?', a: 'Pour la cuisine, quand plusieurs semaines s’écoulent sans larve ni capture. Pour les lainages, attendez un changement de saison complet avant de vous réjouir. La garantie d’un an a été pensée pour cette attente.' },
    { q: 'Quelles communes autour de Rambouillet pouvez-vous traiter contre les mites ?', a: 'Nous nous rendons dans tout le sud des Yvelines et, plus largement, dans l’ensemble de l’Île-de-France. La méthode, les photos et la liste des villes traitées sont regroupées sur la page [traitement contre les mites](/services/mites).' },
    { q: 'Que faut-il vous envoyer pour un devis précis ?', a: 'Une vue de l’insecte, une vue du dégât et la liste de vos réserves, garage et abri compris. Ajoutez la date du premier papillon. Un **exterminateur** vous rappelle, ou vous pouvez téléphoner directement au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Rambouillet', 'relief, morphologie urbaine, quartiers, desserte ferroviaire'),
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
      titre: 'Se débarrasser des mites à Rambouillet (78120) : l’horaire en 7 lignes',
      points: [
        '**Ligne rapide** : mite alimentaire, un cycle possible en vingt-cinq jours.',
        '**Ligne lente** : mite des vêtements, d’un mois à deux ans de développement.',
        '**Même départ** : une réserve oubliée, de grain ou de laine.',
        '**Même erreur** : chasser l’adulte et laisser la larve à table.',
        '**Billet** : dès 120 € TTC la pièce, devis gratuit pour une maison ([tarifs](/tarifs/mites)).',
        '**Service continu** : une urgence se traite aussi le soir et le dimanche, sans majoration.',
        '**Garantie** : un an, soit le temps de voir passer toutes les saisons.',
      ],
    },
    barometre: 'Nos durées de cycle proviennent de publications universitaires et d’encyclopédies, celles des trains de Wikipédia. Deux articles prolongent la lecture : [mites alimentaires, d’où viennent-elles ?](/blog/mites-alimentaires-cuisine) et [mites des vêtements, comment s’en protéger](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ni rapide ni lente, votre bestiole ressemble à autre chose ? Faites-la défiler devant les portraits de notre page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Rambouillet : l’effet immédiat et l’effet dans la durée',
      intro: 'Certains traitements agissent en une minute, d’autres en deux semaines. Un bon traitement marie les deux, car la mite lente ne se laisse pas prendre par la seule vitesse.',
      items: [
        { t: 'Aspirer : effet tout de suite', x: 'Ce qui entre dans le tuyau ne ressort pas, à condition d’évacuer le sac hors de la maison. La buse passe dans les charnières, les coulisses, les rives de tapis et les lames de parquet.' },
        { t: 'Vaporiser à sec : effet pendant le passage', x: 'La chaleur atteint les œufs et les cocons sur les supports qui la tolèrent. Aucun résidu, aucune odeur, mais aucune protection après coup : la zone doit être couverte en entier.' },
        { t: 'Congeler : effet après deux semaines', x: 'Pour les fibres que la chaleur abîme, le froid est l’omnibus des méthodes, lent mais doux pour la fibre. Le sac reste fermé à l’aller comme au retour.' },
        { t: 'Déposer un insecticide : effet dans l’interstice', x: 'Appliqué par un professionnel certifié là où l’aspirateur n’entre pas, il traite les larves dispersées. La quantité est limitée, l’emplacement choisi, les étagères vidées.' },
        { t: 'Piéger : effet sur votre information', x: 'Le nombre de mâles capturés trace une courbe. Elle doit descendre, puis s’annuler. Si elle remonte, le terminus n’est pas atteint et nous rouvrons la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Rambouillet : pourquoi choisir notre société de désinsectisation contre les mites',
      items: [
        { t: 'Le tempo juste', x: 'Rapidité pour la cuisine, persévérance pour la laine : le traitement est réglé sur l’espèce, pas sur une habitude.' },
        { t: 'Des rendez-vous compatibles avec le train', x: 'Début de matinée, soirée, samedi ou dimanche, au même tarif qu’en pleine journée.' },
        { t: 'La maison dans son ensemble', x: 'Garage, abri, combles et cellier font partie de la visite, dès lors que vous en donnez l’accès.' },
        { t: 'Un tarif posé avant la route', x: 'Dès 120 € TTC. Vos photos nous permettent de chiffrer sans venir une première fois pour rien.' },
        { t: 'Le respect des matières', x: 'Laine, soie, peaux et cuir ne reçoivent pas d’insecticide. Pour leur traitement, nous passons par le lavage, le froid ou la vapeur.' },
        { t: 'Un appui après l’intervention', x: 'Garantie d’un an, attestation pour votre propriétaire ou votre syndic, conseils de rangement adaptés.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Rambouillet : ralentir les mites sans se tromper de geste',
      faire: [
        'Dater le **premier papillon** et le **premier trou** sur une feuille.',
        'Sortir de la maison la **denrée infestée**, dans un sac fermé par un nœud.',
        'Placer au **congélateur** le petit lainage délicat déjà atteint, bien emballé.',
        'Regrouper **graines et croquettes** dans des contenants rigides.',
        'Prévoir l’accès au **garage**, à l’abri et à la trappe des combles.',
      ],
      eviter: [
        'Attendre une vague de **froid dehors** pour voir disparaître les mites.',
        'Pulvériser un produit sur un **pull** ou sur une **couverture**.',
        'Conclure trop vite, parce qu’aucun **adulte** ne vole ce soir.',
        'Remettre un tapis **non traité** dans une pièce propre.',
        'Mélanger un paquet neuf avec le **fond d’un ancien**.',
      ],
      note: 'Pas sûr de la ligne ? Le tableau de notre article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous départage en une lecture.',
    },
    tarifsIntro: 'Le traitement d’une maison de Rambouillet ne se chiffre pas comme celui d’un studio. Nombre de pièces, dépendances, textiles à préserver : tout est vu sur photos et le tarif vous parvient avant le rendez-vous.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Rambouillet : pourquoi cette durée compte',
      paras: [
        'Un retardataire peut se montrer dans les semaines suivant le traitement, sorti d’un cocon tissé avant notre visite. Notez-le. S’il reste seul, la ligne est bien fermée.',
        'Une mite des vêtements lente demande un suivi plus long. Si, au retour de l’automne, un nouveau dégât ou une larve apparaît, contactez-nous avec une photo : pendant **un an**, nous reprenons l’inspection et, si besoin, un nouveau passage est fixé.',
      ],
    },
    pros: {
      titre: 'Mites chez les professionnels de Rambouillet : grain, laine et chambres d’hôtes',
      intro: 'Sous-préfecture, tourisme, commerces, élevage : la ville a une économie où la denrée sèche et le textile comptent. Nos interventions pour les [professionnels](/professionnels) se programment hors de vos heures d’affluence.',
      items: [
        { t: 'Hôtels et maisons d’hôtes', x: 'L’Insee recense quatre hôtels dans la commune. Plaids, tapis et rideaux sont inspectés entre deux clientèles, puis traités à la vapeur quand la matière s’y prête.' },
        { t: 'Restaurants et boulangeries', x: 'Le règlement (CE) n° 852/2004 demande une lutte organisée contre les nuisibles. Nous contrôlons les réserves, séparons les lots atteints et vous laissons une trace écrite.' },
        { t: 'Ateliers de laine, selleries, artisans du cuir', x: 'Fibres, feutre et peaux stockés sont une table dressée pour les larves. Tri, mise au froid et assainissement des rayonnages se font sur devis.' },
        { t: 'Points de vente d’aliments pour animaux', x: 'Un sac percé en bas de palette peut nourrir des larves à l’abri des regards. Nous inspectons le dessous des piles et posons des pièges pour suivre la suite.' },
      ],
    },
    prevention: {
      titre: 'Rester à l’heure : cinq habitudes contre le retour des mites',
      items: [
        { t: 'Cuisine : un tour régulier', x: 'La mite alimentaire va vite. Quelques minutes par mois devant les bocaux ouverts et l’angle du plafond suffisent à la prendre de court.' },
        { t: 'Penderie : un tour par saison', x: 'La mite des lainages est lente. Au printemps et à l’automne, sortez tout, secouez dehors, lavez ce qui a été porté.' },
        { t: 'Bocaux et bacs rigides', x: 'Verre pour les farines et les noix, bac à couvercle pour les croquettes et les graines : la larve reste d’un côté, vos réserves de l’autre.' },
        { t: 'Laine propre ou laine froide', x: 'Un textile rejoint l’armoire lavé, ou passe par le congélateur s’il est fragile et douteux. Jamais entre les deux.' },
        { t: 'Dépendances sous contrôle', x: 'Videz l’abri et le garage une fois l’an, déroulez les tapis, retirez les nids vides en dehors de la nidification.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Rambouillet (78120) : ne laissez pas partir le train',
      paras: [
        'Un nuage de papillons au réveil, des larves dans la farine d’un professionnel, une couverture ancienne attaquée : dans une **urgence** de ce genre, chaque semaine perdue peut offrir une génération de plus à la mite rapide.',
        'Appelez le **07 68 07 72 19**, y compris le week-end, ou passez par WhatsApp. Un **exterminateur de mites** vous donne la marche à suivre, un prix et une date de passage à Rambouillet.',
      ],
    },
    mairieNote: 'Pour des mites dans un logement, la **mairie de Rambouillet** n’est pas l’interlocuteur de départ : parlez-en au **bailleur** ou au **syndic**. Ses services peuvent être alertés si l’insalubrité d’un bâtiment entretient les insectes.',
  },
}

export default fiche
