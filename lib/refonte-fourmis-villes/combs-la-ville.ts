import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Combs-la-Ville, refonte du 23/12/2026. Angle : les matériaux (bois, pierre, brique, dalle, terre) et la fourmi que chacun loge.
// Faits : Insee RP 2023 (77122 : types, pièces, périodes, statut, 1 hôtel de 70 chambres), geo.api.gouv.fr, article Wikipédia
// (forêt de Sénart à l’ouest, Yerres au nord, plateau de Brie, Saint-Vincent et son clocher carré conservé, étymologie « combe »,
// dix cours d’eau, occupation des sols 2018, climat, communes limitrophes).
// Aucune commune limitrophe n’a de page fourmis : Savigny-le-Temple est citée comme non voisine directe.
// Écartés : personnalités, enseignes et centre commercial nommés, emplacement exact des photos de rue, nature des murs photographiés.
const GEO = geo('77122', 'Combs-la-Ville')
const WIKI_VILLE = wiki('Combs-la-Ville', 'situation, Yerres et affluents, forêt de Sénart, église Saint-Vincent, étymologie, occupation des sols, climat, communes limitrophes')
const INSEE_COM = { label: 'Insee, dossier complet, Combs-la-Ville (77122) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77122' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un poteau de pergola, un muret de pierre, une dalle de garage, un carré de pelouse : à Combs-la-Ville, chaque matière de la maison peut loger sa fourmi. Le bois mouillé n’abrite pas la même que le joint d’un pavé. Nous partons donc du support pour reconnaître l’espèce, puis l’appât prend le chemin du nid jusqu’à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Combs-la-Ville (77380) : bois, pierre ou béton, d’où sortent vos fourmis ?',
    paras: [
      'Posez la main à l’endroit où la file disparaît. Est-ce tiède, humide, friable, creux ? Ce geste tout simple vaut un début de diagnostic. La fourmi charpentière réclame un bois mouillé ou abîmé, la noire des jardins creuse la terre sous un abri dur, la petite fourmi des gazons vit entre les pavés, la pharaon profite de la chaleur d’un immeuble. Quatre insectes, quatre supports, et chaque fois une autre façon de conduire le **traitement**.',
      'La commune offre toute la gamme. Au recensement de 2023, elle compte **5 100 maisons**, soit 50,7 % des logements, et **4 876 appartements**. Près d’un tiers des résidences principales (32,4 %) ont cinq pièces ou davantage. Dans un grand logement, il y a plus de menuiseries, plus de seuils et plus de tuyaux à examiner. La surface ne crée pas les fourmis ; elle allonge simplement le parcours du technicien.',
      'Notre **société de désinsectisation** se déplace depuis Saint-Maurice, en semaine comme le week-end, en journée ou en soirée. À Combs-la-Ville, elle traite aussi les [nids de frelons](/destruction-nid-frelon/combs-la-ville), les [chenilles processionnaires](/chenilles-processionnaires/combs-la-ville), les [puces](/puces/combs-la-ville) et les [punaises de lit](/punaises-de-lit/combs-la-ville). Le devis est gratuit, et une photo de la fourmi sur son support suffit pour commencer.',
    ],
  },
  chiffres: [
    { valeur: '50,7 %', texte: 'des logements de Combs-la-Ville sont des maisons, soit 5 100 sur 10 062. Charpente, seuil, dalle, muret : une maison réunit à elle seule les supports de trois espèces sur quatre.', source: INSEE_COM },
    { valeur: '44,1 %', texte: 'des résidences principales construites avant 2021 ont été achevées de 1971 à 1990. Leurs bois extérieurs et leurs joints ont donc plus de trente ans, un âge où un contrôle annuel se justifie.', source: INSEE_COM },
    { valeur: '19 mm environ', texte: 'c’est la taille d’une reine de fourmi charpentière, la plus grande des espèces décrites ici. Ses ouvrières font 7 à 15 mm, et leur sciure au pied d’un bois compte plus que leur nombre.', source: WIKI_CAMPONOTUS },
    { valeur: 'Plusieurs semaines', texte: 'peuvent être nécessaires pour venir à bout d’une colonie entière avec un appât, selon l’université de Californie, même si le recul est net en 5 à 10 jours.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Combs-la-Ville : cinq matières, du portail de Saint-Vincent aux rives de l’Yerres',
    intro: 'Du vieux bourg à la vallée, la ville change de texture. Parcourons-la comme le ferait un artisan, matière après matière, en nous demandant où une fourmilière pourrait se glisser.',
    zones: [
      {
        nom: 'La pierre : le vieux bourg et l’église Saint-Vincent',
        texte: 'Murs de pierres maçonnées, marches usées, vieux portail de bois : autour de Saint-Vincent, l’ancien domine. Dans une maison de bourg, la pierre elle-même n’intéresse pas les fourmis. Ce sont les joints qui comptent, quand le mortier s’effrite et laisse des vides où la noire des jardins peut circuler. Avant le traitement, nous sondons le bas des murs et le dessous des marches, puis nous cherchons où la file passe côté pièce. Après le traitement, un rejointoiement adapté au mur ancien ferme la voie.',
        photo: photoVille('combs-la-ville', 'st-vincent-5.jpg', 'Le portail de l’église Saint-Vincent de Combs-la-Ville, sa porte de bois et son tympan sculpté', 'Le **portail de Saint-Vincent** : dans un mur de pierre, ce sont les joints et le bas des portes qui s’inspectent, jamais la pierre pleine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Vincent_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_5.jpg'),
      },
      {
        nom: 'Le perron et le soupirail : l’avenue de la République',
        texte: 'Un pavillon rayé de rouge et de blanc, quelques marches, deux soupiraux au ras du sol : ce bâtiment de l’avenue résume les points faibles d’une construction sur cave. Le perron est posé contre la façade, et l’espace qui les sépare peut servir d’entrée. Le soupirail, lui, donne sur un local frais que personne ne regarde. Si votre maison a la même disposition, nous descendons à la cave avant de démonter quoi que ce soit dans la cuisine.',
        photo: photoVille('combs-la-ville', 'maison-rep-annexe.jpg', 'Le pavillon à rayures rouges et blanches de l’avenue de la République à Combs-la-Ville', 'Un **pavillon de l’avenue de la République** : un perron contre la façade, des soupiraux au ras du sol, deux détails à vérifier sur une maison semblable.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_Annexe_1_Avenue_R%C3%A9publique_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Le pavé et la dalle : une esplanade, comme une grande terrasse',
        texte: 'Bandes de pavés clairs, revêtement gravillonné, lames de bois et bancs de pierre : l’esplanade photographiée ici réunit tout ce que l’on retrouve, en petit, sur une terrasse privée. La fourmi des gazons et la noire des jardins peuvent se loger sous ce genre de surface, dans la terre que la dalle protège. Chez vous, regardez les joints les plus proches de la baie. Trois grains de sable frais au même endroit chaque matin en disent plus long qu’une fourmi solitaire.',
        photo: photoVille('combs-la-ville', 'esplanade-massifs.jpg', 'Esplanade pavée avec bancs de pierre, massifs fleuris et grand arbre, devant une villa, à Combs-la-Ville', 'L’**esplanade** et ses bandes de pavés : sur une terrasse privée, le joint le plus proche de la porte est le premier à surveiller.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Esplanade_Charles_Gaulle_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'La haie : les rues bordées de cyprès',
        texte: 'Certaines rues longent des haies hautes, plantées derrière une bordure de béton. Une haie n’est pas un nid, c’est un décor : au pied, une terre peu dérangée ; au-dessus, des branches qui touchent parfois la clôture ou le toit de l’abri. L’université de Californie conseille de tenir la végétation à l’écart des murs. Dans un jardin de la commune, nous vérifions ce contact, puis nous cherchons la route au sol, du tronc jusqu’à la porte de service.',
        photo: photoVille('combs-la-ville', 'haie-cypres.jpg', 'Trottoir surélevé longeant une haie de cyprès et de photinias rouges, à Combs-la-Ville', 'Une **haie de cyprès** derrière sa bordure : tant qu’elle ne touche ni la maison ni l’abri, ses fourmis n’ont pas à être traitées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Varennes_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Le bois et l’eau : la vallée de l’Yerres',
        texte: 'La ville tient son nom d’une combe, un mot ancien pour dire vallée, et l’Yerres la borde au nord. Dans un jardin proche de la rivière, le matériau à surveiller est le bois : clôture, passerelle de jardin, cabane, bûches empilées. La charpentière creuse un bois gorgé d’eau ou déjà abîmé, jamais par gourmandise pour la rivière. Un poteau posé sur un pied métallique sèche mieux qu’un poteau enfoncé dans la terre, et c’est notre premier conseil aux riverains.',
        photo: photoVille('combs-la-ville', 'yerres-2.jpg', 'Les saules et le lierre au bord de l’Yerres à Combs-la-Ville', 'L’**Yerres** et ses rives boisées : dans un jardin de vallée, on contrôle les poteaux, les cabanes et les tas de bûches.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Yerres_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À Combs-la-Ville, dites-nous sur quoi elle marche, nous vous dirons quelle fourmi c’est',
    intro: 'Le support ne remplace pas la photo, il la complète. Voici, pour chacune des quatre espèces, la matière qu’elle recherche et la trace qu’elle y laisse.',
    items: [
      {
        nom: 'La terre : la fourmi noire des jardins',
        texte: 'Lasius niger aménage ses galeries dans le sol, à l’abri d’une dalle, d’une bordure ou d’un muret. L’ouvrière, brun-noir, atteint **3 à 5 mm**. Une colonie réunit de **5 000 à 15 000** fourmis selon la saison, autour d’une reine qui peut vivre une vingtaine d’années. Sa trace : une terre fine rejetée au bord d’un joint, et une file régulière vers la cuisine. Dans une maison avec jardin, c’est par elle que nous commençons l’examen.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : la terre est son matériau, la dalle son toit, et le sucre de la cuisine son but de promenade.' },
      },
      {
        nom: 'La chaleur : la fourmi pharaon',
        texte: 'Son vrai support est une température. Jaune pâle et longue de **1,5 à 2,5 mm**, elle vit toute l’année dans des **bâtiments chauffés**, résidences, immeubles ou hôpitaux. On la remarque au dos d’un carrelage tiède, près d’une canalisation, dans l’épaisseur d’une cloison. Elle ne laisse ni sciure ni terre. Dans une résidence de la commune, ce silence des matériaux est justement un indice : si rien n’est creusé et que les ouvrières sont minuscules, pensez à elle.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : ni sciure ni terre remuée, seulement des ouvrières jaune pâle près d’une source de chaleur.' },
      },
      {
        nom: 'Le bois : la fourmi charpentière',
        texte: 'Camponotus ligniperda porte bien son surnom. Elle ouvre ses galeries dans un bois **humide ou abîmé** et en rejette la sciure, que l’on retrouve en petit tas. Ouvrières de **7 à 15 mm**, reine d’environ 19 mm, ailés surtout en mai et juin, parfois jusqu’en août. Sa présence est un message sur la maison : quelque part, une pièce de bois prend l’eau. Traiter l’insecte sans traiter la fuite revient à laisser la table mise.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : elle désigne un bois qui a souffert de l’eau, et rend ainsi un service dont on se passerait.' },
      },
      {
        nom: 'Le joint et la pelouse : la fourmi des gazons',
        texte: 'Tetramorium, petite et brun foncé, tient le milieu entre le minéral et le végétal : **pelouses**, dessous de **dalles**, espaces entre **pavés**. Sa trace est un cône de grains au ras du sol. Sur une allée ou une pelouse, elle ne demande aucun traitement. Quand elle s’invite dans un sous-sol ou un cellier de plain-pied, c’est que la dalle communique avec l’extérieur par une fente, et c’est cette fente que nous cherchons.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : un petit cône de grains entre deux pavés, à laisser tranquille tant qu’il reste dehors.' },
      },
    ],
  },
  local: {
    titre: 'Maison, plateau, forêt : ce que les matériaux de Combs-la-Ville racontent sur les fourmis',
    paras: [
      '**Un plateau cultivé, une forêt, dix cours d’eau.** Wikipédia place la ville entre la forêt de Sénart à l’ouest, l’Yerres au nord et le plateau de Brie à l’est et au sud. En 2018, les terres arables occupaient encore **46,3 %** de la commune et les forêts 7,9 %. Autour de votre terrain, la terre n’est donc pas rare. Les fourmis qui y travaillent aèrent le sol et recyclent les débris, d’après l’université du Kentucky : nous ne traitons ni le champ, ni le bois, ni le talus.',
      '**Le bois de chauffage n’est pas un meuble.** Une rangée de bûches contre le mur du garage retient l’humidité et masque le bas de la façade. Si une bûche est creusée et que de grosses fourmis en sortent, ne la rentrez pas au salon. Éloignez le tas, surélevez-le, couvrez seulement le dessus. La maison y gagne en aération, et le technicien peut enfin voir le mur.',
      '**Le béton n’est pas étanche aux fourmis.** Une dalle de sous-sol se retire légèrement en séchant et laisse un filet vide le long du mur. Les réseaux la traversent, parfois sans manchon. C’est par ces détails qu’une fourmi du jardin se retrouve au pied du lave-linge. L’université du Kentucky recommande de fermer les passages de tuyaux et de câbles une fois la piste remontée ; dans une maison à sous-sol, cette étape prend du temps, et elle en fait gagner ensuite.',
      '**L’humidité circule d’un matériau à l’autre.** Une gouttière percée mouille l’enduit, l’enduit mouille l’appui, l’appui mouille le bois de la fenêtre. Quand nous trouvons une charpentière, nous remontons donc cette chaîne au lieu de nous arrêter au point où tombe la sciure. Si des ailés se montrent dans la pièce, notre article sur les [fourmis volantes](/blog/fourmis-volantes-maison) explique comment réagir avant notre venue.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Combs-la-Ville (77380) : regarder, toucher, appâter, réparer',
    etapes: [
      { t: 'Regarder, d’abord sur photo', x: 'Cadrez la fourmi avec une pièce de monnaie, puis reculez pour montrer le support : parquet, carrelage, poteau, dalle. WhatsApp ou un appel suffisent. Le devis est gratuit. Comptez **à partir de 120 € TTC** en appartement ; la maison, le jardin et les locaux professionnels sont chiffrés sur devis ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Toucher et sonder', x: 'Le technicien appuie sur le bois, suit les joints à la lampe, passe la main derrière un meuble et remonte la file. Une boiserie qui sonne creux, un mortier qui tombe en poudre, une plinthe tiède : chaque sensation oriente la recherche du nid et le choix de l’appât.' },
      { t: 'Appâter la colonie', x: 'Un **gel appât professionnel**, adapté à l’espèce, est posé en gouttes sur le parcours, au sec et hors de portée. Les ouvrières le ramènent au nid, où la reine le reçoit : voilà le ressort de l’élimination de la colonie. Un nid ouvert, dans un poteau ou sous une bordure, est traité directement par notre équipe **Certibiocide**.' },
      { t: 'Réparer et contrôler', x: 'Moins de fourmis en général sous **48 h**, puis une extinction qui peut demander plusieurs semaines. Quand la file s’arrête, nous colmatons ce qui peut l’être et nous signalons le bois à remplacer. Un second passage est prévu si besoin, et les zones traitées sont garanties un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Combs-la-Ville (77380) : cinq situations types, support par support',
    cas: [
      { t: 'Bois : la pergola au pied noirci', x: 'Situation type : un poteau enfoncé dans la pelouse, une tache sombre à la base, de la sciure sur l’herbe. La charpentière est confirmée. Nous traitons ses galeries, puis nous conseillons un poteau neuf sur platine métallique. Refaire la peinture sans changer le bois ne servirait qu’à cacher le problème.' },
      { t: 'Béton : le sous-sol et le lave-linge', x: 'Des fourmis noires tournent autour de l’évacuation, au sous-sol. Le tuyau traverse la dalle dans un trou trop large. L’appât est placé contre le mur, à l’abri des éclaboussures ; une fois la file éteinte, le vide autour du tube est comblé avec un matériau souple.' },
      { t: 'Pierre : le muret du jardin et la cuisine', x: 'Un muret de pierres sèches touche la maison sous la fenêtre de la cuisine. La colonie y a élu domicile, à un mètre du plan de travail. Le nid est accessible, il est donc traité sur place, et le gel complète le travail à l’intérieur. Le muret reste, sa jonction avec la façade est reprise.' },
      { t: 'Carrelage : la salle de bains d’un appartement', x: 'De minuscules fourmis jaunes sortent d’un joint de faïence, derrière une paroi chaude. Aucune terre, aucune sciure. Le profil évoque la pharaon : gel dans la pièce, contrôle de la cuisine, puis message au syndic pour savoir si d’autres logements de la colonne sont touchés.' },
      { t: 'Gazon : le terrain de jeu des enfants', x: 'Des grains de terre soulèvent la pelouse au pied du toboggan. Les fourmis ne vont pas vers la maison. Nous proposons de déplacer le jeu plutôt que de traiter le jardin, et de surveiller le seuil de la baie. Si elles entrent un jour, le gel prendra le relais à cet endroit précis.' },
    ],
  },
  quiPaie: {
    titre: 'Bois pourri, dalle fendue, simple visite : qui paie le traitement des fourmis à Combs-la-Ville ?',
    paras: [
      'La réponse suit en bonne partie l’état des matériaux. Une fenêtre pourrie, une fissure ou une fuite de toiture relèvent du bâtiment ; la loi du 6 juillet 1989 demande au **bailleur** un logement décent, et service-public.fr cite l’absence d’animaux nuisibles parmi les critères. Si la charpentière s’est installée dans une menuiserie qui prend l’eau, montrez le bois autant que la fourmi dans votre courrier.',
      'Si rien n’est abîmé et que les ouvrières sont arrivées en cours de bail, la discussion est plus ouverte. Restez factuel : date, photos, pièce, réponse attendue. En cas de blocage, l’**ADIL** conseille gratuitement locataires et propriétaires, et un conciliateur de justice peut proposer un terrain d’entente. Combs-la-Ville compte **3 502 ménages locataires** en 2023, à côté de 5 931 ménages propriétaires de leur logement.',
      'Propriétaire de votre maison, vous choisissez l’ordre des dépenses : traiter la colonie d’abord, réparer aussitôt après. En copropriété, le **syndic** prend la main pour une façade, une gaine ou un hall, et la désinsectisation des parties communes fait partie des charges récupérables. D’autres exemples sont expliqués dans l’article [qui paie pour les nuisibles, propriétaire, locataire ou copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir si les fourmis abîment vraiment ma charpente ?', a: 'Cherchez de la sciure fraîche au sol, sous une poutre ou une panne, puis tapotez le bois : un son creux et une surface molle doivent alerter. Seule la charpentière creuse, et seulement un bois humide ou abîmé. Une photo de la fourmi et de la poudre permet d’écarter ou de confirmer cette piste.' },
    { q: 'Combien coûte le traitement d’une maison avec sous-sol à Combs-la-Ville ?', a: 'Le montant est établi sur devis gratuit. Il dépend de l’espèce, du nombre de niveaux à inspecter et de l’accès au nid, qu’il soit dans la terre ou dans un bois. Pour un appartement, le prix démarre à **120 € TTC**. La page [tarifs fourmis](/tarifs/fourmis) donne les repères.' },
    { q: 'Les fourmis de la forêt de Sénart peuvent-elles s’attaquer à mon abri de jardin ?', a: 'L’abri intéresse une charpentière s’il est mouillé, qu’il se trouve en lisière ou en plein centre. Posez-le sur des plots, gardez une gouttière propre et ne stockez pas de bois contre ses parois. La forêt, de son côté, n’a pas besoin d’être traitée.' },
    { q: 'Ma terrasse est en lames composites : suis-je à l’abri ?', a: 'De la charpentière dans les lames, sans doute, puisqu’elle cherche du bois humide ou dégradé. Mais les lambourdes sont parfois en bois, et la terre dessous reste disponible pour la noire des jardins. Une latte démontable près de la façade rend l’inspection bien plus facile.' },
    { q: 'Je chauffe au bois : une bûche peut-elle amener une colonie dans le salon ?', a: 'Elle peut transporter quelques ouvrières cachées dans une galerie. Sans reine, elles ne fonderont rien. Le bon réflexe est de rentrer peu de bûches à la fois et de brûler rapidement celles qui montrent des trous et de la sciure. Le tas, lui, reste dehors et loin du mur.' },
    { q: 'Des fourmis sortent d’une brique creuse sous ma fenêtre : faut-il la remplacer ?', a: 'Pas avant le traitement. La brique sert peut-être de couloir, et le nid peut être plus bas, dans la terre. Nous plaçons l’appât au débouché, nous attendons l’arrêt de la file, puis le trou se rebouche. Un remplacement ne se discute que si la brique est cassée.' },
    { q: 'En bord d’Yerres, ma cabane a pris l’eau : dois-je m’attendre à des fourmis ?', a: 'Pas forcément, mais un contrôle s’impose. Laissez sécher, ouvrez les portes, appuyez sur les bas de parois. Si le bois reste mou ou si une poudre apparaît au printemps, faites-nous parvenir une photo. Remplacer deux planches à temps évite d’ouvrir la porte à une charpentière.' },
    { q: 'Les fourmis peuvent-elles traverser un carrelage neuf ?', a: 'Elles ne traversent pas un carreau, elles passent par un joint, un angle ou le tour d’un tuyau. Un carrelage récent posé sur une dalle déjà fendue ne change donc rien au passage. Montrez-nous la file et les plinthes : le point de sortie est rarement au milieu de la pièce.' },
    { q: 'J’ai des carrés potagers en bois contre la façade : est-ce une mauvaise idée ?', a: 'Contre la façade, oui. Ils réunissent terre meuble, bois mouillé et contact avec le mur. Éloignez-les de la maison et le problème se simplifie. Au milieu du jardin, les fourmis peuvent y vivre sans que vous ayez à traiter, et nous ne posons pas de gel sur les légumes.' },
    { q: 'Ma maison date des années 1980 : quels matériaux vérifier en premier ?', a: 'Commencez par les menuiseries en bois exposées à la pluie, puis le joint entre terrasse et façade, enfin les traversées de dalle au sous-sol. Plus de quatre résidences principales sur dix à Combs-la-Ville ont été achevées entre 1971 et 1990 : votre question n’a rien d’isolé.' },
    { q: 'Dans une résidence proche de la gare, de petites fourmis claires sortent du mur : que faire ?', a: 'Prévenez le syndic ou le bailleur sans attendre et envoyez-nous un gros plan. Une ouvrière jaune pâle de 2 mm, dans un immeuble chauffé, fait penser à la pharaon. N’utilisez aucun aérosol : l’appât doit rester la seule chose que ces fourmis rencontrent sur leur chemin.' },
    { q: 'Puis-je injecter un produit pour le bois dans les trous de la charpentière ?', a: 'Nous vous le déconseillons. Un produit d’entretien n’est pas prévu pour éliminer une colonie, et les galeries vont plus loin que le trou visible. Laissez le bois en l’état, notez où tombe la sciure et confiez le nid à un technicien, puis la réparation à un artisan.' },
    { q: 'Les diffuseurs automatiques conviennent-ils à un grand sous-sol ?', a: 'Non. Selon l’université du Kentucky, le nuage de ces appareils n’atteint pas les insectes cachés dans les murs et les fentes. Un grand volume n’y change rien. Dans un sous-sol, mieux vaut suivre la file jusqu’au tuyau ou au joint et poser l’appât à cet endroit.' },
    { q: 'Une cuillère de miel me permettrait-elle de les attirer hors du bois ?', a: 'Vous nourririez les ouvrières sans toucher la reine. Pire, le miel ferait concurrence à l’appât le jour du traitement. Gardez les sucreries sous couvercle et contentez-vous d’observer. Une vidéo de trente secondes de la file nous sera bien plus utile.' },
    { q: 'Faut-il quitter la maison pendant la pose du gel ?', a: 'Non, la pose ne libère ni fumée ni brouillard. Vous restez chez vous, les enfants aussi, du moment que personne ne touche aux emplacements. Le technicien les choisit hors de portée des mains et des museaux, puis vous les montre un par un avant de partir.' },
    { q: 'Quand puis-je remplacer le bois abîmé après le traitement ?', a: 'Dès que l’activité a cessé et que la source d’humidité est corrigée. Changer la pièce trop tôt disperse le chantier, attendre une année entière laisse le bois se dégrader. Nous vous donnons notre avis au contrôle ; un menuisier ou un charpentier prend ensuite la suite.' },
    { q: 'Que faire si des centaines d’ailés envahissent la véranda un dimanche ?', a: 'Fermez la porte vers la maison, ouvrez vers l’extérieur, aspirez ce qui reste et conservez deux individus dans un pot. Puis appelez le **07 68 07 72 19** : nous répondons aussi le dimanche. Si les ailés sortent d’une poutre, dites-le d’emblée, c’est une situation d’**urgence**.' },
    { q: 'Comment distinguer une fourmi d’un autre insecte trouvé dans le bois ?', a: 'Par une photo nette, prise de près avec une pièce de monnaie, et par les traces : un petit tas de sciure au pied d’un bois humide oriente vers la charpentière. Dans le doute, ne tirez pas de conclusion et n’appliquez aucun traitement. Notre [outil d’identification](/identifier-nuisible) aide à classer l’insecte, et la page [fourmis](/fourmis) montre les principales espèces.' },
    { q: 'Allez-vous aussi dans les communes qui entourent Combs-la-Ville ?', a: 'Oui : Varennes-Jarcy, Brie-Comte-Robert, Évry-Grégy-sur-Yerre, Quincy-sous-Sénart, Lieusaint, Moissy-Cramayel et Tigery. Sans être une voisine directe, [Savigny-le-Temple](/fourmis/savigny-le-temple) a une page à elle. Notre méthode est présentée en détail sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'La garantie d’un an s’applique-t-elle si je n’ai pas encore réparé le bois ?', a: 'La garantie couvre les zones traitées pendant un an. Nous vous conseillons tout de même de ne pas traîner, car un bois qui reste mouillé peut attirer une nouvelle colonie. Si vous revoyez des ouvrières ou de la sciure, prévenez-nous avec une photo et sans produit.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_COM, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Combs-la-Ville (77380) : 7 indices à lire sur les murs, le sol et le bois',
      points: [
        '**Sciure au pied d’un bois** : pensez charpentière, et cherchez l’eau.',
        '**Terre fine au bord d’un joint** : une fourmi des jardins ou des gazons vit dessous.',
        '**Fourmis minuscules près du chaud**, en toute saison : la pharaon est à envisager.',
        '**Aucune trace, une file** : suivez-la, l’entrée est au bout.',
        '**Prix** : à partir de 120 € TTC en appartement, sur devis gratuit pour une maison ([tarifs](/tarifs/fourmis)).',
        '**Le gel d’abord, la réparation ensuite** : dans cet ordre, la colonie et la cause disparaissent.',
        '**Un an de garantie** sur les zones traitées, équipe Certibiocide, 7j/7 depuis Saint-Maurice.',
      ],
    },
    barometre: 'Les matériaux préférés de chaque espèce, leurs tailles et les délais d’un appât s’appuient sur les références listées en fin de page. Les pourcentages de logements viennent de l’Insee et parlent de murs, pas de fourmilières. Pour voir les espèces côte à côte, consultez la page [fourmis](/fourmis).',
    interventionNote: 'Une poudre au sol, un insecte inconnu ? Passez par notre [aide à l’identification](/identifier-nuisible). Pour la suite, la page [traitement des fourmis](/services/fourmis) détaille chaque étape.',
    methodes: {
      titre: 'Traitement anti-fourmis à Combs-la-Ville : à chaque matière sa façon d’agir',
      intro: 'On ne traite pas un poteau comme une dalle, ni une cloison comme une pelouse. Le gel reste la base, la manière de le poser change.',
      items: [
        { t: 'Dans le bois', x: 'Nous localisons les galeries, traitons le nid quand il est accessible et posons l’appât sur la route des ouvrières. La pièce trop dégradée est signalée pour remplacement.' },
        { t: 'Sous la dalle', x: 'Personne ne casse le béton. L’appât, déposé au joint ou au passage de tuyau, descend avec les ouvrières là où aucun outil ne va.' },
        { t: 'Dans la maçonnerie', x: 'Un mur ancien se ferme après l’arrêt de la file, avec un joint compatible. Entre-temps, l’ouverture sert de point de pose et de repère.' },
        { t: 'Dans la cloison chauffée', x: 'Gouttes réduites, multipliées près des plinthes et des tuyaux, aucune pulvérisation. Le succès dépend aussi des logements voisins, à interroger sans tarder.' },
        { t: 'Au jardin', x: 'Le plus sage est de ne rien faire tant que les fourmis y restent. Si le nid touche la maison, le traitement se limite à ce point de contact.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des fourmis à Combs-la-Ville : une équipe qui regarde aussi la maison',
      items: [
        { t: 'Un diagnostic du support', x: 'Bois, joint, dalle ou gaine : vous saurez ce qui a permis l’entrée.' },
        { t: 'Un gel adapté', x: 'L’appât est choisi d’après l’espèce, et posé par un technicien Certibiocide.' },
        { t: 'Des priorités claires', x: 'Ce que nous fermons, ce qu’un artisan doit reprendre, ce qui peut attendre.' },
        { t: 'Un devis sans surprise', x: 'Gratuit, sur photo, avant tout engagement de votre part.' },
        { t: 'Une attestation', x: 'Elle précise l’espèce et les zones traitées, pour un bailleur, un syndic ou un contrôle.' },
        { t: 'De la discrétion', x: 'Un véhicule sans marquage est possible si vous le demandez.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Combs-la-Ville : lire la maison sans l’abîmer',
      faire: [
        'Appuyer du pouce sur les **boiseries** proches de la file.',
        'Poser une **feuille blanche** sous le bois pour recueillir la sciure.',
        'Déplacer le **tas de bûches** à distance du mur.',
        'Dégager l’accès au **sous-sol** et à ses tuyaux.',
        'Ranger **sucre, miel et graines** dans des bocaux.',
      ],
      eviter: [
        'Décaper ou **percer le bois** pour voir le nid.',
        'Couler du **ciment** dans un joint encore actif.',
        'Asperger la file avec un **insecticide**.',
        'Laver la **dalle** au jet le matin du rendez-vous.',
        'Brûler les **pièces de bois** avant l’identification.',
      ],
      note: 'Pour mieux comprendre ce qui se joue dans un poteau ou sous une dalle, lisez [la vie des fourmis, de la reine à l’ouvrière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    },
    tarifsIntro: 'Dans une ville de grands logements, le devis se construit pièce par pièce : niveaux à parcourir, bois à sonder, sous-sol, terrasse, espèce en cause. Montrez-nous la fourmi, puis le support où elle disparaît, et nous vous répondons avec un montant.',
    garantie: {
      titre: 'Garantie fourmis à Combs-la-Ville : un an, le temps de voir le bois sécher',
      paras: [
        'Un poteau remplacé, un joint refait, une gouttière réparée : ces travaux se jugent après un hiver complet. La garantie d’un an sur les zones traitées vous accompagne pendant ce délai. Si des ouvrières y réapparaissent, nous revenons, nous contrôlons le support et nous complétons l’appât.',
        'Elle concerne les zones traitées, notées lors de l’intervention. Gardez l’attestation avec les factures de la maison, et prenez une photo des endroits réparés. Au moindre doute, une image de la sciure ou de la file vaut mieux qu’un coup de balai.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtel, bureaux et copropriétés de Combs-la-Ville : des fourmis dans les murs du travail',
      intro: 'Un local professionnel s’use plus vite qu’un salon : sols lavés tous les jours, portes battantes, livraisons. Les fentes s’y forment sans prévenir.',
      items: [
        { t: 'Cuisines et commerces de bouche', x: 'Joints de sol, plinthes à gorge, tour des évacuations : l’inspection se fait après le service, le gel reste loin des aliments. Le document remis sert de justificatif au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtel', x: 'Un établissement de **70 chambres** est recensé dans la commune par l’Insee. Le tour porte sur les seuils, les salles d’eau et l’espace du petit déjeuner, chambre signalée en tête.' },
        { t: 'Bureaux et ateliers', x: 'Cloisons légères, dalles de faux plancher, jardinières : le technicien suit la file sans bloquer l’activité, et colmate une fois la colonie éteinte.' },
        { t: 'Copropriétés et bailleurs', x: 'Bardages, balcons et gaines appartiennent au bâtiment. Signalez-nous les fourmis façade par façade : le conseil syndical pourra ensuite programmer la bonne réparation après le traitement.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Combs-la-Ville : entretenir cinq matières, une fois par an',
      items: [
        { t: 'Le bois', x: 'Le garder sec, le repeindre à temps, l’isoler du sol. Un poteau sur platine vit plus longtemps qu’un poteau en terre.' },
        { t: 'Le mortier', x: 'Gratter les joints friables du bas de mur et les refaire avant le printemps.' },
        { t: 'Le mastic', x: 'Reprendre le tour des baies et des tuyaux dès qu’il se fend ou se décolle.' },
        { t: 'Le végétal', x: 'Tailler haies et lierre pour qu’aucune tige ne touche la façade ou la toiture de l’abri.' },
        { t: 'Le verre et le métal', x: 'Des bocaux et des boîtes bien fermés : un couvercle étanche prive l’éclaireuse de toute raison de revenir.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Combs-la-Ville (77380) : quand le bois ou la cuisine n’attendent pas',
      paras: [
        'Une poutre porteuse qui perd de la sciure, des ailés qui sortent d’un mur, une colonne dans la chambre d’un tout-petit, un restaurant envahi à quelques heures du service : appelez, ces **urgences** ne se règlent pas avec une éponge. Pour une poutre qui fléchit, éloignez-vous et prévenez aussi un professionnel du bâtiment.',
        'L’**exterminateur** se joint au **07 68 07 72 19**, 7j/7, en soirée et le week-end, ou par WhatsApp. Une photo du support et une autre de la fourmi suffisent pour préparer l’appât, la lampe et le nécessaire de colmatage avant de prendre la route.',
      ],
    },
    mairieNote: 'Un arbre, un banc ou un trottoir occupé par des fourmis se signale à la mairie de Combs-la-Ville s’il y a gêne. Pour une façade, une cave commune ou une gaine, le syndic ou le bailleur est votre interlocuteur.',
  },
}

export default fiche
