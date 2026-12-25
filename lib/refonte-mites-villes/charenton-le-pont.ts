// Mites à Charenton-le-Pont (25/12/2026). Angle : une ville d’appartements ; cuisines superposées, parquets, logements fermés une partie de l’année.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/charenton-le-pont.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94018', 'Charenton-le-Pont')
const WIKI_VILLE = wiki('Charenton-le-Pont', 'quartiers, logements en 2021, avenue de Gravelle, Bercy')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Des papillons dans la cage d’escalier, des fils de soie dans le riz, un tapis rongé le long du mur : dans une ville où l’on vit au-dessus, au-dessous et à côté de quelqu’un, les mites de Charenton-le-Pont sont une affaire d’immeuble. Nous trouvons l’appartement, la pièce et l’objet d’où tout part.',
  societe: {
    titre: 'Société de désinsectisation à Charenton-le-Pont (94220) : les mites en appartement, palier par palier',
    paras: [
      'À Charenton, la maison est une rareté : en 2021, **97,8 % des logements** étaient des appartements (Wikipédia). Cela change la façon de chercher une mite. Il n’y a ni jardin ni grange à fouiller, mais des mètres de plinthe, des placards encastrés, un parquet ancien, une cave numérotée, et des voisins dont la cuisine est à trente centimètres de la vôtre.',
      'Deux insectes différents profitent de ce décor. Dans les provisions, la **pyrale**, dite mite alimentaire, élève ses larves au milieu des céréales. Dans les lainages et les tapis, la **teigne**, dite mite des vêtements, cherche l’ombre et le calme. La première circule, la seconde s’installe. Une **société de désinsectisation** sérieuse commence par dire laquelle des deux est chez vous ; ensuite seulement vient le traitement.',
      'Notre équipe part de **Saint-Maurice**, la commune mitoyenne à l’est. Techniciens titulaires du **Certibiocide**, rendez-vous sept jours sur sept, tarif identique un mardi matin ou un dimanche soir. Et si le doute porte sur une larve poilue trouvée dans un tapis, direction la page [anthrènes à Charenton-le-Pont](/anthrenes/charenton-le-pont).',
    ],
  },
  chiffres: [
    { valeur: '97,8 %', texte: 'des logements charentonnais étaient des appartements en 2021 : la mite s’y cherche par palier, pas par jardin.', source: WIKI_VILLE },
    { valeur: '15 585', texte: 'habitants par km² à Charenton-le-Pont, sur 1,85 km² seulement : les cuisines s’empilent, et les papillons voisinent.', source: GEO },
    { valeur: '50 jours', texte: 'la durée typique d’un cycle de mite alimentaire, dans une fourchette qui va de 30 à 300 jours selon les conditions.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'la température à laquelle les larves de la mite des vêtements se développent le mieux : un placard contre une conduite chaude s’en approche.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Cinq quartiers, cinq types d’immeubles : les mites dans Charenton-le-Pont',
    intro: 'La municipalité découpe la commune en cinq : Valmy, Bercy, Centre, Pasteur et Pont. La voie ferrée passe en tranchée au milieu. D’un bord à l’autre, ce sont l’âge du bâtiment et la vie des occupants qui orientent l’enquête.',
    zones: [
      {
        nom: 'Centre : parquets, moulures et placards profonds',
        texte: 'Le noyau autour de la mairie et de l’église a gardé son unité. Dans un appartement ancien, l’écart entre deux lames de **parquet** retient des poils, des cheveux et de la poussière de laine : de quoi faire patienter des larves de mites des vêtements quand la penderie est vide. Après un nettoyage de l’armoire, c’est là que nous allons, buse étroite en main, le long des plinthes et sous les radiateurs.',
        photo: photoVille('charenton-le-pont', 'hotel-de-ville.jpg', 'La façade de brique et de pierre de l’hôtel de ville de Charenton', 'L’**hôtel de ville**, au cœur du centre ancien : dans les appartements à parquet, les fentes du sol comptent autant que la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Charenton-le-Pont_(FR94)_-_2020-10-14_-_1.jpg'),
      },
      {
        nom: 'Valmy et l’avenue de Gravelle : tapis, rideaux et beaux textiles',
        texte: 'Face au **bois de Vincennes**, l’avenue de Gravelle aligne immeubles et hôtels particuliers de tous les styles. De grandes pièces appellent de grands **tapis**, des tentures, des fauteuils en laine ou en crin. Les larves rongent la bande que le canapé recouvre, celle que l’aspirateur ne voit jamais. Avant d’envoyer un tapis chez un restaurateur, faites arrêter l’infestation : réparé trop tôt, il sera mangé de nouveau.',
        photo: photoVille('charenton-le-pont', 'jardin-cardinal-de-richelieu.jpg', 'Des immeubles à balcons derrière les conifères du jardin du Cardinal-de-Richelieu', 'Des **immeubles à balcons** à Charenton : sous les meubles bas du salon, un tapis de laine est rongé sans que personne ne le remarque.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Cardinal_Richelieu_-_Charenton-le-Pont_(FR94)_-_2021-02-12_-_1.jpg'),
      },
      {
        nom: 'Bercy : tours, cuisines compactes et commerces',
        texte: 'Au bord de l’**A4**, autour du centre commercial, le bâti prend de la hauteur. Les cuisines sont petites et tout s’y touche : réfrigérateur, plaque, réserve de pâtes. La chaleur des appareils profite à la **mite alimentaire**, dont le cycle s’accélère. Dans un immeuble haut, nous demandons toujours à quel étage les papillons ont été vus en premier : la réponse dessine le trajet.',
        photo: photoVille('charenton-le-pont', 'quai-de-bercy.jpg', 'Le quai de Bercy, avec des tours au second plan', 'Le **quai de Bercy** : dans une cuisine compacte, un paquet de semoule posé près d’un appareil chaud fait gagner des semaines aux mites.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Bercy_%C3%A0_Charenton.jpg'),
      },
      {
        nom: 'Le Pont : rez-de-chaussée commerçants et étages habités',
        texte: 'L’ancien bourg tient son nom du passage sur la **Marne**. Quand une boutique alimentaire occupe le bas et des familles le haut, un seul stock de farine ou de fruits secs mal suivi peut alimenter plusieurs logements. L’inverse existe aussi. Nous proposons donc une visite croisée, commerce et appartement, plutôt qu’un traitement chacun de son côté.',
        photo: photoVille('charenton-le-pont', 'marne-passerelle.jpg', 'La Marne et les immeubles du quai, depuis la passerelle qui mène à Alfortville', 'Les **immeubles du quai**, vus de la passerelle : un stock de denrées au rez-de-chaussée et des cuisines au-dessus forment un seul terrain pour les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_vue_depuis_Passerelle_Alfortville_Charenton_Pont_6.jpg'),
      },
      {
        nom: 'Pasteur, et les quelques maisons de la ville',
        texte: 'Résidences pour l’essentiel, et de rares **maisons** : 1,7 % des logements de la commune en 2021. Celles-ci ajoutent un volet à l’enquête, avec leurs combles et leur cellier. Dans les résidences, on regarde plutôt la **cave** : le box que l’on ouvre deux fois par an, où dorment un manteau, une couette en plume et le reste d’un sac de graines.',
        photo: photoVille('charenton-le-pont', 'rue-du-parc.jpg', 'Une maison ancienne à persiennes, avec lucarne, derrière le mur de la rue du Parc', '**Rue du Parc** : une maison ancienne à Charenton, où le contrôle va du cellier à la lucarne.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_Parc_5_rue_Labouret.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites de votre appartement à Charenton-le-Pont',
    intro: 'Un papillon de moins d’un centimètre ne se laisse pas examiner facilement. Prenez-le en photo sur un mur clair, zoomez, et cherchez une seule chose : l’aile est-elle d’une couleur, ou de deux ?',
    items: [
      {
        nom: 'Aile de deux couleurs : la mite des placards',
        texte: 'Claire près de la tête, d’un brun cuivré vers la pointe : aucune hésitation, c’est la **pyrale des fruits secs**. Elle circule le soir dans la cuisine, parfois dans le couloir ou le séjour, ce qui égare les recherches. Le lieu où vous la voyez n’est pas forcément celui où elle est née. Remontez vers les aliments secs, y compris ceux du chat.',
        photo: { ...PH_PYRALE, legende: 'La **mite des placards** : une aile à deux couleurs, visible à l’œil nu si le papillon est posé sur un mur blanc.' },
      },
      {
        nom: 'Un cadavre dans le rail du placard',
        texte: 'Les portes coulissantes et les rebords de fenêtre retiennent les papillons morts. Ne les balayez pas tout de suite. Un exemplaire abîmé garde ses teintes contrastées et permet de confirmer l’espèce. À côté, une chenille **rosée ou blanchâtre**, un fil qui pend du plafond, un cocon dans la charnière complètent le tableau : le foyer est actif, ou l’était il y a peu.',
        photo: { ...PH_PLODIA, legende: 'Un **papillon mort** ramassé dans un rail : ses deux teintes suffisent à confirmer la mite alimentaire.' },
      },
      {
        nom: 'Aile d’une seule couleur : la mite des textiles',
        texte: 'Paille, dorée, légèrement brillante. Elle ne vient pas à la lumière, elle s’en éloigne, et préfère marcher ou sautiller dans les plis. L’adulte n’avale rien ; son unique travail est de pondre **40 à 50 œufs** sur une matière animale. Vous l’avez vue traverser le parquet en déplaçant un fauteuil ? Regardez sous le fauteuil avant de regarder dans l’armoire.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des textiles** : dorée d’un bout à l’autre, elle quitte rarement l’ombre du tapis ou de la penderie.' },
      },
      {
        nom: 'La trace sur l’étoffe',
        texte: 'Des perforations de tailles inégales, sans alignement. Autour, une poussière de grains dont la teinte suit celle de l’étoffe, et de petites galeries soyeuses. Les larves commencent aux endroits marqués par la **transpiration**, encolure et dessous de bras. Un accroc net sur un tee-shirt en coton a une autre explication : une boucle de ceinture, un frottement, pas une mite.',
        photo: { ...PH_DEGATS, legende: 'L’**étoffe attaquée** de près : fibres coupées et grains sombres, la marque des larves et non d’un accroc.' },
      },
    ],
  },
  local: {
    titre: 'Une ville d’immeubles : comment les mites passent, attendent et reviennent à Charenton-le-Pont',
    paras: [
      'Commençons par les **logements fermés**. À Charenton, 7,8 % des logements étaient vacants en 2021 et 4,7 % servaient de résidence secondaire (Wikipédia). Un appartement où personne ne marche, où les rideaux restent tirés et où un placard garde trois couvertures est un abri de choix pour la mite des vêtements. Elle n’a besoin que de laine et de tranquillité. Le propriétaire rentre après plusieurs mois et découvre un tapis pelé.',
      'Viennent les **passages**. La mite alimentaire est ailée, et rien ne l’empêche d’entrer par une porte ouverte sur le palier, une grille d’aération ou une fenêtre sur cour. Cela ne veut pas dire que le voisin est fautif : dans un immeuble, le premier à voir les papillons n’est pas toujours celui qui les héberge. Une question posée poliment, une affichette du syndic, et l’on gagne des semaines.',
      'Puis les **emménagements**. Un meuble d’occasion, une cuisine laissée équipée, des étagères reprises au locataire précédent peuvent contenir des cocons. Les larves de pyrale quittent leur nourriture pour se transformer, si bien qu’un placard parfaitement vide n’est pas forcément un placard sain. Passez une lampe dans les trous de taquets avant d’y poser votre premier paquet.',
      'Enfin la **chaleur**. Sous un chauffage collectif, les 20 °C nécessaires au papillon de la mite alimentaire sont atteints tout l’hiver. Il n’existe donc pas de « saison des mites » dans une cuisine charentonnaise. Côté textiles, une larve peut prendre un mois ou deux ans pour achever son développement : l’absence de papillon en février ne prouve rien.',
    ],
  },
  intervention: {
    titre: 'Déroulé d’un traitement contre les mites à Charenton-le-Pont (94220)',
    etapes: [
      { t: 'On parle, on regarde, on chiffre', x: 'Sur WhatsApp ou au téléphone, vous décrivez la pièce et envoyez une ou deux photos. L’espèce est identifiée et le prix posé : **à partir de 120 € TTC** pour une cuisine ou une penderie. Un appartement complet, une boutique ou plusieurs lots passent par un devis gratuit, selon les [tarifs mites](/tarifs/mites).' },
      { t: 'On inspecte comme un immeuble', x: 'D’abord chez vous, du plafond aux plinthes, caissons de cuisine déposés si besoin. Ensuite votre cave. Enfin, avec l’accord du gardien ou du syndic, les parties communes proches : local à poussettes, gaine technique, palier.' },
      { t: 'On assainit et on traite', x: 'Denrées atteintes évacuées, fentes aspirées, étagères et tapis passés à la **vapeur sèche** s’ils la supportent, étoffes fragiles orientées vers le **froid**. L’**insecticide**, si la situation l’exige, est déposé dans les interstices et derrière les caissons, à distance des aliments et du linge.' },
      { t: 'On surveille ensemble', x: 'Un **piège à phéromones** par zone, une date notée dessus. Vous nous dites ce qu’il attrape. L’intervention est assortie d’une **garantie d’un an** et d’une attestation que le propriétaire ou le syndic peut demander.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Charenton-le-Pont (94220) : du studio au commerce, cinq scénarios',
    cas: [
      { t: 'Le pied-à-terre retrouvé après l’hiver', x: 'Imaginons un deux-pièces resté fermé d’octobre à mars. À l’ouverture, le tapis du salon a perdu ses poils sous le lit d’appoint, et un pull laissé dans la commode part en lambeaux. Nous traitons le sol, la commode et les plinthes, puis nous listons ce qu’il ne faut plus laisser derrière soi.' },
      { t: 'Trois appartements, un seul foyer', x: 'Des papillons au deuxième, au troisième et au quatrième. Situation type d’un sac de graines oublié dans un placard technique ou chez un occupant absent. L’enquête par étage, avec des pièges datés posés au même moment, montre où l’activité est la plus forte.' },
      { t: 'Le parquet qui relance la penderie', x: 'Vêtements nettoyés, armoire lessivée, et des larves de nouveau au bout d’un trimestre. Elles vivaient sous la plinthe, dans un feutre de poussière et de laine. L’aspiration lame par lame puis un traitement des joints coupent ce relais.' },
      { t: 'La cuisine équipée laissée par l’ancien locataire', x: 'Caissons vides, mais fils de soie dans les angles. On photographie, on prévient le bailleur, on dépose les plinthes de cuisine. Traiter avant d’emménager évite de déplacer trente paquets par la suite.' },
      { t: 'L’épicerie sous les logements', x: 'Un sachet de fruits secs ouvert en rayon, des larves dans le carton voisin. Nous repérons le lot, le commerçant le retire, puis le rayonnage est traité fermé et vide. Les habitants du dessus reçoivent les mêmes consignes de rangement.' },
    ],
  },
  quiPaie: {
    titre: 'Copropriété, bail, meublé : qui règle le traitement des mites à Charenton-le-Pont ?',
    paras: [
      'Dans une ville de copropriétés, on confond vite **partie privative** et **partie commune**. Votre placard, votre tapis, votre box de cave sont privatifs : le traitement est à vos frais si l’infestation s’est déclarée pendant votre occupation. Une gaine, un local à poussettes, des combles partagés dépendent du **syndic**.',
      'Le locataire qui découvre des mites en posant ses valises a la loi pour lui : l’article 6 de la loi du 6 juillet 1989 prévoit un logement remis sans infestation d’espèces nuisibles ni de parasites, et service-public.fr reprend cette exigence dans la définition du logement décent. Dans un **meublé**, pensez aux textiles fournis : couverture, tapis et rideaux appartiennent au bailleur.',
      'Quand la désinsectisation porte sur les espaces communs, elle figure parmi les dépenses récupérables sur les locataires. Pour préparer votre courrier, appuyez-vous sur notre article [nuisibles en location et copropriété](/blog/nuisibles-location-copropriete-qui-paie) et sur l’attestation remise après notre visite : elle décrit le lieu précis du foyer.',
    ],
  },
  faq: [
    { q: 'J’ai une résidence secondaire à Charenton-le-Pont : comment éviter les mites pendant mon absence ?', a: 'Ne laissez ni laine portée ni denrée entamée. Roulez les tapis après nettoyage, sous housse étanche, et ouvrez les rideaux : la mite des vêtements fuit la lumière. Si quelqu’un relève votre courrier, demandez-lui d’ouvrir les placards une fois par mois.' },
    { q: 'Les mites peuvent-elles passer d’un étage à l’autre dans mon immeuble ?', a: 'La mite alimentaire, oui : elle vole et une porte entrebâillée lui suffit. La mite des vêtements se déplace bien moins et voyage plutôt avec un objet, tapis ou manteau. C’est pourquoi une alerte à l’étage concerne d’abord les cuisines.' },
    { q: 'Mon parquet ancien du centre peut-il cacher des larves ?', a: 'Oui, si les joints ont accumulé des fibres et des poils. Les larves de la mite des vêtements s’y maintiennent sous un meuble lourd ou contre une plinthe. L’aspiration minutieuse des lames fait partie de notre traitement, au même titre que celle de la penderie.' },
    { q: 'Le syndic de ma copropriété à Valmy doit-il intervenir pour des mites ?', a: 'Seulement si la source se trouve dans une partie commune. Pour un appartement isolé, c’est à l’occupant ou au bailleur d’agir. Lorsque plusieurs lots sont touchés, demandez au syndic de coordonner les visites : chacun paie sa part, mais tout se fait la même semaine.' },
    { q: 'J’habite une tour côté Bercy, au-dessus de restaurants : les mites viennent-elles de là ?', a: 'C’est une piste, pas une certitude. Les établissements alimentaires ont l’obligation de maîtriser les nuisibles. Avant de les mettre en cause, faites vérifier votre propre cuisine et relevez où les papillons apparaissent, à quelle heure et sur quel mur.' },
    { q: 'Je loue un meublé à Charenton : le tapis fourni est mangé, que faire ?', a: 'Prenez des photos nettes, datez-les et informez le propriétaire avant tout nettoyage. Ne déposez pas le tapis dans la cour ou au local à déchets sans l’emballer : les larves changeraient simplement d’adresse. Notre attestation dira si les dégâts sont anciens.' },
    { q: 'Travaillez-vous en silence dans un immeuble avec gardien ?', a: 'Nous prévenons le gardien si vous le souhaitez, et seulement dans ce cas. Le véhicule peut être banalisé sur demande, et l’aspirateur ne fait que le bruit d’un aspirateur. Aucun affichage n’est nécessaire pour un traitement privatif.' },
    { q: 'Ma cave de copropriété contient des cartons de vêtements : faut-il tout descendre au rebut ?', a: 'Non. Triez par matière : les synthétiques et le coton propre se gardent, les lainages passent au lavage chaud, au nettoyage à sec ou au congélateur. Remplacez le carton par une caisse à couvercle joint. Un box vidé et aspiré se surveille ensuite avec un piège.' },
    { q: 'Quel budget prévoir contre les mites dans un appartement charentonnais ?', a: 'Pour une pièce, comptez **à partir de 120 € TTC**. Le chiffre évolue avec le nombre de pièces, la surface de tapis et la présence d’une cave. Vous l’avez avant notre venue, par écrit, et le devis ne vous coûte rien.' },
    { q: 'Mites alimentaires : par quel aliment commencer le contrôle ?', a: 'Par le plus ancien, puis par les farines grossières, les fruits secs, le chocolat et la nourriture des animaux. Videz un sachet à la fois dans un plat clair : des grains collés par un fil sont plus parlants qu’un papillon. Le guide [mites dans la cuisine](/blog/mites-alimentaires-cuisine) donne l’ordre complet.' },
    { q: 'Peut-on sauver un paquet de graines dont on doute ?', a: 'Un petit sachet peut être placé quatre jours à −18 °C, selon l’université du Kentucky. Si vous y voyez déjà des larves ou de la soie, jetez-le. Dans tous les cas, cela ne règle que ce sachet : les larves parties dans les murs du placard restent à traiter.' },
    { q: 'Pourquoi des papillons continuent-ils à sortir après un grand nettoyage ?', a: 'Parce que des cocons sont logés hors des étagères : vis, charnières, dessous de caisson, haut de mur. Ils éclosent à leur rythme, en général sans nouvelle nourriture. Leur persistance au-delà de quelques semaines signale un aliment oublié.' },
    { q: 'La mite des vêtements abîme-t-elle les pianos et les fauteuils anciens ?', a: 'Elle peut s’en prendre au **feutre** et aux garnitures de laine ou de plume. Un piano droit adossé à un mur, un fauteuil jamais déplacé réunissent ombre et calme. Nous examinons ces pièces à la lampe, et aucun produit n’est appliqué sur leur garniture.' },
    { q: 'Cèdre, lavande, boules : avec quoi remplacer l’antimite de nos grands-parents ?', a: 'Par le lavage et une housse close. Les anciennes boules au paradichlorobenzène ne sont plus autorisées comme biocide en Europe depuis 2008, et l’université du Kentucky note que le cèdre protège rarement. Un parfum agréable n’arrête pas une larve déjà installée dans une couture.' },
    { q: 'À quoi servent les pièges à phéromones que vous laissez ?', a: 'À lire la situation. Ils n’attrapent que des mâles, d’une seule espèce, et ne vident donc pas un appartement. En comparant les captures d’une cuisine à l’autre, on sait en revanche de quel côté du palier se trouve le foyer.' },
    { q: 'Des enfants ou un chat vivent chez moi : quel traitement choisissez-vous ?', a: 'Celui qui expose le moins : retrait mécanique, vapeur sèche, froid pour les étoffes. Si un insecticide est nécessaire, il va dans des interstices inaccessibles et la pièce reste fermée durant le délai prescrit. Dites-nous aussi où dort l’animal : son panier se contrôle.' },
    { q: 'Est-ce que les mites transmettent des maladies ?', a: 'On ne leur en connaît pas, et elles ne piquent pas. Les personnes sensibles peuvent réagir à la présence de mites des vêtements ; un médecin vous renseignera. Des insectes bruns qui courent la nuit dans la cuisine relèvent d’une autre page, celle des [cafards à Charenton-le-Pont](/cafards/charenton-le-pont).' },
    { q: 'Mon canapé en tissu synthétique risque-t-il quelque chose ?', a: 'Sa toile, très peu. Ce qui s’est glissé dessous, davantage : poils d’animaux, plaid en laine, coussin de plume. Retournez l’assise, aspirez les replis, et lisez [comment naît une infestation de mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).' },
    { q: 'Traitez-vous aussi Paris et les communes qui touchent Charenton ?', a: 'Oui. À l’est, [les mites à Saint-Maurice](/mites/saint-maurice) ; au sud, [Maisons-Alfort](/mites/maisons-alfort) et [Alfortville](/mites/alfortville) ; de l’autre côté de la Seine, [Ivry-sur-Seine](/mites/ivry-sur-seine) ; au nord-ouest, [Paris 12e](/mites/paris-12). La démarche est décrite sur la page [service mites](/services/mites).' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'L’étage, la pièce, la date du premier papillon, et si un voisin est touché. Ajoutez une photo sur WhatsApp au **07 68 07 72 19**. Avec cela, le technicien sait déjà quoi préparer, et vous connaissez le tarif avant de raccrocher.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Mites à Charenton-le-Pont (94220) : la fiche express en 7 lignes',
      points: [
        '**Le contexte** : une ville d’appartements, donc des recherches palier par palier.',
        '**L’indice** : aile bicolore en cuisine, aile dorée unie dans les textiles.',
        '**La cible** : les larves, cachées dans un paquet, un tapis ou une fente de parquet.',
        '**Le prix** : à partir de 120 € TTC la pièce, devis gratuit au-delà ([grille mites](/tarifs/mites)).',
        '**Le traitement** : retrait, aspiration, vapeur sèche, froid, insecticide limité aux interstices.',
        '**Le suivi** : pièges datés, attestation, garantie d’un an.',
        '**L’urgence** : un appel suffit, sept jours sur sept, sans supplément du soir.',
      ],
    },
    barometre: 'Logements en 2021, densité, biologie des deux mites : rien n’est estimé à la louche, chaque valeur a sa référence dans la liste finale. Pour comparer les espèces en détail, voyez [mite alimentaire ou mite des vêtements, les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Un insecte dans le hall, un autre dans la salle de bains ? Tous les papillons d’immeuble ne sont pas des mites. La page [identifier un nuisible](/identifier-nuisible) permet d’écarter les sosies avant d’alerter le voisinage.',
    methodes: {
      titre: 'Traitement anti-mites en appartement : ce que chaque technique apporte',
      intro: 'En étage, on travaille près des voisins, sur des sols anciens et dans des pièces meublées. Le choix se fait support par support, et le technicien vous l’explique devant le placard ouvert.',
      items: [
        { t: 'Aspiration des joints', x: 'Lames, plinthes, rails coulissants, perforations d’étagères. Elle retire la nourriture des larves autant que les larves elles-mêmes. Le contenu est emballé et descendu aussitôt aux ordures, sans étape sur le palier.' },
        { t: 'Vapeur sèche', x: 'Elle agit par la chaleur, sur-le-champ, et convient aux caissons, aux joints et à nombre de tapis. Sur un parquet ciré ou une marqueterie, nous passons notre tour : le support vaut plus que la vitesse.' },
        { t: 'Congélation des étoffes', x: 'English Heritage recommande deux semaines ou plus, de −18 à −20 °C, pour ses collections. La même règle vaut pour un kilim ou un gilet de cachemire, sous film hermétique.' },
        { t: 'Insecticide professionnel', x: 'Un complément, jamais un point de départ. Il est réservé aux interstices que ni la buse ni la vapeur n’atteignent, et manié par un technicien certifié.' },
        { t: 'Pièges de repérage', x: 'Un par cuisine, identifié par étage. Leur intérêt en immeuble est de localiser, en quelques relevés, le logement ou le local à l’origine du va-et-vient.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre équipe pour l’élimination des mites à Charenton-le-Pont',
      items: [
        { t: 'L’habitude des copropriétés', x: 'Gardien, syndic, conseil syndical : nous savons à qui parler et quel document remettre à chacun.' },
        { t: 'Un départ depuis la commune d’à côté', x: 'Saint-Maurice touche Charenton : fixer un second rendez-vous n’a rien de compliqué.' },
        { t: 'Un devis lisible', x: 'La pièce, la méthode, le total. Le tarif de base est de 120 € TTC et ne grimpe pas après vingt heures.' },
        { t: 'Le soin des intérieurs', x: 'Parquets, tapis, meubles de famille : essai préalable, meubles soulevés et non traînés, protection au sol.' },
        { t: 'La retenue sur les produits', x: 'Si le retrait et la chaleur suffisent, nous le disons et nous nous y tenons.' },
        { t: 'Une trace écrite', x: 'Compte rendu, attestation et garantie sur douze mois : utile face à un bailleur, à un syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'D’ici au rendez-vous : réflexes d’immeuble contre les mites',
      faire: [
        'Relever l’**étage**, l’heure et le mur où se posent les papillons.',
        'Demander à un **voisin** s’il en voit aussi, sans l’accuser.',
        'Emballer la **denrée suspecte** avant de traverser le palier.',
        'Soulever le **bord du tapis** sous les meubles et prendre une photo.',
        'Retrouver la **clé de la cave** pour le jour de la visite.',
      ],
      eviter: [
        'Battre un tapis au-dessus de la **cour** ou du balcon d’en dessous.',
        'Laisser un sac infesté dans le **local à poubelles**, ouvert.',
        'Multiplier les **aérosols** dans une cuisine sans fenêtre.',
        'Vendre ou donner un **meuble** qui porte des cocons.',
        'Attendre la prochaine **assemblée générale** pour prévenir le syndic.',
      ],
      note: 'Une larve rayée et hérissée de poils, aucune soie autour : ce n’est pas une mite. Notre article sur [l’origine et le traitement de l’anthrène](/blog/anthrenes-origine-traitement) vous fera gagner une étape.',
    },
    tarifsIntro: 'Un studio côté Bercy ou un cinq-pièces sur l’avenue de Gravelle : le tarif d’un traitement contre les mites à Charenton-le-Pont suit la surface réelle à traiter, pas l’adresse. Il est fixé avant la visite.',
    garantie: {
      titre: 'Si les mites réapparaissent dans votre appartement charentonnais',
      paras: [
        'La **garantie** dure un an à compter du traitement. Elle couvre la reprise du foyer que nous avons traité : vous nous signalez des larves ou des captures en hausse, nous revenons inspecter, et nous complétons si besoin.',
        'Un cas mérite d’être distingué : l’arrivée d’une nouvelle mite depuis un autre logement. Les pièges datés permettent de le voir, et nous vous aidons alors à formuler la demande au syndic. De votre côté, deux engagements : des aliments secs sous couvercle étanche et des lainages rangés propres.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et hôtels de Charenton-le-Pont face aux mites',
      intro: 'Entre les rues commerçantes, le secteur de Bercy et les immeubles de bureaux, les professionnels touchés n’ont pas tous des denrées à protéger. Chaque site reçoit son propre devis.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Réserve sèche, bacs à farine, étagères murales : inspection avant service, traitement après fermeture. Le compte rendu alimente votre dossier d’hygiène, attendu par le règlement (CE) n° 852/2004.' },
        { t: 'Hôtellerie et appartements meublés', x: 'Moquette de couloir, plaids, têtes de lit garnies : une chambre est neutralisée le temps du traitement, les autres restent en service.' },
        { t: 'Prêt-à-porter, pressing, couture', x: 'Contrôle des arrivages de laine et de fourrure, des portants du fond et du dessous des podiums, là où la poussière textile s’amasse.' },
        { t: 'Bureaux', x: 'Moquettes, cloisons en feutre et tiroirs à biscuits hébergent parfois l’une ou l’autre espèce. Nous intervenons hors des horaires de vos équipes.' },
      ],
    },
    prevention: {
      titre: 'Vivre en immeuble sans mites : cinq règles pour Charenton-le-Pont',
      items: [
        { t: 'Une cuisine à couvercles', x: 'Farine, riz, thé, croquettes : tout ce qui est sec passe en contenant rigide. Une mite de passage n’y trouve plus où pondre.' },
        { t: 'Des joints propres', x: 'Une fois par saison, la buse fine le long des plinthes et entre les lames, surtout dans la chambre.' },
        { t: 'Un tapis que l’on tourne', x: 'Un demi-tour deux fois l’an expose à la lumière et aux pas la partie que les larves préféraient.' },
        { t: 'Un départ préparé', x: 'Avant une longue absence : textiles lavés et enfermés, réserve alimentaire vidée, volets entrouverts si c’est possible.' },
        { t: 'Une cave allégée', x: 'Le box n’est pas une penderie. Ce qui est en laine remonte, ce qui se mange n’y descend pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Charenton-le-Pont (94220) : on vous répond, on se déplace',
      paras: [
        'Un état des lieux qui approche, des larves au-dessus de la table à langer, un stock de boutique à sauver : dites-nous le mot **urgence** et la raison. Le planning s’adapte, soirs et jours fériés compris, au même tarif.',
        'Une seule ligne, le **07 68 07 72 19**, par appel ou WhatsApp. L’**exterminateur** qui décroche peut vous donner les premières mesures d’isolement, puis réserver le créneau de traitement.',
      ],
    },
    mairieNote: 'Pour des mites, inutile de saisir la **mairie de Charenton-le-Pont** en premier : la question se règle avec le **bailleur** ou le **syndic**. Les services municipaux de l’hygiène peuvent être sollicités si un appartement à l’abandon menace la salubrité de l’immeuble.',
  },
}

export default fiche
