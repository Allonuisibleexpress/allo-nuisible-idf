import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Bussy-Saint-Georges, refonte du 23/12/2026. Fil de la page : les portes (local à poubelles, garage, baie vitrée, porte de
// grange, quai de livraison) d’une ville récente posée entre champs, forêt et autoroute. Faits : infos.py (Insee 77058 :
// 27 498 habitants, 15,28 km²), tableaux Insee RP 2023 (logements depuis 1968, types, périodes d’achèvement, statut, ancienneté
// d’emménagement, hôtels) et dossier derat-blocs (article Wikipédia : ville nouvelle depuis 1985, occupation des sols en 2018, vieux
// village, tour, ferme de Roquemont, moulin Russon, lavoir, parcs d’activités, hôtels, golf, brocantes).
// Aucune commune limitrophe n’a de page souris : lien vers la Seine-et-Marne, Champs-sur-Marne et Chelles citées comme non limitrophes.
// Écartés : entreprises nommées, lieux de culte et fêtes, parkings et caves supposés, crèches, personnes, naissance princière au Génitoy.
const GEO = geo('77058', 'Bussy-Saint-Georges')
const WIKI_VILLE = wiki('Bussy-Saint-Georges', 'ville nouvelle, occupation des sols, ru de la Brosse, vieux village, ferme de Roquemont, moulin Russon, parcs d’activités, brocantes')
const INSEE_BSG = { label: 'Insee, dossier complet, Bussy-Saint-Georges (77058) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77058' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Porte basculante, porte coupe-feu, baie coulissante, portail du local à poubelles : dans une ville aussi récente que Bussy-Saint-Georges, la souris ne perce pas les murs, elle attend qu’une porte ferme mal. Six millimètres sous un joint lui suffisent. Nous trouvons la porte fautive, nous capturons ce qui est entré, puis nous fermons le passage.',
  societe: {
    titre: 'Société de dératisation à Bussy-Saint-Georges (77600) : le diagnostic commence au ras du seuil',
    paras: [
      'En 1968, Bussy-Saint-Georges comptait **210 logements**. En 2023, l’Insee en relève **12 394**, pour **27 498 habitants** sur **15,28 km²**. Presque tout ce que l’on y habite est donc récent. Un béton de trente ans ne s’ouvre pas comme un vieux mur de moellons, et c’est une bonne nouvelle : les entrées possibles se comptent. Reste la partie qui bouge, qui frotte et qui s’use, c’est-à-dire les portes.',
      'Notre **société de dératisation** inspecte dans cet ordre : le seuil, les angles, le joint, puis la grille et le tuyau. Un bas de porte arraché par un vélo, une butée déréglée, un ferme-porte fatigué qui laisse le battant entrouvert : ces petites pannes n’ont l’air de rien. Elles peuvent pourtant expliquer qu’un immeuble bien construit reçoive des visites. Le traitement capture les souris présentes, le réglage de la porte arrête les suivantes.',
      'Le technicien, titulaire du **Certibiocide**, vient de **Saint-Maurice**, en semaine comme le week-end. Autour des lacs et du ru de la Brosse, un rongeur trapu relève plutôt de la page [dératisation à Bussy-Saint-Georges](/deratisation/bussy-saint-georges). Et si ce sont des colonnes d’insectes qui passent sous la baie vitrée, consultez [fourmis à Bussy-Saint-Georges](/fourmis/bussy-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '58,4 %', texte: 'des résidences principales de Bussy ont été achevées de 1991 à 2005, et 32,0 % de 2006 à 2020 (Insee, 2023). Les murs ont tenu ; les joints de porte de la première période, eux, ont pu être changés une fois ou jamais.', source: INSEE_BSG },
    { valeur: '3 280', texte: 'maisons à Bussy, pour 9 006 appartements (Insee, 2023). D’un côté, un garage ou une baie à surveiller ; de l’autre, des portes communes dont personne ne se sent responsable.', source: INSEE_BSG },
    { valeur: '6 mm', texte: 'd’ouverture environ, et une souris passe (université de Californie). Sous une porte, c’est un jour que l’on remarque à peine, sauf quand le courant d’air l’annonce.', source: UC_IPM_SOURIS },
    { valeur: '11 à 30 g', texte: 'voilà ce que pèse une souris domestique (Wikipédia). Trop légère pour ouvrir quoi que ce soit : si elle est chez vous, c’est qu’un passage existait déjà.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Bussy-Saint-Georges : cinq portes à examiner, de la gare aux champs de blé',
    intro: 'Un même animal, cinq seuils différents. Nous avons associé chaque partie de la ville au type de porte qui y retient notre attention. Ce sont des points de contrôle : nous n’affirmons pas qu’un lieu cité abrite des souris.',
    zones: [
      {
        nom: 'La gare, le centre et les résidences : la porte du local à poubelles',
        texte: 'Autour du **RER A**, les commerces du rez-de-chaussée côtoient les logements. La porte la plus maltraitée d’un immeuble est celle par où sortent les bacs : elle claque, on la cale avec une brique, on l’oublie ouverte. De l’autre côté, il y a des restes, donc un repas. Nous regardons le bas du battant, la grille d’aération et le passage vers le hall. Un seuil métallique et une brosse bien choisis valent mieux qu’une affiche rappelant de fermer.',
        photo: photoVille('bussy-saint-georges', 'gare.jpg', 'Le hall vitré de la gare RER A de Bussy-Saint-Georges', 'Le **hall de la gare** : dans les immeubles du centre, c’est la porte des bacs, plus que celle du hall, que nous contrôlons en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Bussy_Saint_Georges_-_Bussy-Saint-Georges_(FR77)_-_2024-07-20_-_3.jpg'),
      },
      {
        nom: 'Les maisons de ville : le garage et la baie du salon',
        texte: 'Des façades qui se touchent, une haie, un bout de jardin : la maison de ville buxangeorgienne vit portes ouvertes dès les beaux jours. La baie coulissante reste entrebâillée pour le chat, le garage pour les enfants. Rien de grave en juin. En octobre, c’est par le même chemin qu’une souris découvre la cuisine. Nous vérifions le rail de la baie, ses trous d’évacuation, puis les deux coins inférieurs de la porte de garage, là où le joint s’use d’abord.',
        photo: photoVille('bussy-saint-georges', 'allee-ifs.jpg', 'Allée entre deux maisons de ville beiges, bordée d’une haie de laurier et d’une haie fleurie, à Bussy-Saint-Georges', 'Une **allée entre deux maisons** : la haie conduit au jardin, le jardin à la baie vitrée, et le rail de la baie à la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Ifs_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: 'Le vieux village : la porte de bois et son seuil creusé',
        texte: 'Le bourg d’avant la ville nouvelle se lit encore autour de l’**église Saint-Georges**, de la tour et de la ferme de Roquemont. Seules **105** résidences principales de la commune datent d’avant 1919 (Insee, 2023). Une porte ancienne ne plaque jamais tout à fait : la pierre du seuil s’est creusée, le bois a joué. On ne remplace pas une telle menuiserie pour une souris. Une plinthe automatique ou un profil discret comble le jour, et le mortier reprend les côtés.',
        photo: photoVille('bussy-saint-georges', 'eglise-saint-georges-porche.jpg', 'Le porche en arc de pierre et la porte de bois de l’église Saint-Georges de Bussy-Saint-Georges', 'La **porte de l’église Saint-Georges** : dans une maison du vieux village, un seuil de pierre usé laisse vite un jour de six millimètres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Georges_Bussy_St_Georges_5.jpg'),
      },
      {
        nom: 'La Croix-Blanche et la lisière des cultures : le portail du jardin',
        texte: 'Sur le **chemin de la Croix-Blanche**, le blé pousse d’un côté de la route et les maisons commencent de l’autre. Les terres arables occupaient **25,6 %** de la commune en 2018, la forêt **28,9 %** (Wikipédia). Après la moisson, les rongeurs des champs perdent leur couvert. Un portail ajouré ne leur oppose rien, et il n’a pas à le faire : la barrière utile, c’est la maison. Nous partons donc du portail et suivons le mur jusqu’à la première grille ou au premier seuil défaillant.',
        photo: photoVille('bussy-saint-georges', 'chemin-croix-blanche.jpg', 'Petite route entre un champ de blé et des maisons à hauts murs de clôture, à Bussy-Saint-Georges', 'Le **chemin de la Croix-Blanche** : une route étroite sépare les épis des clôtures, d’où l’intérêt de vérifier les seuils avant la moisson.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Croix_Blanche_-_Bussy-Saint-Georges_(FR77)_-_2025-07-16_-_1.jpg'),
      },
      {
        nom: 'Les parcs d’activités du sud : le quai de livraison',
        texte: 'Au bord de l’autoroute A4, les parcs **Gustave-Eiffel** et **Léonard-de-Vinci** alignent leurs bâtiments. Une porte sectionnelle s’ouvre des dizaines de fois par jour, et son boudin inférieur s’écrase à force de recevoir des transpalettes. Le reste du bâtiment peut être irréprochable. Nous demandons à voir les quais côté vent, les portes piétonnes calées par une palette, puis le coin repas, car c’est là que se trouve la nourriture. Le traitement se prévoit en dehors des heures de mouvement.',
        photo: photoVille('bussy-saint-georges', 'vue-2009.jpg', 'Vue aérienne de Bussy-Saint-Georges en mars 2009', 'Bussy **vue d’avion en 2009** : logements, champs et bâtiments d’activité se touchent, mais chacun a son type de porte à surveiller.', 'Vertounoir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bussy_Saint_Georges_mars_2009.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Bussy-Saint-Georges : quatre preuves à relever près des portes',
    intro: 'Une souris qui entre laisse sa signature à moins d’un mètre du seuil : grains, rognures, trace grasse. Accroupissez-vous, éclairez en lumière rasante et comparez avec les quatre images ci-dessous.',
    items: [
      {
        nom: 'L’intruse elle-même, collée au mur',
        texte: 'Porte refermée, elle file le long de la plinthe et disparaît sous le premier meuble. Grise, fine, elle n’excède guère **18 cm** avec la queue, qui en fait à elle seule 7,5 à 10. Un animal deux fois plus long et bien plus lourd n’est pas une grosse souris : c’est un rat, et il ne passe pas par le même jour. Les critères sont illustrés dans [rat ou souris, comment reconnaître](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** sur du béton nu : sur la dalle d’un garage de Bussy, elle suit le mur plutôt que de couper par le milieu.' },
      },
      {
        nom: 'Les crottes derrière le battant',
        texte: 'Ouvrez la porte en grand et regardez ce qu’elle cachait. C’est dans cet angle, balayé une fois l’an, que les grains s’accumulent. Longueur : **3 à 6 mm**. Quantité : jusqu’à **75 par jour** pour une seule bête, estime l’université du Nebraska. S’il y en a des deux côtés du seuil, vous tenez le passage. S’il n’y en a qu’à l’intérieur, cherchez une autre entrée. Pour ne pas confondre : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de deux pièces : derrière une porte de garage, comptez-les avant de nettoyer, leur densité indique le sens du trajet.' },
      },
      {
        nom: 'Le meuble bas de la cuisine',
        texte: 'Une fois entrée, elle cherche le placard le plus proche du sol. Sacs de riz percés, papier de sucre en confettis, relent de **musc** : voilà son garde-manger. Dans une cuisine équipée, l’espace derrière les socles relie tous les caissons, si bien qu’elle change de meuble sans se montrer. Déclipsez la plinthe avant de déplacer quoi que ce soit. Notre fiche [souris dans la cuisine, les gestes utiles](/blog/souris-dans-la-cuisine-que-faire) vous guide pour la première soirée.',
        photo: { ...PH_PLACARD, legende: 'L’**angle sali d’un placard** : derrière les socles d’une cuisine équipée, les mêmes grains révèlent un couloir continu sous les meubles.' },
      },
      {
        nom: 'Le jour sous la porte, testé au crayon',
        texte: 'Fermez, éteignez, placez quelqu’un dehors avec une lampe. La lumière qui passe dessine le trou. Un crayon qui glisse confirme. Il faut alors une réponse solide : seuil en métal, brosse serrée, et pour le tour des tuyaux **mortier**, **cuivre tressé** ou **inox**, comme l’indique l’université du Nebraska. Un boudin de tissu isole du froid, pas des incisives. D’autres accès moins évidents sont listés dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris tapie dans une fente** contre un mur : elle n’a pas eu besoin de creuser, l’espace était là, comme sous une porte mal réglée.' },
      },
    ],
  },
  local: {
    titre: 'Bussy-Saint-Georges et la souris : ce qu’une ville neuve règle, et ce qu’elle ne règle pas',
    paras: [
      'La ville nouvelle prend forme à partir de **1985**, date à laquelle la commune entre dans le périmètre d’aménagement et s’agrandit aux dépens de ses voisines (Wikipédia). Le bâti ancien y pèse peu. Pas besoin, dans une résidence des années 2000, de sonder des murs de pierre : on dispose en général de plans et de gaines repérées. Le diagnostic y gagne en rapidité. Il ne faut pas en conclure que la souris n’entrera pas ; elle prend simplement un autre chemin.',
      'Les occupants se renouvellent. Les locataires de Bussy sont dans leur logement depuis **5,6 ans** en moyenne (Insee, 2023), et **27,2 %** des ménages sont arrivés il y a deux à quatre ans. À chaque déménagement, les portes communes peuvent rester bloquées ouvertes une demi-journée, le temps de monter les meubles. Prévoyez quelqu’un à l’entrée, ou refermez entre deux voyages. Ce n’est pas une question de propreté, seulement de courant d’air.',
      'La campagne n’est pas un décor lointain. Plus de la moitié de la commune était en forêt ou en terres arables en 2018 (Wikipédia). Le ru de la **Brosse**, l’étang de la Broce et les lacs du Génitoy ajoutent leurs berges. Une souris domestique n’est pas attirée par l’eau, puisque ses aliments lui en apportent assez. Elle l’est par la graine et par l’abri. Dès que l’un manque dehors, elle essaie les portes, l’une après l’autre.',
      'Et puis il y a les logements où l’on ne dort qu’à l’occasion. Les résidences secondaires et logements occasionnels sont passés de **125 à 321** entre 2017 et 2023 (Insee). Un pied-à-terre fermé en semaine, une location courte durée entre deux voyageurs : personne ne voit la trace fraîche. Une femelle est adulte à cinq ou six semaines, d’après l’université de Californie. Un contrôle à chaque remise de clés, sous l’évier et derrière la porte, évite que l’affaire ne s’installe.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Bussy-Saint-Georges (77600) : quatre étapes, de la porte au nid et retour',
    etapes: [
      { t: 'Photographiez le seuil', x: 'Une image de la porte fermée, une autre des traces, et votre message part sur WhatsApp. Par téléphone, c’est le **07 68 07 72 19**. Un traitement en appartement est proposé **dès 120 € TTC**. Maison, hôtel, entrepôt ou parties communes : le devis est établi gratuitement. Voir aussi [les tarifs](/tarifs/deratisation).' },
      { t: 'Nous testons chaque ouverture', x: 'Lampe d’un côté, crayon de l’autre. Le technicien vérifie portes, baies, grilles et passages de tuyaux, puis remonte vers le nid. L’animal reste d’ordinaire dans un rayon de neuf mètres, ce qui limite le nombre de pièces à fouiller.' },
      { t: 'Nous capturons sur le trajet', x: 'Pièges mécaniques ou connectés, par deux, à trois mètres d’écart au maximum ; plaques engluées au ras des murs ; appât professionnel sous boîtier **fermé à clé** si l’infestation le demande. Vous souhaitez éviter tout raticide ? L’[Ekomille](/services/deratisation-ecologique) capture plusieurs animaux à la suite.' },
      { t: 'Nous refermons les passages', x: 'Trous de tuyaux, grilles, bas de mur : le rebouchage suit les captures. Lorsqu’une porte doit être réglée ou remplacée par son fabricant, nous vous l’indiquons clairement. Contrôle et second passage si besoin, selon le devis, puis attestation et **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Bussy-Saint-Georges (77600) : cinq situations types, cinq portes fautives',
    cas: [
      { t: 'La porte de garage qui s’arrête trop haut', x: 'Situation type : un moteur réglé un centimètre trop court après une réparation. La souris entre, trouve les croquettes, s’installe derrière le ballon d’eau chaude. Traitement du garage et de la buanderie, réglage de la fin de course par l’installateur, joint neuf.' },
      { t: 'L’appartement au-dessus des bacs', x: 'Premier étage, grattements dans le coffrage de la cuisine. En bas, le local à déchets communique avec la gaine. Traiter le logement seul ne tiendrait pas : le syndic doit ouvrir le local et la colonne, afin que captures et rebouchage se fassent aux deux niveaux.' },
      { t: 'Le pied-à-terre fermé trois semaines sur quatre', x: 'On rentre le vendredi soir, on trouve un sachet de thé éventré. Un piège connecté prend alors tout son sens : il signale une capture pendant l’absence. On en profite pour vider les placards et fermer la bonde.' },
      { t: 'La maison face aux cultures', x: 'Le blé est coupé, deux semaines passent, le chien renifle le bas de la porte de service. Souris ou mulot, la photo tranchera. On traite l’entrée, le cellier et l’abri, sans rien répandre au jardin, puis on pose une grille fine sur l’aération.' },
      { t: 'La salle de repos d’un bâtiment d’activité', x: 'Des miettes dans un tiroir, des crottes sous le distributeur. L’entrepôt voisin n’a rien. Nous traitons la salle, ses vestiaires et la porte piétonne la plus proche, en soirée ou le week-end, pour ne pas gêner les équipes.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Bussy-Saint-Georges : la porte appartient à qui ? La facture aussi',
    paras: [
      'La question a du bon sens. Si la souris passe par la baie ou le garage d’une maison, le propriétaire décide et règle ; à Bussy, **51,5 %** des ménages possèdent leur logement (Insee, 2023). Il commande à la fois le traitement et la réparation du seuil, ce qui évite de refaire l’un sans l’autre.',
      'Si elle passe par une porte commune, hall, local à vélos ou à déchets, c’est au syndic d’agir. Le traitement des parties communes contre les rongeurs figure dans la liste des charges récupérables (service-public.fr). Le réglage d’un ferme-porte ou le changement d’un joint se demandent au même interlocuteur, dans le même courrier.',
      'Si vous louez, la règle vient de la loi du 6 juillet 1989 : son article 6 oblige le bailleur à fournir un logement sans infestation de nuisibles. **46,4 %** des ménages de la ville sont locataires, dont **13,6 %** de l’ensemble en HLM. Prévenez par écrit, avec la date et les images ; en cas de désaccord, l’ADIL ou un conciliateur de justice vous orientera. Les cas embrouillés sont démêlés dans [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mon immeuble de Bussy a moins de vingt ans : comment une souris a-t-elle pu entrer ?', a: 'Sans doute par une porte, la première piste à vérifier : local des bacs, garage, issue de secours calée. Viennent ensuite les tuyaux mal calfeutrés. L’âge du bâtiment réduit le nombre de fissures, pas l’usure des joints. Commencez par le rez-de-chaussée, même si vous habitez au quatrième.' },
    { q: 'À partir de quel prix traitez-vous les souris à Bussy-Saint-Georges ?', a: 'Le traitement d’un appartement est proposé **dès 120 € TTC**. Pour une maison de ville, une copropriété ou un local, nous préparons un devis gratuit après photos ou visite. Tout est expliqué sur la page des [prix de la dératisation](/tarifs/deratisation).' },
    { q: 'Quel bas de porte choisir contre les souris ?', a: 'Un profil en métal avec brosse dense, ajusté sur toute la largeur, sans laisser de vide dans les coins. Le caoutchouc seul se ronge. Pour une porte de garage, demandez un joint neuf et vérifiez la fin de course. Test final : le crayon ne doit passer nulle part.' },
    { q: 'La baie coulissante peut-elle laisser entrer une souris quand elle est fermée ?', a: 'Rarement, si le joint est bon. Regardez pourtant les trous d’évacuation du rail et la jonction avec la terrasse. Le vrai risque reste la baie entrouverte le soir. Une moustiquaire rigide laisse passer l’air et complique la visite, sans garantir une fermeture parfaite.' },
    { q: 'Le blé vient d’être coupé près de chez moi, dois-je m’inquiéter ?', a: 'Vérifiez, sans vous alarmer. La moisson déplace les petits rongeurs vers les haies et les talus. Pendant deux ou trois semaines, gardez la porte du garage baissée, rentrez la nourriture des animaux et observez les seuils. Des grains noirs apparaissent ? Envoyez-les-nous en photo.' },
    { q: 'Les lacs du Génitoy et le ru de la Brosse amènent-ils des souris ?', a: 'Ils conviennent surtout aux rats, bons nageurs, dont le traitement est différent. La souris se passe d’eau libre. Si l’animal vu près d’une berge était gros, lisez [dératisation à Bussy-Saint-Georges](/deratisation/bussy-saint-georges) et signalez à la mairie ce que vous avez vu dans l’espace public.' },
    { q: 'Je loue mon appartement à des visiteurs, comment vérifier entre deux séjours ?', a: 'Trois regards suffisent : derrière la porte d’entrée, sous l’évier, au fond du placard à provisions. Demandez à la personne chargée du ménage de photographier toute trace. En cas de doute, bloquez la date suivante. Notre retour d’expérience : [une souris dans une location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses).' },
    { q: 'Le ferme-porte du local à poubelles est cassé, qui dois-je prévenir ?', a: 'Le syndic, ou le bailleur si tout l’immeuble lui appartient. Écrivez en précisant la porte, la date et la présence éventuelle de crottes. Une réparation simple peut éviter un traitement complet. Si des souris sont déjà là, demandez les deux dans le même message.' },
    { q: 'J’ai rapporté une commode d’une brocante de Bussy : que dois-je contrôler ?', a: 'Deux brocantes se tiennent chaque année dans la commune, en juin et en septembre (Wikipédia). Avant de faire entrer un meuble, sortez les tiroirs, éclairez le fond et le dessous. Papier déchiqueté, grains noirs ou odeur forte : laissez-le dehors et nettoyez-le avec des gants.' },
    { q: 'Une souris peut-elle passer du garage à la cuisine d’une maison de ville ?', a: 'Oui, si la porte intérieure ne descend pas jusqu’au sol ou si une gaine relie les deux pièces. C’est même le trajet que nous vérifions d’emblée. Fermez cette porte la nuit, posez un seuil, puis rebouchez autour du tuyau d’alimentation du ballon.' },
    { q: 'Mon voisin de maison mitoyenne a des souris, suis-je concerné ?', a: 'Peut-être. Les façades se touchent, les combles et les vides sous plancher peuvent se prolonger. Prenez dix minutes pour contrôler les pièces adossées à la sienne. Si vous trouvez des traces, un traitement mené des deux côtés la même semaine limite les allers et retours.' },
    { q: 'Les pièges connectés servent-ils dans un appartement occupé tous les jours ?', a: 'Moins que dans un logement vide, puisque vous pouvez les regarder chaque matin. Un piège mécanique suffit alors. Le connecté se justifie dans un comble, un local fermé ou un pied-à-terre. Pour l’emplacement, mêmes règles : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'Mon enfant a touché des crottes de souris, que faire ?', a: 'Lavez-lui les mains à l’eau et au savon, nettoyez une éventuelle plaie et changez ses vêtements. Appelez votre médecin si une fièvre apparaît ou si vous êtes inquiet. La souris figure parmi les réservoirs de la **leptospirose**, selon Santé publique France ; notre [article sur cette maladie](/blog/leptospirose-ile-de-france-risques-prevention) explique les précautions.' },
    { q: 'Comment désinfecter le sol du garage après des souris ?', a: 'Porte ouverte trente minutes, gants, puis solution d’eau de Javel à un pour neuf versée doucement sur les crottes. Cinq minutes plus tard, essuyez et jetez dans un sac fermé. Les CDC américains déconseillent le balai à sec comme l’aspirateur, qui mettent les poussières en suspension.' },
    { q: 'L’été, je dors fenêtre ouverte : une souris peut-elle entrer à l’étage ?', a: 'C’est moins probable qu’au rez-de-chaussée, mais une plante grimpante ou une gouttière peut l’aider. Taillez ce qui touche la façade et ne laissez pas de gamelle sur le balcon. Si vous entendez courir dans le mur, lisez [souris dans les cloisons](/blog/souris-dans-les-murs-cloisons).' },
    { q: 'Un répulsif à ultrasons près de la porte est-il efficace ?', a: 'L’université de Californie n’y voit qu’un intérêt très limité. Un seuil bien posé, lui, ferme vraiment le passage. Nous détaillons les raisons dans [les ultrasons sont-ils efficaces ?](/blog/ultrasons-anti-rongeurs-efficaces)' },
    { q: 'La souris va-t-elle ressortir seule si je laisse la porte ouverte ?', a: 'Ne misez pas là-dessus. Si elle a trouvé de quoi manger et un nid, elle restera, et une autre pourrait entrer. Fermez, isolez la pièce avec une serviette au bas de la porte, puis placez deux pièges contre le mur qu’elle a longé.' },
    { q: 'Combien de jours pour se débarrasser des souris dans une maison de Bussy ?', a: 'La capture peut commencer la première nuit ; un appât, lui, agit en plusieurs jours. L’élimination dépend ensuite de la taille de la colonie et de la porte à réparer. Nous préférons vous donner une estimation après la visite plutôt qu’une promesse au téléphone.' },
    { q: 'Quelles communes traitez-vous autour de Bussy-Saint-Georges ?', a: 'Bussy-Saint-Martin, Collégien et Ferrières, entre autres, comme toute la [Seine-et-Marne](/souris/seine-et-marne). Deux villes un peu plus éloignées, sans frontière commune avec Bussy, ont leur page : [Champs-sur-Marne](/souris/champs-sur-marne) et [Chelles](/souris/chelles).' },
    { q: 'Votre garantie joue-t-elle si le joint de porte s’abîme à nouveau ?', a: 'La garantie d’**un an** porte sur le retour des souris dans les pièces traitées : appelez-nous et nous revenons. La porte, elle, reste sous la responsabilité de son propriétaire. Un coup d’œil au joint à chaque changement d’heure suffit pour le remplacer à temps.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_BSG,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Bussy-Saint-Georges (77600) : sept choses à savoir sur le pas de la porte',
      points: [
        '**La cause la plus simple** : une porte qui ne ferme plus tout à fait.',
        '**Le test** : une lampe dehors, un crayon dedans, pièce éteinte.',
        '**Les heures** : la souris bouge surtout à la nuit tombée et avant le lever du jour.',
        '**L’indice** : des grains de 3 à 6 mm dans l’angle caché par le battant.',
        '**Le coût** : dès 120 € TTC en appartement, sur devis gratuit pour le reste ([grille](/tarifs/deratisation)).',
        '**Le traitement** : captures sur le trajet, boîtiers sous clé ou option sans raticide.',
        '**La fin du dossier** : seuil et trous refermés, attestation, douze mois de garantie.',
      ],
    },
    barometre: 'Les logements et les ménages de Bussy sont comptés par l’Insee ; l’histoire et le territoire proviennent de Wikipédia. Les universités de Californie et du Nebraska documentent la souris, les CDC et Santé publique France les précautions sanitaires. Pour une vue d’ensemble de la prestation : [notre service contre les souris](/services/souris).',
    interventionNote: 'Une vraie capture vaut mieux qu’un schéma : [voici celle d’un appartement parisien](/blog/souris-plaque-engluee-paris-11), où la plaque avait été placée au bon endroit. Pour un hébergement de tourisme, nous avons aussi raconté [des souris dans un gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Contre les souris à Bussy-Saint-Georges, un dispositif pour chaque type d’accès',
      intro: 'Le matériel se choisit d’après l’endroit où l’animal passe et l’usage de la porte. Un piège écrasé par un bac roulant ne prend rien.',
      items: [
        { t: 'Derrière une porte de garage', x: 'Deux tapettes professionnelles, une dans chaque angle, à l’abri des roues. Insensibles à la poussière, elles se vérifient d’un regard en rentrant.' },
        { t: 'Sous les meubles de cuisine', x: 'Une plaque engluée glissée derrière le socle, contre le mur. L’endroit est propre, sombre, et personne n’y marche.' },
        { t: 'Dans un logement occasionnel', x: 'Un piège connecté, qui prévient en cas de déclenchement. On sait ainsi, sans se déplacer, s’il faut intervenir avant le prochain séjour.' },
        { t: 'Dans un local technique ou à déchets', x: 'Un boîtier verrouillé contenant un appât destiné aux professionnels. Fixé au mur, il résiste aux chocs ; l’effet demande plusieurs jours.' },
        { t: 'Au jardin, côté champs', x: 'L’Ekomille, capture en série et sans raticide. À placer près de l’abri, à distance de la terrasse et des animaux.' },
      ],
    },
    pourquoi: {
      titre: 'Dératiseur à Bussy-Saint-Georges : six raisons de confier la porte et la souris à la même équipe',
      items: [
        { t: 'La cause avant le piège', x: 'Un seuil défectueux remplit les pièges sans fin. Nous le cherchons dès l’arrivée.' },
        { t: 'Une lecture des bâtiments récents', x: 'Gaines, trappes, faux plafonds et menuiseries : nous suivons le plan quand il existe, les traces quand il manque.' },
        { t: 'Des produits maniés par des titulaires', x: 'Le Certibiocide n’est pas une option : chacun de nos techniciens en dispose.' },
        { t: 'Un avis franc sur les travaux', x: 'Si un simple joint suffit, nous vous le disons. Si la porte est à revoir par son installateur, aussi.' },
        { t: 'Une réponse les sept jours', x: 'Soirées et week-ends compris, ce qui convient aux familles comme aux commerces.' },
        { t: 'De la retenue', x: 'Sur demande, le véhicule ne porte aucune inscription. Le motif de notre venue reste entre nous.' },
      ],
    },
    attente: {
      titre: 'Une souris vient d’entrer chez vous à Bussy-Saint-Georges : les bons réflexes',
      faire: [
        'Fermer la pièce et **boucher le bas de la porte** avec une serviette serrée.',
        'Repérer **sous quel meuble** elle a disparu.',
        'Retirer **pain, fruits et croquettes** du sol et du plan de travail.',
        'Photographier le **seuil, porte fermée**, lumière allumée derrière.',
        'Signaler au syndic toute **porte commune qui ne ferme plus**.',
      ],
      eviter: [
        'La poursuivre avec un **balai** : elle change de pièce et vous perdez la piste.',
        'Coller un **ruban adhésif** sur le trou en guise de réparation.',
        'Laisser la **porte du garage** relevée pour aérer la nuit.',
        'Utiliser un **raticide en vrac** à portée d’un enfant ou d’un chien.',
        'Arracher le **socle de cuisine** sans regarder les traces d’abord.',
      ],
      note: 'Si vous avez déjà deux pièges, posez-les ce soir de part et d’autre de la porte suspecte, perpendiculaires au mur. Demain matin, leur résultat nous dira de quel côté chercher.',
    },
    tarifsIntro: 'Le traitement d’un appartement de Bussy-Saint-Georges est proposé dès 120 € TTC. Pour une maison de ville, un hôtel, un entrepôt ou les locaux communs d’une résidence, nous chiffrons gratuitement selon le nombre d’accès à contrôler. Si une porte doit être reprise par son installateur, nous vous le signalons dès la visite.',
    garantie: {
      titre: 'Bussy-Saint-Georges : douze mois de garantie, portes ouvertes ou fermées',
      paras: [
        'Un joint se déchire, un livreur cale le battant, un moteur se dérègle : l’étanchéité d’un bâtiment se perd en silence. Si une souris repasse dans les pièces traitées au cours de l’année, notre garantie s’applique. Nous revenons, nous retrouvons l’accès et nous adaptons le traitement.',
        'L’attestation remise à la fin mentionne la date de l’intervention. Elle est utile au syndic qui suit plusieurs entrées, au bailleur entre deux locataires et à l’hôtelier qui prépare un contrôle.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, restaurants et entrepôts de Bussy-Saint-Georges : surveiller ce qui s’ouvre le plus',
      intro: 'Dans un établissement, la porte la plus utilisée est aussi la plus usée. Un contrôle préventif la concerne en premier ; il se fait hors présence du public.',
      items: [
        { t: 'Hôtels', x: 'L’Insee compte quatre hôtels et 434 chambres à Bussy en 2023. Entrée du personnel, lingerie, cave à boissons, réserve du petit-déjeuner : quatre portes à passer au crayon avant la haute saison.' },
        { t: 'Restaurants et métiers de bouche', x: 'Le règlement (CE) 852/2004 exige des procédures adaptées contre les nuisibles. La porte de la cour, ouverte pendant la livraison, mérite une brosse et une consigne écrite.' },
        { t: 'Bâtiments des parcs d’activités', x: 'Quais, portes sectionnelles, salle de pause : nous traitons ce qui est touché et signalons les joints à changer. Attestation remise au responsable du site.' },
        { t: 'Ehpad, foyers et syndics', x: 'Des dispositifs fermés à clé, posés hors d’atteinte des résidents, et des visites organisées avec la direction ou le gardien.' },
      ],
    },
    prevention: {
      titre: 'Souris à Bussy-Saint-Georges : cinq gestes pour des portes vraiment fermées',
      items: [
        { t: 'Le test du changement d’heure', x: 'Deux fois par an, crayon en main, faites le tour des seuils en même temps que celui des horloges.' },
        { t: 'Le joint remplacé avant l’hiver', x: 'Un caoutchouc fendu ou aplati ne remplit plus son rôle. Changez-le en septembre, avant que le froid ne pousse les rongeurs vers les murs.' },
        { t: 'La nourriture loin de l’entrée', x: 'Croquettes, graines et poubelle de tri n’ont pas leur place à deux pas d’une porte de garage.' },
        { t: 'Le jardin dégagé près du seuil', x: 'Une bande nue de trente centimètres au pied de la façade prive la souris de sa couverture au dernier moment.' },
        { t: 'La règle du dernier passé', x: 'En résidence comme en entreprise, celui qui sort referme et vérifie. Un mot affiché près du ferme-porte aide à prendre l’habitude.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Bussy-Saint-Georges (77600) : elle est entrée, le reste ne peut pas attendre',
      paras: [
        'Une souris dans une chambre d’hôtel occupée, dans la cuisine d’un restaurant avant le service, sous le lit d’un enfant : l’**urgence** ne se discute pas. Refermez la pièce, retirez toute nourriture, et téléphonez au **07 68 07 72 19**, y compris un dimanche. S’il y a un câble rongé, coupez d’abord le disjoncteur correspondant.',
        'Donnez-nous le type de bâtiment, l’étage, la porte que vous soupçonnez et la taille approximative de l’animal. L’exterminateur prépare son traitement en conséquence et peut poser les premiers dispositifs dès la visite. Une photo envoyée par WhatsApp lui évite de chercher au mauvais endroit. Précisez le mot **urgence** dans le message.',
      ],
    },
    mairieNote: 'Des rongeurs près d’un lac, d’une poubelle publique ou d’un terrain en friche à Bussy-Saint-Georges ? Signalez-le à la mairie, avec le lieu précis et une photo. Pour une parcelle privée, écrivez d’abord au propriétaire. Dans les logements et les parties communes, la commune n’intervient pas à votre place : adressez-vous au bailleur ou au syndic.',
  },
}
export default fiche
