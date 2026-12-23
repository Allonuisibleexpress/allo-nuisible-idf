import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Chelles, refonte du 23/12/2026. Angle : le trajet, du sol du jardin jusqu’à la cuisine (terrasse, seuil, cloison, plan de travail).
// Faits : Insee RP 2023 (77108), geo.api.gouv.fr et article Wikipédia (sols de graviers, sable et limon, anciens rus busés, rue des Sources,
// mont Châlats, bois des Coudreaux, parc du Souvenir, canal, ru de Chantereine, espaces verts, climat).
// Écartés : eau de source en bouteille (marque), établissements de santé, élections, chiffres manquants de l’extrait.
const GEO = geo('77108', 'Chelles')
const WIKI_VILLE = wiki('Chelles', 'sols, relief, anciens rus, canal et Marne, espaces verts, quartiers, climat')
const INSEE_CHE = { label: 'Insee, dossier complet, Chelles (77108) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77108' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Une pelouse, trois dalles, un seuil, une plinthe, puis le sucrier : à Chelles, où dix mille logements sont des maisons, une fourmi n’a parfois que quelques mètres à parcourir pour s’inviter à table. Nous refaisons ce trajet dans l’autre sens, jusqu’au nid, et nous confions aux ouvrières l’appât destiné à leur reine.',
  societe: {
    titre: 'Société de désinsectisation à Chelles (77500) : remonter la piste, de la cuisine au jardin',
    paras: [
      'Sous Chelles, il y a ce que la Marne a laissé. Wikipédia décrit un sol fait de **graviers et de sable** déposés par la rivière aux périodes glaciaires, puis de **limon argileux**. Au-dessus, la ville porte **54 620 habitants** et **24 563 logements** (Insee, 2023), dont **10 152 maisons**. Entre ce sol et votre cuisine, il n’y a parfois qu’une dalle, un joint et un bas de porte. C’est dans cette mince épaisseur que se joue l’histoire d’une colonne de fourmis.',
      'Une **société de désinsectisation** qui s’arrête à la cuisine ne voit que la fin du parcours. Nous préférons sortir. Le technicien repère la file sur le plan de travail, la suit derrière le meuble, passe de l’autre côté du mur et cherche le point où elle rejoint la terre. Ce parcours renseigne sur l’espèce, sur la taille du problème et sur le joint à refaire. En appartement, la marche est la même, mais elle suit une gaine ou un balcon.',
      'L’équipe est basée à **Saint-Maurice** et se rend à Chelles chaque jour, week-end compris ; ses techniciens possèdent le **Certibiocide**. Votre jardin réserve d’autres surprises ? Consultez la page des [chenilles processionnaires à Chelles](/chenilles-processionnaires/chelles) si des nids blancs garnissent un pin, ou celle des [nids de frelons à Chelles](/destruction-nid-frelon/chelles) si une boule de papier pend sous un toit.',
    ],
  },
  chiffres: [
    { valeur: '10 152 maisons', texte: 'à Chelles en 2023, soit 41,3 % des logements (Insee). Le recensement ne dit rien des jardins ni des insectes, mais il nous rappelle que l’inspection se fera, dans bien des cas, chaussures aux pieds.', source: INSEE_CHE },
    { valeur: '27,5 %', texte: 'des résidences principales chelloises ont cinq pièces ou plus (Insee, 2023). Dans un grand logement, la fourmi vue au salon et son point d’entrée peuvent se trouver à deux bouts de la maison.', source: INSEE_CHE },
    { valeur: '5 000 à 15 000', texte: 'fourmis composent une colonie de Lasius niger, selon la saison. Les vingt que vous écrasez sur l’évier ne représentent donc qu’une poignée d’éclaireuses.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière charpentière. À cette taille, inutile de se mettre à genoux : la sciure sous une boiserie se voit de debout, à condition de la regarder avant de balayer.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Chelles : cinq trajets possibles, du mont Châlats au ru de Chantereine',
    intro: 'La ville s’étage entre la Marne et ses hauteurs. Les espaces verts couvrent 40 % de sa superficie, d’après Wikipédia, et les fourmis y sont à leur place. Voici, secteur par secteur, le chemin que nous vérifions lorsqu’elles en sortent pour entrer chez vous.',
    zones: [
      {
        nom: 'Le mont Châlats : de la pelouse à la baie vitrée',
        texte: 'Un **mail de six hectares** a été aménagé au centre de ce quartier pavillonnaire. Autour, le trajet type est court : gazon, dalles de terrasse, rail de la baie. Nous regardons le rail en premier, car la poussière et les miettes qui s’y accumulent peuvent cacher un joint fendu. Si la file s’arrête aux dalles, nous la laissons en paix. Si elle passe sous le vitrage, le gel est placé à cet endroit et la reprise du joint est prévue après la baisse.',
        photo: photoVille('chelles', 'mail-chalats.jpg', 'Allée sinueuse dans une pelouse plantée de jeunes arbres, bordée de grands arbres et d’une haie, au mail du Mont Chalâts à Chelles', 'Le **mail du mont Châlats** : l’herbe appartient aux fourmis, la baie vitrée du pavillon, c’est une autre affaire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Mont_Chal%C3%A2ts_-_Chelles_(FR77)_-_2025-02-23_-_1.jpg'),
      },
      {
        nom: 'Le vieux bourg : du mur de pierre à la cave',
        texte: 'Un escalier monte vers l’église **Saint-André** le long d’un mur couvert de lierre. Dans ce décor ancien, le chemin suivi par une colonne peut être vertical : elle emprunte une tige, longe un appui de fenêtre, se glisse dans une fente du mortier. Quand nous intervenons dans une maison de bourg, nous regardons donc le mur entier, du trottoir à l’étage, sans oublier la cave. Le lierre se taille autour des ouvertures, le mortier se reprend, et l’appât se pose entre les deux opérations.',
        photo: photoVille('chelles', 'saint-andre-escalier.jpg', 'L’escalier de pierre menant à l’église Saint-André de Chelles, entre deux rampes et un mur couvert de lierre', 'L’escalier de l’église **Saint-André** et son mur de lierre : sur une maison ancienne, une tige qui touche la fenêtre peut servir d’échelle.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Andr%C3%A9_Chelles_Seine_Marne_1.jpg'),
      },
      {
        nom: 'Le centre et la gare : du balcon à l’évier',
        texte: 'Près du **parc du Souvenir** et de la gare de Chelles-Gournay, on trouve commerces et immeubles. En étage, pas de terrasse à soulever. La file passe par une jardinière, une fissure de façade, une gaine technique ou le tour d’un tuyau. Nous demandons à voir le balcon, puis le dessous de l’évier, puis la salle de bains. Des ouvrières claires et minuscules feraient penser à une espèce d’intérieur, et le trajet serait alors à chercher dans les murs plutôt que dans la rue.',
        photo: photoVille('chelles', 'parc-souvenir.jpg', 'Une allée bordée de haies et de grands arbres dans le parc du Souvenir à Chelles', 'Le **parc du Souvenir**, cinq hectares en centre-ville : pour un appartement proche, c’est le balcon que nous examinons, pas les allées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Souvenir_%C3%89mile_Fouchard_-_Chelles_%28FR77%29_-_2025-09-04_-_2.jpg'),
      },
      {
        nom: 'Le canal et la Marne : du plancher de bois au séjour',
        texte: 'Au sud, la ville s’arrête sur le **canal de Chelles** et la rivière. Dans une maison de ce secteur, nous demandons quels bois restent mouillés le plus longtemps : volets, portillon, abri, plancher extérieur. Une fourmi de bonne taille qui longe une terrasse en bois nous fait chercher la lame molle, le poteau noirci, la sciure tombée dessous. La **charpentière** ne s’attaque pas à un bois parce qu’il est près de l’eau, mais parce qu’il est resté mouillé ou qu’il est déjà abîmé.',
        photo: photoVille('chelles', 'canal-arbre.jpg', 'Un grand arbre penché au bord du canal de Chelles, branches nues en hiver', 'Le **canal de Chelles** en hiver : près de l’eau, un plancher extérieur mérite une inspection par-dessous.', 'Benoît Vicart', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_Chelles_Arbre.jpg'),
      },
      {
        nom: 'À l’est, le ru de Chantereine : de l’allée au garage',
        texte: 'Le **ru de Chantereine** borde la commune. D’autres ruisseaux traversaient autrefois la ville ; ils ont été en grande partie busés, et la rue des Sources en garde le souvenir. Nous n’en tirons aucune conclusion sur les fourmis, seulement une habitude : regarder l’état des dalles et des enduits au ras du sol. Dans un garage, la file peut suivre l’angle entre mur et sol, puis profiter du passage d’un câble pour gagner la buanderie.',
        photo: photoVille('chelles', 'ru-chantereine.jpg', 'Le ru de Chantereine coulant entre deux talus herbeux à Chelles', 'Le **ru de Chantereine** entre ses talus : dans les maisons, c’est l’angle entre le mur et la dalle qui nous intéresse.', 'Wayne77', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chelles_-_Ru_de_Chantereine.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis de Chelles : quatre espèces, quatre points de départ',
    intro: 'Savoir d’où elles partent revient presque à savoir qui elles sont. La terre, le mur chauffé, le bois mouillé, l’intervalle entre deux pavés : à chaque point de départ correspond une candidate sérieuse. Photographiez l’insecte à côté d’une pièce, le reste se vérifie sur place.',
    items: [
      {
        nom: 'Départ : la terre. La fourmi noire des jardins (Lasius niger)',
        texte: 'Voici la visiteuse classique d’une maison. Ouvrière de **3 à 5 mm**, brun très foncé, elle quitte un nid creusé dans le sol, sous une bordure ou une dalle, et revient par le même chemin avec une goutte sucrée. Sa reine peut vivre une vingtaine d’années. Balayer la file agace la colonie sans l’affaiblir : les ouvrières perdues seront remplacées, et la ponte continue sous la terrasse.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : ici sur une tige, avec des cochenilles. Dans une maison de Chelles, elle vient surtout chercher du sucre.' },
      },
      {
        nom: 'Départ : le mur chauffé. La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Elle ne traverse aucune pelouse. Cette fourmi jaune pâle de **1,5 à 2,5 mm** habite les immeubles, les hôpitaux et les résidences où il fait chaud toute l’année. Avec **14 069 appartements** à Chelles, la question se pose dès que des points clairs apparaissent près d’une arrivée d’eau. Son trajet est intérieur : plinthe, gaine, prise, robinetterie. Un appât accepté par les ouvrières reste la bonne réponse, et l’aérosol la mauvaise.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : en appartement chauffé, son chemin reste à l’intérieur, d’une plinthe à un tuyau.' },
      },
      {
        nom: 'Départ : le bois mouillé. La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Grande, sombre, parfois croisée seule sur un carrelage le soir, elle creuse ses galeries dans un bois **humide ou abîmé**. La reine approche **19 mm** et les départs d’insectes ailés ont lieu surtout en mai et en juin. Quand elle est identifiée dans une maison, nous cherchons deux choses en parallèle : la pièce de bois concernée et la raison pour laquelle elle ne sèche pas.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : terrasse, abri ou huisserie, elle part d’un bois qui a cessé d’être sain.' },
      },
      {
        nom: 'Départ : entre deux pavés. La fourmi des gazons (Tetramorium)',
        texte: 'Petite, brun foncé, elle s’installe dans les pelouses, sous les dalles et entre les pavés. Une allée de jardin lui convient très bien et peut lui être laissée. Nous n’intervenons que si son domaine touche le vôtre : seuil fissuré, margelle contre la façade, dalle qui se prolonge jusque sous la porte. Le traitement se limite alors à ces quelques centimètres.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : tolérée dans l’allée, traitée quand le pavage mène droit sous la porte.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les fourmis entrent-elles à Chelles ? Le sol, les dalles, la météo et le goûter',
    paras: [
      'Un pavillon ne flotte pas au-dessus de son terrain. Il s’y raccorde par une terrasse, un perron, une rampe de garage, des réseaux. À Chelles, **7 251** résidences principales ont été achevées entre 1971 et 1990 et **5 802** entre 1946 et 1970 (Insee). Sur une maison de cinquante ans, il est normal qu’une dalle ait bougé un peu et que le joint qui la bordait se soit ouvert. Ce n’est pas un défaut grave ; pour une fourmi, c’est une porte.',
      'La météo locale entre aussi en jeu. Wikipédia, qui reprend Météo-France, signale une **faible pluviométrie**, notamment au printemps, et un hiver froid. Après les mois froids, le jardin s’anime et les ouvrières cherchent à nourrir la colonie. Arroser au pied d’un mur, laisser une soucoupe pleine ou une gamelle sur la terrasse, c’est leur donner rendez-vous à cinquante centimètres de la maison.',
      'Autre particularité : la verdure. Le **bois des Coudreaux** couvre dix hectares, le mail du mont Châlats six, le parc du Souvenir cinq. Ces surfaces ne sont pas un réservoir à combattre. L’université du Kentucky rappelle que les fourmis du jardin aèrent le sol, recyclent les débris et chassent de petits insectes. Un traitement général de la pelouse détruirait donc des alliées sans fermer la fissure par laquelle les autres passent.',
      'Il reste le facteur humain, le plus simple à corriger. Un goûter sur la table basse, un sac de croquettes roulé sans pince, un bac à compost collé à la porte de la cuisine : chaque habitude raccourcit le trajet. Nous ne venons pas donner de leçon, mais déplacer le bac de quelques mètres et fermer un sac coûte moins cher qu’une intervention. Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) détaille les bons réflexes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Chelles (77500) : la piste en quatre étapes',
    etapes: [
      { t: 'Vous dessinez le chemin', x: 'Avant notre venue, un croquis suffit : où vous les voyez, où elles disparaissent, où se trouve la terrasse ou le balcon. Ajoutez une photo de l’insecte et envoyez le tout par WhatsApp. Un appartement se traite **dès 120 € TTC** ; la maison, le jardin et le local professionnel reçoivent un devis gratuit, expliqué sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Nous le parcourons à l’envers', x: 'De l’évier au mur, du mur au seuil, du seuil au sol : le technicien suit les ouvrières jusqu’au passage exact, puis cherche le nid. Il soulève ce qui se soulève, éclaire ce qui est sombre et confirme l’espèce. Vous pouvez suivre chaque étape, et voir au passage quel joint a cédé.' },
      { t: 'Les ouvrières font la livraison', x: 'Le **gel appât professionnel** est placé sur leur route, jamais au milieu du plan de travail. Elles le ramassent et le distribuent au nid : c’est ainsi que la reine est touchée et que l’élimination de la colonie devient possible. Si la fourmilière est accessible sous une dalle ou dans une boiserie, elle est traitée directement, en complément.' },
      { t: 'La route est coupée', x: 'L’amélioration est en général visible sous **48 heures**, l’extinction complète demande parfois des semaines. Le colmatage vient après, quand plus personne n’emporte d’appât. Un contrôle et un second passage sont prévus si besoin. L’attestation vous est remise et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Chelles (77500) : cinq trajets types et leur solution',
    cas: [
      { t: 'Trajet type 1 : terrasse, rail de baie, table basse', x: 'La colonne sort entre deux dalles et file sous la baie vitrée jusqu’au goûter des enfants. Le rail est vidé, le point de passage appâté, la dalle voisine soulevée si elle bouge. Une fois la file éteinte, un joint souple remplace celui qui s’était rétracté.' },
      { t: 'Trajet type 2 : lierre, volet, chambre à l’étage', x: 'Aucune fourmi au rez-de-chaussée, mais une dizaine chaque matin sur un rebord de fenêtre au premier. La façade donne la réponse : une branche touche le volet. Le gel est posé à l’étage, au point d’entrée, puis la plante est rabattue pour supprimer le raccourci.' },
      { t: 'Trajet type 3 : poteau, plancher, porte du salon', x: 'Sur une terrasse en bois, de grosses fourmis entrent dans un poteau et laissent de la sciure au pied. L’exterminateur traite les galeries de la charpentière. Le propriétaire remplace ensuite l’élément ramolli et l’isole de la terre, sans quoi le suivant connaîtrait le même sort.' },
      { t: 'Trajet type 4 : gaine, baignoire, salle d’eau', x: 'Dans une résidence, de petites fourmis pâles contournent la baignoire. Pas de jardin, pas de saison, pas de miettes. La trappe est ouverte, l’espèce confirmée, le gel placé près des tuyaux. Le voisin du dessous et le gestionnaire sont informés par l’occupant, photos à l’appui.' },
      { t: 'Trajet type 5 : portail, garage, sac de croquettes', x: 'La file court le long du mur du garage et disparaît dans vingt kilos de croquettes. Le sac est jeté ou transvasé dans un bac étanche, le passage du câble électrique est repéré, l’appât est posé hors d’atteinte du chien. Le trou est rebouché à la fin.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Chelles : d’où elles partent aide à savoir qui paie',
    paras: [
      'Première possibilité, vous êtes chez vous. C’est le cas de **55,7 %** des ménages chellois (Insee, 2023), et la réponse est brève : la maison, la terrasse et le jardin sont à votre charge. Le devis vous permet de séparer ce qui relève du traitement de ce que vous pouvez faire vous-même, comme refaire un joint, tailler une haie ou remplacer une planche.',
      'Deuxième possibilité, vous louez. L’article 6 de la loi du 6 juillet 1989 demande au bailleur un logement **décent**, exempt d’infestation de nuisibles et de parasites. Si la colonne sort d’un mur fissuré, d’un plancher humide ou d’une dalle affaissée, écrivez-lui en joignant le croquis du trajet. Si elle vient de votre poubelle ou de vos réserves, la dépense a davantage de chances de vous revenir. Un doute ? L’ADIL répond gratuitement.',
      'Troisième possibilité, le départ est dans une partie commune. Une gaine, un local technique ou une façade d’immeuble se traitent par l’intermédiaire du **syndic** ou du bailleur de la résidence. Selon service-public.fr, la désinsectisation des parties communes fait partie des charges récupérables. Demandez une réponse écrite et conservez la copie de votre signalement, même après la disparition des fourmis.',
    ],
  },
  faq: [
    { q: 'D’où viennent les fourmis de ma cuisine quand j’ai une terrasse à Chelles ?', a: 'La terrasse est la première hypothèse, car la fourmi noire peut nicher sous une dalle. Suivez la file vers l’extérieur sans la toucher. Si elle passe sous la baie, regardez entre les deux premières rangées de dalles, là où la terre affleure. Le traitement commence à cet endroit précis.' },
    { q: 'Le sol de sable et de graviers de Chelles favorise-t-il les fourmis ?', a: 'Nous ne disposons d’aucune mesure qui le prouve. Wikipédia décrit bien des dépôts de graviers, de sable et de limon laissés par la Marne, mais un jardin est aussi fait de terre rapportée. Ce qui compte pour votre maison, c’est la fissure entre ce sol et l’intérieur.' },
    { q: 'Quel est le prix pour se débarrasser des fourmis dans une maison chelloise ?', a: 'Il est établi **sur devis**, gratuitement, à partir de vos photos. L’accès au nid, la surface de terrasse et la présence éventuelle de bois à traiter font varier le montant. Pour un appartement, le tarif débute à **120 € TTC**.' },
    { q: 'Faut-il démonter ma terrasse en bois si des charpentières y vivent ?', a: 'Pas forcément. Nous commençons par repérer les lames molles et la sciure, puis nous traitons les galeries accessibles. Seuls les éléments abîmés sont à déposer. Un plancher sain, ventilé par-dessous et qui sèche après la pluie, peut rester en place.' },
    { q: 'Les fourmis abîment-elles les dalles et les pavés de mon allée ?', a: 'Elles déplacent de la terre pour creuser, ce qui peut laisser de petits tas entre les joints. Pour une allée, un simple balayage suffit en général. Si une dalle bascule nettement, cherchez aussi une autre cause, comme un lit de pose affaissé ou une fuite.' },
    { q: 'Au mont Châlats, mon voisin a une fourmilière contre notre clôture : que faire ?', a: 'Rien si elle reste dehors et ne gêne personne. Si une colonne entre chez vous, le traitement se fait à votre seuil. Une discussion avec le voisin est utile si le nid touche un mur commun, mais personne ne peut intervenir sur son terrain sans son accord.' },
    { q: 'Je vis près du canal : comment protéger mon abri de jardin de la charpentière ?', a: 'Posez-le sur des plots plutôt qu’à même la terre, laissez l’air circuler dessous et vérifiez la gouttière. Une fois par an, tapotez le bas des montants avec un manche d’outil. Un bruit creux ou une poudre de bois au sol justifie une photo et un avis.' },
    { q: 'Peut-on avoir des fourmis au bord du ru de Chantereine sans jardin ?', a: 'Oui, comme partout. Elles entrent par une jardinière, une façade ou une gaine. Le ruisseau n’explique rien à lui seul. Regardez plutôt la première pièce où elles se montrent : cuisine, salle d’eau et buanderie n’indiquent pas la même espèce ni le même passage.' },
    { q: 'Les racines ou le lierre de mon mur au vieux bourg servent-ils de route aux fourmis ?', a: 'Une plante grimpante peut les conduire jusqu’à une fenêtre. L’université de Californie conseille d’écarter la végétation des murs. Il n’est pas nécessaire de tout arracher : dégagez une bande nette autour des ouvertures et du pied de façade, puis observez si la file change de trajet.' },
    { q: 'Mon appartement près de la gare n’a ni balcon ni jardin : par où passent-elles ?', a: 'Par l’immeuble. Les tuyaux, les prises, les plinthes et les gaines relient les logements entre eux. Si les fourmis sont noires, une fissure de façade reste possible. Si elles sont jaune pâle, nous soupçonnons la pharaon et nous cherchons d’abord du côté de la salle de bains.' },
    { q: 'Mon chien mange dehors : est-ce pour cela que les fourmis viennent ?', a: 'Sa gamelle peut suffire à fixer une colonne près de la porte. Servez des portions finies en un repas, rentrez le bol et rincez la dalle. Dites-nous aussi où dort l’animal : le gel sera placé dans des fentes ou derrière un élément fixe, hors de sa portée.' },
    { q: 'Pourquoi la file réapparaît-elle à un mètre de l’endroit que j’ai rebouché ?', a: 'Parce que le nid est intact et que les ouvrières ont trouvé une autre fente. L’ordre inverse fonctionne mieux : appât d’abord, attente, puis colmatage. Laissez la nouvelle piste ouverte, prenez-la en photo et résistez à l’envie de sortir le pistolet à mastic.' },
    { q: 'Combien de jours l’appât met-il pour voyager jusqu’à la reine ?', a: 'Cela dépend de la colonie et de l’espèce. L’université de Californie observe nettement moins de fourmis après cinq à dix jours, mais plusieurs semaines peuvent être nécessaires pour l’ensemble du nid. Une baisse rapide est donc encourageante, sans être la fin du traitement.' },
    { q: 'Puis-je tondre ou arroser juste après le traitement du nid ?', a: 'Attendez le délai que le technicien vous indique, qui dépend du produit et de l’endroit traité. Évitez surtout de noyer la zone au jet. Le reste du jardin se tond et s’arrose normalement, puisqu’il n’a pas été traité.' },
    { q: 'Une fourmi géante se promène seule au salon chaque soir : est-ce un nid ?', a: 'Pas nécessairement, mais une grande ouvrière vue plusieurs soirs de suite invite à chercher un bois humide. Mesurez-la sur photo : au-delà de **7 mm**, la charpentière devient plausible. La page des [espèces de fourmis](/fourmis) permet une première comparaison.' },
    { q: 'Que faire des fourmis ailées apparues sous ma véranda ?', a: 'Récupérez-en une ou deux, notez l’endroit précis et vérifiez les montants, surtout s’ils sont en bois. Venues du jardin, elles repartiront. Sorties d’une huisserie ou d’un soubassement, elles indiquent un nid à localiser avant de fermer quoi que ce soit.' },
    { q: 'Intervenez-vous pour une urgence fourmis le soir à Chelles ?', a: 'Oui, une urgence se signale aussi en soirée et le week-end. Dites-nous ce qui ne peut pas attendre : un nourrisson, un commerce, des insectes qui sortent d’un mur. Le **07 68 07 72 19** reçoit les appels, et WhatsApp les photos.' },
    { q: 'Une école ou une crèche de Chelles peut-elle vous confier ce type de traitement ?', a: 'Oui, par l’intermédiaire de son gestionnaire. L’intervention se programme en l’absence des enfants, avec un gel posé dans des interstices inaccessibles. Les emplacements sont montrés au responsable du site, qui reçoit aussi une attestation.' },
    { q: 'Quelles villes proches de Chelles ont leur page sur les fourmis ?', a: 'De l’autre côté de la Marne, [Champs-sur-Marne](/fourmis/champs-sur-marne) a la sienne. Nous nous déplaçons également à Brou-sur-Chantereine, Vaires-sur-Marne ou Courtry. Pour le déroulement détaillé d’une intervention, lisez la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie vaut-elle aussi pour la terrasse et le jardin ?', a: 'Elle porte pendant **un an** sur les zones traitées, celles que mentionne votre attestation. Une terrasse traitée est donc concernée, une pelouse laissée aux fourmis ne l’est pas. Si une file revient au même endroit, envoyez-nous une photo : nous reprenons la piste et complétons le traitement.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_CHE, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Chelles (77500) : le trajet résumé en 7 étapes',
      points: [
        '**Au départ**, un nid dans la terre, un mur chauffé, un bois mouillé ou sous des pavés.',
        '**Dehors**, les fourmis rendent service : on ne traite pas une pelouse entière.',
        '**Au seuil**, tout se joue sur un joint, un rail de baie ou un passage de câble.',
        '**Dans la maison**, on suit la file sans l’écraser, jusqu’à son trou.',
        '**Sur la piste**, un gel professionnel que les ouvrières rapportent à la reine.',
        '**À la fin**, on colmate, on contrôle, et les zones traitées sont garanties un an.',
        '**Côté budget**, appartement dès 120 € TTC, maison et jardin sur devis gratuit ([tarifs](/tarifs/fourmis)).',
      ],
    },
    barometre: 'Les tailles, les effectifs et les délais donnés ici sont repris d’universités et d’articles encyclopédiques, tous listés à la fin. Quand nous parlons d’un quartier de Chelles, nous décrivons un type de trajet à vérifier, pas un niveau d’infestation.',
    interventionNote: 'Pas certain que ce soit une fourmi ? Passez par l’[identification des nuisibles](/identifier-nuisible) avant d’acheter un produit. Et pour comprendre pourquoi une file se reforme toujours au même endroit, lisez [la vie d’une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    methodes: {
      titre: 'Traitement anti-fourmis à Chelles : agir au bon endroit du parcours',
      intro: 'Une fourmi traverse plusieurs territoires avant d’atteindre un placard. Chacun a son outil, et aucun ne remplace les autres. Voici où notre traitement intervient, du plus loin au plus près de votre table.',
      items: [
        { t: 'Au nid, quand la main peut l’atteindre', x: 'Dalle mobile, bordure, souche contre la façade : si la fourmilière est repérée et qu’elle alimente la maison, le technicien la traite sur place. Il se limite à cette poche de terre et laisse les autres colonies du jardin tranquilles.' },
        { t: 'Au pied du mur, avec un sécateur', x: 'Une bande dégagée le long de la façade rend les pistes visibles et supprime les ponts de feuillage. Paillis et bois stocké reculent également. C’est le conseil de l’université de Californie, et la partie du travail que vous pouvez commencer dès aujourd’hui.' },
        { t: 'Au passage, avec le gel', x: 'Le point d’entrée est le meilleur emplacement, car toutes les ouvrières y défilent. Des gouttes discrètes y sont déposées, dans la fente ou derrière la plinthe. Le choix de l’appât suit l’espèce, d’où l’intérêt d’une identification sérieuse.' },
        { t: 'Dans le bois, avec un tournevis et de la patience', x: 'Le bois suspect se sonde. S’il s’enfonce, il est humide ou creusé. Les galeries de charpentières sont traitées, puis la pièce est réparée. L’université du Kentucky cite la sciure sous les boiseries comme indice à ne pas négliger.' },
        { t: 'Au joint, en dernier', x: 'Mastic, mortier ou grille fine : on ferme quand les ouvrières ne circulent plus. Les seuils, les fenêtres et les percements de câbles sont passés en revue. Un joint propre vaut mieux que dix pulvérisations, et il ne se renouvelle pas chaque mois.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Chelles avec une équipe qui sort dans le jardin',
      items: [
        { t: 'Un examen dedans et dehors', x: 'La cuisine montre le symptôme, la façade montre la cause. Nous regardons les deux avant tout traitement.' },
        { t: 'Des jardins respectés', x: 'Pas de traitement général de la pelouse. Seuls le nid qui alimente la maison et ses accès sont visés.' },
        { t: 'Un devis lisible', x: 'Traitement, bois, colmatage : vous savez ce qui est compris. L’appartement commence à 120 € TTC, la maison se chiffre sur photos.' },
        { t: 'Un savoir-faire certifié', x: 'Chaque technicien détient le Certibiocide et utilise des produits destinés aux professionnels, aux doses et aux endroits prévus.' },
        { t: 'Des conseils de bricoleur', x: 'Quel joint reprendre, quelle planche changer, quelle haie tailler : nous vous laissons une courte liste, sans travaux superflus.' },
        { t: 'Une présence toute la semaine', x: 'Saint-Maurice n’est pas loin, et nous roulons aussi le soir et le dimanche. Véhicule banalisé sur simple demande.' },
      ],
    },
    attente: {
      titre: 'Une colonne de fourmis chez vous à Chelles : préparez le terrain',
      faire: [
        'Dessinez un **plan** rapide de la file, de la pièce au dehors.',
        'Posez un **repère** au sol là où elles disparaissent.',
        'Rentrez la **gamelle** et les coussins de terrasse.',
        'Dégagez un mètre le long du **mur extérieur** concerné.',
        'Gardez la **sciure** trouvée sous un bois dans un sachet.',
      ],
      eviter: [
        'Verser de l’**eau bouillante** dans la terrasse.',
        'Traiter toute la **pelouse** par précaution.',
        'Injecter de la **mousse** dans la fente encore active.',
        'Mélanger plusieurs **appâts** achetés au hasard.',
        'Soulever seul une **dalle** lourde.',
      ],
      note: 'Si des insectes ailés accompagnent la file, prenez deux minutes pour lire [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) : l’endroit d’où ils sortent compte davantage que leur nombre.',
    },
    tarifsIntro: 'Pour une maison à Chelles, le devis tient compte du trajet à reconstituer : nombre d’entrées, accès au nid, terrasse à soulever ou non, bois à sonder. Un croquis et quatre photos (insecte, pièce, seuil, façade) suffisent généralement pour vous répondre.',
    garantie: {
      titre: 'Les fourmis reprennent le même chemin à Chelles ? Votre garantie d’un an',
      paras: [
        'Le lieu du retour nous apprend presque tout. Même fente et même espèce : la colonie n’était pas éteinte, nous complétons. Autre façade et autre fourmi : c’est une nouvelle histoire, qui commence par un nouveau diagnostic. D’où l’intérêt de garder le croquis de départ, que vous pourrez superposer à la nouvelle piste.',
        'Notre engagement dure **un an** sur les zones traitées. Il demande peu de choses de votre part : ne pas pulvériser d’insecticide sur l’appât, réparer le bois ou le joint signalé, prévenir dès les premières ouvrières. Nous revenons alors contrôler le passage et reprenons le traitement si la même colonie est en cause.',
      ],
    },
    pros: {
      titre: 'Boutiques, hôtels, copropriétés de Chelles : couper la route des fourmis',
      intro: 'Dans un local professionnel, le trajet suit plutôt une livraison, une vitrine ou une évacuation. Nous adaptons l’horaire du traitement à votre activité et l’emplacement de l’appât à vos contraintes.',
      items: [
        { t: 'Commerces de l’avenue de la Résistance et du marché', x: 'De la vitrine au comptoir, une file se remarque vite. Nous traitons le local fermé, en évitant toute surface en contact avec les aliments. Pour un commerce alimentaire, l’attestation accompagne vos procédures au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtels et résidence de tourisme', x: 'Chelles compte trois hôtels et une résidence de tourisme, selon l’Insee. Rez-de-chaussée, terrasse du petit déjeuner, chambres sur jardin : ce sont les premiers trajets à examiner, sans croiser les voyageurs.' },
        { t: 'Copropriétés', x: 'Le syndic nous transmet les étages signalés. Nous vérifions gaines, locaux techniques et logements touchés, afin de savoir si la colonie vient du dehors ou si elle habite l’immeuble.' },
        { t: 'Foyers et Ehpad', x: 'Une fourmi d’intérieur peut circuler entre chambres, offices et salles d’eau. Nous choisissons un gel posé hors d’atteinte et fixons les horaires avec l’équipe, pour ne pas troubler les soins ni les repas.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les fourmis d’entrer à Chelles : cinq obstacles sur leur route',
      items: [
        { t: 'Une bande nue au pied du mur', x: 'Trente centimètres sans paillis, sans feuilles et sans pots. La piste devient visible et l’humidité s’évapore plus facilement.' },
        { t: 'Un rail de baie propre', x: 'Un coup d’aspirateur chaque mois au printemps et en été. Vous verrez du même coup si le joint se décolle ou se rétracte.' },
        { t: 'Un compost à distance', x: 'Gardez-le au fond du jardin plutôt que contre la cuisine. Le trajet du bac à la maison ne doit intéresser que vous.' },
        { t: 'Un bois qui respire', x: 'Terrasse, abri et portillon ont besoin d’air par-dessous. Une cale ou un plot suffit parfois à garder un pied de poteau au sec.' },
        { t: 'Des réserves étanches', x: 'Croquettes, sucre et céréales en bacs clipsés, y compris au garage. Sans récompense au bout, le chemin sera moins suivi.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Chelles (77500) : quand le trajet passe par une chambre ou un commerce',
      paras: [
        'Une file dans l’allée n’a rien d’une **urgence**. La même file dans un lit de bébé, sur un plan de travail professionnel ou à la sortie d’une poutre change la donne. Signalez-le dès la première phrase : nous vous dirons quoi protéger, quoi laisser en place et quand un technicien peut venir.',
        'Composez le **07 68 07 72 19**, du lundi au dimanche, ou écrivez sur WhatsApp. Pendant l’attente, ne coupez pas la piste, elle servira de fil conducteur. Notre exterminateur quitte Saint-Maurice avec les gels adaptés aux quatre espèces décrites sur cette page et de quoi sonder une boiserie.',
      ],
    },
    mairieNote: 'Les fourmis d’un parc, d’un talus ou d’un trottoir de Chelles dépendent de la commune, et il n’y a en général aucune raison de les déranger. À l’intérieur d’une propriété, la décision revient à l’occupant, au propriétaire ou au syndic, selon l’endroit d’où part la colonie.',
  },
}
export default fiche
