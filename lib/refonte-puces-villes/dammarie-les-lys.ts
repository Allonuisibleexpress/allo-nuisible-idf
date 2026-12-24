// Puces à Dammarie-les-Lys, refonte du 24/12/2026. Angle : l’échec d’un premier nettoyage, pourquoi elles reviennent et ce que change un traitement complet.
// Faits sur la ville : geo.api.gouv.fr (77152), Insee RP 2023 (types de logements, périodes d’achèvement, statut, HLM, ancienneté d’emménagement,
// hôtel) et article Wikipédia (quartiers de la Justice, de Farcy, de la Plaine-du-Lys et de la Croix-Saint-Jacques, hameau de Vosves, abbaye du Lys,
// Seine en bordure nord-ouest, massif de Fontainebleau, 31,16 % de forêts en 2018, communes proches). Melun est limitrophe et a sa page puces.
// Le « compte sur 100 puces » est un calcul indicatif à partir de la répartition des stades (WIKI_FLEA) et des taux d’aspiration (WIKI_FELIS).
// Écartés : entreprises et usines nommées, vide-ordures et parkings supposés, orthographe ancienne, photo des voies (crédit douteux).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77152', 'Dammarie-les-Lys')
const WIKI_VILLE = wiki('Dammarie-les-Lys', 'quartiers, hameau de Vosves, abbaye du Lys, Seine, massif de Fontainebleau, occupation des sols, communes proches')
const INSEE_DAMMARIE = { label: 'Insee, dossier complet, Dammarie-les-Lys (77152) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77152' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Samedi, vous avez tout lavé, aspiré, secoué. Dimanche, plus rien. Et quinze jours après, elles sautent de nouveau sur vos chaussettes. Si ce scénario se joue chez vous, à Dammarie-les-Lys, son explication est simple : un grand ménage frappe les puces que l’on voit, pas celles qui se préparent. Voyons ce qui a manqué au premier essai, et ce qu’un traitement complet change au second.',
  societe: {
    titre: 'Société de désinsectisation à Dammarie-les-Lys (77190) : reprendre un nettoyage qui n’a pas suffi contre les puces',
    paras: [
      'Votre effort n’a pas été inutile, autant commencer par là. L’aspirateur a emporté des œufs, la machine a vidé les plaids, et la population a reculé. Seulement, elle a reculé dans une proportion que personne ne peut voir. Les puces adultes, celles qui piquent, n’en forment que 5 % environ. Quand elles disparaissent, on crie victoire devant la vitrine alors que l’arrière-boutique tourne encore.',
      'Notre **société de désinsectisation** peut très bien intervenir en deuxième position, après un week-end de lessives, une bombe ou une promesse lue sur une étiquette. Cela change notre première question. Au lieu de demander « où sont-elles ? », nous demandons « qu’avez-vous déjà fait, quand, et dans quelles pièces ? ». Les réponses dessinent en creux les endroits restés intacts.',
      'La ville réunit **6 675 appartements** et **3 582 maisons** (Insee, 2023) : deux façons bien différentes de rater un angle mort. Nos techniciens, certifiés **Certibiocide**, viennent de Saint-Maurice chaque jour de la semaine et en soirée. Si vos boutons s’alignent plutôt sur le dos après la nuit, comparez avec les [punaises de lit à Dammarie-les-Lys](/punaises-de-lit/dammarie-les-lys) avant de relancer une lessive : l’adversaire n’est peut-être pas celui que vous croyez.',
    ],
  },
  chiffres: [
    { valeur: '15 à 27 %', texte: 'des larves, voilà tout ce que l’aspirateur retire d’une moquette, contre 90 % environ des œufs. Le premier nettoyage bute d’abord sur cet écart.', source: WIKI_FELIS },
    { valeur: '2 semaines', texte: 'environ : la période pendant laquelle des adultes continuent d’émerger, même après un traitement comportant un régulateur de croissance. Un retour de puces au dixième jour n’est pas toujours un échec.', source: UC_IPM_PUCES },
    { valeur: '64,7 %', texte: 'des logements dammariens sont des appartements (Insee, 2023). On y nettoie son propre sol sans rien savoir de celui du palier.', source: INSEE_DAMMARIE },
    { valeur: '4 558 ménages', texte: 'occupent leur logement depuis dix ans ou plus, soit 46,6 % (Insee, 2023). Dix ans de meubles qui n’ont pas bougé, ce sont aussi dix ans de recoins que l’aspirateur contourne.', source: INSEE_DAMMARIE },
  ],
  quartiers: {
    titre: 'Puces à Dammarie-les-Lys : dans chaque secteur, l’endroit que le ménage a oublié',
    intro: 'Un nettoyage échoue rarement au milieu du salon. Il échoue sur un bord, une marche, un dessous de meuble. Selon l’endroit où l’on habite, l’oubli typique n’est pas le même : en voici cinq, à vérifier chez vous avant de tout recommencer.',
    zones: [
      {
        nom: 'Le centre et la Visitation : sous la dernière lame du plancher',
        texte: 'L’église Notre-Dame-de-la-Visitation signale le bourg. Sur la commune, 745 résidences principales ont été achevées avant 1946 (Insee). Quand le plancher est d’époque, la serpillière glisse au-dessus des fentes et y pousse parfois ce qu’elle devrait enlever. L’oubli typique : le joint entre la dernière lame et la plinthe, là où la poussière forme un cordon gris. Un suceur étroit y fait mieux qu’un seau d’eau.',
        photo: photoVille('dammarie-les-lys', 'eglise-visitation.jpg', 'Le clocher de pierre et le long toit de tuiles de l’église Notre-Dame-de-la-Visitation à Dammarie-les-Lys, sous un ciel bleu', 'L’**église de la Visitation** : dans les maisons anciennes, un lavage à grande eau laisse les fentes du plancher hors d’atteinte.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_%C3%A9glise.jpg'),
      },
      {
        nom: 'L’abbaye et la Plaine-du-Lys : la pièce que l’on a sautée',
        texte: 'Les ruines de l’abbaye voisinent avec les immeubles de la Plaine-du-Lys. En appartement, la tentation est de s’en tenir à la pièce où l’on se fait piquer. C’est oublier que le chat dort dans la chambre du fond et que le panier a séjourné dans l’entrée. L’oubli typique : la pièce « où il n’y a rien ». Avant d’incriminer les voisins, faites-y le test des chaussettes blanches.',
        photo: photoVille('dammarie-les-lys', 'abbaye-parterres.jpg', 'Un parterre de buis taillé en motifs géométriques devant les hauts murs en ruine de l’abbaye du Lys, à Dammarie-les-Lys', 'Les **buis de l’abbaye du Lys** : comme dans un labyrinthe, il suffit d’une allée oubliée pour que les puces retrouvent leur chemin.', 'Remi Mathis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Abbaye_Notre-Dame_du_Lys_from_gardens.jpg'),
      },
      {
        nom: 'Autour des Bouillants : le garage et l’escalier du pavillon',
        texte: 'Pavillons et petites copropriétés entourent le château des Bouillants. Dans une maison à étage, on lessive le séjour, on fait les chambres, on remet le chien au garage « en attendant ». L’oubli typique : ce garage, justement, et les contremarches moquettées de l’escalier. Le chien redescend chaque soir sur son vieux tapis, puis remonte chaque matin. Le nettoyage des étages ne pouvait pas tenir.',
        photo: photoVille('dammarie-les-lys', 'bouillants.jpg', 'Le château des Bouillants à Dammarie-les-Lys, façades claires à volets autour d’une cour pavée et d’un massif rond', 'La cour du **château des Bouillants** : dans les pavillons alentour, pensez au garage où le chien attend la fin du ménage.', 'Lys77190', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:2007_CHATEAU_DES_BOUILLANTS_(6).jpg'),
      },
      {
        nom: 'Vosves et les bords de Seine : l’animal jamais soigné',
        texte: 'Le hameau de Vosves a sa gare et la Seine toute proche, qui borde la commune au nord-ouest. On y sort le chien sur le chemin de halage, on rentre, on passe l’aspirateur. L’oubli typique n’est pas un lieu, c’est lui. Tant que l’animal n’a pas été vu par le vétérinaire, il continue de disséminer des œufs sur un sol propre, au rythme de 25 par jour et par femelle.',
        photo: photoVille('dammarie-les-lys', 'seine-halage.jpg', 'Un étroit chemin de terre couvert de feuilles le long de la Seine à Dammarie-les-Lys, avec des arbres jaunis par l’automne', 'Le **chemin de halage** en automne : un sol nettoyé ne le reste pas si le chien qui s’y promène n’est pas protégé.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Chemin_de_halage_de_la_Seine_%C3%A0_Dammarie-les-Lys_en_amont_de_la_station_de_RER_Vosves._Tron%C3%A7on_%C3%A9troit.jpg'),
      },
      {
        nom: 'Vers le massif de Fontainebleau : l’abri au fond du terrain',
        texte: 'Les forêts occupaient 31,16 % du territoire communal en 2018 (Wikipédia), et le massif de Fontainebleau s’étend au sud. Rongeurs et animaux sauvages peuvent transporter des puces, note le NPIC. L’oubli typique est dehors : une cabane, un tas de couvertures, un nid sous les planches. On peut traiter une maison entière et voir le problème revenir par là. Des traces de rats ? Consultez la [dératisation à Dammarie-les-Lys](/deratisation/dammarie-les-lys).',
        photo: photoVille('dammarie-les-lys', 'massif-vieux-arbres.jpg', 'De très vieux arbres aux troncs serrés, dans le massif de Fontainebleau', 'De **vieux arbres du massif de Fontainebleau** : près de la forêt, l’abri de jardin fait partie de ce qu’il faut inspecter.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bouquet_des_Longues_Vall%C3%A9es_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ce que votre ménage a enlevé, ce qu’il a laissé : les puces de Dammarie-les-Lys, stade par stade',
    intro: 'Pour comprendre un retour, il faut regarder l’insecte à chaque âge et se demander, à chaque fois : le chiffon, l’eau et l’aspirateur peuvent-ils quelque chose contre lui ?',
    items: [
      {
        nom: 'L’adulte : facile à chasser, vite remplacé',
        texte: 'Brun, luisant, plat comme une graine de lin posée sur la tranche, de 1 à 3 mm. On l’aspire, on l’écrase, on le noie : c’est lui que le nettoyage élimine le mieux. Mais son départ ne prouve rien. D’autres mûrissent au ras du sol, et la première qui sort n’a besoin que d’un hôte pour relancer la ponte. Voilà pourquoi un appartement peut sembler guéri pendant dix jours.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : la seule que vous voyez, et la moins représentative de ce qui reste après le ménage.' },
      },
      {
        nom: 'La larve : elle s’accroche',
        texte: 'Mince, pâle, poilue si on la regarde de près, elle se faufile à la base des fibres. L’embout de l’aspirateur passe dessus et la manque plus de sept fois sur dix. Laver le sol ne l’atteint pas dans une moquette. C’est sur elle que mise un **régulateur de croissance** : il ne la chasse pas, il l’empêche de devenir adulte.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : les brosses passent, elle reste. C’est le stade qu’un nettoyage seul maîtrise le moins bien.' },
      },
      {
        nom: 'Le cocon : il attend que l’orage passe',
        texte: 'Tissé, collant, couvert de débris, il fait corps avec la moquette ou la plinthe. Ni la mousse, ni le parfum du détergent ne dérangent l’insecte à l’intérieur. Une présence, elle, le réveille. Vous rentrez du week-end, vous marchez, vous vous asseyez par terre pour jouer : les adultes sortent, et l’on conclut à tort que les puces « sont revenues ». Elles n’étaient pas parties.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** sur une plinthe : le stade qui explique bien des « retours » après un grand nettoyage.' },
      },
      {
        nom: 'La piqûre : l’horloge du retour',
        texte: 'Les boutons sur les chevilles vous renseignent sur le temps écoulé. Notez leur date et celle du grand ménage. S’ils reprennent au bout d’une à trois semaines, pensez aux cocons. S’ils n’ont jamais cessé, une zone entière a été oubliée, ou l’animal n’est pas soigné. En cas de forte réaction, l’avis d’un médecin ou d’un pharmacien passe avant l’enquête.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : leur date de reprise, comparée à celle du ménage, aide à comprendre ce qui a échoué.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les puces reviennent après un grand nettoyage : le compte refait à Dammarie-les-Lys',
    paras: [
      'Prenez cent puces, tous âges confondus, dans une chambre moquettée. D’après la répartition admise, cela donne à peu près 50 œufs, 35 larves, 10 cocons et 5 adultes. Passez l’aspirateur avec application. Quarante-cinq œufs s’en vont, ainsi que cinq à neuf larves. Supposons même que les cinq adultes y passent. Il reste **cinq œufs, plus de vingt-cinq larves et une dizaine de cocons**. La chambre paraît impeccable, et il y demeure une quarantaine d’insectes en devenir. Ce calcul est indicatif, chaque logement a ses propres proportions, mais il explique mieux que tout reproche pourquoi le samedi de ménage n’a pas tenu.',
      'Ajoutez le temps. Selon la chaleur et l’humidité, un cycle complet dure de 12 à 174 jours. Un nettoyage, lui, dure un après-midi. Les survivantes ne sortent pas ensemble : une vague apparaît au bout de deux semaines, une autre plus tard, et chacune donne l’impression d’une nouvelle invasion. On relave, on se décourage, on accuse le chat, puis la voisine. En réalité, on assiste aux arrivées successives d’une seule et même population, celle du début.',
      'Certains moyens font même perdre du terrain. Le fumigène en est l’exemple : l’université du Kentucky ne le recommande pas contre les puces. La bombe vaporisée au centre du tapis tue ce qu’elle touche et ignore le reste. Quant à la pièce condamnée « pour les affamer », elle devient une réserve : au frais, une puce formée peut patienter jusqu’à douze mois. Dans tous ces cas, on a dépensé de l’argent ou de l’énergie sans modifier l’équilibre du cycle.',
      'Un **traitement complet** répond à ces trois faiblesses d’un coup. Il couvre toutes les pièces concernées au cours de la même visite, au lieu de courir derrière les piqûres. Il laisse sur les sols de quoi atteindre les adultes tardifs et bloquer les larves, donc il agit encore quand vous avez rangé l’aspirateur. Il se coordonne avec le vétérinaire, afin que l’animal cesse d’alimenter le stock. Votre ménage ne disparaît pas du tableau pour autant : il passe du rôle principal au rôle de préparation, puis d’entretien, et là, il devient redoutable.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Dammarie-les-Lys (77190) : quatre étapes pour un second essai réussi',
    etapes: [
      { t: 'Le bilan du premier essai', x: 'Racontez-nous tout, même les tentatives dont vous n’êtes pas fier : produits employés, pièces nettoyées, tapis jetés, date des dernières piqûres. Gardez les emballages, le technicien doit savoir ce qui a été appliqué. Des photos suffisent pour un devis gratuit, **dès 120 € TTC en appartement**.' },
      { t: 'La carte des oublis', x: 'Sur place, nous allons d’abord là où le ménage n’est pas passé : bords de moquette, dessous de meubles lourds, marches, placards, garage, panier de secours. Adultes, larves ou cocons confirment la piste. Si rien n’indique des puces, nous remettons le diagnostic en question au lieu de traiter par habitude.' },
      { t: 'L’application, tout d’une traite', x: 'Insecticide professionnel et régulateur de croissance sont appliqués dans l’ensemble des zones retenues, puis la vapeur sèche s’occupe des tissus qui la tolèrent. Vous, vos enfants et vos animaux sortez pendant ce temps. L’objectif est simple : ne laisser aucune pièce infestée qui repeuplerait les autres.' },
      { t: 'Le nouveau rôle de l’aspirateur', x: 'Les jours suivants, passez-le quotidiennement ou un jour sur deux, sans laver les bords traités. Des puces isolées restent possibles pendant deux semaines. Cette fois, elles naissent dans un environnement qui leur est hostile. Un nouveau passage se décide si besoin, et une attestation vous est remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Dammarie-les-Lys (77190) : cinq ménages types qui n’ont pas suffi',
    cas: [
      { t: '« J’ai tout lavé à la javel »', x: 'Cas type d’un rez-de-chaussée carrelé. L’odeur est partie, les puces aussi, pendant neuf jours. La javel n’a jamais atteint le dessous du canapé ni le coussin du chien. Et mélangée à d’autres produits, elle peut dégager des vapeurs irritantes. On aère, on soigne le chien, puis on traite les tissus et les contours.' },
      { t: '« J’ai jeté le tapis et le panier »', x: 'Situation imaginée : le sacrifice semblait logique. Mais le tapis roulé a traversé tout l’appartement sans emballage, et des œufs sont tombés en route. Le couloir, épargné jusque-là, devient une zone à traiter. Avant de jeter, on emballe sur place, on ferme, on descend.' },
      { t: '« J’ai posé trois diffuseurs »', x: 'Autre exemple : la famille quitte le logement tout un après-midi, revient, aère, attend. Les puces en plein milieu de la pièce ont pu mourir ; celles qui grandissaient sous le lit coffre, non. L’**exterminateur** repart de la position des cocons, pas de celle des diffuseurs, et demande la notice pour savoir ce qui a été libéré.' },
      { t: '« Le chat a été soigné, donc c’est réglé »', x: 'Scénario type en pavillon. Le vétérinaire a fait sa part, et bien. Restent les sols, où se trouvent 95 % des puces du foyer. Pendant quelques semaines, elles se rabattent sur les chevilles. Un traitement du logement complète celui du chat, et non l’inverse.' },
      { t: '« Je nettoie, mais le voisin en a aussi »', x: 'Imaginons deux foyers d’un même palier, deux chats qui se rendent visite. Chacun nettoie de son côté, à quinze jours d’intervalle. Les puces changent simplement d’adresse. Il faut se parler, prévenir le gestionnaire et choisir des dates proches ; à défaut, chaque effort s’annule.' },
    ],
  },
  quiPaie: {
    titre: 'Après un premier nettoyage raté à Dammarie-les-Lys : qui finance le traitement des puces ?',
    paras: [
      'Parlons d’abord de ce que vous avez déjà dépensé : lessives, produits, sacs, parfois une literie. Conservez les tickets et les photos. Ils ne vous seront pas forcément remboursés, mais ils montrent que vous avez réagi, à quelle date, et que le problème a résisté. Dans une ville où **55,2 % des ménages sont locataires** (Insee, 2023), ce petit dossier sert plus d’une fois.',
      'Si les puces étaient là avant votre bail, le bailleur est concerné : l’article 6 de la loi du 6 juillet 1989 lui demande de fournir un logement sans nuisibles ni parasites. Cela vaut-il pour un organisme HLM, qui loge ici 3 183 ménages ? Oui, l’exigence de décence s’applique de la même façon. Si, au contraire, les puces ont suivi votre animal, le coût vous revient en principe. Entre les deux se trouvent les situations discutables, et ce sont elles qui justifient d’écrire tôt.',
      'Un nettoyage qui échoue dans plusieurs appartements à la fois doit alerter le **syndic** ou le gestionnaire : le foyer se trouve peut-être dans un espace que personne ne nettoie. La désinsectisation des parties communes entre dans la liste des charges récupérables. En cas de désaccord, prenez conseil auprès de l’ADIL avant tout geste sur le loyer. D’autres repères figurent dans [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai nettoyé tout mon logement à Dammarie-les-Lys : pourquoi les puces reviennent-elles ?', a: 'Parce que le ménage laisse derrière lui une grande partie des larves et les cocons. Les adultes qui en sortent donnent l’impression d’un retour, alors qu’il s’agit de la même infestation. Il faut agir sur ces stades et sur l’animal en même temps.' },
    { q: 'Combien de fois faut-il passer l’aspirateur pour s’en débarrasser ?', a: 'Aucun nombre de passages ne garantit le résultat à lui seul. L’université de Californie conseille d’aspirer tous les jours ou un jour sur deux, en complément d’un traitement. Insistez sur les bords et sous les meubles, puis jetez le sac dehors à chaque fois.' },
    { q: 'Mon nettoyeur vapeur ménager peut-il remplacer votre passage ?', a: 'Non. Il chauffe la surface où la buse s’attarde, pas l’ensemble du logement, et il n’apporte aucun effet durable. Mal utilisé, il détrempe la moquette. Notre vapeur sèche vient en appui de l’insecticide et du régulateur de croissance, sur des textiles choisis.' },
    { q: 'Faut-il attendre d’avoir de nouvelles piqûres pour vous appeler ?', a: 'Non, appelez dès que vous revoyez une puce après un nettoyage soigneux. Attendre donne aux jeunes stades le temps de mûrir. Le téléphone permet déjà de savoir si la situation ressemble à une fin d’infestation ou à un nouveau départ.' },
    { q: 'J’ai utilisé une bombe hier : pouvez-vous traiter aussitôt ?', a: 'Pas forcément aussitôt : signalez-le avant de fixer la date. Le technicien doit connaître le nom et la quantité du produit, et le logement doit être bien aéré. Ne rajoutez rien d’ici là : superposer des insecticides n’augmente pas leur efficacité et complique la suite.' },
    { q: 'Le prix augmente-t-il parce que j’ai déjà essayé seul ?', a: 'Non, le tarif dépend de la surface, des sols et des pièces concernées, pas de vos essais. Un appartement débute à **120 € TTC** ; une maison est chiffrée sur devis gratuit. Les détails sont sur la page [tarif d’une désinsectisation de puces](/tarifs/puces).' },
    { q: 'En appartement à la Plaine-du-Lys, les puces peuvent-elles venir du palier ?', a: 'Oui, si un animal y passe ou si un objet infesté y a été posé, mais commencez par écarter une source dans votre propre logement. Vérifiez toutes vos pièces. Si plusieurs voisins sont piqués, signalez-le ensemble au gestionnaire.' },
    { q: 'Je loue un logement HLM : dois-je prévenir le bailleur après un échec ?', a: 'Oui, et sans tarder, par un courrier ou un message dont vous gardez la copie. Décrivez ce que vous avez fait, avec les dates. Demandez-lui un contrôle, et proposez des créneaux où l’on peut entrer chez vous.' },
    { q: 'Ma maison de Farcy a un sous-sol où je ne descends jamais : faut-il l’inclure ?', a: 'Il faut au moins le regarder. Un chat, des souris ou un ancien coussin peuvent y entretenir un foyer sans que vous le sachiez. S’il est vide de tout indice, il ne sera pas traité pour le principe.' },
    { q: 'Pourquoi n’ai-je vu aucune puce pendant dix jours, puis cinq d’un coup ?', a: 'Des cocons se sont ouverts à peu de temps d’intervalle. Votre retour dans la pièce, un tapis remis en place ou une journée passée au sol peuvent les y inciter. Cinq adultes visibles signalent que d’autres stades se trouvent à proximité : c’est le moment d’inspecter.' },
    { q: 'Laver les sols à l’eau très chaude tue-t-il les œufs ?', a: 'Sur un carrelage, vous en éliminerez une partie en les emportant. Dans une moquette ou entre des lames, l’eau refroidit et n’atteint pas grand-chose. L’humidité laissée au fond n’arrange rien : les larves craignent la sécheresse, pas les recoins humides.' },
    { q: 'Le gros sel, le vinaigre ou les huiles parfumées marchent-ils ?', a: 'Ne comptez pas dessus pour venir à bout d’une infestation. Ils n’atteignent pas les cocons, peuvent tacher un sol, et certaines huiles sont dangereuses pour les chats. Réservez votre énergie à l’aspiration, au lavage à 60 °C et à la consultation du vétérinaire.' },
    { q: 'Après votre passage, quand saurai-je que c’est vraiment terminé ?', a: 'Quand les puces se raréfient, puis cessent d’apparaître, et que plus personne n’est piqué. Quelques adultes pendant deux semaines n’ont rien d’inquiétant. Si vous en voyez toujours après quatre semaines, l’université du Kentucky admet qu’un nouveau traitement puisse être nécessaire.' },
    { q: 'Je n’ai aucun animal et elles reviennent quand même : que cherchez-vous ?', a: 'L’hôte ou l’objet qui les ramène : rongeurs, chat errant dans le jardin, canapé d’occasion, ancien occupant. Tant qu’il n’est pas identifié, chaque nettoyage repart de zéro. Notre article [puces sans animal](/blog/puces-maison-sans-animal) vous aide à préparer cette recherche.' },
    { q: 'Dois-je continuer à faire dormir le chien au garage ?', a: 'Seulement si ce garage est propre, tempéré et inclus dans le plan de traitement. Sinon, il y crée un second foyer. Installez-le plutôt dans une pièce à sol dur avec une couverture lavée, et suivez le calendrier donné par le vétérinaire.' },
    { q: 'Les puces de mon logement portent-elles des maladies ?', a: 'Leur principal effet est la démangeaison. Une puce avalée peut aussi transmettre le ténia **Dipylidium caninum** au chat ou au chien, et rarement à un enfant. Un animal amaigri ou un enfant qui présente des signes inhabituels doit voir le professionnel concerné.' },
    { q: 'Pouvez-vous traiter une seule chambre pour réduire la facture ?', a: 'Nous le déconseillons si l’animal ou la famille circule ailleurs, car c’est l’erreur classique du premier essai. En revanche, une pièce sans indice et toujours fermée peut être écartée après inspection. Le périmètre se décide avec vous, sur des preuves.' },
    { q: 'Travaillez-vous aussi à Melun et dans les communes proches ?', a: 'Oui. [Melun](/puces/melun) touche Dammarie-les-Lys et dispose de sa page. Nous allons aussi à La Rochette, au Mée-sur-Seine, à Villiers-en-Bière, à Boissettes et à Vaux-le-Pénil. Pour les autres villes, partez de [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'J’ai vidé mes placards pour rien la dernière fois : faut-il recommencer ?', a: 'Pas entièrement. Dégagez le bas des placards et le bord des murs, laissez les étagères hautes tranquilles. Les puces vivent près du sol. Nous vous indiquons ce qui doit bouger, pour que l’effort porte là où il compte.' },
    { q: 'Je reçois du monde dans trois jours et elles sont revenues : est-ce une urgence ?', a: 'Oui, signalez-le comme tel. Selon les créneaux ouverts, soir et week-end compris, nous cherchons une date. Prévenez vos invités, surtout s’ils ont un animal, et ne tentez pas un nouveau nettoyage à la bombe la veille.' },
  ],
  faqComplete: true,
  sources: [
    WIKI_FLEA,
    WIKI_FELIS,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_CATFLEA,
    WIKI_DIPY,
    INSEE_DAMMARIE,
    WIKI_VILLE,
    GEO,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Dammarie-les-Lys (77190) après un échec : l’essentiel',
      points: [
        '**Ce que le ménage fait bien** : retirer des œufs, laver le linge, réduire le nombre d’adultes.',
        '**Ce qu’il ne fait pas** : venir à bout des larves et des cocons.',
        '**Le faux retour** : des adultes sortis de cocons déjà présents, une à trois semaines plus tard.',
        '**Le vrai retour** : un animal non soigné, une pièce oubliée, un rongeur, un voisinage touché.',
        '**La bonne réponse** : logement traité dans son ensemble et animal suivi par le vétérinaire.',
        '**Le prix** : dès 120 € TTC en appartement, sur devis gratuit pour une maison ([tarifs](/tarifs/puces)).',
        '**La garantie** : un an, avec un nouveau traitement si besoin.',
      ],
    },
    barometre: 'Les pourcentages d’œufs, de larves et de cocons proviennent de travaux sur l’insecte, réunis en bas de page ; ils ne décrivent pas votre moquette au grain près. Ceux de l’Insee concernent les logements dammariens. Le développement complet est raconté dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Vous vous demandez si une autre tentative seul vaut le coup ? Lisez d’abord [tout savoir sur les puces](/blog/puces-tout-savoir), puis comparez avec le contenu d’une [désinsectisation professionnelle contre les puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Dammarie-les-Lys : le nettoyage et le traitement, face à face',
      intro: 'Opposer les deux serait une erreur : l’un prépare, l’autre termine. Ce comparatif montre où s’arrête votre matériel et où commence le nôtre.',
      items: [
        { t: 'Les œufs', x: 'Votre aspirateur en retire environ neuf sur dix sur une moquette. Le régulateur de croissance s’occupe de ce qui éclot malgré tout.' },
        { t: 'Les larves', x: 'Votre brosse en laisse au moins sept sur dix ; l’insecticide et le régulateur, déposés à la base des fibres et le long des murs, les atteignent là où elles vivent.' },
        { t: 'Les cocons', x: 'Personne ne les supprime tous d’un geste. L’aspiration et les pas font sortir les adultes, et le sol traité les attend.' },
        { t: 'Les textiles', x: 'Le lave-linge règle ce qui passe à 60 °C. Pour un canapé, un matelas ou un tapis fixe, la vapeur sèche professionnelle prend la suite.' },
        { t: 'L’animal', x: 'Ni votre shampoing, ni notre matériel : le vétérinaire. C’est la pièce du puzzle dont l’absence fait échouer les deux autres.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Dammarie-les-Lys : ce qui diffère d’un deuxième essai seul',
      items: [
        { t: 'Un regard neuf', x: 'Vous connaissez trop bien votre salon pour voir ce qui y manque. Le technicien, lui, commence par le meuble que personne ne déplace.' },
        { t: 'Des produits réservés aux professionnels', x: 'Ils s’emploient avec un Certibiocide et des précautions que nous vous expliquons avant l’application.' },
        { t: 'Une action qui dure', x: 'Le traitement continue de travailler sur le sol pendant que les derniers cocons s’ouvrent.' },
        { t: 'Un prix su d’avance', x: 'Le devis gratuit vous est transmis avant la visite. Libre à vous de le comparer au total de vos achats de produits.' },
        { t: 'Un déplacement sans publicité', x: 'Demandez un véhicule banalisé si vous ne souhaitez pas informer tout l’immeuble.' },
        { t: 'Un an de recours', x: 'Contrairement à une bombe, notre intervention est garantie. Vous avez quelqu’un à rappeler.' },
      ],
    },
    attente: {
      titre: 'Avant le traitement des puces à Dammarie-les-Lys : ne pas refaire les mêmes gestes',
      faire: [
        'Rassembler les **produits déjà utilisés** pour nous les montrer.',
        'Déplacer **un meuble lourd** par pièce et aspirer dessous.',
        'Aspirer les **bords** avant le centre, l’inverse de l’habitude.',
        'Mettre le linge propre **en sac fermé**, loin du sol.',
        'Fixer la **visite chez le vétérinaire** à une date proche du traitement.',
      ],
      eviter: [
        'Relancer un **fumigène** « pour finir le travail ».',
        'Mélanger des **produits ménagers** entre eux.',
        'Condamner la **pièce la plus touchée**.',
        'Shampouiner la **moquette** juste avant notre venue : elle doit être sèche.',
        'Traîner un **tapis infesté** jusqu’au palier sans l’avoir emballé.',
      ],
      note: 'Les puces sont réapparues au retour d’un voyage, sans ménage raté ? Le mécanisme du cocon est le même, le contexte change : [puces et logement resté vide](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'À Dammarie-les-Lys, le total des essais manqués finit par peser : flacons, diffuseurs, tapis remplacé, journées perdues. Un devis gratuit vous donne un point de comparaison. Il se fonde sur la surface, la nature des sols et le nombre de pièces, du studio à la maison avec garage.',
    garantie: {
      titre: 'Puces de retour à Dammarie-les-Lys : distinguer un reliquat d’un échec',
      paras: [
        'Un **reliquat**, c’est une puce par-ci par-là, de moins en moins, durant les deux premières semaines, parfois un peu au-delà. Elle est sortie d’un cocon et va traverser un sol traité. Le bon geste consiste à continuer d’aspirer et à noter la date, rien d’autre.',
        'Un **échec**, c’est une présence qui se maintient après quatre semaines ou qui augmente. La **garantie d’un an** entre alors en jeu. Nous reprenons la liste : l’animal a-t-il bien été soigné, toutes les pièces étaient-elles ouvertes, un nouvel objet est-il entré, un rongeur circule-t-il ? Puis nous revenons si besoin. Personne ne vous demandera de recommencer votre samedi de lessive.',
      ],
    },
    pros: {
      titre: 'Gestionnaires et professionnels de Dammarie-les-Lys : quand l’entretien habituel ne vient pas à bout des puces',
      intro: 'Une équipe de ménage excellente peut nettoyer chaque matin un local où des puces éclosent chaque soir. Ce n’est pas une faute, c’est une limite. Nous prenons le relais sur devis, sans désorganiser le service d’entretien.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Plusieurs plaintes dans une cage d’escalier ? Nous cherchons le point commun : un local, un chat nourri sur place, des rongeurs, un encombrant abandonné.' },
        { t: 'Hôtel', x: 'La commune en compte un, de 47 chambres (Insee). Une chambre où les puces reviennent après deux ménages doit être retirée de la vente, inspectée et traitée.' },
        { t: 'Foyers et Ehpad', x: 'Fauteuils partagés et moquettes de circulation : le traitement s’organise secteur par secteur, avec la direction et les équipes de soin.' },
        { t: 'Commerces, bureaux, restaurants', x: 'Nous intervenons en dehors des heures d’ouverture, et remettons une attestation après le passage.' },
      ],
    },
    prevention: {
      titre: 'Que le nettoyage serve enfin à quelque chose : cinq routines anti-puces à Dammarie-les-Lys',
      items: [
        { t: 'Commencer par les bords', x: 'Le centre d’une pièce se nettoie tout seul sous les pas. Donnez au suceur étroit cinq minutes de plus chaque semaine.' },
        { t: 'Faire tourner les meubles', x: 'Un seul déplacé à chaque grand ménage. En une saison, vous aurez vu l’arrière de tout.' },
        { t: 'Sortir le sac', x: 'Un sac plein d’œufs oublié dans le placard annule le travail. Direction la poubelle extérieure, nœud serré.' },
        { t: 'Tenir la date du vétérinaire', x: 'L’animal protégé en continu ne resème pas. C’est la routine la plus rentable de la liste, et la plus oubliée.' },
        { t: 'Arrêter au premier doute', x: 'Une puce isolée se note, trois en une semaine se signalent. N’attendez pas de devoir relaver toute la maison.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Dammarie-les-Lys (77190) : le nettoyage a échoué, elles sont plus visibles qu’avant',
      paras: [
        'Vous avez passé une journée à frotter et, ce soir, vous en comptez dix sur le bas du pantalon. La colère est légitime. Résistez à l’envie de vider un aérosol : aérez, isolez les enfants dans la pièce la moins touchée, et appelez. L’**urgence** se traite au téléphone d’abord, puis sur place, tous les jours, même le dimanche.',
        'Notre numéro, **07 68 07 72 19**, fonctionne aussi pour WhatsApp. Écrivez-nous trois lignes : ce que vous avez fait, quand, ce que vous voyez maintenant. Joignez une photo du sol et, si possible, d’un insecte. Notre **exterminateur de puces** partira de votre récit, ce qui évite de répéter ce qui n’a pas marché.',
      ],
    },
    mairieNote: 'À Dammarie-les-Lys, le traitement des puces d’un logement ne relève pas de la mairie. En revanche, si un appartement loué reste infesté malgré vos courriers et présente d’autres désordres sanitaires, le service municipal compétent peut être saisi.',
  },
}

export default fiche
