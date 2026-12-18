// Fourmis à Cachan : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/cachan.txt (extrait Wikipédia).
// Voisines : Arcueil (dossier d’Arcueil : « limite avec la commune de Cachan »), Bagneux (dossier de Bagneux : limitrophe
// d’Arcueil et de Cachan), Villejuif (dossier de Villejuif : Arcueil et Cachan limitrophes à l’ouest), L’Haÿ-les-Roses
// (extrait Cachan : la Bièvre passe du territoire de L’Haÿ au moulin de Cachan). Bourg-la-Reine non citée comme voisine
// (aucun dossier ne le confirme ; seule la Cité-Jardin « près de Bourg-la-Reine » est mentionnée).
// Photos : aucune de celles déjà prises par les pages cafards et souris de Cachan (vérifié le 18/12) ; parc-raspail-2 et
// cite-jardins-gros écartées car elles montrent les mêmes lieux que des photos déjà utilisées.
// Écartés par prudence : altitude (vide dans l’extrait), noms des onze bailleurs et de l’exploitant du réseau de chaleur
// (sociétés), écoles supérieures (non nommées), situation du jardin Belle-du-Berry et du groupe scolaire dans un quartier
// (non précisée), tout lien entre géothermie et fourmis (non sourcé : seul le chauffage continu compte).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94016', 'Cachan')
const WIKI_VILLE = wiki('Cachan', 'Hurepoix, vallée de la Bièvre d’un coteau à l’autre, aqueducs, Bièvre recouverte puis remise en eau, blanchisseries, quartiers, logement, géothermie, églises, mairie de 1935, parcs et jardins, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Cachan occupe toute la vallée de la Bièvre, flancs compris : des immeubles en bas, des maisons à jardin sur les pentes, une rivière enfouie sous les rues. Les fourmis s’y partagent le terrain de la même façon, petite jaune dans les logements chauffés, noire dans les jardins des coteaux, charpentière dans le bois qui ne sèche pas. Nous désignons la bonne, repérons son chemin d’entrée et confions à ses ouvrières un traitement qu’elles porteront elles-mêmes à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Cachan (94230) : une vallée, deux pentes, quatre fourmis',
    paras: [
      'L’Insee, repris par geo.api.gouv.fr, recense **31 103 Cachanais** pour **2,79 km²**, d’où une densité de **11 159 au km²**. Commune du Hurepoix, Cachan s’étire selon Wikipédia sur toute la vallée de la Bièvre, que bordent deux plateaux : Châtillon côté ouest, Longboyau côté est. Une ville serrée, donc, où un jardin de pavillon jouxte parfois un immeuble, et où une colonie installée sous une pelouse vit à quelques mètres de dizaines de cuisines.',
      'Ce que vous voyez sur l’évier n’est qu’une avant-garde : des ouvrières envoyées chercher du sucre ou du gras. La reine reste au nid et pond, que ce soit sous une dalle de terrasse, dans un doublage ou derrière une plinthe chauffée. Avant tout traitement, notre **société de désinsectisation** procède en trois temps : nommer l’espèce, trouver la porte qu’elle utilise, lui faire transporter un gel qu’elle partagera avec toute la colonie.',
      'Nos techniciens quittent **Saint-Maurice** pour Cachan à toute heure de la semaine, samedis, dimanches et soirées inclus. Ils y combattent également les [punaises de lit](/punaises-de-lit/cachan), les [puces](/puces/cachan), les [acariens](/acariens/cachan), les [frelons](/destruction-nid-frelon/cachan) et les rongeurs ([dératisation à Cachan](/deratisation/cachan)).',
    ],
  },
  chiffres: [
    { valeur: '75 %', texte: 'des résidences principales de Cachan sont des logements collectifs, contre 23 % de pavillons (Wikipédia). Dans un immeuble chauffé, l’espèce à envisager en premier n’est pas celle des jardins.', source: WIKI_VILLE },
    { valeur: '11 159', texte: 'habitants au km² vivent à Cachan. Plus les logements se touchent, plus une colonie qui circule dans les murs peut passer d’un foyer à l’autre (Insee, via geo.api.gouv.fr).', source: GEO },
    { valeur: '28 ans 8 mois', texte: 'C’est l’âge record atteint par une reine de fourmi noire des jardins, dont la longévité courante tourne autour de vingt ans. Tuer les ouvrières sans toucher la reine ne règle donc rien.', source: WIKI_LASIUS },
    { valeur: 'mai-juin', texte: 'C’est la saison des essaimages de la fourmi charpentière, prolongée parfois jusqu’en août. Des ailés qui sortent d’un mur ou d’un plancher à cette période signalent un nid dans la maison.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Cachan : aqueduc, venelle, sous-bois, école et jardin, cinq lieux pour comprendre',
    intro: 'Wikipédia découpe Cachan en sept quartiers : Centre-ville, Coteau, Cité-Jardins, Plaine-la Prairie, Grange Ory, Saint-Jean et Lumières. Plutôt que de prêter une fourmi à chacun, ce que personne ne peut vérifier, voici cinq décors photographiés à Cachan, chacun lié à une espèce qu’il faut savoir reconnaître.',
    zones: [
      {
        nom: 'L’aqueduc de la Vanne, des arches de pierre au-dessus de la vallée',
        texte: 'Le pont-aqueduc de la **Vanne** franchit la vallée sur ses arches de pierre. Wikipédia rappelle que les Romains avaient déjà retenu cet endroit pour faire passer l’eau captée à Wissous vers Lutèce. Une maçonnerie ancienne, chauffée par le soleil sur une face et fraîche à sa base, c’est le milieu qu’aime la fourmi noire des jardins : elle installe son couvain dans les joints creusés et sous les pierres du pied. Dans une maison de Cachan, le même schéma se retrouve sur un soubassement en meulière ou un muret de jardin aux joints fatigués.',
        photo: photoVille('cachan', 'aqueduc-de-la-vanne.jpg', 'Le pont-aqueduc de la Vanne et ses arches de pierre enjambant la vallée de la Bièvre à Cachan', 'L’**aqueduc de la Vanne** : pierres chaudes et joints creux, le genre de maçonnerie où niche la fourmi noire des jardins.', 'Ze miguel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_de_la_Vanne.jpg'),
      },
      {
        nom: 'Le sentier des Blanchisseries, entre mur ancien et clôture',
        texte: 'La venelle pavée du **sentier des Blanchisseries** passe entre un vieux mur coiffé de tuiles et une clôture. Son nom rappelle une page de l’histoire locale : Wikipédia compte **130 blanchisseries** en activité à Cachan en 1900, et encore 75 en 1937. Pavés, joints de sable, pied de mur humide : sous un revêtement de ce type, la fourmi des gazons installe son réseau et laisse de petits cônes de déblais entre les pierres. Elle ne gêne personne tant qu’elle ne pousse pas jusqu’au seuil d’une maison.',
        photo: photoVille('cachan', 'sentier-blanchisseries.jpg', 'Venelle pavée longeant un vieux mur coiffé de tuiles et une clôture verte, sentier des Blanchisseries à Cachan', 'Le **sentier des Blanchisseries** : des pavés pour la fourmi des gazons, un vieux mur pour la fourmi noire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Blanchisseries_-_Cachan_(FR94)_-_2022-05-20_-_1.jpg'),
      },
      {
        nom: 'Le jardin du Vallon, sous-bois et ganivelles de châtaignier',
        texte: 'Le **jardin du Vallon**, que Wikipédia cite parmi les espaces verts de la commune, mêle un sous-bois, une allée de dalles et une clôture en ganivelles de châtaignier. Feuilles en décomposition, ombre, piquets plantés dans la terre : ici, le bois finit par se gorger d’eau là où il touche le sol. Or la charpentière n’exige rien d’autre : un bois mouillé ou abîmé lui suffit pour y forer son nid. Chez vous, surveillez de la même façon les piquets, bordures de potager, abris et pieds de pergola.',
        photo: photoVille('cachan', 'jardin-du-vallon.jpg', 'Sous-bois, allée de dalles et clôture en ganivelles de châtaignier au jardin du Vallon à Cachan', 'Le **jardin du Vallon** : des piquets de châtaignier enfoncés dans une terre humide, terrain possible pour la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Vallon_-_Cachan_(FR94)_-_2026-11-01_-_3.jpg'),
      },
      {
        nom: 'Le groupe scolaire du Coteau, un bâtiment chauffé sur une pente',
        texte: 'Bâtiments clairs, pelouse en pente, clôture métallique : le **groupe scolaire du Coteau** illustre une catégorie de bâtiments, sans que nous affirmions quoi que ce soit sur ce qui s’y passe. Une école, un gymnase, un centre médico-social ou une résidence restent chauffés tout l’hiver ; or Wikipédia signale qu’une part importante des bâtiments de Cachan est chauffée par géothermie. Dans tout édifice tenu au chaud en continu, l’espèce à savoir reconnaître est la pharaon, une fourmi blonde de deux millimètres qui vit dans les cloisons et ne craint pas l’hiver.',
        photo: photoVille('cachan', 'groupe-scolaire-coteau.jpg', 'Clôture métallique, pelouse en pente et bâtiments clairs du groupe scolaire du Coteau à Cachan', 'Le **groupe scolaire du Coteau** : un bâtiment tenu au chaud l’hiver, cadre où la pharaon peut prospérer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Groupe_Scolaire_Coteau_-_Cachan_(FR94)_-_2026-10-24_-_1.jpg'),
      },
      {
        nom: 'Le jardin Belle-du-Berry, une allée pavée au bord d’un pavillon',
        texte: 'Au **jardin Belle-du-Berry**, une allée pavée longe une pelouse et un banc, avec un pavillon sur le côté. La photo résume le face-à-face qui fait venir les fourmis dans les maisons cachanaises : une pelouse où vit une colonie de fourmi noire des jardins, un revêtement qui guide les ouvrières, une façade avec ses seuils et ses aérations. Tant que la file reste sur l’allée, elle ne cause aucun tort. Dès qu’elle atteint une porte-fenêtre, le traitement se fait par appât sur son trajet, jamais en arrosant la pelouse.',
        photo: photoVille('cachan', 'jardin-belle-du-berry.jpg', 'Allée pavée, banc, corbeille et pelouse du jardin Belle-du-Berry, un pavillon visible à droite, à Cachan', 'Le **jardin Belle-du-Berry** : une pelouse, une allée, une façade, le trajet type d’une colonne de fourmis noires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Belle_Berry_-_Cachan_(FR94)_-_2025-02-15_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Cachan : savoir qui entre chez vous avant de choisir le traitement',
    intro: 'Jaune minuscule au cinquième étage, noire sur le seuil d’un pavillon, grosse et sombre près d’une poutre : trois fourmis, trois appâts différents, trois façons d’intervenir. Photographiez-la de près, avec un objet connu (clé, pièce, allumette) pour l’échelle, et rapprochez-la des quatre fiches ci-dessous.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'D’un brun presque noir, elle mesure **3 à 5 mm**. Une colonie rassemble selon la saison **5 000 à 15 000 ouvrières** autour d’une reine qui vit une vingtaine d’années. Elle creuse dans la terre des pelouses, des massifs et des pieds de murs, puis cherche le sucre là où il se trouve : cuisine, véranda, pot de miel oublié. C’est la fourmi des pavillons des coteaux et des rez-de-chaussée avec jardin.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des pentes de Cachan, qui entre par les seuils et les joints de façade.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Blonde, presque translucide, elle ne dépasse pas **2,5 mm** (1,5 mm pour les plus petites). Sous nos latitudes, on ne la trouve que dans les **bâtiments chauffés**, cachée dans les vides des murs, les gaines techniques, autour des points d’eau. Une colonie se divise en plusieurs foyers ; un spray disperse les ouvrières sans atteindre ces nids, alors que le gel, posé dans chaque logement touché, atteint l’ensemble.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : la candidate à envisager dans un immeuble chauffé de Cachan, surtout l’hiver.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Grande fourmi sombre : **7 à 15 mm** pour l’ouvrière, près de **19 mm** pour la reine. Elle loge dans le bois sans s’en nourrir, à condition qu’il soit **humide ou abîmé**. Les sorties d’ailés culminent en **mai-juin** et peuvent durer jusqu’en août. On la repère à la sciure fine, claire, qui s’accumule sous une poutre, un appui de fenêtre, une marche de bois ou un poteau de pergola.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : à Cachan, elle trahit un bois resté mouillé, du jardin à la cave.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Menue et **brun sombre**, elle habite les **gazons**, le dessous des **dalles** et l’espace entre les **pavés**, où elle repousse de minuscules monticules de sable. Elle reste dans les allées et les terrasses ; on ne la traite que si elle s’invite à l’intérieur.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les pavés des venelles et des terrasses de Cachan.' },
      },
    ],
  },
  local: {
    titre: 'Cachan et ses fourmis : une rivière enterrée, des coteaux plantés, des immeubles chauffés',
    paras: [
      'La Bièvre a été recouverte par étapes : en **1900** de la rue Guichard jusqu’à Arcueil, en **1910** pour la partie amont jusqu’au moulin de Cachan, en **1952** pour le bras mort. Une portion a retrouvé l’air libre en **2006** avec la promenade des Rives de Bièvre. Wikipédia décrit aussi le chemin de l’ancien bras vif, sous la place Eustache-Descamps et le long de la rue du Fief-des-Arcs. Pour les fourmis, cela ne change rien en soi ; mais une cave humide, en bas de la vallée, abîme planchers et lambourdes, et la charpentière ne demande pas autre chose.',
      'Sur les coteaux, le paysage change. Le jardin panoramique domine la commune, les vignes du Coteau ont été replantées rue de la Citadelle et la ville fête encore les vendanges. Jardins privés, talus, murets et terrasses offrent à la fourmi noire des jardins et à la fourmi des gazons tout ce qu’il leur faut. Pour l’université du Kentucky, ces fourmis de plein air sont utiles au sol ; un traitement n’a de sens que si elles pénètrent dans la maison ou l’abîment.',
      'En bas, l’habitat collectif domine : trois logements sur quatre, d’après Wikipédia, avec un parc social où les F3 forment **44 %** du parc. Une part importante des bâtiments est raccordée à un réseau de chaleur alimenté par la géothermie. Peu importe la source de la chaleur : dans un immeuble tiède douze mois sur douze, la pharaon trouve des conditions stables. Si plusieurs voisins aperçoivent la même petite fourmi blonde, le traitement doit couvrir l’immeuble, logement par logement.',
      'Météo-France classe Cachan en climat **océanique altéré**, dans la région climatique sud-ouest du Bassin parisien. Les colonies de plein air ralentissent pendant la saison froide et reprennent aux premiers jours tièdes ; l’essaimage de la charpentière se concentre en mai et juin. Dans les logements chauffés, il n’y a pas de saison : une piste observée en décembre près d’un radiateur mérite d’être signalée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Cachan (94230) : comment se passe notre visite',
    etapes: [
      { t: 'Reconnaître l’espèce', x: 'Deux clichés nous suffisent en général : l’insecte en gros plan, puis son itinéraire. Le traitement est alors chiffré : **120 € TTC** au minimum en appartement ; maison, jardin ou local font l’objet d’un devis gratuit ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Repérer l’accès', x: 'Chez vous, le technicien remonte la colonne jusqu’au point où elle traverse la paroi : joint de seuil, plinthe, fissure de soubassement, gaine, coffre de volet, passage de tuyau. À l’extérieur, il inspecte pieds de façade, pavés, dalles, talus et bois du jardin pour localiser le nid.' },
      { t: 'Déposer le gel', x: 'Le traitement repose sur un **gel appât professionnel choisi pour l’espèce**, réparti en gouttes sur le parcours. Chargées, les ouvrières le redistribuent dans la colonie, reine comprise. Un nid à portée, dans un bois ou sous des pavés, est en plus traité directement. Nos techniciens sont titulaires du **Certibiocide**.' },
      { t: 'Fermer et contrôler', x: 'Les accès repérés sont rebouchés ou signalés pour réparation. Les premiers effets apparaissent en général sous **48 h**, la disparition de toute la colonie pouvant prendre des semaines. Puis viennent le contrôle, un second passage si besoin, la **garantie 1 an** et un écrit que votre bailleur ou votre syndic pourra lire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Cachan (94230) : cinq appels types et le traitement retenu',
    cas: [
      { t: 'Une colonne sur le plan de travail d’un pavillon du coteau', x: 'Chaque jour vers midi, une file de fourmis noires descend le long d’un carreau de faïence vers le sucrier. Le nid est dans le jardin, sous la terrasse. Traitement au gel le long du parcours et contre le joint franchi, à refaire quand la colonie se sera éteinte.' },
      { t: 'Des fourmis jaunes dans un immeuble en plein hiver', x: 'Au troisième étage, en janvier, de minuscules fourmis pâles rôdent près de la douche et reparaissent après chaque aérosol. Tout désigne la pharaon. Traitement exclusivement au gel, et signalement au bailleur dès qu’un voisin se plaint aussi.' },
      { t: 'Une sciure claire sous un appui de fenêtre en bois', x: 'De petits tas de copeaux sous une fenêtre ancienne, et de grosses fourmis sombres autour : un bois humide abrite une colonie de charpentières. Les galeries reçoivent le traitement, puis nous désignons la source d’eau : joint de vitrage, rejingot fendu, gouttière qui déborde.' },
      { t: 'Des fourmis ailées qui sortent du parquet en juin', x: 'Trois jours de suite, des ailés émergent d’une lame de parquet dans la chambre. Le nid est sous le plancher ou derrière un doublage. L’espèce une fois confirmée, le technicien localise la cavité et y injecte le traitement.' },
      { t: 'Un commerce de bouche près de la gare', x: 'Une piste de fourmis traverse la réserve d’une boulangerie avant une inspection. Passage hors des heures d’ouverture, gel placé loin des denrées, attestation qui détaille espèce, zones traitées et accès repérés.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Cachan : qui doit payer, entre occupant, bailleur et copropriété ?',
    paras: [
      'D’après Wikipédia, **53 %** des Cachanais louent leur logement et **44 %** en sont propriétaires ; le parc HLM est réparti entre onze bailleurs sociaux. Qui règle le traitement ? Tout dépend de votre statut.',
      'Un bailleur doit fournir un logement **décent** (article 6 de la loi n° 89-462 du 6 juillet 1989), ce qui, rappelle service-public.fr, suppose l’absence de nuisibles et de parasites. Présentes dès l’état des lieux d’entrée, ou passant par une faiblesse de la construction (fente, bois pourri, joint défait), les fourmis relèvent en principe du **propriétaire**, à alerter par courrier illustré de photos datées. Arrivées plus tard sans rapport avec l’immeuble, elles restent plutôt à la charge de l’occupant.',
      'Une colonie de pharaon peut gagner tout un escalier : c’est alors au **bailleur** ou au **syndic** de commander un traitement collectif, dont la part relative aux parties communes se récupère dans les charges. Côté commerces de bouche, contenir les nuisibles est une obligation réglementaire. Pour le détail, lisez [qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-fourmis pour un appartement cachanais ?', a: 'Il faut compter **120 € TTC** au minimum. Pour une maison, un jardin, une terrasse, un local ou un immeuble, le montant figure sur un devis gratuit, établi à partir de vos photos ([grille des prix](/tarifs/fourmis)).' },
    { q: 'J’habite au Coteau, dans une maison avec jardin en pente : d’où viennent les fourmis de ma cuisine ?', a: 'Dans ce cas de figure, la fourmi noire des jardins est la première suspecte. Son nid se trouve dans la terre du jardin ou sous une terrasse, et la colonne entre par un seuil, une fissure ou une aération. Suivez la file vers l’extérieur et photographiez son point d’entrée : c’est là que nous déposerons le gel.' },
    { q: 'Dans mon immeuble de la Plaine-la Prairie, je vois de toutes petites fourmis jaunes : est-ce grave ?', a: 'Pas pour votre santé, mais c’est tenace. Une fourmi pâle d’environ deux millimètres dans un immeuble chauffé évoque la pharaon. Rangez l’aérosol : il éparpille la colonie. Alertez le gestionnaire de l’immeuble et transmettez-nous un cliché ; ce traitement se mène au gel, si possible chez chaque voisin touché.' },
    { q: 'La Bièvre coule sous Cachan : rend-elle les fourmis plus présentes ?', a: 'La rivière en elle-même n’attire pas les fourmis. En revanche, une cave ou un rez-de-chaussée humide en bas de la vallée peut abîmer un plancher ou une lambourde, or c’est exactement le bois qu’affectionne la charpentière. Surveillez la sciure et les grosses fourmis sombres dans ces pièces.' },
    { q: 'Notre maison de la Cité-Jardins garde des menuiseries d’origine : risquent-elles la charpentière ?', a: 'Uniquement là où le bois a pris l’eau ou se dégrade. Vérifiez les appuis de fenêtre, les bas de portes, les marches et les poteaux extérieurs. Une sciure claire et de grosses ouvrières de 7 à 15 mm sont les deux indices à guetter ; dans ce cas, envoyez-nous une photo.' },
    { q: 'Les fourmis de mon muret en meulière doivent-elles être traitées ?', a: 'Non, tant qu’elles restent dehors : fourmi noire et fourmi des gazons ameublissent le sol et le débarrassent des débris, note l’université du Kentucky. Intervenez seulement si une file atteint une porte ou une fenêtre, en posant un appât sur son trajet plutôt qu’un insecticide sur le mur.' },
    { q: 'Nous tenons un restaurant à Cachan : pouvez-vous intervenir sans fermer ?', a: 'Oui. Au regard du règlement (CE) 852/2004, toute cuisine professionnelle doit tenir les nuisibles en échec. Notre exterminateur vient avant ou après le service, en véhicule banalisé sur demande, place le gel loin des aliments et vous remet une attestation. Une urgence à la veille d’une visite sanitaire ? L’horaire s’ajuste.' },
    { q: 'Je suis locataire d’un bailleur social à Cachan et les fourmis passent par les gaines : qui doit agir ?', a: 'Si la colonie circule dans les parties communes ou d’un logement à l’autre, c’est au bailleur de faire traiter l’ensemble. Écrivez-lui en joignant photos et dates. Un traitement limité à votre seul appartement risque de déplacer le problème chez un voisin.' },
    { q: 'Un nuage de fourmis ailées au-dessus du jardin, début juin : dois-je craindre un nid chez moi ?', a: 'Rien ne l’indique. Ces ailés sont des reproducteurs en vol nuptial, partis d’une pelouse ou d’un talus qui peut être celui du voisin. Le signal d’alerte, ce sont des ailés qui émergent jour après jour du même coin d’une pièce : là, le nid est intérieur ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).' },
    { q: 'Locataire à Cachan, je vois les fourmis passer par une fente du mur : le traitement est-il pour moi ?', a: 'Pas en principe. Une fente est un défaut de la construction, que le **propriétaire** doit faire traiter et réparer au nom du logement décent (loi de 1989). Signalez-la-lui par écrit, clichés datés à l’appui. Seule une invasion sans rapport avec le bâti resterait à votre charge.' },
    { q: 'Intervenez-vous le soir ou le dimanche à Cachan ?', a: 'Oui : nous tournons toute la semaine, dimanche et soirées compris. Cuisine de restaurant ou chambre d’enfant envahie relèvent de l’urgence et sont servies d’abord. Un appel au **07 68 07 72 19** ou un message WhatsApp avec photo suffit.' },
    { q: 'Pourquoi les fourmis reviennent-elles après une bombe insecticide ?', a: 'Parce que la bombe frappe à côté. D’après l’université de Californie, l’aérosol tue les fourrageuses touchées, jamais le nid ; d’après celle du Kentucky, les nébulisateurs ne parviennent pas jusqu’aux cachettes. Pendant ce temps, la reine pond et remplace les pertes.' },
    { q: 'Combien de temps faut-il pour que le gel fasse effet ?', a: 'Un mieux se remarque en général sous **48 h**. L’université de Californie table sur **5 à 10 jours** pour un net recul, la colonie entière pouvant résister quelques semaines. Un attroupement d’ouvrières sur les gouttes au début ne doit pas inquiéter : c’est le traitement qui part vers le nid.' },
    { q: 'Que faire dans la cuisine pendant que l’appât agit ?', a: 'Nettoyez comme d’habitude, mais sans laver ni toucher la piste et les points de gel. Fermez les aliments sucrés, les fruits et les croquettes dans des boîtes : moins il y a de nourriture disponible, plus les ouvrières prennent l’appât.' },
    { q: 'Le gel est-il accessible à mes enfants ou à mon chat ?', a: 'Le technicien le dépose par gouttes, au fond de recoins inaccessibles ou à l’intérieur de stations closes. Mentionnez à l’appel la présence d’un tout-petit ou d’un animal : il en tiendra compte et vous montrera chaque emplacement.' },
    { q: 'Comment reconnaître la fourmi pharaon de la fourmi noire des jardins ?', a: 'Regardez la couleur et le calendrier. Blonde, 2,5 mm au plus, active même en hiver dans un logement chauffé : pharaon. Noirâtre, 3 à 5 mm, présente surtout aux beaux jours et venue du dehors : fourmi des jardins. Les deux figurent en photo sur notre page [espèces de fourmis](/fourmis).' },
    { q: 'Petite bête sombre près du grille-pain : fourmi ou blatte ?', a: 'Observez la silhouette : la fourmi a un corps étranglé en trois sections, des antennes coudées, et suit ses congénères en file. Un jeune cafard est aplati, d’un seul tenant, et fuit la lumière pour se cacher. S’il s’agit de blattes, consultez notre page [cafards à Cachan](/cafards/cachan).' },
    { q: 'Les fourmis repassent trois mois après : êtes-vous couverts ?', a: 'Oui, pendant un an. Même espèce, même zone traitée : nous revenons sur place et reprenons le traitement. Deux conditions de bon sens : n’avoir vaporisé aucun insecticide sur les gouttes de gel, et nous appeler sans attendre.' },
    { q: 'Venez-vous aussi dans les communes qui bordent Cachan ?', a: 'Oui : [L’Haÿ-les-Roses](/fourmis/l-hay-les-roses), d’où descend la Bièvre, [Arcueil](/fourmis/arcueil), [Villejuif](/fourmis/villejuif) et [Bagneux](/fourmis/bagneux), côté Hauts-de-Seine. Toutes les autres villes du Val-de-Marne sont desservies elles aussi.' },
    { q: 'Par où commencer pour obtenir un prix à Cachan ?', a: 'Par une photo : la fourmi, puis son chemin, envoyés sur WhatsApp. Vous préférez parler ? Composez le **07 68 07 72 19**. L’espèce reconnue et l’ampleur jaugée, vous recevez un devis écrit, offert, qui ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Fourmis à Cachan (94230) : ce qu’il faut retenir avant d’appeler',
      points: [
        '**Prix** : 120 € TTC minimum en appartement ; maisons, jardins et professionnels chiffrés gratuitement ([tarifs](/tarifs/fourmis)).',
        '**Quatre suspectes** : la noire des jardins, la pharaon blonde des logements chauffés, la charpentière des bois mouillés, la fourmi des gazons sous les pavés.',
        '**Le chemin avant le produit** : nous cherchons par où entre la colonne, seuil, fissure ou gaine.',
        '**Un traitement par gel**, porté jusqu’à la reine par ses propres ouvrières.',
        '**Aucun aérosol** d’ici notre passage, sous peine d’éparpiller la colonie.',
        '**Un an de garantie**, et un document écrit à remettre au gestionnaire ou à l’inspecteur.',
        '**Sept jours sur sept**, urgences du soir et du dimanche comprises, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Chaque mesure citée ici (taille, longévité, délai d’action) renvoie à une université ou à une encyclopédie listée en sources ; les données sur Cachan proviennent de l’Insee et de Wikipédia. La vie d’une colonie est décrite dans notre article [fourmis : mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous hésitez sur la bestiole ? Passez par [identifier un nuisible](/identifier-nuisible) ; la méthode pas à pas figure sur notre [page de traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement des fourmis à Cachan : appâter, viser le nid, fermer le passage',
      intro: 'Colonne descendue d’un jardin en pente, pharaon disséminée dans les cloisons d’un immeuble, charpentières logées dans une menuiserie mouillée : à chaque cas son traitement.',
      items: [
        { t: 'Un appât adapté', x: 'Sucre, protéines ou gras : l’attrait varie d’une espèce et d’une saison à l’autre. Le gel est sélectionné pour coller à ce menu, puis déposé goutte à goutte là où passent les ouvrières.' },
        { t: 'Le nid, quand il est à portée', x: 'Sous un pavé, dans les joints d’un muret ou au cœur d’une boiserie, une fourmilière repérée reçoit un traitement direct de la part de notre technicien **Certibiocide**, en plus des gouttes de gel. Chez la charpentière, le produit va dans les galeries.' },
        { t: 'Les accès refermés', x: 'Remonter la file puis colmater : c’est le conseil de l’université du Kentucky pour les seuils, les menuiseries et les traversées de gaines. Vous repartez avec la liste des points à reprendre.' },
        { t: 'L’humidité et les plantations', x: 'Une boiserie sèche n’attire pas la charpentière, et l’université de Californie recommande de dégager le bas des murs, sans paillis ni végétation au contact.' },
        { t: 'Ce qu’il ne faut pas faire', x: 'Asperger la colonne pendant que le gel circule, enfumer la pièce : la fourmilière s’en sort indemne et réapparaît bientôt, par une autre fissure.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Cachan : ce que vous apporte notre société de désinsectisation, en six points',
      items: [
        { t: 'Un tarif connu d’avance', x: 'Le plancher est fixé à 120 € TTC en appartement ; tout autre cas se chiffre sur photo, sans frais.' },
        { t: 'L’espèce d’abord', x: 'Le choix du gel et de son emplacement découle de l’identification, jamais l’inverse.' },
        { t: 'La colonie visée', x: 'Le traitement est conçu pour atteindre la reine, pas pour masquer le problème une semaine.' },
        { t: 'Des intervenants formés', x: 'Chacun détient le Certibiocide et dose les produits professionnels au plus juste.' },
        { t: 'Des conseils sur le bâti', x: 'Joints, fissures, bois humide : vous savez ce qui laisse entrer les fourmis et comment le corriger.' },
        { t: 'Une base à quelques kilomètres', x: 'Saint-Maurice n’est pas loin : un contrôle à Cachan, du bas de la vallée jusqu’aux coteaux, s’organise sans peine.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Cachan : préparer notre visite sans compromettre le traitement',
      faire: [
        'Mettre sous couvercle **confiture, miel, sucre** et biscuits.',
        'Ramasser la **gamelle** de l’animal après le repas.',
        'Situer l’endroit où la colonne **franchit le mur**.',
        'Prendre un **gros plan** d’une ouvrière, objet de taille connue à côté.',
        'Signaler toute **sciure** ou fourmi ailée.',
      ],
      eviter: [
        'Vaporiser un **insecticide** sur la piste.',
        'Utiliser un **diffuseur** ou fumigène.',
        'Effacer la piste au **détergent** la veille de notre visite.',
        'Semer des **boîtes-pièges** achetées au supermarché.',
        'Boucher l’accès avant que nous l’ayons vu.',
      ],
      note: 'Si l’invasion se cantonne aux placards et au plan de travail, notre guide [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aidera.',
    },
    tarifsIntro: 'À Cachan, trois éléments fixent le coût d’un traitement anti-fourmis : quelle fourmi, quelle superficie, et s’il faut inclure un extérieur ou plusieurs appartements. Le chiffre vous est donné à distance, sur photos.',
    garantie: {
      titre: 'Fourmis revenues à Cachan : comment fonctionne notre garantie',
      paras: [
        'Avant de retraiter, nous cherchons la cause d’un retour : colonie voisine qui a trouvé une brèche (jardin d’à côté, cloison commune, appartement du dessus), boiserie toujours humide, ou aérosol qui a tué les porteuses avant qu’elles livrent le gel.',
        'Durant **douze mois**, la réapparition de la même espèce là où nous sommes passés nous fait revenir. Quand l’origine se situe dans les parties communes ou chez un voisin, notre rapport écrit devient une pièce à transmettre au gestionnaire de l’immeuble.',
      ],
    },
    pros: {
      titre: 'Professionnels, bailleurs et établissements de Cachan : un plan contre les fourmis',
      intro: 'Commerces du centre et de la Plaine, résidences des onze bailleurs sociaux, écoles, équipements culturels, centre médico-social : à Cachan, une piste de fourmis peut toucher bien plus qu’une cuisine. Nous adaptons chaque intervention et la documentons par écrit.',
      items: [
        { t: 'Restauration et commerces alimentaires', x: 'Passage entre deux services, gouttes placées à l’écart de toute denrée, document à présenter à l’inspecteur (règlement (CE) 852/2004).' },
        { t: 'Bailleurs sociaux et syndics', x: 'Tournée de tous les appartements déclarés et des espaces partagés, parade adaptée à la pharaon, avec un rapport par foyer.' },
        { t: 'Écoles et équipements publics', x: 'Locaux chauffés sans interruption : diagnostic soigneux de l’espèce, gouttes invisibles, venue en dehors de l’accueil du public.' },
        { t: 'Bureaux et locaux d’activité', x: 'Cuisines d’équipe, salles de pause, réserves : repérage des pistes et traitement ciblé, en véhicule banalisé si besoin.' },
      ],
    },
    prevention: {
      titre: 'Cachan : cinq habitudes pour que les fourmis restent dehors après le traitement',
      items: [
        { t: 'Les seuils', x: 'Un jour visible sous la porte ou autour d’une porte-fenêtre ? Joint neuf ou bas de porte à brosse.' },
        { t: 'Les murets et façades', x: 'Rejointoyez les murets en pierre collés à la maison et rebouchez les fissures de soubassement.' },
        { t: 'Les bois', x: 'Corrigez fuites et débordements de gouttière, aérez la cave, éloignez du mur bûches et vieux piquets.' },
        { t: 'Les plantations', x: 'Gardez une bande dégagée au pied des façades, sans paillis ni jardinières contre le mur.' },
        { t: 'La cuisine', x: 'Essuyez le sucre renversé, ne laissez pas de fruits mûrs sur le plan de travail, videz la poubelle le soir.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Cachan (94230) : notre société de désinsectisation intervient vite',
      paras: [
        'Réserve de boulangerie colonisée avant une visite d’hygiène, berceau envahi, essaim surgi du parquet : ces **urgences** passent devant tout le reste, en soirée comme un jour férié.',
        'Un cliché sur WhatsApp ou un coup de fil au **07 68 07 72 19**, et nous revenons vers vous avec un montant et un rendez-vous. Notre **exterminateur** charge à Saint-Maurice ce qu’il faut pour chacune des quatre fourmis décrites ici.',
      ],
    },
    mairieNote: 'À Cachan, des fourmis issues des parties communes concernent le bailleur ou le syndic, à contacter en priorité. Faute de réaction, et si l’hygiène du logement se dégrade, la mairie peut être alertée.',
  },
}

export default fiche
