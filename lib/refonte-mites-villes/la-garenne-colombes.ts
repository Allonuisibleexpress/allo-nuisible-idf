// Mites à La Garenne-Colombes (25/12/2026). Angle : le devis expliqué. Ce qui fait varier l’ampleur d’un traitement (espèce, nombre de foyers, pièces, matières, accès), poste par poste.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/la-garenne-colombes.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92035', 'La Garenne-Colombes')
const VILLE = wiki('La Garenne-Colombes', 'quartiers, logement, transports, histoire')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une cuisine, une penderie, un pavillon entier ? Avant de payer un traitement contre les mites, on a le droit de savoir ce que l’on paie. À La Garenne-Colombes, nous lisons vos photos, nous nommons l’insecte, puis nous détaillons ce qui compte dans le devis : le foyer, les matières, les pièces, l’accès.',
  societe: {
    titre: 'Société de désinsectisation à La Garenne-Colombes (92250) : un devis que l’on comprend',
    paras: [
      'Deux personnes nous écrivent le même soir, « j’ai des mites ». L’une a trouvé des vers dans un sachet d’amandes, l’autre un trou dans un manteau et une moquette dégarnie sous le lit. Le mot est identique, le travail n’a rien à voir. La première a sans doute affaire à la **mite alimentaire**, la seconde à la **mite des vêtements**. Une **société de désinsectisation** sérieuse commence donc par faire préciser, et c’est aussi ce qui permet de fixer un prix juste.',
      'La commune est petite et serrée : **30 197 habitants** sur **1,78 km²** (Insee). Elle réunit des immeubles de la fin du XIXe siècle, des pavillons, des villas et le quartier récent de **Charlebourg**, aux portes de La Défense. Un studio à cloisons lisses et une maison à combles ne demandent pas le même temps d’inspection. Cette page explique, étape par étape, ce qui allonge ou raccourcit une intervention.',
      'Nos techniciens titulaires du **Certibiocide** arrivent de Saint-Maurice, tous les jours de la semaine, dimanche inclus, sans majoration en soirée. Si vos soupçons portent sur un insecte qui pique plutôt que sur un papillon, consultez d’abord notre page [punaises de lit à La Garenne-Colombes](/punaises-de-lit/la-garenne-colombes) : les mites, elles, ne s’attaquent pas aux dormeurs.',
    ],
  },
  chiffres: [
    { valeur: '30 197', texte: 'habitants sur 1,78 km², soit 16 953 au km² : la distance entre deux cuisines se compte en épaisseurs de cloison.', source: GEO },
    { valeur: '89,3 %', texte: 'd’appartements et 9,7 % de maisons parmi les logements garennois (Wikipédia, 2018) : la visite change d’échelle entre un studio et un pavillon.', source: VILLE },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire à maturité : assez pour la photographier au téléphone et nous permettre de trancher.', source: WIKI_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, pour la larve de la mite des vêtements : blanc crème, discrète, elle se remarque moins que les dégâts qu’elle laisse.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Le logement garennois et le temps qu’il demande : cinq secteurs passés en revue',
    intro: 'La ville est découpée par l’Insee en onze petits secteurs, de Médéric aux Champs-Philippe. Pour une désinsectisation, une question domine : combien de volumes faut-il ouvrir avant de trouver ce que mangent les larves ?',
    zones: [
      {
        nom: 'Charlebourg et la place de Belgique',
        texte: 'À quelques centaines de mètres de **La Défense**, ce quartier aligne des immeubles récents, des bureaux et des commerces, desservis par le **tramway T2**. Dans un logement neuf, les plinthes sont jointives et les placards standard : l’inspection va vite. Le travail se concentre sur les perçages des étagères, le dessus des meubles hauts et le dressing. Une cuisine ouverte sur le séjour impose toutefois de regarder aussi les tapis et le canapé.',
        photo: photoVille('la-garenne-colombes', 'petite-rue-vue-la-defense.jpg', 'Une rue bordée d’arbres à La Garenne-Colombes avec les tours de La Défense au fond', 'Une rue garennoise face aux **tours de La Défense** : dans un appartement récent, un traitement des mites se limite plus facilement à une pièce.', 'Magicboost', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Petite_rue_LGC.JPG'),
      },
      {
        nom: 'La rue Médéric et les immeubles 1900',
        texte: 'Un immeuble de **1903** se dresse encore rue Médéric, et il a des voisins de la même époque. Parquets à lames, plinthes hautes, cheminées bouchées, placards de couloir : les fentes se comptent en mètres. Pour les mites des vêtements, chaque rainure devient un abri où la larve se retire. Le devis tient compte de ce linéaire, car l’embout de l’aspirateur et la buse de vapeur doivent le parcourir en entier.',
        photo: photoVille('la-garenne-colombes', 'immeuble-1903-rue-mederic.jpg', 'Un immeuble de 1903 rue Médéric à La Garenne-Colombes', 'Un **immeuble de 1903, rue Médéric** : les parquets anciens offrent aux larves de mites des vêtements de longues rainures à traiter.', 'Magicboost', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:La_Garenne-Colombes,_immeuble_1903.jpg'),
      },
      {
        nom: 'La place de la Fontaine et ses commerces',
        texte: 'Autour de la **place du Général-Leclerc**, que l’on appelle place de la Fontaine, se côtoient logements, boutiques et restaurants. Un appartement au-dessus d’un commerce n’est pas condamné aux mites, mais l’hypothèse d’un papillon venu d’ailleurs se vérifie. Côté professionnels, c’est la réserve qui donne la mesure : volume, nombre de rayonnages, denrées à déplacer. Nous la chiffrons après l’avoir vue en photo.',
        photo: photoVille('la-garenne-colombes', 'place-de-la-fontaine.jpg', 'La place de la Fontaine et ses commerces à La Garenne-Colombes', 'La **place de la Fontaine** : pour un commerce alimentaire, le devis contre les mites part de la taille de la réserve.', 'Magicboost', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:La_Garenne-Colombes,_place_de_la_fontaine.jpg'),
      },
      {
        nom: 'Le parc Victor-Roy et les rues de pavillons',
        texte: 'Derrière l’hôtel de ville et son **parc**, les rues de pavillons et de villas changent l’échelle. Combles, garage, sous-sol, abri de jardin : une maison compte plus de réserves qu’un appartement, et l’une d’elles seulement nourrit l’infestation. Plus vous nous aidez à éliminer des pistes au téléphone, plus la visite est courte. Une phrase comme « les graines sont dans le garage » nous oriente tout de suite.',
        photo: photoVille('la-garenne-colombes', 'parc-victor-roy.jpg', 'Les pelouses et massifs du parc Victor-Roy à La Garenne-Colombes', 'Le **parc Victor-Roy** : dans les pavillons du secteur, la visite va des combles au garage avant de conclure sur les mites.', 'Qjafcc', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Garenne-Colombes_-_Parc_Victor_Roy_(2010).jpg'),
      },
      {
        nom: 'La gare, les Vallées et les villas privées',
        texte: 'Près de la **gare** et vers **Les Vallées**, à la limite de Bois-Colombes, de petites voies privées desservent maisons et résidences basses. On y entre à pied, le matériel à la main, ce qui ne change rien au prix mais mérite d’être dit pour l’organisation. Si votre cave ou votre remise abrite un tapis roulé, regardez-le avant de nous appeler : il modifie le devis.',
        photo: photoVille('la-garenne-colombes', 'villa-joany.jpg', 'Chemin de terre rapiécé entre un pavillon à soupiraux et une résidence à haies et bacs de béton, maison de brique au fond, villa Joany à La Garenne-Colombes', 'La **villa Joany**, entre pavillon et résidence : signaler l’accès étroit et le contenu de la cave aide à préparer le traitement des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villa_Joany_-_La_Garenne-Colombes_(FR92)_-_2024-04-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à La Garenne-Colombes : l’espèce, première ligne du devis',
    intro: 'Le prix dépend d’abord de l’insecte, car il décide de la pièce à traiter et du matériel à charger. Comparez avec ces quatre photos, puis envoyez-nous la vôtre : l’identification ne coûte rien.',
    items: [
      {
        nom: 'Ailes en deux tons : on traitera la cuisine',
        texte: 'La **mite alimentaire**, ou pyrale des fruits secs, a la base de l’aile **gris clair** et l’extrémité **cuivrée**. Sa larve mange des denrées sèches et rien d’autre dans la maison. Le chiffrage porte alors sur les placards à provisions, le haut des murs et les réserves annexes. Un seul foyer bien délimité est la situation la plus simple.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée à plat : l’aile bicolore suffit à orienter le devis vers la cuisine.' },
      },
      {
        nom: 'Un insecte abîmé : on peut encore trancher',
        texte: 'Écrasé contre une vitre ou ramassé sous un meuble, le papillon se ternit mais garde la **ligne de séparation** entre les deux teintes. Joignez une vue du contenu du placard : des **toiles de soie** dans la semoule ou un ver **rosé** qui grimpe valent toutes les descriptions, et nous évitent de vous demander une seconde photo.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : même ternie, elle permet de confirmer l’espèce avant de chiffrer.' },
      },
      {
        nom: 'Un reflet doré : on traitera les textiles',
        texte: 'La **mite des vêtements** mesure un centimètre au plus, son aile est **dorée** et unie, et elle s’enfuit à la lumière. Là, le devis dépend des **matières** : dix pulls en laine se lavent, un tapis noué se traite sur place, une fourrure demande le froid. Merci de nous indiquer les pièces auxquelles vous tenez le plus.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un petit papillon doré qui renvoie à la penderie, aux tapis et aux couvertures.' },
      },
      {
        nom: 'Des trous sans insecte : on enquêtera d’abord',
        texte: 'Vous n’avez vu personne, seulement une étoffe **rongée**, des **grains** de la même couleur et de minces **fourreaux**. L’auteur est une larve, et il faut encore savoir laquelle. La soie désigne la mite ; des dépouilles velues sans soie désignent l’anthrène. Les deux aiment les mêmes lainages, mais la recherche ne prend pas la même direction.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves** dans une laine claire : la présence de soie et de crottes aide à nommer le responsable.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui rend un traitement des mites plus long, ou plus court, dans une ville dense',
    paras: [
      'Premier facteur, **l’ancienneté**. L’université du Kentucky le résume bien : plus il y a d’insectes visibles, plus l’infestation dure depuis longtemps. Un appel au deuxième papillon peut ne concerner qu’un paquet. Un appel après trois mois de chasse au torchon peut concerner trois placards, un angle de plafond et le cagibi. Le cycle de la mite alimentaire, d’ordinaire voisin de **cinquante jours**, laisse le temps à une génération de s’installer pendant que l’on hésite.',
      'Deuxième facteur, **le nombre de foyers**. Dans une cuisine, on trouve le paquet, puis on se demande s’il est seul. Dans une chambre, un pull troué peut cacher un tapis bien plus atteint. C’est l’inspection qui répond, et c’est pourquoi elle figure en tête de notre devis. Vous pouvez toujours nous demander ce que nous comptons ouvrir, déplacer et contrôler chez vous.',
      'Troisième facteur, **les matières**. La fibre animale, laine, soie, plume, cuir, feutre, compte seule pour la mite des vêtements. Une penderie de coton et de lin se vérifie vite. Une malle de lainages, un fauteuil garni et un chapeau de feutre demandent que chaque pièce passe entre les mains du technicien, avec un choix pour chacune : lavage, nettoyage à sec, vapeur ou froid.',
      'Dernier facteur, **le voisinage**. Avec près de 17 000 habitants au kilomètre carré, La Garenne-Colombes vit porte contre porte. Une mite alimentaire qui vole d’un logement à l’autre peut relancer une cuisine saine. Quand deux appartements d’un même palier sont touchés, il est plus logique de les traiter à la même période, et nous pouvons établir deux devis séparés pour une visite commune.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à La Garenne-Colombes (92250) : ce que comprend l’intervention',
    etapes: [
      { t: 'Ligne 1 : l’avis sur photo', x: 'Gratuit et sans engagement. Nous regardons l’insecte, le dégât et la pièce, puis nous donnons un montant : **120 € TTC au minimum** pour une cuisine ou une penderie. Pour un logement complet ou un commerce, le devis est rédigé en fonction de ce que vous décrivez. Rien n’est lancé sans votre accord ([comprendre nos tarifs mites](/tarifs/mites)).' },
      { t: 'Ligne 2 : la recherche', x: 'C’est la partie la moins spectaculaire et la plus utile. Paquets ouverts un par un, tiroirs sortis de leurs rails, tapis retournés, revers inspectés. Le technicien vous montre ce qu’il trouve : vous savez alors pourquoi il traite ici et pas là.' },
      { t: 'Ligne 3 : le traitement', x: 'Il combine **aspiration**, **vapeur sèche** et, selon les textiles, passage au **froid**. L’**insecticide** de professionnel n’intervient que dans les fissures et derrière les plinthes, si la dispersion des larves le justifie. Aliments, vêtements et literie en sont exclus.' },
      { t: 'Ligne 4 : le suivi', x: 'Pose de **pièges à phéromones** pour vérifier la baisse, consignes de rangement, attestation pour le bailleur ou le syndic. La **garantie de 1 an** fait partie de la prestation : nous repassons si besoin, sur simple appel, dans les pièces traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à La Garenne-Colombes (92250) : cinq demandes types et ce qu’elles impliquent',
    cas: [
      { t: 'Le studio de Charlebourg, un seul placard', x: 'Demande type : quelques papillons, une kitchenette, un sachet de noix plein de fils. Le périmètre est net. Le sachet part, les autres denrées passent au contrôle, le meuble et l’angle du plafond sont traités. Une pièce, une espèce, un foyer : c’est le cas qui se rapproche le plus du tarif de base.' },
      { t: 'Le trois-pièces 1900, parquet et tapis', x: 'Imaginons un tapis de laine rongé dans le salon et des trous dans deux vestes de l’entrée. Il faut suivre les lames du parquet, retourner le tapis, vider la penderie. L’intervention couvre deux espaces et plusieurs matières, donc un devis plutôt qu’un forfait.' },
      { t: 'Le pavillon où l’on ne sait pas d’où ça vient', x: 'Des papillons dans l’escalier, d’autres au garage. Dans ce scénario, nous posons vos réponses sur un plan simple : où sont les graines, les croquettes, les vieux lainages ? L’inspection suit cet ordre. Trouver tôt, c’est traiter moins.' },
      { t: 'Le canapé garni de plumes', x: 'Situation type d’un meuble dont on ne veut pas se séparer. Nous examinons les coutures, le dessous et le sol qu’il recouvre. La vapeur sèche convient si le tissu l’accepte ; sinon, nous vous disons clairement ce qui peut être tenté et ce qui ne vaut pas la dépense.' },
      { t: 'La réserve d’un restaurant du centre', x: 'Supposons des larves dans un bac de farine à la veille du week-end. L’intervention se cale après la fermeture. Rayonnages vidés par zone, lots douteux écartés, fentes traitées, pièges posés. Le devis dépend du volume, et le compte rendu rejoint votre classeur d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Le devis en main à La Garenne-Colombes : qui doit le signer ?',
    paras: [
      'Près d’un ménage garennois sur deux est **propriétaire** de son logement (49,3 % en 2018 d’après Wikipédia). Dans ce cas, la question est vite réglée : vous commandez, vous payez, la garantie est à votre nom. Un copropriétaire n’a pas à demander l’avis du syndic pour faire traiter sa cuisine.',
      'Pour un **locataire**, tout dépend du moment. Des larves arrivées avec un paquet de céréales relèvent de l’occupant. Des cocons déjà en place le jour de l’entrée relèvent du bailleur, qui doit, selon la loi du 6 juillet 1989, remettre un logement **exempt d’espèces nuisibles et parasites**. Un logement décent ne peut pas non plus être envahi par ce type d’animaux. Demandez alors que le devis soit adressé au propriétaire.',
      'Dans les **caves et les couloirs** d’une copropriété, la décision revient au syndic, et la désinsectisation des parties communes peut être récupérée sur les charges. Pour faire valoir vos droits sans vous fâcher, lisez [location, copropriété : qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie). Nous pouvons établir un devis au nom de la personne qui réglera.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour des mites à La Garenne-Colombes ?', a: '**120 € TTC au départ**, pour une pièce. Le montant monte avec le nombre de pièces, de foyers et de textiles à traiter ; il est alors fixé par un devis gratuit. Toutes les précisions sont sur la page [prix d’un traitement des mites](/tarifs/mites).' },
    { q: 'Pourquoi me demandez-vous des photos avant de donner un prix ?', a: 'Parce qu’une photo évite de chiffrer à l’aveugle. Elle montre l’espèce, l’état du placard et l’accès aux meubles. Vous obtenez un montant fondé sur votre cas, et le technicien arrive avec le matériel qui convient.' },
    { q: 'Mon immeuble de la rue Médéric a de vieux parquets : est-ce plus compliqué ?', a: 'C’est surtout plus long. Les larves de mites des vêtements se glissent entre les lames et sous les plinthes, où s’accumulent poussières et fibres. Il faut suivre ces lignes à l’aspirateur puis à la vapeur sèche, sans détremper le bois.' },
    { q: 'J’habite un appartement neuf à Charlebourg : comment des mites ont-elles pu entrer ?', a: 'Avec vous, le plus simplement du monde. Un paquet déjà contaminé, une couverture de famille, un tapis d’occasion suffisent. L’âge du bâtiment ne protège pas, mais il facilite le traitement : moins de fentes, moins de cachettes.' },
    { q: 'Le devis change-t-il si j’appelle un dimanche à La Garenne-Colombes ?', a: 'Non. Nous ne majorons ni le soir, ni le week-end, ni les jours fériés. Le prix annoncé pour votre situation reste le même, quel que soit le jour retenu pour le rendez-vous.' },
    { q: 'Puis-je partager une intervention avec mon voisin de palier ?', a: 'Oui, chacun garde son devis et son attestation. Traiter deux cuisines voisines à la même période a du sens si des papillons sont vus des deux côtés. Prévenez-nous tous les deux, avec une photo par logement.' },
    { q: 'Mon pavillon près du parc Victor-Roy a un grenier : faut-il le compter dans le prix ?', a: 'Seulement s’il est concerné. Dites-nous ce qu’il contient et si des oiseaux y ont niché : un **nid abandonné** peut nourrir des mites des vêtements. Nous l’ajoutons à l’inspection quand le doute existe, et vous le savez avant de signer.' },
    { q: 'Faites-vous un devis pour un commerce de la place de la Fontaine ?', a: 'Oui, gratuitement. Donnez-nous la surface de la réserve, le type de denrées et vos horaires. Nous proposons une visite en dehors du service et un suivi par pièges, avec un écrit à chaque passage ([offre professionnels](/professionnels)).' },
    { q: 'Qu’est-ce qui peut faire baisser la facture ?', a: 'Votre préparation. Localiser les denrées suspectes, dégager les meubles, rassembler les lainages au même endroit : le technicien passe alors son temps à traiter plutôt qu’à déménager. En revanche, ne jetez pas l’élément le plus touché avant de nous l’avoir montré.' },
    { q: 'Que doit-on lire sur un bon devis contre les mites ?', a: 'Quatre choses : l’espèce visée, les pièces concernées, les méthodes prévues et la garantie. Si l’une d’elles manque ou vous semble floue, demandez-nous de la préciser avant de donner votre accord. Un devis se discute, il est fait pour cela.' },
    { q: 'Quels aliments dois-je sortir du placard en priorité ?', a: 'Farines, semoules, flocons, fruits secs, chocolat, légumes secs et nourriture pour animaux. Ouvrez aussi le thé, le cacao et les épices. Ce qui contient des fils ou des larves est perdu ; ce qui est en conserve ou en bocal bien fermé reste à vous.' },
    { q: 'Pourquoi trouve-t-on des larves loin de la nourriture ?', a: 'Une fois nourrie, la larve de mite alimentaire part chercher un coin tranquille, en général à la jonction du mur et du plafond, pour y tisser son cocon. La suivre à rebours, du plafond vers les étagères, permet parfois de situer le meuble en cause.' },
    { q: 'Ma laine est trouée mais mes chemises de coton sont intactes : est-ce logique ?', a: 'Tout à fait. La larve de la mite des vêtements recherche des fibres d’origine animale : laine, soie, fourrure, plumes, feutre, cuir. Le coton ne l’intéresse pas pour lui-même. Un trou dans un tee-shirt a donc une autre explication.' },
    { q: 'Que faire d’une couverture touchée en attendant le devis ?', a: 'Glissez-la dans un grand sac étanche, seule, et laissez-la dans la pièce où vous l’avez trouvée. Un lavage à chaud est possible si l’étiquette le permet. Pour une pièce fragile, attendez notre avis : le froid peut la sauver.' },
    { q: 'Peut-on faire l’économie d’un traitement en utilisant son congélateur ?', a: 'Pour un pull isolé, oui, à condition de respecter la durée : **deux semaines au minimum, entre −18 et −20 °C**, sac fermé. Mais le congélateur ne traite ni la plinthe, ni le tapis, ni l’armoire. Si les larves sont ailleurs, le pull sera repris.' },
    { q: 'Les pièges vendus pour les mites valent-ils un traitement ?', a: 'Non. Un piège à phéromones ne prend que des **mâles**, alors que les larves poursuivent leur repas. Il a sa place après notre passage, pour vérifier. Employé seul, il retarde l’appel, et le retard finit par coûter plus cher.' },
    { q: 'L’insecticide est-il toujours nécessaire ?', a: 'Non. Un foyer unique se règle avec du tri, une aspiration minutieuse et de la vapeur sèche. Le produit devient utile quand des larves se sont dispersées dans les fentes. Le technicien vous le dit avant de l’employer, et vous pouvez lui demander pourquoi.' },
    { q: 'Les mites sont-elles un risque pour ma famille ?', a: 'Elles ne piquent pas, et aucune maladie transmise n’est connue. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes : dans ce cas, parlez-en à un médecin. L’enjeu reste surtout matériel, denrées jetées et textiles abîmés.' },
    { q: 'Traitez-vous les mites dans les communes voisines ?', a: 'Oui, au même tarif de départ : [Bois-Colombes](/mites/bois-colombes) à l’est, [Colombes](/mites/colombes) au nord, [Courbevoie](/mites/courbevoie) au sud et [Nanterre](/mites/nanterre) à l’ouest. Le déroulé commun à toutes les villes est présenté sur [la page du service](/services/mites).' },
    { q: 'Comment accepter le devis et réserver ?', a: 'Par retour de message ou au **07 68 07 72 19**. Dites-nous vos disponibilités, l’adresse et le moyen d’accès, digicode ou portail de villa. Nous convenons d’un horaire et nous vous envoyons les consignes de préparation adaptées à l’espèce.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    VILLE,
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
      titre: 'Se débarrasser des mites à La Garenne-Colombes (92250) : le devis en 7 lignes',
      points: [
        '**Pour une pièce** : à partir de 120 € TTC, cuisine ou penderie.',
        '**Pour davantage** : devis gratuit, établi sur photos ([grille des tarifs](/tarifs/mites)).',
        '**Ce qui compte** : l’espèce, le nombre de foyers, les matières, l’accès.',
        '**Ce qui est compris** : recherche, traitement anti-mites, consignes, garantie 1 an.',
        '**Ce qui ne s’ajoute pas** : majoration du soir, du dimanche ou des jours fériés.',
        '**Ce qui aide** : ne rien jeter avant la photo, regrouper les lainages, citer toutes les réserves.',
        '**En urgence** : une ligne ouverte 7j/7, des consignes données dès le premier échange.',
      ],
    },
    barometre: 'Tailles, durées et températures citées ici viennent d’universités, d’organismes publics ou de Wikipédia, et figurent parmi les sources de la page. Deux lectures pour préparer votre appel : [mites alimentaires, d’où viennent-elles](/blog/mites-alimentaires-cuisine) et [mites des vêtements, origine et prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Votre insecte ne correspond à aucun de ces portraits ? Le guide [identifier un nuisible](/identifier-nuisible) vous évitera de demander un devis pour la mauvaise espèce.',
    methodes: {
      titre: 'Élimination des mites : ce que chaque méthode apporte pour ce qu’elle demande',
      intro: 'Une méthode n’est ni bonne ni mauvaise en soi ; elle convient, ou non, à une surface donnée. Voici comment nous arbitrons, et ce que cela suppose de votre côté.',
      items: [
        { t: 'L’aspiration, toujours utile', x: 'Aucun délai, aucun support exclu. Elle retire œufs, larves, soie et poussières de fibres. Son efficacité tient à la patience : rainure après rainure, trou après trou.' },
        { t: 'La vapeur sèche, rapide sur le dur', x: 'Étagères, plinthes, tapis solides, sièges : la chaleur atteint les larves sans produit. Certains vernis, colles et teintures ne l’aiment pas : le technicien vérifie donc chaque support avant de commencer.' },
        { t: 'Le froid, lent mais doux', x: 'La pièce de valeur part en sac hermétique pour deux semaines au moins. Aucune usure de la fibre, mais il faut accepter l’attente et disposer d’une température stable.' },
        { t: 'L’insecticide, en dernier recours et au bon endroit', x: 'Un professionnel Certibiocide le dépose dans les fissures, jamais sur ce que l’on mange, porte ou touche la nuit. Placards vides avant, délai de retour indiqué après.' },
        { t: 'Le piège à phéromones, pour décider', x: 'Peu de captures : on surveille. Des captures qui remontent : on revient chercher. C’est l’outil qui dit s’il faut encore dépenser du temps ou non.' },
      ],
    },
    pourquoi: {
      titre: 'Confier vos mites à notre équipe à La Garenne-Colombes : six engagements',
      items: [
        { t: 'Un prix fondé sur votre cas', x: 'Nous partons de vos photos, pas d’une moyenne. Le montant vous est donné avant de bloquer un rendez-vous.' },
        { t: 'Un technicien qui explique', x: 'Où était le foyer, pourquoi cette méthode, que faire ensuite : vous repartez avec des réponses, pas seulement une facture.' },
        { t: 'Une palette complète', x: 'Aspiration, vapeur, froid, insecticide ciblé : disposer de tout permet de n’utiliser que le nécessaire.' },
        { t: 'Des textiles respectés', x: 'Chaque pièce fragile est évaluée. S’il vaut mieux renoncer, nous le disons avant d’engager des frais.' },
        { t: 'Une venue discrète', x: 'Sur demande, le véhicule ne porte aucune inscription. Dans une petite ville, cela peut compter.' },
        { t: 'Un an pour revenir', x: 'La garantie est comprise. Si l’infestation reprend dans la zone traitée, vous rappelez et nous examinons la suite.' },
      ],
    },
    attente: {
      titre: 'Préparer le devis à La Garenne-Colombes : ce qu’il faut faire, ce qu’il faut éviter',
      faire: [
        'Prendre **trois vues** : l’insecte, le dégât, la pièce entière.',
        'Mesurer à peu près la **penderie** ou compter les placards.',
        'Citer les **matières** précieuses : fourrure, soie, tapis noué.',
        'Mettre à part, en **sac clos**, ce qui est visiblement atteint.',
        'Indiquer l’**accès** : digicode, portail, passage étroit.',
      ],
      eviter: [
        'Tout **lessiver** avant la visite et faire disparaître les indices.',
        'Acheter une **bombe** dont le produit finirait sur les étagères.',
        'Passer des **boules antimites** retrouvées à la cave à un tapis.',
        'Déplacer un **tapis infesté** d’une chambre à une autre.',
        'Minimiser le problème au téléphone : un devis **trop court** se paie plus tard.',
      ],
      note: 'Vous ne savez pas encore quelle mite vous avez ? Commencez par [les différences entre les deux espèces](/blog/mites-alimentaires-ou-mites-des-vetements-difference) : c’est la question qui pèse le plus dans le prix.',
    },
    tarifsIntro: 'À La Garenne-Colombes, notre tarif de départ vaut pour une pièce, quel que soit le quartier. Au-delà, le devis additionne ce qu’il faut réellement inspecter et traiter : des pièces, des réserves, des textiles. Il est gratuit et vous laisse le temps de réfléchir.',
    garantie: {
      titre: 'La ligne « garantie » de votre traitement anti-mites, expliquée',
      paras: [
        'Elle dure **un an** et porte sur les pièces traitées. Concrètement, si des larves fraîches ou une série de papillons réapparaissent, vous nous envoyez une photo, nous comparons avec le premier relevé et nous revenons si besoin. Vous n’avez pas à refaire tout le parcours depuis le début.',
        'Un nouvel apport peut toutefois tout relancer : un sac de graines infesté, un tapis d’occasion posé sans contrôle. C’est pourquoi les consignes de rangement comptent. Le tout premier papillon après la visite n’est d’ailleurs pas une récidive : un cocon formé auparavant peut encore livrer son adulte.',
      ],
    },
    pros: {
      titre: 'Bureaux, commerces, syndics garennois : un chiffrage adapté à chaque activité',
      intro: 'De la place de Belgique au centre, la ville accueille des sièges d’entreprise autant que des boutiques. Chaque demande professionnelle reçoit un devis propre, avec les horaires et les écrits attendus.',
      items: [
        { t: 'Restaurants, traiteurs, boulangeries', x: 'La maîtrise des nuisibles fait partie des obligations d’hygiène du règlement (CE) n° 852/2004. Nous inspectons les réserves de matières sèches et documentons l’intervention.' },
        { t: 'Bureaux autour de La Défense', x: 'Kitchenettes, vestiaires, moquettes de laine dans une salle de réunion : nous passons tôt le matin ou après le départ des équipes.' },
        { t: 'Syndics et gestionnaires', x: 'Un devis pour les communs, des devis séparés pour les lots, et une attestation par logement : la répartition est claire pour tous.' },
        { t: 'Pressings, retoucheurs, dépôts de vêtements', x: 'Une pièce infestée confiée par un client peut en atteindre d’autres. Nous contrôlons les portants, les étagères et le dessous des machines.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes qui coûtent peu et évitent un second traitement des mites',
      items: [
        { t: 'Investir dans les bocaux', x: 'Un joint en bon état fait plus contre la mite alimentaire qu’un placard entier relavé.' },
        { t: 'Acheter à la mesure de sa cuisine', x: 'Un paquet fini en quelques semaines ne laisse pas au cycle le temps de se boucler.' },
        { t: 'Payer un nettoyage au bon moment', x: 'Le pressing d’un manteau de laine se place avant le rangement de saison, pas à la sortie de l’armoire.' },
        { t: 'Lever les tapis', x: 'Les bords et la sous-face échappent à l’aspirateur ordinaire. Un passage régulier sur l’envers dérange les larves.' },
        { t: 'Noter ce que l’on descend', x: 'Une étiquette sur chaque carton de cave rappelle qu’il contient de la laine et qu’il faut y jeter un œil.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à La Garenne-Colombes : un prix et des consignes au même appel',
      paras: [
        'Un dîner à préparer dans une cuisine envahie, un costume abîmé avant une cérémonie, une réserve à remettre en service : quand le temps presse, nous traitons la demande en **urgence**, sans gonfler la note. Dites-nous votre échéance, nous vous dirons franchement ce qui est faisable.',
        'Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur** regarde vos photos, chiffre le traitement et vous indique ce qu’il faut fermer, écarter ou laisser en place. Notre équipe se déplace ensuite de Saint-Maurice à La Garenne-Colombes, à l’horaire convenu.',
      ],
    },
    mairieNote: 'À La Garenne-Colombes, l’**hôtel de ville** ne finance ni n’organise le traitement d’un logement privé. Voyez votre **propriétaire** ou votre **syndic** selon le lieu touché. Un signalement au service d’hygiène se justifie pour un local insalubre ou abandonné dont les insectes gagnent les appartements.',
  },
}

export default fiche
