// Mites à Paris 10e (25/12/2026). Angle : le tri ; ce que l’on garde, ce que l’on lave, ce que l’on congèle, ce que l’on jette.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-10.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75110', 'Paris 10e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Cumin, lentilles, riz, pistaches : dans une cuisine du 10e, faut-il tout jeter parce que trois papillons volent ? Presque jamais. Nous trions avec vous ce qui se garde, ce qui se congèle, ce qui se lave et ce qui part, puis nous traitons les cachettes où les mites attendent la suite.',
  societe: {
    titre: 'Mites à Paris 10e (75010) : la société de désinsectisation qui trie avant de traiter',
    paras: [
      'Devant une étagère infestée, deux réactions s’opposent : tout balancer, ou ne rien jeter en espérant que cela passe. La première coûte cher, la seconde coûte du temps. Entre les deux, il y a un **tri méthodique**, denrée par denrée et pull par pull. C’est le cœur de notre métier dans le 10e, parce qu’un traitement appliqué autour d’un paquet encore habité ne sert à rien.',
      'Rappelons qui fait quoi. La **mite alimentaire** se développe dans les légumineuses, les épices, le riz, les fruits secs. La **mite des vêtements** se nourrit de laine, de soie, de plumes, de feutre. À **29 042 habitants au km²** (Insee), l’arrondissement compte des cuisines compactes, des réserves de commerce au pied des immeubles et des caves anciennes : les deux espèces peuvent s’y rencontrer sans jamais se disputer le même repas.',
      'Une **société de désinsectisation** n’est pas une entreprise de débarras. Nos techniciens **Certibiocide**, basés à Saint-Maurice, sont là pour sauver ce qui peut l’être, 7 jours sur 7, en soirée comme le dimanche, sans supplément. Si le tri révèle un autre passager, nos pages [cafards à Paris 10e](/cafards/paris-10) et [puces à Paris 10e](/puces/paris-10) prennent le relais.',
    ],
  },
  chiffres: [
    { valeur: '83 873', texte: 'habitants sur 2,89 km² dans le 10e : quand la place est comptée, chaque paquet jeté ou gardé mérite une décision réfléchie.', source: GEO },
    { valeur: '4 jours', texte: 'à −18 °C : la règle pour un petit sac de graines ou de légumes secs que l’on souhaite conserver.', source: UKY_612 },
    { valeur: '2 semaines', texte: 'au minimum, entre −18 et −20 °C, pour un textile emballé dans un sac étanche. Le délai n’est pas le même que pour les denrées.', source: EH_FROID },
    { valeur: '30 à 300 jours', texte: 'pour un cycle de mite alimentaire, avec une durée typique de 50 jours. Un paquet mal trié peut donc parler longtemps après.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites dans le 10e : ce que nous trions, du faubourg Saint-Denis au canal',
    intro: 'Saint-Vincent-de-Paul, Porte-Saint-Denis, Porte-Saint-Martin, Hôpital-Saint-Louis : quatre quartiers officiels, et des placards bien différents. Voici, secteur par secteur, la pile par laquelle nous commençons.',
    zones: [
      {
        nom: 'Le faubourg Saint-Denis : la pile des épices',
        texte: 'Épiceries, primeurs et restaurants se touchent **rue du Faubourg-Saint-Denis**, le long d’immeubles à cours et de passages. Si vous y achetez épices, riz ou fruits secs en quantité, le tri commence là. On verse chaque sachet sur une assiette claire. Des **grains collés par un fil**, une petite chenille rosée, une poussière qui s’agglomère : à écarter. Rien de tout cela ? Direction un bocal, après passage au froid.',
        photo: photoVille('paris-10', 'faubourg-saint-denis.jpg', 'Le carrefour de la rue du Château-d’Eau et de la rue du Faubourg-Saint-Denis', 'Le **faubourg Saint-Denis** : épices, riz et fruits secs se contrôlent sachet par sachet, sur une assiette claire.', 'Greg Wolf', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Ch%C3%A2teau_d%27Eau,_Rue_du_Faubourg_Saint-Denis,_Paris_May_2015.jpg'),
      },
      {
        nom: 'Le marché Saint-Quentin et les gares : la pile du passage',
        texte: 'Entre le **marché couvert Saint-Quentin**, la gare du Nord et la gare de l’Est, hôtels et meublés voient défiler les voyageurs. Un placard de location peut garder le demi-paquet de pâtes d’un séjour précédent. Ici, la règle est simple : tout ce qui n’a pas de propriétaire part. On trie ensuite les **couvertures et les plaids**, qui passent d’un lit à l’autre, avant de traiter la chambre libérée.',
        photo: photoVille('paris-10', 'marche-saint-quentin.jpg', 'Le soubassement de brique, les arcades de fonte et les vitrages du marché couvert Saint-Quentin à Paris', 'Le **marché Saint-Quentin** : dans un meublé voisin, un paquet laissé par un voyageur n’a rien à faire au placard.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_10e_March%C3%A9_Saint-Quentin_395.jpg'),
      },
      {
        nom: 'Le canal Saint-Martin : la pile des lainages',
        texte: 'Le long des quais de Valmy et de Jemmapes, des immeubles à combles dominent le **canal Saint-Martin**. Un pull de seconde main, une couverture de pique-nique, un bonnet jamais lavé : la pile textile se fait en trois tas, **sain, douteux, atteint**. Le premier est nettoyé et rangé sous housse. Le deuxième part au froid. Le troisième est examiné avec vous, car un petit trou ne condamne pas un beau tricot.',
        photo: photoVille('paris-10', 'canal-saint-martin.jpg', 'Le canal Saint-Martin et ses quais bordés d’arbres en automne', 'Le **canal Saint-Martin** : pulls et couvertures se répartissent en trois tas avant tout traitement de la penderie.', 'Gerda Arendt', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_Saint-Martin_from_Passerelle_Bichat,_Paris.jpg'),
      },
      {
        nom: 'Les portes Saint-Denis et Saint-Martin : la pile des stocks',
        texte: 'Autour des deux arcs, théâtres, restaurants et **commerces de gros** occupent rez-de-chaussée et sous-sols. Le tri change d’échelle : on ne raisonne plus par paquet mais par **lot**, avec sa date d’arrivée et sa place sur la palette. Un lot atteint est isolé, ses voisins sont ouverts par sondage. Le local n’est traité qu’une fois les marchandises écartées, qu’il s’agisse de farine ou de coupons de laine.',
        photo: photoVille('paris-10', 'porte-saint-denis.jpg', 'L’arc de la porte Saint-Denis entre deux immeubles', 'La **porte Saint-Denis** : dans une réserve de commerce de gros, le contrôle se fait lot par lot.', 'Coyau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Porte_Saint-Denis_01.jpg'),
      },
      {
        nom: 'L’hôpital Saint-Louis et la Grange-aux-Belles : la pile de la cave',
        texte: 'Fondé en 1607, l’**hôpital Saint-Louis** reste le repère de ce côté-ci du canal. Autour, immeubles anciens et cours. Quand une cave renferme tapis, cartons et valises, la pile la plus haute est aussi la moins connue. Nous proposons de la faire en une seule fois, sur place, sous un bon éclairage : ce qui est en **laine ou en plumes** se déballe, le reste ne concerne pas les mites.',
        photo: photoVille('paris-10', 'hopital-saint-louis.jpg', 'Les toits et le mur d’enceinte de l’hôpital Saint-Louis', 'L’**hôpital Saint-Louis** : dans les immeubles anciens alentour, le tri de la cave porte sur la laine et les plumes.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_10e_H%C3%B4pital_Saint-Louis_636.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Savoir quelle mite on a dans le 10e pour savoir quoi jeter',
    intro: 'L’espèce décide de la pile à faire. Avec la première, vos vêtements ne risquent rien ; avec la seconde, votre épicerie est hors de cause. Quatre images pour éviter un sac-poubelle inutile.',
    items: [
      {
        nom: 'Pyrale des fruits secs : on trie la cuisine',
        texte: 'Aile **grise en haut, cuivre en bas** : pas de doute, c’est la mite alimentaire. Les textiles peuvent rester où ils sont. En revanche, toute denrée sèche ouverte est à examiner, du lait en poudre au café. Une seule ponte compte **100 à 300 œufs** : un sachet oublié fausse tout le travail.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : quand on la reconnaît, on trie les denrées sèches et on laisse les vêtements tranquilles.' },
      },
      {
        nom: 'La même au fond d’un bocal : un cas à part',
        texte: 'Un papillon mort dans un contenant fermé est une bonne nouvelle déguisée. Il y est né, il n’en est pas sorti, et le **contenu entier est perdu**, mais les étagères ont été épargnées. Sur un rebord ou dans un tiroir, le même insecte signifie l’inverse : un emballage fuit quelque part. Lisez sa place avant de le jeter.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un bocal clos, elle condamne le bocal ; sur l’étagère, elle oblige à tout ouvrir.' },
      },
      {
        nom: 'Mite des vêtements : on trie la laine',
        texte: 'Couleur de **blé mûr**, sans dessin, à peine un centimètre. Elle se faufile dans les plis dès qu’on allume. Si c’est elle, laissez le riz en paix et sortez les matières animales : pulls, écharpes, plaids, chapeaux, oreillers de plumes, cuirs. Coton et synthétiques peuvent attendre leur tour sur le lit.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : sa présence concerne la laine, la soie, les plumes et le cuir, pas la cuisine.' },
      },
      {
        nom: 'La maille attaquée : à garder ou non ?',
        texte: 'Regardez à contre-jour. Un ou deux trous, une trame solide : on nettoie, on congèle, on reprise. Des zones entières transparentes, des **galeries de soie** dans l’épaisseur : la pièce est rarement récupérable. Dans tous les cas, elle voyage en sac fermé. Des petites peaux velues, sans soie, orientent vers l’anthrène, mais le tri du linge reste le même.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage abîmé** : l’état de la trame, vu à contre-jour, aide à décider s’il mérite d’être sauvé.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un tri bâclé ramène les mites dans un logement du 10e',
    paras: [
      'Parce qu’on trie **ce que l’on voit**. Le paquet ouvert devant part à la poubelle, celui de derrière reste. Or la mite alimentaire ne regarde pas les étiquettes : infusions, cacao, farine de pois chiche, graines pour l’oiseau, croquettes, tout produit sec est un candidat. Une bonne méthode consiste à vider une étagère à la fois, sur une table dégagée, et à ne rien remettre en place avant d’avoir décidé pour chaque article.',
      'Parce qu’on trie **le contenu et pas le contenant**. La larve arrivée à maturité quitte la nourriture. Elle s’installe à la jonction du mur et du plafond, dans un trou de taquet, sous le rebord d’une étagère. Dans une petite cuisine où les meubles montent haut, cette zone est difficile à voir sans escabeau. Une denrée saine reposée sur une étagère pleine de cocons redeviendra suspecte : d’où l’aspiration, puis le traitement du meuble.',
      'Parce qu’on trie **trop tard**. Le nombre d’insectes renseigne sur l’ancienneté : plus il y en a, plus l’affaire est vieille. Avec un cycle qui peut se boucler en 25 jours, reporter le rangement au mois suivant laisse le temps d’une génération. Un logement chauffé ne connaît pas de trêve, puisque les papillons sortent dès que l’on approche des 20 °C. Mieux vaut une heure ce soir qu’un week-end entier plus tard.',
      'Parce qu’on trie **seul**. Dans un immeuble à cour, avec un commerce au rez-de-chaussée et plusieurs cuisines par palier, un voisin peut avoir le même souci et ne pas oser en parler. Une affichette neutre dans le hall ou un mot dans un groupe de résidents suffit à le savoir. Si deux logements sont touchés, le tri et le traitement gagnent à être faits la même semaine.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Paris 10e (75010) : trier, assainir, traiter, vérifier',
    etapes: [
      { t: 'Trier à distance', x: 'Avant de nous déplacer, nous regardons vos photos : étagère, sachet, tissu, insecte. Vous savez déjà ce qui peut partir. Le prix suit, **dès 120 € TTC pour une pièce**, sur devis gratuit pour un logement entier ou un local professionnel ([tarif d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Trier sur place', x: 'Le technicien refait le tour, et un œil exercé peut corriger une ou deux décisions. Il ouvre les doublures d’emballage, palpe les coutures, inspecte tapis et cartons de cave. Rien n’est jeté sans votre accord, et chaque sac sort fermé.' },
      { t: 'Traiter le vide', x: 'Étagères, tiroirs et penderies débarrassés sont **aspirés** dans les moindres joints. La **vapeur sèche** passe ensuite, si le matériau l’accepte. L’**insecticide**, réservé aux fissures, n’approche ni une denrée, ni un tissu, ni un matelas. On ne remplit de nouveau qu’après séchage ou délai de retour.' },
      { t: 'Vérifier le rangement', x: 'Bocaux, housses, étiquettes datées : nous relisons avec vous la nouvelle organisation. Un **piège à phéromones** surveille les mâles rescapés. L’attestation est fournie si un bailleur ou un gérant la réclame, et la garantie vous suit pendant un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 10e (75010) : cinq tris types, cinq décisions',
    cas: [
      { t: 'Le grand sac de riz entamé', x: 'Imaginons un sac de plusieurs kilos au bas d’un placard. En surface, rien ; au fond, des grains en chapelet. **Décision : on jette**, car des œufs peuvent rester entre les grains. Le reste de l’étagère est ouvert, le sol du placard aspiré, et le prochain achat sera réparti dans deux boîtes hermétiques.' },
      { t: 'La collection d’épices', x: 'Vingt petits pots, dont trois en sachet plié. Situation type d’une cuisine du faubourg. **Décision : on garde les pots vissés**, après un coup d’œil sous le couvercle, et l’on se sépare des sachets douteux. Les papillons venaient du paprika ? Le traitement se concentre alors sur ce tiroir et ses rails.' },
      { t: 'Le manteau de friperie', x: 'Beau, en laine, à peine porté, et rangé tel quel avec les autres. Un trou apparaît sur l’écharpe d’à côté. **Décision : on isole les deux**, on les nettoie selon l’étiquette ou on les met au froid, puis on traite le placard. La règle pour la suite : tout textile d’occasion passe par le lavage avant le cintre.' },
      { t: 'Le studio meublé entre deux locataires', x: 'Placards à moitié pleins, plaid en laine, tapis fin. **Décision : on vide tout ce qui est consommable**, sans hésiter. Le plaid et le tapis sont contrôlés et assainis. Dans un logement inoccupé, l’intervention est rapide, et le prochain arrivant trouve des étagères nues et saines.' },
      { t: 'L’arrière-boutique d’une épicerie', x: 'Supposons trois lots de fruits secs, un seul avec des larves. **Décision : on détruit un lot**, on place les deux autres en observation, dans une zone séparée. La réserve est traitée hors ouverture, fissures et dessous de palettes compris. Le gérant garde l’attestation avec ses documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Denrées perdues, traitement, parties communes : qui paie quoi dans le 10e ?',
    paras: [
      '**Les provisions et les vêtements** touchés par vos propres mites restent à votre charge, comme le traitement qui va avec. C’est la règle générale pour un foyer né d’un achat ou d’un rangement. Un tri soigneux limite la perte, d’où l’intérêt de ne rien jeter à la hâte.',
      '**Le logement déjà infesté** à votre arrivée relève du bailleur. La loi du 6 juillet 1989, à son article 6, l’oblige à remettre un bien exempt d’espèces nuisibles et de parasites ; le site service-public.fr en fait un critère de décence. Gardez les emballages trouvés dans les placards, ou au moins leur photo : la date de péremption est parfois plus éloquente qu’un long courrier.',
      '**Les espaces partagés** sont l’affaire du syndic : cave collective, local de cour, combles. Leur désinsectisation compte parmi les charges que le propriétaire peut répercuter sur le locataire. Quand un commerce et des logements sont touchés ensemble, chacun paie chez soi et l’on partage le calendrier. Des exemples figurent dans [ce dossier sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quels aliments dois-je jeter si j’ai des mites dans ma cuisine du 10e ?', a: 'Ceux qui montrent des fils, des grumeaux, des larves ou des papillons, sans exception. Ajoutez les paquets ouverts qui les touchaient. Les conserves, les bocaux à joint et les emballages intacts se gardent, une fois essuyés et contrôlés dans les replis.' },
    { q: 'Mes épices du faubourg Saint-Denis sont-elles perdues ?', a: 'Pas si elles sont en pot vissé et que la poudre reste fluide. Un sachet plié est plus exposé. En cas d’hésitation sur une petite quantité, quatre jours au congélateur à **−18 °C**, puis un pot fermé. Si vous voyez de la soie, ne cherchez pas à récupérer.' },
    { q: 'Combien facturez-vous la désinsectisation d’une petite cuisine ?', a: 'À partir de **120 € TTC**, recherche du foyer et traitement compris. Le prix d’un appartement complet ou d’un commerce dépend de ce qu’il y a à trier et à traiter : le devis est gratuit ([tous les prix](/tarifs/mites)).' },
    { q: 'Peut-on tamiser une farine infestée pour la garder ?', a: 'Non. Le tamis arrête les larves et les fils, mais rien ne garantit qu’il retire les œufs et les souillures. Jetez-la en sac noué, descendez le sac sans tarder, et nettoyez l’endroit où elle se trouvait. Une farine neuve ne revient que dans un placard assaini.' },
    { q: 'Je loue un meublé près de la gare du Nord : comment éviter les mites entre deux séjours ?', a: 'Videz les placards à chaque départ, sans rien laisser « pour les suivants ». Préférez des couvertures lavables, contrôlez le dessous des tapis, laissez un piège témoin dans la cuisine. À la première capture, une photo nous permet de vous dire s’il faut intervenir.' },
    { q: 'Le commerce en bas de chez moi stocke des denrées : peut-il m’envoyer des mites ?', a: 'C’est possible, un papillon emprunte une cour ou une cage d’escalier. Ce n’est pas une preuve. Triez votre cuisine, mettez tout en bocaux et observez. Si de nouveaux individus arrivent encore, parlez-en au gérant et au syndic, photos en main.' },
    { q: 'Un pull troué par les mites peut-il être porté de nouveau ?', a: 'Oui, après avoir été débarrassé des œufs et des larves : lavage à chaud, nettoyage à sec ou froid prolongé, selon la maille. La reprise vient ensuite. Ne le remettez pas dans le placard avant que celui-ci ait été traité.' },
    { q: 'Mes livres et mes papiers sont-ils au menu des mites ?', a: 'Non. La mite alimentaire vise les denrées sèches, celle des vêtements les fibres animales. Une reliure en cuir peut en théorie intéresser la seconde, un livre de poche jamais. Vous pouvez donc sortir la bibliothèque de la liste du tri.' },
    { q: 'J’habite au bord du canal : l’humidité fait-elle venir les mites ?', a: 'Nous n’avons pas de raison de l’affirmer. Ce qui les attire est la nourriture, et ce qui les accélère est la **chaleur**. Au bord de l’eau comme ailleurs, la recherche porte sur les paquets, les lainages et les endroits calmes du logement.' },
    { q: 'Qu’est-ce que ces petites chenilles sur mon plan de travail ?', a: 'Si elles sont blanc sale, un peu rosées et lisses, il s’agit de larves de mite alimentaire. Leur taille finale est de **12 à 14 mm**. Elles ont quitté leur nourriture et cherchent un abri. Suivez la direction inverse : le paquet d’origine n’est pas loin.' },
    { q: 'Faut-il passer les placards au vinaigre après le tri ?', a: 'Un nettoyage enlève les miettes, c’est toujours cela de pris. Il n’atteint pas les cocons enfoncés dans les trous et les joints. L’aspirateur à embout fin est plus utile en premier. Pour un foyer installé, un traitement professionnel prend la suite.' },
    { q: 'Où jeter les denrées infestées dans un immeuble du 10e ?', a: 'Dans un sac fermé hermétiquement, déposé directement au local à poubelles, bac refermé. Ne passez pas par la corbeille de la cuisine. Si le local est lui-même envahi, dites-le au gardien ou au syndic : cela mérite une inspection commune.' },
    { q: 'Est-ce que les mites transmettent des maladies ?', a: 'Pas à notre connaissance, ni l’une ni l’autre, et elles ne piquent pas. La mite des vêtements peut provoquer des **allergies**. Un aliment infesté reste impropre par souillure. Pour des piqûres nocturnes, lisez plutôt [punaises de lit à Paris 10e](/punaises-de-lit/paris-10).' },
    { q: 'Que valent les boules et plaquettes pour armoire ?', a: 'Peu de chose contre des larves déjà installées : aucune n’opère le tri à votre place. Les boules anciennes au paradichlorobenzène sont à proscrire, ce produit étant interdit comme biocide dans l’UE depuis **2008**. Un vêtement propre en housse fermée est mieux protégé.' },
    { q: 'Les larves peuvent-elles percer un emballage fermé ?', a: 'Un carton ou un plastique fin n’est pas une garantie : prenez du verre ou une boîte épaisse avec joint. C’est aussi pour cela que nous ouvrons les paquets « neufs » placés à côté d’un paquet atteint, en regardant les plis et les soudures.' },
    { q: 'Puis-je faire congeler tous mes tricots en même temps ?', a: 'Oui, si l’appareil tient entre **−18 et −20 °C** et si l’air circule entre les sacs. Comptez deux semaines pleines, en sacs étanches. Faute de place, procédez par lots et gardez les autres isolés, jamais mélangés.' },
    { q: 'Le tri suffit-il, ou faut-il toujours un traitement ?', a: 'Un début d’infestation limité à un paquet peut s’arrêter là. Des papillons qui reviennent, des larves au plafond ou plusieurs étagères touchées demandent un professionnel. Sur photo, nous vous dirons honnêtement de quel côté vous êtes.' },
    { q: 'Travaillez-vous aussi dans les arrondissements autour du 10e ?', a: 'Oui : [mites à Paris 9e](/mites/paris-9), [mites à Paris 18e](/mites/paris-18), [mites à Paris 19e](/mites/paris-19), [mites à Paris 11e](/mites/paris-11), [mites à Paris 3e](/mites/paris-3) et [mites à Paris 2e](/mites/paris-2). La démarche générale est décrite sur [services / mites](/services/mites).' },
    { q: 'Que devient la garantie si je rapporte un nouveau paquet infesté ?', a: 'La garantie d’un an couvre le foyer traité. Un nouvel achat est une autre histoire, mais appelez quand même : pris au premier sachet, le problème se règle parfois au téléphone. C’est tout l’intérêt des bocaux, qui empêchent un paquet de contaminer les autres.' },
    { q: 'Comment préparer un devis en quelques photos ?', a: 'Une vue de l’étagère ouverte, un gros plan de l’insecte, un autre du paquet ou du tissu, une dernière du plafond. Écrivez-nous sur WhatsApp ou téléphonez au **07 68 07 72 19**. Le devis est gratuit et vous repartez déjà avec une première consigne de tri.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('10e arrondissement de Paris', 'quartiers, faubourgs, gares, canal Saint-Martin, hôpital Saint-Louis'),
    UKY_612,
    WIKI_EN_PLODIA,
    WIKI_PLODIA,
    EH_FROID,
    UKY_609,
    WIKI_TINEOLA,
    REG_852,
    WIKI_PDB,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 10e (75010) : garder, laver, congeler ou jeter',
      points: [
        '**Garder** : conserves, bocaux à joint, paquets intacts et contrôlés.',
        '**Jeter** : tout ce qui contient fils, grumeaux ou larves, en sac noué.',
        '**Congeler** : 4 jours pour un petit sac de graines, 2 semaines pour un lainage.',
        '**Laver** : les matières animales du placard touché, selon l’étiquette.',
        '**Traiter** : meubles vides, fentes, angles du plafond, bords de tapis.',
        '**Payer juste** : 120 € TTC à partir d’une pièce, devis gratuit pour le reste ([tarifs](/tarifs/mites)).',
        '**En urgence** : sept jours sur sept, au même prix, garantie d’un an.',
      ],
    },
    barometre: 'Nos durées de congélation et nos chiffres de ponte sont repris de publications accessibles, listées ci-dessous. Pour préparer votre tri : [l’article sur les mites de cuisine](/blog/mites-alimentaires-cuisine) et [celui sur les mites de penderie](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un doute au milieu du tri ? Comparez l’insecte avec ceux de [notre page d’identification](/identifier-nuisible) avant de condamner toute l’étagère.',
    methodes: {
      titre: 'Élimination des mites à Paris 10e : à chaque pile son traitement',
      intro: 'Une fois les piles faites, chaque méthode trouve sa place. Aucune ne remplace le tri, toutes le complètent.',
      items: [
        { t: 'Pile « à garder » : essuyer, observer', x: 'Bocaux et boîtes sont dépoussiérés, couvercles compris. On les stocke à l’écart le temps du traitement, puis ils reprennent leur place.' },
        { t: 'Pile « fragile » : le froid', x: 'Soie, laine fine, feutre, petits sachets de graines : sac étanche et durée respectée. Simple, à condition d’avoir la place.' },
        { t: 'Mobilier vidé : aspiration et vapeur sèche', x: 'Le duo qui fait l’essentiel du travail dans une cuisine ou une penderie. L’une retire, l’autre chauffe les recoins restants.' },
        { t: 'Fissures : insecticide mesuré', x: 'Quand des larves se sont glissées derrière une plinthe ou un meuble fixé. Application par un technicien Certibiocide, pièce libérée, temps d’attente expliqué.' },
        { t: 'Après coup : phéromones', x: 'Un piège par zone, daté. Il dit si des mâles circulent encore, il ne dispense jamais d’avoir trouvé le paquet fautif.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi trier avec nous plutôt que seul face aux mites, dans le 10e',
      items: [
        { t: 'On jette moins', x: 'Un regard entraîné sépare le perdu du récupérable. Votre épicerie et vos pulls s’en portent mieux.' },
        { t: 'On n’oublie rien', x: 'Doublure de sachet, socle de meuble, carton du fond de cave : la liste de contrôle est toujours la même.' },
        { t: 'On adapte à la surface', x: 'Dans une petite pièce, tout ne peut pas être sorti d’un coup. Nous avançons étagère par étagère.' },
        { t: 'On respecte le voisinage', x: 'Sacs fermés dans l’escalier, véhicule sans logo sur demande, aucun commentaire sur le palier.' },
        { t: 'On vous écoute avant de proposer', x: 'Enfants, animaux, allergies, objets précieux : ces réponses orientent la méthode, avec ou sans produit.' },
        { t: 'On laisse une trace', x: 'Attestation, consignes de rangement, garantie d’un an : de quoi répondre à un bailleur ou à un gérant.' },
      ],
    },
    attente: {
      titre: 'Commencer le tri avant notre venue dans le 10e : mode d’emploi',
      faire: [
        'Dégager une **table claire** et travailler une étagère à la fois.',
        'Préparer **trois sacs** : à garder, à vérifier, à évacuer.',
        '**Photographier** chaque produit infesté avant de le fermer.',
        'Séparer les **matières animales** du reste du linge.',
        'Laisser les **étagères vides** telles quelles, cocons compris.',
      ],
      eviter: [
        'Transvaser une denrée **suspecte** dans un bocal propre.',
        'Poser les sacs infestés dans la **cage d’escalier**.',
        'Faire goûter la vieille semoule aux **pigeons**.',
        'Empiler les pulls douteux sur le **lit**.',
        'Vaporiser un produit sur les **aliments triés**.',
      ],
      note: 'La pile de laine contient des larves velues ? Mettez-les de côté et lisez [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement) : le tri est voisin, la recherche un peu différente.',
    },
    tarifsIntro: 'Dans le 10e, une cuisine de poche et une réserve d’épicerie ne se trient pas dans le même temps. Notre prix tient compte des pièces, du volume à examiner et des textiles, et il vous est communiqué avant toute visite.',
    garantie: {
      titre: 'Et si une mite a échappé au tri ? La garantie d’un an à Paris 10e',
      paras: [
        'Aucun tri humain n’est infaillible, c’est pour cela que nous nous engageons sur la durée. Pendant **un an**, si des larves reparaissent dans la pièce traitée, nous reprenons les piles et les supports avec vous, et nous repassons si besoin.',
        'Gardez la feuille de consignes sur la porte du placard : date du traitement, contenu des bocaux, relevé du piège. Un papillon tardif peut sortir d’un cocon, notez-le sans vous alarmer. Deux semaines de captures en hausse, en revanche, méritent un message.',
      ],
    },
    pros: {
      titre: 'Trier un stock professionnel dans le 10e : épiceries, tables, hôtels, grossistes',
      intro: 'Un stock représente de l’argent. L’objectif est d’en détruire le moins possible, de le prouver et de repartir sur des rayonnages traités.',
      items: [
        { t: 'Épiceries et produits du monde', x: 'Sacs de légumes secs, épices en vrac, fruits à coque : contrôle par lot et par date, zone d’isolement, traitement des rayonnages vides.' },
        { t: 'Restaurants des faubourgs', x: 'La réserve sèche se visite après le service. Le règlement (CE) n° 852/2004 fait de la maîtrise des nuisibles une obligation, attestation à l’appui.' },
        { t: 'Hôtels des deux gares', x: 'Couvertures en laine, tapis de couloir, petit-déjeuner en vrac : textile et alimentaire sont examinés le même jour.' },
        { t: 'Grossistes en textile et accessoires', x: 'Coupons de laine, feutre, plumes, cuir. Le lot atteint est écarté, les voisins sondés, le dépôt traité une fois les allées dégagées.' },
      ],
    },
    prevention: {
      titre: 'Ne plus jamais avoir à tout trier : cinq habitudes pour le 10e',
      items: [
        { t: 'Un tri éclair tous les deux mois', x: 'Une étagère, cinq produits, un coup d’œil dans chaque sachet. Le problème est pris quand il tient dans une main.' },
        { t: 'Des formats à votre mesure', x: 'Un grand sac n’est une économie que s’il est terminé. Sinon, partagez-le entre boîtes étanches dès l’ouverture.' },
        { t: 'Une étiquette par bocal', x: 'Nom et date d’ouverture. On finit l’ancien avant d’entamer le neuf, sans avoir à deviner.' },
        { t: 'Le lavage, péage de la penderie', x: 'Friperie, cadeau, vêtement prêté : rien n’entre sans avoir été nettoyé, rien n’est remisé après avoir été porté.' },
        { t: 'Un carton ouvert par saison', x: 'À la cave, un carton différent à chaque passage. En quelques visites, plus aucun lainage n’y vit caché.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 10e (75010) : par quoi commencer dans les dix premières minutes',
      paras: [
        'Des larves dans le bac à riz d’un restaurant, des papillons par dizaines au retour de vacances, un vestiaire de théâtre touché : l’**urgence** appelle un ordre simple. Fermez la pièce, isolez le plus atteint, gardez un insecte. Le reste peut attendre que vous nous ayez parlé.',
        'Un **exterminateur** joignable au **07 68 07 72 19**, tous les jours, soirs et jours fériés inclus, guide vos premiers gestes et prépare le traitement. Une photo WhatsApp de l’étagère vaut un long discours, et le devis ne coûte rien.',
      ],
    },
    mairieNote: 'La **mairie du 10e** ne prend pas en charge les mites d’un logement. Voyez avec votre **propriétaire** si elles étaient là avant vous, avec le **syndic** pour une cave ou un local de cour. Un commerce alimentaire mal tenu ou un immeuble dégradé peut, lui, être signalé aux services d’hygiène.',
  },
}

export default fiche
