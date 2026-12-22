// Puces à La Queue-en-Brie : page refondue sur le modèle de Créteil (22/12/2026).
// Faits sur la ville : infos.py (Insee : 12 241 habitants, 9,39 km², 1 304 hab/km²) et dossier sourcé
// maquettes/outils/derat-blocs/dossiers/la-queue-en-brie.txt (article Wikipédia : situation, Morbras, quartiers, vieux-village,
// lavoirs, Hermitage, zones d’activités, bus ; Insee, recensement 2023 : 65 % de maisons, 33,6 % d’appartements, 54,6 % des résidences
// principales achevées entre 1971 et 1990, 66,4 % de propriétaires occupants, 23,8 % de HLM ; forêt de Notre-Dame : 390 ha).
// Limitrophes (article de la commune) : Chennevières-sur-Marne, Le Plessis-Trévise, Pontault-Combault, Ormesson-sur-Marne, Noiseau,
// Sucy-en-Brie, Santeny (toutes avec page puces) et Lésigny (sans page puces).
// Écartés : 68 % de propriétaires (« référence nécessaire » dans l’article, contredit par l’Insee 2023), siècles et dates absents des
// extraits, date du château des Marmousets (discutée), donjon, personnalités, revenus, centre hospitalier, noms des écoles.
// Photos : la sente du Collège sert aussi à la page chenilles, le lavoir de la Pierre Lais et le portail de l’Hermitage à la page souris.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94060', 'La Queue-en-Brie')
const WIKI = wiki('La Queue-en-Brie', 'situation, voisines, Morbras, quartiers, vieux-village, lavoirs, domaine de l’Hermitage, zones d’activités')
const WIKI_FORET = wiki('Forêt de Notre-Dame', '390 hectares sur la commune, chênes et bouleaux')
const INSEE = { label: 'Insee, dossier complet de La Queue-en-Brie (94060), recensement 2023 : logements', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94060' }

const fiche: RefontePun = {
  maj: '2026-12-22',
  accroche: 'Le chien a couru dans la forêt de Notre-Dame, le chat a passé l’après-midi au fond du garage, et ce soir ce sont vos chevilles qui démangent. À La Queue-en-Brie, ville de pavillons posée entre un ruisseau et un grand bois, les puces arrivent par le jardin et s’installent dans les tapis. Notre traitement remonte ce trajet, de la moquette jusqu’à la porte du sous-sol.',
  societe: {
    titre: 'Société de désinsectisation à La Queue-en-Brie (94510) : les puces entre pavillons, ruisseau et forêt',
    paras: [
      'La Queue-en-Brie est la commune la plus orientale du Val-de-Marne : **12 241 Caudaciens** y vivent sur **9,39 km²** (Insee), et une bonne part de ce territoire est boisée. Les maisons y forment **65 %** des logements. Chacune possède en général un bout de terrain, un garage, parfois un sous-sol : trois sas par lesquels un chat, un chien ou un mulot fait entrer ses puces. Une fois dedans, elles n’ont plus besoin du jardin.',
      'Le piège, c’est de ne regarder que l’animal. Les données publiées sur la puce du chat donnent la mesure : **95 %** de l’effectif occupe la maison (œufs, larves, cocons), **5 %** la fourrure. Une pipette bien choisie protège donc le compagnon, sans vider le tapis où grandit la génération suivante. Notre **société de désinsectisation** prend en charge ce second chantier, celui des planchers, des moquettes et des coussins.',
      'Nos applicateurs titulaires du **Certibiocide** viennent de **Saint-Maurice**, dans le même département, tous les jours de la semaine et aussi en soirée. Vous entendez gratter dans une cloison ou au plafond ? Lisez également [souris à La Queue-en-Brie](/souris/la-queue-en-brie) et [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie). Des marques au réveil sur les bras ou la nuque font plutôt songer aux [punaises de lit à La Queue-en-Brie](/punaises-de-lit/la-queue-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '65 %', texte: 'des 4 631 logements caudaciens sont des maisons (Insee, 2023). Jardin, garage et sous-sol y multiplient les portes d’entrée, mais aussi les endroits où l’animal fait sa sieste.', source: INSEE },
    { valeur: '390 ha', texte: 'de la forêt de Notre-Dame s’étendent sur la commune, d’après Wikipédia. Sous les chênes et les bouleaux circule une faune capable de céder quelques puces au chien qui la croise.', source: WIKI_FORET },
    { valeur: '35 %', texte: 'des puces d’une maison infestée en sont au stade de larve : elles vivent au sol, fuient le jour et ne piquent personne, ce qui les rend faciles à oublier.', source: WIKI_FLEA },
    { valeur: '12 à 174 jours', texte: 'séparent l’œuf de l’adulte, selon la chaleur et l’humidité de la pièce. Un salon chauffé raccourcit l’attente, un garage froid la rallonge.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à La Queue-en-Brie : cinq secteurs, cinq façons d’entrer dans la maison',
    intro: 'La ville a grandi en rattachant peu à peu à son **vieux-village** les lieux-dits qui l’entouraient, explique Wikipédia. Cette histoire se lit encore dans les rues : bâti briard, anciens domaines, lotissements, résidences, puis les arbres. Une puce ne s’introduit pas de la même manière dans chacun de ces décors.',
    zones: [
      {
        nom: 'Le vieux-village, autour de Saint-Nicolas',
        texte: 'Murs de moellons, tour carrée, toit de tuiles : l’**église Saint-Nicolas** donne le ton du centre historique, au sud de la commune, que Wikipédia décrit comme un village de type briard. Le **Morbras** y passe, et un lavoir couvert d’une toiture en 1843 se tient encore sur son cours. Dans une maison de cet âge, les lames de plancher se sont écartées, les marches ont du jeu, le sol de la cave reste frais. Les larves y trouvent la nuit permanente et les poussières dont elles se nourrissent. Notre technicien y travaille à genoux, lampe en main, joint après joint.',
        photo: photoVille('la-queue-en-brie', 'eglise-saint-nicolas.jpg', 'L’église Saint-Nicolas de La Queue-en-Brie, murs de moellons et tour carrée à horloge', 'L’**église Saint-Nicolas**, repère du vieux-village : dans les maisons anciennes d’alentour, les puces profitent du moindre écart entre deux lames de plancher.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Nicolas_Queue_Brie_3.jpg'),
      },
      {
        nom: 'La Pierre Lais et son lavoir d’hiver',
        texte: 'À la **Pierre Lais**, une fontaine de 1873 alimente le bassin d’un ancien lavoir. On l’appelait « lavoir d’hiver », parce que l’eau de source y est moins froide que celle du ruisseau. Le bassin est maintenant tapissé de plantes, entre des murets et de grands arbres. Un tel coin d’ombre humide rappelle ce qu’il faut surveiller chez soi : le pied d’un mur au nord, le dessous d’un escalier extérieur, l’arrière d’un cabanon. Le NPIC indique que le soleil dessèche les jeunes puces ; partout où il ne vient jamais, elles tiennent.',
        photo: photoVille('la-queue-en-brie', 'lavoir-pierre-lais.jpg', 'Bassin du lavoir de la Pierre Lais couvert de plantes basses, entre murets et arbres, à La Queue-en-Brie', 'Le **lavoir de la Pierre Lais**, sous ses arbres : au jardin aussi, les jeunes puces survivent dans les angles frais que le soleil oublie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Pierre_Lais_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
      {
        nom: 'L’Hermitage, des dépendances sous le lierre',
        texte: 'Du château de l’**Hermitage**, il ne subsiste qu’un pavillon d’angle au bord du Morbras ; le domaine, lui, s’est mué en ferme au fil du temps. Portail de bois écaillé, piliers de pierre, bâtiments mangés par le lierre : la photo dit bien ce que deviennent des dépendances peu utilisées. Une grange, un appentis ou une remise de ce genre attire les chats sans maître et les souris. Si votre propre chat y a ses entrées, il en rapporte des puces. Nous demandons donc toujours où l’animal disparaît dans la journée.',
        photo: photoVille('la-queue-en-brie', 'derat-portail-hermitage.jpg', 'Portail ancien et bâtiments couverts de lierre au domaine de l’Hermitage à La Queue-en-Brie', 'Le **portail de l’Hermitage** : les vieilles dépendances servent de dortoir aux chats sans maître, et de relais à leurs puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Domaine_Hermitage_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_2.jpg'),
      },
      {
        nom: 'Forêt de Notre-Dame, le terrain de jeu des chiens',
        texte: 'Le **chemin de Saint-Nicolas** file tout droit sous les arbres, bordé d’herbe haute. C’est une promenade idéale, et un lieu d’échange pour les parasites : la faune sauvage peut transporter des puces, rappelle le NPIC, et un chien qui fouille un terrier ou se roule dans les feuilles s’en approche de près. Une vingtaine de mares entretiennent la fraîcheur du sous-bois. Au retour, passez la main à rebrousse-poil sur la croupe et le ventre. Des grains noirs qui rougissent sur un papier mouillé sont des déjections de puces.',
        photo: photoVille('la-queue-en-brie', 'derat-chemin-saint-nicolas.jpg', 'Chemin de Saint-Nicolas dans la forêt de Notre-Dame à La Queue-en-Brie', 'Le **chemin de Saint-Nicolas**, en forêt : le chien qui quitte l’allée pour les herbes peut ramener des puces de la faune sauvage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Saint_Nicolas_-_La_Queue-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Ormoies, Bordes, Val Fleuri, Marnières : la ville pavillonnaire et ses résidences',
        texte: 'Entre le centre et les bois se succèdent les quartiers d’habitation : les trois quartiers des **Ormoies**, les **Bordes** gagnées sur des terres agricoles, le **Val Fleuri**, les **Violettes** bâties en 2001, et les **Marnières** avec leur résidence des années 1960. Les sentes piétonnes y passent entre des haies taillées, comme celle du Collège. Pour un chat, c’est une rue à lui : il visite dix jardins sans traverser une chaussée. En résidence, l’itinéraire change : porte de cave mal fermée, local à vélos, caisse remontée au logement.',
        photo: photoVille('la-queue-en-brie', 'sente-du-college.jpg', 'La sente du Collège entre deux hautes haies taillées', 'La **sente du Collège** : à l’abri des haies, les chats passent d’un jardin à l’autre, et les œufs de puces tombent en chemin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Coll%C3%A8ge_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à La Queue-en-Brie : quatre images pour savoir à quoi vous avez affaire',
    intro: 'Un point noir qui disparaît dès qu’on approche le doigt, une poussière blanche au fond du panier, des boutons sur un pied : chaque indice correspond à un moment de la vie de l’insecte. Comparez, puis envoyez-nous votre propre photo si le doute persiste.',
    items: [
      {
        nom: 'La puce adulte, celle qui pique',
        texte: 'Brun foncé, longue de **1 à 3 mm**, sans ailes, elle est si plate sur les côtés qu’elle échappe aux doigts qui veulent la pincer. Elle saute à **18 cm** de haut et à **33 cm** devant elle. Malgré son nom, la « puce du chat » ne fait pas de différence : c’est elle que l’on identifie dans plus de **90 %** des cas sur les chats comme sur les chiens. Et sur vingt puces présentes dans une maison, une seule environ a déjà atteint cet âge adulte.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : chez un chien caudacien de retour de forêt, c’est l’espèce la plus probable.' },
      },
      {
        nom: 'La larve, au fond du tapis',
        texte: 'Imaginez un fil blanc très court, sans pattes, qui se tortille quand on l’éclaire. La larve descend dans l’épaisseur de la moquette, sous le panier, entre deux lames. L’aspirateur y perd de son efficacité : il emporte autour de **90 %** des œufs d’une moquette, mais laisse sur place l’essentiel des larves (**15 à 27 %** seulement sont retirées). Voilà pourquoi le ménage seul, même quotidien, ne suffit pas à régler une infestation.',
        photo: { ...PH_LARVE, legende: 'La **larve**, sans pattes : dans un pavillon caudacien, cherchez-la sous le panier plutôt que sur le chien.' },
      },
      {
        nom: 'Le cocon, collé dans un angle',
        texte: 'Avant de devenir adulte, la larve s’enferme dans une enveloppe de soie sur laquelle s’agglutinent sable, cheveux et poussière. On balaie autour sans la voir. À l’intérieur, au frais, la puce achevée peut attendre **jusqu’à 12 mois** le passage d’un hôte (université de Californie). Un sous-sol non chauffé, une chambre d’amis, une maison entre deux occupants : c’est là que ces réserves dorment le plus longtemps.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au bas d’une plinthe : dans un sous-sol frais de La Queue-en-Brie, ils peuvent patienter des mois.' },
      },
      {
        nom: 'Les boutons, une affaire de hauteur',
        texte: 'La puce part du sol, et son saut ne la mène pas bien haut : les boutons se regroupent donc sur le pied, la cheville, le bas du mollet. Un tout-petit assis sur le tapis sera touché aux cuisses et aux bras. Si vos marques ne suivent pas ce schéma, comparez-les avec celles d’autres insectes dans [piqûres : reconnaître la puce, la punaise et le moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Fièvre, gonflement, plaie grattée : voyez un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** serrées les unes contre les autres : regardez d’abord vos chevilles, puis le tapis.' },
      },
    ],
  },
  local: {
    titre: 'D’où viennent les puces à La Queue-en-Brie ? Le bois, le ruisseau, le sous-sol',
    paras: [
      'La première réponse se trouve au sud. La **forêt domaniale de Notre-Dame** touche la ville, et des rues entières ont les arbres pour horizon. À l’automne, souris et mulots sortent des sous-bois et gagnent les garages, les tas de bûches, les vides sanitaires. Un rongeur porte ses propres parasites : qu’il meure ou qu’il change de nid, et les puces cherchent un autre hôte. Une famille sans animal qui se fait piquer en novembre près de la lisière a donc une bonne raison d’inspecter son garage. La marche à suivre est décrite dans [des puces, mais pas d’animal : les explications](/blog/puces-maison-sans-animal).',
      'La deuxième tient à l’eau. Le **Morbras**, seul cours d’eau de la commune, traverse le vieux-village et le quartier boisé du **bois des Friches** avant de rejoindre la Marne. Les terrains qui le bordent gardent un sol frais, de l’herbe dense, des recoins où l’on ne marche guère. Placez-y une niche et vous offrez aux larves un climat sur mesure. Déplacée de quelques mètres vers une zone sèche et ensoleillée, avec un couchage lavable, la même niche pose bien moins de problèmes.',
      'La troisième est sous vos pieds. Plus de la moitié des résidences principales (**54,6 %**, Insee 2023) ont été achevées entre **1971 et 1990** : le pavillon de cette génération peut comporter un garage accolé, un sous-sol ou un vide sanitaire. On y range la valise, le vieux tapis, le matelas d’appoint ; le chat y a son coussin. Quand la famille traite uniquement le salon, ce niveau oublié repeuple la maison. Nous l’incluons donc dans la visite, quitte à conclure qu’il est indemne.',
      'Reste le facteur humain. Les Caudaciens partent en congés, vendent, emménagent. Dans un logement resté vide, la sortie des adultes peut être retardée jusqu’à l’arrivée de quelqu’un, note l’université du Kentucky. On ouvre la porte, on pose les cartons, et l’éclosion commence. Avant l’été ou une vente, un ménage soigné, un animal à jour de sa protection et, si des puces ont été vues, un traitement limitent la surprise ; au retour, l’article [puces en rentrant de vacances](/blog/puces-retour-de-vacances-logement-vide) dit quoi faire dès la première heure.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à La Queue-en-Brie (94510) : la visite, du garage à la chambre',
    etapes: [
      { t: 'Reconstituer l’histoire', x: 'Par téléphone ou par message, nous cherchons l’élément déclencheur : balade en forêt, chaton adopté, retour de congés, déménagement, canapé d’occasion, bruit dans les combles. Joignez une image de l’insecte, des boutons ou du panier. Le tarif est posé noir sur blanc avant le rendez-vous : **dès 120 € TTC** en appartement, devis sans frais pour un pavillon ([tous les tarifs puces](/tarifs/puces)).' },
      { t: 'Suivre les pas de l’animal', x: 'Sur place, nous partons de son couchage et refaisons sa journée : gamelle, canapé, lit des enfants, escalier, chatière, garage. Tapis soulevés, plinthes éclairées, fentes sondées. Dans une maison caudacienne, le tour comprend le sous-sol, le cabanon et la niche ; sans animal, il s’oriente vers les traces de rongeurs et les affaires laissées par l’ancien occupant.' },
      { t: 'Traiter sols et textiles', x: 'Nous appliquons un **insecticide professionnel** auquel s’ajoute un **régulateur de croissance**. Le premier s’attaque aux adultes ; le second empêche les stades jeunes de se transformer. Canapé, matelas et tissus qui ne passent pas en machine reçoivent un passage de **vapeur sèche**. Le soin du chien ou du chat appartient à votre vétérinaire ; nous calons simplement notre venue sur son rendez-vous.' },
      { t: 'Laisser agir, puis vérifier', x: 'Les cocons déjà tissés vont encore s’ouvrir durant deux semaines environ. L’aspirateur, passé chaque jour, accélère ces sorties et met les puces au contact du produit ; son sac part à la poubelle extérieure. Un second passage a lieu **si besoin**, notamment quand l’activité dépasse **4 semaines**. La **garantie 1 an** le prévoit, et une attestation vous est remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à La Queue-en-Brie (94510) : cinq situations types et leur réponse',
    cas: [
      { t: 'Le labrador des Bordes, mordu par ses propres puces', x: 'Exemple classique : un grand chien sort chaque dimanche en forêt et dort au salon. Il se lèche le bas du dos, puis les enfants se grattent. La réponse tient en deux rendez-vous rapprochés, vétérinaire et désinsectisation, avec un effort particulier sur le tapis, le coffre de la voiture (à aspirer) et le panier.' },
      { t: 'Un appartement aux Marnières, juste après les clés', x: 'Le logement est propre, les murs repeints, et les piqûres débutent la première semaine. L’animal du précédent occupant a pu laisser des cocons sous les plinthes. Il faut dater les faits, écrire au bailleur et prévoir un traitement de toutes les pièces d’un coup, y compris les placards vides.' },
      { t: 'Le chat du bois des Friches et son coussin de sous-sol', x: 'Il ne monte presque jamais à l’étage, alors la famille ne traite que la buanderie. Un mois plus tard, le salon est touché : les puces ont voyagé sur les chaussettes et le linge. Nous reprenons les deux niveaux ensemble, escalier compris, sans laisser de palier de côté.' },
      { t: 'Des piqûres de novembre, en lisière, sans animal', x: 'Ni chien ni chat, mais une odeur dans le garage et des granulés de croquettes déplacés derrière les bûches. Le rongeur est la source. Traiter les puces sans fermer la maison ne tiendrait pas : la visite s’accompagne d’un plan [contre les souris de La Queue-en-Brie](/souris/la-queue-en-brie), piégeage et rebouchage.' },
      { t: 'Le fauteuil récupéré sur un trottoir', x: 'Beau, gratuit, un peu poussiéreux : il arrive au salon un samedi, et les premiers sauts sont repérés trois semaines après. Vapeur sur le rembourrage si le meuble mérite d’être gardé, déchetterie sinon, puis traitement de la pièce et de ses abords. Un textile d’occasion se contrôle dehors, avant le seuil.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des puces à La Queue-en-Brie : la note est pour qui ?',
    paras: [
      'Deux résidences principales sur trois (**66,4 %**, Insee 2023) sont habitées par leur propriétaire. Pour ces foyers, la question est vite tranchée : celui qui occupe la maison commande et règle l’intervention. En copropriété, il en va autrement si l’origine se situe dans une partie commune, auquel cas le syndic doit être saisi.',
      'La commune compte aussi des locataires, dont une part importante en logement social (**23,8 %** des résidences principales). Leur protection vient de la loi du 6 juillet 1989 : son article 6 veut que le bien loué soit exempt de toute infestation de nuisibles ou de parasites, et l’absence d’animaux nuisibles fait partie des critères du logement décent. Des puces présentes à l’entrée dans les lieux se règlent donc avec le **bailleur**. Celles qu’amène plus tard le chat du locataire restent, en principe, à la charge de ce dernier.',
      'Dans les caves et les locaux partagés, la désinsectisation est organisée par le gestionnaire ; son coût peut ensuite être récupéré dans les charges. Gardez une trace de tout : date des premières piqûres, photos, courrier. Notre attestation complète ce dossier. Les cas limites sont passés en revue dans [locataire, bailleur, syndic : la répartition des frais de désinsectisation](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix pour se débarrasser des puces à La Queue-en-Brie ?', a: 'Un appartement se traite **dès 120 € TTC**. Pour une maison, le devis gratuit tient compte de la surface, des niveaux et des annexes où va l’animal. Quelques photos nous suffisent pour l’établir ; la page [tarifs puces](/tarifs/puces) en explique le calcul.' },
    { q: 'Mon chien court dans la forêt de Notre-Dame : comment éviter qu’il rapporte des puces ?', a: 'Gardez-le sur les allées quand les herbes sont hautes, brossez-le devant la porte et suivez le calendrier antiparasitaire fixé par le vétérinaire. Le risque ne disparaît pas, car la faune sauvage peut en porter, mais une puce isolée n’a alors pas le temps de fonder une colonie.' },
    { q: 'Notre maison borde le Morbras : l’humidité attire-t-elle les puces ?', a: 'Elle ne les attire pas, elle les conserve. Sur un sol frais et ombragé, larves et cocons résistent mieux qu’en plein soleil. Tondez jusqu’au pied des murs, éloignez la niche de la berge et ne laissez pas de vieux tapis dehors.' },
    { q: 'Une maison du vieux-village demande-t-elle un traitement anti-puces particulier ?', a: 'La méthode reste identique, le temps passé change. Planchers disjoints, escaliers en bois et plinthes irrégulières offrent davantage de cachettes : nous traitons les fentes une à une, et nous vous montrons où passer ensuite le suceur fin de l’aspirateur.' },
    { q: 'Il y a des puces dans mon sous-sol : dois-je traiter toute la maison ?', a: 'Cela dépend de ce qui y circule. Si le chat navigue entre le sous-sol et les chambres, tous les niveaux sont concernés. Si l’étage ne montre aucun signe et que l’animal n’y monte jamais, l’inspection permet de limiter la zone. Le technicien vous le dit avant d’ouvrir son matériel.' },
    { q: 'Résidence des Marnières ou autre immeuble : les puces passent-elles d’un appartement à l’autre ?', a: 'Rarement par les murs. Elles voyagent plutôt sur un animal, un vêtement, un objet, ou depuis une cave commune visitée par des chats ou des rongeurs. Si plusieurs voisins sont piqués, alertez le syndic ou le bailleur : il faut alors chercher un foyer partagé.' },
    { q: 'Dans quel cas demander un traitement en urgence à La Queue-en-Brie ?', a: 'Quand un bébé, une personne malade ou allergique se fait piquer, quand une entrée dans les lieux est prévue, ou quand un accueil d’enfants à domicile est touché. Dites-le au premier appel : nous travaillons 7j/7, soirs et week-ends compris.' },
    { q: 'Le centre commercial du Morbras est à côté : peut-on rapporter des puces d’un magasin ?', a: 'C’est peu probable. Une puce attend un hôte là où des animaux vivent ou dorment, pas dans un rayon passant. Regardez d’abord chez vous, chez l’ami dont le chien vous a accueilli, ou dans un objet d’occasion rentré récemment.' },
    { q: 'Je tiens un local à la Croix Saint-Nicolas et des employés se font piquer : que faire ?', a: 'Repérez où : vestiaire, bureau avec moquette, réserve. Un chat nourri par l’équipe ou des rongeurs dans le stock sont les deux causes à vérifier. Nous intervenons sur devis, à un horaire convenu avec vous, et laissons une attestation.' },
    { q: 'Faut-il traiter le jardin contre les puces ?', a: 'Pas en entier. Une pelouse ensoleillée ne leur convient pas. Ce sont les couchages extérieurs, le dessous d’une terrasse ou l’intérieur d’un cabanon qui comptent. Nettoyez ces points, exposez-les à la lumière ; nous examinons avec vous ceux qui restent suspects.' },
    { q: 'Les puces peuvent-elles venir des mulots des champs voisins ?', a: 'Oui, les rongeurs font partie des porteurs connus. Certaines rues, comme celle des Palombes, longent encore des cultures. Un mulot qui niche sous un abri suffit à lancer l’affaire ; la page [dératisation à La Queue-en-Brie](/deratisation/la-queue-en-brie) explique comment fermer les accès.' },
    { q: 'Pourquoi suis-je le seul de la famille à avoir des boutons ?', a: 'Regardez vos habitudes : marcher pieds nus, s’asseoir sur le tapis ou dormir dans la pièce du chat vous expose davantage, puisque la puce saute depuis le sol. L’absence de marques chez les autres ne prouve pas que la maison soit saine ; une inspection, puis un traitement des pièces touchées, lèveront le doute.' },
    { q: 'Comment vérifier soi-même la présence de puces ?', a: 'Enfilez des chaussettes blanches montantes et marchez lentement près du panier et du canapé : les puces s’y voient bien. Peignez aussi l’animal au-dessus d’une feuille blanche humide. Des grains noirs qui laissent une auréole rouge trahissent leur passage.' },
    { q: 'Que deviennent nos animaux pendant le traitement ?', a: 'Ils quittent la maison avec vous et reviennent une fois les surfaces sèches, au moment que le technicien vous précise. Pensez aux rongeurs de compagnie et aux oiseaux ; signalez un aquarium ou un terrarium dès la prise de rendez-vous, pour prévoir sa protection.' },
    { q: 'Peut-on laver le sol après votre passage ?', a: 'Patientez : un lavage retirerait le produit qui doit encore toucher les puces à naître. Passez l’aspirateur à la place, chaque jour de préférence. Le technicien vous indique quand reprendre la serpillière.' },
    { q: 'J’ai utilisé une bombe fumigène et les puces sont revenues : est-ce logique ?', a: 'Oui. L’université du Kentucky ne recommande pas ce type de produit contre les puces : le brouillard se dépose sur le dessus des choses, alors que larves et cocons sont dessous. Dites-nous ce que vous avez employé et quand, afin d’adapter le traitement.' },
    { q: 'Quatre semaines ont passé et il y a encore des puces : qui appeler ?', a: 'Nous, sans attendre davantage. Quelques sorties tardives sont normales jusque-là ; ensuite, un nouveau traitement peut devenir nécessaire. Nous revérifions l’animal, les annexes et la piste des rongeurs, puis nous repassons si la situation le demande, sous garantie.' },
    { q: 'Les puces du chien peuvent-elles rendre un enfant malade ?', a: 'Le cas à connaître est celui du ténia **Dipylidium caninum** : il se transmet quand on avale une puce porteuse, ce qui arrive surtout à l’animal qui se mordille, et rarement à un jeune enfant. Le pédiatre et le vétérinaire sont les bons interlocuteurs en cas de doute.' },
    { q: 'Intervenez-vous aussi dans les communes qui entourent La Queue-en-Brie ?', a: 'Oui, tout autour : [Le Plessis-Trévise](/puces/le-plessis-trevise) au nord, [Pontault-Combault](/puces/pontault-combault) à l’est, [Chennevières-sur-Marne](/puces/chennevieres-sur-marne) et [Ormesson-sur-Marne](/puces/ormesson-sur-marne) à l’ouest, [Noiseau](/puces/noiseau), [Sucy-en-Brie](/puces/sucy-en-brie) et [Santeny](/puces/santeny) vers le sud. Pour le reste du département, voyez [les puces en Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Est-ce bien une puce ? Je n’ai qu’un insecte écrasé à vous montrer.', a: 'Envoyez-le quand même : la taille, la couleur et la forme des pattes arrière parlent encore. L’outil [identifier un nuisible](/identifier-nuisible) aide à écarter les autres suspects, et un **exterminateur** de l’équipe vous répond sur photo.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
    WIKI_FORET,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à La Queue-en-Brie (94510) : sept repères avant de nous appeler',
      points: [
        '**Prix** : dès 120 € TTC en appartement, devis gratuit pour un pavillon ([voir les tarifs](/tarifs/puces)).',
        '**Où elles sont** : dans les sols et les tissus à 95 %, sur l’animal à 5 %.',
        '**D’où elles viennent ici** : sorties en forêt, chats de passage, rongeurs de lisière, logement repris après un animal.',
        '**Ce que nous traitons** : les pièces de vie, plus le sous-sol, le garage ou l’abri quand l’animal y va.',
        '**Ce que fait le vétérinaire** : protéger le chien ou le chat, au même moment.',
        '**Ce que vous faites** : aspirer avant, puis chaque jour pendant deux semaines.',
        '**Urgence** : visites 7j/7, soirée comprise, véhicule banalisé à la demande.',
      ],
    },
    barometre: 'Aucun chiffre de cette page ne sort de notre chapeau : universités, Insee, encyclopédie et textes officiels sont listés tout en bas. Notre page [traitement contre les puces](/services/puces) présente le service dans son ensemble, et [comprendre les puces](/blog/puces-tout-savoir) rassemble ce qu’il faut savoir sur l’insecte.',
    interventionNote: 'Vous voulez comprendre pourquoi deux semaines d’aspirateur comptent plus qu’un grand ménage unique ? L’article sur [les étapes de vie d’une puce](/blog/cycle-de-vie-puce) le montre stade par stade.',
    methodes: {
      titre: 'Élimination des puces à La Queue-en-Brie : cinq outils, chacun son stade',
      intro: 'Un pavillon avec jardin réunit des œufs dans la moquette, des larves sous le panier et des cocons au sous-sol. Il faut donc plusieurs gestes, dans le bon ordre.',
      items: [
        { t: 'Aspirer d’abord', x: 'Cela retire une large part des œufs, redresse les fibres et dégage les fentes : le traitement descend mieux là où sont les larves.' },
        { t: 'Laver ce qui passe en machine', x: 'Couvertures, housses et draps à **60 °C**. Transportez-les dans un sac fermé pour ne rien semer dans l’escalier.' },
        { t: 'Vapeur sèche sur le reste', x: 'Banquette, matelas, gros coussins : la chaleur agit dans l’épaisseur du tissu, sans détremper.' },
        { t: 'Insecticide et régulateur', x: 'Le cœur du traitement, réservé à un applicateur certifié : effet sur les adultes, puis blocage du développement des œufs et des larves.' },
        { t: 'Fermer la source', x: 'Protection de l’animal, rongeurs capturés, trous rebouchés, cabanon clos. Sans cela, tout est à refaire à la saison suivante.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à notre société de désinsectisation à La Queue-en-Brie : ce que vous y gagnez',
      items: [
        { t: 'Une entreprise du Val-de-Marne', x: 'Notre base est à Saint-Maurice : nous connaissons les pavillons, les résidences et les lisières du département.' },
        { t: 'Un prix écrit d’avance', x: 'Le devis arrive avant le technicien, à partir de vos images et de la surface.' },
        { t: 'Puces et rongeurs, une seule équipe', x: 'Si le garage abrite des souris, nous gérons les deux sujets sans vous renvoyer ailleurs.' },
        { t: 'Le Certibiocide', x: 'Ce certificat encadre l’usage des insecticides professionnels ; chaque technicien l’a obtenu.' },
        { t: 'Des consignes sur mesure', x: 'Bébé au sol, animal âgé, parquet ancien, sous-sol encombré : la préparation est adaptée à votre foyer.' },
        { t: 'Un an de garantie', x: 'Si l’infestation persiste, nous revenons examiner la maison et traiter de nouveau si besoin.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à La Queue-en-Brie : bons gestes et faux pas',
      faire: [
        'Passer l’**aspirateur** partout, escalier et sous-sol inclus, puis jeter le sac **dehors**.',
        'Lancer une lessive à **60 °C** avec les textiles où l’animal se couche.',
        'Appeler le **vétérinaire** pour caler le soin du chien ou du chat.',
        'Dégager le **bas des murs** et ramasser ce qui traîne au sol.',
        'Noter **où et quand** chacun s’est fait piquer.',
      ],
      eviter: [
        'Vider un **aérosol** ou un fumigène la veille.',
        'Confier l’animal à des **proches** sans l’avoir fait soigner.',
        'Stocker le **tapis** infesté au garage « pour plus tard ».',
        'Changer de **chambre** : les puces suivront vos pas.',
        'Prêter un **panier** ou une couverture à des voisins.',
      ],
      note: 'Pas d’animal chez vous ? Vérifiez aussi le grenier et l’arrière du tas de bois avant notre venue : des crottes ou un nid nous feraient gagner du temps.',
    },
    tarifsIntro: 'Le traitement d’un studio et celui d’un pavillon sur sous-sol ne réclament ni le même temps ni la même quantité de produit. À La Queue-en-Brie, le devis tient compte des mètres carrés, des étages et des annexes, et il est fixé avant la visite.',
    garantie: {
      titre: 'Et si des puces reviennent dans votre maison de La Queue-en-Brie ?',
      paras: [
        'Il faut distinguer deux choses. Des puces isolées dans les jours qui suivent sortent de cocons anciens : c’est prévu, et cela décroît avec l’aspiration. Une activité qui stagne ou qui augmente au-delà d’un mois signale autre chose : animal non protégé, nid de souris, pièce non déclarée, tapis revenu du garage.',
        'La garantie court **un an**. Vous nous écrivez, nous reprenons l’enquête là où elle s’était arrêtée, et un nouveau traitement est réalisé si l’inspection le justifie. De votre côté, deux points comptent pour que le traitement tienne : le suivi vétérinaire de l’animal et l’aspirateur.',
      ],
    },
    pros: {
      titre: 'Entreprises, commerces et bailleurs caudaciens : gérer une infestation de puces',
      intro: 'La commune possède plusieurs zones d’activités (Croix Saint-Nicolas, RN 4, Chemin de la Montagne) et deux centres commerciaux. Tout local qui a de la moquette, des vestiaires ou un chat peut être touché.',
      items: [
        { t: 'Ateliers et entrepôts', x: 'Recherche du chat ou du rongeur à l’origine des piqûres, puis désinsectisation des vestiaires et bureaux.' },
        { t: 'Commerces de Pince-Vent et du Morbras', x: 'Intervention en dehors de la présence du public, sur devis, avec attestation.' },
        { t: 'Bailleurs et syndics', x: 'Caves et locaux communs inspectés, logement vacant traité avant une nouvelle location.' },
        { t: 'Accueil d’enfants à domicile', x: 'Attention portée aux tapis de jeu et au couchage ; retour des enfants après séchage complet.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des puces à La Queue-en-Brie : cinq habitudes de maison avec jardin',
      items: [
        { t: 'Un contrôle au retour du bois', x: 'Un peigne fin près de la porte, trente secondes sur le dos et le ventre du chien.' },
        { t: 'Une protection sans interruption', x: 'Les puces d’un foyer chauffé ignorent l’hiver : demandez au vétérinaire un calendrier sur douze mois.' },
        { t: 'Un sous-sol qui respire', x: 'Peu de textiles stockés, un sol balayable, un couchage déhoussable s’il sert à l’animal.' },
        { t: 'Des bûches loin du mur', x: 'Un tas de bois collé à la maison héberge les mulots ; écartez-le et surélevez-le.' },
        { t: 'L’occasion passée au crible', x: 'Tapis, fauteuils et paniers d’occasion s’inspectent et s’aspirent à l’extérieur.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à La Queue-en-Brie (94510) : joindre une équipe 7j/7',
      paras: [
        'Pour certains foyers, le traitement ne peut pas attendre : nourrisson couvert de boutons, déménagement en cours, locataire sur le point d’arriver. Signalez l’**urgence** dès la première phrase de votre message, et donnez-nous votre quartier, le type de logement et la présence éventuelle d’un animal.',
        'Le numéro est le **07 68 07 72 19**, également sur WhatsApp pour les photos. Un **exterminateur** certifié vous rappelle avec un prix et une proposition de créneau, le soir ou le week-end si cela vous arrange. D’ici là, aspirez, lavez, et gardez l’animal dans ses pièces habituelles.',
      ],
    },
    mairieNote: 'La mairie de La Queue-en-Brie s’occupe de l’espace public, pas de l’intérieur des logements. Prévenez-la si des animaux errants se regroupent dans une rue ou un square ; pour un appartement, une cave ou un pavillon, l’interlocuteur reste le propriétaire, le bailleur ou le syndic.',
  },
}

export default fiche
