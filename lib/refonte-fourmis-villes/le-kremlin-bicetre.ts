// Fourmis au Kremlin-Bicêtre (94270) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94043) et dossier maquettes/outils/derat-blocs/dossiers/le-kremlin-bicetre.txt (extrait Wikipédia).
// Voisines retenues : Gentilly (extrait Wikipédia du Kremlin-Bicêtre, « commune voisine », et limite communale citée par l’article de Gentilly),
// Villejuif (article Villejuif : « limite du Kremlin-Bicêtre et d’Ivry »), Ivry-sur-Seine (article Ivry : bordée à l’ouest par Le Kremlin-Bicêtre).
// Photos : aucune de celles des pages souris et cafards du Kremlin-Bicêtre (vérifié le 19/12).
// Écartés par prudence : date de création de la commune (1896 dans l’article du Kremlin-Bicêtre, 1897 dans celui de Gentilly), nom du centre
// commercial et de l’usine de charcuterie, noms des écoles privées, des bailleurs et des personnes, altitude (valeur manquante), distance
// depuis Saint-Maurice et « caves profondes » (ancienne page seulement), situation du square François-Mitterrand et de la rue du Général-Leclerc
// dans un quartier (non précisée).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94043', 'Le Kremlin-Bicêtre')
const WIKI_VILLE = wiki('Le Kremlin-Bicêtre', 'porte d’Italie, ville sans cours d’eau, sols construits à 90 %, parc de logements, D7 et transports, hôpital et fort, histoire des lotissements, parc Pinel')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Au Kremlin-Bicêtre, la fourmi qui longe votre plinthe dispose de très peu de terre : les espaces construits couvrent plus de 90 % de la commune. Elle niche donc au pied d’un arbre, sous les pavés d’une cour, dans la courette d’un pavillon ou, pour la plus petite, à l’intérieur même d’un immeuble chauffé. Nous mettons un nom sur l’espèce, suivons son chemin jusqu’à la fissure qu’elle emprunte, puis lui laissons un gel qu’elle ira partager avec sa reine.',
  societe: {
    titre: 'Société de désinsectisation au Kremlin-Bicêtre (94270) : fourmis d’immeubles, de cours et de squares aux portes de Paris',
    paras: [
      'Sur **1,54 km²** vivent **24 110 personnes**, soit **15 647 habitants au km²** selon le recensement Insee diffusé via geo.api.gouv.fr. Au nord, la commune touche Paris, porte d’Italie ; l’ancienne nationale 7, rebaptisée D7, y pénètre la première en descendant vers le sud. Wikipédia précise qu’aucun cours d’eau ne la parcourt et qu’en 2017 les espaces construits occupaient **90,12 %** du territoire, sans un hectare agricole ni boisé. Les fourmis composent avec ce décor minéral : elles prennent le moindre carré de sol, et l’une d’elles se passe même tout à fait du dehors.',
      'Celles que vous voyez dans la cuisine ne forment qu’une avant-garde : des ouvrières chargées de rapporter sucre, miettes ou graisse à un nid qui reste caché. Il se loge sous le dallage d’une cour, dans une jardinière, derrière une faïence ou au creux d’une cloison tiède. Le travail de notre **société de désinsectisation** consiste à reconnaître l’espèce, à retrouver la fente qui lui sert de porte, puis à lui confier un appât qu’elle transporte elle-même jusqu’à la reine.',
      'Nos techniciens partent de **Saint-Maurice**, autre commune val-de-marnaise, et gagnent la ville par le périphérique ou l’A6b, du lundi au dimanche et jusque tard le soir. Contre d’autres nuisibles, nos équipes interviennent aussi ici : [souris](/souris/le-kremlin-bicetre), [acariens](/acariens/le-kremlin-bicetre), [anthrènes](/anthrenes/le-kremlin-bicetre), [frelons](/destruction-nid-frelon/le-kremlin-bicetre), rats ([dératisation au Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre)).',
    ],
  },
  chiffres: [
    { valeur: '15 647 hab/km²', texte: 'mesurés par geo.api.gouv.fr dans la commune. Une colonie logée dans une gaine technique y gêne plusieurs foyers d’un coup : avertir le palier fait partie de la riposte.', source: GEO },
    { valeur: '93,6 %', texte: 'du parc de logements se compose d’appartements, et 5,5 % seulement de maisons, selon les chiffres 2020 repris par Wikipédia. La fourmi se combat donc ici d’abord en immeuble : rez-de-chaussée sur cour, cuisine du troisième, parties communes.', source: WIKI_VILLE },
    { valeur: '5 000 à 15 000', texte: 'fourmis : c’est l’effectif d’une colonie de Lasius niger, qui gonfle ou fond au gré des saisons (Wikipédia). La procession de l’évier n’en montre qu’un échantillon ; l’appât, lui, agit au cœur du nid.', source: WIKI_LASIUS },
    { valeur: '7 à 15 mm', texte: 'de long chez l’ouvrière charpentière, record des quatre espèces décrites sur cette page. Faute de rivière au Kremlin-Bicêtre, ce sont une fuite sous évier, une gouttière percée ou une condensation tenace qui préparent le bois mouillé ou dégradé dont elle a besoin.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis au Kremlin-Bicêtre : de l’hôpital au cimetière, cinq lieux où elles trouvent refuge',
    intro: 'D’après Wikipédia, la ville compte peu d’espaces verts rapportés à sa population, et un seul parc d’une surface importante, le **parc Pinel**. Cinq lieux photographiés dans la commune montrent où les fourmis s’abritent, et comment certaines finissent dans les appartements.',
    zones: [
      {
        nom: 'Le domaine de l’hôpital Bicêtre et son parc',
        texte: 'Ici, un château brûla en 1371 puis en 1411, avant qu’un hôpital ne le remplace à partir de **1632**. L’**hôpital Bicêtre** demeure un important centre hospitalier, où l’on enseigne aussi la médecine et les soins infirmiers. Devant ses façades, le **parc de Bicêtre** déroule allées pavées, graminées hautes et pelouses : un habitat pour fourmis des gazons et fourmis noires. Dans les grands bâtiments chauffés sans interruption, autre histoire : les hôpitaux comptent parmi les lieux où la pharaon peut prospérer toute l’année, d’où l’identification obligatoire de chaque fourmi minuscule avant tout traitement.',
        photo: photoVille('le-kremlin-bicetre', 'parc-de-bicetre.jpg', 'Allée pavée, graminées hautes et pelouse du parc de Bicêtre devant les bâtiments de l’hôpital au Kremlin-Bicêtre', 'Le **parc de Bicêtre**, au pied de l’hôpital : pavés et graminées abritent des fourmis de plein air, sans rapport avec celles qui vivent dans un bâtiment chauffé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Bic%C3%AAtre_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-10-24_-_1.jpg'),
      },
      {
        nom: 'Parc Pinel : la grande pelouse de la commune',
        texte: 'Seul grand parc de la ville selon Wikipédia, le **parc Pinel** offre pelouses, massifs et pieds d’arbres. La fourmi noire des jardins peut y creuser ses galeries et recycle les débris végétaux, rôle utile selon l’université du Kentucky. Ces colonies deviennent votre affaire seulement si vous occupez un rez-de-chaussée proche d’un espace vert : une piste suit un muret, traverse le trottoir, passe sous une porte mal jointe.',
        photo: photoVille('le-kremlin-bicetre', 'jardin-quartier.jpg', 'Le parc Pinel en été au Kremlin-Bicêtre', 'Le **parc Pinel** en été : la plus vaste réserve de terre de la ville, où les fourmis des pelouses travaillent sans gêner personne, tant qu’elles y restent.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Kremlin-Bic%C3%AAtre_2022_14.jpg'),
      },
      {
        nom: 'Rue du Général-Leclerc : des immeubles anciens',
        texte: 'Volets battants et façades sur rue : le bâti ancien de la **rue du Général-Leclerc** cumule les défauts que les fourmis exploitent : joints fendus, plinthes décollées, passages de canalisations jamais rebouchés. Une colonie de fourmis noires logée dans la cour gagne ainsi une cuisine de rez-de-chaussée, puis l’étage par la colonne d’évacuation. Et si un plancher ou une poutre a pris l’eau lors d’une fuite ancienne, voilà précisément le bois que recherche la charpentière.',
        photo: photoVille('le-kremlin-bicetre', 'rue-du-general-leclerc.jpg', 'Immeubles anciens à volets battants rue du Général-Leclerc au Kremlin-Bicêtre', 'Des **immeubles anciens rue du Général-Leclerc** : joints fatigués et vieux passages de tuyaux servent d’escalier aux fourmis d’un étage à l’autre.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Kremlin-Bic%C3%AAtre_-_rue_du_G%C3%A9n%C3%A9ral-Leclerc.jpg'),
      },
      {
        nom: 'Cimetière communal : de longues allées minérales',
        texte: 'Allées rectilignes, arbres taillés, tombes de granit : le **cimetière communal** offre aux fourmis des gazons sable et pierres posées à plat. Elles y sont à leur place. Ce décor reproduit en grand une cour pavée ou l’allée dallée d’un pavillon, où une colonie de Tetramorium qui rejette du sable fin ne devient gênante qu’en trouvant un seuil disjoint.',
        photo: photoVille('le-kremlin-bicetre', 'cimetiere-allees.jpg', 'Longue allée bordée d’arbres taillés et de tombes en granit au cimetière du Kremlin-Bicêtre', 'Une **allée du cimetière** : bordures, pierres plates et sable, l’univers des petites fourmis brunes des dallages, qui y vivent sans nuire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cimeti%C3%A8re_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2026-09-19_-_1.jpg'),
      },
      {
        nom: 'Square François-Mitterrand : une haie au milieu des immeubles',
        texte: 'Toboggan, sol souple, **haute haie taillée** : le square François-Mitterrand ressemble à ces petits jardins publics qui ponctuent les rues d’immeubles. Au pied de la haie, terre meuble et feuilles mortes hébergent sans peine une colonie, que les goûters des enfants nourrissent. Le square relève de la commune, pas de nous. Pour l’immeuble d’en face, le trajet à surveiller : bordure, trottoir, façade, puis fenêtre de cuisine entrouverte.',
        photo: photoVille('le-kremlin-bicetre', 'square-francois-mitterrand.jpg', 'Toboggan bleu, sol souple et haute haie taillée du square François-Mitterrand au Kremlin-Bicêtre', 'Le **square François-Mitterrand** : au pied de la haie, une colonie trouve terre et miettes ; elle ne devient un souci que si elle prend le chemin d’un logement.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Kremlin-Bic%C3%AAtre_-_Square_Fran%C3%A7ois-Mitterrand_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles au Kremlin-Bicêtre : laquelle traverse votre cuisine ?',
    intro: 'Une fourmi de cour et une fourmi jaune sortie d’une prise au quatrième étage n’ont ni le même nid ni les mêmes goûts : photographiez l’insecte à côté d’une pièce, puis comparez avec ces quatre portraits.',
    items: [
      {
        nom: 'Lasius niger, la fourmi noire des jardins',
        texte: 'Teinte brun-noir, longueur de **3 à 5 mm**. Entre **5 000 et 15 000** fourmis composent la colonie selon la saison, et leur reine atteint couramment une vingtaine d’années ; en élevage de laboratoire, l’une a tenu **28 ans et 8 mois**. Nid en terre ou sous une dalle, sorties en colonne vers le sucre : dans cette commune d’immeubles, elle arrive des cours, des courettes et des pieds d’arbres jusqu’aux cuisines de plain-pied.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle qui quitte une cour pavée ou un square pour rejoindre une cuisine de rez-de-chaussée.' },
      },
      {
        nom: 'Monomorium pharaonis, la fourmi pharaon',
        texte: 'Couleur paille, **1,5 à 2,5 mm** : à l’œil nu, on dirait un grain de poussière qui se déplace. Jardins et trottoirs ne l’intéressent pas : ses quartiers, ce sont les **bâtiments chauffés** (immeubles, hôpitaux, résidences), où elle se cache derrière les doublages, dans les gaines et près des robinets, été comme hiver. L’université de Californie le note : une pulvérisation abat les ouvrières exposées sans toucher au nid ; seul un gel spécifique, déposé chez chaque voisin concerné, la fait reculer.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : aperçue en plein hiver dans un appartement en étage, elle vient de l’intérieur du bâtiment, pas de la rue.' },
      },
      {
        nom: 'Camponotus ligniperda, la fourmi charpentière',
        texte: 'Le poids lourd : **7 à 15 mm** chez l’ouvrière, environ **19 mm** chez la reine. Le bois ne la nourrit pas, il lui sert de logement creusé, et uniquement dans une pièce **mouillée ou déjà dégradée**. L’essaimage tombe surtout en **mai-juin**, et peut s’étirer jusqu’en août. Un parquet après dégât des eaux ou un dormant pourri lui suffisent ; un cône de sciure fine la dénonce.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un immeuble ancien ou un pavillon de lotissement, elle révèle un bois mouillé ou abîmé à repérer.' },
      },
      {
        nom: 'Tetramorium, la fourmi des gazons',
        texte: 'Petite fourmi brun sombre, elle s’établit sous le gazon, les **dallages** et les **pavés**. Ses colonies se trahissent par des pincées de sable fin entre deux pavés ou le long d’une dalle de cour. Elle vit en général dehors et ne mérite une intervention que si elle se faufile par un seuil, un joint de façade ou une lézarde de rez-de-chaussée.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : petite et sombre, elle creuse sous les pavés des cours et des allées, au cimetière comme devant les pavillons.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis au Kremlin-Bicêtre : ville de locataires, pavillons d’autrefois et hivers au chaud',
    paras: [
      'Selon la typologie de Météo-France, la ville relève d’un climat **océanique altéré** : hivers froids, printemps peu arrosé. Les fourmilières de plein air s’engourdissent l’hiver et se réveillent aux premiers jours tièdes, quand les colonnes reviennent sur les appuis de fenêtre. Une file encore active en janvier dans un immeuble chauffé raconte autre chose : l’espèce vit dans le bâtiment. Aux beaux jours apparaissent aussi des ailés, reines et mâles partis fonder ailleurs. S’ils émergent d’un placard ou d’une plinthe trois matins de suite, cherchez le nid chez vous ([fourmis volantes dans la maison](/blog/fourmis-volantes-maison)).',
      'Wikipédia relève **93,6 %** d’appartements, une part de logements sociaux passée à **31,2 %** du parc de résidences principales en 2020, et **28,2 %** de propriétaires occupants (44,8 % pour tout le Val-de-Marne). Une infestation se règle rarement en solo : lettre au propriétaire ou au syndic, mot aux voisins, parfois passage dans les communs. Notre attestation sert à appuyer ces démarches.',
      'L’histoire a façonné ce bâti. Au XIXe siècle, briqueterie et peausserie s’installent, l’**avenue de Fontainebleau** se borde d’immeubles de rapport et de dépôts de tramways, tandis qu’à l’arrière, jusqu’à l’hospice, se développe un habitat pavillonnaire ; des lotissements et des habitations à bon marché suivent à partir des années 1920. Dans ces maisons, aujourd’hui **5,5 %** des logements, une courette, un jardinet ou une terrasse dallée suffit à loger une colonie à deux pas de la cuisine.',
      'En 2017, les espaces ouverts ne représentaient que **9,88 %** de la commune : les fourmis de plein air y vivent serrées, et la moindre plate-bande au pied d’une façade peut servir de base de départ. Au square, elles retournent la terre et font disparaître les débris, et l’université du Kentucky recommande de n’agir que lorsqu’elles pénètrent dans une construction ou provoquent des dégâts. Chez soi, il suffit déjà d’éloigner des murs jardinières, paillis et plantes grimpantes, ces passerelles vers les fenêtres que pointe aussi l’université de Californie dans ses conseils.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis au Kremlin-Bicêtre (94270) : quatre temps, de la photo au dernier contrôle',
    etapes: [
      { t: 'Le cliché', x: 'Une fourmi photographiée de près à côté d’une pièce de monnaie, plus une vue de l’endroit où elle circule : le tout part sur WhatsApp, ou bien appelez-nous au **07 68 07 72 19**. Le tarif tombe avant tout déplacement : **dès 120 € TTC** si vous vivez en appartement, devis offert pour un pavillon, une cour, une boutique ou une copropriété ([tarifs du traitement anti-fourmis](/tarifs/fourmis)).' },
      { t: 'La filature', x: 'Une fois chez vous, notre technicien remonte la colonne jusqu’à sa brèche : joint de crédence, boîtier électrique, percement de l’évacuation, jour sous la porte palière, seuil sur cour. Dehors, il soulève une dalle et examine jardinières et boiseries.' },
      { t: 'Le gel pour la reine', x: 'Sur le parcours, il dépose en gouttelettes un **gel appât professionnel**, choisi selon l’espèce. Chargées de ce repas, les ouvrières regagnent la fourmilière et le partagent jusqu’à la reine. Si le nid se laisse atteindre, dans la terre d’une cour ou au cœur d’une boiserie, il subit en plus un traitement localisé. Chacun de nos techniciens est titulaire du **Certibiocide**.' },
      { t: 'Le bouchage et la suite', x: 'Nous colmatons les brèches trouvées, ou vous indiquons comment le faire. L’effet se constate en général sous **48 h**, mais il faut parfois compter des semaines avant que toute la colonie s’éteigne. Une vérification suit, avec un second passage si besoin. La **garantie court douze mois** ; sur demande, nous rédigeons une attestation destinée au bailleur, au syndic ou à l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis au Kremlin-Bicêtre (94270) : cinq scénarios d’une ville d’immeubles',
    cas: [
      { t: 'Une colonne partie de la cour', x: 'Rez-de-chaussée d’un immeuble ancien : chaque après-midi, des fourmis noires traversent la cuisine en venant de la cour pavée, sous laquelle se cache le nid. Gel le long de la colonne et devant le seuil, joint refait, et le pot de fleurs qui sert d’étape vous est signalé.' },
      { t: 'Une poussière jaune qui bouge, en étage et en hiver', x: 'Près de l’évier, d’une plinthe voisine du radiateur ou d’une prise, elles reviennent malgré les aérosols. Tout évoque la pharaon. Traitement au gel uniquement, aucune pulvérisation, et des conseils pour alerter bailleur ou syndic si le voisinage est atteint : soigner un seul appartement pousserait la colonie à migrer derrière une cloison.' },
      { t: 'Une piste dans une boutique alimentaire', x: 'Avenue de Fontainebleau, où un centre commercial a remplacé une ancienne usine de charcuterie, une réserve attire les fourmis comme ailleurs. Nous venons quand le rideau est baissé, posons nos appâts à distance des denrées et laissons un rapport à classer avec vos documents d’hygiène (règlement (CE) 852/2004).' },
      { t: 'Des ailés au pied d’une plinthe, en mai', x: 'Des dizaines d’ailés dans le séjour, trois jours d’affilée, au même endroit : la colonie habite sous un parquet ou derrière une contre-cloison. Après identification, nous localisons la cavité, la traitons directement, et recherchons la source d’humidité si c’est une charpentière.' },
      { t: 'Des copeaux sous la fenêtre d’un pavillon', x: 'Maison de lotissement : sous un appui en bois, un petit amas de copeaux fins, et des fourmis sombres dépassant le centimètre. La charpentière creuse un dormant gorgé d’eau. Galeries traitées, puis diagnostic de l’humidité (descente pluviale, joint de vitrage, buée) : un bois qui reste mouillé la verrait revenir.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis au Kremlin-Bicêtre : à qui revient la facture, locataire, bailleur ou syndic ?',
    paras: [
      'Louer impose de fournir un logement **décent** : d’après service-public.fr, qui s’appuie sur l’article 6 de la loi du 6 juillet 1989, cela suppose un logement débarrassé des nuisibles et des parasites. Si la colonie était là avant votre arrivée, ou si elle exploite une faiblesse du bâtiment (joint béant, menuiserie pourrie), son traitement incombe en principe au **propriétaire**. Un courrier avec photos datées lance la démarche.',
      'Une colonie arrivée en cours de bail, confinée à votre cuisine, se traite en général aux frais du locataire, comme l’entretien courant. Ici, près d’un logement principal sur trois appartient au parc social : le problème prend vite la dimension d’une résidence entière. Plusieurs appartements touchés, ou des pistes issues des communs : la décision revient au **bailleur** ou au **syndic**, qui commande une intervention globale ; la dépense des parties communes peut ensuite être répercutée sur les charges locatives.',
      'Propriétaire de votre pavillon, vous payez le traitement vous-même ; un commerçant de l’alimentation doit démontrer qu’il garde les nuisibles sous contrôle. Notre attestation nomme l’espèce, liste les pièces visitées et les accès bouchés, de quoi étayer un courrier ([location, copropriété : qui paie les nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir contre les fourmis dans un appartement du Kremlin-Bicêtre ?', a: 'Le tarif démarre à **120 € TTC**. Pavillon avec courette, cour d’immeuble, parties communes, boutique : chiffrage gratuit sur photos, aucune visite préalable facturée ([tous nos tarifs fourmis](/tarifs/fourmis)).' },
    { q: 'J’habite en étage près de l’hôpital Bicêtre et je vois des fourmis jaunes minuscules : d’où viennent-elles ?', a: 'Une fourmi couleur paille de deux millimètres, en étage et jusqu’en hiver, correspond à la pharaon, hôte des bâtiments chauffés qui voyage par les cloisons et les gaines. Évitez tout spray, photographiez-la pour nous, et prévenez bailleur ou syndic si vos voisins en signalent.' },
    { q: 'Des fourmis sortent de la cour pavée de mon immeuble ancien : faut-il traiter toute la cour ?', a: 'Rarement. Sous les pavés, la colonie peut rester des années sans gêner quiconque. Le traitement se concentre sur la piste, côté appartement et au seuil, puis bouchons le joint qui lui sert d’entrée. Si plusieurs logements du rez-de-chaussée sont touchés, le syndic peut faire intervenir sur les parties communes.' },
    { q: 'Mon pavillon de lotissement a une petite cour dallée : comment empêcher les fourmis d’entrer ?', a: 'Libérez le pied des murs (pots, paillis, grimpantes), reprenez les joints du seuil et de la baie, enfermez le sucré. Si une colonne passe malgré tout, un gel posé sur son chemin finit sous les dalles, au cœur du nid.' },
    { q: 'Je vis tout près du parc Pinel : est-ce lui qui m’envoie des fourmis ?', a: 'Peut-être, sans certitude : un pied d’arbre d’alignement, une jardinière ou une cour dallée peuvent aussi loger la colonie. Le parc, espace public, ne se traite pas. L’essentiel est la porte d’entrée chez vous, où nous plaçons le gel avant de colmater.' },
    { q: 'Je tiens un restaurant près de l’avenue de Fontainebleau : intervenez-vous en dehors du service ?', a: 'Oui : tôt le matin, après la fermeture ou un jour de relâche. Pour tout établissement qui manipule des aliments, le règlement (CE) 852/2004 impose la maîtrise des nuisibles. Appâts éloignés des produits, venue possible en véhicule banalisé, attestation remise pour les inspecteurs : votre clientèle ne remarque rien.' },
    { q: 'Notre résidence sociale a des fourmis dans plusieurs logements : qui doit intervenir ?', a: 'Le **bailleur**, à condition que les locataires l’alertent par écrit. Face à une espèce qui circule dans les colonnes techniques, soigner un appartement isolé déplace simplement la colonie. Nous organisons un traitement coordonné, porte après porte puis dans les communs, avec une fiche par foyer.' },
    { q: 'Des fourmis dans ma cuisine en janvier, au Kremlin-Bicêtre : est-ce normal ?', a: 'Dehors, l’hiver met les fourmilières en veille. Une piste bien vivante en janvier, dans un immeuble chauffé, trahit donc une espèce domiciliée à l’intérieur, par exemple la pharaon si les insectes sont jaune pâle et minuscules. Une photo suffit pour confirmer et choisir le bon gel.' },
    { q: 'Ma maison ancienne, entre l’avenue et l’hôpital, a subi un dégât des eaux : faut-il craindre la charpentière ?', a: 'Oui, elle recherche justement le **bois humide ou abîmé**, et seul un traitement du nid dans la boiserie l’en déloge. Passez en revue planchers, solives, chambranles et lambris qui ont pris l’eau. Une pincée de sciure fine sous une boiserie, et de grandes fourmis noires de 7 à 15 mm qui rôdent autour : appelez sans attendre la saison des ailés.' },
    { q: 'Aucune rivière ne traverse la ville : d’où vient l’humidité qui attire la charpentière ?', a: 'Du bâti lui-même : gouttière percée, joint de douche défaillant, cave sans aération, buée qui imbibe un dormant. L’université du Kentucky le rappelle, cette fourmi choisit un bois mouillé ou déjà altéré. En traitant le nid, nous vous montrons aussi la fuite à réparer.' },
    { q: 'Pourquoi l’aérosol acheté en grande surface ne suffit-il jamais ?', a: 'Parce qu’il abat les fourmis touchées et rate le nid, constate l’université de Californie, et l’université du Kentucky ajoute que les fumigènes automatiques n’atteignent pas les insectes cachés. La reine continue de pondre, et le produit resté sur la piste détourne ensuite les ouvrières du gel.' },
    { q: 'Le gel posé, combien de jours avant d’être tranquille ?', a: 'Comptez en général **48 h** pour un premier effet visible. L’université de Californie évoque 5 à 10 jours pour une baisse marquée grâce à un appât, et quelques semaines pour en finir avec toute la colonie. Des fourmis agglutinées sur le gel au début ? Tant mieux, elles le portent au nid.' },
    { q: 'Pendant que l’appât travaille, que faire et ne pas faire ?', a: 'Ne touchez pas à la piste : pas d’éponge, pas de spray, et les gouttes de gel restent où elles sont. Rangez au contraire sucre, miel, fruits mûrs et croquettes dans des boîtes : l’appât doit devenir le repas le plus accessible du logement.' },
    { q: 'Un bébé ou un chat vit chez moi : le gel est-il un problème ?', a: 'Les touches de gel sont minimes et cachées : fissures, arrière du frigo, boîtiers clos. Annoncez dès l’appel la présence d’un nourrisson, d’un chat ou d’un chien ; avant de partir, le technicien vous fait le tour des emplacements choisis.' },
    { q: 'Fourmis ou jeunes cafards : comment faire la différence ?', a: 'Regardez la silhouette : taille pincée, antennes coudées et marche en file pour la fourmi ; corps trapu, sans étranglement, et fuite immédiate quand la lumière jaillit pour le jeune cafard. Contre les blattes, la méthode diffère : consultez notre page [cafards au Kremlin-Bicêtre](/cafards/le-kremlin-bicetre).' },
    { q: 'Des fourmis volantes devant ma fenêtre en juin : viennent-elles forcément de chez moi ?', a: 'Non, ces reines et ces mâles en plein essaimage peuvent venir d’un square ou d’une cour voisine. Inquiétez-vous s’ils surgissent d’un placard ou d’une plinthe plusieurs jours d’affilée : le nid est alors chez vous.' },
    { q: 'Et si elles reviennent malgré tout ?', a: 'Douze mois durant, si la même espèce reparaît là où nous sommes intervenus, nous repassons constater et compléter le traitement. De votre côté, deux règles : ne jamais vaporiser sur nos gouttes de gel, et nous écrire dès les premières éclaireuses, avant qu’une nouvelle piste s’organise.' },
    { q: 'Pouvez-vous intervenir en urgence le soir ou le dimanche au Kremlin-Bicêtre ?', a: 'Oui, notre planning couvre les sept jours, soirées incluses. Une chambre de nourrisson envahie ou une cuisine de restaurant avant inspection passent devant le reste. Pour caler l’horaire : WhatsApp avec photo, ou le **07 68 07 72 19**.' },
    { q: 'Intervenez-vous dans les communes qui touchent Le Kremlin-Bicêtre ?', a: 'Oui. Trois voisines val-de-marnaises sont couvertes par nos techniciens : [Gentilly](/fourmis/gentilly), traversée par la Bièvre, [Villejuif](/fourmis/villejuif) et [Ivry-sur-Seine](/fourmis/ivry-sur-seine).' },
    { q: 'Comment obtenir un devis pour des fourmis au Kremlin-Bicêtre ?', a: 'Une photo de l’insecte et de son trajet sur WhatsApp, ou un coup de fil au **07 68 07 72 19**. En retour : le nom de l’espèce, une estimation de la colonie et un prix écrit, offert, qui ne vous lie pas.' },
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
      titre: 'Se débarrasser des fourmis au Kremlin-Bicêtre (94270) : 7 repères pour bien agir',
      points: [
        '**Budget** : dès 120 € TTC pour un appartement ; pavillon, cour, boutique ou copropriété sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Quatre espèces en cause** : fourmi noire des cours, pharaon des immeubles chauffés, charpentière des boiseries mouillées, fourmi brune des pavés.',
        '**Ville d’immeubles** : par les gaines, une colonie gagne l’appartement voisin, alors prévenez palier, bailleur ou syndic.',
        '**Viser la reine** : un gel professionnel adapté, transporté au nid par les ouvrières.',
        '**Pas d’aérosol** avant notre passage : il épargne la fourmilière et rend l’appât moins appétissant.',
        '**Un an de garantie**, attestation fournie sur simple demande.',
        '**Toute la semaine**, soirées et dimanche inclus, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Âge d’une reine, gabarit des ouvrières, vitesse d’action d’un appât : tous les chiffres de la page proviennent d’universités ou d’encyclopédies référencées dans les sources. Pour voir les espèces côte à côte : [les fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Un insecte que vous n’arrivez pas à nommer ? Notre [outil d’identification des nuisibles](/identifier-nuisible) pose les bonnes questions, et la page [traitement des fourmis](/services/fourmis) décrit notre protocole.',
    methodes: {
      titre: 'Gel, nid, joints : comment se passe le traitement des fourmis au Kremlin-Bicêtre',
      intro: 'Fourmis noires d’une cour, pharaon des gaines, charpentières d’un dormant : à chaque cas son outil.',
      items: [
        { t: 'Un appât calibré', x: 'Selon la saison et l’espèce, une colonie réclame du sucré, des protéines ou du gras. Le gel choisi en conséquence est semé en points discrets sur la piste ; les ouvrières le distribuent jusqu’à la reine.' },
        { t: 'Le nid attaqué de front', x: 'Sous un pavé, dans un bac ou une boiserie creusée, le nid accessible reçoit un traitement direct par notre technicien **Certibiocide**, en renfort de l’appât. Chez la charpentière, ce sont les galeries du bois qui sont ciblées.' },
        { t: 'Les accès fermés', x: 'Suivre la piste jusqu’à l’entrée, puis fermer seuils, bas de fenêtres, passages de câbles et de tuyaux : l’université du Kentucky décrit cette démarche. Nous les relevons un à un pendant la visite.' },
        { t: 'L’eau et les abords', x: 'Un bois sec laisse la charpentière indifférente, un pied de façade dégagé coupe des passages. Nous pointons fuites, descentes pluviales à reprendre et végétation à reculer, ce que recommande aussi l’université de Californie.' },
        { t: 'Ce que nous refusons', x: 'Ni spray sur les pistes pendant que l’appât agit, ni fumigène qui épargne les nids : l’illusion d’un sol net dure deux jours.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis au Kremlin-Bicêtre : six atouts de notre société de désinsectisation',
      items: [
        { t: 'Un tarif clair', x: 'Un appartement se traite dès 120 € TTC ; pour le reste, chiffrage écrit et gratuit sur simple photo.' },
        { t: 'La bonne espèce', x: 'Pharaon, noire des jardins, charpentière, fourmi des pavés : à chacune son gel et sa faiblesse.' },
        { t: 'La colonie entière', x: 'Ce qui compte pour nous, c’est l’élimination de la colonie, et non deux jours de répit sur le plan de travail.' },
        { t: 'Une formation reconnue', x: 'Techniciens titulaires du Certibiocide, produits professionnels autorisés, dosés au plus juste et hors d’atteinte.' },
        { t: 'Un œil sur le bâtiment', x: 'Joints, seuils, bois mouillé : la cause de l’invasion vous est expliquée.' },
        { t: 'Une équipe voisine', x: 'Depuis Saint-Maurice, revenir contrôler au Kremlin-Bicêtre ne pose aucune difficulté, de la porte d’Italie au parc Pinel.' },
      ],
    },
    attente: {
      titre: 'Avant la venue du technicien au Kremlin-Bicêtre : à faire, à proscrire',
      faire: [
        'Mettre sous clé **sucre, miel, confitures et biscuits** dans des bocaux qui ferment.',
        'Ne pas laisser la **gamelle** du chat pleine entre deux repas.',
        'Suivre du regard l’**itinéraire** des fourmis jusqu’à leur cachette.',
        'Prendre en photo une fourmi posée près d’une **pièce**.',
        'Noter toute trace de **sciure** ou tout envol de fourmis ailées.',
      ],
      eviter: [
        'Arroser la piste d’**insecticide** en bombe.',
        'Faire fonctionner un **fumigène** dans l’appartement.',
        'Effacer la piste à l’**eau de Javel** ou au vinaigre juste avant que nous arrivions.',
        'Disposer des **boîtes-appâts achetées en magasin** dans chaque pièce.',
        'Boucher la fissure d’entrée avant notre diagnostic : la colonie percerait ailleurs.',
      ],
      note: 'Une invasion concentrée autour de l’évier ? Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) détaille les gestes utiles.',
    },
    tarifsIntro: 'Au Kremlin-Bicêtre, le prix d’un traitement anti-fourmis tient à trois choses : quelle fourmi, combien de pièces, et s’il faut fouiller une cour ou une courette. Nous l’annonçons sur photo, avant de prendre la route.',
    garantie: {
      titre: 'Fourmis revenues au Kremlin-Bicêtre ? Le rôle de notre garantie',
      paras: [
        'Un retour après traitement s’explique en général : colonie mitoyenne qui a percé un nouveau passage (cour, gaine, logement contigu), boiserie que personne n’a asséchée (charpentière), ou bombe vidée sur la piste, qui a tué les porteuses en route vers le nid.',
        'Sur **douze mois**, toute réapparition de la même espèce là où nous avons traité nous fait revenir, constater, puis compléter. Si la source est chez un voisin ou dans une gaine commune, notre compte rendu écrit aide à faire agir bailleur ou syndic.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences et équipements du Kremlin-Bicêtre : un traitement des fourmis organisé',
      intro: 'Ici, une piste déborde vite d’un local : chaque traitement s’adapte au lieu, avec un document remis à chaque passage.',
      items: [
        { t: 'Restauration et métiers de bouche', x: 'Sur la D7 comme autour du centre commercial : traitement rideau baissé, appâts tenus loin des produits, justificatif à présenter lors des contrôles d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Bailleurs sociaux et syndics', x: 'Passage chez chaque locataire qui signale des fourmis, puis dans les communs, étape indispensable face à la pharaon, et bilan rédigé par appartement.' },
        { t: 'Écoles, crèches, équipements sportifs', x: 'Passage pendant les vacances ou le mercredi, gel hors de portée des enfants.' },
        { t: 'Bureaux et lieux d’enseignement', x: 'Kitchenettes chauffées en continu : espèce identifiée, pose discrète hors des heures d’occupation.' },
      ],
    },
    prevention: {
      titre: 'Le traitement terminé, comment éviter le retour des fourmis au Kremlin-Bicêtre',
      items: [
        { t: 'Joints et fissures', x: 'Refaites les joints abîmés du seuil, des plinthes et de la crédence ; obturez les traversées de tuyaux sous l’évier.' },
        { t: 'Pied de façade', x: 'Gardez contre le mur une bande nue, sans bac, paillis ni grimpante : un pont de moins vers l’intérieur.' },
        { t: 'Boiseries', x: 'Supprimez fuites et infiltrations, ventilez la cave, changez une menuiserie pourrie : sans bois mouillé, pas de charpentière.' },
        { t: 'Cuisine', x: 'Nettoyez les traces sucrées ou grasses, ne laissez pas mûrir les fruits à l’air libre, descendez la poubelle tous les soirs.' },
        { t: 'Coup d’œil printanier', x: 'Aux premiers beaux jours, inspectez seuils et appuis de fenêtre : une colonne découverte tôt se règle plus facilement.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis au Kremlin-Bicêtre (94270) : notre société de désinsectisation se déplace sans tarder',
      paras: [
        'Cuisine de restaurant colonisée à la veille d’une inspection, berceau assiégé, ailés qui jaillissent par dizaines d’une cloison : de telles **urgences** sont prises en tête de planning, dimanche et soirées inclus.',
        'Photo par WhatsApp, ou appel au **07 68 07 72 19**, puis rappel rapide avec un prix et une heure. Notre exterminateur de fourmis quitte alors Saint-Maurice muni de gels adaptés aux quatre espèces rencontrées en Île-de-France.',
      ],
    },
    mairieNote: 'Fourmis dans les parties communes d’un immeuble du Kremlin-Bicêtre : le premier courrier part vers le bailleur ou le syndic. S’ils ne répondent pas et que l’hygiène de l’immeuble se dégrade, il reste possible d’alerter la mairie.',
  },
}

export default fiche
