// Mites à Paris 16e (25/12/2026). Angle : protéger une garde-robe, des tapis et des maisons de famille ; la mite des vêtements d’abord.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-16.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75116', 'Paris 16e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un manteau de fourrure, un tapis de laine transmis depuis deux générations, un tailleur mis une fois par an : ce que l’on garde précieusement est ce que la mite préfère. De Passy à Auteuil, nous sauvons ce qui peut l’être, sans pulvériser une goutte de produit sur vos étoffes. La cuisine, elle aussi, a droit à son inspection.',
  societe: {
    titre: 'Société de désinsectisation à Paris 16e (75016, 75116) : les mites et les belles matières',
    paras: [
      'Laine, soie, fourrure, plumes, feutre, cuir : la liste de ce que mangent les larves de la **mite des vêtements** ressemble à l’inventaire d’un beau dressing. Elle dédaigne le jean de tous les jours et s’attache à ce qui dort sous housse. Dans un arrondissement d’**hôtels particuliers**, de villas et de grands appartements haussmanniens, il y a en général une armoire que l’on n’ouvre plus. Notre **société de désinsectisation** commence par celle-là.',
      'Le 16e a deux codes postaux, **75116** au nord et **75016** au sud, et **159 386 habitants** (Insee) répartis entre Chaillot, Porte-Dauphine, la Muette et Auteuil. Nous y travaillons comme on travaille dans une maison habitée : rendez-vous convenu avec le **gardien**, traitement expliqué avant d’ouvrir la moindre housse, véhicule sans marquage sur demande. Rien ne quitte une pièce sans votre accord, et rien n’est déclaré perdu trop vite.',
      'Le garde-manger n’est pas oublié. Une boîte de pralines, un sachet d’amandes, un reste de semoule suffisent à la **mite alimentaire**, qui ne touche jamais aux tissus. Nos techniciens **Certibiocide** distinguent les deux au premier regard, ainsi que leur grande rivale, dont les larves velues trouent les mêmes tapis : voir [anthrènes à Paris 16e](/anthrenes/paris-16). L’équipe part de Saint-Maurice, sept jours sur sept.',
    ],
  },
  chiffres: [
    { valeur: '159 386', texte: 'habitants dans le 16e, sur 16,4 km² en comptant le bois de Boulogne, et deux codes postaux pour un seul arrondissement.', source: GEO },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C : la durée de congélation retenue pour des textiles de collection, sous emballage étanche.', source: EH_FROID },
    { valeur: '7 à 10 mm', texte: 'la longueur d’une mite des vêtements adulte. Elle fuit la lumière et ne se nourrit pas : tout le mal vient de ses larves.', source: WIKI_TINEOLA },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire, blanc sale à rosée, qui quitte la nourriture pour tisser son cocon en hauteur.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Paris 16e : du dressing de Chaillot au grenier d’Auteuil',
    intro: 'Quatre quartiers administratifs, et derrière chaque porte une façon de conserver. Nous adaptons la recherche au bâti : hauteur sous plafond, dépendances, jardin, nombre de pièces fermées à l’année.',
    zones: [
      {
        nom: 'Chaillot et le Trocadéro (75116)',
        texte: 'Grands immeubles haussmanniens, musées, hôtels, ambassades. Les appartements y sont vastes, et certains ne servent que quelques semaines par an. Or une **chambre fermée**, volets clos, est un refuge parfait pour la mite des vêtements : ni courant d’air, ni aspirateur, ni passage. Nous visitons ces pièces en premier, rideaux compris, en soulevant l’ourlet des tentures doublées de laine et l’envers des tapis posés contre le mur.',
        photo: photoVille('paris-16', 'palais-de-chaillot.jpg', 'L’aile courbe et la colonnade du palais de Chaillot au-dessus des allées plantées du Trocadéro', 'Le **palais de Chaillot** : dans les grands appartements du quartier, une chambre fermée une partie de l’année mérite une visite anti-mites.', 'DiscoA340', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palais_de_Chaillot_(July_2022).jpg'),
      },
      {
        nom: 'Porte-Dauphine et l’avenue Foch (75116)',
        texte: 'Le long de l’**avenue Foch**, immeubles cossus et hôtels particuliers disposent de sous-sols généreux. On y descend les malles, les skis, les tapis d’été échangés contre ceux d’hiver. Un **vieux tapis à la cave** figure noir sur blanc parmi les sources d’infestation citées par l’université du Kentucky. Nous le déroulons sur place, nous l’examinons bord par bord, et il ne remonte qu’une fois assaini.',
        photo: photoVille('paris-16', 'avenue-foch.jpg', 'Une contre-allée et ses pelouses devant une rangée d’immeubles en pierre de taille', 'L’**avenue Foch** : un tapis de laine descendu au sous-sol d’un immeuble peut remonter avec des larves de mites.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: 'La Muette, Passy et le Ranelagh (75016)',
        texte: 'Autour de la **rue de Passy**, les commerces de bouche sont à deux pas et les cuisines bien remplies : fruits confits, farine de châtaigne, chocolat en réserve pour les invités. C’est le secteur où nous cherchons autant la **mite alimentaire** que celle des vêtements. Un indice permet de choisir vite : si les papillons apparaissent le soir près de l’office, on ouvre les boîtes ; s’ils s’enfuient d’un placard à manteaux, on ouvre les housses.',
        photo: photoVille('paris-16', 'jardin-du-ranelagh.jpg', 'Les hauts arbres et l’aire de jeux du jardin du Ranelagh à l’ombre', 'Le **jardin du Ranelagh** : à la Muette, nous contrôlons aussi bien les réserves de chocolat que les placards à manteaux.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_du_Ranelagh,_Paris_16e_49.jpg'),
      },
      {
        nom: 'Le vieil Auteuil et sa rue (75016)',
        texte: 'L’ancien village garde des rues étroites, de petits immeubles et des maisons avec jardin. Qui dit maison dit **combles**, et sous une toiture ancienne, des oiseaux ont pu nicher. Les plumes et la litière d’un nid abandonné entretiennent des mites des vêtements à l’insu de tous ; elles gagnent ensuite la chambre du dessous. Dans ce secteur, nous montons d’abord, puis nous descendons vers les penderies.',
        photo: photoVille('paris-16', 'rue-d-auteuil.jpg', 'Une placette arborée au carrefour de deux petites rues du vieil Auteuil', 'Le **vieil Auteuil** : sous les toits des maisons, un nid abandonné peut nourrir des mites avant qu’elles ne gagnent les chambres.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_d%27Auteuil,_rue_du_Buis,_Paris_16e_1.jpg'),
      },
      {
        nom: 'Hameaux, villas et résidences fermées (75016)',
        texte: 'Le **hameau Boileau**, la **villa Montmorency** et d’autres voies privées réunissent des maisons avec dépendances. Entre la buanderie, le garage et la maison d’amis, le foyer peut se trouver dans un bâtiment différent de celui où l’on constate les trous. Nous demandons donc un plan, même griffonné, et nous procédons **bâtiment par bâtiment**, en respectant les règles d’accès de la résidence.',
        photo: photoVille('paris-16', 'hameau-boileau.jpg', 'Maisons à colombages et auvents de tuiles derrière une grille couverte de lierre, le long d’une allée arborée du hameau Boileau', 'Le **hameau Boileau** : dans une propriété à plusieurs bâtiments, l’origine des mites n’est pas toujours dans la pièce abîmée.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1240184_Paris_XVI_hameau_Boileau_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Paris 16e : l’œil du technicien devant une armoire et un office',
    intro: 'Une belle pièce mérite un diagnostic exact. Comparez ces quatre images avec ce que vous avez sous les yeux, et photographiez votre trouvaille près d’une pièce de monnaie pour l’échelle.',
    items: [
      {
        nom: 'À l’office : la mite alimentaire',
        texte: 'Reconnaissable à son **aile bicolore**, grise puis cuivrée, elle loge dans les réserves : noix, farine, cacao, biscuits, croquettes du chien. Son traitement se joue donc dans les placards, jamais dans la chambre. Sa présence ne menace **aucun vêtement** : si vous la voyez passer devant un manteau, c’est un hasard de trajectoire.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** aux ailes grises et cuivrées : elle ne s’attaque ni à la laine ni à la fourrure.' },
      },
      {
        nom: 'Le même papillon, une fois sec',
        texte: 'Dans une résidence peu occupée, c’est l’insecte mort que l’on découvre au retour, sur le marbre d’une cuisine ou au fond d’une coupe. Vérifiez la **frontière entre les deux teintes** de l’aile, elle résiste au temps. Puis cherchez en l’air : les larves rosées grimpent se transformer à la jonction du mur et du plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte**, comme on en trouve au retour dans un appartement resté fermé.' },
      },
      {
        nom: 'Dans la penderie : la mite des vêtements',
        texte: 'Robe **dorée, uniforme**, sans tache ni bande. Elle court plus qu’elle ne vole et s’évanouit dans un pli dès que la porte s’ouvre. La femelle confie **40 à 50 œufs** à une étoffe d’origine animale. Le vêtement le plus exposé n’est pas le plus cher, c’est celui qui a été porté une soirée, puis rangé tel quel.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, uniformément dorée : elle vise la laine, la soie, la fourrure et les plumes.' },
      },
      {
        nom: 'Sur l’étoffe : la signature des larves',
        texte: 'Poil rasé par plaques sur une fourrure, trous irréguliers sur un tricot, bord de tapis dégarni : à la loupe, on distingue des **gaines de soie** et des grains de la teinte du tissu. Ce sont ces détails, et non la taille du trou, qui permettent de dire si l’attaque est **active ou ancienne**. Nous le précisons toujours avant de parler de restauration.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des larves** : observées de près, les traces disent si l’infestation est encore active.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une belle garde-robe du 16e attire les mites plus qu’un vestiaire ordinaire',
    paras: [
      'La première raison tient à **l’usage**. Un vêtement porté régulièrement est rarement atteint, car les larves supportent mal d’être dérangées. À l’inverse, une robe de soirée, un manteau de fourrure ou un habit de cérémonie passent onze mois dans l’ombre. Plus une garde-robe est riche, plus elle contient de pièces immobiles, et plus la mite a le choix.',
      'La deuxième tient à **l’espace**. Dans un grand appartement, on déplace un problème au lieu de le résoudre : les pulls troués partent dans la chambre d’amis, le tapis roulé dans le couloir de service. Les larves voyagent avec eux. Il arrive aussi que l’on accumule les armoires de famille, chacune avec ses couvertures et son odeur de naphtaline. Attention à ces souvenirs : le **paradichlorobenzène** des boules d’autrefois est interdit comme biocide en Europe depuis 2008.',
      'La troisième est le **calendrier**. Été à la mer, hiver à la montagne : pendant ces absences, la maison reste close et tiède. La mite des vêtements boucle son cycle en **un mois à deux ans** ; il suffit de quelques saisons de tranquillité pour passer d’une femelle égarée à un dressing entier. Une personne de confiance qui ouvre les portes, aère et passe l’aspirateur change la donne.',
      'La dernière concerne la **cuisine**. On reçoit, on garde de belles boîtes, on offre du chocolat, et le fond de placard se remplit de ce que l’on n’ose pas jeter. La mite alimentaire n’est pas snob : un paquet de semoule fait aussi bien l’affaire qu’une boîte de marrons glacés. Ici le remède est connu, tri complet et boîtes étanches, suivi d’un **traitement** des fentes si des cocons sont déjà en place.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 16e (75016, 75116) : une méthode pour les pièces de valeur',
    etapes: [
      { t: 'L’entretien et le devis', x: 'Vous décrivez les pièces atteintes, vous joignez des photos. Nous donnons un prix : **dès 120 € TTC pour une pièce**, devis gratuit pour un appartement complet, une maison ou un hôtel ([tarifs contre les mites](/tarifs/mites)). L’accès se règle avec vous ou avec le gardien.' },
      { t: 'L’inventaire', x: 'Avant tout geste, nous classons : **intact, douteux, atteint, à confier à un restaurateur**. Fourrures, tapis, tentures, sièges et coiffes sont examinés à la lampe, coutures ouvertes si possible. Vous gardez la liste, avec photos si vous le souhaitez.' },
      { t: 'Le traitement, matière par matière', x: 'Le meuble est vidé et **aspiré**, puis passé à la **vapeur sèche** quand sa finition le permet. Les étoffes suivent leur propre voie : lavage, pressing ou **froid**. Un insecticide professionnel est réservé aux fentes du bâti et aux plinthes, jamais au linge, aux fourrures ni aux aliments.' },
      { t: 'La veille', x: 'Un piège à phéromones discret reste dans l’armoire. S’il capture encore des mâles, nous le savons et vous aussi. La **garantie d’un an** couvre cette période, avec un nouveau passage si besoin, et une attestation peut être remise à un gestionnaire, à un syndic ou à un bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 16e (75016, 75116) : cinq situations de maison et d’appartement',
    cas: [
      { t: 'La fourrure sortie pour un mariage', x: 'Situation type : une étole reste deux ans en housse, et des touffes tombent quand on la secoue. Ne la brossez pas davantage. Nous l’isolons, contrôlons les pièces voisines, recommandons un **froid prolongé** et traitons l’armoire vide pendant ce temps.' },
      { t: 'Le grand tapis du salon', x: 'Le centre est superbe, le bord sous la bibliothèque est rasé. Les larves restent là où aucun pas ne les gêne. Imaginons trois mètres sur quatre : on travaille au sol, envers puis endroit, aspiration lente et **vapeur** si les teintures sont stables, et l’on inspecte aussi le parquet et le meuble au-dessus.' },
      { t: 'L’appartement retrouvé en septembre', x: 'Des papillons blonds dans l’entrée, d’autres, bicolores, dans la cuisine : les **deux mites à la fois**. Rien d’extraordinaire après un été clos. Nous menons deux recherches séparées, car aucun des deux foyers n’explique l’autre, puis un traitement unique en une seule visite quand la surface le permet.' },
      { t: 'La maison d’Auteuil et son grenier', x: 'Des trous reviennent dans la chambre du dernier étage, malgré un dressing neuf. L’origine peut se trouver au-dessus, dans un nid vide ou une malle. Tant que les combles ne sont pas visités, le dressing est repeuplé. Le traitement se fait **de haut en bas**.' },
      { t: 'L’hôtel et ses couvertures', x: 'Un client signale un plaid troué. Nous contrôlons la lingerie, la chambre, puis celles qui ont reçu le même lot. Le traitement se limite aux pièces concernées, et le personnel sait ensuite quoi regarder et où isoler. L’établissement garde un **rapport écrit**.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en location, en copropriété ou en succession dans le 16e : à qui revient la dépense ?',
    paras: [
      'Pour un propriétaire occupant, la question est vite tranchée. Elle se pose autrement dans une **location meublée** : tapis, rideaux et couvertures appartiennent au bailleur. S’ils arrivent déjà habités, le logement ne respecte pas l’exigence d’être **exempt d’infestation d’espèces nuisibles et parasites** (loi du 6 juillet 1989, article 6), critère que service-public.fr rattache au logement décent.',
      'En revanche, un lainage personnel rangé sale ou un paquet oublié dans la cuisine relèvent de l’occupant. Pour éviter le débat, faites figurer l’**état des textiles** dans l’état des lieux : bord des tapis, envers des coussins, doublures des rideaux. Trois photos suffisent, et elles protègent les deux parties.',
      'Dans une copropriété ou une résidence fermée, combles et locaux partagés sont du ressort du **syndic** ; leur désinsectisation peut être comprise dans les charges récupérables. En cas de succession, faites établir le diagnostic **avant le partage** : un tapis infesté ne devrait pas contaminer trois foyers d’un coup. Pour aller plus loin : [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon manteau de fourrure perd ses poils par plaques : est-ce une attaque de mites ?', a: 'C’est possible si les poils sont **coupés à la base** et si l’on voit des fils de soie ou des grains sombres sur le cuir. Un cuir desséché perd aussi ses poils, mais sans ces traces. Glissez la pièce dans une housse fermée et envoyez-nous un gros plan.' },
    { q: 'Comment traitez-vous un tapis de valeur dans un appartement du 16e ?', a: 'Sans hâte. Nous regardons la fibre, la teinture, l’âge, puis nous choisissons entre aspiration deux faces, vapeur sèche et froid. Pour une pièce fragile ou ancienne, nous préférons vous orienter vers un restaurateur plutôt que de prendre un risque avec votre bien.' },
    { q: 'Combien prévoir pour un traitement des mites à Paris 16e ?', a: 'Le premier prix est de **120 € TTC pour une pièce**. Une maison, un étage complet ou des dépendances demandent un devis, gratuit, établi à partir de vos images et du nombre de penderies ([consulter les tarifs](/tarifs/mites)).' },
    { q: 'Je n’occupe mon appartement de Chaillot qu’une partie de l’année : comment le protéger ?', a: 'Avant de partir, faites nettoyer les lainages, fermez-les en housse étanche, ouvrez les portes des placards vides et videz l’office des paquets entamés. Demandez à une personne de confiance d’aérer et d’aspirer sous les meubles. Un piège témoin dans l’armoire l’alertera.' },
    { q: 'Pouvez-vous intervenir discrètement, avec l’accord du gardien ?', a: 'Oui. Le véhicule peut venir sans inscription, nous nous présentons à la loge et nous ne parlons pas du motif de la visite. L’horaire se cale sur le règlement de l’immeuble ou de la résidence.' },
    { q: 'Le foyer peut-il être dans une dépendance de ma villa d’Auteuil ?', a: 'Oui. Un tapis au garage, une malle dans la buanderie, un nid sous l’avant-toit : la mite des vêtements s’établit là où l’on ne va plus. Donnez-nous la liste de tous les espaces, même ceux qui vous semblent sans intérêt.' },
    { q: 'Faut-il jeter une robe en soie percée par des larves ?', a: 'Pas forcément. Après un passage au froid ou au pressing, l’insecte est mort et le tissu peut être réparé. Attendez toutefois que l’armoire soit traitée avant de l’y remettre. Pour une pièce de créateur, prenez l’avis d’un atelier de restauration.' },
    { q: 'J’habite près du bois de Boulogne : les mites viennent-elles du bois ?', a: 'Non. Celles qui vous occupent vivent dans les maisons, les nids et les réserves. En lisière, la vraie question est celle des **oiseaux** : nids sous les tuiles et graines à mésanges sur le balcon nourrissent l’une et l’autre espèce.' },
    { q: 'Ma cuisine de Passy est envahie de petits papillons : mes vêtements sont-ils menacés ?', a: 'Non, s’il s’agit de la mite alimentaire. Elle ne s’intéresse qu’à la farine, aux fruits secs, au chocolat ou aux graines. Vérifiez les ailes : claires puis cuivrées, vos pulls ne craignent rien. Notre guide sur [ce qui distingue les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aidera.' },
    { q: 'Quelle température faut-il pour congeler un pull en cachemire ?', a: 'Entre **−18 et −20 °C**, pendant deux semaines au minimum. Chassez l’air du sac, fermez-le bien, et laissez-le revenir à température ambiante avant de l’ouvrir : l’humidité se dépose alors sur le plastique et non sur la maille.' },
    { q: 'Une armoire en cèdre ou en camphrier protège-t-elle mes affaires ?', a: 'Ne vous y fiez pas. L’université du Kentucky juge le cèdre rarement efficace. Un meuble odorant reste un beau meuble, mais il faut y ranger des vêtements **propres et enfermés**, comme dans n’importe quel autre.' },
    { q: 'Avez-vous le droit de pulvériser un produit dans mon dressing ?', a: 'Nous pouvons traiter les fentes du bâti, dressing vidé, avec un produit professionnel. Nous ne traitons ni les vêtements ni la literie : c’est contraire aux recommandations universitaires et aux nôtres. Si la vapeur et l’aspiration suffisent, nous en restons là.' },
    { q: 'Pourquoi trouve-t-on les trous surtout au col et sous les bras ?', a: 'Parce que la **transpiration** attire les larves. Une chemise de laine portée une seule soirée en garde assez pour être choisie. C’est aussi pour cela que les revers, les poignets et les entrejambes sont les premiers endroits que nous examinons.' },
    { q: 'Des larves peuvent-elles vivre dans un fauteuil ou un piano ?', a: 'Oui, dès qu’il y a de la laine, du feutre ou des plumes. Un siège capitonné et les garnitures de feutre d’un instrument offrent nourriture et obscurité. N’appliquez rien vous-même : signalez l’objet, nous adapterons l’intervention, au besoin avec le professionnel qui l’entretient.' },
    { q: 'Que faire des provisions d’une cuisine infestée ?', a: 'Tout ouvrir, garder les conserves et les bocaux scellés, évacuer ce qui porte des fils ou des grumeaux. Une denrée sèche saine mais exposée peut passer **quatre jours à −18 °C** avant de rejoindre une boîte étanche. Les bouquets séchés et les épis décoratifs sont à contrôler aussi.' },
    { q: 'La mite des vêtements provoque-t-elle des boutons ?', a: 'Elle ne pique pas et ne transmet pas de maladie connue ; des allergies restent possibles. Devant des piqûres, songez plutôt aux [puces à Paris 16e](/puces/paris-16) si un animal vit avec vous, et consultez un médecin en cas de réaction.' },
    { q: 'Les antimites achetés en droguerie valent-ils un traitement professionnel ?', a: 'Non. Ils parfument l’armoire et peuvent éloigner un adulte, pendant que les larves continuent dans l’épaisseur du tapis. Se débarrasser des mites suppose de trouver chaque pièce atteinte et de traiter le meuble, ce qu’un sachet ne fera jamais.' },
    { q: 'Intervenez-vous aussi à Neuilly, à Boulogne ou dans le 17e ?', a: 'Oui. Voyez [mites à Neuilly-sur-Seine](/mites/neuilly-sur-seine), [mites à Boulogne-Billancourt](/mites/boulogne-billancourt), [mites à Issy-les-Moulineaux](/mites/issy-les-moulineaux), [mites à Paris 17e](/mites/paris-17), [mites à Paris 8e](/mites/paris-8) et, sur l’autre rive, [mites à Paris 7e](/mites/paris-7).' },
    { q: 'Au bout de combien de temps peut-on remettre les vêtements dans l’armoire ?', a: 'Après une aspiration et de la vapeur, dès que le meuble est sec. Après un produit dans les fentes, une fois le délai indiqué par le technicien écoulé. Dans les deux cas, seuls des vêtements **lavés, pressés ou congelés** y retournent.' },
    { q: 'Pouvez-vous inspecter une garde-robe entière avant un déménagement ?', a: 'Oui, et c’est le meilleur moment : tout est sorti, et l’on évite d’emporter des larves dans le nouveau logement. L’inspection et le traitement éventuel sont chiffrés ensemble, au téléphone ou sur photos, au 07 68 07 72 19.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('16e arrondissement de Paris', 'quartiers, codes postaux, Auteuil, Passy, Chaillot, bois de Boulogne'),
    UKY_609,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_612,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Protéger ses étoffes des mites à Paris 16e (75016, 75116) : le résumé',
      points: [
        '**Ce qui dort est mangé** : les pièces rarement portées sont les premières visées.',
        '**Aucun produit** sur les vêtements, les fourrures, la literie ou la nourriture.',
        '**Le froid** prolongé convient aux matières que la chaleur abîme.',
        '**Cave, combles, dépendances** : la source est parfois loin du trou.',
        '**Deux espèces** peuvent cohabiter, sans aucun lien entre elles.',
        '**Prix** : dès 120 € TTC une pièce, devis gratuit pour une maison ou un étage ([tarifs](/tarifs/mites)).',
        '**Urgence** : visite possible 7j/7, discrète, avec un an de garantie.',
      ],
    },
    barometre: 'Les recommandations de conservation viennent d’organismes qui veillent sur des collections textiles, les données sur l’insecte de travaux universitaires : liens en bas de page. Voir aussi notre dossier [mites des vêtements : origine et traitement](/blog/mites-vetements-origine-traitement-prevention) et, pour l’office, [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Trou de mite, accroc ou usure ? Avant de confier une pièce à la couture, passez par [l’outil d’identification des nuisibles](/identifier-nuisible) : réparer un vêtement encore habité ne sert à rien.',
    methodes: {
      titre: 'Élimination des mites sans abîmer : cinq techniques et leurs limites',
      intro: 'Chaque méthode a un défaut, et nous préférons vous le dire. C’est leur combinaison qui protège à la fois le logement et les objets.',
      items: [
        { t: 'Le froid, patient', x: 'Excellent pour cachemires, soies et plumes. Sa limite : la durée et la taille du congélateur. Un tapis de salon n’y entre pas, un sac de pulls sans difficulté.' },
        { t: 'La vapeur sèche, immédiate', x: 'Très utile sur moquettes, tapis stables, matelassures et boiseries tolérantes. Sa limite : elle agit au contact et ne protège pas la semaine suivante. Nous l’évitons sur un vernis ou une teinture fragile.' },
        { t: 'L’aspiration, indispensable', x: 'Elle retire œufs, larves et poussières de laine dans les rainures de parquet, les glissières et les bords de tapis. Sa limite : seule, elle laisse échapper ce qui est logé en profondeur.' },
        { t: 'L’insecticide, en dernier recours', x: 'Appliqué par un technicien Certibiocide dans les fentes et derrière les plinthes, il atteint des larves inaccessibles. Sa limite est une règle : jamais sur l’étoffe.' },
        { t: 'Le piège, en sentinelle', x: 'Petit carton collant parfumé d’une phéromone, il ne retient que des mâles. Sa limite : il compte, il ne guérit pas. C’est tout ce que nous lui demandons.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre équipe apporte face aux mites dans le 16e',
      items: [
        { t: 'Le respect des objets', x: 'Un essai sur une zone cachée, un geste lent, une main légère : le remède ne doit pas faire plus de dégâts que l’insecte.' },
        { t: 'Une parole franche', x: 'Pièce sauvable, réparable ou condamnée : vous l’entendez sur place, sans promesse de façade.' },
        { t: 'La confidentialité', x: 'Véhicule neutre sur demande, passage à la loge, aucun commentaire dans l’escalier.' },
        { t: 'La vue d’ensemble', x: 'Du sous-sol aux combles et de l’office au dressing, une même personne suit la piste jusqu’au bout.' },
        { t: 'Une compétence certifiée', x: 'Le Certibiocide encadre l’usage professionnel des biocides ; il va de pair avec le choix de s’en passer quand c’est possible.' },
        { t: 'Des horaires souples', x: 'Avant un départ, un samedi, un soir de semaine : le prix annoncé ne change pas.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien dans le 16e : ne pas aggraver les dégâts des mites',
      faire: [
        'Poser une **housse fermée** autour de chaque pièce atteinte, sans la secouer.',
        'Ouvrir la **pièce condamnée** et y laisser entrer la lumière du jour.',
        'Dresser la **liste des lainages** qui n’ont pas quitté l’armoire depuis un an.',
        'Soulever le **bord des tapis** contre les murs et sous les gros meubles.',
        'Prévenir la **personne qui entretient** le logement, elle a peut-être vu les premiers signes.',
      ],
      eviter: [
        'Porter les vêtements suspects dans une **autre penderie**.',
        'Passer un tapis ancien à la **machine à vapeur** de ménage sans essai.',
        'Confier une fourrure à la couture **avant** qu’elle soit débarrassée des larves.',
        'Garnir l’armoire de **naphtaline** ou de boules retrouvées dans une malle.',
        'Conclure trop vite : une **ceinture ou un bijou** fait aussi des trous.',
      ],
      note: 'Pas de soie, mais de petites dépouilles brunes et poilues sur le tapis ? Lisez [origine et traitement des anthrènes](/blog/anthrenes-origine-traitement) : la réponse n’est pas tout à fait la même.',
    },
    tarifsIntro: 'Un dressing, un étage, une maison avec dépendances : dans le 16e, les surfaces varient du simple au décuple. Le devis tient compte des pièces à visiter et du soin que demandent les textiles, et il vous engage seulement quand vous l’acceptez.',
    garantie: {
      titre: 'La garantie après un traitement anti-mites à Paris 16e',
      paras: [
        'Nous conseillons un petit rituel : **ouvrir la penderie une fois par mois** pendant l’année qui suit, regarder le piège, passer la main au fond. Une capture isolée au début se note et ne s’interprète pas seule.',
        'Si une larve vivante ou un trou neuf apparaît, la **garantie d’un an** nous fait revenir. Nous reprenons l’inventaire de la première visite, recherchons la pièce qui n’avait pas été montrée, et traitons à nouveau si besoin. Elle repose sur une condition de bon sens : que les étoffes acquises ou rapportées entre-temps aient été contrôlées avant de rejoindre les autres.',
      ],
    },
    pros: {
      titre: 'Hôtels, résidences et métiers du textile dans le 16e : prévenir les mites',
      intro: 'Dans un arrondissement de musées, d’ambassades et d’hôtels, un plaid troué se remarque. Notre travail consiste à ce qu’il n’y ait rien à remarquer.',
      items: [
        { t: 'Hôtels et résidences de standing', x: 'Lingerie, moquettes, rideaux et plaids sont inspectés par roulement. Le traitement se glisse entre deux arrivées, avec un plan d’étage annoté.' },
        { t: 'Dépôts-ventes, retoucheurs, ateliers', x: 'Une seule pièce infestée peut toucher tout un portant. Nous aidons à mettre en place une mise à l’écart des entrées et un contrôle des coutures.' },
        { t: 'Cuisines de réception', x: 'Farines, noix, chocolat de couverture : contrôle des réserves et traces écrites, en accord avec le règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Gestionnaires et conciergeries', x: 'Un interlocuteur unique, des clés prises à la loge, un rapport de traitement par logement : voir notre page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Une garde-robe sans mites dans le 16e : cinq principes de conservation',
      items: [
        { t: 'Faire tourner', x: 'Porter, aérer, déplacer : une étoffe que l’on bouge est une étoffe que l’on protège. Même un manteau de cérémonie peut sortir une fois par trimestre.' },
        { t: 'Nettoyer avant la housse', x: 'Une soirée laisse des traces invisibles de sueur et de repas. Le pressing se fait avant le rangement, pas avant la prochaine sortie.' },
        { t: 'Aérer les pièces fermées', x: 'Volets ouverts et aspirateur le long des plinthes, au moins une fois par mois : l’obscurité et le calme sont les deux alliés de l’insecte.' },
        { t: 'Contrôler ce qui entre', x: 'Héritage, vente aux enchères, dépôt-vente : tout lainage nouveau reste isolé le temps d’un examen, ou passe au froid.' },
        { t: 'Alléger l’office', x: 'Mieux vaut trois bocaux terminés que douze boîtes entamées. Les chocolats offerts se datent, les fleurs séchées se renouvellent.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 16e (75016, 75116) : sauver une pièce, agir vite',
      paras: [
        'Une robe de famille attaquée à quelques semaines d’un mariage, des larves sur un tapis de grande valeur, une réception dont les réserves sont infestées : chaque nuit compte pour l’étoffe. En pareille **urgence**, nous prenons l’appel tous les jours, y compris le soir et les jours fériés, sans majoration.',
        'Joignez-nous au **07 68 07 72 19** ou sur WhatsApp avec deux photos, une de près et une de la pièce. Votre **exterminateur de mites** vous dit comment isoler l’objet, puis organise l’inspection et le traitement avec vous ou votre gardien.',
      ],
    },
    mairieNote: 'La **mairie du 16e**, avenue Henri-Martin, n’a pas à connaître d’un tapis mité ou d’un placard infesté. Entre particuliers, tout se règle avec le **bailleur**, le **gestionnaire** ou l’association des propriétaires d’une voie privée.',
  },
}

export default fiche
