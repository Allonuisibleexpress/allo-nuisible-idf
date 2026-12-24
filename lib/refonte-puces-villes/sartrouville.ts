// Puces à Sartrouville : refonte des pages puces par ville (24/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/sartrouville.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78586', 'Sartrouville')
const WIKI_S = wiki('Sartrouville', 'ensemble pavillonnaire, Vieux-Pays, Plateau, bords de Seine, occupation du sol')
const INSEE = { label: 'Insee, dossier complet, Sartrouville (78586) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78586' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Sous la haie, contre la porte du garage, dans l’escalier du sous-sol, puis sur le canapé : une puce traverse une maison de Sartrouville par étapes, et presque jamais toute seule. Nous refaisons son chemin à l’envers, nous traitons chaque halte, et la maison redevient à vous.',
  societe: {
    titre: 'Société de désinsectisation à Sartrouville (78500) : suivre la puce du jardin jusqu’au salon',
    paras: [
      'Sartrouville possède le **plus vaste ensemble pavillonnaire des Yvelines**, d’après Wikipédia. L’Insee y dénombre **8 105 maisons**, plus d’un logement sur trois. Une maison, pour une puce, ce n’est pas un volume unique : c’est une suite de seuils. Dehors et dedans, garage et cuisine, sous-sol et couloir, tapis et coussin. À chaque seuil, il faut quelqu’un pour la porter, et ce quelqu’un a en général quatre pattes.',
      'Le premier réflexe consiste à soigner le chien ou le chat, et il est bon. Il reste pourtant incomplet, puisque **95 %** environ des puces d’un foyer atteint se trouvent dans l’habitat (Wikipédia, puce du chat). Notre **société de désinsectisation** s’occupe de cette part-là : les marches, la buanderie, le dessous du canapé, la niche s’il y en a une. Le vétérinaire garde la main sur l’animal.',
      'Nos techniciens, titulaires du **Certibiocide**, viennent de Saint-Maurice par l’A86, en semaine comme le week-end, en journée comme le soir. Ils connaissent aussi les autres visiteurs du sous-sol : voyez nos pages [souris à Sartrouville](/souris/sartrouville) et [dératisation à Sartrouville](/deratisation/sartrouville) si des crottes accompagnent les piqûres.',
    ],
  },
  chiffres: [
    { valeur: '8 105', texte: 'maisons à Sartrouville en 2023, soit 34,7 % des logements. Ce total ne dit pas combien ont un jardin, un sous-sol ou un animal ; il explique que nous commencions par poser la question.', source: INSEE },
    { valeur: '51,6 %', texte: 'des ménages de la ville vivent dans leur logement depuis dix ans ou plus. L’hypothèse de l’ancien occupant s’efface alors devant celle de l’animal, du jardin ou d’un objet rapporté.', source: INSEE },
    { valeur: '33 cm', texte: 'c’est la longueur d’un saut de puce, pour 18 cm de hauteur. De quoi passer d’un tapis à une jambe, pas de quoi traverser une pelouse sans aide.', source: WIKI_FLEA },
    { valeur: '25 œufs', texte: 'environ sont pondus chaque jour par une puce du chat installée sur son hôte. Ils glissent du pelage et tombent là où l’animal marche, se couche et saute.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Sartrouville : pavillons, Vieux-Pays, gare, quais et Plateau, un trajet différent à chaque adresse',
    intro: 'L’habitat individuel occupe près de cinq fois plus de sol que l’habitat collectif dans la commune (Wikipédia). Le jardin compte donc, mais il n’explique pas tout. Selon le secteur, la puce entre par une chatière, un ascenseur ou une cave ; voici comment nous adaptons la recherche.',
    zones: [
      {
        nom: 'La Plaine, les Dix-Arpents, la Vaudoire : la maison et sa parcelle',
        texte: 'Ces quartiers appartiennent au grand tissu pavillonnaire, avec les Richebourgs, la Croix-Blanche et l’Union. La parcelle dessine un circuit : portail, allée, garage, porte de service. Nous le parcourons dans les deux sens. Un gazon ras et exposé ne nous retient pas longtemps ; l’espace derrière l’abri, le pied de la haie et le dessous de la terrasse, si. À l’intérieur, le premier tapis foulé par l’animal nous intéresse plus que la pièce la plus sale.',
        photo: photoVille('sartrouville', 'pavillons-murets.jpg', 'Rue large bordée de pavillons derrière des murets crépis et des grilles grises, à Sartrouville', '**Pavillons, murets et portails** : le chat passe où il veut, et ses passagers franchissent les clôtures avec lui.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Colonel_Fabien_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Le Vieux-Pays, autour de l’église Saint-Martin',
        texte: 'C’est l’ancien village, avant que le centre ne glisse vers la voie ferrée. On y rencontre des maisons plus anciennes, des murs de pierre, des caves. L’Insee ne recense que **287** résidences principales achevées avant 1919 dans toute la ville : ce bâti-là est rare, et il se visite avec soin. Une cave au sol de terre, un cellier, une remise où l’on garde de vieux textiles peuvent abriter un chat ou un rongeur, donc leurs parasites. Nous les ouvrons avant de conclure que tout vient du salon.',
        photo: photoVille('sartrouville', 'presbytere.jpg', 'L’église Saint-Martin de Sartrouville et le presbytère voisin, maison haute aux volets gris sur un mur de pierre', 'L’**église Saint-Martin et le presbytère**, au cœur du Vieux-Pays : dans un bâti ancien, cave et remise font partie de la visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Martin_%26_Presbyt%C3%A8re_-_Sartrouville_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'La gare, la place des Fusillés, l’avenue Maurice-Berteaux',
        texte: 'Le centre moderne s’est formé face à la gare, avec des commerces, des immeubles anciens en brique et des résidences récentes. Plus de haie ici : la puce voyage dans un panier de transport, sur un chien qui rend visite, dans un canapé d’occasion monté par l’escalier. L’appartement se traite en entier, entrée comprise, et la question du précédent occupant reprend toute sa place. Si le logement surplombe une réserve ou une cour, nous cherchons aussi un passage de rongeurs.',
        photo: photoVille('sartrouville', 'immeubles-brique.jpg', 'Rangée d’immeubles anciens en brique aux volets mauves, le long d’une avenue commerçante, à Sartrouville', '**Immeubles de brique en centre-ville** : sans jardin, le trajet de la puce commence sur le palier ou dans un meuble rapporté.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_R%C3%A9publique_-_Sartrouville_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les quais, trois kilomètres le long de la Seine',
        texte: 'La ville longe la rive droite sur environ trois kilomètres, et l’on y promène son chien. L’herbe haute, fraîche et ombragée d’une berge convient mieux aux jeunes puces qu’une piste cyclable au soleil. Le retour compte plus que la balade : un coup de brosse avant la porte, une serviette lavable, un regard sur le ventre et la base de la queue. Dans une maison proche de l’eau, un sous-sol visité par des rats ajoute une source possible, à traiter pour elle-même.',
        photo: photoVille('sartrouville', 'quai-piste.jpg', 'Le quai de Seine à Sartrouville avec sa piste cyclable, la berge plantée à gauche et des villas à droite', 'Le **quai de Seine** : c’est au retour, sur le paillasson, que se joue la suite de la promenade.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_de_Seine_avec_piste_cyclable_%C3%A0_Sartrouville.jpg'),
      },
      {
        nom: 'Le Plateau : les Indes, la Marinière, les Trembleaux',
        texte: 'Le Plateau, qui comprend aussi les Champs-Thiboux et les Quatre-Chemins, réunit des pavillons et plusieurs groupes d’immeubles, HLM ou privés. En étage, un appartement piqué se traite sans attendre que tout le bâtiment le soit ; les parties communes et les caves, elles, se décident avec le bailleur ou le syndic. Dans un même palier, le chat d’une famille peut passer chez l’autre : nous demandons donc qui garde l’animal de qui pendant les congés.',
        photo: photoVille('sartrouville', 'haie-pavillons.jpg', 'Rue de pavillons blancs avec une haie épaisse sur le trottoir et un immeuble au fond, à Sartrouville', '**Pavillon, haie, immeuble** dans une même rue sartrouvilloise : deux logements, deux pistes, un traitement adapté à chacun.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Colonel_Fabien_-_Sartrouville_(FR78)_-_2025-07-14_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Sartrouville : quatre images pour savoir à quelle étape vous en êtes',
    intro: 'Un œuf perdu dans l’allée ne devient pas forcément une invasion. Ce que vous trouvez, et l’endroit où vous le trouvez, indique si la puce passe encore ou si elle est déjà installée. Prenez une photo avec une pièce de monnaie à côté : l’échelle évite les méprises.',
    items: [
      {
        nom: 'Adulte : elle est montée à bord',
        texte: 'Brune, dépourvue d’ailes, haute et étroite, elle ne dépasse pas **3 mm**. Sur un chat comme sur un chien, il s’agit neuf fois sur dix au moins de Ctenocephalides felis, la puce du chat. Dans une maison à jardin, le meilleur poste d’observation est le peigne : passez-le sur le dos de l’animal, puis tapotez-le sur un papier humide. Des grains noirs qui rougissent en fondant signalent des déjections de puces, donc une présence récente.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : à Sartrouville comme partout, elle préfère voyager sur un pelage que sauter à travers la pelouse.' },
      },
      {
        nom: 'Larve : elle s’est établie',
        texte: 'Longue de quelques millimètres, blanchâtre, elle rampe et se cache. En voir sous le coussin du chien ou dans la moquette de l’escalier signifie que des œufs sont tombés là et que l’endroit leur a plu. Un sol de sous-sol frais, un peu poussiéreux, avec une vieille couverture, lui convient très bien. L’aspirateur en enlève au mieux un quart environ dans une moquette, d’où le recours à un traitement qui interrompt sa croissance.',
        photo: { ...PH_LARVE, legende: 'La **larve** : dans un pavillon sartrouvillois, cherchez-la là où l’animal dort l’après-midi, pas là où il court.' },
      },
      {
        nom: 'Cocon : elle prépare la suite',
        texte: 'La larve mûre s’emballe dans une soie collante qui se couvre de saletés. Bas de mur, joint de carrelage, fissure de marche : le cocon tient bon quand on balaie. La puce qui s’y trouve sort lorsqu’un passage annonce un hôte. Une buanderie où l’on ne descend qu’une fois par semaine peut donc paraître calme, puis piquer d’un coup la personne qui vient étendre le linge.',
        photo: { ...PH_COCONS, legende: 'Des **cocons au pied d’un mur** : passez la lampe sur les plinthes du sous-sol et de l’escalier, pas seulement dans les chambres.' },
      },
      {
        nom: 'Piqûre : vous êtes devenu l’étape suivante',
        texte: 'La puce préfère l’animal, mais une jambe à portée fait l’affaire. Les boutons rouges se groupent sur la cheville, à la limite de la chaussette. Sur les avant-bras, ils accusent plutôt le canapé partagé avec le chat. Un enfant qui joue par terre peut être touché ailleurs. Si la peau s’enflamme ou si la réaction s’étend, prenez conseil auprès d’un pharmacien ou d’un médecin ; nous n’avons d’avis que sur les murs et les sols.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres au bas des jambes** : demandez-vous d’où vous veniez, du sous-sol, du jardin ou du canapé.' },
      },
    ],
  },
  local: {
    titre: 'Du fond du jardin au canapé : le trajet d’une puce dans une maison de Sartrouville',
    paras: [
      '**Halte 1, l’ombre du dehors.** Tout commence loin des regards : sous un abri, derrière un tas de bois, au pied d’une haie épaisse. Un chat du quartier y fait la sieste, un hérisson y passe, un rongeur y niche. Des œufs tombent. À l’ombre et à l’humidité, quelques-uns arrivent au bout du cycle ; en plein soleil, les jeunes puces se dessèchent (NPIC). Le jardin n’est donc pas à traiter d’un bloc. Il est à lire, recoin par recoin.',
      '**Halte 2, la porte de service.** Le chien de la maison va renifler ce coin, bien sûr. Il rentre par le garage ou la cuisine, s’ébroue, boit, s’allonge sur le carrelage frais. Rien ne se voit encore. À ce moment, un antiparasitaire à jour, prescrit par le vétérinaire, arrête l’histoire. Sans lui, une femelle nourrie commence à pondre, et le paillasson, la gamelle, la caisse à chaussures reçoivent les premiers œufs.',
      '**Halte 3, le sous-sol et l’escalier.** Quand la maison en a un, le sous-sol réunit ce qu’il faut : fraîcheur, poussière, panier d’été, passages rares. Les larves y prennent leur temps. L’escalier, avec ses nez de marche et sa bande de moquette, fait office de tapis roulant : chaque montée de l’animal dépose des œufs un peu plus haut. C’est l’endroit que l’on oublie de nommer au téléphone, et celui où nous nous arrêtons le plus longtemps.',
      '**Halte 4, le canapé.** Chaleur, textile, animal endormi, jambes humaines : la dernière étape offre tout à la fois. C’est là que l’on remarque enfin les puces, et là que l’on applique, par erreur, tous ses efforts. Nettoyer le seul canapé laisse intactes les trois haltes précédentes. L’article [l’essentiel à savoir sur les puces](/blog/puces-tout-savoir) explique ce décalage entre l’endroit où l’on est piqué et celui où l’insecte se développe.',
      '**Et sans animal ?** Le trajet existe encore, avec d’autres porteurs : souris du vide sanitaire, chat errant logé sous la terrasse, fauteuil chiné, visite d’un ami et de son chien. Avec **58,0 %** de ménages propriétaires et une ancienneté moyenne de 15,4 ans dans le logement (Insee), l’occupant précédent appartient déjà, pour bien des Sartrouvillois, à une époque lointaine. On cherche alors une arrivée récente plutôt qu’un héritage.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Sartrouville (78500) : quatre passages obligés dans une maison',
    etapes: [
      { t: 'Dessiner le parcours de l’animal', x: 'Un croquis au dos d’une enveloppe suffit : portes, escalier, couchages, coin préféré du jardin. Envoyez-le en photo avec une image de l’insecte. Le devis est gratuit ; il est établi sur mesure pour un pavillon, et part de **120 € TTC** pour un appartement. Les éléments pris en compte sont décrits dans [nos prix pour les puces](/tarifs/puces).' },
      { t: 'Inspecter dehors, puis en bas, puis en haut', x: 'Nous commençons par l’abri, la niche et le dessous de terrasse, poursuivons par garage, buanderie et vide sanitaire accessible, et finissons par les pièces de vie. Cet ordre montre où les indices se raréfient, et donc jusqu’où traiter. Traces de rongeurs, nid abandonné et textiles oubliés sont notés au passage.' },
      { t: 'Traiter les haltes, pas l’air', x: 'Un produit professionnel à **régulateur de croissance** est déposé sur les sols, les marches, les bas de murs et les tapis. La vapeur sèche prend en charge canapé, fauteuils et coussins. À l’extérieur, si un recoin ombragé est en cause, le nettoyage et le retrait du vieux couchage passent avant tout produit ; nous vous disons ce qui se justifie, et ce qui ne servirait à rien.' },
      { t: 'Tenir la maison pendant quinze jours', x: 'De nouvelles puces quittent leur cocon durant deux semaines environ après un traitement de ce type. Aspirez l’escalier, le tour du canapé et l’entrée chaque jour, au moins un jour sur deux, et jetez le sac dans le bac extérieur. Descendez aussi au sous-sol : une pièce où personne ne va garde ses cocons fermés plus longtemps.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Sartrouville (78500) : cinq trajets types, du dehors au dedans',
    cas: [
      { t: 'Le panier d’été resté au sous-sol', x: 'Tout l’été, le chien fait la sieste en bas, au frais. En octobre, il remonte au salon et le panier reste. Quelques semaines plus tard, la personne qui descend relever le compteur remonte avec les mollets piqués. Dans ce trajet type, nous jetons ou lavons le couchage, puis nous traitons sous-sol, escalier et salon dans la même séance.' },
      { t: 'La chatte du voisin sous la terrasse', x: 'Elle n’appartient à personne dans la maison, mais elle dort chaque nuit à cinquante centimètres de la baie vitrée. Les enfants jouent pieds nus sur les lames. Nous vérifions l’intérieur, retirons les chiffons coincés dessous et conseillons d’en parler au voisin, dont l’animal a besoin d’un vétérinaire. L’accès se ferme une fois que la chatte ne s’y trouve plus.' },
      { t: 'Le canapé acheté sur annonce, près de la gare', x: 'Quatrième étage, ni chien ni chat. Le canapé vient d’un foyer avec deux chats et les piqûres suivent de peu la livraison. Le trajet, cette fois, tient en un ascenseur. Nous traitons l’assise en profondeur, le tapis dessous, les plinthes derrière, puis les autres pièces du logement.' },
      { t: 'Les souris de l’hiver, les puces du printemps', x: 'Des grattements dans le doublage du garage, puis des pièges posés par la famille, puis plus un bruit. Et des piqûres. Quand un rongeur disparaît, ses parasites cherchent un remplaçant. Nous cherchons le nid, nous l’enlevons, nous traitons le local et la pièce mitoyenne, et nous bouchons le passage pour que l’épisode ne se répète pas.' },
      { t: 'Deux maisons, un seul chat', x: 'Il mange à droite, dort à gauche, et chaque foyer croit que l’autre s’en occupe. Les puces, elles, profitent des deux adresses. Le bon scénario : un propriétaire désigné, une visite chez le vétérinaire, et deux traitements programmés à peu d’intervalle. Sans accord, la maison traitée reste exposée à celle qui ne l’est pas.' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon, HLM, copropriété à Sartrouville : qui règle la facture d’un traitement anti-puces ?',
    paras: [
      'À Sartrouville, **12 738** ménages sont propriétaires de leur logement (Insee). Pour eux, la réponse est directe : la maison, son sous-sol et son jardin sont à leur charge. Vérifiez tout de même votre contrat d’assurance habitation ou d’assistance, sans trop en attendre : les conditions varient et seul l’assureur peut vous dire ce qui est prévu.',
      'Les **8 951** ménages locataires, dont 4 577 en logement HLM loué vide, sont protégés par un principe clair : la loi du 6 juillet 1989, article 6, impose la remise d’un logement décent et exempt d’infestation de nuisibles ou de parasites. Des piqûres dès l’entrée dans les lieux se déclarent par écrit au bailleur, public ou privé, photos jointes. Si votre animal est en cause après des années de présence, la dépense vous incombe en principe.',
      'Entre ces deux situations se trouvent la cave, le hall et le local commun. Le syndic ou le bailleur y décide de l’intervention, et la désinsectisation peut ensuite apparaître dans les charges récupérables. Une maison louée avec jardin appelle une précision : relisez le bail sur l’entretien des extérieurs, et gardez une trace écrite de tout signalement. L’ADIL aide gratuitement à démêler un désaccord ; notre article [qui paie quoi en cas de nuisibles](/blog/nuisibles-location-copropriete-qui-paie) prépare l’échange.',
    ],
  },
  faq: [
    { q: 'Comment une puce passe-t-elle de mon jardin à mon salon ?', a: 'Portée par un animal, le vôtre ou celui d’un voisin. Elle saute à une trentaine de centimètres, pas à travers une allée. Une fois nourrie, elle pond dans le pelage, et les œufs tombent au fil des déplacements : cuisine, escalier, tapis, coussin.' },
    { q: 'Faut-il traiter toute la pelouse d’un pavillon de Sartrouville ?', a: 'Non. L’herbe courte et ensoleillée est peu favorable aux jeunes puces. Mieux vaut repérer les deux ou trois endroits frais où un animal se couche, retirer les vieux textiles, dégager les feuilles et laisser entrer la lumière. Le produit, lui, se réserve d’abord à l’intérieur.' },
    { q: 'Mon sous-sol pique mais pas le reste de la maison : pourquoi ?', a: 'Un animal y a sans doute dormi, ou un rongeur y a logé. La fraîcheur aide les puces en cocon à patienter jusqu’à votre passage. Ne remontez ni linge ni cartons sans les avoir contrôlés, fermez la porte et faites traiter le sous-sol avec l’escalier.' },
    { q: 'Le vide sanitaire peut-il abriter des puces ?', a: 'Oui, si des rongeurs ou un chat y ont fait leur nid. Le vide sanitaire en lui-même n’attire pas les puces. Nous regardons les grilles, les trappes et les traces de passage. Si un accès est ouvert, il faut le fermer après avoir vérifié qu’aucun animal ne s’y trouve.' },
    { q: 'Quel tarif pour une maison avec sous-sol à Sartrouville ?', a: 'Il est établi sur devis gratuit, car deux maisons de même surface peuvent demander des traitements très différents. Pour un appartement, comptez **120 € TTC** au minimum. Une photo de chaque niveau et du coin de l’animal nous permet de chiffrer sans nous déplacer.' },
    { q: 'La niche du chien doit-elle être traitée ?', a: 'Elle doit d’abord être vidée et nettoyée : paille ou couverture retirée, parois brossées, linge lavé à 60 °C ou jeté. Montrez-la au technicien, qui décidera de la suite selon le matériau et l’usage. Le chien n’y retourne qu’une fois soigné et l’abri sec.' },
    { q: 'Des poules ou des lapins au jardin changent-ils quelque chose ?', a: 'Ils obligent surtout à nous prévenir. Aucun produit ne s’applique près d’eux sans précaution, et leur santé relève du vétérinaire. Un clapier ou un poulailler attire parfois des rongeurs par la nourriture : gardez les grains dans un bac fermé et signalez-nous tout passage suspect.' },
    { q: 'Après une promenade sur les quais de Seine, comment vérifier mon chien ?', a: 'Brossez-le avant de rentrer, au-dessus d’un drap clair. Écartez le poil au ventre, à l’aine et à la base de la queue. Si vous voyez courir un insecte brun, isolez l’animal sur un sol lisse, aspirez l’entrée et contactez votre vétérinaire.' },
    { q: 'Nous vivons au Plateau, au cinquième étage : le jardin n’y est pour rien, alors quoi ?', a: 'Un animal du palier, une garde pendant les vacances, un meuble récupéré ou le passé récent de l’appartement. Dressez la liste de ce qui est entré depuis deux mois. Si plusieurs logements sont touchés, prévenez le bailleur : l’enquête doit alors porter sur les parties communes.' },
    { q: 'Mon chat passe par la chatière chaque nuit : dois-je la condamner ?', a: 'Pas nécessairement. Protégé par son vétérinaire et suivi sans interruption, il peut garder ses habitudes. Pendant les deux semaines après notre traitement, il est tout de même prudent de limiter ses sorties, pour ne pas mélanger les puces qui finissent d’éclore et celles qu’il rapporterait.' },
    { q: 'Peut-on avoir une intervention en urgence un samedi à Sartrouville ?', a: 'Oui, le week-end fait partie de nos jours de travail, de même que les soirées. Expliquez ce qui rend la situation pressante : bébé qui rampe, garde d’enfants à domicile, fête de famille le lendemain. Nous vous proposons un créneau et une préparation réaliste.' },
    { q: 'Dois-je vider tout le garage avant votre venue ?', a: 'Non. Dégagez le passage le long des murs et le coin où l’animal s’installe. Les étagères hautes, l’outillage et les cartons posés en hauteur n’intéressent guère les larves. Montrez-nous en revanche les tapis roulés, les coussins de jardin et les sacs de vêtements posés au sol.' },
    { q: 'Que faire des coussins de jardin et du salon d’extérieur ?', a: 'Aspirez-les, lavez les housses à la température permise par l’étiquette et rangez-les en hauteur, au sec. Un coussin oublié sous un auvent devient vite un lit pour chat errant. S’il est moisi ou déchiré, un sac fermé et la déchetterie sont la solution la plus simple.' },
    { q: 'Une poudre ou un fumigène du commerce peut-il traiter le sous-sol ?', a: 'Ne comptez pas dessus. Les fumigènes sont déconseillés contre les puces par l’université du Kentucky, et une poudre répandue sans repérage n’atteint pas ce qui se cache sous le nez des marches. Vous y perdriez du temps, avec un sol à nettoyer avant notre passage.' },
    { q: 'Au bout de combien de temps serons-nous tranquilles ?', a: 'Comptez environ deux semaines pour les sorties de cocons, avec des apparitions de plus en plus rares ensuite. Si la maison pique encore après un mois, il se peut qu’une source recharge le sol, au jardin ou ailleurs. C’est le moment de nous rappeler, la garantie d’un an est là pour cela.' },
    { q: 'Mon bébé joue par terre : quand peut-il retourner sur le tapis ?', a: 'Quand le technicien vous le dit, une fois les surfaces sèches et la pièce aérée. Lavez avant cela le tapis d’éveil et les jouets de sol. En attendant, un parc posé dans une pièce non concernée permet de tenir. Parlez-nous de votre enfant dès le premier appel.' },
    { q: 'Les puces peuvent-elles rendre mon chien ou mon chat malade ?', a: 'Elles provoquent des démangeaisons et peuvent transmettre un ténia, Dipylidium caninum, quand l’animal avale une puce en se mordillant. Le passage à l’enfant reste rare. Le vétérinaire sait quoi vérifier et quoi prescrire ; de notre côté, nous retirons la source au sol.' },
    { q: 'J’ai un doute entre puces et punaises de lit : que regarder ?', a: 'Le lieu et l’heure. Des chevilles piquées au retour du garage évoquent la puce ; des lignes de boutons au réveil et des taches sombres sur le matelas appellent un contrôle de la literie. Dans le second cas, consultez [punaises de lit à Sartrouville](/punaises-de-lit/sartrouville).' },
    { q: 'Votre exterminateur peut-il passer inaperçu dans une rue pavillonnaire ?', a: 'Oui, demandez le véhicule discret en réservant. Notre **exterminateur** entre comme un artisan ordinaire, s’équipe à l’intérieur et repart avec son matériel. Vous recevez l’attestation, et personne d’autre ; à vous de juger s’il est utile d’avertir le voisin dont le chat vient dormir chez vous.' },
    { q: 'Intervenez-vous contre les puces dans les communes voisines de Sartrouville ?', a: 'Oui, à commencer par [Houilles](/puces/houilles), qui touche la ville au sud-est. Côté [Val-d’Oise](/puces/val-d-oise), limitrophe au nord et à l’est, et dans tout le reste des [Yvelines](/puces/yvelines), la méthode est la même, adaptée au logement.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_S, INSEE, WIKI_FELIS, WIKI_FLEA, NPIC_PUCES, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Sartrouville : le trajet, le traitement, le prix',
      points: [
        '**Départ** : un coin frais du jardin, un animal de passage, un rongeur, un meuble d’occasion.',
        '**Transport** : le chien ou le chat, que le vétérinaire doit protéger sur la durée.',
        '**Haltes** : porte de service, sous-sol, escalier, puis canapé, à traiter ensemble.',
        '**Moyens** : produit professionnel à régulateur de croissance, vapeur sèche, aspiration, linge à 60 °C.',
        '**Prix** : maison sur devis gratuit, appartement dès 120 € TTC.',
        '**Délai d’extinction** : quelques puces tardives pendant environ deux semaines, c’est attendu.',
        '**Suivi** : un an de garantie, attestation, et contact direct en cas d’urgence.',
      ],
    },
    barometre: 'Les données locales sont celles du recensement de l’Insee ; la longueur du saut, la ponte et la répartition des stades viennent des références placées en bas de page. Pour voir ces étapes dans l’ordre, ouvrez [de l’œuf à l’adulte : le cycle de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Notre page [traitement professionnel des puces](/services/puces) décrit la prestation dans toute l’Île-de-France. Vous avez trouvé un insecte au sous-sol sans savoir lequel ? Commencez par [mettre un nom dessus](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Sartrouville : couper la route à chaque étage',
      intro: 'Traiter seulement la pièce où l’on se gratte revient à fermer la dernière porte d’un couloir. Nos méthodes se répartissent le long du chemin, de l’abri de jardin au dossier du canapé.',
      items: [
        { t: 'Au dehors, assainir avant de traiter', x: 'Retirer le vieux tapis de la niche, dégager les feuilles, ouvrir à la lumière : ces gestes privent les larves de leur coin frais. Un traitement extérieur ne se décide qu’au vu d’un foyer repéré.' },
        { t: 'Au sous-sol, insister sur les bords', x: 'Pied des murs, dessous d’établi, marches brutes : le produit à régulateur de croissance s’y applique en bande, après dépoussiérage. Une dalle encombrée se traite par zones, en déplaçant ce qui peut l’être.' },
        { t: 'Dans l’escalier, ne sauter aucune marche', x: 'Le nez, la contremarche, l’angle du limon : un embout fin d’abord, le traitement ensuite. Une bande de moquette collée retient les œufs, elle mérite deux passages d’aspirateur croisés.' },
        { t: 'Dans le salon, la vapeur sèche', x: 'Coussins retournés, dessous de l’assise ouvert, plis brossés. La chaleur agit sur ce qu’elle touche ; le traitement du sol autour du meuble prend le relais.' },
        { t: 'Avec l’animal, un calendrier commun', x: 'Il revient soigné dans une maison traitée. Dans l’autre sens, il ramasse les puces du sol dès le premier soir. Donnez-nous la date du vétérinaire, nous plaçons la nôtre à côté.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui sait lire une maison de Sartrouville',
      items: [
        { t: 'Du portail au grenier', x: 'Nous ne limitons pas la visite à la pièce où l’on se fait piquer. L’inspection suit l’animal, avec vous comme guide.' },
        { t: 'Un devis qui détaille', x: 'Vous savez quels niveaux seront traités, quelle préparation prévoir et à quel prix avant de fixer le rendez-vous. Le chiffrage est gratuit.' },
        { t: 'Un avis franc sur le jardin', x: 'Si l’extérieur n’a pas besoin de produit, nous vous le disons. Un coup de râteau vaut parfois mieux qu’une pulvérisation.' },
        { t: 'Les rongeurs, aussi', x: 'La même équipe traite rats et souris. Quand ils sont la source des puces, vous n’avez pas à chercher un second prestataire.' },
        { t: 'Des techniciens certifiés', x: 'Nos techniciens détiennent le Certibiocide et vous expliquent les consignes pour les enfants, les animaux et l’aquarium.' },
        { t: 'Une année couverte', x: 'La garantie d’un an laisse passer un été et un hiver, donc toutes les habitudes de l’animal, avant de tourner la page.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Sartrouville : préparer maison, sous-sol et abords',
      faire: [
        'Aspirer dans l’ordre du trajet : **entrée, sous-sol, escalier, salon**, et finir par le sac, jeté dehors.',
        'Ramasser au jardin les **vieux coussins, tapis et chiffons** laissés à l’ombre.',
        'Laver à **60 °C** couvertures, housses de panier et serviettes du chien.',
        'Ouvrir l’accès aux **trappes, celliers et locaux techniques** que nous devrons voir.',
        'Réserver une **place au calme** pour l’animal, hors de la maison, et le faire soigner par le vétérinaire.',
      ],
      eviter: [
        'Remonter le **panier du sous-sol** au salon pour surveiller le chien.',
        'Boucher une **grille ou une trappe** sans savoir si un animal est derrière.',
        'Répandre une **poudre** du commerce sur les marches ou dans la niche.',
        'Arroser la **pelouse entière** d’insecticide, au détriment des autres insectes du jardin.',
        'Prêter au voisin votre **aspirateur** avec son sac encore plein.',
      ],
      note: 'Vous partez quelques jours juste avant le rendez-vous ? Prévenez-nous : une maison restée calme réclame une petite marche dans toutes les pièces avant le traitement, afin de réveiller les cocons. Le [guide du retour de vacances](/blog/puces-retour-de-vacances-logement-vide) en dit plus.',
    },
    tarifsIntro: 'Pour une maison, le chiffrage regarde le nombre de niveaux, la présence d’un sous-sol, les textiles et les abords où l’animal se couche. Pour un appartement, il démarre plus simplement. Dans les deux cas, le devis est gratuit et précède toute décision.',
    garantie: {
      titre: 'Si les puces reviennent à Sartrouville : reprendre la piste avec la garantie',
      paras: [
        'Une puce vue au bout de huit jours sort plus probablement d’un cocon que du jardin. L’université de Californie évoque environ deux semaines d’émergences après un traitement avec régulateur de croissance. Tenez le rythme d’aspiration, descendez régulièrement au sous-sol, et notez l’étage où vous voyez encore quelque chose.',
        'Si l’activité dure **plus de quatre semaines**, nous revenons au titre de la garantie d’un an et nous reprenons le trajet : chatière ouverte, niche oubliée, voisin non prévenu, rongeur encore là. Un nouveau traitement est réalisé si besoin, à l’endroit où la chaîne n’a pas été coupée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et entreprises de Sartrouville : les puces en dehors du pavillon',
      intro: 'La ville compte **15 106 appartements** (Insee), des commerces en centre-ville et des zones d’activité au nord. Un devis distinct est établi pour chaque site.',
      items: [
        { t: 'Bailleurs et gérances', x: 'Un même palier touché deux fois appelle une vue d’ensemble : logements concernés, caves, local commun. Nous vous remettons une attestation par intervention pour suivre l’historique.' },
        { t: 'Syndics de résidence', x: 'Chat installé en sous-sol, rongeurs au local à poubelles : nous traitons la source et les surfaces proches, et nous indiquons les gestes à afficher pour les habitants.' },
        { t: 'Bureaux et locaux d’activité', x: 'Un atelier avec un chien de garde ou un bureau moquetté se traite en dehors des heures de présence. Le retour du personnel suit la consigne donnée par le technicien.' },
        { t: 'Commerces et restaurants', x: 'La réserve est inspectée pour les rongeurs, la salle pour les textiles. Une attestation reste à votre disposition pour vos dossiers d’hygiène.' },
      ],
    },
    prevention: {
      titre: 'Une maison de Sartrouville sans puces : fermer la route pour de bon',
      items: [
        { t: 'Au jardin, de la lumière', x: 'Taillez le bas des haies, surélevez le tas de bois, ramassez les feuilles sous la terrasse. Un coin sec et clair n’intéresse ni les larves, ni le chat errant.' },
        { t: 'À la porte, une zone tampon', x: 'Un tapis lavable, une brosse accrochée, une serviette dédiée. Deux minutes au retour de promenade remplacent des heures de ménage.' },
        { t: 'Au sous-sol, du rangement', x: 'Textiles en caisses fermées, sol dégagé, grilles d’aération intactes. Passez l’aspirateur en bas une fois par mois, même si personne n’y vit.' },
        { t: 'Sur le canapé, une housse', x: 'Un plaid réservé à l’animal, lavé à 60 °C chaque semaine, protège l’assise bien mieux qu’une interdiction que personne ne respecte.' },
        { t: 'Avec le vétérinaire, un rythme', x: 'Notez au calendrier la date du prochain soin. C’est le barrage le plus en amont : la puce qui ne survit pas sur le pelage ne monte pas l’escalier.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Sartrouville (78500) : isoler, appeler, traiter',
      paras: [
        'Quand toute la famille se gratte, réduisez le terrain. Fermez la porte du sous-sol, retirez l’animal du canapé sans l’enfermer dans une chambre, aspirez l’escalier et les abords des lits. Changez de chaussettes avant de monter vous coucher. Une réaction cutanée importante ou une fièvre relève d’un médecin, sans attendre notre venue.',
        'Ensuite, un message WhatsApp avec le croquis de la maison ou un appel au **07 68 07 72 19** : nous vous donnons un prix et un rendez-vous, tous les jours de la semaine. L’**exterminateur de puces** traite les haltes l’une après l’autre et vous laisse un plan simple pour la quinzaine : où aspirer, quand laver, quoi surveiller.',
      ],
    },
    mairieNote: 'Rats sur une berge, chat errant dans un square : la mairie de Sartrouville peut être prévenue pour l’espace public. Dans un immeuble, le bailleur ou le syndic passe avant elle. Dans votre jardin, la décision vous appartient, et un voisin averti vaut mieux qu’un voisin fâché.',
  },
}

export default fiche
