// Mites à Dammarie-les-Lys (25/12/2026). Angle : les douceurs. Dans une ville qui eut sa confiserie-chocolaterie, les deux mites aiment ce qui est doux : le sucré et le sec pour l’une (chocolat, fruits secs, cacao), le moelleux pour l’autre (laine, soie, plume, fourrure).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/dammarie-les-lys.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77152', 'Dammarie-les-Lys')
const INSEE = { label: 'Insee, dossier complet, Dammarie-les-Lys (77152) : logements par type et époque de construction, statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77152' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une boîte de chocolats oubliée après les fêtes, une couverture moelleuse rangée tout en haut : les mites ont le goût des douceurs. À Dammarie-les-Lys, où une confiserie-chocolaterie ouvrit en 1872, nous commençons par ces réserves-là. Nous disons quelle mite s’est servie, nous retrouvons ce qu’elle mange, puis nous traitons la pièce.',
  societe: {
    titre: 'Société de désinsectisation à Dammarie-les-Lys (77190) : les mites cherchent le doux, nous aussi',
    paras: [
      'Il y a la douceur qui se mange et celle qui se caresse. La **mite alimentaire** apprécie la première : chocolat, amandes, raisins secs, cacao, lait en poudre, sans dédaigner la farine et la semoule. La **mite des vêtements** vit de la seconde : laine, soie, plume, fourrure, feutre, cuir. Ce sont deux insectes, deux garde-manger, et rarement la même pièce.',
      'Pour notre **société de désinsectisation**, cette distinction fixe le point de départ. Dans la cuisine, on ouvre les boîtes que l’on réserve aux grandes occasions. Dans la chambre, on déplie ce que l’on garde parce que c’est beau ou parce que cela vient d’une grand-mère. Dammarie compte **23 559 habitants** (Insee) ; près de deux logements sur trois sont des appartements, un sur trois une maison, avec ses combles ou son garage.',
      'Le trajet se fait depuis Saint-Maurice, un jour ouvré comme un dimanche. Les techniciens possèdent le **Certibiocide** et distinguent sans peine une mite d’une autre visiteuse. Des piqûres au réveil n’ont rien à voir avec elles : consultez dans ce cas nos [punaises de lit à Dammarie-les-Lys](/punaises-de-lit/dammarie-les-lys). Des colonnes d’insectes sur le sucre ? Voyez les [fourmis à Dammarie-les-Lys](/fourmis/dammarie-les-lys).',
    ],
  },
  chiffres: [
    { valeur: '64,7 %', texte: 'des logements dammariens sont des appartements (6 675 en 2023) : la boîte à gâteaux et le plaid du salon y vivent à quelques pas l’une de l’autre.', source: INSEE },
    { valeur: '27,3 %', texte: 'des résidences principales remontent aux années 1946 à 1970. Ces cuisines ont connu plusieurs jeux de meubles, et chaque pose a laissé ses trous et ses recoins.', source: INSEE },
    { valeur: '50 jours', texte: 'pour un cycle ordinaire de mite alimentaire. Un coffret de chocolats ouvert à Noël peut donc donner des papillons avant la fin de l’hiver.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'au plus : c’est la longueur d’une larve de mite des vêtements, blanc crème, que l’on confond facilement avec une peluche de laine.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Dammarie-les-Lys : où dorment les douceurs, d’un hameau à l’autre',
    intro: 'La commune s’est formée à partir de plusieurs hameaux, Dammarie, Vosves et Farcy, puis de quartiers plus récents. Chaque type de logement a sa cachette à gourmandises et son coin à couvertures. Voici ce que nous y cherchons.',
    zones: [
      {
        nom: 'Le centre et l’hôtel de ville',
        texte: 'Maisons de bourg et commerces entourent le centre ancien. Un logement de ce type dispose parfois d’une cave ou d’un cellier frais, où l’on peut vouloir garder les chocolats, les noix et les confitures. Le bocal de confiture est à l’abri ; le sachet d’amandes, non. Nous vérifions cette réserve **avant** la cuisine, parce qu’une denrée que l’on ne voit pas tous les jours laisse aux larves le temps de grandir.',
        photo: photoVille('dammarie-les-lys', 'mairie.jpg', 'L’hôtel de ville rose de Dammarie-lès-Lys, son allée de brique et ses massifs fleuris', 'L’**hôtel de ville** : dans une maison du centre, les fruits secs du cellier se contrôlent avant les placards contre les mites.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_mairie.jpg'),
      },
      {
        nom: 'La Plaine du Lys et ses immeubles',
        texte: 'L’appartement y règne, avec un placard à provisions compact et peu de rangements annexes. Les douceurs s’y dispersent : tablette dans le tiroir du salon, biscuits dans une chambre d’enfant, tisane près du canapé. Un traitement limité à la cuisine manque alors sa cible. Nous vous demandons où l’on grignote chez vous, sans jugement : la réponse conduit plus vite au **sachet infesté** qu’une heure de recherche.',
        photo: photoVille('dammarie-les-lys', 'fontaine-cedres.jpg', 'Fontaine contemporaine à mur d’inox et motifs bleus, devant deux grands cèdres, à Dammarie-les-Lys', 'Une **fontaine** de Dammarie-les-Lys : en appartement, un sachet de biscuits gardé au salon peut nourrir les mites de la cuisine.', 'Acquamarina', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mon_113630s.jpg'),
      },
      {
        nom: 'Farcy, la Justice et les maisons d’usine',
        texte: 'Une cité de maisons individuelles fut construite en **1919** pour une fonderie, et l’habitat de cette époque se prête aux petits rangements : appentis, placard sous l’escalier, soupente. C’est là que peut finir la douceur textile, plaid, édredon, manteau à col de fourrure. La larve y trouve le calme et l’ombre. Une fois par an, sortez tout ce que contient ce placard et regardez le fond à la lampe.',
        photo: photoVille('dammarie-les-lys', 'friche-usine.jpg', 'Friche herbeuse devant les toits en dents de scie et la cheminée d’une ancienne usine, à Dammarie-les-Lys', 'Une ancienne **usine** dammarienne : dans les petites maisons d’autrefois, le placard sous l’escalier est un abri à mites des vêtements.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_Compagnie_Nationale_des_Radiateurs.jpg'),
      },
      {
        nom: 'Les Bouillants et Soubiran',
        texte: 'Autour des anciens châteaux, on trouve des pavillons et de petites copropriétés avec jardin. Les gourmands n’y sont pas tous humains : graines pour mésanges, friandises du chien, noix ramassées à l’automne. Si ces réserves sont dans le garage, les papillons apparaîtront pourtant **dans la cuisine attenante**, plus éclairée et plus chaude. On ouvre donc les deux pièces lors de la même visite.',
        photo: photoVille('dammarie-les-lys', 'parc-etang.jpg', 'L’étang du parc Soubiran et le château entre les arbres', 'L’étang du **parc Soubiran** : dans les pavillons voisins, graines d’oiseaux et noix du garage sont des douceurs pour les mites.', 'Mairie de Dammarie-lès-Lys', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Ch%C3%A2teau_Soubiran.jpg'),
      },
      {
        nom: 'Vosves, la Seine et la lisière',
        texte: 'À l’ouest, la gare de **Vosves** dessert un secteur plus calme, entre fleuve et bois. Si votre maison donne sur les arbres, elle invite peut-être aux plaids, aux tapis et aux fauteuils profonds. Tout ce moelleux attire la larve là où personne ne s’assoit : l’arrière du dossier, l’ourlet d’un rideau de laine, la bordure du tapis glissée sous un meuble. Notre examen commence par ces zones, à genoux et avec une lampe.',
        photo: photoVille('dammarie-les-lys', 'lavoir-vosves.jpg', 'Le lavoir de Vosves à Dammarie-lès-Lys, toit moussu et bassin de pierre', 'Le **lavoir de Vosves** : la laine propre décourage les mites, celle que l’on range avec des traces de transpiration les attire.', 'Thor19', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dammarie-les-Lys_Vosves_lavoir.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Dammarie-les-Lys : dis-moi quelle douceur tu manges',
    intro: 'Le menu trahit l’espèce, et l’aile confirme. Parcourez ces quatre fiches, votre insecte ou votre tissu devrait y figurer.',
    items: [
      {
        nom: 'La gourmande de cuisine',
        texte: 'Elle porte les couleurs d’une dragée mal assortie : **gris clair** sur la première moitié de l’aile, **cuivre** sur la seconde. On l’appelle pyrale des fruits secs, et ce nom dit bien ses préférences. Ce n’est pas elle qui croque vos noisettes, ce sont ses larves, à partir de 100 à 300 œufs par ponte.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, dite pyrale des fruits secs : ses larves apprécient aussi le chocolat et le cacao.' },
      },
      {
        nom: 'La même, au fond de la boîte',
        texte: 'Un papillon mort dans un ballotin ou une boîte en fer ne doit pas être jeté sans regarder autour. Voyez-vous des **fils**, une poudre brune, des chocolats collés entre eux ? L’insecte est probablement né dans la boîte. Sinon, il y est entré, et la source se trouve ailleurs.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans une boîte de chocolats, on cherche les fils de soie avant de refermer.' },
      },
      {
        nom: 'L’amatrice de moelleux',
        texte: 'Dorée, fine, longue de **7 à 10 mm**, elle déteste la lumière. Adulte, elle ne s’alimente plus du tout. Ses 40 à 50 œufs sont déposés sur une matière animale, dans un repli. Si vous la voyez marcher sur un lainage au lieu de s’envoler, vous tenez un indice très clair.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle se réfugie dans les plis d’un plaid ou d’une fourrure.' },
      },
      {
        nom: 'Le moelleux entamé',
        texte: 'Le tissu se dégarnit par plaques avant de se percer. On y trouve des **fourreaux de soie** et des grains de la teinte exacte du fil. Les cols et les revers sont servis en premier. Pas de soie, mais de petites enveloppes velues ? La coupable est la larve d’un anthrène, qui partage le même menu.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage mangé par des larves de mites** : fibres coupées, crottes colorées, soie accrochée au tissu.' },
      },
    ],
  },
  local: {
    titre: 'Comment les mites passent à table dans un logement dammarien',
    paras: [
      '**Les jours de fête leur préparent un buffet.** Chocolats, fruits confits, pâtes de fruits, noix : ces produits arrivent en quantité à quelques moments de l’année, on en mange la moitié, et le reste attend. Une fête passe, puis une autre. L’université du Kentucky range le chocolat et les fruits secs parmi les aliments que les ravageurs du garde-manger infestent. Fixez une date à chaque boîte ouverte : terminée dans le mois, ou mise en bocal.',
      '**La chaleur du logement fait le reste.** Au-dessus de 20 °C environ, les papillons sortent en toute saison. Une cuisine où l’on cuit, un salon chauffé, une boîte rangée au-dessus du réfrigérateur : il n’en faut pas davantage pour que les générations s’enchaînent. Dans les meilleures conditions, l’une d’elles tient en 25 jours.',
      '**Le moelleux, lui, se mange en silence.** Une larve de mite des vêtements peut vivre d’un mois à deux ans selon ce dont elle dispose. Vous l’ignorez jusqu’au soir où vous dépliez le plaid. Les objets que l’on garde par affection sont exposés, car on hésite à les laver, à les ouvrir, à les bouger. Un châle précieux réclame pourtant plus de contrôles qu’un pull de tous les jours, que l’usage protège.',
      '**Enfin, l’on range avant de nettoyer.** Une miette de chocolat dans un tiroir, une tache de sauce sur un gilet, un col porté tout un hiver : ce sont ces restes qui rendent une réserve attirante. Plus d’un Dammarien sur cinq a moins de 15 ans (Insee), alors pensez aux goûters emportés dans les chambres et aux doudous en laine.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Dammarie-les-Lys (77190) : le menu de notre visite, en quatre services',
    etapes: [
      { t: 'Mise en bouche : votre photo', x: 'Un papillon, un ver, une boîte ouverte ou un col percé : l’image nous parvient par WhatsApp, nous donnons l’espèce et le coût. La première tranche est à **120 € TTC**, pour une pièce. Davantage de pièces ou un local professionnel, et nous chiffrons l’ensemble par un devis gratuit ([tarif des mites](/tarifs/mites)).' },
      { t: 'Entrée : l’inventaire des douceurs', x: 'Chocolats, fruits secs, gâteaux, graines d’un côté ; plaids, coussins, étoles, tapis de l’autre. Le technicien examine toutes les cachettes citées, puis celles que vous n’aviez pas citées. Il isole ce qui est perdu et ce qui se sauve.' },
      { t: 'Plat : le traitement de la pièce', x: 'L’**aspiration** passe dans les perçages, les glissières et les bords de tapis. La **vapeur sèche** traite les surfaces et les assises résistantes. Les matières fragiles prennent le chemin du **froid**. Si l’infestation a gagné les fentes, un **insecticide professionnel** y est déposé avec précision. Rien sur les aliments, rien sur ce que l’on porte, rien sur le lit.' },
      { t: 'Dessert : la surveillance', x: 'Quelques **pièges à phéromones** nous disent si des mâles circulent encore. L’attestation est établie, les règles de rangement sont expliquées, et la **garantie d’un an** commence. Un nouveau passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Dammarie-les-Lys (77190) : cinq gourmandises qui coûtent cher',
    cas: [
      { t: 'Le ballotin du buffet', x: 'Situation type : la cuisine est irréprochable, les papillons tournent dans le séjour. Une boîte de chocolats offerte l’an passé attend au fond du buffet, ses pralinés soudés par de la soie. Elle sort du logement ; l’intérieur du meuble est aspiré et traité, ainsi que l’angle du plafond au-dessus.' },
      { t: 'L’édredon de la soupente', x: 'Imaginons un édredon de plumes gardé dans une taie, sous l’escalier. En l’ouvrant, on voit des larves blanc crème aux coutures. Il est emballé hermétiquement, puis confié au froid ou à un nettoyage adapté. Le placard, vidé jusqu’au dernier carton, reçoit le traitement.' },
      { t: 'Le manteau à col de fourrure', x: 'Une pièce de famille montre une ligne dégarnie le long du col. Nous regardons les deux vêtements voisins et le chapeau posé au-dessus. Nettoyage à sec ou froid : l’étiquette d’entretien décide, puis l’armoire reçoit son traitement.' },
      { t: 'Les friandises du chien', x: 'Dans ce cas imaginé, la famille trie ses placards trois fois. Personne ne pense au bocal ouvert de friandises et au sac de croquettes de la buanderie. Des fils y pendent. On jette, on aspire, on traite la buanderie avec la cuisine, et la gamelle change de place.' },
      { t: 'L’atelier d’un pâtissier', x: 'Amandes effilées, poudre de noisette, cacao, fruits confits : une réserve de pâtisserie offre à la mite alimentaire tout ce qu’elle préfère. Le lot douteux est isolé avec le professionnel. Les fentes et le dessous des rayonnages sont traités en dehors de la production. Le prix figure sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Dammarie-les-Lys : l’addition est pour qui ?',
    paras: [
      'Pour vous, si l’insecte a été invité par vos achats ou vos lainages. C’est le cas le plus simple, que le logement soit loué ou non. À Dammarie, **55,2 %** des ménages sont locataires (Insee) ; mieux vaut donc savoir ce que l’on peut demander à un bailleur, et ce que l’on ne peut pas.',
      'Pour le propriétaire, si les mites occupaient déjà les lieux. Un logement loué doit être décent, donc libre de tout animal nuisible, comme le prévoit la **loi du 6 juillet 1989** (article 6). La preuve se prépare tôt : photo des étagères avant d’y poser quoi que ce soit, signalement écrit dès le premier papillon, copie gardée.',
      'Pour la copropriété, si la source est dans une partie commune : grenier partagé, local à vélos encombré de vieux textiles, toiture où un nid est resté. Le **syndic** commande le traitement, et le bailleur a le droit d’en récupérer le coût dans les charges, comme pour toute désinsectisation des parties communes. Le partage est expliqué dans [qui paie contre les nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Les mites alimentaires mangent-elles vraiment le chocolat ?', a: 'Oui, leurs larves s’y développent, comme dans le cacao, les noisettes et les fruits secs. Le chocolat aux éclats de noix réunit deux de ces aliments. Des fils entre les carrés ou une poudre au fond de l’emballage doivent vous alerter.' },
    { q: 'Un chocolat blanchi est-il un chocolat à mites ?', a: 'Pas forcément : l’aspect ne suffit pas. Ce qui signe la mite, ce sont des **fils de soie**, de petites galeries, des grains sombres ou une larve blanc sale à rosée. Dans le doute, envoyez-nous une photo prise de près.' },
    { q: 'Peut-on garder les autres friandises d’une boîte où j’ai vu une larve ?', a: 'Non, jetez la boîte entière dans un sac noué. Les œufs échappent à l’œil nu dans un ballotin. Les produits rangés à côté, s’ils étaient hermétiquement clos, peuvent être conservés après un essuyage du contenant.' },
    { q: 'Combien demandez-vous pour traiter les mites à Dammarie-les-Lys ?', a: 'Notre tarif débute à **120 € TTC**, pour une cuisine ou pour une penderie. Une maison, un magasin ou plusieurs pièces reçoivent un devis gratuit. Aucun supplément n’est appliqué la nuit tombée ou le week-end.' },
    { q: 'J’habite la Plaine du Lys et mes voisins ont aussi des mites : qui doit appeler ?', a: 'Prévenez tous le bailleur ou le gestionnaire, par écrit et avec des photos. Il pourra organiser un traitement groupé, plus efficace que des visites éparpillées. En attendant, enfermez vos denrées sèches et ne faites pas circuler de provisions entre appartements.' },
    { q: 'Je vis près de la forêt : les papillons entrés par la fenêtre sont-ils des mites ?', a: 'Tous les papillons du soir ne vivent pas dans nos placards. Comparez l’aile : deux tons, gris puis cuivre, pour la mite alimentaire ; un doré uni pour celle des vêtements. Aucune des deux descriptions ne correspond ? Notre page [identifier un nuisible](/identifier-nuisible) peut vous éclairer.' },
    { q: 'Mon cellier de Vosves est frais : les mites y renoncent-elles ?', a: 'Le froid d’un cellier ralentit la reproduction, puisque les papillons apparaissent autour de 20 °C. Il ne détruit pas les œufs. Un sachet rapporté ensuite dans une cuisine chaude peut y poursuivre son cycle. Seul le grand froid, prolongé, élimine l’insecte.' },
    { q: 'Je ramasse des noix à l’automne : comment les garder ?', a: 'Triez-les, écartez celles qui sont percées, puis conservez-les en récipient fermé et non en filet. Contrôlez-les régulièrement. Pour une petite quantité suspecte, l’université du Kentucky recommande un congélateur à −18 °C et quatre jours de patience.' },
    { q: 'Un plaid synthétique risque-t-il d’être mangé ?', a: 'Les larves cherchent des matières d’origine animale : laine, soie, plume, fourrure, feutre, cuir. Lisez l’étiquette. Un plaid mélangé contenant de la laine reste concerné, surtout s’il porte des taches ou des traces de transpiration.' },
    { q: 'J’ai hérité d’une étole de fourrure trouée : peut-on la sauver ?', a: 'Parfois. Isolez-la dans un sac étanche et montrez-nous l’étendue des dégâts. Le froid élimine les larves sans la mouiller, à raison de deux semaines au moins entre −18 et −20 °C. La réparation, elle, relève d’un artisan.' },
    { q: 'Faut-il laver tous les plaids et coussins de la maison ?', a: 'Commencez par ceux qui contiennent une matière animale. Le lavage à chaud, le nettoyage à sec ou le sèche-linge conviennent selon l’étiquette. Une fois propres et secs, ils se rangent en housse close, jamais dans un meuble qui n’a pas encore été contrôlé.' },
    { q: 'Les mites peuvent-elles s’installer dans un canapé ?', a: 'Oui, s’il contient de la laine, de la plume ou du cuir, et surtout dans les zones cachées. Passez l’embout plat sous les assises et le long des coutures. La vapeur sèche peut convenir ; le technicien l’essaie d’abord sur une partie discrète.' },
    { q: 'Dois-je m’inquiéter pour mes enfants ?', a: 'Ces insectes ne piquent pas et aucune maladie transmise par eux n’est connue. Écartez simplement les aliments souillés. Avec la mite des vêtements, des réactions allergiques restent possibles ; un médecin saura vous répondre si un enfant tousse ou se gratte.' },
    { q: 'Pourquoi les papillons reviennent-ils après chaque Noël ?', a: 'Peut-être parce qu’une même boîte refait surface tous les ans, ou parce que les restes de fêtes rejoignent un placard jamais aspiré. Le cycle dure de 30 à 300 jours : une ponte de décembre peut n’apparaître qu’au printemps ou à l’été.' },
    { q: 'Un piège du commerce peut-il régler l’affaire ?', a: 'Non. Il attire des mâles et en retient quelques-uns. Pendant ce temps, les larves finissent la boîte. Nous nous servons de ce type de piège pour contrôler le résultat, une fois la source retirée et la pièce traitée.' },
    { q: 'Le cèdre et les vieilles boules sont-ils une bonne protection pour ma laine ?', a: 'Le cèdre donne rarement un résultat, selon l’université du Kentucky. Les vieilles boules au paradichlorobenzène ont perdu leur autorisation de biocide dans l’Union européenne en 2008. Une housse fermée sur un vêtement propre protège mieux.' },
    { q: 'Que faites-vous si je refuse l’insecticide ?', a: 'Nous construisons le traitement avec le tri, l’aspiration, la vapeur sèche et le froid. Le technicien vous dit franchement s’il pense que des larves resteront hors d’atteinte dans une fente. Vous décidez en connaissance de cause, avant le début du travail.' },
    { q: 'Que préparer avant la venue du technicien ?', a: 'Libérez l’accès au placard touché et rassemblez les denrées sur une table, sans les transvaser. Pour une armoire, laissez les vêtements en place. Dites-nous à l’avance si un bébé, une personne asthmatique ou un animal vit au foyer.' },
    { q: 'Travaillez-vous aussi à Melun et au Mée-sur-Seine ?', a: 'Oui, ainsi qu’à Fontainebleau. Chaque ville a sa page : [mites à Melun](/mites/melun), [mites au Mée-sur-Seine](/mites/le-mee-sur-seine), [mites à Fontainebleau](/mites/fontainebleau). Le déroulé général est présenté sur [notre service contre les mites](/services/mites).' },
    { q: 'Où envoyer mes photos ?', a: 'Sur WhatsApp, au **07 68 07 72 19**. Joignez une image de l’insecte, une de l’aliment ou du tissu, une du meuble. Précisez votre quartier et le nombre de pièces où vous avez vu quelque chose : nous vous répondons avec un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Dammarie-les-Lys', 'quartiers et hameaux, confiserie-chocolaterie de 1872, maisons ouvrières de 1919, Seine, gare de Vosves'),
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
      titre: 'Se débarrasser des mites à Dammarie-les-Lys (77190) : 7 choses à retenir',
      points: [
        '**Le sucré et le sec** nourrissent la mite de cuisine ; **le moelleux** nourrit celle des vêtements.',
        '**Boîtes de fête, plaids, coussins** : les réserves que l’on ouvre peu passent en premier.',
        '**La larve seule mange.** Le papillon ne fait que pondre.',
        '**Des fils de soie** dans un aliment ou sur un lainage confirment sa présence.',
        '**Un traitement complet** associe tri, aspiration, vapeur sèche, froid et, si nécessaire, insecticide dans les fentes.',
        '**Prix** : 120 € TTC pour commencer, un devis pour les grands logements ([nos tarifs](/tarifs/mites)).',
        '**Urgence** : joignables 7j/7, sans majoration, travail garanti un an.',
      ],
    },
    barometre: 'Les nombres d’œufs, les durées et les températures de cette page sont tirés de publications consultables, listées tout en bas. Si vos réserves de cuisine sont en cause, lisez [notre dossier sur les mites alimentaires](/blog/mites-alimentaires-cuisine) ; si ce sont vos lainages, [celui sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Du sucré ou du moelleux, vous hésitez encore ? La page [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les départage point par point.',
    methodes: {
      titre: 'À chaque douceur sa méthode : l’élimination des mites sans abîmer ce qui compte',
      intro: 'On ne traite pas une étagère comme une étole. Nous partons de la matière et nous en déduisons l’outil.',
      items: [
        { t: 'Pour l’étagère et le tiroir', x: 'Un tri complet, puis l’aspirateur dans chaque perçage et chaque rail. Les cocons partent avec le sac, qui quitte le logement ensuite.' },
        { t: 'Pour le canapé, le tapis et le matelas de laine', x: 'La vapeur sèche, si la fibre et la teinture la tolèrent. Elle agit par la chaleur, sans tremper ni laisser de produit.' },
        { t: 'Pour l’étole, l’édredon et le cachemire', x: 'Le froid, sous emballage étanche. La matière n’est ni frottée ni chauffée ; il faut accepter de s’en passer deux semaines ou plus.' },
        { t: 'Pour la plinthe et la fissure', x: 'Un insecticide réservé aux professionnels, posé dans la fente et nulle part ailleurs, quand les outils mécaniques ne passent pas.' },
        { t: 'Pour la suite du traitement', x: 'Des pièges à phéromones, relevés avec vous, afin de savoir si un mâle circule encore. Ils informent, sans tenir lieu de traitement.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte aux Dammariens',
      items: [
        { t: 'Le sens du détail', x: 'Une boîte dans un buffet, un ourlet, une taie : nous cherchons petit, car la source est petite.' },
        { t: 'Le respect des objets', x: 'Une pièce de famille se manipule avec soin. Nous vous demandons votre accord avant de la chauffer, de la refroidir ou de la jeter.' },
        { t: 'Un tarif sans surprise', x: 'Le coût du traitement est annoncé sur photos, avant la venue, et reste le même un jour férié.' },
        { t: 'Plusieurs méthodes sous la main', x: 'Le choix se fait avec vous, selon les tissus, les enfants, les animaux et l’étendue du problème.' },
        { t: 'Une arrivée discrète', x: 'Dites-le-nous à la prise de rendez-vous : un véhicule banalisé peut être envoyé.' },
        { t: 'Un document à conserver', x: 'Bailleur, syndic, service d’hygiène : l’attestation de traitement répond à leur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Dammarie-les-Lys : cinq gestes utiles, cinq faux pas',
      faire: [
        'Rassembler les **boîtes entamées**, chocolats et biscuits compris.',
        'Regarder **sous les papiers** et dans les coins des emballages.',
        'Envelopper séparément le **plaid**, l’**étole** ou le **coussin** atteint.',
        'Noter les endroits où l’on **grignote** dans le logement.',
        'Faire une **photo nette**, de jour, de l’insecte ou du tissu.',
      ],
      eviter: [
        'Goûter pour vérifier un **aliment suspect**.',
        'Secouer un **édredon** dans la pièce.',
        'Vaporiser un produit sur un **canapé** ou un lit.',
        'Offrir ou échanger des **gâteaux secs** issus du placard touché.',
        'Cacher un **châle troué** au milieu de lainages sains.',
      ],
      note: 'Le moelleux disparaît, mais vous ne trouvez que de petites peaux poilues ? Lisez [notre article consacré aux anthrènes](/blog/anthrenes-origine-traitement) : le remède diffère un peu.',
    },
    tarifsIntro: 'À Dammarie-les-Lys, nous fixons le prix du traitement d’après ce qu’il y a à ouvrir, à déplier et à protéger, dans une ou plusieurs pièces. Envoyez vos photos, nous vous répondons avec un chiffre.',
    garantie: {
      titre: 'Une mite revient goûter ? Ce que couvre notre garantie à Dammarie-les-Lys',
      paras: [
        'Les premiers temps, un papillon retardataire peut quitter son cocon et vous faire douter. Il n’a trouvé ni denrée ouverte ni lainage accessible si vos rangements sont fermés. Signalez-le-nous tout de même : ce renseignement est utile.',
        'Des fils neufs dans un sachet ou un trou de plus sur un plaid racontent autre chose. La **garantie dure un an** ; dans ce délai, nous reprenons la recherche et traitons à nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Artisans, hôtels et commerces dammariens : protéger vos stocks de douceurs',
      intro: 'Une réserve de fruits secs ou une lingerie bien garnie demandent la même attention que chez un particulier, avec des volumes plus grands. L’intervention se cale sur vos heures creuses, et le devis est gratuit.',
      items: [
        { t: 'Pâtisseries, chocolateries et boulangeries', x: 'Farines, pralinés, amandes, cacao : tout est inspecté lot par lot. Le règlement (CE) n° 852/2004 attend de vous que les nuisibles soient tenus à l’écart des denrées.' },
        { t: 'Épiceries et vente en vrac', x: 'Silos et bacs sont vidés, aspirés, contrôlés. Un bac n’est rempli de nouveau qu’après inspection de l’arrivage.' },
        { t: 'Hébergements', x: 'Édredons, plaids et moquettes se vérifient entre deux clients. La vapeur sèche permet de travailler dans une chambre sans y laisser de produit.' },
        { t: 'Décoration, mercerie, ameublement', x: 'Pelotes, coussins de plume et tapis restent sous film tant qu’ils ne sont pas exposés. Nous examinons la réserve et le dessous des présentoirs.' },
      ],
    },
    prevention: {
      titre: 'Garder les douceurs, pas les mites : cinq habitudes pour Dammarie-les-Lys',
      items: [
        { t: 'Une boîte ouverte à la fois', x: 'Finissez les chocolats entamés avant d’en ouvrir d’autres. Une boîte vide n’attire personne.' },
        { t: 'Un bocal pour les fruits secs', x: 'Noix, amandes, raisins, abricots : du verre et un joint, dès la première poignée.' },
        { t: 'Le plaid à la lessive en fin d’hiver', x: 'Lavé selon son étiquette, bien sec, puis enfermé jusqu’aux prochains froids.' },
        { t: 'Le coussin de plume retourné', x: 'Tapotez-le près d’une fenêtre, regardez les coutures, aspirez l’assise en dessous.' },
        { t: 'Une réserve, une date', x: 'Collez une étiquette avec le mois d’ouverture. Ce que personne n’a touché depuis un an se contrôle ou se donne.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Dammarie-les-Lys (77190) : quand la douceur tourne court',
      paras: [
        'Une commande de pâtisserie menacée, une robe de cérémonie en soie percée, des larves dans la boîte à goûter : appelez et parlez d’**urgence**. Nous décrochons en soirée, le week-end et les jours fériés, et le tarif ne change pas.',
        'Le numéro est le **07 68 07 72 19**. Un **exterminateur** écoute, regarde vos photos, indique ce qu’il faut enfermer sur-le-champ et vous communique le prix du traitement, puis le créneau proposé à Dammarie-les-Lys.',
      ],
    },
    mairieNote: 'Votre **bailleur** ou votre **syndic** passe avant la mairie pour une affaire de mites, puisque tout se joue dans le logement ou dans l’immeuble. L’**hôtel de ville de Dammarie-les-Lys** peut orienter vers le service d’hygiène si un bâtiment laissé sans entretien pose problème à ses voisins.',
  },
}

export default fiche
