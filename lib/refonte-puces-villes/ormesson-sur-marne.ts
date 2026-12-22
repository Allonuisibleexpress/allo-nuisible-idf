// Puces à Ormesson-sur-Marne : page refondue sur le modèle de Créteil (22/12/2026).
// Faits sur la ville : infos.py (Insee : 10 977 habitants, 3,43 km², 3 197 hab/km²) ; article Wikipédia complet
// (maquettes/outils/derat-blocs/wiki/ormesson-sur-marne.txt) : une des 47 communes du Val-de-Marne, chef-lieu de l’arrondissement
// de Nogent-sur-Marne, communes limitrophes, Morbras le long du sud-est, parc départemental du Morbras, lignes de bus,
// 1 % de logements sociaux en 2015, Amboile, marquisat de 1758, nom actuel depuis 1927, château bâti à partir de 1598 et classé
// en 1889, pyramide des âges 2023 (22,1 % de plus de 64 ans contre 15,4 % dans le département), halte-garderie et crèche familiale,
// offre de santé (dont pédiatrie et dermatologie), station météo de Joinville-le-Pont.
// Presbytère, sentier des Grimpereaux, sentier de la Garenne-Fermée, Morbras vu de l’avenue Maurice-Schumann, allée du château :
// descriptions des photos.
// Limitrophes (article de la commune) : Chennevières-sur-Marne, La Queue-en-Brie, Noiseau, Sucy-en-Brie (toutes avec page puces).
// Écartés : personnes de la famille seigneuriale et anecdote du procès, maires, chiffres de logement repris de nos anciennes pages
// (part de maisons, appartements, dates d’achèvement), superficie du domaine et golf (absents de l’article de la commune),
// moulin d’Amboile et église (photos déjà prises par d’autres familles), noms de réseaux de bus.
// Photos : 5 jamais utilisées sur les pages cafards et chenilles de la ville ; le Morbras est pris d’un fichier Commons
// différent (n° 1) de celui de la page chenilles (n° 2), aucun doublon de fichier.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94055', 'Ormesson-sur-Marne')
const WIKI = wiki('Ormesson-sur-Marne', 'voisines, Morbras et parc départemental, bus, part de logement social, Amboile et marquisat, château classé, âge des habitants, accueil des tout-petits')

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Pavillon dont le chien somnole sous la haie, maison de famille où le vieux chat a ses habitudes, jardin qui descend vers les berges du Morbras : à Ormesson-sur-Marne, les puces trouvent dehors leurs relais et dedans leur nid. Avant tout traitement, nous identifions la porte par laquelle elles sont entrées, puis nous reprenons la maison pièce après pièce.',
  societe: {
    titre: 'Société de désinsectisation à Ormesson-sur-Marne (94490) : chasser les puces de la haie au parquet',
    paras: [
      'Le réflexe consiste à penser que les puces habitent le chien. Faux calcul : sur cent insectes d’une infestation, cinq environ se tiennent dans le poil, et quatre-vingt-quinze se terrent ailleurs, œufs, larves ou nymphes en coque. Ce réservoir invisible, logé dans les lattes, les moquettes, le sofa et la corbeille, est la cible de notre **société de désinsectisation**, tandis que le vétérinaire soigne l’animal.',
      'Ormesson-sur-Marne, chef-lieu de l’arrondissement de Nogent-sur-Marne, compte **10 977 habitants** répartis sur **3,43 km²** selon l’Insee. Ses voisines sont, d’après Wikipédia, Chennevières-sur-Marne côté nord, La Queue-en-Brie côté est, Noiseau vers le sud-est et Sucy-en-Brie vers le sud-ouest ; le **Morbras** longe son flanc sud-est, avec un parc départemental qui porte son nom. Wikipédia relève une population plutôt âgée : **22,1 %** des habitants avaient plus de 64 ans en 2023, contre 15,4 % dans le département. Maison habitée depuis longtemps, animal fidèle, jardin : c’est une configuration que nous rencontrons ici.',
      'Nos techniciens **Certibiocide** quittent **Saint-Maurice** pour Ormesson du lundi au dimanche, en soirée aussi. Si la piste mène à un rongeur, notre visite se prolonge par la [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne) ou par la page [souris à Ormesson-sur-Marne](/souris/ormesson-sur-marne). Des piqûres alignées sur le torse ou les épaules, elles, évoquent plutôt les [punaises de lit à Ormesson-sur-Marne](/punaises-de-lit/ormesson-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '3 197 hab/km²', texte: 'en moyenne sur la commune, soit 10 977 Ormessonnais pour 3,43 km² (Insee) : une commune verte mais habitée, où les jardins se touchent et où les chats passent de l’un à l’autre.', source: GEO },
    { valeur: '22,1 %', texte: 'des Ormessonnais avaient plus de 64 ans en 2023, contre 15,4 % dans le Val-de-Marne (Wikipédia, données Insee) : une piqûre de puce, chez une personne âgée, mérite une réponse rapide.', source: WIKI },
    { valeur: '95 %', texte: 'd’une colonie de puces se tient hors de l’animal, au sol et dans les tissus, aux stades d’œuf, de larve ou de nymphe : soigner l’animal sans traiter les sols laisse le gros de l’infestation intact.', source: WIKI_FELIS },
    { valeur: '18 cm', texte: 'en l’air et 33 cm vers l’avant : avec un tel bond, la puce laisse des boutons groupés sur les chevilles, rarement plus haut que le genou.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Ormesson-sur-Marne : château, presbytère, Morbras et sentiers entre les jardins',
    intro: 'L’ancienne paroisse d’**Amboile** a pris en 1758 le nom du marquisat d’Ormesson ; le suffixe « sur-Marne » s’y ajoute en 1927, rapporte Wikipédia. Il en reste un **château** classé, quelques bâtiments anciens comme le presbytère, des rues de pavillons et des sentiers glissés entre les jardins. Cinq images de la commune, et pour chacune la façon dont les puces y trouvent leur compte.',
    zones: [
      {
        nom: 'L’allée du château d’Ormesson, sous les grands arbres',
        texte: 'Construit à partir de **1598** sur les terres d’Amboile, protégé au titre des monuments historiques depuis **1889**, le **château d’Ormesson** se devine au bout d’une longue allée bordée d’arbres, tapissée de feuilles à l’automne. Arbres, herbe haute et litière de feuilles composent le domaine de la petite faune. Les animaux sauvages comptent parmi les porteurs de puces relevés par le NPIC : un chien qui longe les sous-bois du secteur peut revenir avec quelques passagers clandestins, que la corbeille de l’entrée recueillera.',
        photo: photoVille('ormesson-sur-marne', 'chateau-d-ormesson.jpg', 'La longue allée d’arbres menant au château d’Ormesson, feuilles mortes au sol', 'L’**allée du château d’Ormesson** et son tapis de feuilles : sous-bois et litière humide conviennent aux jeunes puces apportées par la faune.', 'Poulpy', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_d%27Ormesson,_Ormesson-sur-Marne_01.jpg'),
      },
      {
        nom: 'Le presbytère et les demeures de pierre',
        texte: 'Façade à bossages, lucarnes à fronton, souches de cheminées : le **presbytère** d’Ormesson témoigne du bâti ancien de la commune. Dans les maisons anciennes de ce genre, on peut trouver des parquets aux joints ouverts, des escaliers en bois et des caves. Une puce y trouve tout ce qu’il lui faut pour boucler son cycle : obscurité, fraîcheur au ras du sol, débris où les larves se nourrissent. Notre pulvérisation y suit chaque rainure de plancher et chaque pied de plinthe.',
        photo: photoVille('ormesson-sur-marne', 'presbytere.jpg', 'Le presbytère d’Ormesson-sur-Marne, façade à bossages, lucarnes à fronton et cheminées', 'Le **presbytère** d’Ormesson : derrière ces façades anciennes, les vieux parquets offrent aux larves de puces des fentes à l’abri de l’aspirateur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presbyt%C3%A8re_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Au fil du Morbras, ombre et humidité',
        texte: 'Le **Morbras** borde le sud-est de la commune, et un **parc départemental** porte son nom. Vu depuis l’avenue Maurice-Schumann, le ruisseau serpente entre des rives herbeuses, des broussailles et des arbres. Ces berges ombragées accueillent rongeurs et petits mammifères, et leur sol frais protège les larves de puces du dessèchement que provoque le plein soleil. Les maisons dont le terrain touche cette coulée verte gagnent à surveiller l’animal de compagnie au retour d’une balade, et à fermer caves et soupiraux aux rongeurs.',
        photo: photoVille('ormesson-sur-marne', 'derat-morbras-avenue-maurice-schumann.jpg', 'Le Morbras entre des berges herbeuses et boisées, vu depuis l’avenue Maurice-Schumann à Ormesson-sur-Marne', 'Le ruisseau, ici entre des rives boisées : un milieu frais où rongeurs et petits mammifères entretiennent leurs puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruisseau_Morbras_vu_depuis_Avenue_Maurice_Schumann_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Côté Grimpereaux, pelouses et pavillons',
        texte: 'Bordé d’un muret, d’une pelouse et de haies, le **sentier des Grimpereaux** dessert des pavillons à toit de tuiles, dans un paysage résidentiel de jardins clos. Ici, le danger vient du jardin : un chat du voisinage qui somnole sous la haie, un hérisson qui fouille la pelouse, et des œufs tombent là où le soleil n’arrive pas. Votre chien s’y roule, puis rapporte les puces jusqu’au tapis du salon. Couper l’herbe sous les haies et dégager les recoins sombres réduit ce passage.',
        photo: photoVille('ormesson-sur-marne', 'sentier-des-grimpereaux.jpg', 'Le sentier des Grimpereaux entre un muret, une pelouse et des haies', 'Le **sentier des Grimpereaux** : à l’ombre des haies, un chat de passage abandonne ses œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Grimpereaux_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
      {
        nom: 'Garenne-Fermée : un couloir entre deux murs',
        texte: 'Large d’à peine quelques pas, le **sentier de la Garenne-Fermée** file entre deux murs ocre, avec quelques touffes d’herbe au pied des clôtures. Ces venelles qui découpent Ormesson servent de raccourcis aux piétons, mais aussi aux chats errants et aux rongeurs, qui passent d’un terrain à l’autre sans être vus. Un local à vélos, un garage ouvert ou un abri de jardin sur leur trajet devient une halte, et les puces qu’ils y laissent attendent le prochain hôte, humain ou animal.',
        photo: photoVille('ormesson-sur-marne', 'sentier-garenne-fermee.jpg', 'Le sentier de la Garenne-Fermée à Ormesson-sur-Marne, passage étroit entre deux murs ocre', 'Le **sentier de la Garenne-Fermée**, entre deux murs : un couloir pour les chats errants, qui sèment leurs puces dans les abris voisins.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Garenne_Ferm%C3%A9e_-_Ormesson-sur-Marne_(FR94)_-_2022-04-10_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Ormesson-sur-Marne : identifier les quatre stades et leurs marques',
    intro: 'Rapides et minuscules, les puces se trahissent par leurs effets avant de se laisser voir. Rapprochez vos observations de ces images ; au moindre doute, un cliché transmis par WhatsApp permet de conclure, gratuitement.',
    items: [
      {
        nom: 'L’insecte adulte, de 1 à 3 millimètres',
        texte: 'Couleur acajou foncé, pas d’ailes, un profil **écrasé de côté** qui lui fait traverser la fourrure sans résistance : voilà la puce adulte. D’une détente, elle s’élève à **18 cm** et franchit **33 cm**. L’écrasante part des spécimens prélevés sur nos compagnons, plus de **90 %**, relève d’une seule espèce, dite puce du chat. N’oubliez pas que ces adultes ne forment que **5 %** de la colonie : un seul aperçu sur le canapé signale une réserve bien plus vaste dans la maison.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte, celle qui saute aux chevilles dans un pavillon d’Ormesson, avec ou sans chat à la maison.' },
      },
      {
        nom: 'La larve, ver minuscule des tapis',
        texte: 'Translucide à blanchâtre, privée de pattes, la larve se tortille à l’abri de la lumière et ne quitte jamais le sol. Elle vit dans la trame des tapis, la poussière du panier, les interstices entre lattes, et constitue **35 %** de la population. Le passage de l’aspirateur la dérange peu : environ **90 % des œufs** d’une moquette finissent dans le sac, contre **15 à 27 %** à peine des larves. Notre traitement des surfaces prend donc le relais là où l’appareil s’arrête.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison d’Ormesson, elle se cache dans la trame du tapis ou sous la corbeille.' },
      },
      {
        nom: 'Le cocon, presque impossible à voir',
        texte: 'La larve achève sa croissance en s’entourant d’une coque collante qui ramasse poussière et fibres ; on la confond avec un grain de saleté contre une plinthe, sous le sommier. Dans ce refuge, la future puce peut temporiser **jusqu’à 12 mois** si la pièce reste fraîche, puis jaillir au premier signal : chaleur, pas, vibration. C’est la raison des quelques puces observées pendant environ **deux semaines** après un traitement intégrant un régulateur de croissance (université de Californie).',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** près d’une plinthe : dans une maison d’Ormesson laissée vide, ils attendent qu’on rentre.' },
      },
      {
        nom: 'Les boutons, au ras des chevilles',
        texte: 'Des papules rouges réunies par trois ou quatre, qui démangent intensément, au niveau des chevilles et des mollets : la signature de la puce, qui pique depuis le sol. Les marques de moustique sont isolées et plus gonflées, celles des punaises de lit dessinent des lignes sur le haut du corps ; notre article [différencier puce, punaise et moustique](/blog/piqures-punaise-puce-ou-moustique-difference) les compare. Selon Wikipédia, la commune compte des praticiens en dermatologie et en pédiatrie : si la peau s’infecte, n’attendez pas pour consulter.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** regroupées sur la jambe : à Ormesson, comme partout, elles marquent surtout les chevilles.' },
      },
    ],
  },
  local: {
    titre: 'Ormesson-sur-Marne au fil des saisons : d’où viennent les puces de nos clients',
    paras: [
      'Le jardin d’abord, puisque la ville se parcourt de haies en sentiers. Le chat du voisin adopte la terrasse, le hérisson visite les massifs, et des œufs tombent dans les zones abritées : dessous de banc, pied de haie, coussins oubliés dehors. Le chien de la maison s’y installe, puis rentre. Le soleil dessèche les jeunes stades, alors que l’ombre humide les protège : tailler bas, dégager et ranger les vieux coussins limite ces réservoirs bien avant qu’un traitement soit nécessaire.',
      'Deuxième cas, la maison qui reste close un moment. Une personne hospitalisée, une succession, un séjour prolongé chez les enfants : à Ormesson, où la part des plus de 64 ans dépasse celle du département, ces absences existent. Faute d’occupants, les puces adultes peuvent différer leur sortie, observe l’université du Kentucky, et le premier jour de réouverture se paie en piqûres. Aspirez de fond en comble à l’arrivée, puis consultez notre article [puces au retour de vacances et logement vide](/blog/puces-retour-de-vacances-logement-vide) en cas de récidive.',
      'Troisième filière : les **rongeurs** et les **chats errants**. Une colonie de souris dans un garage, un chat qui dort au fond d’un abri, et les puces gagnent la maison sans qu’aucun animal domestique ne soit en cause (NPIC). Chez un client sans chien ni chat, c’est la question que nous posons en premier. S’il y a des traces, nous associons au traitement anti-puces une intervention contre les [souris à Ormesson-sur-Marne](/souris/ormesson-sur-marne), sinon la source continue de déverser ses parasites.',
      'Dernier facteur, le chauffage. Selon Wikipédia, la commune connaît un climat océanique altéré : l’hiver, froid, immobilise les puces du jardin. Dans un salon à vingt degrés, elles ne connaissent pas de trêve : il leur faut **12 à 174 jours**, au gré de la chaleur et de l’hygrométrie, pour boucler leur cycle. Une infestation constatée à la Toussaint se traite donc sans attendre la belle saison ; [les puces, tout savoir](/blog/puces-tout-savoir) détaille ce que cela implique.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Ormesson-sur-Marne (94490) : le déroulé de notre visite',
    etapes: [
      { t: 'Un échange pour cerner l’origine', x: 'Vivez-vous avec un animal ? La maison était-elle vide récemment ? Un fauteuil chiné vient-il d’entrer chez vous ? Ces réponses guident notre plan. Un cliché de l’insecte ou de vos boutons confirme qu’il s’agit bien de puces. Le prix tombe avant notre départ : **dès 120 € TTC** pour un appartement, devis offert pour un pavillon ou une grande maison ([tarifs du traitement anti-puces](/tarifs/puces)).' },
      { t: 'Une inspection méthodique', x: 'Point de départ : le coin où dort l’animal, puis ses trajets habituels : fauteuil, tapis, chambres, rainures du plancher, bas des murs. Dans un pavillon d’Ormesson, l’inspection passe par le sous-sol, le garage et l’abri, et cherche les indices de rongeurs. Le technicien en déduit les pièces à traiter et, sans animal, la source probable.' },
      { t: 'Le traitement de l’habitat', x: 'Un **insecticide professionnel doublé d’un régulateur de croissance** est déposé au sol, en bas des murs et sur les tissus : il foudroie les adultes et condamne les jeunes stades à ne jamais grandir. La **vapeur sèche** s’occupe du canapé, des coussins et du couchage. Votre vétérinaire traite l’animal à la même période : nous ne touchons jamais à votre compagnon.' },
      { t: 'Le suivi jusqu’à disparition', x: 'Des puces émergent encore d’anciens cocons pendant une quinzaine de jours : aspirez quotidiennement, ou tous les deux jours au moins, rangez la serpillière et videz le bac à l’extérieur. Si l’infestation résiste **au-delà de 4 semaines**, notre **garantie 1 an** nous fait revenir au besoin. Une attestation est remise pour le bailleur, le notaire ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Ormesson-sur-Marne (94490) : cinq scènes de la vie ormessonnaise',
    cas: [
      { t: 'Le vieux chat et la maison de famille', x: 'Un chat de quinze ans, une maison occupée depuis des décennies, des parquets anciens : les puces se sont installées dans les rainures et dans le fauteuil favori de l’animal. Le vétérinaire adapte un soin à son âge, nous traitons chaque pièce où il se couche, et la propriétaire aspire chaque jour pendant deux semaines.' },
      { t: 'La maison de succession rouverte', x: 'Restée close plusieurs mois après le départ de sa propriétaire et de son chien, la maison accueille les héritiers venus trier les affaires. Au bout d’une heure, les chevilles piquent. Les cocons attendaient. Nous traitons l’ensemble des pièces et remettons une attestation utile pour la vente.' },
      { t: 'Le chien qui rentre du bord du Morbras', x: 'Promené le long de la coulée verte, le chien revient avec des puces malgré sa pipette. Le vétérinaire change de protection ; nous traitons l’entrée, la cuisine où il mange et le canapé, et conseillons un brossage au retour des balades.' },
      { t: 'Chambre contre le garage, aucun animal', x: 'Aucun animal dans ce pavillon, mais des boutons chaque matin dans la chambre qui jouxte le garage. Le technicien y trouve des crottes de souris et un carton rongé. Notre traitement de la chambre est complété par une [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne).' },
      { t: 'Les petits-enfants piqués pendant les vacances', x: 'Les grands-parents gardent leurs petits-enfants l’été ; au bout de quelques jours, les jambes des enfants se couvrent de boutons, alors que les adultes ne remarquent rien. Le chat de la maison est en cause. Nous traitons le salon, les chambres et le jardin d’hiver où il dort, en coordination avec le vétérinaire.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Ormesson-sur-Marne : à qui revient le coût du traitement ?',
    paras: [
      'Le logement social ne pesait que **1 %** du parc ormessonnais en 2015 (Wikipédia) ; quand on possède sa maison, on règle soi-même l’intervention. Pour une location, c’est l’article 6 de la loi du 6 juillet 1989 qui s’applique : il réclame un logement **exempt de toute infestation d’espèces nuisibles et parasites** ; service-public.fr range l’absence d’animaux nuisibles parmi les critères de décence. Une infestation qui se déclare dès l’entrée dans les lieux est donc à la charge du **propriétaire**.',
      'Si les puces arrivent plus tard avec l’animal de l’occupant, la facture lui revient d’ordinaire. En copropriété, la situation se renverse lorsque la source est collective : rongeurs dans un sous-sol partagé, chat installé dans un local à vélos. Le syndic commande alors la désinsectisation de ces parties communes, qui figure parmi les **charges récupérables**.',
      'Écrivez au propriétaire ou au gestionnaire sans tarder, photos datées en pièce jointe. L’attestation que nous laissons détaille pièces traitées et cause retenue, ce qui facilite la discussion ; le guide [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) résume le droit applicable.',
    ],
  },
  faq: [
    { q: 'Pavillon infesté à Ormesson-sur-Marne : combien pour s’en débarrasser ?', a: 'L’appartement démarre à **120 € TTC**. Un pavillon est chiffré gratuitement sur devis, selon la surface, les étages, le sous-sol et les annexes. Le prix est connu avant notre déplacement ([détail des tarifs](/tarifs/puces)).' },
    { q: 'Intervenez-vous en urgence à Ormesson, en soirée ou le week-end ?', a: 'Oui, 7j/7, créneaux du soir et de fin de semaine compris. Un bébé, une personne âgée ou un malade piqué : prévenez-nous dès l’appel, l’horaire est choisi en conséquence.' },
    { q: 'Balades le long du Morbras : le chien risque-t-il des puces ?', a: 'Les berges ombragées et humides abritent rongeurs et petits mammifères, et leur sol frais convient aux larves. Une protection prescrite par le vétérinaire, plus un coup de brosse au retour, limitent le risque ; si des puces apparaissent à la maison, faites traiter les sols.' },
    { q: 'Les sentiers entre les jardins favorisent-ils les puces ?', a: 'Ils servent de passage aux chats errants, aux hérissons et aux rongeurs, qui laissent des œufs dans les abris et sous les haies voisines. Gardez fermés garage et abri, et dégagez le pied des haies côté sentier.' },
    { q: 'Ma maison ancienne a de vieux parquets : sont-ils un refuge pour les larves ?', a: 'Oui : les joints ouverts gardent œufs, larves et cocons loin de la brosse. Nous pulvérisons rainure par rainure ; ensuite, l’embout plat de l’aspirateur doit y passer quinze jours durant.' },
    { q: 'Mon parent âgé se fait piquer chez lui à Ormesson : que faire en premier ?', a: 'Vérifiez s’il garde un animal ou si un chat du voisinage entre chez lui, puis photographiez les boutons. Nous pouvons organiser la visite avec vous, préparer le logement à sa place (aspiration, linge) et traiter en une seule fois.' },
    { q: 'Je récupère une maison de famille fermée depuis des mois : faut-il la faire traiter avant d’y entrer ?', a: 'Si un animal y vivait, c’est prudent. Les adultes peuvent rester enfermés dans leur coque tant que personne ne revient (université du Kentucky). Faire traiter avant de trier les affaires évite d’en payer le prix sur vos chevilles.' },
    { q: 'Les promenades dans le parc départemental du Morbras ramènent-elles des puces ?', a: 'Les pelouses ensoleillées leur sont défavorables, puisque le soleil dessèche les jeunes puces ; les sous-bois et les talus humides le sont moins. Inspectez le pelage de votre chien au retour et gardez sa protection à jour.' },
    { q: 'Des chats errants dorment dans notre abri de jardin : comment éviter les puces ?', a: 'Fermez l’abri, aspirez son sol et sortez les vieux tissus où ils se couchent. Si des puces sont déjà entrées dans la maison, un traitement des pièces s’impose, en plus de la protection de votre propre animal.' },
    { q: 'Nos petits-enfants viennent en vacances et se font piquer : est-ce le chat ?', a: 'C’est l’explication la plus probable si vous en avez un : les enfants, qui jouent par terre, reçoivent les sauts des puces avant les adultes. Faites soigner le chat et traiter les pièces où il dort.' },
    { q: 'Chien et maison doivent-ils être soignés ensemble ?', a: 'Le mieux est de caler les deux à vingt-quatre heures près. Un animal soigné dans une maison infestée se recontamine ; une maison traitée avec un animal porteur se repeuple. Le vétérinaire choisit le produit adapté.' },
    { q: 'Combien de temps quitter le pavillon après le traitement ?', a: 'Quelques heures, jusqu’au séchage des sols : l’horaire de retour vous est précisé sur place. Emmenez l’animal, couvrez l’aquarium en coupant l’aération, et attendez que tout soit sec avant qu’un bébé ne joue par terre.' },
    { q: 'Pourquoi des puces réapparaissent-elles une semaine après votre passage ?', a: 'Il s’agit d’adultes issus de cocons tissés avant notre passage, qui éclosent encore une quinzaine de jours (université de Californie). Gardez l’aspirateur en service ; passé un mois, la garantie joue.' },
    { q: 'Les fumigènes du supermarché valent-ils un traitement professionnel ?', a: 'Non. Les spécialistes de l’université du Kentucky les jugent inadaptés face aux puces : leur brouillard n’atteint ni le fond des rainures, ni le dessous des meubles, ni la trame des tapis.' },
    { q: 'Les puces transmettent-elles des maladies à la famille ?', a: 'Elles peuvent transmettre le ténia **Dipylidium caninum** quand une puce est avalée, chez l’animal surtout, plus rarement chez l’enfant. Parlez-en au médecin ou au vétérinaire en cas de doute ; éliminer les puces supprime cette voie.' },
    { q: 'Une puce peut-elle survivre longtemps sans hôte ?', a: 'Enfermée dans sa coque, oui : une année entière au frais, selon l’université de Californie. C’est pourquoi une maison inoccupée peut piquer dès qu’on y revient.' },
    { q: 'Quels éléments envoyer pour obtenir un devis rapide ?', a: 'Un cliché de l’insecte, de vos marques, de la corbeille et du revêtement de sol, plus la superficie. Par WhatsApp ou au **07 68 07 72 19**, le chiffrage reste gratuit.' },
    { q: 'Comment confirmer que ce sont bien des puces ?', a: 'Un insecte brun foncé, aplati, de 1 à 3 mm, qui saute : c’est une puce. Pour un autre cas, utilisez [identifier un nuisible](/identifier-nuisible) ou envoyez une photo, notre **exterminateur** vous répond.' },
    { q: 'Et autour d’Ormesson-sur-Marne, venez-vous aussi ?', a: 'Les quatre villes qui la bordent ont chacune leur page : [Chennevières-sur-Marne](/puces/chennevieres-sur-marne), [La Queue-en-Brie](/puces/la-queue-en-brie), [Noiseau](/puces/noiseau) et [Sucy-en-Brie](/puces/sucy-en-brie), et le reste du département figure sur [puces dans le Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Un fauteuil chiné en brocante peut-il apporter des puces ?', a: 'Oui, s’il vient d’une maison avec un animal : cocons et œufs restent dans le rembourrage et la garniture. Passez-le à la vapeur ou laissez-le hors de la maison le temps d’un contrôle, et voyez [des puces à la maison sans animal](/blog/puces-maison-sans-animal).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Ormesson-sur-Marne (94490) : 7 points clés',
      points: [
        '**Budget** : appartement à partir de 120 € TTC ; pavillon chiffré gratuitement ([tarifs](/tarifs/puces)).',
        '**La maison, cible principale** : 95 % des puces y vivent, au sol et dans les tissus.',
        '**Origine cherchée** : jardin, sentiers, berges du Morbras, chats errants, souris du garage, maison restée vide.',
        '**Traitement chimique ciblé** (insecticide et régulateur) au sol et sur les tissus, vapeur pour la literie de l’animal.',
        '**Le compagnon** confié au vétérinaire en parallèle.',
        '**Quinze jours d’aspirateur**, retour si nécessaire, un an de garantie.',
        '**Urgence** : du lundi au dimanche, tard le soir compris, en voiture discrète si vous le demandez.',
      ],
    },
    barometre: 'Taille, détente, ponte, durée du cycle : tous les chiffres cités proviennent de sources publiques, rappelées en fin de page. Pour compléter : notre page [puces : notre traitement en Île-de-France](/services/puces) et l’article [les puces, tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'Pour saisir ce que chaque stade change à la réussite d’un traitement, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ; en cas d’hésitation sur l’insecte, passez par [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Ormesson-sur-Marne : notre boîte à outils',
      intro: 'Chaque stade a sa cachette, et aucun outil ne les atteint tous : voici comment nous les associons dans un pavillon ou une maison ancienne.',
      items: [
        { t: 'Insecticide et régulateur de croissance', x: 'Associés dans une même pulvérisation que réalise un technicien Certibiocide, ils tuent les adultes et stoppent la croissance des larves.' },
        { t: 'Vapeur sèche', x: 'Une chaleur intense, sans détremper, pour le sofa, les coussins et le couchage, en appui du produit.' },
        { t: 'Aspiration', x: 'Redoutable contre les œufs, timide contre les larves : elle accompagne le traitement, avant et après, sans le remplacer.' },
        { t: 'Machine à 60 °C', x: 'Tout ce qui se lave y passe la veille : plaids, housses, draps, coussin du chien.' },
        { t: 'Ce que nous écartons', x: 'Les bombes fumigènes vendues en rayon, que l’université du Kentucky ne conseille pas face aux puces.' },
      ],
    },
    pourquoi: {
      titre: 'Puces à Ormesson-sur-Marne : six arguments pour notre société de désinsectisation',
      items: [
        { t: 'Le prix d’abord', x: 'Appartement dès 120 € TTC, pavillon sur devis gratuit établi sur photo.' },
        { t: 'La cause trouvée', x: 'Animal, faune du Morbras, chats errants, rongeurs, maison fermée : nous cherchons l’origine à chaque visite.' },
        { t: 'Toute la maison', x: 'Pièces de vie, textiles, couchage, et au besoin sous-sol ou abri.' },
        { t: 'Des techniciens certifiés', x: 'Titulaires du Certibiocide, ils expliquent les précautions à chaque membre du foyer.' },
        { t: 'La discrétion', x: 'Aucun logo sur la voiture si vous le préférez.' },
        { t: 'Un suivi garanti', x: 'Douze mois de garantie, retour au besoin, attestation écrite.' },
      ],
    },
    attente: {
      titre: 'Préparer son logement d’Ormesson-sur-Marne avant le traitement des puces',
      faire: [
        'Aspirer de la cave au grenier, recoins compris, et jeter le **sac** hors de la maison.',
        'Lancer une machine à **60 °C** avec plaids, literie et coussin de l’animal.',
        'Caler le **vétérinaire** sur la date de notre visite.',
        'Dégager le **sol** de tout objet : jouets, chaussures, sacs.',
        'Nous envoyer une **photo** pour le devis.',
      ],
      eviter: [
        'Les **bombes** insecticides et diffuseurs avant notre venue.',
        'Passer la **serpillière** juste avant.',
        'Changer la **corbeille** de pièce.',
        'Oublier de **soigner l’animal**.',
        'Descendre des tissus infestés au **sous-sol** : ils y attendront.',
      ],
      note: 'Des boutons alors que vous n’avez aucun animal ? L’article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) liste les causes possibles.',
    },
    tarifsIntro: 'Pour un traitement anti-puces à Ormesson-sur-Marne, trois éléments font le prix : la superficie, les pièces parcourues par l’animal, les annexes éventuelles. Vous le connaissez avant que nous prenions la route.',
    garantie: {
      titre: 'Puces encore présentes après notre traitement à Ormesson-sur-Marne : la garantie',
      paras: [
        'Revoir quelques puces pendant les semaines suivantes est attendu : les cocons s’ouvrent encore environ deux semaines, et l’université du Kentucky admet que quelques individus peuvent persister un peu au-delà. Gardez la cadence.',
        'Quand les puces s’accrochent **plus de 4 semaines**, une seconde application peut se justifier. Douze mois durant, nous revenons constater, traquer l’oubli (compagnon non soigné, souris, chat errant, pièce négligée) et repasser au besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels d’Ormesson-sur-Marne : les puces au-delà d’un logement',
      intro: 'Quand la source est partagée ou que le lieu reçoit des animaux, un traitement organisé et un compte rendu écrit évitent les rechutes.',
      items: [
        { t: 'Syndics de copropriété', x: 'Caves et locaux partagés : on y débusque rongeurs et chats, on désinsectise, on coordonne la dératisation.' },
        { t: 'Propriétaires bailleurs', x: 'Logement vacant remis en état entre deux baux, avec justificatif écrit.' },
        { t: 'Successions et ventes', x: 'Maison inoccupée remise en état avant une visite ou une vente, avec attestation.' },
        { t: 'Métiers animaliers', x: 'Toilettage, garde, pension : visites programmées, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : tenir les puces loin de votre maison ormessonnaise',
      items: [
        { t: 'Le compagnon', x: 'Une protection antiparasitaire continue, choisie avec le vétérinaire.' },
        { t: 'Le ménage', x: 'Un coup d’aspirateur hebdomadaire au ras des plinthes et sous le canapé.' },
        { t: 'Le linge', x: 'Corbeille et plaids lavés chaud régulièrement.' },
        { t: 'Le jardin', x: 'Haies taillées bas, abri fermé, coins d’ombre dégagés.' },
        { t: 'Les rongeurs', x: 'Garage et soupiraux fermés, toute trace de souris signalée sans délai.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Ormesson-sur-Marne (94490) : une société de désinsectisation sur le pont 7j/7',
      paras: [
        'Un nourrisson aux jambes couvertes de boutons, un parent âgé qui ne dort plus, un emménagement retardé : voilà des **urgences**, que nous plaçons devant le reste, y compris en soirée ou un dimanche.',
        'Écrivez-nous sur WhatsApp, photo à l’appui, ou composez le **07 68 07 72 19** : tarif et heure vous sont donnés aussitôt. L’**exterminateur de puces** qui vient de Saint-Maurice apporte pulvérisateur et générateur de vapeur pour tout faire en une visite.',
      ],
    },
    mairieNote: 'À Ormesson-sur-Marne, une infestation partie d’une cave commune, d’un local ou d’une cour où vivent souris ou chats se signale au syndic ou au bailleur. Si la salubrité d’un bâtiment ou la voie publique est en cause, la mairie peut aussi être alertée.',
  },
}

export default fiche
