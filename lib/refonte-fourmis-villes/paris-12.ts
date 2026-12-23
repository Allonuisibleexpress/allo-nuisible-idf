// Fourmis à Paris 12e (75012) : page refondue le 23/12/2026, écrite pour l’arrondissement. Angle : petits logements, parquets
// anciens, plantes en pot et absences (logements occasionnels), au fil des saisons.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/paris-12.txt).
// Photos toutes différentes de la page cafards. Aucune mention de Tapinoma. Pas de lien vers /fourmis/paris (absente).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('75112', 'Paris 12e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 12e Arrondissement (75112) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75112' }
const WIKI_P12 = wiki('12e arrondissement de Paris', 'limites, quartiers, coulée verte, parc de Bercy, bois de Vincennes, écoles')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vous rentrez de week-end dans votre deux-pièces du 12e, et une ligne noire relie le parquet au bol de fruits. Elle vient peut-être du bac de géraniums, d’une lame disjointe ou d’un appui de fenêtre mouillé. Nous retrouvons son point de départ, puis nous laissons les ouvrières porter elles-mêmes l’appât à leur reine.',
  societe: {
    titre: 'Société de désinsectisation à Paris 12e (75012) : petits logements, longs parquets et jardins suspendus',
    paras: [
      'Le 12e a une double personnalité. Côté ville, **88 222 logements** se serrent entre la Bastille, Nation et la Seine. Côté vert, il possède le bois de Vincennes, le parc de Bercy, le jardin de Reuilly et une promenade plantée au sommet d’un ancien viaduc ferroviaire. Une fourmi peut donc y mener deux vies très différentes : au pied d’un arbre ou derrière un évier.',
      'Chez vous, l’espace est compté. Plus d’une résidence principale sur deux n’a qu’une ou deux pièces, si bien que la cuisine touche le séjour et que le balcon touche la cuisine. Une **société de désinsectisation** doit y travailler avec précision : quelques gouttes de gel aux bons endroits, des affaires remises en place, et aucun nuage de produit au-dessus du lit.',
      'Notre base de **Saint-Maurice** se situe de l’autre côté du bois de Vincennes, et nous venons tous les jours, soirées et week-ends compris. Un autre invité indésirable ? L’arrondissement a aussi ses pages [cafards](/cafards/paris-12), [souris](/souris/paris-12), [puces](/puces/paris-12), [anthrènes](/anthrenes/paris-12) et [punaises de lit](/punaises-de-lit/paris-12).',
    ],
  },
  chiffres: [
    { valeur: '53,9 %', texte: 'des résidences principales du 12e comptent une ou deux pièces (39 498 sur 73 308). Dans un petit logement, l’assiette, la plante et le lit sont à trois pas : le traitement demande donc un soin particulier.', source: INSEE },
    { valeur: '7 873', texte: 'résidences secondaires et logements occasionnels en 2023. Un appartement fermé trois semaines laisse aux ouvrières tout le temps de tracer leur route vers un paquet entamé.', source: INSEE },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière, soit près de deux centimètres. Croisée au printemps sur un appui de fenêtre, elle mérite une photo.', source: WIKI_CAMPONOTUS },
    { valeur: '3 à 5 mm', texte: 'pour l’ouvrière noire des jardins. Un joint usé de porte-fenêtre lui suffit : elle n’a pas besoin d’un trou, un simple jour fait l’affaire.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Paris 12e : cinq promenades pour comprendre par où elles entrent',
    intro: 'Bel-Air, Picpus, Bercy et Quinze-Vingts : voilà les quatre quartiers officiels. Nous vous proposons de les parcourir à hauteur de fourmi, un pavé, un massif et une fenêtre après l’autre.',
    zones: [
      {
        nom: 'Autour du square Trousseau : le goûter, l’arbre et l’immeuble ancien',
        texte: 'Un banc, une aire de jeux, des miettes : un square est une cantine en plein air, et les fourmis y rendent service en débarrassant le sol. Les immeubles anciens du quartier posent une autre question. Sous un vieux parquet, l’espace entre les lames et le plancher forme un couloir discret. Quand une piste disparaît au milieu d’une pièce, nous regardons les lames qui bougent avant de soupçonner le jardin. Le traitement se fait alors au bord du plancher, sans l’ouvrir.',
        photo: photoVille('paris-12', 'square-trousseau-tables.jpg', 'Bancs verts, tables de ping-pong et grands arbres du square Trousseau devant des immeubles anciens', 'Le **square Trousseau** : dehors, la fourmi nettoie ; dedans, on cherche par quelle lame de parquet elle passe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Trousseau_-_Paris_XII_(FR75)_-_2024-08-10_-_1.jpg'),
      },
      {
        nom: 'Rue Crémieux et petites voies pavées : des pots devant la porte',
        texte: 'Des pavés, des façades pastel et des dizaines de pots alignés : cette rue ressemble à une carte postale. On y trouve aussi, en quelques mètres, ce que cherche une fourmi de ville : des joints entre les pavés, de la terre arrosée et des seuils bas. Dans une petite maison ou un rez-de-chaussée de ce genre, soulevez les pots un par un. Celui qui cache une agitation soudaine vous a donné la réponse. Remettez-le doucement à sa place, notez lequel c’était, et attendez le diagnostic avant de le vider dans la rue ou dans la cour.',
        photo: photoVille('paris-12', 'rue-cremieux-pavee.jpg', 'La rue Crémieux pavée, bordée de maisons basses aux façades pastel et de pots de plantes', 'La **rue Crémieux** : pavés, pots et seuils bas, trois points à regarder quand on vit de plain-pied.', 'The wub', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Cr%C3%A9mieux_2025-09-01_01.jpg'),
      },
      {
        nom: 'Bercy : des jardins là où dormait le vin',
        texte: 'Le parc a pris la place d’anciens entrepôts de vins, et des résidences l’entourent. Dans un immeuble de ce secteur, un jardin de copropriété ou une terrasse en caillebotis peut se trouver juste sous vos fenêtres. Nous vérifions l’envers des lames de bois, l’évacuation de la terrasse et le bas des baies. Une terrasse en bois demande un regard de plus : une lame spongieuse ou un support posé dans l’eau peut attirer la charpentière. Si la fourmilière se situe dans la partie commune, le syndic doit donner son accord avant tout traitement du sol.',
        photo: photoVille('paris-12', 'jardin-des-senteurs-bercy.jpg', 'Les allées et les massifs du jardin des Senteurs dans le parc de Bercy', 'Le **jardin des Senteurs**, à Bercy : allées et massifs, un territoire que l’on partage sans traiter.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardin_des_Senteurs,_Parc_de_Bercy,_Paris_2016.jpg'),
      },
      {
        nom: 'Reuilly et Picpus : le balcon fleuri côté cour',
        texte: 'Le jardin de Reuilly montre ce qu’un massif bien arrosé offre à la petite faune. Votre balcon en est une version réduite. Au quatrième étage, une colonie de fourmis noires n’a pas forcément escaladé la façade : elle peut être arrivée avec un sac de terreau ou une plante déjà colonisée. Avant de traiter la cuisine, le technicien dépote ou sonde les grands bacs. Il arrive que l’enquête s’arrête là, sur un simple changement de terre, et que le traitement de l’appartement devienne inutile.',
        photo: photoVille('paris-12', 'jardin-de-reuilly-massifs.jpg', 'Les massifs fleuris du jardin de Reuilly dans le 12e arrondissement', 'Les massifs du **jardin de Reuilly** : sur un balcon aussi, la terre se contrôle avant les murs.', 'The wub', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_de_Reuilly-Paul-Pernin,_Paris_-_2025-09-05_(1).jpg'),
      },
      {
        nom: 'Bel-Air : un vieux mur, une haie, une fenêtre',
        texte: 'Vers l’est, l’arrondissement se rapproche de Saint-Mandé et du bois. On y rencontre des murs de pierre surmontés de verdure, comme celui du square Charles-Péguy. Lorsqu’une branche ou une plante grimpante touche une façade habitée, elle devient une passerelle. L’université de Californie conseille d’éloigner la végétation des murs, et ce coup de sécateur vaut parfois mieux qu’un second traitement. Si la plante appartient au voisin ou à la copropriété, demandez son accord avant de tailler, photo de la passerelle à l’appui.',
        photo: photoVille('paris-12', 'square-charles-peguy-mur.jpg', 'Mur de pierre surmonté d’une barrière blanche et d’hortensias au square Charles-Péguy', 'Le mur du **square Charles-Péguy** : contre une façade habitée, un feuillage pareil servirait de passerelle.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_Charles-P%C3%A9guy_@_Paris_(29190085461).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles dans un appartement de Paris 12e, et comment les départager',
    intro: 'Oubliez un instant les noms latins. Demandez-vous où vous l’avez vue, en quelle saison, et si elle tiendrait sur une tête d’allumette. Les portraits qui suivent partent de ces observations de tous les jours.',
    items: [
      {
        nom: 'Celle du balcon : la fourmi noire des jardins',
        texte: 'Brun-noir, 3 à 5 mm, elle suit le rebord de la fenêtre d’un pas pressé. Lasius niger aime la terre et tout ce qui ressemble à du sucre. Sa colonie peut dépasser les 10 000 individus à la belle saison, et sa reine vivre une vingtaine d’années. Un bac de balcon, une cour plantée ou le pied d’un arbre peuvent servir de point de départ à la file.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans le 12e, commencez l’enquête par la jardinière.' },
      },
      {
        nom: 'Celle de l’immeuble : la fourmi pharaon',
        texte: 'Une poussière jaune pâle de **1,5 à 2,5 mm** court autour du robinet, même à Noël. Cette espèce réside à l’année dans les **immeubles chauffés**. Dans un ensemble collectif, elle ignore la limite entre votre studio et celui d’à côté. Nous demandons donc au gardien ou au conseil syndical si d’autres occupants l’ont signalée, puis nous choisissons un appât qui lui convient. Un traitement mené dans un seul logement risquerait de laisser une partie de la colonie en place, de l’autre côté de la cloison.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : au bord d’un lavabo parisien, elle se confond avec un grain de sable.' },
      },
      {
        nom: 'Celle du bois mouillé : la fourmi charpentière',
        texte: 'Sombre et robuste, elle atteint **7 à 15 mm**. Dans un immeuble d’avant-guerre, elle peut viser un appui de fenêtre gorgé de pluie, un plancher sous une baignoire qui fuit ou une solive de comble. Le bois sain et sec ne l’attire pas. De la sciure, des ouvrières d’un centimètre, des ailées en mai : ces trois signes justifient un diagnostic et, si une fuite est trouvée, l’appel d’un plombier ou d’un menuisier.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un immeuble ancien du 12e, elle signale une boiserie à faire examiner.' },
      },
      {
        nom: 'Celle de la cour : la fourmi des gazons',
        texte: 'Petite et brun foncé, Tetramorium vit entre les pavés, sous les dalles et dans l’herbe. Dans une cour d’immeuble, elle laisse de minuscules cratères de sable au bord des joints. Tout va bien ainsi. Elle ne devient un sujet que dans une loge, une boutique ou un logement de plain-pied où elle entre chercher à manger.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dans une cour pavée du 12e, un peu de sable au bord des joints suffit à la repérer.' },
      },
    ],
  },
  local: {
    titre: 'Une année avec les fourmis dans le 12e : ce que chaque saison nous apprend',
    paras: [
      '**Au printemps**, les ouvrières noires reprennent leurs tournées et les premières files apparaissent sur les balcons. C’est le moment où l’on rempote, où l’on arrose, où l’on déjeune fenêtre ouverte. Dans l’arrondissement, **22,5 %** des résidences principales achevées avant 2021 datent d’avant 1919 (16 429 logements) : nous y contrôlons les fenêtres en bois et les parquets, dont les jeux s’ouvrent avec les années.',
      '**En été**, les logements se vident. Une corbeille de fruits oubliée, une gamelle de chat à demi pleine, un sac poubelle laissé la veille du départ, et la file s’installe pour trois semaines. C’est aussi la saison des envols. Une nuée d’ailées au-dessus d’un trottoir ne regarde personne ; les mêmes insectes qui sortent d’une plinthe indiquent un nid à l’intérieur. Notre article [fourmis volantes dans la maison](/blog/fourmis-volantes-maison) vous aide à faire la différence.',
      '**À l’automne**, on rentre les plantes. Le citronnier, le laurier et leurs occupantes passent alors du balcon au salon. Placez chaque pot sur une feuille blanche pendant une heure, arrosez légèrement et observez. Une ou deux fourmis égarées ne posent pas de problème. Une colonne qui transporte du blanc, œufs et larves, annonce une colonie entière, qu’il faut traiter dehors avant de fermer la fenêtre. Le même contrôle vaut pour les pots achetés d’occasion ou donnés par un voisin qui déménage.',
      '**En hiver**, tout devient plus clair. Le jardin se repose, et la fourmi noire se fait rare. Si de petites fourmis jaunes circulent en janvier, la pharaon passe en tête des suspectes. De 1946 à 1990, le 12e a bâti une part importante de ses immeubles, soit 35 725 résidences principales actuelles, 48,9 % de celles achevées avant 2021. Un bâtiment collectif bien chauffé convient parfaitement à cette espèce, et le froid du dehors ne l’arrête pas. Un traitement en plein hiver a donc du sens, contrairement à une idée répandue.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Paris 12e (75012) : une intervention pensée pour les petits espaces',
    etapes: [
      { t: 'Trois images et une question', x: 'La fourmi, la file, la pièce entière : envoyez ces trois photos sur WhatsApp. Nous vous demandons depuis quand le logement était inoccupé et s’il y a des plantes. Le devis est gratuit, et le tarif d’un appartement débute à **120 € TTC** ([voir ce qui fait varier le prix](/tarifs/fourmis)).' },
      { t: 'L’enquête, du balcon au parquet', x: 'Le technicien confirme l’espèce, puis remonte la file. Il soulève les pots, éclaire les lames, retire la plinthe d’un meuble de cuisine si nécessaire. Dans vingt mètres carrés, chaque objet déplacé est remis à sa place. À l’étage, il ouvre aussi la fenêtre et regarde dehors, sous l’appui, là où l’eau de pluie s’attarde et où la peinture cloque.' },
      { t: 'Le traitement, au millimètre', x: 'Les points de **gel appât professionnel** sont déposés dans les fentes, sous les rebords et près des tuyaux, selon l’espèce rencontrée. Les ouvrières s’en chargent et nourrissent la reine. Un nid visible, dans un bac ou une boiserie, est traité directement. Nos intervenants possèdent le **Certibiocide**.' },
      { t: 'La fermeture et la suite', x: 'Joint, rosace, bas de porte-fenêtre : nous colmatons ce qui peut l’être et vous signalons le reste. L’accalmie arrive en général sous **48 h**. Un second passage est prévu si besoin. L’attestation et la **garantie d’un an** complètent l’intervention.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Paris 12e (75012) : cinq scènes types de la vie d’appartement',
    cas: [
      { t: 'Scène type : le retour de vacances', x: 'La porte s’ouvre sur une file continue entre la fenêtre et un pot de miel mal vissé. Le premier réflexe serait l’éponge. Nous préférons que la file reste en place quelques heures : elle désigne l’entrée, une fente sous le bois de la fenêtre, où le gel peut être posé. Les denrées touchées partent à la poubelle, les autres en bocal.' },
      { t: 'Scène type : le studio et son figuier', x: 'Un arbuste intérieur, une soucoupe toujours humide, des fourmis qui montent et descendent le tronc. La colonie vit dans la terre. Le pot est isolé, le traitement se limite à lui, puis il reprend sa place. Aucun placard n’a besoin d’être vidé pour cela, ni aucun meuble déplacé.' },
      { t: 'Scène type : la fenêtre sur cour qui gonfle', x: 'Le battant ferme mal depuis l’hiver et une grosse fourmi noire sort du dormant. Sous la peinture, le bois s’effrite. Après le traitement des galeries, le propriétaire est invité à faire remplacer la traverse et à revoir l’écoulement de l’eau.' },
      { t: 'Scène type : la péniche et sa table de pont', x: 'À quai, une péniche habitée accueille des jardinières et des repas en plein air. Les fourmis rejoignent la cuisine par un passage de câble. Nous inspectons les bois exposés, plaçons l’appât à l’abri de l’eau et rebouchons le passage.' },
      { t: 'Scène type : l’hôtel à l’heure du buffet', x: 'Une ligne d’ouvrières sort d’un joint de carrelage au moment où arrivent les confitures. Le personnel décale le meuble et protège les aliments. L’intervention a lieu une fois la salle libérée, avec un appât invisible pour les clients.' },
    ],
  },
  quiPaie: {
    titre: 'Studio loué, logement familial ou copropriété du 12e : qui prend en charge le traitement des fourmis ?',
    paras: [
      'Dans le 12e, **64,2 %** des ménages sont locataires. L’article 6 de la loi du 6 juillet 1989 leur garantit un logement décent, exempt d’espèces nuisibles et de parasites. Concrètement, dès que vous constatez une colonie, envoyez au propriétaire ou à l’agence un message daté avec la photo et le nom de la pièce. Gardez-en une copie.',
      'La cause oriente ensuite la discussion. Une fenêtre pourrie, une fuite ancienne ou une présence antérieure au bail plaident pour une prise en charge par le bailleur. Un bac à fleurs que vous avez rapporté colonisé, nettement moins. Si le ton monte, l’ADIL de Paris donne une information juridique gratuite, et le conciliateur de justice peut réunir les deux parties.',
      'Une cour, un jardin commun ou une gaine relèvent de la copropriété. Le syndic commande alors l’intervention, dont le coût peut entrer dans les charges récupérables auprès des locataires. Demandez que la question soit portée à la connaissance du conseil syndical : un occupant qui se tait retarde le traitement de tous les autres. Vous trouverez d’autres exemples dans notre article [nuisibles, location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je reviens de vacances et ma cuisine du 12e est pleine de fourmis : que faire en premier ?', a: 'Retirez la nourriture qui les attire, mais laissez la file visible. Prenez une photo de l’endroit où elle sort, puis appelez-nous. Si vous lavez tout immédiatement, la colonie reste en place et nous perdons un indice précieux. Une fois le passage repéré et marqué, vous pouvez nettoyer le reste de la cuisine normalement.' },
    { q: 'La coulée verte passe près de ma fenêtre : les fourmis peuvent-elles entrer par là ?', a: 'Elles peuvent emprunter une branche ou une plante qui touche la façade, rien de plus mystérieux. Si aucun végétal ne relie la promenade à votre fenêtre, regardez plutôt vos propres bacs, le joint du battant et la cour.' },
    { q: 'Quel budget prévoir pour un studio envahi de fourmis à Paris 12e ?', a: 'À partir de **120 € TTC**. L’espèce, l’accès au nid et le nombre de logements touchés peuvent modifier le devis, qui reste gratuit. La surface seule compte moins qu’on ne le croit, puisque nous traitons des passages et non des mètres carrés. Trois photos envoyées sur WhatsApp suffisent pour commencer.' },
    { q: 'Mon parquet ancien laisse sortir des fourmis entre deux lames : faut-il le démonter ?', a: 'Pas pour une simple fourmi noire. Le gel est placé au bord de l’ouverture et les ouvrières l’emportent sous les lames. Un démontage partiel ne se discute que si le bois est mou, creusé ou mouillé, et relève alors d’un artisan.' },
    { q: 'J’ai un balcon très fleuri à Picpus : dois-je jeter mes plantes ?', a: 'Non. Nous repérons d’abord le bac concerné. Selon la plante, on traite la terre ou on la remplace, puis on surélève le pot. Les autres jardinières peuvent rester, à condition de surveiller les soucoupes et le dessous.' },
    { q: 'Les fourmis du bois de Vincennes s’installent-elles dans les appartements du Bel-Air ?', a: 'Les fourmis du bois trouvent sur place tout ce qu’il leur faut. Dans un appartement, la source est en règle générale à quelques mètres : jardinière, cour, boiserie ou conduit. C’est ce périmètre que nous inspectons.' },
    { q: 'Je loue mon deux-pièces près de la gare de Lyon à des voyageurs : comment gérer des fourmis entre deux arrivées ?', a: 'Bloquez un créneau sans occupant, même court, et retirez les denrées laissées par les hôtes. Le gel est posé hors de vue. Demandez aux voyageurs suivants de ne pas nettoyer les points signalés ni vaporiser d’insecticide.' },
    { q: 'La fourmi pharaon peut-elle passer d’un appartement à un autre dans une résidence de Bercy ?', a: 'Oui, les conduits et les cloisons d’un immeuble chauffé lui offrent un chemin intérieur. Si l’identification la confirme, prévenez le syndic par écrit. Le même appât doit être posé chez tous les occupants concernés pour toucher l’ensemble de la colonie.' },
    { q: 'Un stand du marché d’Aligre peut-il demander un passage contre les fourmis ?', a: 'Oui, en dehors des heures de vente et une fois les produits rangés. Nous regardons le sol, le bas du comptoir et la réserve. Une attestation est remise, à conserver avec les documents d’hygiène exigés des commerces alimentaires.' },
    { q: 'La péniche où j’habite dans le 12e a des fourmis sur le pont : peut-on les traiter ?', a: 'Oui. Des plantes, un cordage ou une passerelle peuvent les amener à bord, et le traitement suit le même principe que dans un appartement. Nous vérifions en plus les bois humides, car la charpentière les apprécie. Envoyez une photo du pont et de la cuisine pour recevoir un devis.' },
    { q: 'Des fourmis jaunes dans la salle de bains en plein hiver : l’espèce est-elle certaine ?', a: 'Non, mais la saison et la couleur orientent fortement vers la pharaon. Seule une observation de près le confirme. Collez une ouvrière sur un ruban adhésif transparent, photographiez-la à la lumière du jour et envoyez-nous l’image.' },
    { q: 'Assurez-vous les urgences fourmis le soir dans le 12e ?', a: 'Oui, notre téléphone, le **07 68 07 72 19**, répond en soirée et le week-end. Le créneau dépend du planning. Signalez dès l’appel la présence d’un nourrisson, de fourmis ailées ou de sciure sous une boiserie.' },
    { q: 'Mon syndic doit-il traiter la cour si les fourmis y restent ?', a: 'Rien ne presse tant qu’elles restent dehors. L’université du Kentucky rappelle leur utilité dans la terre. Une demande devient pertinente quand elles pénètrent dans une loge, un commerce ou un logement, et le syndic peut alors commander un traitement limité à ce point.' },
    { q: 'Pourquoi le spray insecticide semble-t-il marcher deux jours, puis plus du tout ?', a: 'Il tue les ouvrières que vous voyez. La reine, elle, n’a pas bougé et continue de pondre, si bien que d’autres prennent la relève. L’université de Californie conseille pour cette raison les appâts, que les fourmis rapportent au nid.' },
    { q: 'Puis-je dormir dans la pièce où le gel a été posé ?', a: 'Oui, le gel reste dans des fentes ou des recoins et ne se disperse pas dans l’air. Dans un studio, le technicien vous montre les emplacements avant de partir. Évitez seulement d’y passer l’éponge ou l’aspirateur.' },
    { q: 'Comment reconnaître une reine tombée sur mon rebord de fenêtre ?', a: 'Elle est nettement plus grosse que les ouvrières, avec un abdomen développé et parfois des ailes. Une seule reine égarée ne signifie pas que votre logement est colonisé. Vérifiez tout de même le bois de la fenêtre et cherchez un peu de sciure au sol. Gardez-la dans un bocal et comparez-la avec notre guide des [espèces de fourmis](/fourmis).' },
    { q: 'Quel est le rôle du colmatage si la colonie est déjà morte ?', a: 'Empêcher la suivante de prendre le même chemin. L’université du Kentucky recommande de fermer les seuils, les fenêtres et les passages de tuyaux ou de câbles. Un cordon de joint coûte peu et sert aussi contre les courants d’air.' },
    { q: 'Que couvre la garantie d’un an dans un appartement du 12e ?', a: 'Les zones traitées, pour l’espèce traitée. Si elle y réapparaît au cours des douze mois, contactez-nous avec une photo et nous revenons. Une fourmi différente ou une autre pièce appelle un nouveau diagnostic. Gardez l’attestation avec votre bail ou vos papiers de copropriété : elle rappelle la date de départ de la garantie.' },
    { q: 'Proposez-vous ce traitement dans les villes situées de l’autre côté du périphérique et du bois ?', a: 'Oui : [Saint-Mandé](/fourmis/saint-mande), [Charenton-le-Pont](/fourmis/charenton-le-pont), [Vincennes](/fourmis/vincennes) et [Saint-Maurice](/fourmis/saint-maurice), où se trouve notre base. Les arrondissements voisins, 4e, 11e, 13e et 20e, sont également desservis.' },
    { q: 'Je ne sais pas si ce sont des fourmis : à qui montrer l’insecte ?', a: 'À nous, tout simplement, par WhatsApp. Vous pouvez aussi essayer notre [aide à l’identification](/identifier-nuisible), qui compare les insectes de la maison. Une photo nette sur une feuille blanche évite bien des hésitations.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_P12,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Paris 12e (75012) : le résumé à lire debout dans la cuisine',
      points: [
        '**Maintenant** : couvrez la nourriture, photographiez la file, ne vaporisez rien.',
        '**Dans dix minutes** : regardez sous les pots, au bas des fenêtres et autour des tuyaux.',
        '**Le prix** : dès 120 € TTC pour un appartement, devis gratuit sur photo.',
        '**Le traitement** : un gel appât professionnel qui passe des ouvrières à la reine.',
        '**L’effet** : visible en général sous 48 h, puis la colonie s’éteint peu à peu.',
        '**La garantie** : un an sur les zones traitées, avec une attestation.',
        '**Le contact** : 07 68 07 72 19 ou WhatsApp, tous les jours.',
      ],
    },
    barometre: 'Chaque nombre de cette page renvoie à une source publique, universitaire ou encyclopédique, listée en fin de lecture. Ceux de l’Insee décrivent les logements du 12e et non leurs fourmis. Envie d’en savoir plus sur la vie d’une colonie ? Lisez [tout savoir sur les fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Le déroulé général, valable pour toute l’Île-de-France, est expliqué sur la page [notre service contre les fourmis](/services/fourmis).',
    methodes: {
      titre: 'Balcon, parquet, tuyaux, cour : quatre points de départ, un traitement anti-fourmis pour chacun',
      intro: 'Nous ne traitons pas « un appartement du 12e », nous traitons l’endroit d’où part la file. La nuance change tout.',
      items: [
        { t: 'Départ d’une jardinière', x: 'Le bac est écarté du mur et sondé. La terre est traitée ou remplacée, et le seuil de la porte-fenêtre reçoit un joint neuf si le jour est visible.' },
        { t: 'Départ d’un parquet ou d’une plinthe', x: 'Des gouttes très fines sont glissées au bord du passage, sans tacher le bois. Les lames restent en place, sauf si l’humidité les a déjà abîmées.' },
        { t: 'Départ d’un conduit', x: 'L’appât se pose autour des arrivées d’eau, à la cuisine et dans la salle de bains. Si la pharaon est confirmée, les logements voisins entrent dans le plan.' },
        { t: 'Départ d’une cour ou d’un jardin', x: 'Avec l’accord de la copropriété, le nid accessible est traité localement. Le reste du sol n’est pas aspergé, car cela n’apporterait rien.' },
        { t: 'Et les diffuseurs automatiques ?', x: 'Nous les déconseillons, surtout dans un studio. D’après l’université du Kentucky, leur brouillard n’atteint pas les insectes cachés, et vos surfaces de cuisine le reçoivent en plein.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler notre société de désinsectisation pour des fourmis dans le 12e',
      items: [
        { t: 'Un travail à l’échelle du logement', x: 'Peu de produit, bien placé : c’est la bonne manière de faire dans deux pièces où l’on dort, cuisine et travaille.' },
        { t: 'Un regard de jardinier autant que de technicien', x: 'Nous savons inspecter une plante sans la condamner.' },
        { t: 'Un voisinage réel', x: 'Saint-Maurice et le 12e se partagent les abords du bois de Vincennes.' },
        { t: 'Une parole franche', x: 'Une éclaireuse isolée ne justifie pas un traitement, et nous vous le disons.' },
        { t: 'Des compétences attestées', x: 'Le **Certibiocide** est exigé pour l’emploi des biocides professionnels, et nos techniciens le détiennent.' },
        { t: 'Une venue discrète', x: 'Sur demande, le véhicule ne porte aucun marquage.' },
      ],
    },
    attente: {
      titre: 'Fourmis dans votre appartement du 12e : quoi faire d’ici notre passage',
      faire: [
        'Isolez les **plantes** du mur et des rideaux.',
        'Glissez **farine, sucre et fruits secs** dans des bocaux.',
        'Marquez au **papier adhésif** l’endroit où la file disparaît.',
        'Séchez les **appuis de fenêtre** et les soucoupes.',
        'Laissez les **clés** à un proche si vous repartez.',
      ],
      eviter: [
        'Verser de la **javel** entre les lames du parquet.',
        'Rempoter une **plante infestée** dans la baignoire.',
        'Aspirer toute la **colonne** juste avant le diagnostic.',
        'Coller du **ruban** sur la fente pour les bloquer.',
        'Laisser la **gamelle** du chat pleine toute la nuit.',
      ],
      note: 'Besoin d’idées pour tenir la cuisine propre d’ici là ? Notre article sur les [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous y aide.',
    },
    tarifsIntro: 'Un studio ou un deux-pièces du 12e se traite à partir de 120 € TTC. Nous établissons un devis gratuit lorsque la source se trouve dans une cour, une boiserie abîmée, un commerce ou plusieurs logements à la fois.',
    garantie: {
      titre: 'Fourmis revenues après traitement à Paris 12e : comment fonctionne la garantie d’un an',
      paras: [
        'Notez la date, prenez une photo et téléphonez. Si l’espèce traitée est de retour dans une zone couverte, nous intervenons de nouveau au titre de la garantie. Le technicien vérifie d’abord si un point de gel a été nettoyé ou si une nouvelle ouverture est apparue.',
        'Une plante rapportée du marché, une fenêtre remplacée, une fuite chez le voisin du dessus : la vie d’un immeuble continue après notre visite. En nous racontant ces changements, vous nous aidez à trouver la cause et à adapter le traitement.',
      ],
    },
    pros: {
      titre: 'Hôtels, marchés, bureaux : le traitement des fourmis chez les professionnels de Paris 12e',
      intro: 'L’arrondissement compte **77 hôtels et 5 640 chambres** selon l’Insee, sans parler de ses cafés et de ses commerces alimentaires. Le sucre n’y manque pas, et une file aperçue par un client fait toujours mauvais effet.',
      items: [
        { t: 'Hôtels', x: 'Le buffet, les plateaux et les minibars passent avant les couloirs. La chambre signalée est contrôlée avec les deux qui la touchent.' },
        { t: 'Pâtisseries, cafés et restaurants', x: 'Nous venons hors service, éloignons l’appât des préparations et remettons l’attestation utile au regard du règlement (CE) 852/2004.' },
        { t: 'Bureaux et locaux de formation', x: 'Une machine à café et un distributeur attirent vite une file. Les points de gel sont signalés à l’équipe de ménage pour ne pas être essuyés.' },
        { t: 'Copropriétés', x: 'Cour, jardin commun, caves : un seul interlocuteur, les occupants informés par affichage, et une intervention limitée aux lieux où les fourmis posent un réel problème.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes de citadin pour tenir les fourmis à distance dans le 12e',
      items: [
        { t: 'Avant de partir', x: 'Videz la poubelle, la corbeille de fruits et la gamelle, puis passez un chiffon humide sur le plan de travail.' },
        { t: 'Au retour du marché', x: 'Secouez les bouquets et regardez sous les barquettes avant de tout poser dans la cuisine.' },
        { t: 'Sur le balcon', x: 'Décollez les bacs du mur et taillez ce qui touche la fenêtre.' },
        { t: 'Aux fenêtres', x: 'Grattez, séchez et repeignez les appuis en bois abîmés, puis changez les joints écrasés. Un battant qui ferme bien laisse moins de place à l’eau comme aux éclaireuses.' },
        { t: 'Sous l’évier', x: 'Fermez l’espace autour des tuyaux et réparez la moindre fuite : le bois du meuble restera sain, et la charpentière ira voir ailleurs.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Paris 12e (75012) : parlez-nous, même un dimanche soir',
      paras: [
        'Certaines situations ne supportent pas l’attente : une file dans un lit d’enfant, des ailées qui sortent d’une plinthe, un buffet d’hôtel envahi. Pour une **urgence** de ce type, composez le **07 68 07 72 19**, y compris en soirée ou le week-end.',
        'Pour se débarrasser des fourmis durablement, il faut parfois accepter de voir encore quelques ouvrières pendant que le gel travaille. Notre **exterminateur** vous explique ce qui est normal, ce qui ne l’est pas et à quel moment nous rappeler. L’élimination de la colonie se joue dans ces jours de patience.',
      ],
    },
    mairieNote: 'Dans un square, un jardin public ou au bois de Vincennes, les fourmis font partie du décor et relèvent des services de la Ville de Paris. Dans une copropriété du 12e, adressez-vous au syndic ; dans un logement loué, au propriétaire.',
  },
}

export default fiche
