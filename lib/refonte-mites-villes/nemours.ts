// Mites à Nemours (25/12/2026). Angle : l’atelier et ses éclats. Dans la ville du musée départemental de Préhistoire, où des ateliers de taille ont laissé des milliers d’éclats de pierre, on localise le foyer comme un atelier : là où les débris (soie, crottes, mues, grains collés) sont les plus denses, l’insecte a travaillé.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/nemours.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77333', 'Nemours')
const INSEE = { label: 'Insee, dossier complet, Nemours (77333) : logements par type et époque de construction, statut d’occupation, capacité hôtelière, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77333' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur les sites préhistoriques de Nemours, des tailleurs de pierre ont laissé des outils et des milliers d’éclats. C’est par les éclats que l’on retrouve l’atelier. Les mites travaillent de la même façon : le papillon file, mais la soie, les crottes et les grains collés restent sur place. Nous lisons ces débris, nous remontons au foyer, et nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Nemours (77140) : trouver l’atelier des mites',
    paras: [
      'Un papillon ne dit pas où il est né. Il vole, il se pose, il se perd dans un rideau. Ses **larves**, elles, laissent des traces à l’endroit exact où elles ont mangé. Voilà ce que cherche une **société de désinsectisation** quand elle entre chez vous : non pas l’insecte le plus visible, mais l’endroit où les restes s’accumulent. Quelques débris signalent un passage ; un amas signale un atelier.',
      'Les deux mites n’ont ni les mêmes outils ni la même matière première. La **mite alimentaire** transforme la farine, les noix, le chocolat ou les croquettes, et y laisse un feutrage de soie. La **mite des vêtements** entame la laine, la fourrure, la plume, le feutre ou le cuir, et dépose des grains de la couleur du tissu. Un bon regard sur les restes indique déjà laquelle est à l’œuvre, donc quel traitement prévoir.',
      'Dans le sud de la Seine-et-Marne, Nemours réunit **12 889 habitants** sur **10,12 km²** (Insee), au bord du Loing. Nos techniciens **Certibiocide** la rejoignent depuis Saint-Maurice par l’A6, chaque jour de la semaine. Des piqûres en ligne sur la peau ? La page [punaises de lit à Nemours](/punaises-de-lit/nemours) vous concerne davantage. Des crottes noires et un sac percé ? Voyez [dératisation à Nemours](/deratisation/nemours).',
    ],
  },
  chiffres: [
    { valeur: '15,8 %', texte: 'des résidences principales de Nemours datent d’avant 1919 : planchers, greniers et placards muraux où les débris restent en place longtemps.', source: INSEE },
    { valeur: '55,3 %', texte: 'des logements sont des appartements, et 44,4 % des maisons : la recherche change d’un quartier à l’autre, les traces restent les mêmes.', source: INSEE },
    { valeur: '100 à 300 œufs', texte: 'déposés par une femelle de mite alimentaire : un atelier discret peut compter un grand nombre d’ouvriers en peu de temps.', source: WIKI_EN_PLODIA },
    { valeur: '1 mois à 2 ans', texte: 'pour le développement de la mite des vêtements : l’amas de débris raconte parfois une histoire déjà longue.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Nemours : où les traces s’accumulent, du château au Mont Saint-Martin',
    intro: 'Les débris se conservent mieux dans certains logements que dans d’autres. Voici, secteur par secteur, l’endroit où nous posons la lampe en premier.',
    zones: [
      {
        nom: 'Le centre ancien, au pied du château',
        texte: 'Autour du **château**, élevé au XIIe siècle, subsistent des maisons à pans de bois. Dans un vieux logement, l’atelier peut être **au ras du plancher** : entre deux lames, sous une plinthe, au fond d’un placard mural. La poussière de laine s’y tasse et les larves n’ont plus besoin de monter dans l’armoire. Nous aspirons fente après fente, et nous regardons ce qui sort avant de passer à la suivante.',
        photo: photoVille('nemours', 'chateau.jpg', 'Le château de Nemours vu de l’autre rive du Loing', 'Le **château de Nemours** : dans les logements anciens du centre, les traces de mites se cherchent entre les lames du plancher.', 'MOSSOT, retouche Pline', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chateau_de_Nemours_vu_depuis_la_rive_du_Loing_photo_retouchee.JPG'),
      },
      {
        nom: 'Le Grand-Pont et les commerces',
        texte: 'De chaque côté du **Grand-Pont**, achevé en 1804, un même immeuble peut réunir une boutique au rez-de-chaussée et des logements aux étages. Côté réserve, l’atelier se repère **au pied des rayonnages** : poudre de farine, grains soudés, fils au dos d’un carton. Côté logement, commencez par le placard où se trouvent les fruits secs. Deux séries de traces séparées par un escalier ne prouvent pas un lien ; il faut les comparer.',
        photo: photoVille('nemours', 'grand-pont.jpg', 'Les arches du Grand-Pont de Nemours et leurs jardinières fleuries', 'Le **Grand-Pont de Nemours** : dans une réserve de commerce, les restes de mites alimentaires s’amassent au bas des rayonnages.', 'Kurillos77', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Le_Grand-Pont_de_Nemours.jpg'),
      },
      {
        nom: 'Le quai de Fromonville',
        texte: 'Les maisons s’alignent entre l’eau et un coteau boisé. Quand un logement est tout en hauteur, l’atelier peut se trouver **sous le toit** et les éclats plus bas : une mite aperçue dans l’escalier, un trou dans un plaid du séjour. Un nid abandonné, avec ses plumes, mérite un coup d’œil. À l’autre bout, un local au bord de la rivière peut garder un gilet de laine ou un sac de graines.',
        photo: photoVille('nemours', 'fromonville.jpg', 'Les maisons du quai de Fromonville au bord du Loing, sous un coteau boisé', 'Le **quai de Fromonville** : dans une maison étroite et haute, le foyer de mites peut être sous le toit et les dégâts au séjour.', 'Baidax', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2025-05-10_13-11-44_-_Nemours_-_Loing.jpg'),
      },
      {
        nom: 'Le Mont Saint-Martin',
        texte: 'Ce grand ensemble, bâti de **1965 à 1979**, est alimenté par un **réseau de chaleur**. Des appartements chauffés régulièrement conviennent à la mite alimentaire, dont les papillons apparaissent à partir d’environ 20 °C, même au cœur de l’hiver. Le point à vérifier est **derrière le meuble de cuisine**, surtout près d’un conduit. Un signalement au bailleur, avec photos, permet de vérifier aussi les logements d’à côté.',
      },
      {
        nom: 'Le long du canal du Loing',
        texte: 'Maisons avec jardin, abris, garages : les annexes comptent ici autant que la cuisine. L’atelier peut se cacher **dans le sac du bas**, celui que l’on n’a pas remué depuis le dernier achat : graines pour oiseaux ou croquettes. Soulevez-le. S’il laisse une auréole de poudre et de fils sur le sol, inutile de chercher ailleurs pour l’instant. Refermez-le dans un second sac et sortez-le.',
        photo: photoVille('nemours', 'canal.jpg', 'Le canal du Loing et ses berges fleuries à Nemours', 'Le **canal du Loing** : au garage ou dans l’abri, un vieux sac de graines posé au sol peut être l’atelier des mites alimentaires.', 'Dominique Mollicone', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nemours0.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Nemours : deux insectes, deux sortes de restes',
    intro: 'Pour chaque photo, nous indiquons ce que l’insecte laisse derrière lui. C’est ce détail, plus que l’animal, qui permettra de le localiser.',
    items: [
      {
        nom: 'L’ouvrier de la farine, une fois adulte',
        texte: 'La **mite alimentaire** se reconnaît au contraste de ses ailes, clair près du corps, cuivré à la pointe. À ce stade, elle ne travaille plus vos provisions, elle se reproduit. Elle ne laisse derrière elle que des œufs. Pour trouver l’atelier, tournez-lui le dos et ouvrez les denrées : c’est la génération suivante qui signe.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** adulte : elle indique l’espèce, pas l’emplacement du foyer.' },
      },
      {
        nom: 'Le reste le plus parlant de la cuisine',
        texte: 'Un insecte mort est déjà un débris. Comptez-les. **Un seul** sur une étagère peut être tombé là par hasard ; **plusieurs au même endroit** forment un amas, donc une piste. Vérifiez alors les sachets à portée de main : fils tendus, grumeaux, larve blanchâtre à rosée d’un peu plus d’un centimètre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : isolée, elle ne prouve rien ; à plusieurs, elles désignent une étagère.' },
      },
      {
        nom: 'La petite ombre blonde des armoires',
        texte: 'De teinte **dorée**, sans dessin, longue d’un centimètre au maximum, la **mite des vêtements** adulte ne ronge rien. Elle a pourtant laissé quelque chose : 40 à 50 œufs par femelle, sur une fibre animale. Elle s’éloigne peu, ce qui fait d’elle un bon indice de proximité. Cherchez dans un rayon de quelques cintres.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle quitte rarement le voisinage des lainages, son atelier est tout près.' },
      },
      {
        nom: 'L’étoffe, comme une pièce d’atelier',
        texte: 'Voici le plan de travail lui-même. **Fibres coupées**, granulés assortis au tissu, tubes de soie : tout est là, au même endroit. Le col, les revers et les coutures concentrent les dégâts, parce que la sueur y attire les larves. Si vous trouvez des mues velues et aucune trace de soie, l’artisan est différent : c’est l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu travaillé par les larves de mites** : fibres et crottes réunies marquent l’emplacement du foyer.' },
      },
    ],
  },
  local: {
    titre: 'Lire les débris de mites dans un logement de Nemours',
    paras: [
      'La **densité** d’abord. Trois crottes sur une épaule de manteau, trente sur la manche d’un autre : c’est le second qui nourrit les larves, même si le premier a un trou plus visible. En cuisine, la règle est identique. Un fil dans la semoule compte moins qu’un bloc de grains soudés dans la boîte de noisettes. Avant de jeter, comparez ; le plus chargé des deux est l’origine probable.',
      'L’**épaisseur** ensuite. Une infestation récente laisse un voile, une infestation ancienne un vrai feutrage, avec des mues, des cocons vides et plusieurs tailles de larves. L’université du Kentucky donne un repère simple : plus les insectes sont abondants, plus il y a longtemps que cela dure. Un amas épais annonce qu’il faudra chercher aussi les ateliers secondaires, ceux que les premières larves sont allées ouvrir ailleurs.',
      'La **dispersion** enfin. Dans une cuisine, des cocons s’éparpillent au plafond et dans les perçages, car la larve repue s’en va. Ces éclats éloignés ne sont pas le foyer, et les nettoyer seuls ne change rien. Dans une armoire, au contraire, les traces restent groupées. À l’échelle d’une maison ancienne de Nemours, on peut donc trouver un atelier de laine en pleine activité dans une pièce et aucun signe dans celle d’à côté.',
      'Reste la question des **logements sans occupant**. L’Insee en compte 841 dans la commune, soit 12,8 % du parc. Un appartement fermé avec un paquet de farine et un tapis garde ses ateliers en activité, sans que personne ne balaie les éclats. Pour les voisins, les papillons semblent venir de nulle part. Si vos propres placards sont nets, signalez-le par écrit au bailleur ou au syndic.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Nemours (77140) : de l’éclat au foyer, en quatre temps',
    etapes: [
      { t: 'Examiner vos trouvailles', x: 'Photographiez l’insecte, mais surtout les restes : fils, grains, trous. Ils nous disent l’espèce et l’ancienneté. Le prix suit : **à partir de 120 € TTC** pour une seule pièce, sur devis pour plusieurs pièces, une maison ou un professionnel ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'Localiser l’atelier', x: 'Le technicien suit la densité des débris, d’une étagère à l’autre, d’un cintre au suivant, et ne s’arrête qu’au point le plus chargé. Il contrôle aussi grenier, cave et garage. Tout ce qui est irrécupérable part en sac fermé.' },
      { t: 'Débarrasser et traiter', x: '**Aspirer** d’abord, pour retirer œufs, larves et poussière nourricière. Passer la **vapeur sèche** là où le support l’admet. Confier au **froid** les textiles délicats. Réserver l’**insecticide ciblé** aux fentes où des larves subsistent. Aucun produit ne touche vos aliments, vos vêtements ni votre lit.' },
      { t: 'Vérifier que le sol reste net', x: 'Un endroit nettoyé qui se recouvre de débris frais trahit une activité. Un endroit qui reste propre rassure. Les pièges à phéromones complètent cette lecture en captant les mâles. La **garantie d’un an** couvre un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Nemours (77140) : cinq ateliers types et leurs éclats',
    cas: [
      { t: 'Une poudre qui revient près du four', x: 'Situation type : la cuisine est propre, mais une poussière fine revient toujours au même endroit. En tirant le meuble, on découvre un sachet d’amandes tombé là. Tout l’atelier tient dans deux cents grammes. Il est retiré, le vide aspiré, les fentes traitées.' },
      { t: 'Le placard mural d’une vieille maison', x: 'Imaginons des tablettes de bois brut, un mur irrégulier, une couverture de laine pliée depuis des années. Les crottes forment une ligne au fond de la tablette. On soigne la couverture, on aspire l’interstice, et la vapeur sèche ou un insecticide ciblé termine le travail.' },
      { t: 'L’appartement chauffé en continu', x: 'Des papillons de décembre à mars, sans pause. Les bocaux sont fermés, sauf la boîte de céréales du matin, remise en rayon avec sa languette. Les fils se trouvent sous le sachet intérieur. Une boîte à joint, un traitement du meuble, et le piège reste enfin vide.' },
      { t: 'La malle de costumes d’une troupe', x: 'Un cas imaginé : gilets de feutre, plumes, cols de fourrure, utilisés deux fois l’an. Au fond de la malle, une couche de granulés et de fibres. Chaque pièce est examinée à part ; la malle, elle, est aspirée et traitée vide avant de resservir.' },
      { t: 'La réserve d’une boulangerie', x: 'Des grains collés au pied d’une palette, rien sur les étagères. L’atelier est dessous, dans la farine tombée entre les lattes. Nous faisons dégager la zone, l’aspirons, traitons les joints du sol, et laissons des pièges pour suivre la suite.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Nemours : les traces peuvent-elles dire qui doit payer ?',
    paras: [
      'Elles y aident. Un voile récent dans un paquet acheté par l’occupant, un pull troué qui lui appartient : le foyer est né dans le logement habité, et l’**occupant** prend le traitement à sa charge. À Nemours, **56,8 %** des ménages sont locataires (Insee) ; dans cette situation, ils paient comme le ferait un propriétaire.',
      'Une couche ancienne trouvée le jour de l’emménagement raconte autre chose. Des cocons vides derrière la cuisine équipée ne peuvent pas être l’œuvre de quelqu’un qui vient d’arriver. L’article 6 de la loi du 6 juillet 1989 demande au **bailleur** un logement décent et exempt d’espèces nuisibles et parasites. Photographiez avant de nettoyer : une fois les débris aspirés, la preuve est partie avec eux.',
      'Cave commune, grenier partagé, local à poubelles : le **syndic** ou le bailleur de l’immeuble fait intervenir l’entreprise, et la dépense entre dans les charges récupérables. Notre attestation précise l’espèce et les endroits où elle a été trouvée. Pour le reste, reportez-vous à [qui paie contre les nuisibles, en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-mites à Nemours ?', a: 'Comptez **120 € TTC au départ** pour une pièce, cuisine ou penderie. Au-delà, le devis est gratuit. Le week-end et la soirée n’entraînent aucun supplément ([tarifs mites](/tarifs/mites)).' },
    { q: 'Quelles traces photographier en priorité ?', a: 'Les fils dans un paquet, les grains collés, les crottes sur un tissu, le cocon dans un angle. Prenez une vue large de l’endroit, puis un gros plan. Une image des restes vaut parfois mieux qu’un papillon flou.' },
    { q: 'Comment reconnaître des crottes de mite sur un vêtement ?', a: 'Ce sont de très petits grains, de la **même couleur que le tissu**, mêlés à des fibres coupées et à de la soie. Bleus sur un pull bleu, gris sur un gris : on les prend pour des bouloches. Secouez la pièce au-dessus d’un papier clair pour les distinguer.' },
    { q: 'J’habite au Mont Saint-Martin : le chauffage collectif favorise-t-il les mites ?', a: 'La chaleur accélère leur cycle, sans les créer. Dès 20 °C environ, la mite alimentaire donne des papillons toute l’année. Protégez vos denrées comme en été, même en janvier, et prévenez le bailleur si plusieurs logements sont touchés.' },
    { q: 'Ma maison du centre a des planchers anciens : comment être sûr qu’il n’y a rien dessous ?', a: 'On ne démonte pas un plancher pour le savoir. L’aspiration des joints fait remonter fibres, mues ou larves s’il y en a. Si rien ne vient après un passage soigneux, nous reportons la recherche sur les tapis et les placards.' },
    { q: 'Je loue un meublé près du Loing pour les vacances : que vérifier entre deux locataires ?', a: 'Ce que les occupants laissent : fond de farine, thé, biscuits. Regardez aussi les plaids de laine et les oreillers en plume. Ne gardez dans la cuisine que des contenants fermés, et inspectez les angles du plafond au moment du ménage.' },
    { q: 'Les silos à céréales au bord du canal expliquent-ils des mites dans les maisons ?', a: 'Rien ne permet de l’affirmer. Un foyer domestique se trouve dans une denrée stockée chez soi, et c’est là qu’il faut regarder. Un paquet infesté au fond d’un placard suffit à expliquer des papillons pendant des mois.' },
    { q: 'Je range des graines et des outils dans un abri de jardin : lequel des deux risque quelque chose ?', a: 'Les graines, que la mite alimentaire apprécie. Les outils, non, à moins d’avoir un étui de cuir ou de feutre, qui peut intéresser la mite des vêtements. Un bidon étanche pour les premières, une boîte fermée pour les seconds.' },
    { q: 'Faut-il nettoyer avant votre arrivée ?', a: 'Pas l’endroit où vous avez trouvé des traces. En le balayant, vous effacez la piste. Sortez seulement l’aliment manifestement infesté, dans un sac noué, après l’avoir photographié. Le reste de la maison se nettoie comme d’habitude.' },
    { q: 'Une étagère nettoyée se couvre à nouveau de poudre : que faut-il en penser ?', a: 'Qu’une activité continue juste au-dessus ou derrière. Regardez la sous-face de la tablette supérieure, les perçages, le dos du meuble. Si vous ne trouvez rien, c’est typiquement le cas où notre passage fait gagner du temps.' },
    { q: 'Les larves de mite alimentaire mangent-elles à travers les emballages ?', a: 'Un carton, un papier ou un plastique fin ne constituent pas une protection fiable. Préférez le verre ou le plastique épais, avec couvercle à joint. C’est la meilleure façon de garder les débris, s’il y en a, dans un seul récipient.' },
    { q: 'Que faire d’un manteau de fourrure ancien ?', a: 'L’examiner poil et doublure, sous une bonne lumière. Des poils qui viennent par touffes ou des granulés au col sont mauvais signe. Pour une pièce ancienne, demandez l’avis d’un spécialiste du nettoyage, ou choisissez le froid prolongé, en sac étanche.' },
    { q: 'Le congélateur de la maison suffit-il pour un lainage ?', a: 'Oui s’il tient **entre −18 et −20 °C pendant deux semaines au moins**, avec le vêtement emballé hermétiquement. Pour un petit sac de graines, quatre jours à −18 °C sont indiqués par l’université du Kentucky. Les meubles, eux, demandent un autre traitement.' },
    { q: 'Combien de pièges faut-il poser ?', a: 'Un par pièce à surveiller, pas davantage. Ils n’attrapent que les mâles d’une espèce et n’arrêtent pas la reproduction. Leur rôle est de confirmer, semaine après semaine, que l’atelier est bien fermé.' },
    { q: 'Le traitement à la vapeur sèche laisse-t-il des traces d’eau ?', a: 'La vapeur sèche contient très peu d’eau, mais nous restons prudents avec les bois cirés, les papiers peints et les teintures fragiles. Le technicien vérifie le support avant de commencer. Si le risque est réel, il choisit l’aspiration seule ou le froid.' },
    { q: 'Je suis allergique : les débris de mites posent-ils problème ?', a: 'Des réactions allergiques sont possibles avec la mite des vêtements. Dites-le-nous à l’appel. Pour ramasser les débris, préférez l’aspirateur au balai. Pour des symptômes, seul un médecin peut vous conseiller. Aucune de ces mites ne pique.' },
    { q: 'Les anciennes boules blanches retrouvées dans une armoire sont-elles à garder ?', a: 'Non, ne les utilisez pas. Certaines contenaient du paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008. Et leur présence n’a pas empêché les larves, si vous voyez des traces dans la même armoire.' },
    { q: 'Que se passe-t-il si je retrouve des débris trois mois après le traitement ?', a: 'Vérifiez d’abord s’ils sont récents : nettoyez, attendez une semaine, regardez. S’ils réapparaissent, appelez-nous. La garantie court pendant un an, et nous revenons si besoin localiser ce qui les produit.' },
    { q: 'Où d’autre intervenez-vous dans le sud de la Seine-et-Marne ?', a: 'Dans tout le département et dans l’ensemble de l’Île-de-France. La page [traitement contre les mites](/services/mites) réunit la méthode, les prix et les villes déjà présentées. Si la vôtre n’y figure pas, appelez-nous : nous vous répondrons.' },
    { q: 'Comment vous joindre un dimanche ?', a: 'Comme un mardi : par téléphone au **07 68 07 72 19** ou sur WhatsApp. Un **exterminateur** regarde vos photos, vous donne un premier avis et un prix. Le devis est gratuit et ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Nemours', 'sites préhistoriques, musée de Préhistoire, château, Mont Saint-Martin, réseau de chaleur, Loing et canal'),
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
      titre: 'Se débarrasser des mites à Nemours (77140) : 7 choses que disent les débris',
      points: [
        '**De la soie dans un aliment** : mite alimentaire, ouvrez tous les paquets.',
        '**Des grains couleur du tissu** : mite des vêtements, sortez les lainages.',
        '**Un amas** plutôt qu’un reste isolé : le foyer est là.',
        '**Un feutrage épais** : infestation ancienne, plusieurs endroits à vérifier.',
        '**Un cocon au plafond** : la larve vient d’ailleurs, cherchez plus bas.',
        '**Une seule pièce touchée** : dès 120 € TTC, sinon devis gratuit ([tarifs](/tarifs/mites)).',
        '**Des traces fraîches après un tri** : appelez, urgence 7j/7 et garantie 1 an.',
      ],
    },
    barometre: 'Toutes les données sur les mites proviennent des sources énumérées en bas de page. Deux articles permettent d’approfondir : [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) et [mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Des débris, mais aucun insecte ? Comparez avec les autres habitants discrets de la maison sur la page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites : les outils de notre propre atelier',
      intro: 'À chaque traitement ses outils. Voici les nôtres, avec l’usage pour lequel ils ont été choisis, et ce qu’il ne faut pas leur demander.',
      items: [
        { t: 'La lampe et la main', x: 'Éclairer de côté fait ressortir la soie et les reliefs. La main retourne, soulève, palpe. C’est lent, et rien ne remplace cette étape pour trouver le foyer.' },
        { t: 'L’aspirateur à embout fin', x: 'Il emporte les insectes et leurs restes, donc aussi la nourriture des larves. Le sac plein quitte la maison le même jour, fermé.' },
        { t: 'Le générateur de vapeur sèche', x: 'Pour les tablettes, les plinthes, l’envers d’un tapis solide. La chaleur agit au contact, sans résidu. On ne l’emploie ni sur la soie ni sur un vernis fragile.' },
        { t: 'Le grand froid', x: 'Pour les pièces de tissu que l’on veut garder intactes. Il faut un emballage étanche et de la constance. L’objet revient à température dans son sac, puis se nettoie.' },
        { t: 'L’applicateur et le piège', x: 'Le premier dépose un insecticide professionnel dans une fente précise, si nécessaire. Le second compte les mâles. L’un ferme l’atelier, l’autre vérifie qu’il ne rouvre pas.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Nemours : l’œil avant l’outil',
      items: [
        { t: 'Savoir lire', x: 'Soie, mue, granulé, cocon : chaque reste a un sens. L’expérience du terrain permet de les distinguer d’une simple poussière.' },
        { t: 'Savoir dater', x: 'Une trace fraîche et une trace ancienne n’appellent pas le même traitement. Nous vous évitons de payer pour un foyer éteint.' },
        { t: 'Savoir choisir', x: 'Un parquet du centre, une cuisine du Mont Saint-Martin et une remise au bord du canal ne se traitent pas de façon identique.' },
        { t: 'Savoir chiffrer', x: 'Le prix est annoncé avant la route, sur la foi de vos images. Il est le même en semaine et le week-end.' },
        { t: 'Savoir se taire', x: 'Véhicule banalisé sur demande. Des débris de mites n’ont rien à voir avec un défaut de soin, et l’affaire reste entre nous.' },
        { t: 'Savoir revenir', x: 'Garantie d’un an, consignes écrites, attestation pour votre bailleur, votre syndic ou un contrôle.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Nemours : préserver les indices, limiter les dégâts',
      faire: [
        'Prendre les **débris en photo**, là où ils se trouvent.',
        'Poser une **feuille blanche** sous le meuble suspect et la regarder le lendemain.',
        'Isoler l’aliment infesté en **sac noué**, puis le jeter dehors.',
        'Ranger les denrées saines dans du **verre** ou du plastique épais.',
        'Séparer les lainages **intacts** des lainages **marqués**.',
      ],
      eviter: [
        'Balayer ou essuyer l’endroit **le plus chargé** avant de l’avoir montré.',
        'Secouer un tapis atteint à la **fenêtre** ou sur le palier.',
        'Verser un produit dans les **joints du plancher**.',
        'Remplir une malle de lainages **sans l’avoir aspirée**.',
        'Laisser une **maison fermée** avec des paquets entamés.',
      ],
      note: 'Granulés, mues poilues, mais pas de soie ? Le coupable est peut-être un autre insecte : découvrez [l’anthrène, son origine et son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Nemours, un traitement contre les mites est chiffré selon le nombre d’ateliers à fermer : une étagère, une penderie, un étage, une réserve. Vos photos suffisent à préparer le devis, gratuit.',
    garantie: {
      titre: 'Des débris frais après le traitement à Nemours ? La garantie d’un an s’applique',
      paras: [
        'Le lendemain du passage, l’endroit est net. Gardez-le en mémoire, ou en photo : c’est votre point de comparaison. Un papillon tardif peut encore apparaître, issu d’un cocon éloigné. Il ne produit pas de débris, et il ne remet pas en cause le résultat.',
        'Des grains neufs, un fil dans une denrée récente, une larve : là, il faut nous prévenir. Durant **un an**, nous revenons si besoin, nous comparons avec la première visite et nous traitons l’atelier qui restait. La garantie vaut pour la mite alimentaire et pour la mite des vêtements.',
      ],
    },
    pros: {
      titre: 'Professionnels de Nemours : repérer l’atelier avant que le stock ne parle',
      intro: 'Commerces du centre, restaurants, trois hôtels recensés par l’Insee, musées : chaque métier a ses matières sensibles. Nos services figurent sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Boulangeries et restaurants', x: 'Pieds de rayonnage, dessous de palette, tiroirs de graines : les restes se concentrent là. Traitement hors service et attestation, utile au regard du règlement (CE) n° 852/2004.' },
        { t: 'Hôtels et chambres d’hôtes', x: 'Tapis, plaids et rideaux de laine sont inspectés dans la chambre signalée puis dans la réserve de linge. La vapeur sèche limite l’immobilisation.' },
        { t: 'Lieux de culture et troupes', x: 'Costumes, feutres, plumes et cuirs demandent un examen pièce par pièce. Nous privilégions l’aspiration douce et le froid, sans produit sur les objets.' },
        { t: 'Épiceries et animaleries', x: 'Un sac percé en bas de pile suffit à tout relancer. Contrôle des lots, évacuation des denrées atteintes et traitement des fentes du local.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : garder un logement sans éclats',
      items: [
        { t: 'Une tablette claire', x: 'Sur un fond blanc, un grain ou un fil se voit tout de suite. Un simple papier clair au fond du placard rend la surveillance facile.' },
        { t: 'Un sac jamais posé au sol', x: 'Graines et croquettes vont dans un bac à couvercle, légèrement surélevé. On voit ainsi ce qui tombe, et rien ne s’accumule dessous.' },
        { t: 'Une laine sans sueur', x: 'Avant de quitter la saison froide, chaque lainage passe au lavage ou au pressing. Il rejoint ensuite une housse close.' },
        { t: 'Un tapis retourné', x: 'Deux fois par an, regardez son envers et aspirez dessous. Les premières traces apparaissent sur les bords.' },
        { t: 'Un grenier visité', x: 'Nid vide, plaid oublié, malle : une visite au printemps suffit à éviter qu’un atelier ne s’installe pour deux ans.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Nemours (77140) : ne touchez à rien, montrez-nous',
      paras: [
        'Des larves dans la farine d’un fournil, des costumes attaqués avant une représentation, un tapis ancien qui part en poudre : une **urgence** mérite une réponse claire. Notre équipe est joignable et se déplace sept jours sur sept, sans majoration pour les soirs, les week-ends ou les jours fériés.',
        'Envoyez vos images sur WhatsApp ou appelez le **07 68 07 72 19**. Notre **exterminateur de mites** les examine, vous dit quoi mettre à l’abri et convient d’un rendez-vous à Nemours.',
      ],
    },
    mairieNote: 'La **mairie de Nemours** n’est pas compétente pour des mites dans un logement occupé. Parlez-en à votre **bailleur** ou à votre **syndic**. Un signalement au service d’hygiène se justifie si un logement vide ou insalubre laisse les insectes gagner les appartements voisins.',
  },
}

export default fiche
