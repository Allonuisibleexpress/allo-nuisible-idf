// Mites à Issy-les-Moulineaux (25/12/2026). Angle : la verticale. La ville monte de la Seine au fort, la larve monte au plafond : on lit chaque pièce de bas en haut.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/issy-les-moulineaux.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92040', 'Issy-les-Moulineaux')
const WIKI_VILLE = wiki('Issy-les-Moulineaux', 'relief, grands quartiers, Val de Seine, fort, logement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un ver qui escalade le carrelage, un papillon collé au plafond, un tapis rasé au pied du lit : à Issy-les-Moulineaux, les mites se lisent de bas en haut. Une photo nous suffit pour nommer l’espèce. Notre technicien cherche ensuite la source, du sol à la dernière étagère, et traite la pièce.',
  societe: {
    titre: 'Société de désinsectisation à Issy-les-Moulineaux (92130) : remonter la piste des mites',
    paras: [
      'Issy est une ville en pente, des quais de la Seine jusqu’au fort. Les **mites** aussi ont leur haut et leur bas. En cuisine, la larve naît dans un paquet, puis **grimpe** vers l’angle du plafond quand elle a fini de manger. Dans une chambre, c’est l’inverse : le festin se tient au ras du sol, sous un tapis de laine, ou dans le bas d’un manteau que personne ne décroche. Regarder au mauvais niveau, c’est passer à côté du foyer.',
      'Notre **société de désinsectisation** s’occupe des deux espèces, la mite alimentaire et la mite des vêtements. Dans une commune où **93,2 %** des logements sont des appartements (Wikipédia), la cuisine et la penderie peuvent se trouver à quelques pas l’une de l’autre, et l’on croit vite à une seule invasion. Il y a là deux insectes distincts, qui n’échangent jamais leur menu et ne relèvent pas du même traitement.',
      'Les techniciens, tous **Certibiocide**, partent de **Saint-Maurice** et se déplacent chaque jour de la semaine, soirées, samedis et dimanches compris. Ils écartent d’abord les sosies : une petite larve poilue dans un lainage évoque plutôt l’anthrène, décrit sur notre page [anthrènes à Issy-les-Moulineaux](/anthrenes/issy-les-moulineaux). Le bon nom d’abord, le **traitement** ensuite.',
    ],
  },
  chiffres: [
    { valeur: '15 941', texte: 'habitants par km² à Issy-les-Moulineaux, pour 67 669 personnes sur 4,24 km² : les cuisines s’empilent, les colonnes d’air et les paliers les relient.', source: GEO },
    { valeur: '5,3 %', texte: 'de maisons seulement dans le parc de logements isséen : la réserve de provisions tient dans un placard, la malle de lainages dans une cave ou sous un lit.', source: WIKI_VILLE },
    { valeur: '12 à 14 mm', texte: 'pour la larve de mite alimentaire en fin de croissance : assez grande pour être repérée à l’œil nu quand elle monte le long d’un mur clair.', source: WIKI_PLODIA },
    { valeur: '2 semaines', texte: 'au moins, entre −18 et −20 °C et sous emballage étanche : la durée de congélation recommandée pour assainir un textile.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Les mites à Issy-les-Moulineaux, des quais jusqu’au fort : cinq altitudes, cinq recherches',
    intro: 'L’Insee distingue sept grands quartiers. Nous en suivons ici la pente, du fleuve vers les hauteurs, parce que le type de logement change en route : péniche, immeuble de bureaux, résidence ancienne, écoquartier. À chaque palier, une cachette différente mérite le premier coup de lampe.',
    zones: [
      {
        nom: 'Les Îles et le petit bras de Seine',
        texte: 'Tout en bas, l’eau. Une **péniche** habitée dispose de rangements bas, encastrés, fermés par des trappes. Si des couvertures en laine ou un sac de riz y restent plusieurs mois, le calme et l’obscurité font le reste. Notre technicien demande à ouvrir chaque coffre, y compris celui que recouvre une banquette, car une larve de **mite des vêtements** n’a besoin ni de lumière ni de passage. La **vapeur sèche**, peu humide, s’envisage sur les boiseries qui la supportent.',
        photo: photoVille('issy-les-moulineaux', 'petit-bras-de-seine.jpg', 'Le petit bras de la Seine et ses péniches à Issy-les-Moulineaux', 'Le **petit bras de la Seine** : à bord, les coffres fermés sont les premiers endroits où nous cherchons des mites.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Petit_Bras_de_Seine_@_Issy-les-Moulineaux_@_Paris_(30184037683).jpg'),
      },
      {
        nom: 'Le Val de Seine et Les Arches',
        texte: 'Des sièges sociaux le jour, des habitants depuis l’aménagement des **Bords de Seine** en écoquartier : le nord de la ville mélange les usages. Côté bureaux, pensez à la salle de pause, avec ses biscuits, son café et ses sachets de thé dont personne n’est vraiment chargé. Côté logements récents, la cuisine s’ouvre sur le salon et le plafond file d’une pièce à l’autre : les larves de **mite alimentaire** peuvent donc tisser leur cocon loin du placard d’origine. Nous suivons la ligne du plafond jusqu’au bout.',
        photo: photoVille('issy-les-moulineaux', 'val-de-seine.jpg', 'Immeubles de bureaux et de logements du quartier du Val de Seine à Issy-les-Moulineaux', 'Le **Val de Seine** : salle de pause ou cuisine ouverte, la mite alimentaire profite de tout sachet mal refermé.', 'Metropolitan', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Val_de_Seine.jpg'),
      },
      {
        nom: 'Le Centre-ville, Corentin-Celton et les Varennes',
        texte: 'Le secteur le plus dense de la commune touche Paris et compte deux stations de la **ligne 12**. Immeubles anciens, commerces, marchés : on peut y remplir son cabas à pied, et un paquet contaminé avant l’achat voyage sans se faire remarquer. Si vous rangez en hauteur faute de place, méfiez-vous de la dernière étagère, celle qui exige un tabouret : un paquet peut y vieillir sans témoin. Nous commençons par elle, puis nous redescendons jusqu’à la plinthe.',
        photo: photoVille('issy-les-moulineaux', 'saint-etienne-2.jpg', 'La façade et le clocher de l’église Saint-Étienne d’Issy-les-Moulineaux', 'L’église **Saint-Étienne** : dans un immeuble ancien, trous d’étagère et fissures d’enduit abritent les cocons de mites.', 'Fil22plm', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Issy_les_Moulineaux_Eglise_Saint_Etienne_ext%C3%A9rieur.jpg'),
      },
      {
        nom: 'La Ferme et le coteau',
        texte: 'À mi-pente, des résidences entourent le **parc de la Ferme**. Nourrir les mésanges depuis un balcon suppose un sac de graines, conservé dans un placard d’entrée ou un cellier. Ce sac figure parmi les aliments que l’université du Kentucky rattache aux ravageurs du garde-manger. Quand les placards de cuisine sont impeccables et que des papillons apparaissent toujours, nous posons donc la question des graines, des **croquettes** et des bouquets d’épis séchés avant d’ouvrir un seul paquet de pâtes.',
        photo: photoVille('issy-les-moulineaux', 'parc-de-la-ferme.jpg', 'Pelouse et arbres du parc de la Ferme au pied des résidences à Issy-les-Moulineaux', 'Le **parc de la Ferme** et ses résidences : le sac de graines pour oiseaux est un foyer possible, même loin de la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ferme_-_Issy-les-Moulineaux_(FR92)_-_2023-08-29_-_1.jpg'),
      },
      {
        nom: 'Les Hauts d’Issy, les Épinettes et le Fort',
        texte: 'Au sommet, l’ancien **fort** est devenu un écoquartier, achevé en 2013. Un bâtiment récent n’arrête pas les mites : elles montent avec un carton de déménagement, un fauteuil chiné ou une couette. Un dressing neuf possède même un avantage pour elles, ses fonds pleins et ses angles que l’aspirateur n’atteint pas. Nous retirons les tiroirs du bas, nous éclairons les rails et nous retournons le tapis, avant de décider si la chambre entière doit être traitée.',
        photo: photoVille('issy-les-moulineaux', 'ecoquartier-fort-d-issy.jpg', 'Les immeubles résidentiels de l’écoquartier du Fort d’Issy', 'L’écoquartier du **Fort d’Issy** : un logement récent peut recevoir des mites avec un meuble ou un tapis d’occasion.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Issy-les-Moulineaux_(34984409671).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Au plafond ou au ras du sol ? Reconnaître les mites à Issy-les-Moulineaux',
    intro: 'La hauteur à laquelle vous trouvez l’insecte est déjà un indice. Un papillon immobile au-dessus des meubles de cuisine et un petit éclair doré sous une jupe de lit ne racontent pas la même histoire. Comparez avec ces quatre images, puis envoyez-nous la vôtre par WhatsApp.',
    items: [
      {
        nom: 'En haut du mur : la mite alimentaire',
        texte: 'Posée, elle ressemble à une écharde bicolore : la moitié avant des ailes tire sur le **gris clair**, l’arrière sur le **cuivre**. C’est la **pyrale des fruits secs**. Ses larves, d’un blanc sale parfois rosé, ont mûri plus bas, dans une denrée, avant l’ascension finale. Le papillon que vous voyez est donc le dernier étage d’une histoire commencée dans un sachet.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos : si elle est au plafond, son point de départ se trouve plus bas, dans une denrée.' },
      },
      {
        nom: 'Tombée derrière un bocal : la même, sans vie',
        texte: 'Après sa mort, l’insecte sèche et perd de ses écailles, mais la **séparation entre les deux teintes** se devine encore. Un cadavre sur une étagère indique l’endroit où l’adulte a fini sa course, pas forcément celui où il est né. Ouvrez donc aussi les étagères voisines, et cherchez des **fils** qui agglomèrent la farine ou la semoule.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale des fruits secs morte** : sa présence invite à contrôler les paquets de toutes les étagères, hautes et basses.' },
      },
      {
        nom: 'Dans l’ombre des plis : la mite des vêtements',
        texte: 'Un papillon **doré**, de **7 à 10 mm**, sans dessin ni bande. Il ne monte pas vers la lampe : il **fuit la lumière** et s’enfonce dans le lainage. Il ne prend aucun repas, son seul rôle est de pondre, **40 à 50 œufs** par femelle. L’apercevoir une seule fois, au moment où l’on soulève une couverture, suffit à justifier un contrôle de toute la penderie.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et sans motif : elle descend dans les plis au lieu de tourner autour des lampes.' },
      },
      {
        nom: 'Au bas du manteau : les traces des larves',
        texte: 'Un trou au bord mou, un duvet coupé court, un **étui de soie** accroché à la couture, des grains de la même couleur que l’étoffe : la larve est passée. Elle peut atteindre environ **1,3 cm** et se tient dans les revers, sous les cols et le long des ourlets. Des peaux velues abandonnées, sans aucun fil de soie, orientent en revanche vers l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Les **dégâts des larves de mites** sur une laine claire : trame à nu et crottes foncées.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi la source des mites n’est pas là où vous voyez le papillon',
    paras: [
      'Prenons une **cuisine isséenne** en appartement. La femelle pond **100 à 300 œufs** près d’une denrée ou dessus. Éclosion en **2 à 14 jours**, repas de plusieurs semaines, puis départ : la larve quitte le paquet et gagne le coin du mur et du plafond. L’occupant découvre un ver à deux mètres de haut et nettoie le plafond. Le lendemain, un autre prend la même route. Tant que la denrée reste en place, le plafond se repeuple.',
      'Dans une **chambre**, le trajet est plus court et plus discret. La larve de la mite des vêtements reste près de son repas, dans un tube ou sous une plaque de soie. Elle choisit les endroits où rien ne bouge : l’envers d’un tapis sous une commode, une écharpe tombée au fond de l’armoire, le feutre d’un chapeau. Un vêtement porté chaque semaine est rarement atteint ; celui du bout de la tringle l’est bien plus facilement.',
      'Il existe aussi des sources **hors du logement**. Une cave où dort un vieux tapis, un nid d’oiseau délaissé contre une façade, un placard de palier plein de couvertures : l’université du Kentucky cite le tapis de cave et le nid abandonné parmi les départs possibles. Dans un immeuble, cela explique des trous qui réapparaissent après un grand ménage, et même après un premier traitement limité à la chambre.',
      'La **chaleur**, enfin, brouille le calendrier. La pyrale donne des papillons dès que l’air avoisine **20 °C**, ce qu’un appartement chauffé offre aussi en plein hiver. L’air chaud s’accumule en haut des pièces ; un placard fixé au-dessus du four ou du réfrigérateur réunit donc provisions et tiédeur. Si vous avez le choix, réservez cet emplacement à la vaisselle et descendez les farines.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Issy-les-Moulineaux (92130) : du sol au plafond, en quatre étapes',
    etapes: [
      { t: 'La photo qui oriente la visite', x: 'Montrez-nous le papillon, le ver ou le tissu abîmé, et dites-nous **à quelle hauteur** vous l’avez trouvé. Nous identifions l’espèce et donnons le tarif : **dès 120 € TTC** pour une pièce, cuisine ou penderie. Au-delà, un devis gratuit est établi ([grille des prix mites](/tarifs/mites)).' },
      { t: 'Le contrôle par niveaux', x: 'Bas des meubles, plinthes et tapis d’abord ; étagères, charnières et trous de fixation ensuite ; dessus d’armoires et angles du plafond pour finir. À chaque niveau, le technicien note ce qu’il trouve : larve, cocon, soie, mue. La carte obtenue désigne le foyer.' },
      { t: 'L’élimination', x: 'L’**aspirateur** retire les cocons et les larves accessibles. La **vapeur sèche** passe sur les supports qui l’acceptent, le **froid** prend en charge les textiles délicats. Si des larves sont dispersées dans les fentes, un **insecticide professionnel** y est appliqué de manière ciblée. Il ne touche ni denrée, ni habit, ni literie.' },
      { t: 'Le contrôle des vols', x: 'Un **piège à phéromones** indique ensuite si des mâles circulent encore. Nous vous laissons des consignes de rangement et, sur demande, une attestation pour le bailleur ou le syndic. Un nouveau passage a lieu si besoin, dans le cadre de la **garantie 1 an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Issy-les-Moulineaux (92130) : cinq cas types, du plancher au faux plafond',
    cas: [
      { t: 'Le ver qui descend du plafond au bout d’un fil', x: 'Imaginons un repas de famille interrompu par une petite chenille suspendue au-dessus de la table. Le plafond n’est pas malade : la larve cherchait un angle où se transformer. Nous remontons du fil à la denrée, par exemple un sachet d’amandes glissé derrière les assiettes, puis le traitement porte sur les fentes et les angles.' },
      { t: 'Le tapis rongé sous une commode', x: 'Situation type : le centre du tapis est intact, le bord caché est rasé. Il faut dégager le meuble, aspirer les deux faces et vérifier la plinthe derrière. Le tapis reçoit la vapeur si ses teintures le permettent, sinon le froid. Les lainages de la chambre sont contrôlés dans la foulée.' },
      { t: 'Une salle de pause dans le Val de Seine', x: 'Imaginons des papillons près d’une machine à café et des salariés qui s’en amusent, puis s’en plaignent. Biscuits ouverts, thé en vrac, tiroir jamais vidé : la source tient dans un mètre carré. Le traitement se programme quand les bureaux sont vides, sans supplément le soir ou le week-end.' },
      { t: 'Des coffres de péniche à ouvrir un par un', x: 'Cas imaginé sur le petit bras de Seine : des couvertures de laine rangées humides sous une couchette et de petits papillons dorés dès que l’on soulève la trappe. Nous sortons les textiles sous sac fermé, aspirons les coffres et choisissons un traitement compatible avec les boiseries.' },
      { t: 'La penderie intégrée d’un appartement récent', x: 'Situation type d’un dressing sur mesure : un seul costume est troué, mais les larves se sont dispersées dans les rails du bas. Laver le costume ne règle rien. Le technicien démonte ce qui se démonte, traite les rainures et vous indique quels vêtements envoyer au nettoyage à sec.' },
    ],
  },
  quiPaie: {
    titre: 'Bailleur, occupant ou syndic à Issy-les-Moulineaux : qui prend en charge les mites ?',
    paras: [
      'Posez-vous une question simple : **d’où vient l’insecte ?** S’il est arrivé dans un sac de courses ou dans un lainage qui vous appartient, la dépense est en principe pour vous, que vous soyez locataire ou propriétaire occupant. Le contenu des placards n’engage pas le bailleur.',
      'S’il vous attendait à l’entrée dans les lieux, tout change. L’article 6 de la loi du 6 juillet 1989 demande au **propriétaire** un logement décent, exempt d’espèces nuisibles et de parasites ; service-public.fr reprend ce critère. Mentionnez les cocons ou les papillons dans l’état des lieux, joignez une photo datée et prévenez par écrit.',
      'Si la source se trouve dans un couloir de caves ou une gaine, adressez-vous au **syndic**. La désinsectisation de ces espaces appartient aux charges qu’un bailleur peut récupérer. Pour appuyer votre demande, notre attestation indique l’insecte, l’endroit et la date du passage. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque situation.',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement anti-mites à Issy-les-Moulineaux ?', a: 'Une pièce, qu’il s’agisse d’une cuisine ou d’un dressing, est traitée **dès 120 € TTC**. L’appartement entier, une péniche ou des bureaux passent par un devis gratuit, établi sur vos photos. Tout est expliqué sur la page [prix des mites](/tarifs/mites).' },
    { q: 'Pourquoi les mites se posent-elles au plafond de ma cuisine isséenne ?', a: 'Parce que la larve mûre quitte sa nourriture et grimpe vers l’angle du mur et du plafond pour y tisser son cocon. Le papillon en sort au même endroit. Le plafond montre donc l’arrivée ; le départ est dans un paquet, un tiroir ou un sac de croquettes.' },
    { q: 'Mon appartement du Fort d’Issy est récent : comment des mites ont-elles pu entrer ?', a: 'Par vos bagages, au sens large : provisions, couette, tapis d’occasion, carton stocké ailleurs. L’âge du bâtiment ne compte pas pour elles. Contrôlez en priorité ce qui est arrivé peu avant le premier papillon.' },
    { q: 'Intervenez-vous sur une péniche du petit bras de Seine ?', a: 'Oui, sur devis. Les rangements encastrés et les boiseries demandent un repérage soigné. Envoyez des photos des coffres et du textile touché, et précisez comment accéder à bord : nous préparons le matériel en conséquence.' },
    { q: 'Des papillons dans la salle de pause de nos bureaux du Val de Seine : faut-il fermer l’étage ?', a: 'Non, il faut d’abord isoler les denrées de cette pièce. Mettez les paquets ouverts dans un sac noué et cessez d’y stocker de la nourriture. Nous intervenons en dehors des heures de travail, et un compte rendu est remis au gestionnaire. Notre offre est décrite sur la page [professionnels](/professionnels).' },
    { q: 'Je fais mes courses près de Corentin-Celton : puis-je repérer un paquet infesté avant de l’acheter ?', a: 'Pas toujours, car des œufs sont invisibles à travers un emballage. Écartez tout sachet percé ou contenant des fils et des grumeaux. À la maison, versez vite dans un bocal transparent et fermé : si quelque chose éclôt, le problème reste dedans.' },
    { q: 'Les graines pour oiseaux de mon balcon, à la Ferme, peuvent-elles nourrir des mites ?', a: 'Oui. L’université du Kentucky les range parmi les denrées visées par les insectes du garde-manger. Conservez-les en boîte hermétique. Pour un petit sac douteux, elle indique quatre jours au congélateur à **−18 °C**.' },
    { q: 'Ma cave d’immeuble à Issy-les-Moulineaux est un bon endroit pour un tapis de laine ?', a: 'Plutôt non. Un vieux tapis en cave fait partie des sources connues de mites des vêtements. S’il doit y rester, faites-le nettoyer puis emballez-le sans ouverture. S’il porte déjà des traces, photographiez-le sur place au lieu de le remonter.' },
    { q: 'Et si c’était une autre petite bête de la maison ?', a: 'C’est possible : un insecte qui rampe dans la laine sans soie peut être un anthrène, un insecte brun dans la farine un petit coléoptère. L’outil [identifier un nuisible](/identifier-nuisible) permet une première comparaison, et notre réponse sur photo tranche.' },
    { q: 'Les mites des vêtements volent-elles vers la lumière ?', a: 'Non, elles s’en éloignent. Un papillon qui tourne autour du plafonnier a plus de chances d’appartenir à la cuisine. Les autres écarts entre les deux insectes sont réunis dans notre guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Un pull en coton troué, est-ce la faute des mites ?', a: 'Rarement. Leurs larves consomment des matières animales : laine, soie, fourrure, plume, feutre, cuir. Vérifiez l’étiquette, un mélange avec de la laine reste exposé. Une usure, une fermeture ou un appareil peuvent expliquer un trou dans du coton pur.' },
    { q: 'Quels aliments contrôler en premier ?', a: 'Les farines grossières, la semoule, les fruits secs, le chocolat, le lait en poudre et les croquettes. Continuez par les pâtes, les légumineuses, le thé et les épices. Ouvrez chaque paquet sous une bonne lampe et examinez les plis du fond : c’est là que les fils se voient le mieux.' },
    { q: 'J’ai écrasé tous les papillons. Suis-je débarrassé des mites ?', a: 'Non, malheureusement. L’université du Kentucky est claire : tuer les adultes ne résout rien si la denrée infestée demeure. Les œufs et les larves suivent leur développement à l’abri. Il faut retirer la source, puis s’occuper des cocons.' },
    { q: 'Un placard en cèdre protège-t-il mes lainages ?', a: 'Il est rarement efficace, toujours selon l’université du Kentucky. Un vêtement propre dans une housse close est mieux préservé qu’un vêtement porté, posé sur une planche odorante. Et si des larves sont déjà là, aucun parfum ne les délogera.' },
    { q: 'Les mites sont-elles dangereuses pour la santé ?', a: 'Aucune des deux ne pique et aucune maladie transmise n’est connue. La mite des vêtements peut en revanche provoquer des réactions allergiques. En cas de gêne respiratoire ou de démangeaisons, parlez-en à votre médecin. Des piqûres nocturnes feraient plutôt penser aux [punaises de lit](/punaises-de-lit/issy-les-moulineaux).' },
    { q: 'Faut-il vider toute la cuisine avant votre venue ?', a: 'Sortez les denrées des placards concernés et posez-les sur une table, sans les disperser dans l’appartement. Laissez les cocons en place : ils nous renseignent. Le technicien vous dira ensuite quoi jeter, quoi garder et quand ranger de nouveau.' },
    { q: 'Le lavage en machine tue-t-il les larves ?', a: 'Un lavage **à chaud**, le sèche-linge ou un nettoyage à sec en viennent à bout. Un cycle froid pour laine délicate n’offre pas la même assurance. Pour ces pièces, le grand froid prolongé reste la solution, dans un sac étanche et pendant deux semaines au minimum.' },
    { q: 'Combien de temps les papillons peuvent-ils encore apparaître ?', a: 'Des cocons bien cachés peuvent s’ouvrir après le traitement. Le signe rassurant est une baisse régulière, sans larve nouvelle. Dans le cas contraire, contactez-nous sans attendre la fin de l’année de garantie.' },
    { q: 'Allez-vous aussi dans les communes autour d’Issy-les-Moulineaux ?', a: 'Oui : nous traitons les mites à [Boulogne-Billancourt](/mites/boulogne-billancourt), de l’autre côté de la Seine, à [Meudon](/mites/meudon), [Clamart](/mites/clamart), [Vanves](/mites/vanves) et dans le [15e arrondissement de Paris](/mites/paris-15).' },
    { q: 'Comment joindre un exterminateur de mites un dimanche ?', a: 'Au **07 68 07 72 19**, ou par WhatsApp avec une photo nette. Le dimanche n’entraîne aucune majoration. Indiquez la pièce, la hauteur où se trouvent les insectes et ce que vous avez déjà jeté : le devis gratuit n’en sera que plus précis.' },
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
      titre: 'Se débarrasser des mites à Issy-les-Moulineaux (92130) : sept marches à retenir',
      points: [
        '**Au plafond de la cuisine** : larves et cocons de mite alimentaire, dont la source est plus bas.',
        '**Au ras du sol ou dans les plis** : larves de mite des vêtements, sur laine, soie, plume ou fourrure.',
        '**Première action** : isoler la denrée ou le textile atteint dans un sac bien clos.',
        '**Tarif** : à partir de 120 € TTC pour une pièce, devis gratuit pour le reste ([voir les prix](/tarifs/mites)).',
        '**Outils** : aspirateur, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Suivi** : piège à phéromones pour observer, garantie d’un an, attestation si vous en avez besoin.',
        '**Urgence** : tous les jours, soirs et week-ends au même tarif.',
      ],
    },
    barometre: 'Taille des larves, nombre d’œufs, températures : ces valeurs viennent d’universités, d’organismes publics et d’encyclopédies cités en fin de page. Deux lectures pour continuer : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) et [l’origine des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'La démarche complète, avec les deux espèces côte à côte, est présentée sur notre page [traitement des mites](/services/mites).',
    methodes: {
      titre: 'Quel traitement contre les mites pour le sol, le meuble et le plafond ?',
      intro: 'Chaque hauteur a ses matériaux : laine et bois en bas, mélaminé et charnières au milieu, peinture et corniche en haut. Un bon traitement assemble plusieurs techniques selon ce que le technicien rencontre, et il vous explique pourquoi.',
      items: [
        { t: 'Aspirer, du bas vers le haut', x: 'Le geste paraît modeste, il retire pourtant un grand nombre d’œufs, de larves et de cocons d’un seul coup. L’embout étroit suit la plinthe, la rainure du tiroir, puis l’angle du plafond. Le contenu part dans un sac fermé, hors du logement.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Sur un tapis, un canapé ou une étagère résistante, la chaleur agit sans laisser de produit. Elle ne protège pas pour la suite : elle s’adresse aux insectes présents, là où la buse passe vraiment.' },
        { t: 'Refroidir ce qui craint la chaleur', x: 'Soie, fourrure, feutre ou laine ancienne supportent mieux le grand froid. L’étoffe est emballée sans fuite et y reste **deux semaines ou davantage**. Un congélateur réglé trop haut ne remplit pas la condition.' },
        { t: 'Traiter les fentes à l’insecticide', x: 'Quand l’insecte s’est réfugié derrière un caisson fixe ou sous une baguette, un technicien **Certibiocide** applique un produit professionnel à cet endroit précis. Placards vides, consignes de retour écrites.' },
        { t: 'Piéger pour savoir', x: 'La phéromone n’attire que les mâles : elle renseigne sur l’activité, elle ne met pas fin à la ponte. Nous plaçons le piège à hauteur de vol, dans la pièce traitée, et nous vous apprenons à le lire.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation à Issy-les-Moulineaux : six raisons concrètes',
      items: [
        { t: 'Nous regardons partout', x: 'Depuis la plinthe jusqu’au sommet de l’armoire : un contrôle par niveaux laisse peu de place aux oublis.' },
        { t: 'Nous distinguons les deux espèces', x: 'Le traitement d’une cuisine ne sert à rien contre une mite de penderie, et inversement. L’identification précède le tarif.' },
        { t: 'Nous parlons des limites', x: 'Un tapis trop atteint, un lainage perdu : mieux vaut l’entendre avant de payer un soin qui ne le sauvera pas.' },
        { t: 'Nous nous adaptons aux horaires', x: 'Bureaux vides, retour du travail, samedi matin : le tarif annoncé ne change pas selon l’heure.' },
        { t: 'Nous restons discrets', x: 'Sur demande, le technicien vient dans un véhicule sans publicité. Vos voisins de palier n’ont rien à deviner.' },
        { t: 'Nous laissons une trace écrite', x: 'Espèce, pièces traitées, méthode, conseils : le document sert au syndic, au bailleur ou au responsable d’un local.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Issy-les-Moulineaux : ce qui aide, ce qui complique',
      faire: [
        'Noter la **hauteur** et la **pièce** de chaque observation.',
        'Prendre en photo les **cocons** du plafond avant de les toucher.',
        'Placer les **denrées douteuses** dans un sac noué, puis les évacuer.',
        'Regrouper les **lainages suspects** sous emballage fermé.',
        'Dégager le **bas des armoires** et le bord des tapis pour l’inspection.',
      ],
      eviter: [
        'Repeindre ou lessiver le plafond en croyant supprimer la **source**.',
        'Pulvériser un aérosol au-dessus des **aliments** ou de la literie.',
        'Déplacer les vêtements atteints dans la **chambre voisine**.',
        'Compter sur le **cèdre** ou les boules antimites pour gagner du temps.',
        'Remonter de la cave un **tapis** dont vous ignorez l’état.',
      ],
      note: 'La larve trouvée est velue et ne laisse aucun fil ? Notre dossier sur [l’anthrène des tapis et des lainages](/blog/anthrenes-origine-traitement) vous aidera à corriger le tir.',
    },
    tarifsIntro: 'À Issy-les-Moulineaux, une cuisine d’appartement, une penderie du Fort et une salle de pause ne demandent pas le même travail. Trois éléments font le prix : l’espèce, la surface à contrôler, la fragilité des textiles. Vous connaissez le prix du traitement avant le déplacement.',
    garantie: {
      titre: 'Un an de garantie contre le retour des mites, à chaque niveau de la pièce',
      paras: [
        'Après le traitement, gardez l’œil sur trois repères : le piège, l’angle du plafond, le bord du tapis. Un adulte isolé peut encore éclore d’un cocon ancien. Une nouvelle toile dans un paquet ou des crottes fraîches sur une laine sont, elles, un motif d’appel.',
        'Durant les douze mois qui suivent, nous réexaminons la situation et reprenons le traitement si besoin. De votre côté, les denrées restent dans des contenants fermés et les textiles sont lavés avant stockage. Un sac infesté rapporté plus tard constitue une nouvelle source : prévenez-nous, nous vous dirons franchement ce qu’il en est.',
      ],
    },
    pros: {
      titre: 'Mites et entreprises à Issy-les-Moulineaux : bureaux, cuisines, boutiques, hébergement',
      intro: 'Le quartier d’affaires du Val de Seine et les commerces du centre n’ont ni les mêmes horaires ni les mêmes stocks. Le devis est établi après repérage, et chaque traitement se termine par un écrit.',
      items: [
        { t: 'Sièges et bureaux', x: 'Salles de pause, distributeurs, vestiaires, moquettes de laine : nous repérons les points sensibles avec les services généraux et intervenons après le départ des équipes.' },
        { t: 'Restaurants et cantines', x: 'Le règlement (CE) n° 852/2004 encadre l’hygiène des denrées et la maîtrise des nuisibles. Nous contrôlons la réserve sèche, isolons les sacs douteux avec vous et traitons les fentes, loin des aliments.' },
        { t: 'Commerces du centre-ville', x: 'Épicerie, animalerie, boutique de prêt-à-porter : la rotation des stocks limite les foyers, les invendus au fond d’un rayon les entretiennent. Nous ciblons ces recoins.' },
        { t: 'Résidences hôtelières', x: 'Couvertures, rideaux et tapis passent de client en client. Une chambre suspecte est retirée du planning, examinée puis traitée avec une méthode adaptée à ses tissus.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites, ranger de bas en haut : cinq réflexes isséens',
      items: [
        { t: 'Tout en bas : libérer les plinthes', x: 'Laissez passer l’aspirateur derrière les meubles légers et retournez les tapis de temps à autre. La lumière et le mouvement dérangent les larves.' },
        { t: 'À hauteur de main : les denrées ouvertes', x: 'Ce que l’on voit se consomme. Gardez les paquets entamés, transvasés dans des bocaux clos, à l’endroit que vous ouvrez chaque jour.' },
        { t: 'En hauteur : rien de comestible', x: 'Au-dessus d’un four, préférez la vaisselle aux farines. Une étagère peu accessible et tiède convient trop bien à la pyrale.' },
        { t: 'Dans la penderie : propre ou sous housse', x: 'La transpiration attire les larves. Lavez ou faites nettoyer les lainages avant leur longue pause, puis fermez la housse jusqu’au bout.' },
        { t: 'À la cave : le strict nécessaire', x: 'Laine, plume et feutre y restent dans des emballages étanches. Un inventaire régulier évite d’y laisser vieillir un tapis infesté.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Issy-les-Moulineaux (92130) : quand appeler tout de suite',
      paras: [
        'Des chenilles qui tombent dans une cuisine en plein service, un tapis de valeur en train d’être rongé, un déménagement imminent avec une penderie infestée : ces **urgences** ne laissent pas le temps d’essayer trois recettes. Nous répondons sept jours sur sept, et le tarif reste le même le soir et le week-end.',
        'Composez le **07 68 07 72 19** ou envoyez vos images sur WhatsApp. Un **exterminateur** Certibiocide vous indique quoi enfermer, quoi laisser en place et combien coûtera l’intervention, avant de quitter Saint-Maurice pour Issy.',
      ],
    },
    mairieNote: 'L’hôtel de ville d’Issy-les-Moulineaux n’a pas à traiter les mites d’un appartement. Commencez par le **bailleur** si vous louez, par le **syndic** si la source est dans les parties communes. Un logement dont l’état général est dégradé peut en revanche être signalé au service communal chargé de l’hygiène.',
  },
}

export default fiche
