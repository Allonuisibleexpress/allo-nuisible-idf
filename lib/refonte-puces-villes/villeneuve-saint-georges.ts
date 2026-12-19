// Puces à Villeneuve-Saint-Georges : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villeneuve-saint-georges.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94078', 'Villeneuve-Saint-Georges')
const WIKI = wiki('Villeneuve-Saint-Georges', 'Seine et Yerres, sept quartiers, parcs, logement, HBM, crue de 1910, inondations de 2016 et 2018, RER D et Câble 1')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Appartement d’un immeuble ancien du centre, tour du Bois Matar, maison à jardin du Val Saint-Georges, logement de cheminot à Triage : à Villeneuve-Saint-Georges, la puce se faufile dans des habitats que tout oppose. Avant de sortir le pulvérisateur, nous cherchons par où elle est entrée ; ensuite, nous traitons le logement de fond en comble.',
  societe: {
    titre: 'Société de désinsectisation à Villeneuve-Saint-Georges (94190) : entre Seine et Yerres, la puce vit dans vos sols',
    paras: [
      'Votre chat se gratte, vos mollets aussi. Réflexe logique : traiter l’animal. Mais l’animal n’héberge qu’une poignée d’insectes, environ **5 %** de la colonie. Le gros de la troupe (**95 %**) attend au sol sous forme d’œufs, de larves, de cocons : plancher, tapis, coussins. Ce réservoir invisible, voilà la cible de notre **société de désinsectisation** à Villeneuve-Saint-Georges.',
      'Avec **36 221 habitants** répartis sur **8,07 km²** (Insee), la ville s’étage, d’après Wikipédia, entre une plaine bordée par la **Seine**, où l’**Yerres** vient se jeter, et le rebord du **plateau de Brie**, où se dressent le fort et l’église Saint-Georges. Sept quartiers, une gare de triage longtemps comptée parmi les plus grandes d’Europe, des HBM de l’entre-deux-guerres, des grands ensembles, et près de trois logements sur dix en maison individuelle : la puce y dispose d’une palette de refuges très variée.',
      'Nos techniciens, tous détenteurs du **Certibiocide**, prennent la route de **Saint-Maurice** du lundi au dimanche, tard le soir compris. Si des rongeurs sont à l’origine des puces, nous ajoutons une action contre les [souris à Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges) ou une [dératisation à Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges). Un doute sur l’insecte ? Les [punaises de lit à Villeneuve-Saint-Georges](/punaises-de-lit/villeneuve-saint-georges) font aussi partie de notre métier.',
    ],
  },
  chiffres: [
    { valeur: '27,8 %', texte: 'des logements villeneuvois sont des maisons individuelles, pour 68,5 % d’appartements (Wikipédia, d’après l’Insee) : jardins, niches et abris d’un côté, moquettes et caves partagées de l’autre.', source: WIKI },
    { valeur: '4 487 hab/km²', texte: 'à Villeneuve-Saint-Georges (36 221 habitants sur 8,07 km², Insee) : assez de voisins pour qu’une infestation passe d’un palier à l’autre quand la source est commune.', source: GEO },
    { valeur: '50 %', texte: 'd’une population de puces, ce sont des œufs, contre 35 % de larves, 10 % de cocons et seulement 5 % d’adultes : ce que vous voyez sauter n’est que la partie émergée.', source: WIKI_FLEA },
    { valeur: '174 jours', texte: 'au plus pour boucler le cycle de la puce, 12 au mieux, selon la chaleur et l’humidité : dans un logement chauffé, l’hiver ne suffit pas à l’arrêter.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Villeneuve-Saint-Georges : de la Seine au plateau, cinq secteurs passés au crible',
    intro: 'Wikipédia décompose la commune en deux étages, la plaine et le plateau, et en sept quartiers : le **Centre**, **Blandin-Belleplace**, **Villeneuve-Triage**, le **Plateau**, le **Val Saint-Georges**, le **quartier Nord** et le **Val Pompadour**. Une puce ne lit pas les cartes, mais le bâti décide de ses cachettes. Voici, secteur par secteur, ce qui retient notre attention.',
    zones: [
      {
        nom: 'Le Centre et les quais : immeubles anciens au bord de la Seine',
        texte: 'Au sud, le long de la **Seine**, le **Centre** rassemble commerces, entreprises, la gare et le marché principal, qui se tient le **mercredi** et le **samedi**. Depuis 2009, ce vieux cœur de ville est rénové dans le cadre d’un plan national visant les quartiers anciens en difficulté. Dans un immeuble ancien, un plancher usé ou une plinthe décollée ménage aux larves une multitude de fentes. En janvier 1910, la Seine en crue a laissé **3,20 m** d’eau au carrefour de l’avenue Carnot et de la rue des Écoles : le secteur est bas, et un rongeur installé dans une cave peut faire monter des puces au rez-de-chaussée.',
        photo: photoVille('villeneuve-saint-georges', 'quais-de-seine.jpg', 'Les quais de Seine et les immeubles anciens du centre de Villeneuve-Saint-Georges', 'Les **quais de Seine** et les façades anciennes du centre : dans un vieux plancher, les larves de puces trouvent des fentes à leur mesure.', 'Stéphane Abélard', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quais_de_Seine_%C3%A0_Villeneuve-Saint-Georges.jpg'),
      },
      {
        nom: 'Villeneuve-Triage, coincé entre le fleuve et les voies',
        texte: 'Le quartier tient son nom de la **gare de triage** voisine, comptée jadis parmi les plus grandes d’Europe et aujourd’hui à l’abandon selon Wikipédia. Isolé par la Seine à l’ouest et les emprises ferroviaires à l’est, il est relié à l’autre rive des voies par une passerelle d’environ **400 mètres**. On y trouve des HBM de l’entre-deux-guerres (trois immeubles, 95 logements, à l’origine avec un lavoir) et des maisons. Les friches et talus ferroviaires peuvent abriter chats errants et rongeurs, deux vecteurs possibles de puces (NPIC) ; le quartier a aussi subi les **inondations de juin 2016 et de janvier 2018**.',
        photo: photoVille('villeneuve-saint-georges', 'gare-de-triage.jpg', 'Vue aérienne de la gare de triage de Villeneuve-Saint-Georges', 'La **gare de triage** vue du ciel : sur ses talus et ses friches, chats errants et rongeurs peuvent porter des puces jusqu’aux maisons de Triage.', 'Vertounoir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villeneuve_saint_Georges_triage_juillet_2006.jpg'),
      },
      {
        nom: 'Le Plateau et les Hauts de Villeneuve : Bois Matar, pavillons et patrimoine',
        texte: 'À l’est, sur une partie du **plateau de Brie**, le Plateau aligne des paysages contrastés : les grands ensembles du **Bois Matar** et de la **Cité SNCF**, classés en quartier prioritaire (le Bois Matar a été réhabilité de 2012 à 2015), des pavillons, l’**église Saint-Georges**, le **château de Beauregard**, un lycée et le **fort de Villeneuve**, bâti à partir de 1876. Depuis 2025, le **Câble 1** relie le Bois Matar, station Villa Nova, à Pointe du Lac. En tour, la puce suit le chat d’appartement et les rongeurs des sous-sols ; en pavillon, elle arrive par le jardin.',
        photo: photoVille('villeneuve-saint-georges', 'eglise-saint-georges.jpg', 'L’église Saint-Georges de Villeneuve-Saint-Georges et son clocher, sur le plateau', 'L’**église Saint-Georges**, sur le plateau : autour, tours, pavillons et jardins demandent chacun leur propre traitement anti-puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Georges_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le Val Saint-Georges, pavillons au bord de la Saussaie-Pidoux',
        texte: 'Quartier de maisons, le **Val Saint-Georges** touche Valenton et le **parc départemental de la Saussaie-Pidoux**, qui couvre **13 hectares**. Ici, la vie se passe aussi dehors : pelouse, terrasse, potager, cabanon, niche. Les chats du secteur choisissent les recoins abrités pour dormir, et leurs puces y déposent des œufs. Or le soleil dessèche les jeunes puces, tandis que l’ombre fraîche les épargne : dessous de terrasse, pied de haie, arrière de l’abri. C’est là que le chien de la maison se charge avant de rentrer.',
        photo: photoVille('villeneuve-saint-georges', 'saussaie-pidoux.jpg', 'Un îlot d’arbres dans le parc départemental de la Saussaie-Pidoux', 'Un **îlot d’arbres de la Saussaie-Pidoux** : à l’ombre fraîche, les jeunes puces survivent mieux qu’en plein soleil.', 'Boodja', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_de_la_Sausaie-Pidoux_-_%C3%8Elot_d%27arbres_001.jpg'),
      },
      {
        nom: 'Les bords de l’Yerres, de la liaison verte à la confluence',
        texte: 'Longue de **88 km**, l’**Yerres** finit sa course dans la Seine à Villeneuve-Saint-Georges. Une **liaison verte** permet de la longer à pied depuis Varennes-Jarcy jusqu’à la ville, et ses berges arborées figurent parmi les espaces verts que cite Wikipédia, avec le parc de Beauregard ou les bois Cobert et des Carrières. Pour un chien promené sur ces chemins, les sous-bois humides et les herbes hautes à l’ombre sont plus propices aux jeunes puces que les pelouses dégagées. Au retour, brossez le pelage dehors et surveillez son coussin les jours suivants.',
        photo: photoVille('villeneuve-saint-georges', 'riviere-yerres.jpg', 'L’Yerres et ses berges arborées à Villeneuve-Saint-Georges', 'L’**Yerres** et ses berges boisées : à l’ombre humide des rives, un chien en balade peut récolter quelques puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Yerres_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Villeneuve-Saint-Georges : œuf, larve, cocon, adulte, et vos piqûres',
    intro: 'La puce se laisse rarement observer ; ce sont ses traces qui la trahissent. Mettez ces images à côté de ce que vous voyez sur le pelage, au ras de la plinthe ou sur vos jambes. Une photo envoyée sur WhatsApp, et nous vous disons gratuitement de quoi il retourne.',
    items: [
      {
        nom: 'L’adulte, un point brun qui saute',
        texte: 'Taille d’une tête d’épingle (**1 à 3 mm**), teinte chocolat, pas d’ailes, silhouette **écrasée de profil** : l’adulte se trahit surtout par sa détente, un bond de 18 cm vers le haut, 33 cm vers l’avant. Brossez un berger allemand ou un persan, la récolte sera dominée par l’espèce féline : plus de **90 %** des puces relevées sur chiens et chats. Ces sauteuses ne forment qu’un vingtième de la colonie (**5 %**).',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte, la sauteuse qui vise vos chevilles à Villeneuve-Saint-Georges, que la maison abrite un chien ou un chat.' },
      },
      {
        nom: 'La larve, au ras du sol',
        texte: 'Fine, claire, allongée, la larve ne vit pas sur l’animal et reste au sol : au fond du panier, dans un tapis, sous le lit, dans les rainures du parquet. Elle forme environ **35 %** de la population. Face à elle, l’aspirateur peine : neuf œufs sur dix (**90 %**) quittent la moquette, mais une larve sur quatre tout au plus (**15 à 27 %**). D’où l’intérêt d’un produit appliqué au sol, en renfort du ménage.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : à Villeneuve-Saint-Georges comme ailleurs, elle se tient dans les fibres du tapis ou les fentes du plancher.' },
      },
      {
        nom: 'Le cocon, tapi au pied des murs',
        texte: 'Au terme de sa croissance, la larve s’enferme dans un **cocon** discret, accroché au bas d’une plinthe, dans un angle ou sous un meuble. Protégée par cette enveloppe, la puce adulte supporte **jusqu’à un an** d’attente au frais. Voilà pourquoi des sauteuses réapparaissent pendant **deux semaines** environ après notre passage : elles quittent des cocons déjà tissés ce jour-là.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** alignés le long d’une plinthe : dans un appartement villeneuvois inoccupé, ils peuvent attendre le prochain occupant.' },
      },
      {
        nom: 'Les piqûres, sous le genou',
        texte: 'Des petits boutons rouges, regroupés, qui démangent, localisés le plus bas des jambes : la puce part du sol et son saut l’arrête là. Les piqûres de punaise de lit ou de moustique se répartissent autrement ([puce, punaise ou moustique : faire la différence](/blog/piqures-punaise-puce-ou-moustique-difference)). Une piqûre qui s’infecte ou gonfle mérite l’avis d’un pharmacien ou d’un médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : à Villeneuve-Saint-Georges aussi, elles se concentrent sur les chevilles et les mollets.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-Saint-Georges au quotidien : grands ensembles, maisons à jardin, logements vacants et rails',
    paras: [
      'Au **quartier Nord**, près du carrefour Pompadour, les barres et tours (**Thimmonier**, **Guynemer**, **Graviers**, **Sellier**, **La Passerelle**) forment un quartier prioritaire en pleine réhabilitation ; une partie déborde même sur Valenton, au point de porter son code postal. Comme au Bois Matar, caves, vide-ordures et locaux communs relient les logements entre eux. Un rongeur ou un chat errant qui s’y installe peut laisser des puces qui gagnent les appartements du bas (NPIC). Inutile alors de traiter un seul logement : nous prévenons le bailleur et organisons, si besoin, une [dératisation à Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges) des parties communes.',
      'L’Insee, cité par Wikipédia, compte **7,3 %** de logements vacants en 2023. Un appartement qui reste fermé quelques semaines après le départ d’un locataire propriétaire d’un chat garde ses cocons dans la moquette, et l’université du Kentucky observe que l’éclosion des adultes peut alors attendre l’arrivée des nouveaux occupants. Si vous êtes piqué dès l’emménagement, photographiez tout, datez, écrivez au bailleur. Le même phénomène frappe au retour d’un long séjour hors de chez soi ([puces après les vacances ou dans un logement inoccupé](/blog/puces-retour-de-vacances-logement-vide)).',
      'Ville cheminote depuis l’arrivée du rail en **1847**, Villeneuve-Saint-Georges garde partout la trace des voies : deux gares du **RER D**, la grande ceinture, le triage, des talus et des friches. Ces emprises peuvent abriter une petite faune (chats errants, rongeurs) qui peut, selon l’organisme américain NPIC, apporter des puces. Un foyer sans animal, piqué dans une maison proche des voies, oriente donc l’enquête vers le jardin, la cave ou le vide sanitaire. Notre article sur [les puces dans une maison sans animal](/blog/puces-maison-sans-animal) détaille les autres pistes.',
      'Dernier acteur, le climat de votre salon. De l’œuf à l’adulte, comptez entre **12 et 174 jours** suivant la chaleur et l’humidité. À l’extérieur, la belle saison anime les jardins du Val Saint-Georges et les promenades le long de l’Yerres. À l’intérieur, le chauffage entretient une tiédeur constante au ras du sol, si bien que la reproduction ne connaît pas de trêve : en janvier, n’attendez pas le printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Villeneuve-Saint-Georges (94190) : notre méthode en quatre temps',
    etapes: [
      { t: 'Comprendre avant de chiffrer', x: 'Animal ou pas d’animal ? Emménagement récent ? Retour de congés ? Meuble chiné ou récupéré ? Ces questions guident tout le reste. Un cliché suffit pour valider le diagnostic et chiffrer : **dès 120 € TTC** en appartement, estimation au cas par cas pour une maison ou un commerce ([combien coûte l’intervention](/tarifs/puces)).' },
      { t: 'Repérer les foyers', x: 'Le technicien commence par le coin où dort l’animal, puis suit son parcours : canapé, tapis, rainures du parquet, bas des plinthes, dessous des lits. Dans une maison du Val Saint-Georges ou de Blandin-Belleplace, il visite aussi sous-sol, garage et combles ; dans une résidence du quartier Nord, il relève les indices de rongeurs au niveau des caves.' },
      { t: 'Traiter sols et tissus', x: 'Le technicien couvre planchers, bas de murs et tissus d’un **insecticide pro enrichi d’un régulateur de croissance**, qui empêche œufs et larves d’atteindre l’âge adulte. Puis vient la **vapeur sèche**, sur l’assise du canapé, les coussins, le panier. L’animal ne relève pas de notre métier : c’est le rendez-vous chez son vétérinaire qui détermine notre date.' },
      { t: 'Accompagner la suite', x: 'Une quinzaine de jours durant, de nouvelles puces émergent. Votre rôle : aspirateur quotidien (ou tous les deux jours), pas de seau d’eau sur le sol, sac évacué sur-le-champ. Un mois après, encore des piqûres ? Nouveau passage **si besoin**, couvert par notre **garantie d’un an** ; l’attestation pour le bailleur vous est remise dès la première visite.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Villeneuve-Saint-Georges (94190) : cinq scénarios de terrain',
    cas: [
      { t: 'Un studio du centre repris en cours de rénovation', x: 'Immeuble ancien, parquet usé, appartement resté vide entre deux locataires : les piqûres commencent dès la première nuit. Le précédent occupant avait un chat, et les cocons attendaient dans les joints. Nous traitons tout le logement et remettons une attestation, utile pour demander au bailleur de prendre la facture en charge.' },
      { t: 'Le chien du Val Saint-Georges qui vit dehors et dedans', x: 'Jardin le jour, canapé le soir : le chien rapporte des puces malgré sa pipette, déposées sous la terrasse par les chats du voisinage. Le vétérinaire adapte sa protection ; nous traitons la maison, et vous indiquons quels recoins du jardin dégager pour y faire entrer la lumière.' },
      { t: 'Des piqûres sans animal au Bois Matar', x: 'Pas de chat, pas de chien, et des chevilles piquées au rez-de-chaussée. Dans une tour avec caves, la piste du rongeur ou du chat errant au sous-sol passe en premier. Nous traitons l’appartement et transmettons nos constats au bailleur ; une intervention contre les [souris à Villeneuve-Saint-Georges](/souris/villeneuve-saint-georges) dans les parties communes coupe la source.' },
      { t: 'Une maison de Triage après un été fermé', x: 'Partis deux mois, chat en garde chez des proches : au retour, la maison pique dès le premier soir. Les puces formées sont restées dans leurs cocons pendant l’absence. Chaque pièce où le chat vivait avant le départ reçoit le traitement, puis nous laissons un programme d’aspiration.' },
      { t: 'Un fauteuil chiné qui pique', x: 'Pas d’animal, logement sain jusqu’ici, mais des boutons depuis l’arrivée d’un fauteuil d’occasion. Le traitement commence par le meuble, à la vapeur sèche, puis s’étend à la pièce et aux sols voisins. Conseil pour la suite : inspectez tout achat de seconde main avant de le rentrer.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Villeneuve-Saint-Georges : qui règle le traitement, du locataire au bailleur ?',
    paras: [
      'Côté loi, le texte de référence date de 1989 : son article 6 impose de remettre au locataire un logement exempt de toute vermine, et la fiche « logement décent » de service-public.fr exclut elle aussi toute bête nuisible. Des piqûres dès la remise des clés désignent ainsi, en principe, le **propriétaire** comme payeur. Gardez une trace : courrier recommandé, clichés, date d’arrivée.',
      'Si c’est votre propre chat qui a introduit les insectes après des mois d’occupation, la note vous revient ordinairement. Tout bascule quand la colonie prospère au sous-sol, dans un local à vélos squatté par des matous ou au fond d’une cave où nichent des souris : à l’organisme **bailleur** ou au **syndic** d’agir, sachant que ce poste se range parmi les **charges récupérables**, rappelle service-public.fr.',
      'Au Bois Matar, aux Graviers ou ailleurs, mieux vaut alerter ensemble gardien, gestionnaire et voisinage de la cage : désinfester l’appartement du deuxième ne sert guère si la cave continue d’alimenter l’immeuble. Le document que nous remettons liste les pièces visitées et l’origine présumée ([location, copropriété : à qui la facture des nuisibles](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des puces dans un appartement à Villeneuve-Saint-Georges ?', a: 'Le traitement d’un appartement part de **120 € TTC**, avec un devis gratuit en amont. Maison avec jardin, infestation étendue, local commercial : tarif sur devis, établi à partir de vos photos ou d’un appel ([nos tarifs puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Villeneuve-Saint-Georges le dimanche ?', a: 'Oui, dimanche et jours fériés compris, au départ de Saint-Maurice. Un tout-petit piqué, un camion de déménagement réservé pour demain : dites-le d’emblée, l’horaire proposé en dépend.' },
    { q: 'J’habite un immeuble ancien du Centre, en pleine rénovation : les travaux peuvent-ils faire sortir des puces ?', a: 'Nos sources ne relient pas les travaux aux puces. En revanche, un appartement resté vide après un locataire qui avait un animal peut garder des cocons, prêts à éclore à l’arrivée d’occupants (université du Kentucky). Si vous êtes piqué dès l’entrée dans les lieux, prévenez le propriétaire par écrit.' },
    { q: 'Au quartier Nord, des puces sans animal chez moi : par où commencer ?', a: 'Descendez mentalement d’un étage : une souris dans un box, un chat qui dort près des compteurs, et des puces montent par l’escalier (les **rongeurs** et les **chats errants** en transportent, selon le NPIC). Prévenez l’organisme logeur, clichés joints. Restent deux pistes secondaires : mobilier de seconde main, locataire précédent.' },
    { q: 'Ma maison de Villeneuve-Triage longe les voies : les friches peuvent-elles amener des puces ?', a: 'Indirectement, oui : chats errants et rongeurs, s’ils s’abritent sur les talus, peuvent en porter. S’ils s’approchent de votre jardin ou de votre sous-sol, des puces peuvent suivre. Fermez les accès au vide sanitaire, dégagez les recoins ombragés et faites protéger votre animal par le vétérinaire.' },
    { q: 'Ma maison du Val Saint-Georges a un grand jardin : où les puces se cachent-elles dehors ?', a: 'Pas au milieu de la pelouse ensoleillée, que le soleil rend hostile aux jeunes puces, mais dans les coins frais et ombragés : sous la terrasse, au pied des haies, derrière le cabanon, dans la niche. Ce sont aussi les endroits où dorment les chats du voisinage.' },
    { q: 'Je promène mon chien le long de l’Yerres : risque-t-il d’attraper des puces ?', a: 'Les berges ombragées et les herbes hautes sont plus propices aux puces qu’une prairie au soleil, et d’autres animaux y passent. Un antiparasitaire prescrit par le vétérinaire protège le chien ; au retour, un brossage dehors limite les risques pour la maison.' },
    { q: 'J’habite une tour du Bois Matar avec un chat d’intérieur : comment a-t-il pu attraper des puces ?', a: 'Un chat qui ne sort pas peut en recevoir d’un rongeur au sous-sol, d’un ancien occupant, d’un tapis d’occasion. Le vétérinaire traite le chat, nous traitons l’appartement le même jour ou presque, panier et griffoir compris.' },
    { q: 'Mon logement de Blandin-Belleplace a été inondé en 2016 ou en 2018 : y a-t-il un lien avec les puces ?', a: 'Aucune de nos sources ne fait ce lien. Le cycle de la puce dépend de la température et de l’humidité, mais une infestation suppose d’abord une source : animal, rongeur, ancien occupant. Si vous êtes piqué, envoyez-nous une photo, nous chercherons l’origine sur place.' },
    { q: 'Je loge dans un immeuble HBM ancien : les vieux parquets favorisent-ils les puces ?', a: 'Ils leur offrent des cachettes : œufs, larves et cocons se glissent dans les fentes entre les lattes, hors d’atteinte de la brosse. Le traitement insiste sur ces joints et sur les plinthes ; après coup, l’embout plat de l’aspirateur doit parcourir chaque rainure tous les deux jours.' },
    { q: 'Le marché du Centre ou la gare peuvent-ils être une source de puces ?', a: 'Rien ne permet de le dire. Les puces voyagent avec un animal, un rongeur ou un objet infesté. Si vous êtes piqué, la question utile est plutôt : un animal vit-il chez vous, un meuble est-il arrivé récemment, des rongeurs passent-ils dans la cave ?' },
    { q: 'Mon vétérinaire et votre technicien doivent-ils passer le même jour ?', a: 'Idéalement, oui, ou à 48 heures d’écart. Un chien déparasité qui se couche sur un tapis infesté se recharge ; une maison assainie où revient un chat non protégé se recharge aussi. La prescription pour l’animal reste l’affaire du vétérinaire.' },
    { q: 'Combien de temps quitter le logement après votre passage ?', a: 'Jusqu’au séchage complet des surfaces ; le technicien vous donne l’heure de retour, qui dépend du produit. Sortez les animaux, couvrez l’aquarium en coupant sa pompe, et attendez que le sol soit sec avant de laisser un bébé jouer par terre.' },
    { q: 'Pourquoi aspirer tous les jours après le traitement ?', a: 'Les dernières puces quittent leur cocon au fil d’une quinzaine (université de Californie). Chaque passage d’aspirateur les emporte, avec neuf œufs sur dix pris dans la moquette. Le contenu file ensuite au conteneur de la rue, pas dans la poubelle de la cuisine.' },
    { q: 'Mon chat a-t-il pu attraper un ver à cause des puces ?', a: 'Oui, c’est envisageable : en se toilettant, un chat peut avaler une puce porteuse du ténia **Dipylidium caninum** ; un enfant bien plus rarement. Montrez l’animal au vétérinaire ; pour un enfant, voyez un médecin ou un pharmacien. Plus de puces, plus de ténia transmis par elles.' },
    { q: 'Les puces passent-elles l’hiver dans un appartement chauffé ?', a: 'Oui. Dehors, le froid ralentit leur développement ; dedans, des sols tièdes laissent le cycle se poursuivre, de 12 à 174 jours selon la température et l’humidité. Une infestation de février demande la même intervention qu’une infestation d’août.' },
    { q: 'Encore quelques puces deux semaines après : faut-il vous rappeler ?', a: 'Pas encore : des puces sortent des cocons formés avant le passage, et l’université du Kentucky admet qu’il en reste parfois quelques-unes plusieurs semaines. Au-delà de 4 semaines, rappelez-nous : la garantie 1 an prévoit un retour si besoin.' },
    { q: 'Comment être sûr que ce sont des puces et pas un autre insecte ?', a: 'Des piqûres groupées sous le genou sont un indice, mais pas une preuve. Capturez l’insecte sur un ruban adhésif et photographiez-le, ou passez par notre outil [identifier un nuisible](/identifier-nuisible) : votre **exterminateur** saura quel traitement prévoir.' },
    { q: 'Intervenez-vous contre les puces dans les communes voisines de Villeneuve-Saint-Georges ?', a: 'Oui, dans les communes limitrophes : [Valenton](/puces/valenton), [Choisy-le-Roi](/puces/choisy-le-roi), [Orly](/puces/orly), [Villeneuve-le-Roi](/puces/villeneuve-le-roi), de l’autre côté de la Seine, et [Vigneux-sur-Seine](/puces/vigneux-sur-seine), ainsi que dans l’ensemble du [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que nous envoyer pour un devis rapide ?', a: 'Quatre images : la bestiole, vos boutons, le panier, le revêtement de sol. Précisez la superficie, le quartier (Centre, Plateau, Triage, Val Saint-Georges…) et vos animaux, puis passez par WhatsApp ou par le **07 68 07 72 19**. Estimation sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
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
      titre: 'Se débarrasser des puces à Villeneuve-Saint-Georges (94190) : sept points clés',
      points: [
        '**Combien ?** Dès 120 € TTC pour un appartement ; maisons et locaux sur devis ([tarifs](/tarifs/puces)).',
        '**Où ?** Surtout au sol : 95 % des puces d’un foyer vivent dans le logement, pas sur l’animal.',
        '**D’où ?** Chat ou chien, précédent locataire, absence prolongée, rongeurs des caves, chats des talus, meuble chiné.',
        '**Comment ?** Produit pro à régulateur de croissance au sol et sur les tissus, buse vapeur pour coussins et panier.',
        '**Et l’animal ?** Il est confié au vétérinaire, au même moment que notre passage.',
        '**Après ?** Aspirateur quotidien pendant deux semaines, retour si besoin, garantie 1 an.',
        '**Urgence ?** Tous les jours de la semaine, tard compris, au départ de Saint-Maurice ; voiture neutre si vous le souhaitez.',
      ],
    },
    barometre: 'Taille, saut, ponte, cycle, part des œufs et des larves : chaque chiffre de cette page s’appuie sur une source publique listée plus bas. Pour aller plus loin, notre guide [les puces, tout savoir](/blog/puces-tout-savoir) et notre page [traitement des puces en Île-de-France](/services/puces).',
    interventionNote: 'Quel stade vise quel produit ? Réponse détaillée dans [les étapes de la vie d’une puce](/blog/cycle-de-vie-puce). Vous doutez encore de l’identité du coupable ? Répondez aux questions de [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Villeneuve-Saint-Georges : la boîte à outils de l’élimination des puces',
      intro: 'Chaque stade de la puce se réfugie dans un recoin différent : il faut donc combiner les outils, chacun avec son rôle.',
      items: [
        { t: 'Insecticide professionnel et régulateur de croissance', x: 'Réparti par un applicateur certifié sur le plancher, au pied des murs et sur le rembourrage, il foudroie l’adulte et condamne la relève. Pièce maîtresse du dispositif, il atteint l’invisible.' },
        { t: 'Vapeur sèche', x: 'Une vapeur à haute température et peu humide, sans produit, pour le canapé, les coussins et le matelas de l’animal.' },
        { t: 'Aspiration', x: 'L’appareil vide la moquette de ses œufs, nettement moins de ses larves agrippées : un auxiliaire précieux, avant comme après, mais pas une solution à lui seul.' },
        { t: 'Lavage à 60 °C', x: 'La veille, programme chaud pour la couverture du chien, le linge de lit et les housses ; tout ce qui refuse la machine ira sous la buse vapeur.' },
        { t: 'Pas de fumigène', x: 'Les entomologistes du Kentucky déconseillent ces diffuseurs face aux puces ; le traitement localisé des sols et des tissus atteint directement larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de choisir notre société de désinsectisation à Villeneuve-Saint-Georges',
      items: [
        { t: 'Le prix d’abord', x: 'Un appartement ? 120 € TTC minimum. Une maison, un local ? Chiffrage offert sur simple cliché, toujours avant de prendre la route.' },
        { t: 'La source ensuite', x: 'Animal, ancien occupant, absence prolongée, rongeurs, chat errant, meuble d’occasion : nous cherchons l’origine pour éviter la rechute.' },
        { t: 'Tout le logement', x: 'Chaque pièce où passe l’animal, ses tissus, son couchage, pas seulement la pièce où l’on se gratte.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits professionnels autorisés, une application maîtrisée, des consignes nettes pour les enfants et les animaux.' },
        { t: 'Un véhicule banalisé', x: 'Sur demande, pour que personne dans l’immeuble ne sache ce qui nous amène.' },
        { t: 'Garantie et attestation', x: 'Garantie 1 an, retour si besoin, attestation pour le propriétaire ou le syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villeneuve-Saint-Georges : préparer le logement contre les puces',
      faire: [
        'Aspirer **toutes les pièces**, plinthes, canapé et dessous de lits compris, puis jeter le **sac dehors**.',
        'Lancer une machine à **60 °C** : couverture du chat, linge de lit, housses amovibles.',
        'Fixer un rendez-vous chez le **vétérinaire** à la date de notre passage.',
        'Dégager les **sols** : jouets, chaussures, sacs, linge.',
        'Photographier **l’insecte**, **les piqûres** ou le panier pour le devis.',
      ],
      eviter: [
        'Les **fumigènes** et bombes du commerce.',
        'Laver le sol **à grande eau** la veille.',
        'Déménager le panier dans **une autre pièce**.',
        'Laisser l’animal **sans protection** en comptant sur le seul traitement du logement.',
        'Stocker les textiles infestés **à la cave** ou dans un box.',
      ],
      note: 'Pas d’animal et des piqûres quand même ? Lisez [des puces dans une maison sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'Trois paramètres fixent le coût d’un traitement anti-puces villeneuvois : les mètres carrés, les pièces que l’animal occupe, la nature du sol (plancher, moquette, carrelage). Le chiffre vous parvient au téléphone ou après photo, jamais une fois la porte franchie.',
    garantie: {
      titre: 'Des puces encore là après le traitement à Villeneuve-Saint-Georges : la garantie',
      paras: [
        'Croiser une puce dix jours après notre visite ne signe pas un échec. Les cocons formés avant le passage se vident peu à peu, et l’université du Kentucky admet quelques rescapées sur plusieurs semaines. Aspirez, patientez, le produit continue d’agir au sol.',
        'Un mois écoulé, et la gêne persiste ? Un second traitement devient envisageable. Durant **douze mois**, le technicien repasse **si besoin**, mais commence par identifier ce qui entretient le problème : chien sans pipette, souris en cave, chat de gouttière, chambre d’amis négligée.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et établissements de Villeneuve-Saint-Georges : les puces à l’échelle d’un immeuble',
      intro: 'Grands ensembles du Nord et du Plateau, HBM, immeubles anciens du centre : quand la source est commune, plusieurs logements sont touchés. Compte rendu à chaque passage.',
      items: [
        { t: 'Bailleurs sociaux et syndics', x: 'Recherche de la source dans les caves et locaux communs (rongeurs, chats installés), traitement des parties communes et des logements touchés, coordination avec la dératisation.' },
        { t: 'Propriétaires et gestion locative', x: 'Traitement d’un logement vacant avant l’entrée d’un nouveau locataire, quand le précédent avait un animal, avec attestation pour le dossier.' },
        { t: 'Établissements de soins et d’hébergement', x: 'Résidences, foyers, établissements de santé : interventions par chambre, aux horaires définis avec la direction, sur devis.' },
        { t: 'Commerces et locaux accueillant des animaux', x: 'Toilettage, pension, refuge : traitement régulier des sols et des textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : éviter le retour des puces à Villeneuve-Saint-Georges',
      items: [
        { t: 'L’antiparasitaire', x: 'Régulier, choisi avec le vétérinaire : il protège l’animal et, du même coup, le logement.' },
        { t: 'L’aspirateur', x: 'Un passage régulier sur les sols, les plinthes et le canapé enlève les œufs avant qu’ils n’éclosent.' },
        { t: 'Le panier', x: 'Coussin et plaids de l’animal en machine à 60 °C de façon régulière.' },
        { t: 'Le jardin', x: 'Dégagez le dessous des terrasses, le pied des haies et l’arrière des abris : le soleil dessèche les jeunes puces.' },
        { t: 'Les caves', x: 'Signalez toute trace de rongeur au gestionnaire : une colonie au sous-sol peut ramener des puces dans les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Villeneuve-Saint-Georges (94190) : joignables 7j/7',
      paras: [
        'Nouveau-né couvert de boutons, cartons bloqués sur le palier, grand-mère qui veille toute la nuit : voilà nos **urgences**, traitées avant le reste, y compris tard le soir ou un jour férié.',
        'Une image par WhatsApp, un coup de fil au **07 68 07 72 19**, et le montant tombe avec une heure de rendez-vous. Votre **exterminateur de puces** part de Saint-Maurice, matériel de pulvérisation et vaporisateur dans le coffre, et traite chaque pièce dès son arrivée.',
      ],
    },
    mairieNote: 'Souris dans les caves, colonie de chats sous la passerelle d’un immeuble : quand vos puces viennent d’un espace collectif, écrivez d’abord à l’organisme **bailleur** ou au **syndic**. Sans réponse, et si la salubrité de la résidence se détériore, tournez-vous vers la mairie, garante de l’hygiène sur son territoire.',
  },
}

export default fiche
