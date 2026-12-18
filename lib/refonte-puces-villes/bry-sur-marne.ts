// Puces à Bry-sur-Marne : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/bry-sur-marne.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94015', 'Bry-sur-Marne')
const WIKI = wiki('Bry-sur-Marne', 'Marne et îles, village médiéval, lotissements, logement, climat, écoles, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Maison de quai qui regarde la Marne, pavillon des coteaux posé sur l’ancien domaine seigneurial, deux-pièces à deux pas du RER A, résidence secondaire qu’on rouvre en avril : à Bry-sur-Marne, la puce loge dans le plancher et le canapé plus que dans le pelage. Notre méthode : trouver par où elle est entrée, puis mener un traitement de toute la maison.',
  societe: {
    titre: 'Société de désinsectisation à Bry-sur-Marne (94360) : des coteaux aux îles, la puce se traque au ras du sol',
    paras: [
      'Le chien se gratte, vos chevilles se couvrent de boutons, et l’instinct pousse à peigner l’animal. Erreur de cible : sur toute une colonie de puces, à peine **5 %** vivent sur lui ; les **95 %** restants, à l’état d’œufs, de larves ou de cocons, occupent la maison. Voilà la réserve cachée, glissée sous les lames du parquet, au fond des tapis, entre les coussins, dans la corbeille, que notre **société de désinsectisation** vient débusquer à Bry-sur-Marne.',
      'Selon l’Insee, **18 503 Bryards** vivent ici sur **3,34 km²**. La rivière ferme la commune au nord comme à l’ouest, et deux îles en dépendent, l’**île d’Amour** et l’**île du Moulin**. Wikipédia raconte qu’en **1859** le domaine du château, qui s’étendait alors sur deux tiers du sol communal, fut découpé en lots : Bry cessa d’être agricole pour devenir résidentielle. En 2020, **35,3 %** des logements y étaient encore des maisons individuelles, face à **61,6 %** d’appartements. Une maison à jardin et un trois-pièces sur le plateau n’offrent pas les mêmes planques aux larves.',
      'Partis de **Saint-Maurice**, nos techniciens **Certibiocide** se déplacent sept jours sur sept, le soir y compris, samedi et dimanche aussi. Quand un rongeur a semé les puces, la même équipe s’occupe des [souris à Bry-sur-Marne](/souris/bry-sur-marne) ou conduit une [dératisation à Bry-sur-Marne](/deratisation/bry-sur-marne) ; pour des boutons qui ressembleraient plutôt à des [punaises de lit à Bry-sur-Marne](/punaises-de-lit/bry-sur-marne), une autre intervention existe, que nous menons aussi.',
    ],
  },
  chiffres: [
    { valeur: '5 546 hab/km²', texte: 'à Bry-sur-Marne, soit 18 503 personnes ramenées à 3,34 km² : une densité de ville-jardin, où le chat file du gazon au fauteuil en une seconde.', source: GEO },
    { valeur: '35,3 %', texte: 'de maisons individuelles dans le parc de logements en 2020 (Wikipédia) : chez un tiers des foyers, terrasse, appentis ou sous-sol rejoignent la liste des endroits à visiter.', source: WIKI },
    { valeur: '25 œufs', texte: 'déposés chaque jour par une femelle de puce du chat, jusqu’à un cumul de 1 000 à 2 000 sur sa vie : une poignée d’adultes ramenés de la pelouse et le salon est colonisé.', source: WIKI_FELIS },
    { valeur: '2,8 %', texte: 'des logements bryards sont des résidences secondaires, quand le Val-de-Marne n’en compte que 1,9 % (Wikipédia, 2020) : une maison close tout l’hiver garde ses puces à l’abri du cocon jusqu’au retour de la famille (université du Kentucky).', source: WIKI },
  ],
  quartiers: {
    titre: 'Puces à Bry-sur-Marne : berges, îles, village médiéval, coteaux, plateau',
    intro: 'Longtemps, d’après Wikipédia, les Bryards ont vécu serrés près de la mairie, de l’église et du pont, avec deux écarts : la Garenne au nord-est, les rives et les îles au sud-ouest. Les lotissements ont ensuite grimpé sur les coteaux puis sur le plateau. Pour une invasion de puces, le type de logement compte davantage que l’adresse : terrain arboré, vieille bâtisse, immeuble récent ne cachent pas les larves au même endroit.',
    zones: [
      {
        nom: 'Le long de la rivière : quais et berges',
        texte: 'Au nord et à l’ouest, la commune bute sur la **Marne**. Sur les quais (le **quai Adrien-Mentienne**, le **quai Louis-Ferber**), des maisons font face au courant, abritées derrière murets et haies. Ces parcelles intéressent la puce pour leurs coins sombres : d’après le NPIC, la lumière directe dessèche les jeunes puces, tandis que l’ombre fraîche les épargne. Base de haie, plancher de terrasse, niche collée à un mur qui ne voit jamais le soleil : nos premiers regards se portent là quand le chien de la maison commence à se mordiller les flancs.',
        photo: photoVille('bry-sur-marne', 'bord-de-marne.jpg', 'Un sentier de berge sous les arbres au bord de la Marne à Bry', 'Un **chemin de berge** à l’ombre des arbres : sous ce couvert humide, les jeunes puces survivent bien mieux que sur une pelouse grillée par le soleil.', 'Aridd', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bord_de_Marne_%C3%A0_Bry-sur-Marne.jpg'),
      },
      {
        nom: 'Île du Moulin, île d’Amour : l’écart de la rive sud-ouest',
        texte: 'Les deux îles appartiennent à Bry. Wikipédia les rattache, avec les bords de Marne, à un hameau à part du sud-ouest, loin du bourg. Des jardins y glissent jusqu’à l’eau. Qu’un chat prenne l’habitude de dormir sous une terrasse surélevée ou dans une resserre entrouverte, et ses œufs tombent là ; le chien de la famille les récolte puis les sème sur le tapis du séjour. Une maison d’île se visite donc avec ses dépendances : selon l’université de Californie, au frais, l’insecte déjà formé peut rester tapi dans son cocon jusqu’à douze mois.',
        photo: photoVille('bry-sur-marne', 'ile-du-moulin.jpg', 'Les berges et les jardins de l’île du Moulin à Bry-sur-Marne', 'Les **jardins de l’île du Moulin**, au bord de l’eau : une resserre où un chat a dormi peut conserver des puces au cocon d’une saison à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Moulin_-_Bry-sur-Marne_(FR94)_-_2021-03-25_-_1.jpg'),
      },
      {
        nom: 'Le bourg médiéval : Grande Rue, rue du Four, bas de l’avenue du Général-Leclerc',
        texte: 'Bry est né au Moyen Âge d’un port et d’un bac, là où passe le pont d’aujourd’hui. Wikipédia y place le château des seigneurs, l’**église** de 1130, quelques demeures bourgeoises et des masures paysannes égrenées le long de la **Grande Rue**, de la **rue du Four** et du bas de l’**avenue du Général-Leclerc**. Dans ces vieux murs, les planchers ont pu bâiller, les plinthes se décoller, les caves garder leur fraîcheur : refuges parfaits pour une larve qui ne quitte jamais le sol. Notre traitement anti-puces y vise d’abord les rainures du parquet et le pied des cloisons, deux zones où l’aspirateur glisse sans rien attraper.',
        photo: photoVille('bry-sur-marne', 'rue-du-four.jpg', 'La rue du Four avec passage piéton, grille, haie et grands arbres à Bry-sur-Marne', 'La **rue du Four**, tracée dès le bourg médiéval : sous un vieux parquet, larves et cocons de puces trouvent des rainures à leur mesure.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Four_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_2.jpg'),
      },
      {
        nom: 'Coteaux et lotissements nés du domaine seigneurial',
        texte: 'Après le découpage de 1859, d’autres lotissements ont suivi : La Pépinière (1892), le parc du château (1896), la Garenne (1899), bâtis d’abord, dit Wikipédia, pour des Parisiens aisés en quête de résidence secondaire, séduits par les coteaux et la rivière. Il en reste des rues de pavillons, de jardins et de haies mitoyennes. L’histoire se répète : un matou du quartier traverse trois clôtures, fait la sieste sous un appentis, et le chien d’à côté rafle les œufs en flairant l’endroit. La pipette protège l’animal ; elle ne vide pas la maison des larves déjà installées, d’où une pulvérisation des sols.',
        photo: photoVille('bry-sur-marne', 'parc-des-coudrais.jpg', 'Une statue sur sa colonne au milieu des massifs du parc des Coudrais à Bry', 'Les **massifs du parc des Coudrais** : dans l’ombre des arbustes, les jeunes puces tiennent le coup, quand une pelouse en plein soleil les assèche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Statue_Femme_Parc_Coudrais_-_Bry-sur-Marne_(FR94)_-_2022-02-13_-_1.jpg'),
      },
      {
        nom: 'Sur le plateau : hauts de Bry, écoles et familles',
        texte: 'Les « Hauts de Bry » abritent le groupe scolaire **Paul-Barillet** et le siège de l’**INA**, qui selon Wikipédia emploie plus que toute autre structure de la commune. Ailleurs dans la ville : collège et école **Henri-Cahn**, écoles **Étienne-de-Silhouette** (ex-écoles de la Pépinière), et un lycée international ouvert en 2015 à cheval sur Noisy-le-Grand et Bry. Chez une famille, l’alerte vient d’abord des mollets des petits qui jouent sur la moquette, car une puce ne bondit pas au-dessus de 18 cm. Dans un logement neuf jamais habité, oubliez l’hypothèse des cocons laissés par un prédécesseur ; restent l’animal, une commode chinée, une souris au parking.',
        photo: photoVille('bry-sur-marne', 'ecole-henri-cahn.jpg', 'Façade de briques et porte cintrée de l’école Henri-Cahn, à Bry-sur-Marne', 'L’**école Henri-Cahn** : quand un écolier rentre avec des boutons serrés aux chevilles, ce sont les sols de la maison qu’il faut inspecter.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_Cahn_Bry_Marne_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Bry-sur-Marne : quatre images pour ne pas se tromper',
    intro: 'Trop vive pour poser, la puce se dénonce par ses autres stades et par les marques qu’elle laisse. Rapprochez vos observations de ces quatre photos ; s’il reste une hésitation, un cliché expédié sur WhatsApp nous suffit, et l’identification ne vous coûte rien.',
    items: [
      {
        nom: 'L’adulte, sombre et plat comme une lame',
        texte: 'De **1 à 3 mm**, couleur brun foncé, sans ailes, le corps écrasé sur les côtés, il bondit de **18 cm** vers le haut et de **33 cm** vers l’avant. Que l’hôte soit chien ou chat, plus de **90 %** des puces prélevées sur lui sont des **puces du chat**. L’adulte pèse peu dans le total, **5 %** des effectifs : pour chaque puce aperçue, dix-neuf autres individus, œufs, larves ou cocons, se cachent dans la maison.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : c’est elle qui pique, sur un quai de Marne comme au-dessus de la gare du RER A.' },
      },
      {
        nom: 'La larve, petit asticot pâle des tapis',
        texte: 'Blanchâtre, étirée, dépourvue de pattes, elle ne monte jamais sur l’animal : on la trouve dans la laine du tapis, sous les coussins, au fond de la corbeille ou dans les rainures du parquet. Elle compte pour **35 %** d’une population. Passé sur une moquette, l’aspirateur ramasse à peu près **90 % des œufs** mais seulement **15 à 27 % des larves** ; c’est la raison d’être du traitement des sols.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans une maison bryarde, elle reste collée au plancher, dans la corbeille ou sous le tapis.' },
      },
      {
        nom: 'Le cocon, le stade qui patiente',
        texte: 'Sa croissance terminée, la larve se tisse un **cocon** difficile à voir, calé contre une plinthe, sous un buffet, au creux d’un angle. On en compte **10 %** dans une colonie. À l’intérieur, l’insecte adulte peut attendre **un an** si la pièce reste fraîche : une maison de vacances ou une remise close ne s’assainit pas en une saison. Même après notre pulvérisation avec régulateur de croissance, de nouveaux adultes émergent durant **une quinzaine de jours** (université de Californie).',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** en file contre une plinthe : dans une maison fermée depuis l’automne, ils guettent le retour des occupants.' },
      },
      {
        nom: 'Les piqûres, semées autour des chevilles',
        texte: 'Plusieurs petites papules rouges, groupées, qui démangent, réparties sur les chevilles et le bas des mollets : la puce saute depuis le sol et plafonne à 18 cm. Moustiques et punaises de lit marquent la peau autrement ([repérer les différences](/blog/piqures-punaise-puce-ou-moustique-difference)). En cas d’infection ou de forte réaction, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Un amas de **piqûres de puces** : à Bry comme partout, chevilles et mollets en reçoivent l’essentiel.' },
      },
    ],
  },
  local: {
    titre: 'Bry-sur-Marne au fil de l’année : maisons fermées, terrains, rongeurs, chauffage',
    paras: [
      'Situation bien bryarde : le logement que personne n’occupe. Wikipédia relève pour 2020 **2,8 %** de résidences secondaires et **5,9 %** de logements vacants. Tant que la maison reste muette, les puces formées n’ont pas de raison de sortir ; l’université du Kentucky constate même que, dans un local inhabité, l’émergence peut être repoussée jusqu’à l’arrivée de nouveaux occupants. Le jour où l’on ouvre les volets, les mollets sonnent l’alarme. Les bons réflexes (aspirateur dans chaque pièce, sac jeté dehors, appel si les boutons persistent) sont expliqués dans [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide).',
      'Autre trait local : **64,4 %** des habitants possédaient leur logement en 2020 (Wikipédia), ce qui place bien des familles aux commandes de leur maison et de leur terrain. Nous ne pulvérisons pas la pelouse, mais le jardin fait partie de l’enquête : coin d’ombre, stère de bois, cabane à outils, plancher de terrasse, couchage du chien dehors. Les éclaircir et les assécher prive les jeunes puces de leur abri, puisque le soleil les dessèche.',
      'Troisième hypothèse, réservée aux foyers sans animal. Le NPIC compte rongeurs et faune sauvage parmi les animaux capables d’apporter des puces. Souris logée au sous-sol, rongeur nichant près d’un soupirail, chat errant réfugié sous un escalier extérieur : leurs puces montent ensuite vers les chambres. Avant tout traitement, nous écartons ou confirmons la piste des [souris à Bry-sur-Marne](/souris/bry-sur-marne) ; d’autres causes, comme le fauteuil récupéré, sont passées en revue dans [puces à la maison sans animal](/blog/puces-maison-sans-animal).',
      'Reste le thermomètre. Wikipédia classe Bry en climat océanique altéré, hiver froid compris. Au jardin, le développement ralentit quand il gèle ; au salon chauffé, le cycle complet suit son cours, de **12 à 174 jours** selon la chaleur et l’humidité ambiantes. Découvertes en novembre, les puces se traitent en novembre, pas au printemps suivant.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Bry-sur-Marne (94360) : quatre étapes, de l’appel au suivi',
    etapes: [
      { t: 'D’abord, quelques questions', x: 'Chien, chat ? Installés ici depuis combien de temps ? De retour de voyage ? Un meuble acheté en brocante, des crottes de souris vers la chaudière ? Vos réponses dessinent le traitement. D’après le cliché que vous nous transmettez, nous validons qu’il s’agit bien de puces et posons un chiffre : **dès 120 € TTC** l’appartement, devis spécifique pour une maison à jardin ou un local ([le tarif détaillé](/tarifs/puces)).' },
      { t: 'Ensuite, la tournée des cachettes', x: 'Notre technicien part du couchage de l’animal et remonte ses itinéraires : sofa, tapis, chambres, fentes du plancher, plinthes. Dans une maison des quais ou des coteaux, il descend au sous-sol, ouvre la cabane de jardin et jette un œil sous les toits ; dans un immeuble, il guette près des caves les traces de rongeurs. Sans animal au foyer, c’est cette tournée qui révèle l’origine.' },
      { t: 'Puis le traitement des sols et des tissus', x: 'Planchers, bas des murs, textiles d’ameublement reçoivent un **insecticide à usage professionnel couplé à un régulateur de croissance**, lequel bloque œufs et larves avant le stade adulte. La **vapeur sèche** se charge du canapé, des coussins, du panier. Le chien ou le chat, lui, est soigné par son vétérinaire : nous calons notre date sur la sienne pour frapper des deux côtés.' },
      { t: 'Enfin, quinze jours de vigilance', x: 'Des adultes continuent d’émerger une quinzaine de jours. Aspirateur tous les jours ou un sur deux, sac évacué dans la poubelle de la rue, pas de serpillière détrempée. Encore des puces **passé 4 semaines** ? Il peut falloir recommencer le traitement : la **garantie 1 an** nous fait revenir **si besoin**. L’attestation, elle, part chez le bailleur ou le syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Bry-sur-Marne (94360) : cinq histoires qui ressemblent à la ville',
    cas: [
      { t: 'Le chien des quais qui se gratte après chaque sortie', x: 'Pipette à jour, le chien se gratte quand même au retour du jardin. Sous la terrasse côté Marne, contre une haie épaisse, un chat du voisinage a établi son dortoir. Traitement de la maison d’un côté, conseils de l’autre : quels recoins dégager pour que la lumière y entre.' },
      { t: 'La maison de famille rouverte au printemps', x: 'Close depuis la Toussaint, elle paraissait intacte ; le premier soir, les enfants se couchent avec des boutons plein les jambes. Les adultes patientaient dans leurs cocons. Nous traitons chaque pièce où dormait l’animal avant la fermeture, sous-sol inclus, et pas uniquement la chambre des enfants.' },
      { t: 'Le parquet centenaire d’une maison du bourg', x: 'Non loin de la Grande Rue, malgré un aspirateur passé matin et soir, les puces reviennent. Œufs et larves se sont réfugiés dans les rainures, que la brosse survole. Le traitement cible ces fentes et le pied des plinthes, puis l’embout fin de l’aspirateur prend la suite.' },
      { t: 'Piqué sans animal dans un immeuble près du RER', x: 'Pas un poil de chat dans ce logement, mais des chevilles criblées chaque soir. Quelques crottes de souris vers les caves livrent l’explication. Nous traitons l’appartement et recommandons au syndic une [dératisation à Bry-sur-Marne](/deratisation/bry-sur-marne) du sous-sol, sans laquelle tout recommencerait.' },
      { t: 'Le studio loué après un occupant qui avait un chat', x: 'Ménage fait, clés remises ; huit jours après, le nouveau locataire se gratte. Le chat de l’ancien a laissé des cocons sous les plinthes. Après notre passage, une attestation permet au locataire de saisir son propriétaire, qui devait remettre un logement indemne de parasites.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Bry-sur-Marne : à qui revient la note, du propriétaire occupant au syndic ?',
    paras: [
      'Près de deux Bryards sur trois sont propriétaires : chez soi, l’affaire est simple, le traitement est pour soi. Côté location, le bailleur doit, d’après la loi de 1989 sur les rapports locatifs (6 juillet, article 6), livrer un logement **exempt de toute infestation d’espèces nuisibles et parasites** ; pour service-public.fr, un logement où vivent des animaux nuisibles n’est pas décent. Un locataire sans animal piqué dès son installation peut donc, en principe, se retourner vers le **propriétaire**.',
      'Si c’est votre propre compagnon qui a rapporté les puces une fois le bail signé, la facture vous reviendra le plus probablement. Lorsque l’origine se situe dans les espaces partagés (souris en sous-sol, chat errant installé dans un local), c’est au **syndic** ou au **bailleur** d’agir ; la désinsectisation de ces parties communes compte parmi les **charges récupérables** sur les locataires.',
      'Petit immeuble du bourg ou résidence plus récente, même conseil : alerter ensemble gestionnaire et voisins touchés, pour ne pas traiter un appartement tandis que la source continue de produire des puces à l’étage du dessous. Notre attestation énumère les pièces traitées et la cause probable ; le cadre complet figure dans [location, copropriété : qui paie contre les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des puces dans un appartement de Bry-sur-Marne ?', a: 'Pour un appartement, l’intervention démarre à **120 € TTC**, devis offert et transmis avant tout déplacement. Maison avec terrain, infestation massive ou local d’activité : chiffrage sur devis ([nos tarifs anti-puces](/tarifs/puces)).' },
    { q: 'Puis-je vous faire venir en urgence à Bry un soir de semaine ou un dimanche ?', a: 'Oui. Nous roulons depuis Saint-Maurice chaque jour, soirées et week-ends inclus. Bébé piqué, emménagement le lendemain : précisez-le dès l’appel, l’horaire en tiendra compte.' },
    { q: 'Ma maison donne sur un quai de la Marne : l’humidité des berges attire-t-elle les puces ?', a: 'D’après le NPIC, les jeunes puces supportent l’ombre humide et redoutent le soleil, qui les dessèche. Côté jardin, aérez le dessous de la terrasse, le pied des haies, la cabane. À l’intérieur, la riposte reste la même qu’ailleurs : sols, textiles, couchage.' },
    { q: 'Sur l’île du Moulin, notre resserre reste fermée tout l’hiver : des puces peuvent-elles y survivre ?', a: 'Oui, si un chat ou un rongeur s’y est abrité : au frais, l’insecte formé peut patienter douze mois dans son cocon (université de Californie). Ouvrez, aspirez le sol, jetez les vieux coussins, et n’y faites pas dormir votre animal avant.' },
    { q: 'Pourquoi notre résidence secondaire bryarde nous accueille-t-elle avec des piqûres à chaque retour ?', a: 'Dans un logement que personne n’habite, les puces peuvent différer leur sortie jusqu’au retour des occupants (université du Kentucky). Dès l’arrivée, aspirez toutes les pièces, sortez le sac, et appelez-nous si les boutons continuent.' },
    { q: 'Maison ancienne vers la rue du Four, parquet d’origine : par où commencer ?', a: 'Par les rainures. Œufs, larves et cocons s’y glissent là où l’aspirateur passe sans effet. Nous insistons sur ces joints et le bas des plinthes ; ensuite, un embout plat dans les fentes, quotidiennement ou presque.' },
    { q: 'Le chat des voisins fait la sieste dans notre jardin des coteaux : faut-il s’en méfier ?', a: 'Là où il se couche, sous l’appentis ou contre la haie, il peut lâcher des œufs que votre propre animal rapportera au salon. Protégez ce dernier avec le vétérinaire et faites entrer la lumière dans ces recoins.' },
    { q: 'Mon chien longe la Marne chaque matin : risque-t-il d’en rapporter ?', a: 'Moins à cause du lieu que des rencontres avec d’autres animaux et des fourrés humides. Antiparasitaire choisi par le vétérinaire, inspection rapide du pelage au retour : deux habitudes simples et utiles.' },
    { q: 'Nous emménageons dans un immeuble neuf du plateau : des puces sont-elles possibles ?', a: 'Sans occupant avant vous, exit l’hypothèse d’un animal précédent. Il reste le vôtre, un meuble chiné, une souris au parking. Envoyez-nous la photo d’une piqûre ou de l’insecte : réponse gratuite.' },
    { q: 'Je loue dans un petit immeuble ancien près de la Grande Rue, caves comprises : vers qui me tourner si je suis piqué sans animal ?', a: 'Vers le syndic ou le propriétaire, par courrier avec photos. Les caves appartiennent aux parties communes ; une souris ou un chat errant qui y loge peut faire monter des puces. Votre appartement se traite à part s’il est atteint.' },
    { q: 'Les souris de ma cave peuvent-elles m’avoir apporté ces puces ?', a: 'C’est possible : le NPIC cite les rongeurs parmi les animaux capables d’introduire des puces. Si nous voyons leurs traces, nous traitons les puces et proposons une intervention contre les [souris à Bry-sur-Marne](/souris/bry-sur-marne), sans quoi la source resterait active.' },
    { q: 'Doit-on pulvériser aussi le jardin ?', a: 'Notre produit s’emploie à l’intérieur. Au jardin, mieux vaut retirer les cachettes sombres et humides : branches basses élaguées, bois rangé, vieux coussins rentrés. Le soleil se charge du reste en desséchant les jeunes puces.' },
    { q: 'Le chien et la maison : traitement le même jour ou pas ?', a: 'Le même jour de préférence, ou à un ou deux jours près. Traité seul, l’animal reprend des puces au sol ; traitée seule, la maison récupère celles que l’animal transporte encore. Le produit adapté au chien, c’est le vétérinaire qui le choisit.' },
    { q: 'Au bout de combien de temps peut-on rentrer avec les enfants et le chat ?', a: 'Une fois les sols bien secs, à l’heure fixée par le technicien selon le produit. Le chat attend chez un proche, l’aquarium reste couvert pompe arrêtée, et les tout-petits ne se roulent sur le tapis qu’après séchage complet.' },
    { q: 'Six jours après votre visite, j’aperçois encore des puces : normal ?', a: 'Tout à fait : des adultes émergent pendant une quinzaine de jours environ (université de Californie). Ne lâchez pas l’aspirateur ; si des puces sont toujours là passé quatre semaines, un appel suffit, la garantie prévoit un retour si besoin.' },
    { q: 'Et si je tentais d’abord une bombe insecticide du supermarché ?', a: 'Contre les puces, l’université du Kentucky ne recommande pas ces produits. Larves et cocons, enfoncés dans les fibres et les rainures, échappent au brouillard ; un produit appliqué au contact du sol et des tissus les atteint.' },
    { q: 'Une puce peut-elle donner des vers ?', a: 'Par un détour : le chien ou le chat qui avale une puce peut héberger le ténia **Dipylidium caninum**, et un enfant aussi, plus rarement. Vétérinaire pour l’animal ; médecin ou pharmacien pour l’enfant. Débarrasser la maison des puces rompt la chaîne.' },
    { q: 'Notre chat ne met jamais une patte dehors : d’où viennent ses puces ?', a: 'D’un rongeur au sous-sol, d’un occupant précédent qui avait un animal, d’un meuble d’occasion. Le vétérinaire soigne le chat ; votre **exterminateur** passe au crible son couchage, son arbre à chat et les sols ([les étapes du cycle de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Vous déplacez-vous dans les villes qui touchent Bry-sur-Marne ?', a: 'Oui : [Le Perreux-sur-Marne](/puces/le-perreux-sur-marne) à l’ouest, [Villiers-sur-Marne](/puces/villiers-sur-marne) à l’est, [Champigny-sur-Marne](/puces/champigny-sur-marne) au sud, et Noisy-le-Grand au nord, comprise dans notre page [Seine-Saint-Denis](/puces/seine-saint-denis). Le reste du [Val-de-Marne](/puces/val-de-marne) est couvert aussi.' },
    { q: 'Que mettre dans ma demande de devis ?', a: 'Si possible une puce capturée, sinon les boutons, le panier et le type de sol ; ajoutez la surface, maison ou appartement, et l’animal présent. Par WhatsApp ou au **07 68 07 72 19**, rien à payer pour l’estimation.' },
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
      titre: 'Se débarrasser des puces à Bry-sur-Marne (94360) : le résumé en sept lignes',
      points: [
        '**Prix** : dès 120 € TTC le traitement d’un appartement, estimation gratuite pour une maison à jardin ou un commerce ([voir la grille](/tarifs/puces)).',
        '**La maison d’abord** : planchers, tapis, coussins et panier hébergent 95 % des puces.',
        '**Remonter à la cause** : animal, maison close des mois, chat voisin, souris en sous-sol, locataire précédent.',
        '**Traitement des sols et tissus** au pulvérisateur, régulateur de croissance inclus, vapeur sèche pour les assises.',
        '**Votre vétérinaire** soigne l’animal à la même période que notre venue.',
        '**Deux semaines d’aspirateur** quotidien, retour si besoin, garantie un an.',
        '**Urgence** : créneaux le soir et le week-end ; voiture banalisée si vous le souhaitez.',
      ],
    },
    barometre: 'Saut, ponte, patience au cocon, poids des stades cachés : derrière chaque nombre de cette page se trouve une source publique, citée en pied de page. Pour creuser : [les puces, tout savoir](/blog/puces-tout-savoir), ou notre page [puces : traitement en Île-de-France](/services/puces).',
    interventionNote: 'Comment l’œuf devient puce, et pourquoi le traitement vise aussi les stades invisibles : [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Encore hésitant sur la bestiole ? Passez par [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Bry-sur-Marne : nos outils et leur rôle',
      intro: 'L’œuf gît au sol, la larve s’enfonce, le cocon se cale, l’adulte saute : quatre stades, quatre refuges, donc plusieurs outils complémentaires.',
      items: [
        { t: 'Pulvérisation professionnelle', x: 'Notre technicien Certibiocide l’applique au sol, le long des cloisons et sur les tissus : l’insecticide frappe les adultes, le régulateur de croissance empêche œufs et larves de grandir. C’est le pilier du traitement.' },
        { t: 'Vapeur sèche', x: 'Très chaude, presque sans eau, elle prolonge le travail sur le sofa, les coussins et la couchette de l’animal, sans ajouter de produit.' },
        { t: 'Aspiration', x: 'Une moquette aspirée perd environ neuf œufs sur dix, mais garde la grande part de ses larves (seules 15 à 27 % partent) : indispensable autour de notre passage, insuffisante toute seule.' },
        { t: 'Machine à 60 °C', x: 'Linge de lit, plaids, housses, coussin du chien : tout ce qui supporte la machine tourne à 60 °C avant notre arrivée, le reste passe à la vapeur.' },
        { t: 'Ni bombe ni fumigène', x: 'Déconseillés contre les puces par les chercheurs du Kentucky ; notre buse va plutôt chercher chaque rainure, chaque plinthe.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Bry-sur-Marne : six engagements face aux puces',
      items: [
        { t: 'Le prix dit avant', x: '120 € TTC minimum pour un appartement ; pour une maison, une estimation gratuite sur photo, sans mauvaise surprise sur place.' },
        { t: 'L’enquête sur l’origine', x: 'Une cause non trouvée, ce sont des puces qui reviennent : nous la cherchons, jardin, cabane et sous-sol compris.' },
        { t: 'La maison entière', x: 'Toutes les pièces où circule l’animal, ses couchages, les tissus, plus la remise ou la cave s’il y dort.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels, techniciens certifiés, consignes écrites pour les enfants et les animaux.' },
        { t: 'La discrétion', x: 'Véhicule sans logo sur simple demande, au bord de la Marne comme sur le plateau.' },
        { t: 'Des preuves écrites', x: 'Une année de garantie, une visite de contrôle quand il le faut, une attestation à remettre à qui de droit.' },
      ],
    },
    attente: {
      titre: 'Avant notre traitement anti-puces à Bry-sur-Marne : préparer la maison',
      faire: [
        'Passer l’aspirateur dans chaque pièce, **plinthes** et dessous de lits inclus, puis sortir le sac fermé de la maison.',
        'Faire tourner à **60 °C** draps, plaids, housses et coussin de l’animal.',
        'Obtenir un rendez-vous **vétérinaire** proche de notre date.',
        'Dégager le **plancher** de tout ce qui y traîne.',
        'Photographier l’**insecte**, les **boutons** ou le panier.',
      ],
      eviter: [
        'Vider une **bombe** insecticide dans les pièces.',
        'Passer une **serpillière** mouillée la veille.',
        'Déplacer la **corbeille** de l’animal dans une autre pièce.',
        'Négliger la **pipette** ou le comprimé de l’animal.',
        'Remiser les coussins suspects dans la **cabane** du jardin : les cocons vous y attendraient.',
      ],
      note: 'Aucun animal chez vous, et des boutons malgré tout ? Montrez-nous une photo avant toute chose : nous confirmons qu’il s’agit de puces avant de proposer quoi que ce soit.',
    },
    tarifsIntro: 'À Bry-sur-Marne, quatre critères font le prix : la surface, les pièces où va l’animal, le type de plancher et, pour une maison, le sous-sol ou la remise à inclure. Le montant vous parvient avant notre venue, d’après photos ou au téléphone.',
    garantie: {
      titre: 'Encore quelques puces après le traitement à Bry-sur-Marne : ce que couvre notre garantie',
      paras: [
        'En revoir quelques-unes les jours suivants est prévu : les cocons libèrent des adultes durant deux semaines environ, et selon les entomologistes du Kentucky, quelques traînardes peuvent subsister plusieurs semaines. L’aspirateur continue, le produit aussi.',
        'Passé **4 semaines**, une présence qui dure peut justifier un second traitement. Douze mois durant, nous revenons constater et retraiter si besoin, une fois la cause cherchée : animal sans antiparasitaire, souris au sous-sol, chat du jardin, pièce oubliée.',
      ],
    },
    pros: {
      titre: 'Copropriétés, bailleurs et professionnels de Bry-sur-Marne : quand les puces dépassent un foyer',
      intro: 'Une source commune touche vite plusieurs logements ; à chaque visite, rapport écrit et attestation.',
      items: [
        { t: 'Syndics', x: 'Enquête dans les caves, locaux et cours, désinsectisation des communs et des lots concernés, dératisation s’il y a des rongeurs.' },
        { t: 'Bailleurs particuliers', x: 'Désinsectisation d’un bien vacant avant la relocation, si l’ancien occupant avait chien ou chat ; un justificatif accompagne la facture.' },
        { t: 'Maisons de famille et résidences secondaires', x: 'Passage avant la réouverture, pour éviter les boutons dès la première nuit.' },
        { t: 'Professionnels de l’animal', x: 'Salon de toilettage, garde, cabinet vétérinaire : passages programmés sur les sols et les tissus, tarif sur devis.' },
      ],
    },
    prevention: {
      titre: 'Une fois le traitement fini : garder la maison sans puces à Bry-sur-Marne',
      items: [
        { t: 'Protection de l’animal', x: 'Un antiparasitaire renouvelé au rythme que fixe le vétérinaire.' },
        { t: 'Aspirateur hebdomadaire', x: 'Planchers, plinthes, canapé, une fois par semaine : chaque passage emporte une partie des œufs.' },
        { t: 'Linge de l’animal', x: 'Corbeille et plaid repassent en machine à 60 °C chaque mois.' },
        { t: 'Jardin éclairci', x: 'Branches basses taillées, bois rangé, dessous de terrasse aéré : moins d’ombre humide pour les jeunes puces.' },
        { t: 'Sous-sol surveillé', x: 'Crottes de souris près d’un soupirail : réagissez sans tarder, les rongeurs peuvent ramener des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Bry-sur-Marne (94360) : une société de désinsectisation sur le pont 7j/7',
      paras: [
        'Nourrisson criblé de boutons, maison de famille à rouvrir pour un séjour, parent âgé privé de sommeil : pour nous, ce sont des **urgences**, servies en priorité, le soir et le dimanche y compris.',
        'Photo sur WhatsApp, ou coup de fil au **07 68 07 72 19** : vous saurez aussitôt combien et quand. Arrivé de Saint-Maurice, matériel de pulvérisation et vapeur dans le coffre, l’**exterminateur de puces** traite tout le logement en une seule visite.',
      ],
    },
    mairieNote: 'Puces montées d’une cave ou d’un local où logent souris ou chats errants : le premier courrier part chez le **syndic** ou le **bailleur**. Silence radio et immeuble de plus en plus insalubre ? Reste l’appel à la mairie de Bry-sur-Marne.',
  },
}

export default fiche
