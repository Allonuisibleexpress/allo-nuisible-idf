// Mites à Châtillon (25/12/2026). Angle : l’envers des choses. Dessous de tapis, dos de tiroirs, sous-face d’étagères, fond de carton : dans la ville des anciennes carrières, on cherche sous la surface.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/chatillon.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92020', 'Châtillon')
const VILLE = wiki('Châtillon (Hauts-de-Seine)', 'urbanisme, transports, lieux et monuments, histoire')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Le tapis est beau sur le dessus, rongé dessous. L’étagère paraît nette, mais sa sous-face porte trois cocons. À Châtillon, dont le sous-sol fut creusé de carrières, on sait que l’essentiel se passe parfois sous la surface : pour les mites, c’est toujours vrai. Nous retournons, nous trouvons, nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Châtillon (92320) : retourner avant de traiter',
    paras: [
      'Une mite se montre peu, et jamais là où elle travaille. Le papillon doré file derrière un manteau ; le papillon de cuisine se pose sur un mur, loin du paquet dont il est issu. Quant aux larves, elles vivent **à l’envers du décor** : sous un tapis, dans un ourlet, au revers d’une étiquette, sous le rabat d’un sachet. Notre **société de désinsectisation** commence donc par une opération toute simple : retourner ce que l’on regarde d’ordinaire de face.',
      'Les deux espèces ne se cachent pas sous les mêmes objets. La **mite alimentaire** se tient dans les denrées sèches et gagne ensuite les recoins de la cuisine. La **mite des vêtements** reste au contact de sa nourriture : laine, soie, plumes, fourrure, feutre, cuir. Savoir laquelle vous avez, c’est savoir quel objet soulever en premier et quel traitement prévoir. Une photo sur WhatsApp suffit pour vous le dire.',
      'Châtillon rassemble **36 705 habitants** sur **2,92 km²** (Insee), entre rues de maisons, résidences et immeubles du centre. Nos techniciens **Certibiocide** partent de Saint-Maurice et se déplacent chaque jour de la semaine, soirée et week-end compris. Si ce que vous trouvez sous le meuble est une crotte sombre et allongée, il ne s’agit plus d’insectes : voyez [rats et souris à Châtillon](/deratisation/chatillon).',
    ],
  },
  chiffres: [
    { valeur: '12 554', texte: 'habitants au kilomètre carré à Châtillon : le plancher de l’un est le plafond de l’autre, et l’envers d’une cloison appartient au voisin.', source: GEO },
    { valeur: '7 à 10 mm', texte: 'pour une mite des vêtements adulte : assez petite pour se loger sous un bouton ou dans le pli d’un col.', source: WIKI_TINEOLA },
    { valeur: '50 jours', texte: 'environ, pour un cycle typique de mite alimentaire, qui peut s’étirer de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'au minimum entre −18 et −20 °C pour assainir un textile fragile, envers et endroit, dans son sac étanche.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Châtillon : ce qu’il faut soulever, secteur par secteur',
    intro: 'De République aux Sablons, l’Insee compte onze petits secteurs châtillonnais. Le bâti change d’une rue à la suivante. Pour chaque type de logement, voici l’objet que nous retournons en premier.',
    zones: [
      {
        nom: 'Les rues de maisons, autour de l’allée des Chalets',
        texte: 'Toits de tuiles, clôtures, jardinets : dans une maison, le premier réflexe est de lever le nez vers les combles. Sous les tuiles, un **nid abandonné** contient des plumes et des débris dont se nourrissent les larves de la mite des vêtements. Nous regardons ensuite la **sous-face** des malles, le dessous des tapis roulés et le fond de l’abri où se gardent peut-être des graines. Les deux espèces peuvent cohabiter sous un même toit sans se croiser.',
        photo: photoVille('chatillon', 'allee-des-chalets.jpg', 'L’allée des Chalets à Châtillon, ses maisons à toits de tuiles, ses clôtures et une haie pourpre fleurie de chèvrefeuille', 'L’**allée des Chalets** : sous un toit de tuiles, un ancien nid peut nourrir des mites avant qu’elles n’atteignent les penderies.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Chalets_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_1.jpg'),
      },
      {
        nom: 'Le centre, la mairie et le marché',
        texte: 'Autour de l’église **Saint-Philippe-et-Saint-Jacques** et de la **mairie**, les immeubles anciens voisinent avec les commerces, et la **Folie Desmares** n’est pas loin du marché. Dans ces appartements, le dos des placards mérite une lampe : une cloison irrégulière laisse un vide où glissent les miettes, les grains de riz et les larves. On démonte la plinthe du meuble bas quand elle se retire sans dommage, et l’on aspire avant d’y passer la vapeur.',
        photo: photoVille('chatillon', 'folie-desmares.jpg', 'La façade de la Folie Desmares à Châtillon', 'La **Folie Desmares**, près du marché : dans les immeubles du centre, les larves de mites profitent du vide derrière les placards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Folie_Desmares_-_Ch%C3%A2tillon_(FR92)_-_2023-08-15_-_3.jpg'),
      },
      {
        nom: 'Les résidences le long de la coulée verte',
        texte: 'La **coulée verte du Sud-Parisien** passe entre les résidences avant de filer vers Malakoff et Bagneux. En immeuble, l’envers d’une étagère de cuisine est à portée de main : passez-y les doigts. Une petite bosse soyeuse, collée dans l’angle, est un **cocon** de mite alimentaire. Les talus voisins n’ont rien à voir avec cela ; c’est un paquet, à l’intérieur, qui a fourni la larve.',
        photo: photoVille('chatillon', 'coulee-verte.jpg', 'La coulée verte bordée de haies et d’immeubles à Châtillon', 'La **coulée verte** entre haies et immeubles : les mites de cuisine viennent d’un paquet du placard, pas des arbustes d’en bas.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:40_Ch%C3%A2tillon_Coul%C3%A9e_verte.jpg'),
      },
      {
        nom: 'Les abords de la D 906 et du tramway T6',
        texte: 'Le long de l’axe que suit le **T6**, les logements profitent du tramway et, au terminus **Châtillon-Montrouge**, de la ligne 13. Si vous venez d’y emménager, pensez au fond des cartons. Il garde ce que l’on n’a pas vu : un pull de laine sous des livres, un sachet percé sous la vaisselle. Un carton se vide jusqu’au dernier papier, puis s’aplatit et sort du logement.',
        photo: photoVille('chatillon', 'notre-dame-calvaire.jpg', 'L’église Notre-Dame-du-Calvaire de Châtillon, en brique rouge', '**Notre-Dame-du-Calvaire** et sa brique rouge : à l’emménagement, le fond des cartons se contrôle avant de garnir les placards.', 'Binche', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame-du-Calvaire_-_Ch%C3%A2tillon_-_Haut-de-Seine_%E2%80%93_France_%E2%80%93_M%C3%A9rim%C3%A9e_PA92000012.jpg'),
      },
      {
        nom: 'Les Boulottes et le souvenir des carrières',
        texte: 'Au quartier des **Boulottes**, un treuil à manège rappelle que l’on remontait ici la pierre de galeries souterraines. Une cave d’immeuble est plus modeste, mais elle suit la même logique : ce qui est descendu ne remonte pas toujours. Le **vieux tapis relégué à la cave** fait partie des sources classiques de mites des vêtements, selon l’université du Kentucky. Remontez-le en photo d’abord, en vrai seulement après notre avis.',
        photo: photoVille('chatillon', 'treuil-auboin.jpg', 'Le treuil à manège de la carrière Auboin à Châtillon', 'Le **treuil de la carrière Auboin** : comme la pierre autrefois, le tapis oublié à la cave est à remonter au jour pour trouver les mites.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chatillon_treuil_carriere_Auboin.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Châtillon : reconnaître l’insecte de face, et ses larves de dos',
    intro: 'Quatre photos, quatre indices. Prenez aussi l’objet sous son mauvais côté : l’envers d’un tapis ou l’intérieur d’un rabat nous en apprend autant que le papillon.',
    items: [
      {
        nom: 'Sur le mur de la cuisine : la pyrale des fruits secs',
        texte: 'Posée ailes repliées, elle montre une moitié **claire et grise**, une moitié **rousse et cuivrée**. Ce papillon a grandi dans une denrée sèche, puis a quitté son cocon. Ne cherchez pas le foyer sous lui, mais dans les meubles alentour. Une femelle laisse derrière elle de **100 à 300 œufs**, et chacun peut donner une larve si la nourriture est accessible.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale des fruits secs** au repos : le mur où elle se pose n’est pas l’endroit où elle a grandi.' },
      },
      {
        nom: 'Sous la dernière boîte : un papillon tombé là',
        texte: 'Soulevez les boîtes que l’on ne déplace jamais. Un adulte mort s’y trouve parfois, ses **deux teintes** encore lisibles. Tout près, l’indice décisif est ailleurs : une **trame de soie** au fond d’un paquet, visible seulement quand on le renverse sur un plateau, ou une larve **rosée** qui s’éloigne.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** retrouvée sous des boîtes : renversez aussi les paquets voisins sur un plateau.' },
      },
      {
        nom: 'Dans l’ombre du vêtement : la mite dorée',
        texte: 'La **mite des vêtements** ne tourne pas autour des lampes, elle s’en écarte. On l’aperçoit une seconde en retournant une manche. L’adulte **ne s’alimente pas** ; sa présence signifie que des larves ont trouvé de quoi manger, et que d’autres suivront. Regardez l’intérieur du vêtement avant l’extérieur.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et fuyante : c’est en retournant l’étoffe qu’on la surprend.' },
      },
      {
        nom: 'Au revers du tissu : l’ouvrage des larves',
        texte: 'Un trou se voit de face ; sa cause se lit au dos. **Tubes ou plaques de soie**, crottes teintées comme la laine, fibres coupées court : tout est là. Les larves évitent le grand jour, d’où leur goût pour les **ourlets, cols et coutures**. Un amas de mues velues, sans fil, dirait plutôt anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** : retournez-le, la soie et les crottes des larves se logent dans les coutures.' },
      },
    ],
  },
  local: {
    titre: 'Sous le tapis, derrière le tiroir : les cachettes de mites d’un logement châtillonnais',
    paras: [
      '**Le tapis** est l’exemple parfait. Le milieu, piétiné et aspiré, reste intact. Les bords glissés sous le canapé et la face contre le sol sont tranquilles et sombres : les larves de la mite des vêtements s’y établissent. On peut vivre des mois sur un tapis attaqué sans le savoir. Un geste suffit pour vérifier : relevez un coin, puis l’autre, et passez la main à contre-poil.',
      '**Le tiroir** a un arrière que l’on oublie. Un sachet de levure ou un reste de lentilles y tombe, invisible, et la mite alimentaire s’en contente. Sortez le tiroir entièrement de ses glissières, regardez le fond du caisson. Faites de même avec la plinthe amovible sous les meubles bas, où les miettes se rassemblent. Ces endroits expliquent bien des retours après un tri pourtant sérieux.',
      '**L’étagère** a deux faces, et une seule se nettoie. La larve de mite alimentaire, une fois nourrie, quitte la denrée pour tisser son cocon à l’abri : sous une tablette, dans un trou de taquet, au sommet du mur. Comme elle se reproduit toute l’année dans un logement où il fait environ **20 °C**, ces cocons donnent des papillons en plein hiver, alors que les placards ont été vidés.',
      '**Le fauteuil**, enfin, a un dessous tendu de toile et des coussins garnis. Plumes ou laine y attirent les larves sans que l’assise n’en montre rien. Ajoutez le chapeau posé en haut de l’armoire et l’écharpe au fond d’une valise. L’université du Kentucky range justement l’**écharpe ou le chapeau oublié** au nombre des sources d’infestation : de petits objets, mais de vrais foyers.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Châtillon (92320) : endroit, envers, fentes, suivi',
    etapes: [
      { t: 'L’endroit : ce que vous voyez déjà', x: 'Vous nous adressez une photo du papillon et du dégât. Nous reconnaissons l’espèce, nous vous disons quoi retourner en attendant et nous fixons le prix : **120 € TTC pour commencer**, cuisine ou penderie. Plusieurs pièces, une maison ou un local professionnel reçoivent un devis gratuit ([combien coûte un traitement des mites](/tarifs/mites)).' },
      { t: 'L’envers : ce que nous allons chercher', x: 'Tapis relevés, tiroirs déposés, tablettes inspectées par-dessous, coussins ouverts si leur housse le permet. Le technicien avance d’un objet au suivant jusqu’à la denrée ou au textile qui nourrit les larves. Vous assistez à la recherche si vous le souhaitez : elle est instructive.' },
      { t: 'Les fentes : le traitement proprement dit', x: 'Un embout fin **aspire** soies, œufs et cocons. La **vapeur sèche** suit le même tracé sur les supports résistants. Les textiles délicats partent au **froid**. L’**insecticide**, réservé aux interstices, complète le travail si les larves ont essaimé. Il n’est déposé ni sur un aliment, ni sur un habit, ni sur un matelas.' },
      { t: 'Le suivi : ce que nous vérifions', x: 'Des **pièges à phéromones** mesurent l’activité des mâles après le traitement. Vous gardez une attestation et des conseils de rangement. Notre **garantie d’un an** prévoit un nouveau passage si besoin, car un objet oublié peut toujours refaire surface.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Châtillon (92320) : cinq objets retournés, cinq cas types',
    cas: [
      { t: 'Le tapis du salon', x: 'Cas type : une frange qui s’effiloche, un propriétaire qui accuse l’aspirateur. Le tapis relevé montre des plaques de soie et une zone rase de la taille d’une main. Les deux faces sont aspirées, la vapeur sèche est utilisée si les couleurs tiennent, puis le parquet recouvert est traité à son tour.' },
      { t: 'Le tiroir qui ferme mal', x: 'Imaginons une cuisine triée avec soin où les papillons persistent. Derrière le tiroir, un sachet de noisettes écrasé bloque la glissière. Le sachet explique tout. Il part dans un sac noué, le caisson est aspiré, puis nous contrôlons les tablettes au-dessus, par-dessous.' },
      { t: 'La tenture du couloir', x: 'Une tenture de laine accrochée au mur n’a jamais été décrochée. Dans cette situation, l’envers est plein de petits tubes, tandis que la face visible semble simplement passée. La pièce est déposée à plat, évaluée, et orientée vers la vapeur ou vers le froid selon sa solidité.' },
      { t: 'La valise du haut de l’armoire', x: 'Supposons qu’elle contienne deux pulls et un bonnet depuis un voyage ancien. En l’ouvrant, un papillon doré s’enfuit. La valise est vidée au-dessus d’un drap clair, aspirée dans ses doublures ; la laine est lavée à chaud ou nettoyée à sec. L’armoire est inspectée dans la foulée.' },
      { t: 'Le présentoir d’une boutique alimentaire', x: 'Un commerçant nettoie chaque soir le devant de ses rayons. Les larves, elles, sont sous le socle. Dans ce scénario professionnel, le meuble est avancé, les lots du bas sont contrôlés, les fentes sont traitées après la fermeture et un compte rendu est remis pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'L’envers du bail : qui prend en charge les mites à Châtillon ?',
    paras: [
      'La face visible du bail est simple : l’occupant entretient ce qu’il utilise. Des mites nées dans ses paquets ou ses lainages sont donc, en règle générale, **traitées à ses frais**. Un propriétaire occupant est dans la même situation, avec l’avantage de ne devoir convaincre personne.',
      'L’envers est moins connu. Avant l’entrée dans les lieux, c’est au bailleur de garantir un logement **sans infestation d’espèces nuisibles et parasites**, comme le prévoit l’article 6 de la loi du 6 juillet 1989. Retournez les étagères le jour de l’état des lieux : des cocons collés dessous prouvent une présence antérieure. Faites-les inscrire, photo jointe, avant de signer.',
      'Le troisième côté, c’est l’immeuble. Une cave collective encombrée ou des combles communs habités par les oiseaux regardent le **syndic**, et la désinsectisation des parties communes fait partie des charges récupérables. Pour un point complet, lisez [qui paie quand un nuisible s’installe](/blog/nuisibles-location-copropriete-qui-paie). Notre attestation indique où se trouvait le foyer.',
    ],
  },
  faq: [
    { q: 'Mon tapis semble intact : comment vérifier qu’il n’a pas de mites ?', a: 'Retournez-le. Relevez d’abord les bords placés sous les meubles, cherchez des **plaques de soie**, des zones rases et de petits grains colorés. Brossez au-dessus d’une feuille claire : ce qui tombe se photographie. Un milieu parfait ne prouve rien.' },
    { q: 'Quel est le prix d’un traitement des mites dans une cuisine de Châtillon ?', a: 'Il démarre à **120 € TTC**. Il comprend la recherche du foyer et l’assainissement du meuble et de ses abords. Pour davantage de pièces ou un commerce, le devis est gratuit ([voir les tarifs mites](/tarifs/mites)).' },
    { q: 'J’ai un tapis dans une cave du centre de Châtillon : je le remonte ?', a: 'Pas encore. Photographiez l’envers sur place et envoyez-nous l’image. S’il porte des larves, le transporter à travers l’immeuble puis le salon les disperserait. Emballé dans une housse étanche, il pourra voyager jusqu’à l’endroit choisi pour le traiter.' },
    { q: 'Près de la coulée verte, les mites entrent-elles par la fenêtre ?', a: 'Un papillon isolé peut entrer, mais les talus et les haies n’expliquent pas une infestation. La mite alimentaire vient presque sûrement d’une denrée, celle des vêtements d’un lainage ou d’un nid. Cherchez dedans avant de fermer les volets.' },
    { q: 'Ma maison de l’allée des Chalets a des combles perdus : faut-il y monter ?', a: 'Si vos trous se répètent à l’étage ou si des oiseaux ont niché, oui. Nous vérifions l’accès, puis la présence d’un nid vide. Un nid encore occupé reste en place jusqu’au départ des oiseaux ; on le retire ensuite et l’on aspire autour.' },
    { q: 'Je viens d’arriver près du terminus de la ligne 13, comment inspecter ma cuisine vide ?', a: 'Allongez-vous, au sens propre. Regardez les tablettes par-dessous, le fond des caissons, l’arrière des charnières, puis la corniche. De petits étuis blancs signalent d’anciennes larves de mite alimentaire. Photographiez-les pour le bailleur et retardez vos courses de quelques jours.' },
    { q: 'Dans un petit commerce châtillonnais, par où commencer le contrôle ?', a: 'Par le bas et par l’arrière : socles, palettes, dessous de rayonnages. Écartez les emballages percés, notez leur emplacement et appelez-nous. L’intervention se place en dehors de l’ouverture, sur devis ([mites et professionnels](/professionnels)).' },
    { q: 'Les anciennes carrières de Châtillon ont-elles un rapport avec les mites ?', a: 'Aucun. Ces insectes ne vivent ni dans la pierre ni dans la terre : il leur faut une denrée sèche ou une fibre animale. Le sous-sol qui compte, c’est votre cave, avec ses cartons et ses textiles.' },
    { q: 'Pourquoi les mites reviennent-elles alors que j’ai tout lavé ?', a: 'Parce que le lavage s’arrête aux surfaces accessibles. Un cocon sous une étagère, des miettes derrière un tiroir, un sachet tombé au fond : un seul oubli relance le cycle. Notre visite commence justement par ces endroits.' },
    { q: 'Comment reconnaître une larve de mite alimentaire ?', a: 'Une petite chenille de **12 à 14 mm**, blanc sale tirant sur le rose, qui se déplace sur l’emballage ou grimpe le long du mur. Elle tisse un fil en avançant. Trouvée loin d’un aliment, elle cherche un coin pour se transformer.' },
    { q: 'Et celle de la mite des vêtements ?', a: 'Elle est **blanc crème**, atteint environ 1,3 cm et se montre peu, car elle vit sous un voile ou dans un tube de soie. On remarque plutôt ses grains, qui prennent la teinte du textile mangé, et les coutures dégarnies.' },
    { q: 'Mes vestes portées chaque semaine sont-elles menacées ?', a: 'Peu. Les vêtements en usage régulier sont rarement atteints, puisqu’on les bouge et qu’on les expose. Surveillez plutôt ceux du fond, ceux de l’autre saison et ceux qui portent encore des traces de transpiration.' },
    { q: 'Un fauteuil ancien à garniture suspecte supporte-t-il un traitement ?', a: 'Retournez-le doucement et photographiez la toile du dessous. Des trous, des fils ou une poussière granuleuse nous alerteront. Selon l’état du tissu, il sera aspiré et passé à la vapeur sèche. Une garniture trop touchée se remplace : nous vous le dirons.' },
    { q: 'Peut-on sauver un pull de laine troué ?', a: 'On peut le débarrasser de ses larves, par lavage à chaud, nettoyage à sec, sèche-linge ou froid selon l’étiquette. Le trou, lui, relève de la couture. L’important est que le pull ne contamine pas la pile qui l’attend.' },
    { q: 'Faut-il congeler les denrées qui n’ont pas l’air touchées ?', a: 'Ce n’est utile que pour un doute précis. Pour un petit sac de graines, l’université du Kentucky indique **quatre jours à −18 °C**. Une denrée où l’on voit de la soie se jette. Une boîte fermée et nette se garde sans traitement particulier.' },
    { q: 'Les larves peuvent-elles percer un emballage ?', a: 'Un carton ou un film mince n’est pas une barrière sur laquelle compter. Un bocal en verre ou une boîte épaisse avec joint l’est. Regardez aussi le pli du sachet : un papier replié sur lui-même est une porte ouverte.' },
    { q: 'Un aérosol passé sous les meubles réglerait-il l’affaire ?', a: 'Non. Il atteindrait quelques papillons, pas le foyer, et n’a rien à faire près des aliments ni sur les vêtements. Le traitement des fentes demande un produit, une dose et un emplacement choisis par un professionnel, après la recherche.' },
    { q: 'Dormir près d’un tapis plein de mites présente-t-il un risque ?', a: 'Elles ne piquent pas, et on ne leur connaît pas de rôle dans une maladie. Des réactions allergiques peuvent survenir avec la mite des vêtements : un médecin vous conseillera. Des boutons au réveil appellent une autre recherche.' },
    { q: 'Allez-vous aussi dans les villes qui touchent Châtillon ?', a: 'Oui : [Montrouge](/mites/montrouge), [Bagneux](/mites/bagneux), [Fontenay-aux-Roses](/mites/fontenay-aux-roses), [Clamart](/mites/clamart) et [Malakoff](/mites/malakoff). La même méthode s’applique, du dessous des tapis au dos des placards ; elle est résumée sur [la page mites du site](/services/mites).' },
    { q: 'Quelles photos vous aident le plus ?', a: 'Une vue de l’insecte, puis une vue de **l’envers** : dessous du tapis, intérieur du paquet renversé, dos de l’étagère. Ajoutez la pièce et votre rue. Sur WhatsApp ou au **07 68 07 72 19**, nous répondons avec un nom, un prix et une date.' },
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
      titre: 'Se débarrasser des mites à Châtillon (92320) : 7 choses à retourner ou à retenir',
      points: [
        '**Le tapis** : bords et envers d’abord, là où les larves se cachent.',
        '**Le tiroir** : sorti de ses rails, avec un coup d’œil au fond du caisson.',
        '**L’étagère** : la sous-face porte les cocons, pas le dessus.',
        '**L’insecte** : aile bicolore en cuisine, aile dorée dans les textiles.',
        '**Le traitement** : aspiration, vapeur sèche, froid, produit dans les seules fentes.',
        '**Le prix** : dès 120 € TTC une pièce, devis gratuit au-delà ([barème](/tarifs/mites)).',
        '**Le délai de réponse** : une ligne ouverte 7j/7, urgence comprise, et 1 an de garantie.',
      ],
    },
    barometre: 'Chaque mesure citée renvoie à une source publique, réunie en bas de page. Deux articles prolongent la visite : [où naissent les mites alimentaires](/blog/mites-alimentaires-cuisine), puis [d’où viennent les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Ce que vous avez trouvé sous le meuble a six pattes, mais pas d’ailes ? Comparez-le aux insectes de [notre outil de reconnaissance](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Châtillon : une méthode pour chaque face cachée',
      intro: 'Le support, sa fragilité et l’endroit exact où se tiennent les larves dictent le traitement. Un même logement peut en réclamer trois à la fois.',
      items: [
        { t: 'Sous le tapis : aspiration et vapeur', x: 'Une face, puis l’autre, puis le sol. L’aspirateur retire la soie et les œufs, la vapeur sèche complète si la laine et la teinture l’acceptent. Le tapis ne revient en place que sec.' },
        { t: 'Derrière les meubles : l’embout long', x: 'Le vide entre caisson et mur retient grains et larves. On y glisse un suceur plat avant tout autre geste. Sans cette étape, un produit serait posé sur de la poussière.' },
        { t: 'Dans les plis : le froid', x: 'Une robe de soie ou une étole ne se retourne pas à la vapeur. Le froid pénètre toutes les épaisseurs, à condition de respecter la durée et l’étanchéité du sac.' },
        { t: 'Dans les fissures : l’insecticide', x: 'Un trait précis derrière une plinthe ou sous un seuil, par un technicien Certibiocide. Il complète l’aspiration là où l’embout ne passe pas, jamais sur les surfaces de contact.' },
        { t: 'En vue : le piège à phéromones', x: 'C’est le seul élément que l’on laisse à découvert. Il attire des mâles et confirme que rien ne continue en coulisse. Il ne traite pas, il renseigne.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi notre société de désinsectisation regarde sous vos meubles châtillonnais',
      items: [
        { t: 'Parce que c’est là que tout se joue', x: 'Un traitement posé sur le dessus d’une étagère laisse les cocons en place dessous.' },
        { t: 'Parce que vous n’avez pas le matériel', x: 'Embouts plats, générateur de vapeur sèche, lampe rasante : l’inspection y gagne en précision.' },
        { t: 'Parce qu’un prix se justifie', x: 'À partir de 120 € TTC, vous payez une recherche et un résultat suivi, pas un simple coup de pulvérisateur.' },
        { t: 'Parce que vos objets comptent', x: 'Chaque textile est manipulé avec soin, et rien n’est jeté sans votre accord.' },
        { t: 'Parce que vos horaires aussi', x: 'Le soir, le samedi, le dimanche : la disponibilité ne change pas la facture.' },
        { t: 'Parce que l’on peut se tromper d’insecte', x: 'Mite ou anthrène, cuisine ou penderie : nous vérifions sur l’objet, puis nous garantissons la suite un an.' },
      ],
    },
    attente: {
      titre: 'Avant l’intervention à Châtillon : ce que vous pouvez retourner, ce qu’il vaut mieux laisser',
      faire: [
        'Relever les **coins des tapis** et photographier l’envers.',
        'Renverser les **paquets ouverts** un à un sur un plateau clair.',
        'Sortir les **tiroirs** de cuisine et regarder derrière.',
        'Isoler en **sac fermé** tout ce qui porte de la soie.',
        'Repérer les **trous d’étagère** et les angles du plafond.',
      ],
      eviter: [
        'Secouer un textile atteint au-dessus du **lit** ou du canapé.',
        'Laisser un **paquet douteux** ouvert le temps de se décider.',
        'Traiter vous-même l’**envers d’un matelas** avec un produit.',
        'Glisser des **boules antimites** d’un autre âge sous un tapis.',
        'Remettre le **tapis** en place comme si de rien n’était.',
      ],
      note: 'Vous hésitez entre les deux espèces ? Lisez [mite de cuisine ou mite de penderie, comment trancher](/blog/mites-alimentaires-ou-mites-des-vetements-difference). Et si l’envers du tapis montre des mues poilues, c’est du côté de [l’anthrène](/blog/anthrenes-origine-traitement) qu’il faut regarder.',
    },
    tarifsIntro: 'À Châtillon, un traitement anti-mites se chiffre d’après ce qu’il faudra déplacer et inspecter : une cuisine équipée, une penderie, un grand tapis, une cave. Le montant vous est communiqué avant la visite, sur la base de vos photos, envers compris.',
    garantie: {
      titre: 'Si les mites refont surface après un traitement à Châtillon : la garantie',
      paras: [
        'Une larve qui s’était logée hors d’atteinte peut donner un papillon tardif. Ce n’est pas encore une rechute. Observez, relevez le piège, regardez de nouveau sous l’objet qui posait problème. Si tout reste net, l’épisode est clos.',
        'Si l’envers se couvre à nouveau de soie ou qu’un paquet récent est atteint, faites-le-nous savoir. **Pendant un an**, nous reprenons l’inspection et revenons traiter si besoin. Nous comptons sur vous pour tenir les denrées en contenants fermés, ranger la laine propre et nous signaler le tapis ou le meuble entré chez vous depuis.',
      ],
    },
    pros: {
      titre: 'Campus, commerces, résidences : les mites professionnelles à Châtillon',
      intro: 'Châtillon accueille des campus d’entreprises, des ateliers ferroviaires et des commerces de proximité. Dans un local de travail aussi, la surface est propre et le problème est dessous.',
      items: [
        { t: 'Restaurants d’entreprise', x: 'Réserves sèches, chariots, dessous de rayonnages : inspection hors service et traces écrites, comme l’attend le règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Salles de réunion et accueils', x: 'Moquettes de laine, sièges garnis, tentures acoustiques : nous relevons les bords et contrôlons les sous-faces avant de proposer un traitement.' },
        { t: 'Épiceries, boulangeries, primeurs', x: 'Le bas des rayons et l’arrière des bacs concentrent les pertes. Nous isolons les lots douteux avec vous, puis nous traitons les structures vides.' },
        { t: 'Gestionnaires de résidences', x: 'Caves, combles, logements libérés : une visite par lieu, une attestation par lieu, et des devis distincts selon le payeur.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites : cinq rendez-vous avec l’envers de vos meubles',
      items: [
        { t: 'Le tapis, à chaque saison', x: 'On le relève, on l’aspire dessous, on le tourne d’un demi-tour : les bords cachés changent de place.' },
        { t: 'Le tiroir, au printemps', x: 'On le sort complètement, on récupère ce qui est tombé, on aspire le caisson.' },
        { t: 'La poche et l’ourlet, avant de ranger', x: 'Un manteau lavé ou nettoyé, poches retournées, entre en housse fermée. Pas avant.' },
        { t: 'Le fond du bocal, avant de le remplir', x: 'On finit, on lave, on sèche, puis on verse le nouveau paquet. Mélanger l’ancien et le neuf, c’est leur partager les larves.' },
        { t: 'Le carton de cave, une fois l’an', x: 'On le vide jusqu’au fond. La laine qui y dort depuis des années remonte, se donne propre ou s’en va.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Châtillon : quand on soulève le tapis et que l’on comprend',
      paras: [
        'La découverte est rarement au bon moment : la veille d’un déménagement, d’une réception ou de la visite d’un acquéreur. Reposez l’objet, prenez une photo, appelez. Nous traitons ces demandes en **urgence**, tous les jours, sans majoration de soirée ni de week-end.',
        'Au **07 68 07 72 19** comme sur WhatsApp, un **exterminateur** vous guide : quoi emballer, quoi laisser, quelle pièce fermer. Il établit le prix, puis nous venons de Saint-Maurice jusqu’à Châtillon avec de quoi traiter la cuisine, la penderie ou les deux.',
      ],
    },
    mairieNote: 'La **mairie de Châtillon** ne traite pas les mites d’un logement privé, même en location. Parlez-en à votre **bailleur** ou à votre **syndic**. Le service d’hygiène peut être alerté lorsqu’un local délaissé ou un logement très dégradé laisse les insectes se répandre chez les voisins.',
  },
}

export default fiche
