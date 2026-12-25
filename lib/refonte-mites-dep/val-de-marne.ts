// Mites dans le Val-de-Marne (94) : page département écrite le 25/12/2026. Fil conducteur : de Charenton à Périgny, la liste des endroits à ouvrir devient plus longue.
// Faits : Insee RP 2023 (département et communes), universités et Wikipédia pour les mites (lib/refonte-mites-commun.ts). Les 47 communes sont liées dans « huit listes ».
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('94', 'Val-de-Marne')
const INSEE_PARIS = inseeDep('75', 'Paris')
const COMMUNES = { label: 'Insee, dossiers complets des communes du Val-de-Marne : maisons, appartements, statut d’occupation et hôtels (RP 2023, hôtels en janvier 2026)', url: 'https://www.insee.fr/fr/statistiques/2011101' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un placard et une penderie à Charenton-le-Pont ; un garage, un grenier, parfois une grange en plus à Mandres-les-Roses. D’un bout à l’autre du Val-de-Marne, les mites restent les mêmes, mais la liste des portes à ouvrir s’allonge. Nous la suivons avec vous jusqu’au foyer, puis nous traitons.',
  societe: {
    titre: 'Mites dans le Val-de-Marne (94) : votre société de désinsectisation est à Saint-Maurice',
    paras: [
      'Notre adresse se trouve dans le département, à **Saint-Maurice**, entre le bois de Vincennes et la Marne. De là, le 94 change vite de visage. À l’ouest et au nord, des villes d’immeubles serrées contre Paris ; à l’est, des communes où la maison domine. L’Insee compte **138 188 maisons** pour 524 229 appartements. Ce partage explique pourquoi deux familles qui voient le même papillon ne reçoivent pas de nous la même première question.',
      'En appartement, nous demandons ce que contiennent la cuisine et l’armoire. En maison, nous demandons surtout ce qui se trouve **ailleurs**. Un sac de croquettes au garage nourrit la **mite alimentaire** loin de l’évier. Un nid d’oiseau abandonné sous les tuiles nourrit la **mite des vêtements** au-dessus d’une chambre impeccable. La pièce où l’on voit l’insecte et celle où il se développe peuvent être deux pièces différentes.',
      'Une **société de désinsectisation** utile commence donc par dresser l’inventaire des lieux. Les huit listes qui suivent vont de la plus courte à la plus longue et contiennent les 47 communes du département. Trouvez la vôtre, ouvrez sa page pour les quartiers et les conseils de proximité, puis revenez ici si votre question concerne plusieurs villes, un grand logement ou un immeuble entier.',
    ],
  },
  chiffres: [
    { valeur: '1,6 % ou 87,6 %', texte: 'de maisons : Charenton-le-Pont d’un côté, Ormesson-sur-Marne de l’autre. Entre ces deux communes, l’inspection passe de quelques placards à un bâtiment complet et ses annexes.', source: COMMUNES },
    { valeur: '104 586', texte: 'résidences principales du département ont cinq pièces ou plus, soit 16,8 %. Plus il y a de chambres peu utilisées, plus il y a d’armoires où la laine ne bouge pas.', source: INSEE },
    { valeur: '46,5 %', texte: 'des ménages val-de-marnais vivent dans leur logement depuis au moins dix ans. C’est assez pour perdre de vue le contenu d’un grenier ou d’un box.', source: INSEE },
    { valeur: '4 jours ou 2 semaines', texte: 'au congélateur : la première durée concerne un petit sac de graines à −18 °C (université du Kentucky), la seconde, au minimum, un lainage entre −18 et −20 °C (English Heritage).', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Où chercher les mites dans le 94 ? Huit listes, de l’appartement à la ferme',
    intro: 'Chaque groupe ajoute un endroit à contrôler au précédent. Ce n’est **ni un classement ni un palmarès** : les pourcentages décrivent des logements, et une ville d’immeubles possède aussi ses pavillons. Si votre maison de Vitry a un grenier, la liste du grenier vous concerne autant que celle de votre commune.',
    zones: [
      {
        nom: 'Deux portes, le placard et la penderie : la lisière du bois de Vincennes',
        texte: 'Moins de 5 % de maisons à [Vincennes](/mites/vincennes), [Saint-Mandé](/mites/saint-mande), [Charenton-le-Pont](/mites/charenton-le-pont) et [Saint-Maurice](/mites/saint-maurice). La liste est courte, ce qui oblige à la suivre à fond. Dans la cuisine : chaque sachet, les charnières, le dessus des meubles hauts, l’angle du plafond. Dans la chambre : les cols, le bas de l’armoire, le bord caché du tapis. Tout ce qui n’est pas contrôlé redevient un doute dès le papillon suivant. Si vous disposez d’une cave, passez aussi à la liste ci-dessous.',
        photo: photoVille('saint-maurice', 'avenue-de-gravelle.jpg', 'Maisons jumelées en brique à toit d’ardoise et lucarnes avenue de Gravelle à Saint-Maurice', 'Des maisons jumelées, **avenue de Gravelle** à Saint-Maurice, la commune où se trouve notre base : même dans une ville d’immeubles, on demande s’il y a des combles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Jumel%C3%A9es_118-119_Avenue_Gravelle_-_Saint-Maurice_(FR94)_-_2021-02-16_-_1.jpg'),
      },
      {
        nom: 'On ajoute la cave : les villes d’immeubles aux portes sud de Paris',
        texte: 'De [Gentilly](/mites/gentilly) (90,6 % d’appartements) au [Kremlin-Bicêtre](/mites/le-kremlin-bicetre) (94,7 %), d’[Ivry-sur-Seine](/mites/ivry-sur-seine) à [Villejuif](/mites/villejuif), d’[Arcueil](/mites/arcueil) à [Cachan](/mites/cachan), un box en sous-sol peut prolonger l’armoire. L’université du Kentucky place le **vieux tapis de cave** parmi les origines possibles d’une infestation de mites des vêtements. Descendez avec une lampe avant de racheter une housse : couverture pliée, manteau en attente, chapeau de feutre dans un carton. Si vous louez, notez la date de votre arrivée, car un ancien occupant a pu y laisser ses affaires.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'L’hôtel de ville d’Ivry-sur-Seine et les immeubles anguleux du centre-ville', 'Le **centre-ville d’Ivry-sur-Seine** et ses immeubles anguleux : quand l’appartement ne montre rien, le box du sous-sol devient la piste suivante.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'On ajoute le palier : les grandes résidences, de Créteil à la Seine',
        texte: '[Créteil](/mites/creteil), [Alfortville](/mites/alfortville), [Vitry-sur-Seine](/mites/vitry-sur-seine), [Choisy-le-Roi](/mites/choisy-le-roi), [Bonneuil-sur-Marne](/mites/bonneuil-sur-marne) et [Valenton](/mites/valenton) comptent entre 61 et 71 % de locataires. Dans une résidence, une cuisine bien tenue peut recevoir le papillon d’une autre. Cela ne veut pas dire que tout l’immeuble est atteint. Nous conseillons de vérifier d’abord ses propres réserves, puis de demander à deux ou trois voisins s’ils voient la même chose. Avec cette réponse, le gestionnaire sait s’il doit organiser un traitement par logement ou une visite plus large.',
        photo: photoVille('choisy-le-roi', 'cour-square-anatole-france.jpg', 'Une cour de résidence aux volets roulants rouges près du square Anatole-France, une tour en arrière-plan', 'Une **cour de résidence** près du square Anatole-France, à Choisy-le-Roi : un signalement partagé entre voisins évite de traiter la mauvaise cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Anatole_France_-_Choisy-le-Roi_(FR94)_-_2022-04-07_-_2.jpg'),
      },
      {
        nom: 'On ajoute la réserve : le plateau de Rungis, Thiais et Orly',
        texte: 'Le marché d’intérêt national s’étend sur [Rungis](/mites/rungis) et [Chevilly-Larue](/mites/chevilly-larue) ; [Thiais](/mites/thiais) et [Orly](/mites/orly) ont leurs commerces et leurs zones d’activité, [Fresnes](/mites/fresnes) et [L’Haÿ-les-Roses](/mites/l-hay-les-roses) leurs résidences et leurs pavillons. Un produit frais n’intéresse pas la mite alimentaire, un sac de farine, de cacao ou de noix, si. Chez un professionnel, le traitement commence par un contrôle du bas des palettes, des sacs entamés et de l’étagère des invendus. Chez un particulier, la réserve peut prendre une autre forme : un carton de provisions acheté en quantité et posé dans un couloir.',
        photo: photoVille('rungis', 'centre-horticole.jpg', 'Allée entre deux longues serres vitrées, pelouses et arbres au centre horticole de Rungis', 'Le **centre horticole de Rungis** : fleurs et légumes frais ne nourrissent pas la mite alimentaire, les denrées sèches oubliées en réserve, oui.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Centre_de_production_horticole_de_la_ville_de_Paris_(1).jpg'),
      },
      {
        nom: 'On ajoute le garage : la boucle de la Marne et ses maisons',
        texte: 'La part de maisons monte à 33,0 % à [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses), 35,1 % à [Bry-sur-Marne](/mites/bry-sur-marne), 29,1 % au [Perreux-sur-Marne](/mites/le-perreux-sur-marne) et 22,8 % à [Joinville-le-Pont](/mites/joinville-le-pont). Elle est plus faible à [Maisons-Alfort](/mites/maisons-alfort) et à [Nogent-sur-Marne](/mites/nogent-sur-marne), sans y être négligeable. Un garage peut accueillir les croquettes du chien et les **graines pour oiseaux**, deux aliments que la mite alimentaire apprécie. Avant de vider la cuisine une troisième fois, ouvrez ces sacs-là. Un bidon rigide à couvercle étanche remplace avantageusement l’emballage d’origine.',
        photo: photoVille('saint-maur-des-fosses', 'maison-avenue-des-erables.jpg', 'Une maison en pierre à toit mansardé et un pignon couvert de tuiles avenue des Érables à Saint-Maur-des-Fossés', 'Une maison de l’**avenue des Érables**, à Saint-Maur-des-Fossés : le garage et les combles comptent dans l’inspection au même titre que la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_15_Avenue_%C3%89rables_-_Saint-Maur-des-Foss%C3%A9s_(FR94)_-_2021-02-19_-_1.jpg'),
      },
      {
        nom: 'On ajoute les combles : la Seine amont et le plateau de Limeil',
        texte: '[Villeneuve-le-Roi](/mites/villeneuve-le-roi) est la seule ville de ce groupe où les maisons l’emportent (**53,6 %**). [Ablon-sur-Seine](/mites/ablon-sur-seine), [Villeneuve-Saint-Georges](/mites/villeneuve-saint-georges), [Limeil-Brévannes](/mites/limeil-brevannes) et [Boissy-Saint-Léger](/mites/boissy-saint-leger) en comptent entre 21,3 et 32,1 %. Sous un toit, deux sources peuvent se cacher : la malle de lainages et le **nid abandonné**, dont les plumes nourrissent les larves. Un nid occupé reste en place jusqu’au départ des oiseaux. Dites-nous si une trappe permet de monter et si le plancher supporte une personne.',
        photo: photoVille('villeneuve-le-roi', 'castel-joli.jpg', 'La villa Castel Joli en brique et pierre sous un grand arbre à Villeneuve-le-Roi', 'La villa **Castel Joli**, à Villeneuve-le-Roi : sous une toiture ancienne, une malle de laine ou un nid vide peut expliquer des trous à l’étage inférieur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Castel_Joli_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'On ajoute l’abri : les pavillons entre Fontenay et Le Plessis-Trévise',
        texte: 'D’un petit quart à un tiers de maisons à [Fontenay-sous-Bois](/mites/fontenay-sous-bois), [Champigny-sur-Marne](/mites/champigny-sur-marne), [Chennevières-sur-Marne](/mites/chennevieres-sur-marne), [Villiers-sur-Marne](/mites/villiers-sur-marne) et [Le Plessis-Trévise](/mites/le-plessis-trevise). Les grands ensembles y côtoient des rues de jardins. Quand il existe un abri, on y vérifie ce qui vient de la maison : coussin de plume, plaid de laine, reste de semences, vieux tapis posé sous l’établi. Rien de tout cela ne devrait rentrer au salon sans un contrôle, surtout à l’arrivée du froid.',
        photo: photoVille('villiers-sur-marne', 'avenue-bois-saint-martin.jpg', 'Avenue du Bois-Saint-Martin, pavillons à Villiers-sur-Marne', 'L’**avenue du Bois-Saint-Martin**, à Villiers-sur-Marne : dans une rue de pavillons, on regarde aussi ce qui dort au fond du jardin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Bois_Saint_Martin_-_Villiers-sur-Marne_(FR94)_-_2021-10-02_-_1.jpg'),
      },
      {
        nom: 'On ajoute la dépendance : Sucy et les communes du plateau briard',
        texte: 'La liste la plus longue. À [Sucy-en-Brie](/mites/sucy-en-brie), un peu plus d’une moitié de maisons (51,2 %) ; à [Ormesson-sur-Marne](/mites/ormesson-sur-marne), [Noiseau](/mites/noiseau), [La Queue-en-Brie](/mites/la-queue-en-brie), [Santeny](/mites/santeny), [Marolles-en-Brie](/mites/marolles-en-brie), [Mandres-les-Roses](/mites/mandres-les-roses), [Périgny](/mites/perigny) et [Villecresnes](/mites/villecresnes), de 65,0 à 87,6 %. Grange, remise, atelier ou local à grains : chaque bâtiment peut abriter son propre foyer, sans lien avec celui de la cuisine. Un croquis de la propriété, même maladroit, aide à préparer le devis et l’ordre du traitement.',
        photo: photoVille('mandres-les-roses', 'beausejour.jpg', 'La demeure du parc Beauséjour à Mandres-les-Roses', 'La demeure du **parc Beauséjour**, à Mandres-les-Roses : plus un bâtiment a de volumes, plus il faut dire lesquels sont ouverts et lesquels ne le sont plus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Beaus%C3%A9jour_-_Mandres-les-Roses_(FR94)_-_2022-05-21_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle mite dans votre maison ou votre appartement du 94 ?',
    intro: 'Dans un logement à plusieurs niveaux, l’étage où vole le papillon trompe facilement. Les quatre images ci-dessous reposent sur des signes qui ne changent pas d’une pièce à l’autre. Une photo envoyée sur WhatsApp permet de confirmer.',
    items: [
      {
        nom: 'Au garage ou en cuisine : la mite alimentaire',
        texte: 'Cherchez une aile en deux tons, **gris pâle** près de la tête, **cuivre** vers l’arrière. Ce papillon vient d’un aliment sec : semoule, noix, lait en poudre, légumes secs, nourriture pour animaux. Une femelle peut pondre de 100 à 300 œufs. Quand la maison a deux lieux de stockage, inspectez-les le même jour, sinon l’un peut recoloniser l’autre.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : au garage comme au-dessus de l’évier, son aile à deux tons la trahit.' },
      },
      {
        nom: 'Sur le rebord d’une fenêtre : la même, sans vie',
        texte: 'Ramassez-la avec un ruban adhésif et photographiez-la sur du papier blanc. Puis remontez la piste : où se trouve la denrée la plus proche ? La larve, claire et longue de **12 à 14 mm**, s’éloigne de son repas pour tisser son cocon en hauteur. Un insecte mort au cellier peut donc désigner une étagère située plus bas.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : posée sur un papier blanc, elle se laisse identifier sans discussion.' },
      },
      {
        nom: 'Dans l’armoire de la chambre d’amis : la mite des vêtements',
        texte: 'Uniformément **dorée**, 7 à 10 mm, elle préfère l’obscurité et le calme. Une pièce qui ne sert qu’aux visites lui convient donc mieux qu’un dressing ouvert chaque matin. L’adulte ne touche pas au tissu ; la larve, blanc crème, vit dans un tube de soie et grignote les fibres animales pendant des semaines, voire des mois.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : une chambre fermée et une couverture de laine lui suffisent.' },
      },
      {
        nom: 'Sur un tapis ou un manteau : la marque des larves',
        texte: 'Le bord d’un tapis se dégarnit sous un meuble, un revers se perce, de minuscules grains prennent la **couleur de l’étoffe**. Les vêtements portés régulièrement échappent en général à ces attaques. Des larves velues et pas un fil de soie ? Lisez [le cycle de vie de l’anthrène](/blog/cycle-de-vie-anthrene), un coléoptère friand des mêmes lainages.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves dans la laine** : avant de jeter, on cherche si d’autres textiles de la maison portent les mêmes.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi une maison du Val-de-Marne peut cacher ses mites mieux qu’un studio',
    paras: [
      '**Parce que l’on y a de la place.** Une résidence principale sur six compte au moins cinq pièces dans le département, contre une sur onze environ à Paris. L’espace permet de repousser le tri. Une couverture peut descendre au sous-sol, un manteau monter à l’étage, un sac de graines passer l’hiver dans un coin. Aucun de ces gestes n’est une faute. Leur addition peut simplement créer des réserves que plus personne ne regarde, et c’est exactement ce dont une larve a besoin.',
      '**Parce que les indices voyagent.** Le papillon alimentaire vole et l’adulte de la mite des vêtements se cache. Sur deux niveaux, vous pouvez voir l’un au salon alors que son paquet d’origine est au cellier, et ne jamais voir l’autre alors qu’un tapis disparaît sous le lit. Tenir une petite liste pendant trois jours, avec la pièce et le nombre d’insectes, donne une direction plus sûre qu’une impression générale.',
      '**Parce que la température n’est pas la même partout.** La mite alimentaire ne donne de papillon qu’autour de **20 °C**. Un sac infesté dans une annexe froide peut donc sembler tranquille, puis se réveiller une fois rapporté dans la cuisine. Les larves de la mite des vêtements, elles, se développent au mieux vers 28 °C. Ne concluez jamais trop vite qu’un endroit frais est un endroit sain : ouvrez, regardez, puis décidez.',
      '**Et parce que l’immeuble a d’autres habitudes.** Plus de trois logements val-de-marnais sur quatre sont des appartements (77,5 %). Là, le problème n’est plus la distance entre deux pièces, mais la proximité entre deux foyers. Un voisin, un local commun, un box mal fermé peuvent prolonger l’histoire. Le traitement d’une seule cuisine reste parfois suffisant ; encore faut-il avoir posé la question avant, et pas après le retour des papillons.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites dans le Val-de-Marne : la visite d’une maison, porte après porte',
    etapes: [
      { t: 'La liste des lieux', x: 'Au téléphone ou sur WhatsApp, vous énumérez les pièces et les annexes, puis vous joignez la photo de l’insecte ou du dégât. Le devis est gratuit. Le traitement d’une pièce commence à **120 € TTC** ; une maison complète, plusieurs niveaux ou une activité professionnelle se chiffrent sur devis ([nos tarifs contre les mites](/tarifs/mites)).' },
      { t: 'La visite, du plus suspect au plus sain', x: 'Nous commençons par la pièce où les traces sont fraîches, puis nous suivons les réserves : cellier, garage, cave, chambre d’amis, combles accessibles. Chaque denrée ou lainage contaminé est emballé sur place, avant d’être déplacé. Un sac fermé ne sème rien dans l’escalier.' },
      { t: 'Le traitement des foyers trouvés', x: 'Cocons et larves sont aspirés, les supports adaptés reçoivent la vapeur sèche, les étoffes fragiles sont orientées vers le froid. L’insecticide professionnel reste une option pour les fentes et les plinthes ; nos techniciens **Certibiocide** ne l’appliquent ni sur la nourriture, ni sur les vêtements, ni sur les lits.' },
      { t: 'Le contrôle des portes refermées', x: 'Quelques pièges à phéromones, placés aux endroits utiles, signalent si des mâles alimentaires circulent encore. Pour les textiles, c’est l’examen des tapis et des cols qui renseigne. En cas de reprise, la garantie d’un an permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites dans le Val-de-Marne (94) : cinq scènes imaginées, cinq foyers',
    cas: [
      { t: 'Le papillon du salon et le sac du garage', x: 'Situation type d’un pavillon : la cuisine a été vidée, lavée, rangée, et l’insecte revient au salon. Le sac entamé de croquettes, contre la chaudière, contient des fils et des larves. Il part dans un emballage fermé, le garage et le cellier sont traités ensemble, la cuisine est contrôlée une dernière fois.' },
      { t: 'La maison de famille à vider', x: 'Imaginons trois héritiers, un grenier et une armoire de lainages. Chacun voudrait emporter sa part le dimanche même. Mieux vaut trier par matière, isoler ce qui porte de la soie ou des trous, et ne charger dans les voitures que des pièces saines et propres. Le traitement du logement vide est ensuite plus simple.' },
      { t: 'Le quatrième étage et le box numéro inconnu', x: 'Situation type d’une résidence : des trous réapparaissent dans une penderie déjà nettoyée. La famille se souvient alors d’un tapis roulé au sous-sol, dans un box dont la clé a changé de tiroir. On retrouve la clé, on examine le tapis, puis l’on décide de le nettoyer, de le traiter ou de s’en séparer.' },
      { t: 'La remise où l’on gardait le grain', x: 'Dans une commune du plateau, imaginons d’anciens sacs de graines derrière des outils. Les propriétaires n’élèvent plus d’animaux et n’y entrent plus. La mite alimentaire, si. On débarrasse la remise, on aspire les angles et le sol, puis on vérifie que la maison voisine n’a pas ouvert un second foyer.' },
      { t: 'Le salon de thé et son étagère du haut', x: 'Situation type d’un petit commerce : fruits secs, chocolat, infusions, et un bocal décoratif rempli d’épis. C’est lui que l’on oublie de contrôler. Les lots douteux sont écartés avec la gérante, l’étagère et ses fixations sont traitées, un piège de suivi indique la tendance avant la commande suivante.' },
    ],
  },
  quiPaie: {
    titre: 'Mites dans une location ou une copropriété du 94 : partager les rôles sans se fâcher',
    paras: [
      'Dans le Val-de-Marne, **54,0 %** des ménages sont locataires, dont près de la moitié en logement HLM. À Gentilly, la part dépasse trois sur quatre ; à Ormesson, elle n’atteint pas un sur cinq. En maison occupée par son propriétaire, la question de la facture ne se pose guère. En location, elle dépend surtout du moment où les mites sont arrivées.',
      'Apportées en cours de bail par un paquet ou un vêtement, elles relèvent en principe de l’occupant. Présentes à la remise des clés, elles peuvent engager le bailleur : la loi du 6 juillet 1989, à l’article 6, vise un logement exempt d’espèces nuisibles et parasites, exigence que l’on retrouve pour le logement décent. L’organisme HLM ou l’agence vous demandera des éléments. Donnez une photo, une date et la pièce concernée, plutôt qu’une accusation.',
      'La cave collective, le local à vélos ou les combles communs passent par le **syndic**. Le bailleur peut inclure la désinsectisation de ces espaces dans les charges récupérables. Pour un box privé, il faut l’accord de celui qui l’utilise, ce qui complique parfois la recherche. Notre article sur [le partage des frais entre locataire, bailleur et copropriété](/blog/nuisibles-location-copropriete-qui-paie) aide à rédiger le premier courrier.',
    ],
  },
  faq: [
    { q: 'Intervenez-vous contre les mites partout dans le Val-de-Marne ?', a: 'Oui, dans les 47 communes, d’Arcueil à Villiers-sur-Marne et de Vincennes à Mandres-les-Roses, 7 jours sur 7. Les huit listes de cette page contiennent un lien vers chacune d’elles. Vous y trouverez les secteurs, le type d’habitat et des questions adaptées à la commune.' },
    { q: 'Votre base est à Saint-Maurice : le traitement coûte-t-il plus cher à Périgny ou à Villecresnes ?', a: 'Non, le point de départ reste 120 € TTC pour une pièce. Dans ces communes, le devis augmente surtout si la maison entière, un étage ou des dépendances doivent être inspectés. C’est la taille du travail qui compte, pas la distance depuis nos bureaux.' },
    { q: 'Par où commencer quand la maison a une cuisine, un cellier, un garage et un grenier ?', a: 'Par le lieu où vous trouvez des larves ou des fils, pas par celui où vole le papillon. Sans indice, commencez par les denrées sèches si l’aile a deux tons, par les lainages si l’insecte est doré. Avancez ensuite vers les annexes, en notant ce qui a été vérifié.' },
    { q: 'Les villes de pavillons du 94 ont-elles plus de mites que les villes d’immeubles ?', a: 'Aucune donnée publique ne le montre. Une maison offre plus de cachettes, un immeuble plus de voisins : deux difficultés différentes, pas un score. Nous utilisons la part de maisons pour préparer la visite, jamais pour prédire une infestation dans votre rue.' },
    { q: 'Un nid d’oiseau sous le toit peut-il vraiment expliquer des pulls troués ?', a: 'Oui, c’est une source reconnue : les larves de la mite des vêtements se nourrissent aussi de plumes. Attendez que le nid soit vide, puis signalez-le-nous avant de le retirer. S’il se trouve juste au-dessus d’une chambre atteinte, l’inspection des combles devient prioritaire.' },
    { q: 'Les mites de ma cuisine viennent-elles du marché de Rungis ?', a: 'Rien ne permet de le supposer. Un aliment sec peut être contaminé à différentes étapes, bien avant votre placard. L’important est de repérer le lot atteint chez vous. Gardez l’emballage pour la photo, puis jetez le contenu dans un sac bien noué, hors du logement.' },
    { q: 'Vivre près de la forêt de Notre-Dame favorise-t-il les mites dans la maison ?', a: 'La forêt n’est pas le premier suspect. Un sac de graines, une couverture en laine ou un nid sous la toiture sont plus près de vos placards. Regardez ces trois points avant d’incriminer les arbres. Nos pages de Sucy-en-Brie, Santeny et Noiseau approfondissent la question des lisières.' },
    { q: 'Je nourris des poules ou des oiseaux : comment stocker le grain ?', a: 'Dans un récipient rigide dont le couvercle ferme hermétiquement, posé au sec et loin de la cuisine. Finissez un sac avant d’en ouvrir un autre. Un petit volume suspect peut être placé quatre jours à −18 °C ; un grand sac déjà parcouru de fils se jette, bien emballé.' },
    { q: 'Je suis syndic de plusieurs résidences dans le 94 : comment vous transmettre les signalements ?', a: 'Par résidence, avec le bâtiment, l’étage, la pièce et une photo. Nous distinguons les logements isolés des groupes de signalements qui peuvent partager une cave ou un palier. Vous recevez un devis lisible par adresse et, après passage, une attestation à présenter au conseil syndical.' },
    { q: 'Faut-il vider toutes les caves d’une résidence quand un locataire a des mites des vêtements ?', a: 'Non. On vérifie d’abord la penderie et le box de la personne concernée. Si des lainages abandonnés traînent dans le passage commun, le gestionnaire peut les faire retirer. Élargir la recherche se justifie quand d’autres occupants décrivent des trous et des fils de soie semblables.' },
    { q: 'Comment traitez-vous un Ehpad ou un foyer du Val-de-Marne ?', a: 'Avec la direction, et en privilégiant la vapeur sèche ou le froid lorsque le support le permet. Réserve alimentaire, tapis, lingerie et couvertures sont examinés selon le lieu. L’horaire, les pièces fermées et les conditions de retour sont fixés avant la visite. Le devis est gratuit.' },
    { q: 'Je vends ou j’achète un pavillon : faut-il s’inquiéter de quelques mites ?', a: 'Il faut surtout savoir d’où elles viennent. Un acheteur peut demander à voir le cellier, le garage et les combles, et si des tapis restent sur place. Un vendeur a intérêt à régler le foyer avant de vider la maison : déplacer les meubles brouille les traces, disperse les textiles et complique le traitement.' },
    { q: 'Je quitte un appartement parisien pour une maison du 94 : comment ne pas emporter mes mites ?', a: 'Triez avant les cartons. Les denrées ouvertes sont contrôlées ou finies, les lainages lavés ou nettoyés puis mis en housse. N’envoyez rien au garage « en attendant » : c’est ainsi qu’un petit problème change de logement. La page [mites à Paris](/mites/paris) aide à inspecter le lieu que vous quittez.' },
    { q: 'Une péniche habitée sur la Marne ou la Seine peut-elle avoir des mites ?', a: 'Oui, si l’on y conserve des denrées sèches ou de la laine. Coffres, banquettes et placards étroits demandent un contrôle patient. Nous intervenons dans les péniches habitées. Précisez le quai, l’accès à bord, l’aération et les zones de rangement au moment du devis.' },
    { q: 'Mon tapis est trop grand pour un congélateur : comment le débarrasser des larves ?', a: 'Aspirez lentement les deux faces, surtout la bande cachée sous les meubles. La vapeur sèche peut convenir si la matière et les couleurs la supportent. Pour une pièce ancienne, montrez-la-nous d’abord : un nettoyage spécialisé est parfois préférable à un essai chez soi.' },
    { q: 'Un garage non chauffé élimine-t-il les mites alimentaires en hiver ?', a: 'N’y comptez pas. Le papillon n’apparaît qu’autour de 20 °C, si bien qu’un local froid paraît calme sans être assaini. Pour un petit sac de graines, la durée conseillée est de quatre jours à −18 °C, ce qu’un garage n’offre pas. Contrôlez le contenu avant de le rentrer au chaud.' },
    { q: 'Dois-je faire traiter une pièce ou toute la maison ?', a: 'Une pièce suffit quand le foyer est délimité et que les autres réserves sont saines. Plusieurs pièces se justifient si des larves sont trouvées à deux endroits ou si les tapis de l’étage sont atteints. Nous tranchons après inspection, et vous connaissez le prix avant le début du traitement.' },
    { q: 'Combien de temps surveiller une chambre d’amis ou un grenier après le traitement ?', a: 'Plus longtemps qu’une cuisine. Le cycle de la mite des vêtements s’étale d’un mois à deux ans selon les conditions. Ouvrez la pièce régulièrement, soulevez le tapis, regardez les cols et le fond de l’armoire. Une trace neuve se photographie aussitôt : la garantie d’un an sert à cela.' },
    { q: 'Les bombes et les plaquettes du commerce peuvent-elles régler le problème dans une maison ?', a: 'Non. Elles n’atteignent pas les larves dans un sac, sous un tapis ou derrière une plinthe, et elles laissent croire que le nécessaire est fait. Gardez les bons gestes, tri, lavage et rangement fermé. Pour le reste, faites localiser le foyer avant toute application.' },
    { q: 'Des trous dans la laine, mais aucun papillon : est-ce quand même une mite ?', a: 'C’est possible, puisque l’adulte évite la lumière et vit caché. Cherchez de la soie et des crottes de la couleur du tissu. Des mues velues désigneraient plutôt l’anthrène, dont [l’origine et le traitement](/blog/anthrenes-origine-traitement) font l’objet d’un article. Nous pouvons distinguer les deux sur photo.' },
    { q: 'Que se passe-t-il si vous découvrez aussi des souris au garage ?', a: 'Nous vous le disons et nous séparons les deux problèmes, car aucun traitement contre les mites n’agit sur des rongeurs. Un sac percé, des crottes noires et des bruits nocturnes orientent vers la page [souris dans le Val-de-Marne](/souris/val-de-marne). Les deux chantiers peuvent être coordonnés.' },
    { q: 'Votre équipe se déplace-t-elle au-delà des limites du Val-de-Marne ?', a: 'Oui, dans toute l’Île-de-France. Nos pages voisines présentent les mites en [Seine-et-Marne](/mites/seine-et-marne), en [Essonne](/mites/essonne), dans les [Hauts-de-Seine](/mites/hauts-de-seine) et en [Seine-Saint-Denis](/mites/seine-saint-denis). Un seul numéro pour tous ces secteurs : le 07 68 07 72 19.' },
  ],
  faqComplete: true,
  sources: [INSEE, INSEE_PARIS, COMMUNES, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites dans le Val-de-Marne (94) : sept repères avant d’ouvrir les portes',
      points: [
        '**Le territoire** : 47 communes, 77,5 % d’appartements, 20,4 % de maisons.',
        '**La règle** : l’endroit où l’on voit la mite n’est pas toujours celui où elle mange.',
        '**En immeuble** : placard, penderie, cave, puis voisins et local commun.',
        '**En maison** : cellier, garage, combles, abri et dépendances en plus.',
        '**Le budget** : à partir de 120 € TTC pour une pièce, sur devis pour la maison entière.',
        '**L’équipe** : techniciens Certibiocide basés à Saint-Maurice, joignables 7j/7 en cas d’urgence.',
        '**La suite** : pièges de contrôle, rangement fermé et garantie d’un an.',
      ],
    },
    barometre: 'Maisons, appartements, locataires : nos comparaisons entre communes sortent du recensement 2023. Elles ne disent rien du nombre de mites, que personne n’a mesuré dans le département. Pour la biologie des deux insectes, chaque donnée est reliée à sa source en fin de page, et notre article [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les compare.',
    interventionNote: 'La méthode générale, valable dans toute la région, est expliquée sur la page [service mites](/services/mites). Pour un autre insecte ou un rongeur, consultez [toutes nos interventions dans le Val-de-Marne](/zones/val-de-marne).',
    methodes: {
      titre: 'Élimination des mites : quelle technique pour quelle porte ?',
      intro: 'Un grenier ne se traite pas comme un tiroir. Nous choisissons le traitement selon le lieu et la matière, et nous combinons les techniques lorsque deux foyers coexistent.',
      items: [
        { t: 'Cuisine et cellier', x: 'On écarte les denrées atteintes, on aspire rails, charnières et trous de fixation, on passe la vapeur sèche sur les étagères qui l’acceptent. Les aliments sains reviennent en bocaux lorsque le meuble est sec.' },
        { t: 'Chambre et dressing', x: 'Les vêtements lavables passent en machine à température adaptée, les autres au nettoyage à sec. Les plus délicats peuvent être congelés au moins deux semaines. Les plinthes et le fond de l’armoire concentrent le travail du technicien.' },
        { t: 'Garage, cave et abri', x: 'Le débarras fait la moitié du chemin. Sans sac ouvert ni tapis oublié, il reste peu à traiter : les angles, les étagères brutes, les fentes du mur. Un insecticide ciblé n’y est posé que si des larves subsistent.' },
        { t: 'Combles et dépendances', x: 'Nous contrôlons l’accès, puis les malles, les nids inoccupés et les stocks de graines. L’aspiration prime. Si une zone ne peut pas être atteinte en sécurité, nous vous le disons.' },
        { t: 'Toutes les pièces, après coup', x: 'Le piège à phéromones suit les mâles de la mite alimentaire et sert de témoin. Il ne protège aucun lainage. Pour ceux-ci, rien ne remplace l’ouverture régulière de l’armoire.' },
      ],
    },
    pourquoi: {
      titre: 'Une entreprise du 94 pour vos mites : six points à retenir',
      items: [
        { t: 'Un voisin au bout du fil', x: 'Notre siège est à Saint-Maurice. Vous parlez directement à l’entreprise qui viendra chez vous, et elle travaille dans le département.' },
        { t: 'Un devis qui suit la liste', x: 'Vous énumérez les pièces et les annexes, nous chiffrons celles qui sont à traiter. Le prix est connu avant de commencer.' },
        { t: 'Toutes les techniques', x: 'Aspiration, vapeur sèche, froid, traitement ciblé, pièges : nous n’avons pas à défendre une machine plutôt qu’une autre.' },
        { t: 'Des horaires souples', x: 'Soirs et week-ends sans majoration, pratique lorsqu’il faut réunir un locataire, un gardien et la clé d’une cave.' },
        { t: 'La franchise sur les objets', x: 'Un tapis sauvable, un manteau perdu, un paquet à jeter : nous le disons avant de facturer un travail inutile.' },
        { t: 'Un suivi d’un an', x: 'La garantie accompagne le temps long de la mite des vêtements. Une attestation est remise au bailleur ou au syndic qui la demande.' },
      ],
    },
    attente: {
      titre: 'Préparer la venue du technicien : l’inventaire de votre logement du Val-de-Marne',
      faire: [
        'Écrire **la liste des lieux de stockage**, annexes comprises.',
        'Retrouver **les clés** de la cave, du garage et de la trappe des combles.',
        'Mettre une croix devant chaque pièce où un **papillon** a été vu.',
        'Emballer **sur place** le sac ou le textile qui porte des larves.',
        'Dégager **un passage** jusqu’aux étagères du fond.',
      ],
      eviter: [
        'Monter au grenier **sans lumière** ou sur un plancher douteux.',
        'Retirer un nid **encore occupé** par des oiseaux.',
        'Rapatrier au salon les **couvertures de l’abri** avant contrôle.',
        'Jeter un lainage infesté **sans l’emballer** dans un sac fermé.',
        'Traiter soi-même **la réserve de nourriture** avec un aérosol.',
      ],
      note: 'La cuisine est seule touchée ? Commencez par notre guide sur [les mites alimentaires](/blog/mites-alimentaires-cuisine). Pour la penderie, préférez celui des [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    },
    tarifsIntro: 'Dans le Val-de-Marne, le traitement d’une seule pièce contre les mites débute à 120 € TTC. Pour un pavillon avec annexes, une cage d’escalier ou un entrepôt, le montant figure sur un devis gratuit, établi à partir de la liste des lieux et de vos photos.',
    garantie: {
      titre: 'Garantie d’un an : comment la faire vivre dans une grande maison du 94',
      paras: [
        'Après le passage, gardez l’inventaire des pièces. S’il reste un papillon, indiquez-y le jour et le lieu : un adulte peut encore sortir d’un cocon ancien. Si une deuxième pièce s’ajoute, ou si des fils neufs apparaissent dans un paquet, appelez-nous avec cette liste. Elle raccourcit la recherche et évite de repartir de zéro.',
        'Pendant **un an**, nous revenons si besoin. En retour, les provisions restent en boîtes étanches, les lainages sont rangés propres et les annexes traitées ne redeviennent pas un débarras. Un tapis reçu en cadeau ou un sac de graines neuf mérite un coup d’œil avant de franchir la porte.',
      ],
    },
    pros: {
      titre: 'Entrepôts, hôtels, collectivités du Val-de-Marne : traiter les mites sans arrêter l’activité',
      intro: 'Du marché de gros aux établissements d’accueil, le 94 mélange les métiers. Nous adaptons le parcours à vos horaires et à vos accès ; la page [professionnels](/professionnels) détaille l’accompagnement.',
      items: [
        { t: 'Stockage et négoce alimentaire', x: 'Séparez les lots reçus des lots déjà ouverts et gardez l’étiquette de chaque sac suspect. Le règlement (CE) n° 852/2004 fixe le cadre d’hygiène ; notre attestation complète vos propres relevés.' },
        { t: 'Hôtels', x: 'Rungis réunit 11 hôtels et 1 249 chambres, sur 90 hôtels dans le département (Insee). Couvertures de réserve et moquettes peu déplacées sont examinées en priorité, chambre par chambre.' },
        { t: 'Ehpad et foyers', x: 'La vapeur sèche et le froid passent en premier lorsque le support s’y prête. La direction valide les pièces fermées pendant le traitement et l’heure de retour des occupants.' },
        { t: 'Bailleurs et copropriétés', x: 'Un tableau des étages signalés suffit pour démarrer. Nous examinons les logements concernés, puis les espaces communs si les indices y mènent.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sans mites dans le 94 : cinq portes, cinq réflexes',
      items: [
        { t: 'La porte du placard', x: 'Une date écrite sur chaque bocal et les paquets ouverts au premier rang. Ce qui se termine vite ne laisse pas le temps à une génération de grandir.' },
        { t: 'La porte de l’armoire', x: 'Laine propre, bien sèche, sous housse fermée. Une écharpe portée une seule fois passe au lavage avant l’été, car la transpiration attire les larves.' },
        { t: 'La porte du garage', x: 'Croquettes et graines en bidon, jamais dans leur sac ouvert. Aspirez ce qui est tombé derrière : un reste oublié peut relancer l’infestation.' },
        { t: 'La porte de la cave', x: 'Aucun tapis nu contre un mur. S’il doit rester là, il est nettoyé, emballé, étiqueté et contrôlé plusieurs fois par an.' },
        { t: 'La trappe des combles', x: 'Une visite une fois les oiseaux partis, avant de ressortir les couvertures. Retirez le nid vide et ses plumes, puis contrôlez la malle de lainages.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites dans le Val-de-Marne (94) : votre voisin désinsectiseur répond',
      paras: [
        'Une livraison contaminée à l’ouverture d’un commerce, un état des lieux qui approche, un tapis précieux où les larves bougent encore : dans ces moments, une **urgence** se traite d’abord par l’isolement. Fermez la pièce ou le sac, ne déplacez pas le reste et prenez deux photos, une de près, une de loin.',
        'Joignez-nous au **07 68 07 72 19** ou sur WhatsApp, 7 jours sur 7. Notre **exterminateur** basé à Saint-Maurice vous aide à protéger ce qui est encore sain, prépare le devis et cherche avec vous le premier créneau possible. Indiquez la commune, le nombre de niveaux et les annexes à ouvrir.',
      ],
    },
    mairieNote: 'Les mairies du Val-de-Marne n’interviennent pas dans vos placards : pour un logement loué, parlez au **propriétaire** ; pour une partie commune, au **syndic**. Un bâtiment abandonné ou un local insalubre qui entretient des insectes peut en revanche être signalé à la commune.',
  },
}

export default fiche
