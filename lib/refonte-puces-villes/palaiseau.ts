// Puces à Palaiseau (91120), refonte du 24/12/2026. Fil de la page : étudiants, colocations et meublés, qui prévient qui.
// Faits : geo.api (91477), Insee RP 2023 (20 151 logements, 3 327 résidences principales d’une pièce contre 726 en 2012, 8 248 ménages d’une
// personne, 7 573 habitants de 15 à 24 ans, 3 108 ménages installés depuis moins de 2 ans, 562 ménages sans famille de plusieurs personnes,
// 53,9 % de locataires, 3 résidences de tourisme et assimilées), Wikipédia (dossier derat-blocs). Limitrophe avec page puces : Massy.
// Écartés : écoles, entreprises et personnes nommées, ligne 18 (date incertaine), chiffres de surface divergents.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91477', 'Palaiseau')
const WIKI_VILLE = wiki('Palaiseau', 'quartiers, gares, relief, plateau de Saclay, communes limitrophes')
const INSEE_PAL = { label: 'Insee, dossier complet, Palaiseau (91477) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91477' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Trois colocataires, un chat, et personne n’ose dire le premier qu’il se gratte. À Palaiseau, où un logement principal sur cinq ou presque n’a qu’une pièce, les puces sont aussi une affaire de messages : à qui écrire, dans quel ordre, avec quelles preuves. Nous traitons le logement et vous aidons à poser les bonnes questions.',
  societe: {
    titre: 'Société de désinsectisation à Palaiseau (91120) : studios, colocations et meublés débarrassés de leurs puces',
    paras: [
      'Sur les **37 471 Palaisiens** comptés par l’Insee, **7 573** ont entre 15 et 24 ans, soit un habitant sur cinq. Le plateau et ses grandes écoles attirent des étudiants, des stagiaires et de jeunes salariés qui vivent dans vingt mètres carrés, à plusieurs dans un quatre-pièces ou dans une chambre louée chez quelqu’un. On y arrive en septembre avec deux valises. On y trouve déjà un sommier, un tapis, un canapé, et parfois ce que l’animal du locataire d’avant y a semé.',
      'Dans ces logements, l’insecte n’est que la moitié du problème. L’autre moitié tient aux personnes : un colocataire absent, un chaton jamais déclaré, un bailleur qui habite loin, des parents qui prêtent leur machine à laver. Tant que l’un d’eux ignore la situation, le logement reste mal préparé et l’animal reste sans soins. Cette page suit donc un fil simple, **qui prévient qui**, avant d’expliquer ce que nous faisons sur place.',
      'Notre **société de désinsectisation** est installée à Saint-Maurice, dans le Val-de-Marne, et travaille tous les jours, y compris le soir et le week-end, quand les cours sont finis. Les techniciens possèdent le **Certibiocide**. Vous envoyez deux ou trois photos par WhatsApp, vous recevez un devis gratuit que l’on peut faire suivre à tout l’appartement. Des boutons alignés sur le haut du corps plutôt qu’aux chevilles ? Ouvrez aussi la page [punaises de lit à Palaiseau](/punaises-de-lit/palaiseau).',
    ],
  },
  chiffres: [
    { valeur: '3 327', texte: 'résidences principales d’une seule pièce à Palaiseau en 2023, contre 726 en 2012 (Insee). Le chiffre décrit des logements, sans rien dire de leurs insectes. Il explique pourquoi nous parlons ici de studios, où l’on dort, mange et travaille sur le même tapis.', source: INSEE_PAL },
    { valeur: '17,7 %', texte: 'des ménages palaisiens occupaient leur logement depuis moins de deux ans au recensement de 2023, soit 3 108 ménages. À chaque arrivée se pose la même question : un animal a-t-il vécu ici avant moi ?', source: INSEE_PAL },
    { valeur: '95 %', texte: 'des puces d’un foyer infesté se trouvent dans l’habitat, sous forme d’œufs, de larves et de cocons ; environ 5 % sont sur l’animal. Le chat d’un seul colocataire concerne donc les pièces de tous les autres.', source: WIKI_FELIS },
    { valeur: '25 œufs', texte: 'par jour, c’est la ponte approximative d’une femelle de puce du chat. Trois semaines passées à se demander qui doit parler retardent d’autant le traitement, et le compte grimpe sans bruit dans les fibres du canapé.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Palaiseau (91120) : du campus à la rue de Paris, qui faut-il avertir dans votre quartier ?',
    intro: 'La commune se divise en plusieurs ensembles, du centre ancien au plateau, sans oublier les Hautes et Basses-Garennes, leur grand ensemble. Le bon interlocuteur y change : gestionnaire, copropriétaire, propriétaire occupant, voisin de jardin. Les lieux photographiés situent un type d’habitat, ils ne désignent aucun foyer de puces.',
    zones: [
      {
        nom: 'Le campus et les résidences du plateau',
        texte: 'Un grand lac artificiel, des bâtiments d’enseignement et des logements où l’on reste un semestre ou trois ans : sur le plateau, le **gestionnaire** de la résidence est la première personne à prévenir. Lui seul sait si la chambre voisine a fait le même signalement. Donnez-lui le numéro du logement, la date des premières piqûres et une photo. Précisez si vous avez hébergé un animal, même pour un week-end : l’information évite de chercher une cause au mauvais étage. Le mobilier appartient au loueur, on ne jette donc ni matelas ni fauteuil sans son accord écrit.',
        photo: photoVille('palaiseau', 'plateau-lac.jpg', 'Étendue d’eau calme avec un îlot de rochers et un saule, longs bâtiments d’un campus sur l’autre rive', 'Le **lac artificiel du plateau** devant un campus : dans une chambre meublée, le premier message part au gestionnaire, avec une photo de l’insecte.', 'David Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Polytechnique_France_seen_from_lake_DSC03389.JPG'),
      },
      {
        nom: 'Le centre, autour de la rue de Paris',
        texte: 'Le centre-ville s’étire du nord au sud, sur le tracé de l’ancienne route de Chartres. Dans une maison ancienne découpée en deux ou trois logements, une cage d’escalier et une cour peuvent être partagées par des gens qui se croisent peu. Le mot glissé sous la porte a ici toute son utilité : « des puces ont été vues au premier, avez-vous un animal ou des piqûres ? ». Notre technicien examine l’appartement signalé, puis les lames de plancher, les bas de murs et l’accès à la cave si le vôtre en possède une.',
        photo: photoVille('palaiseau', 'rue-pie-voleuse.jpg', 'Maison enduite aux volets bleus sur deux niveaux, rue pavée en courbe et lanterne sur potence à la tombée du jour', 'La **rue de la Pie-Voleuse** et ses volets bleus : dans une maison partagée en plusieurs logements, un mot sur la porte commune fait gagner du temps.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_la_Pie_voleuse.jpg'),
      },
      {
        nom: 'Le Pileu et les Joncherettes',
        texte: 'Dans ce quartier résidentiel, prenons le cas d’une **chambre chez l’habitant** ou d’un rez-de-jardin loué à un étudiant. Deux ménages vivent alors sous le même toit, avec un seul chat qui circule entre les deux. Lequel prévient l’autre ? Celui qui est piqué le premier, sans attendre d’être sûr. Le propriétaire de l’animal prend rendez-vous chez le vétérinaire, l’étudiant aspire et photographie, et l’on traite les deux parties de la maison où l’animal a ses habitudes, pas seulement la chambre louée.',
        photo: photoVille('palaiseau', 'saint-michel-pileu.jpg', 'Église blanche au clocher-mur ajouré avec trois cloches, toit de tuiles orangées et grand arbre à gauche', 'L’église **Saint-Michel du Pileu** : chez l’habitant, le chat passe de la chambre louée au salon des propriétaires, et ses puces suivent.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EgliseStMichelPalaiseau.JPG'),
      },
      {
        nom: 'Lozère, sur le coteau',
        texte: 'L’ancien quartier de villégiature garde des maisons, des jardins et une rue qui grimpe vers le plateau. Une grande maison louée à plusieurs y pose une question propre : le jardin est à tout le monde, donc à personne. Un chat inconnu dort sur le salon d’été, chacun croit qu’un autre l’a adopté, et le doute s’installe quand les chevilles démangent. Désignez une personne qui note où l’animal se couche, et fermez l’abri. Les coins ombragés et humides peuvent convenir à de jeunes puces ; une pelouse en plein soleil les dessèche.',
        photo: photoVille('palaiseau', 'notre-dame-lozere.jpg', 'Façade de meulière et de brique d’une petite église au clocher pointu, maisons et colline boisée derrière', '**Notre-Dame de Lozère** et les maisons du coteau : dans une colocation avec jardin, mieux vaut savoir quel chat dort sur les coussins.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_de_Loz%C3%A8re.jpg'),
      },
      {
        nom: 'Les sentes et les abords des gares du RER B',
        texte: 'Palaiseau, Palaiseau - Villebon, Lozère : trois gares du RER B, auxquelles s’ajoute celle de Massy - Palaiseau. Une location proche des quais plaît à ceux qui partent chaque vendredi chez leurs parents. Deux adresses, deux familles à avertir. Le linge du week-end, la couverture du chien et le coussin prêté font l’aller-retour dans le même sac. Avant de le poser chez l’un ou l’autre, fermez-le, puis videz-le directement dans la machine, à 60 °C si le tissu le supporte.',
        photo: photoVille('palaiseau', 'sentier-saussaie.jpg', 'Passage étroit goudronné entre deux hauts murs de pierre, sous une voûte de feuillage, poteau de bois à gauche', 'Le **sentier de la Saussaie** : quand on vit entre deux adresses, un sac de linge bien fermé évite de partager autre chose que la lessive.', 'Rc1959', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Palaiseau.Sentier_de_la_Saussaie.2021.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Que montrer aux colocataires ? Quatre images pour parler des puces sans se disputer à Palaiseau',
    intro: '« C’est un moustique », « c’est ton imagination », « ça vient de ton chat ». Une image met tout le monde d’accord plus vite qu’un débat dans la cuisine. Comparez ce que vous avez trouvé avec ces quatre photos, puis partagez la vôtre dans la conversation du logement.',
    items: [
      {
        nom: 'La puce qui saute : la preuve la plus claire',
        texte: 'Elle mesure de **1 à 3 mm**, elle est brun foncé, sans ailes, et si étroite de face qu’elle se faufile entre les poils. Posez un ruban adhésif transparent dessus et collez-le sur une feuille blanche, avec la date et la pièce. Ce petit échantillon vaut mieux que dix messages. Sachez aussi que plus de **90 %** des puces trouvées sur les chiens et les chats appartiennent à une même espèce, la puce du chat : accuser le chien plutôt que le chat, ou l’inverse, ne mène donc nulle part.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** vue de côté : c’est l’image à envoyer dans le groupe de la colocation, avant toute accusation.' },
      },
      {
        nom: 'La larve : ce que personne n’a remarqué',
        texte: 'Blanche, allongée, sans pattes, elle vit au fond des fibres et fuit la lumière. Dans une population de puces, on compte à peu près **35 %** de larves et **50 %** d’œufs. Autrement dit, le colocataire qui affirme n’avoir « rien vu » dit sans doute vrai, et le logement peut tout de même être touché. Regardez sous le canapé commun, sous le lit de celui qui héberge l’animal et dans le tapis de l’entrée.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement partagé, elle grandit là où aucun colocataire ne passe l’aspirateur.' },
      },
      {
        nom: 'Le cocon : l’héritage de l’occupant d’avant',
        texte: 'Une puce déjà formée peut y patienter jusqu’à **douze mois** quand il fait frais, et sa sortie peut être retardée tant que le logement n’est pas habité. Une chambre libre tout l’été, puis relouée en septembre, réunit ces conditions. Le nouvel arrivant n’a rien apporté : il a simplement allumé la lumière et marché sur le sol. D’où l’intérêt de demander au bailleur, sans agressivité, si un animal a vécu là.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : dans une chambre d’étudiant relouée, ils peuvent dater du locataire d’avant.' },
      },
      {
        nom: 'La piqûre : un indice, pas un verdict',
        texte: 'Des boutons rouges rapprochés, en général aux chevilles, parce que l’insecte saute depuis le sol à une hauteur qui ne dépasse guère **18 cm**. Deux personnes d’une même colocation ne réagissent pas de la même façon, et celle qui n’a aucune marque n’est pas forcément épargnée. Notez qui est touché, où cette personne s’assoit et où elle dort. Fièvre, gonflement important ou bouton infecté : direction le médecin ou le pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : comparez les marques de chaque colocataire et la place qu’il occupe sur le canapé.' },
      },
    ],
  },
  local: {
    titre: 'Colocation, meublé, résidence étudiante à Palaiseau : la chaîne des messages, maillon par maillon',
    paras: [
      '**D’abord, ceux qui dorment sous le même toit.** Écrivez à tous les colocataires le jour où vous trouvez la première puce, y compris à celui qui est en stage à l’autre bout du pays. Un message neutre suffit : « J’ai trouvé ceci dans le salon ce matin, photo jointe. Avez-vous des piqûres ? Un animal est-il passé chez nous récemment ? » On demande des faits, on ne cherche pas un coupable. Vous aurez besoin de chacun, puisque toutes les chambres devront être rangées, et que la porte fermée d’un absent cache peut-être un tapis.',
      '**Ensuite, la personne qui possède l’animal.** C’est à elle d’appeler le vétérinaire, et à elle seule de choisir avec lui le traitement du chat ou du chien. Un chaton adopté en cachette pose ici un vrai souci : si personne n’en parle, notre inspection part sur une fausse piste, celle de l’ancien locataire ou des rongeurs. Dites-le-nous simplement. Notre travail est de trouver l’endroit où les œufs sont tombés, pas de commenter la vie de la colocation.',
      '**Puis le propriétaire ou le gestionnaire.** Un meublé contient des choses qui ne sont pas à vous : matelas, canapé-lit, rideaux, moquette. Le loueur doit savoir ce qui se passe avant qu’un meuble quitte l’appartement ou qu’un sol soit traité. Envoyez un courriel daté, avec photos, date d’entrée dans les lieux et liste des pièces concernées. Si une agence gère le bien, écrivez aux deux. Gardez les réponses au même endroit que le bail : elles serviront si l’origine des puces est discutée.',
      '**Enfin, ceux que l’on oublie.** Les parents qui vous reçoivent le dimanche avec votre panier de linge. L’amie qui a gardé le chat pendant les examens. L’étudiant qui reprend votre chambre au prochain semestre. Le voisin de palier, quand un chat circule dans l’escalier. Aucun ne vous reprochera d’avoir prévenu trop tôt ; tous vous en voudront de l’apprendre par leurs chevilles. Pour ceux qui doutent de tout, notre article [puces sans animal à la maison](/blog/puces-maison-sans-animal) explique comment un logement sans bête peut être touché.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Palaiseau (91120) : comment nous travaillons quand le logement est partagé',
    etapes: [
      { t: 'Un interlocuteur, toutes les réponses', x: 'Choisissez une personne qui nous écrit au **07 68 07 72 19** ou sur WhatsApp. Nous lui demandons le nombre de chambres, le type de sol, l’animal et ses lieux de repos, la date d’emménagement et les absences prévues. Un studio ou un appartement se traite **dès 120 € TTC**, une maison en colocation sur devis gratuit. Les éléments qui comptent sont décrits sur la page [prix du traitement des puces](/tarifs/puces).' },
      { t: 'Une inspection qui ouvre toutes les portes', x: 'Le technicien commence par le couchage de l’animal ou, s’il n’y en a pas, par l’endroit où l’on se fait piquer. Il regarde sous le canapé commun, le long des plinthes, dans les fentes du parquet, sous les lits et dans les placards à chaussures. Une chambre verrouillée reste une question sans réponse : prévoyez les clés, avec l’accord de son occupant.' },
      { t: 'Le traitement des sols et des tissus', x: 'Un **insecticide professionnel associé à un régulateur de croissance** est appliqué sur les sols et les textiles désignés par l’inspection. Le premier s’attaque aux adultes, le second empêche les jeunes stades de devenir des puces capables de pondre. La **vapeur sèche** vient en renfort sur le canapé, le matelas ou le fauteuil du bureau. L’animal, lui, est vu par son vétérinaire à la même période.' },
      { t: 'Un tour d’aspirateur par personne', x: 'Des puces sortent encore des cocons pendant environ deux semaines, c’est attendu. L’aspirateur passe tous les jours ou un jour sur deux, et le sac part dehors. En colocation, un planning affiché sur le réfrigérateur évite que tout le monde pense que « quelqu’un l’a fait ». Un second passage est prévu si besoin, dans le cadre de la garantie d’un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Palaiseau (91120) : cinq situations types entre locataires, bailleurs et familles',
    cas: [
      { t: 'Exemple type : le quatre-pièces à trois, le chat d’un seul', x: 'Le chat dort dans la chambre de sa maîtresse mais passe ses après-midi sur le canapé commun. Le colocataire du fond, porte toujours close, n’a aucune piqûre et refuse d’abord de ranger. Nous proposerions de traiter les pièces où va l’animal et d’inspecter la chambre du fond avant de trancher. Le point à régler entre eux reste la dépense, à fixer avant le rendez-vous.' },
      { t: 'Exemple type : le studio pris en septembre, piqûres dès la première semaine', x: 'Aucun animal, des cartons encore fermés, trois boutons à chaque cheville. La piste de l’occupant précédent passe en tête. La locataire photographie la plinthe derrière le lit, écrit à son bailleur sans attendre le week-end, puis laisse ses affaires en caisses plastiques. Un studio se traite en une seule zone, à condition que le sol soit visible et que le canapé-lit puisse être ouvert.' },
      { t: 'Exemple type : la garde de chat pendant les partiels', x: 'Un ami confie son animal dix jours, puis le reprend. Trois semaines plus tard, des puces sautent sur les chaussettes. Personne n’a menti, personne n’a fait le lien. Deux logements sont à examiner, celui qui a reçu le chat et celui où il est retourné. Il faut donc un appel de l’un à l’autre, et une visite chez le vétérinaire pour l’animal.' },
      { t: 'Exemple type : la chambre chez l’habitant au Pileu', x: 'L’étudiant est piqué, les propriétaires de la maison ne le sont pas. Leur chien, qui dormait dans cette pièce avant qu’elle soit louée, a repris sa place au salon. Une inspection limitée à la chambre serait incomplète : le salon, l’escalier et le nouveau couchage du chien sont à examiner aussi. Le traitement couvre ensuite tout ce que la visite a montré, d’un côté comme de l’autre de la porte.' },
      { t: 'Exemple type : le départ de fin d’année, chambre à rendre', x: 'La locataire rend les clés dans quinze jours et découvre des puces. La tentation est de se taire. Mauvais calcul : le suivant les réveillera et la conversation aura lieu quand même, en moins aimable. Elle prévient, fait traiter, conserve l’attestation d’intervention et la remet au bailleur avec les clés. Le nouvel occupant saura qu’il doit aspirer régulièrement à son arrivée.' },
    ],
  },
  quiPaie: {
    titre: 'Puces en colocation ou en meublé à Palaiseau : qui paie, et comment en parler ?',
    paras: [
      '**Vis-à-vis du propriétaire**, tout tourne autour de l’origine. La loi du 6 juillet 1989 demande au bailleur de remettre un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Des puces présentes dès l’entrée, sans animal chez vous, plaident pour une cause antérieure au bail. À l’inverse, quand le chat d’un locataire vit là depuis un an, le propriétaire aura des arguments pour lui laisser la facture. Dans les deux cas, on écrit, on date, on joint des photos.',
      '**Entre colocataires**, le partage de la dépense se décide d’abord entre vous. Trois façons de faire reviennent dans les discussions : tout à la charge de celui qui possède l’animal, une division par tête, ou une répartition selon les pièces traitées. Aucune n’est meilleure en soi ; la seule mauvaise est celle que l’on découvre après l’intervention. Mettez-vous d’accord par message, gardez-en une copie, et relisez les clauses de votre bail sur les animaux et l’entretien des meubles.',
      '**Si l’immeuble entier est en cause**, parce que plusieurs logements se plaignent ou que des rongeurs circulent en cave, le syndic ou le gestionnaire doit entrer dans la boucle. La désinsectisation des parties communes fait partie des charges récupérables. En cas de blocage, l’ADIL donne un avis gratuit aux locataires comme aux propriétaires, et un conciliateur de justice peut rapprocher les positions. L’article [nuisibles en location ou en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) complète ce résumé.',
    ],
  },
  faq: [
    { q: 'J’ai trouvé une puce dans ma chambre de résidence étudiante à Palaiseau : à qui le dire en premier ?', a: 'Au gestionnaire de la résidence, par écrit, avec une photo et le numéro du logement. Il est seul à savoir si d’autres chambres sont concernées et c’est lui qui ouvre les locaux. Prévenez ensuite vos voisins directs. En attendant la suite, aspirez le sol et gardez votre linge dans un sac fermé.' },
    { q: 'Mon colocataire refuse d’admettre que son chat a des puces : comment avancer ?', a: 'Remplacez l’accusation par un essai. Un peigne fin dans le pelage, un essuie-tout blanc mouillé dessous : des grains noirs qui laissent une auréole rougeâtre sont des déjections de puces. Montrez-lui aussi l’insecte pris dans du ruban adhésif. Le vétérinaire confirmera, et ce sera plus facile à entendre venant de lui.' },
    { q: 'Quel est le prix d’un traitement anti-puces pour un studio à Palaiseau ?', a: 'Un appartement, studio compris, est traité **dès 120 € TTC**. Pour une maison en colocation, une résidence ou un commerce, nous établissons un devis gratuit d’après la surface et vos photos. À plusieurs, le devis écrit aide à décider de la répartition avant le rendez-vous.' },
    { q: 'Faut-il traiter toute la colocation ou seulement la chambre où dort l’animal ?', a: 'Toutes les pièces où l’animal va, et non sa seule chambre. Le canapé commun, le couloir et la cuisine comptent si le chat y passe. Une pièce où il n’entre jamais est d’abord inspectée ; elle n’est traitée que si quelque chose le justifie.' },
    { q: 'Je loue un meublé : ai-je le droit de jeter le canapé infesté ?', a: 'Pas sans l’accord du propriétaire, puisque le meuble lui appartient. Dans bien des cas ce n’est d’ailleurs pas utile, car les textiles peuvent être traités sur place. Un canapé descendu sans protection peut en plus laisser des œufs dans l’escalier. Photographiez-le, écrivez au bailleur et attendez l’inspection.' },
    { q: 'Mon bailleur ne répond pas à mes messages, que puis-je faire ?', a: 'Passez à la lettre recommandée avec avis de réception, en rappelant vos courriels précédents et en joignant les photos. Demandez conseil à l’ADIL de l’Essonne, dont les renseignements sont gratuits, puis au conciliateur de justice si rien ne bouge. Pendant ce temps, poursuivez le paiement du loyer et l’aspiration.' },
    { q: 'Je rentre chaque week-end chez mes parents : puis-je y apporter des puces ?', a: 'Un risque existe surtout avec les tissus où un animal a dormi : plaid, coussin, manteau laissé dans le panier. Vos vêtements portés dans la journée sont moins en cause. Enfermez le linge dans un sac, videz-le dans la machine sans le poser sur un tapis, et prévenez vos parents s’ils ont un chat ou un chien.' },
    { q: 'Le chat d’une amie a dormi chez moi trois nuits, dois-je m’inquiéter ?', a: 'Surveillez sans paniquer. Demandez à votre amie si l’animal est suivi contre les puces, aspirez le canapé et le sol, lavez ce qui lui a servi de couchage. Ensuite, un test simple : marchez en chaussettes blanches dans la pièce. Entre l’œuf et l’adulte, il peut s’écouler de 12 à 174 jours, gardez donc l’œil ouvert quelque temps.' },
    { q: 'J’emménage aux Garennes en appartement, sans animal, et je me fais piquer : comment l’expliquer ?', a: 'Les trois causes à examiner sont l’animal de l’ancien occupant, un meuble de seconde main et un passage de rongeurs par les parties communes. Interrogez le bailleur et vos voisins de palier. Si des crottes ou des bruits accompagnent les piqûres, regardez la page [dératisation à Palaiseau](/deratisation/palaiseau).' },
    { q: 'Le jardin de notre maison louée à Lozère peut-il entretenir le problème ?', a: 'Oui, si un chat de passage y dort à l’abri. Contrôlez les coussins, le dessous de la terrasse et la cabane, là où il fait sombre et humide. Rentrez ce qui est en tissu et fermez les cachettes. Une pelouse exposée au soleil n’est pas un milieu favorable aux jeunes puces.' },
    { q: 'L’un de nous part six mois à l’étranger : sa chambre vide pose-t-elle un problème ?', a: 'Elle peut en poser un. Dans une pièce inoccupée, la sortie des puces adultes peut être retardée, puis reprendre quand quelqu’un s’y installe. Faites ouvrir et inspecter la chambre avec l’accord de l’absent, aspirez-la comme les autres et prévenez la personne qui la sous-loue, si le bail le permet.' },
    { q: 'Comment préparer un studio de vingt mètres carrés quand tout est posé par terre ?', a: 'Empilez livres, câbles et chaussures dans des caisses, sur le bureau ou dans la baignoire, après un coup d’aspirateur sur chacun. Videz le dessous du lit. Aspirez, sortez le sac. Le but est que l’on voie le sol et les plinthes, pas que le studio soit impeccable.' },
    { q: 'J’ai un examen demain et je dors au milieu des puces : une astuce pour cette nuit ?', a: 'Aspirez le lit, son pourtour et le tapis, mettez des draps propres, puis éloignez le lit du mur et relevez la couette pour qu’elle ne touche pas le sol. L’animal dort dans une autre pièce. Ce n’est pas un traitement, seulement de quoi souffler quelques heures. Demandez ensuite un vrai traitement : nos rendez-vous se prennent aussi en soirée et le week-end, après l’épreuve.' },
    { q: 'Peut-on partager une bombe insecticide entre colocataires pour économiser ?', a: 'Ce serait de l’argent mal employé. L’université du Kentucky ne recommande pas les fumigènes contre les puces. La brume retombe sur les surfaces dégagées alors que larves et cocons se tiennent sous les meubles, dans les fibres et les fentes. Vous auriez toujours le logement à faire traiter.' },
    { q: 'Où aller pendant l’intervention quand on n’a ni voiture ni famille à côté ?', a: 'Prévoyez une demi-journée à la bibliothèque, en cours ou chez un ami qui n’a pas d’animal. Le technicien vous dira quand rentrer, une fois les surfaces sèches et le logement aéré. Le chat voyage dans sa caisse, garnie d’une serviette propre que vous laverez au retour.' },
    { q: 'Les puces transmettent-elles des maladies aux occupants ou à l’animal ?', a: 'Elles peuvent transmettre un ténia, Dipylidium caninum, à l’animal qui avale une puce en se léchant, et plus rarement à un jeune enfant. Votre vétérinaire sait le rechercher et le traiter. Pour une personne, toute réaction qui inquiète justifie l’avis d’un médecin ou d’un pharmacien.' },
    { q: 'Quand saura-t-on que la colocation en est vraiment sortie ?', a: 'Quand plus personne n’est piqué et que les chaussettes blanches restent blanches plusieurs semaines de suite. Quelques puces au cours des deux premières semaines n’ont rien d’anormal. Si vous en voyez toujours au-delà de quatre semaines, recontactez-nous : un nouveau traitement peut être nécessaire.' },
    { q: 'Le document remis après votre passage peut-il servir pour le dépôt de garantie ?', a: 'Il prouve qu’un professionnel a réalisé un traitement à telle date dans tel logement, ce qui est utile dans une discussion. Il ne décide pas à lui seul de qui devait payer ce traitement. Joignez-le à l’état des lieux et à vos échanges avec le propriétaire.' },
    { q: 'Traitez-vous aussi l’appartement d’un propriétaire qui loue plusieurs meublés ?', a: 'Oui, logement par logement, sur devis. Le propriétaire nous indique les accès, les occupants à prévenir et la présence éventuelle d’animaux. Une attestation est fournie, et le véhicule peut être banalisé sur demande.' },
    { q: 'Votre exterminateur se déplace-t-il au-delà de Palaiseau, vers Massy ou Orsay ?', a: 'Oui. Au nord-est, [Massy](/puces/massy) partage avec Palaiseau sa gare principale et possède sa propre page. Orsay, Igny, Champlan, Saclay, Vauhallan et Villebon-sur-Yvette touchent aussi la commune et nous y allons de la même façon. Pour les autres villes, voyez [les puces dans l’Essonne](/puces/essonne).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_PAL, WIKI_VILLE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces en colocation ou en studio à Palaiseau (91120) : ce qu’il faut retenir en une minute',
      points: [
        '**Un seul message, à tout le monde, le premier jour** : colocataires, bailleur ou gestionnaire, propriétaire de l’animal.',
        '**Une preuve plutôt qu’un soupçon** : l’insecte sous un ruban adhésif, daté, photographié.',
        '**Studio ou appartement dès 120 € TTC**, maison et résidence sur devis gratuit.',
        '**Aucun meuble du loueur à la benne** sans son accord écrit.',
        '**Le vétérinaire soigne l’animal**, nous traitons les sols et les textiles du logement.',
        '**L’aspirateur à tour de rôle** pendant les deux semaines qui suivent, sac jeté dehors.',
        '**Garantie d’un an** et attestation à transmettre à qui de droit.',
      ],
    },
    barometre: 'Les logements et les ménages de Palaiseau viennent du recensement de l’Insee ; la vie des puces, d’universités américaines et de Wikipédia. Aucun de ces nombres ne compte des puces dans la commune. Pour convaincre un colocataire sceptique, envoyez-lui [puces : tout savoir](/blog/puces-tout-savoir).',
    interventionNote: 'Urgence ou simple doute, personne n’est d’accord sur l’insecte ? Passez par notre page [identifier un nuisible](/identifier-nuisible) avec la photo prise dans l’appartement. La méthode générale, valable pour tous les logements, se trouve sur [traitement des puces](/services/puces).',
    methodes: {
      titre: 'Se débarrasser des puces à plusieurs à Palaiseau : à chaque méthode, une personne responsable',
      intro: 'Dans un logement partagé, une tâche sans nom n’est pas faite. Un traitement complet réunit cinq gestes ; voici, pour chacun, la personne la mieux placée pour s’en charger.',
      items: [
        { t: 'Le peigne et le vétérinaire : le maître de l’animal', x: 'Il vérifie le pelage, prend rendez-vous et suit la prescription. Tous les animaux du logement sont concernés, y compris celui qui ne se gratte pas.' },
        { t: 'L’aspirateur : chacun son tour', x: 'Il retire autour de 90 % des œufs d’une moquette, mais seulement 15 à 27 % des larves. Précieux, donc, sans pouvoir conclure à lui seul. Vider l’appareil dehors fait partie de la corvée.' },
        { t: 'La machine à 60 °C : celui qui a la clé de la buanderie', x: 'Draps, plaids du canapé, housse du panier. Le linge descend dans un sac noué et remonte dans un autre, propre.' },
        { t: 'Le produit au sol : le technicien', x: 'Insecticide professionnel et régulateur de croissance sont appliqués par une personne certifiée, aux endroits où vivent les œufs et les larves. Ce n’est pas une tâche à se répartir.' },
        { t: 'La vapeur sèche : le technicien également', x: 'Elle traite par la chaleur le canapé commun, le sommier ou le fauteuil de bureau, sans les détremper.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation quand on loue à Palaiseau ?',
      items: [
        { t: 'Un devis facile à partager', x: 'Il est écrit et gratuit. Vous le transférez aux colocataires, aux parents qui aident ou au propriétaire, et chacun lit la même chose.' },
        { t: 'Des rendez-vous après les cours', x: 'Nous travaillons en soirée, le samedi et le dimanche, quand tous les occupants peuvent ouvrir leur chambre.' },
        { t: 'Des questions sans jugement', x: 'Chaton non déclaré, ménage en retard, tapis ramassé dans la rue : nous avons besoin de l’information, pas des excuses.' },
        { t: 'Une cause recherchée', x: 'Animal, ancien occupant, meuble d’occasion, rongeurs. Un traitement qui ignore d’où viennent les puces prépare la dispute suivante.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide atteste une formation à l’emploi des biocides. Elle compte dans un studio où l’on cuisine à deux mètres du lit.' },
        { t: 'Une attestation', x: 'Elle porte la trace de l’intervention et circule du locataire au bailleur, ou du bailleur au locataire suivant.' },
      ],
    },
    attente: {
      titre: 'D’ici notre arrivée à Palaiseau : la liste à épingler dans la conversation du logement',
      faire: [
        '**Prévenir chaque occupant**, même absent, et recueillir son accord pour ouvrir sa chambre.',
        '**Noter les piqûres** : qui, quel jour, dans quelle pièce.',
        '**Aspirer le canapé commun** et le tour des lits, puis descendre le sac.',
        '**Conduire l’animal chez le vétérinaire** ou prendre la date.',
        '**Remonter du sol** livres, sacs de cours, chaussures et rallonges.',
      ],
      eviter: [
        '**Désigner un coupable** avant d’avoir une preuve.',
        '**Confier le chat à un ami** le temps que « ça passe ».',
        '**Déménager le matelas** d’une chambre à l’autre.',
        '**Allumer un fumigène** pendant que les autres sont en cours.',
        '**Donner ou vendre un tapis** qui vient de la pièce touchée.',
      ],
      note: 'Le jour venu, une personne au moins doit être présente au début pour montrer les lieux et répondre aux questions. Les autres peuvent laisser leur porte ouverte et un mot sur le bureau avec ce qu’ils ont remarqué.',
    },
    tarifsIntro: 'À Palaiseau, le devis tient compte de la surface, du nombre de chambres ouvertes par la colocation, des tapis et des meubles en tissu. Un studio ou un appartement est traité à partir de 120 € TTC ; une maison partagée, une résidence ou un commerce reçoit un devis gratuit.',
    garantie: {
      titre: 'Garantie d’un an contre les puces à Palaiseau : que se passe-t-il quand les occupants changent ?',
      paras: [
        'La garantie dure un an et permet un nouveau passage si besoin. En colocation, choisissez dès le départ qui conserve le devis, l’attestation et la date du traitement. Si cette personne s’en va en cours d’année, elle transmet le tout à celles qui restent, pour que nous retrouvions l’historique au premier appel.',
        'Prévenez-nous aussi quand un nouvel animal arrive dans l’appartement. Un chat adopté en février n’a rien à voir avec les puces traitées en octobre, et le vétérinaire doit le voir avant qu’il ne prenne possession du canapé. Les faits et les dates nous aident à distinguer une reprise d’une nouvelle introduction.',
      ],
    },
    pros: {
      titre: 'Bailleurs, foyers, hôteliers de Palaiseau : organiser le signalement avant la rentrée',
      intro: 'L’Insee recense dans la commune **3 résidences de tourisme et hébergements assimilés**, soit 824 places, ainsi que 2 hôtels et 169 chambres. Là où l’on change d’occupant plusieurs fois par an, une consigne claire vaut mieux qu’une affichette de plus dans le hall.',
      items: [
        { t: 'Foyers et résidences meublées', x: 'Donnez aux résidents une adresse unique pour les signalements, avec trois champs : chambre, date, photo. Nous examinons la chambre concernée puis, selon ce que l’on y trouve, ses voisines, sur devis.' },
        { t: 'Propriétaires de meublés', x: 'Entre deux locataires, demandez franchement si un animal a séjourné là. Regardez sous le sommier et derrière la plinthe avant de remettre les clés, plutôt qu’après le premier courriel.' },
        { t: 'Syndics', x: 'Si deux logements écrivent la même semaine, rapprochez les dates et les étages. Nous pouvons inspecter caves et circulations communes, et vous remettre une attestation pour le dossier de la copropriété.' },
        { t: 'Hôtels, commerces et bureaux', x: 'Une chambre, une réserve moquettée ou un espace de réunion peuvent recevoir des puces apportées par un animal. Nous convenons d’un horaire hors présence du public et d’un véhicule discret si vous le souhaitez.' },
      ],
    },
    prevention: {
      titre: 'Prochaine rentrée à Palaiseau : cinq règles de vie commune contre les puces',
      items: [
        { t: 'Parler des animaux avant de signer', x: 'Qui a un chat, qui en garde un le week-end, qui y est allergique ? Une question posée lors de la visite évite un secret en novembre.' },
        { t: 'Inscrire le chat au calendrier', x: 'Les dates données par le vétérinaire figurent sur l’agenda commun, pour que l’animal ne reste pas sans protection pendant les révisions.' },
        { t: 'Regarder les meubles récupérés', x: 'Un fauteuil trouvé sur le trottoir s’inspecte dehors, coutures et dessous compris. S’il a servi de couchage à un animal, laissez-le où il est.' },
        { t: 'Aspirer le commun, pas seulement le sien', x: 'Couloir, canapé, entrée : ces lieux sans propriétaire sont ceux où les œufs restent le plus longtemps. Un tour par semaine en temps ordinaire.' },
        { t: 'Transmettre l’information au suivant', x: 'Au départ d’un colocataire, notez sur une page la présence d’un animal, un éventuel traitement et sa date. L’arrivant saura quoi surveiller.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Palaiseau (91120) : une personne écrit, toute la colocation respire',
      paras: [
        'Plusieurs occupants piqués, un bébé dans le logement, une remise de clés imminente : dites-nous en quoi c’est une **urgence**, avec l’adresse, la surface et une photo. Un seul message bien rempli nous aide plus que cinq appels successifs de cinq colocataires. Nous convenons ensuite d’un créneau, en semaine, le soir ou le week-end.',
        'Le numéro est le **07 68 07 72 19**, WhatsApp compris. L’**exterminateur** vient avec son matériel ; de votre côté, préparez les clés de toutes les pièces et le nom de la personne qui restera joignable jusqu’à la fin du traitement.',
      ],
    },
    mairieNote: 'La mairie de Palaiseau ne traite pas les puces chez les particuliers : le logement relève de ses occupants, du bailleur ou du syndic. Elle peut en revanche vous orienter au sujet d’un animal errant sur la voie publique, ou d’un logement très dégradé dont le propriétaire ne donne plus signe de vie.',
  },
}

export default fiche
