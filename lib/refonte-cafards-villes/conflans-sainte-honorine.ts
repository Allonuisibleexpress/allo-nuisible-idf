// Cafards à Conflans-Sainte-Honorine (78700) : page écrite le 23/12/2026 pour la ville. Fil conducteur : l’altitude (l’eau, le quai, le coteau, le plateau).
// Faits : geo.api.gouv.fr (78172), Insee RP 2023, article Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/conflans-sainte-honorine.txt).
// Écartés par prudence : projet de port, emplacement et activités actuelles du bateau-chapelle, étendue des anciennes carrières, communes limitrophes sans page cafards.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('78172', 'Conflans-Sainte-Honorine')
const INSEE = { label: 'Insee, dossier complet, Conflans-Sainte-Honorine (78172) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78172' }
const WIKI_CONFLANS = wiki('Conflans-Sainte-Honorine', 'batellerie, confluent de la Seine et de l’Oise, plateau calcaire, gares, lieux-dits')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Au Pointil, la Seine et l’Oise coulent côte à côte sans se mélanger tout de suite. Chez les cafards de Conflans-Sainte-Honorine, c’est pareil : la petite blonde des cuisines et la grande noire des pièces basses partagent la ville, jamais les mêmes recoins. Péniche habitée, maison du coteau ou appartement du plateau, nous cherchons à la bonne hauteur.',
  societe: {
    titre: 'Société de désinsectisation à Conflans-Sainte-Honorine (78700) : de la cale au grenier, viser le bon niveau',
    paras: [
      'La plus grande partie de Conflans repose sur un plateau calcaire qui domine les deux rivières d’une **trentaine de mètres**, d’après Wikipédia. En bas, les quais et les bateaux ; entre les deux, le bourg accroché à la pente ; en haut, les rues d’habitation. Cette géographie a une conséquence très concrète pour nous : une bête aperçue dans une cuisine de l’étage et une autre trouvée au fond d’une cave en pente n’ont ni la même origine, ni le même traitement.',
      'La ville compte **8 315 maisons pour 7 369 appartements** (Insee, 2023), un équilibre qui oblige une **société de désinsectisation** à savoir faire les deux. Dans une maison, on parcourt les niveaux un par un, en commençant par le plus bas. Dans un appartement, on regarde ce qui monte et ce qui descend avec les tuyaux. À bord d’une péniche habitée, il n’y a qu’un niveau ou presque, et tout se joue dans des volumes étroits.',
      'Nos techniciens viennent de **Saint-Maurice** tous les jours, avec un tarif identique le soir et le week-end. Vous hésitez encore sur l’animal ? Les pages [souris à Conflans-Sainte-Honorine](/souris/conflans-sainte-honorine), [fourmis à Conflans-Sainte-Honorine](/fourmis/conflans-sainte-honorine), [puces à Conflans-Sainte-Honorine](/puces/conflans-sainte-honorine), [punaises de lit à Conflans-Sainte-Honorine](/punaises-de-lit/conflans-sainte-honorine) et [dératisation à Conflans-Sainte-Honorine](/deratisation/conflans-sainte-honorine) vous aideront à trancher.',
    ],
  },
  chiffres: [
    { valeur: '52,1 %', texte: 'des logements conflanais sont des maisons (8 315 sur 15 970). Plusieurs niveaux, donc plusieurs hauteurs à inspecter avant de choisir la pièce à traiter.', source: INSEE },
    { valeur: '7 466 ménages', texte: 'occupent leur logement depuis dix ans ou plus, la moitié du total. Avec le temps, garage et buanderie se remplissent, et l’on cesse de regarder derrière.', source: INSEE },
    { valeur: '30 000', texte: 'descendants et plus en un an : c’est ce qu’une seule femelle de blatte germanique peut engendrer selon l’université de Californie, quand rien ne la freine.', source: UC_IPM },
    { valeur: '18 à 29 mm', texte: 'de long pour la blatte orientale, qui ne vole pas et marche lentement. Dans une pièce basse, elle se laisse photographier sans mal.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'Les cafards à Conflans-Sainte-Honorine, niveau par niveau : l’eau, le quai, la pente, la gare, le plateau',
    intro: 'Nous avons rangé la ville par altitude, comme on range une maison par étage. Repérez votre niveau : l’ordre des recherches en dépend, et le premier endroit à éclairer aussi.',
    zones: [
      {
        nom: 'Sur l’eau : les péniches habitées',
        texte: 'Conflans est la principale ville française de la **batellerie**. Un bateau qui sert de logement a une cuisine, un réfrigérateur, un évier, et donc tout ce qu’il faut à une blatte germanique. Elle n’y vient pas à la nage : elle embarque avec les provisions, un meuble ou un appareil. Une fois à bord, elle ne va pas loin. Nous ouvrons les coffres proches de la cuisine et les trappes accessibles, avec vous, puis nous travaillons surtout au gel, car l’air se renouvelle lentement dans un petit volume.',
        photo: photoVille('conflans-sainte-honorine', 'passerelle-1.jpg', 'Les quais de Conflans-Sainte-Honorine en automne, bateaux amarrés et arbres roux, avec le bourg sur la hauteur', 'Des **bateaux amarrés** à Conflans : à bord d’un logement flottant, le cafard arrive avec les provisions, pas avec le courant.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_vue_depuis_la_passerelle_Saint-Nicolas_1.jpg'),
      },
      {
        nom: 'Au ras du quai : les maisons des Martyrs-de-la-Résistance',
        texte: 'La partie basse de la ville connaît des **inondations périodiques**, peu désastreuses d’après Wikipédia. Une montée d’eau laisse parfois derrière elle un enduit humide, une bonde encrassée, un bas de porte qui ne joint plus. C’est ce décor, et non la rivière, que recherche la **blatte orientale**. Nous commençons au niveau le plus bas de la maison : évacuations, regards, passage du compteur d’eau. La cuisine attend son tour, sauf si la photo montre une petite blatte claire.',
        photo: photoVille('conflans-sainte-honorine', 'quai-pave.jpg', 'Quai pavé bordé de bornes d’amarrage, avec un massif planté d’un palmier et des maisons anciennes, à Conflans-Sainte-Honorine', 'Le **quai des Martyrs-de-la-Résistance** : au bord de l’eau, on lit d’abord l’humidité des pièces basses.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_(78)_Quai_des_Martyrs_de_la_R%C3%A9sistance_388.jpg'),
      },
      {
        nom: 'Dans la pente : le bourg sous la tour Montjoie',
        texte: 'Entre le quai et le donjon, les maisons s’étagent. Dans une construction en pente, une pièce peut être enterrée d’un côté et de plain-pied de l’autre. Nous vérifions si c’est votre cas, car cela change tout : la cuisine donnant sur la rue a peut-être un mur contre la terre à l’arrière. Un piège contre ce mur, un second près de l’évier. Les bâtiments d’avant 1919 sont rares dans la commune, **542 résidences principales** selon l’Insee, et chacun a son propre plan.',
        photo: photoVille('conflans-sainte-honorine', 'tour-montjoie-1.jpg', 'La tour Montjoie dominant les toits de tuiles du vieux Conflans, avec une haie taillée au premier plan', 'La **tour Montjoie** et les toits du bourg : dans une maison en pente, on cherche quel mur touche la terre.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_tour_Montjoie_1.jpg'),
      },
      {
        nom: 'À Fin-d’Oise : autour de la gare haute et de la gare basse',
        texte: 'La gare de **Conflans-Fin-d’Oise** superpose une station haute et une station basse, avec le RER A et des trains vers Paris. Quand on vit au rythme des trains, on dîne vite, on pose son sac et la poubelle attend le lendemain. Pour un appartement du secteur, nous demandons combien de soirs par semaine la vaisselle attend, non pour juger, mais parce qu’un appât perd de sa force à côté d’une assiette sale. Ensuite viennent les classiques : évier, réfrigérateur, coffre des tuyaux.',
        photo: photoVille('conflans-sainte-honorine', 'fin-d-oise.jpg', 'Le bâtiment de la gare de Conflans-Fin-d’Oise', 'La gare de **Conflans-Fin-d’Oise** : dans les logements voisins, on adapte l’horaire du rendez-vous à celui des trains.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Conflans_Gare_Fin_d%27Oise1.jpg'),
      },
      {
        nom: 'Là-haut : le plateau et ses rues d’habitation',
        texte: 'Loin des berges, une blatte noire surprend davantage, et pourtant une canalisation suffit. En cuisine, nous pensons d’abord à la blatte germanique, arrivée avec un colis, un appareil d’occasion ou le sac d’un étudiant rentré de sa colocation. Dans une maison à étage, nous vérifions la cuisine, puis la verticale des évacuations jusqu’à la salle de bains. Dans un immeuble, la même verticale nous conduit chez les voisins du dessus et du dessous.',
        photo: photoVille('conflans-sainte-honorine', 'mairie.jpg', 'L’hôtel de ville de Conflans-Sainte-Honorine, façade de pierre, lucarnes et toit d’ardoise', 'L’**hôtel de ville** de Conflans : pour les maisons à étage de la commune, l’inspection suit les tuyaux, de la cuisine à la salle de bains.', 'Pierre Poschadel', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Conflans-Sainte-Honorine_%2878%29%2C_h%C3%B4tel_de_ville.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Seine ou Oise, blonde ou noire : reconnaître les cafards de Conflans-Sainte-Honorine en photo',
    intro: 'Les deux espèces se ressemblent autant qu’une barque et un pousseur. Encore faut-il les avoir vues une fois. Voici la petite, la grande, puis les deux signes qui prouvent que l’une d’elles s’est installée.',
    items: [
      {
        nom: 'La blatte germanique, adepte du cabotage',
        texte: 'Elle suit la plinthe comme un bateau suit la berge, sans jamais couper par le milieu si elle peut l’éviter. Brun clair, **13 à 16 mm**, deux lignes foncées juste après la tête. Elle ne vit que dans les bâtiments, là où elle trouve eau, tiédeur et miettes. En cuisine, son itinéraire relie d’ordinaire le réfrigérateur à l’évier : c’est sur ce trajet que nous déposons le gel.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** longe les bords : ses deux lignes sombres se voient bien sur le dos.' },
      },
      {
        nom: 'La blatte orientale, lourde et lente',
        texte: 'Noire ou presque, brillante, de **18 à 29 mm**, elle avance sans se presser et ne décolle jamais. Elle habite les caves, les égouts et les canalisations. À Conflans, une maison sur la pente peut la voir apparaître au niveau le plus bas alors que les étages restent indemnes. Notez toujours l’étage avec la photo ([un gros cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Des **blattes orientales** : la taille, la couleur et la lenteur les distinguent au premier regard.' },
      },
      {
        nom: 'L’oothèque, une cargaison bien gardée',
        texte: 'Entre **18 et 50 œufs** sont rangés dans une coque de 6 mm environ. Chez la blatte germanique, la mère garde sa cargaison accrochée à l’abdomen presque jusqu’au terme. L’orientale, elle, dépose une capsule de 12 à 18 œufs près d’une réserve de nourriture. Une coque collée sous une étagère de cellier et une coque vide derrière un four racontent donc deux histoires.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** voyage avec la femelle germanique : un aspirateur ne suffit pas si le sac n’est pas aussitôt jeté dehors.' },
      },
      {
        nom: 'Les jeunes, un équipage de quelques millimètres',
        texte: 'Sombres et sans ailes, longs d’environ **3 mm**, les jeunes de la blatte germanique restent près de l’abri. Sur une péniche ou dans un pavillon, leur présence au fond d’un coffre a la même signification : on se reproduit ici. Comparez avec un petit coléoptère ou une fourmi avant de conclure ([les insectes que l’on prend pour des cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes germaniques** : petites, foncées, jamais loin de l’endroit où elles sont nées.' },
      },
    ],
  },
  local: {
    titre: 'Maisons longtemps habitées, familles, bateaux : la vie conflanaise vue par un cafard',
    paras: [
      'Un propriétaire conflanais est chez lui depuis **18,3 ans** en moyenne (Insee, 2023). En dix-huit ans, une maison change par petites touches : l’évier déplacé d’un mètre, un lave-vaisselle ajouté, une douche au sous-sol. Chaque modification a pu laisser un ancien percement. Quand nous visitons une maison habitée de longue date, nous demandons donc où était la cuisine autrefois. Cette question vaut parfois plus que la lampe.',
      'Les logements de **cinq pièces ou plus** sont 4 856 à Conflans, près d’un tiers des résidences principales (32,5 %). Plus une maison est grande, plus elle peut réunir de points d’eau : cuisine, salles de bains, buanderie. Une colonie de blattes germaniques n’occupe pourtant pas une grande maison comme un gaz : elle reste groupée là où elle trouve à boire. Bien localiser permet de laisser cinq pièces tranquilles et d’en traiter une ou deux avec soin.',
      'La commune compte aussi **4 907 couples avec enfants**. Goûters, gourdes au fond d’un cartable, biscuits dans la voiture puis dans la chambre : les miettes voyagent plus vite que les insectes. Nous ne demandons pas une maison de catalogue. Trois jours avant le passage, faites la chasse aux paquets ouverts et choisissez une seule pièce pour manger. Le traitement au gel n’a de valeur que si l’appât reste la meilleure table de la maison.',
      'Sur l’eau, les règles changent un peu. À bord d’une péniche habitée, l’eau potable, les évacuations et l’électricité passent dans des espaces réduits, derrière des panneaux que l’occupant connaît mieux que nous. Nous vous demandons d’ouvrir ces accès vous-même, puis nous éclairons et nous appâtons. Les fumigènes, eux, restent à terre : dans un espace aussi fermé, ils exposent les occupants et dispersent les insectes ([pourquoi nous écartons les fumigènes](/blog/fumigene-anti-cafard)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Conflans-Sainte-Honorine (78700) : quatre escales, de la photo à l’attestation',
    etapes: [
      { t: 'Première escale : votre photo et votre niveau', x: 'Envoyez l’image de l’insecte et dites-nous où il se trouvait : bateau, sous-sol, rez-de-chaussée, étage. Nous répondons avec l’espèce probable et un devis gratuit. Il commence à **120 € TTC pour un T1 ou un T2** ; maisons, péniches et locaux professionnels sont étudiés au cas par cas ([nos tarifs cafards](/tarifs/cafards)).' },
      { t: 'Deuxième escale : la remontée des tuyaux', x: 'Le technicien part du point le plus bas et remonte. Bonde, siphon, évier, appareil, salle d’eau : il relève les déjections, les mues, les capsules, et s’arrête là où les traces se concentrent. Vous l’accompagnez si vous le souhaitez, c’est même le meilleur moyen de comprendre la suite.' },
      { t: 'Troisième escale : le traitement du foyer', x: 'Pour des blattes germaniques, le traitement repose sur un **gel appât** en points espacés sur leur trajet. Pour des orientales, un **insecticide professionnel** appliqué en bas des murs par un technicien **Certibiocide**, dans des pièces fermées puis ventilées. La **vapeur sèche** termine le travail sur les joints et les rainures.' },
      { t: 'Dernière escale : la fermeture et le papier', x: 'Joint autour d’une conduite, grille sur une évacuation, plinthe refixée : nous fermons ce qui peut l’être et listons le reste. Si une visite de contrôle est inscrite au devis, elle est planifiée. Vous recevez une attestation, et les pièces traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Conflans-Sainte-Honorine (78700) : cinq exemples types à cinq hauteurs',
    cas: [
      { t: 'Exemple type à bord : le coffre sous l’évier de la péniche', x: 'Des blattes claires se montrent chaque soir dans la cuisine du bateau. L’occupant ouvre un panneau et découvre une pompe tiède, un peu de condensation et des dépôts noirs. Gel dans le coffre, pièges de part et d’autre, provisions passées en boîtes. Aucun produit n’est pulvérisé dans la cabine.' },
      { t: 'Exemple type sur le quai : l’insecte noir après la décrue', x: 'L’eau est redescendue, le sol a séché, une grosse blatte traverse l’entrée. On rince et on remplit les siphons, on regarde sous le paillasson de la porte de cave, on pose des pièges au pied de chaque mur. S’ils restent vides deux semaines, la bête était seule, et nous vous le disons.' },
      { t: 'Exemple type dans la pente : la cuisine adossée à la terre', x: 'Une maison du bourg, une pièce de plain-pied devant et enterrée derrière. Les insectes viennent toujours du même angle froid. Un vieux conduit y débouche, bouché avec du papier journal. Traitement des fissures, puis fermeture au mortier une fois les captures arrêtées.' },
      { t: 'Exemple type près de la gare : deux locataires pressés', x: 'Imaginons un T2 où l’on rentre à vingt et une heures. Le sac de repas reste dehors, l’évier se remplit. Le traitement réussit parce qu’il s’accompagne d’un seul changement : la poubelle descend chaque soir, le temps que le gel agisse.' },
      { t: 'Exemple type sur le plateau : le sous-sol de la grande maison', x: 'Établi, congélateur, seconde cuisine pour les confitures. Les blattes germaniques y vivent depuis l’été ; à l’étage, personne n’a rien vu. Nous traitons le sous-sol, installons des pièges témoins en haut de l’escalier et laissons les chambres sans aucun produit.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Conflans-Sainte-Honorine : maison, appartement loué ou péniche, qui paie quoi ?',
    paras: [
      'Dans une ville où **9 118 ménages** sont propriétaires et **5 566** locataires (Insee, 2023), les deux cas se croisent dans la même rue. Si la maison vous appartient, la décision et la dépense vous reviennent. L’avantage est de pouvoir agir dès la première semaine, quand un foyer se limite encore à un meuble ou à une évacuation.',
      'Si vous louez, votre bailleur doit fournir un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites** : c’est l’article 6 de la loi du 6 juillet 1989. Écrivez-lui en datant votre courrier, joignez les photos, indiquez les pièces et demandez-lui comment il compte procéder. Continuez à payer votre loyer pendant ce temps. En cas de désaccord, l’**ADIL** explique les droits de chacun, et le **conciliateur de justice** cherche un terrain d’entente sans décider à la place d’un juge.',
      'Pour un immeuble, les parties communes sont l’affaire du **syndic**, et leur désinsectisation figure parmi les charges récupérables (service-public.fr). Une péniche habitée suit une autre logique : si vous en êtes propriétaire, vous commandez le traitement ; si vous l’occupez avec un contrat, relisez-le, car le régime dépend de ce qui a été signé. Dans le doute, posez la question à l’ADIL avant d’engager une dépense ([qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Traitez-vous les cafards à bord d’une péniche habitée à Conflans ?', a: 'Oui, quand le bateau sert de logement. Indiquez-nous le lieu d’amarrage, l’accès depuis le quai, les dimensions de la cuisine et les panneaux que l’on peut ouvrir. Nous travaillons surtout au **gel appât**, avec des pièges près des réserves. Les bateaux de plaisance ne font pas partie de nos prestations.' },
    { q: 'Faut-il quitter le bateau pendant le traitement ?', a: 'Pas pour un simple traitement au gel, placé derrière les panneaux et sous les meubles. Si une autre méthode se révélait nécessaire, nous en parlerions avant, avec une durée d’absence et une aération précises. L’espace étant réduit, nous préférons la solution qui ne met rien dans l’air.' },
    { q: 'Les cafards de Conflans viennent-ils de la Seine ou de l’Oise ?', a: 'Non, les blattes de nos cuisines ne vivent pas dans l’eau des rivières. La germanique se fait transporter avec des objets, l’orientale habite les caves, les égouts et les canalisations. Vivre près du confluent n’est donc pas une cause en soi. Une pièce basse humide avec une évacuation ouverte, en revanche, mérite un contrôle.' },
    { q: 'Ma cave donne sur le quai et elle a pris l’eau : dois-je faire traiter par prévention ?', a: 'Non, pas sans trace d’insectes. Faites sécher, nettoyez les évacuations, jetez les cartons mouillés et posez deux ou trois pièges collants. Attendez une quinzaine de jours. Un traitement n’a de sens que si l’on capture des blattes ou si l’on trouve des capsules.' },
    { q: 'J’habite une maison du vieux bourg à flanc de coteau : par quel étage commencez-vous ?', a: 'Par le plus bas, même s’il ne sert que de remise. Dans une maison en pente, le mur arrière peut être plus frais que les autres, et des tuyaux y arrivent parfois. Nous montons ensuite vers la cuisine, sauf si votre photo montre une blatte germanique, auquel cas l’ordre s’inverse.' },
    { q: 'Notre pavillon a deux cuisines, une en haut et une au sous-sol : faut-il traiter les deux ?', a: 'On inspecte les deux, on ne traite que celle où l’on trouve des signes. La cuisine d’appoint est moins surveillée, elle peut donc cacher la colonie principale. Des pièges placés dans l’escalier indiquent si les insectes passent de l’une à l’autre.' },
    { q: 'Je prends le RER tôt à Fin-d’Oise : proposez-vous des rendez-vous en soirée ?', a: 'Oui, en soirée comme le samedi et le dimanche, sans supplément. Donnez-nous votre heure de retour habituelle et une marge en cas de retard. Une personne de confiance peut aussi ouvrir, si vous nous avez transmis votre accord sur le devis et les consignes concernant enfants ou animaux.' },
    { q: 'Y a-t-il un lien entre les anciennes carrières de Conflans et les blattes noires ?', a: 'Nous n’avons aucune source qui le montre. Le calcaire de Conflans a été exploité, et une carrière a servi de champignonnière, mais cela ne dit rien de votre maison. La blatte orientale se cherche dans des endroits vérifiables : votre cave, vos regards, vos conduites.' },
    { q: 'Mon fils rentre le week-end avec le linge et les restes de sa colocation : est-ce une voie d’entrée ?', a: 'Oui, c’est possible, surtout par les sacs, les cartons et les petits appareils de cuisine. Ouvrez-les au garage ou dans l’entrée, secouez, puis lavez le linge. S’il a vu des cafards dans son logement étudiant, contrôlez aussi le sac isotherme et la multiprise qu’il transporte.' },
    { q: 'Combien coûte le traitement d’une maison à Conflans-Sainte-Honorine ?', a: 'Il est chiffré sur devis, car le prix dépend des niveaux touchés et non du nombre de fenêtres. Pour situer, un T1 ou un T2 est traité **dès 120 € TTC**. Envoyez les photos des pièces concernées et le nombre d’étages : la réponse est gratuite ([détail des tarifs](/tarifs/cafards)).' },
    { q: 'À quel moment verrai-je la différence après la pose du gel ?', a: 'Pas dès le lendemain. L’université de Californie donne un repère de **sept jours ou davantage** avant une baisse nette. Des insectes affaiblis peuvent se montrer en journée durant cette période. Les capsules écloses plus tard fournissent quelques jeunes, d’où l’intérêt de garder les pièges un bon mois.' },
    { q: 'Peut-on nettoyer la cuisine normalement après votre passage ?', a: 'Oui pour les plans de travail, la table et la vaisselle. Évitez seulement les points de gel que nous vous montrons, ainsi que les détergents parfumés juste à côté. En cas de pulvérisation, ne lavez pas les bas de mur concernés avant la date écrite sur le compte rendu.' },
    { q: 'Nous avons un chien et un bébé : quelles précautions prenez-vous ?', a: 'Nous choisissons des emplacements fermés ou inaccessibles : intérieur de charnière, dessous de meuble fixe, coffre. Les pièges sont glissés derrière les appareils. Si une application d’insecticide est justifiée au sous-sol, la porte reste close le temps prescrit, et la gamelle comme les jouets sont sortis avant.' },
    { q: 'Quelle différence entre un cafard et une blatte ?', a: 'Aucune : ce sont deux mots pour le même insecte. « Cancrelat » en est un troisième. Ce qui compte pour le traitement, c’est l’espèce. Dites « petite et claire » ou « grande et noire », ou envoyez une photo, nous mettrons le nom exact ([le cycle de vie du cafard](/blog/cycle-de-vie-cafard)).' },
    { q: 'Mon congélateur du garage est-il un refuge pour les cafards en hiver ?', a: 'Son moteur dégage de la chaleur, son dos est sombre, on ne le déplace jamais : oui, il peut le devenir. Éclairez la grille arrière et le sol dessous. Si vous voyez des points noirs ou des peaux vides, laissez l’appareil branché à sa place et prévenez-nous.' },
    { q: 'Les Conflanais en immeuble doivent-ils prévenir le syndic pour un seul logement touché ?', a: 'Oui, par simple précaution. Votre logement est peut-être seul en cause, mais le syndic peut rapprocher votre message d’un autre reçu le mois précédent. Joignez l’étage, la pièce et une image. Il pourra faire contrôler la gaine et le local à déchets si plusieurs signalements concordent.' },
    { q: 'Intervenez-vous en urgence à Conflans un jour férié ?', a: 'Oui, nous sommes joignables sept jours sur sept, jours fériés compris, au **07 68 07 72 19**. Le délai dépend des visites déjà engagées, et nous vous l’annonçons franchement. Pour un commerce alimentaire, dites tout de suite à quelle heure vous devez rouvrir et quelle zone est touchée.' },
    { q: 'Que valent les remèdes maison, bicarbonate ou marc de café ?', a: 'Ils ne règlent pas une colonie installée. Certains déplacent simplement les insectes, d’autres salissent les endroits où un appât aurait été utile. Nous avons consacré un article aux [remèdes maison et à l’acide borique](/blog/cafards-remedes-maison-acide-borique-bicarbonate), avec ce que l’on peut en attendre et ce qu’il vaut mieux éviter.' },
    { q: 'Dans quelles villes proches traitez-vous également les cafards ?', a: 'Dans les Yvelines, à [Poissy](/cafards/poissy), à [Sartrouville](/cafards/sartrouville) et à [Saint-Germain-en-Laye](/cafards/saint-germain-en-laye), qui ne touchent pas directement Conflans mais restent dans le même secteur. Le département voisin a sa page : [cafards dans le Val-d’Oise](/cafards/val-d-oise). Pour le nôtre, voyez [cafards dans les Yvelines](/cafards/yvelines).' },
    { q: 'Quel document me remettez-vous à la fin ?', a: 'Une attestation qui précise la date, l’adresse, l’espèce, les pièces traitées et la méthode. Elle peut être transmise à un bailleur, à un syndic, à un acheteur ou présentée lors d’un contrôle d’hygiène. Conservez-la aussi pour vous : elle marque le départ de la garantie d’un an.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_CONFLANS,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Conflans-Sainte-Honorine (78700) et les cafards : sept repères avant de lever l’ancre',
      points: [
        '**Le niveau** : notez toujours à quel étage l’insecte a été vu, c’est notre premier indice.',
        '**En haut, en cuisine** : petite et brun clair, la blatte germanique, traitée d’abord au gel appât.',
        '**En bas, près des évacuations** : grande et noire, la blatte orientale, traitée au pied des murs.',
        '**À bord** : péniches habitées acceptées, méthode choisie pour un volume réduit.',
        '**Budget** : dès 120 € TTC en T1 ou T2, devis gratuit pour une maison ou un bateau ([tarifs](/tarifs/cafards)).',
        '**Patience** : une semaine au moins avant l’effet net, un bon mois de surveillance.',
        '**Trace écrite** : attestation et garantie d’un an sur les pièces traitées.',
      ],
    },
    barometre: 'L’Insee compte des maisons, des appartements et des années d’occupation, pas des insectes. Si nous citons ces nombres, c’est pour expliquer comment un logement conflanais s’inspecte, non pour laisser croire qu’il serait plus touché qu’un autre. Les repères sur les blattes viennent de sources distinctes, avec leur lien.',
    interventionNote: 'Les photos de nos interventions, plus loin sur la page, montrent des cachettes très ordinaires : un dessous d’évier, un moteur, un angle de meuble. Le fonctionnement complet du service se trouve sur la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Péniche, cave, cuisine, étage : la méthode contre les cafards qui convient à chaque niveau de Conflans',
      intro: 'Un même insecticide ne se justifie pas partout. Un logement flottant, un cellier frais et une salle de bains du premier étage ont chacun leurs contraintes d’air, d’eau et d’accès.',
      items: [
        { t: 'À bord : appât et pièges, rien d’autre au départ', x: 'Le gel se dépose derrière les panneaux, sans nuage ni odeur. Les pièges montrent si la colonie vit côté cuisine ou côté réserves. C’est lent, mais adapté à un lieu où l’on dort à quelques pas de l’évier.' },
        { t: 'En cave : l’application au pied des murs', x: 'Les blattes orientales se tiennent dans les fentes basses. Un technicien certifié y applique un insecticide professionnel en bande étroite, porte fermée. Les bocaux et les pommes de terre sont sortis avant.' },
        { t: 'En cuisine : le gel sur le trajet', x: 'D’après l’université de Californie, l’appât fait mieux que la pulvérisation. Il faut le placer entre l’abri et l’eau, en gouttes séparées, et ne plus y toucher. Un cordon épais sèche en surface et perd son attrait.' },
        { t: 'À l’étage : la vapeur dans les recoins', x: 'Autour d’une baignoire ou d’un lavabo, la vapeur sèche atteint les joints et les dessous de meubles. Elle détruit ce qu’elle touche, y compris les capsules visibles, et permet de rouvrir la pièce sans attendre.' },
        { t: 'Entre les niveaux : le colmatage', x: 'Un tuyau traverse chaque plancher dans un trou plus large que lui. Remplir cet espace sépare la cave de la cuisine et la cuisine de la salle de bains. Une fois la colonie éteinte, ce geste simple protège la maison ([siphons, tuyaux et cafards](/blog/cafards-salle-de-bain-canalisations)).' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation pour vos cafards à Conflans : six engagements lisibles',
      items: [
        { t: 'Toutes les hauteurs', x: 'Cale, sous-sol, cuisine, combles aménagés : nous inspectons là où l’indice nous mène, avec le matériel adapté.' },
        { t: 'Les bateaux aussi', x: 'Une péniche habitée est un logement. Nous la traitons comme tel, avec des précautions liées à l’aération.' },
        { t: 'Le droit de ne rien faire', x: 'Un insecte isolé et des pièges vides : nous conseillons d’attendre plutôt que de vendre un passage.' },
        { t: 'Des produits en règle', x: 'Nos techniciens détiennent le **Certibiocide**. Ils notent le produit, l’endroit et la durée d’aération.' },
        { t: 'Un tarif qui ne dépend pas de l’heure', x: 'Le prix inscrit au devis reste identique le soir, le dimanche et les jours fériés.' },
        { t: 'Un interlocuteur après la visite', x: 'Une photo de piège envoyée trois semaines plus tard reçoit une réponse. La garantie court pendant douze mois.' },
      ],
    },
    attente: {
      titre: 'En attendant le passage anti-cafards à Conflans : cinq manœuvres utiles, cinq à éviter',
      faire: [
        'Relever l’**étage, l’heure et la taille** de chaque insecte aperçu.',
        'Ouvrir les **panneaux et trappes** que vous savez démonter, sans forcer.',
        'Remettre de l’**eau dans les siphons** du bas de la maison.',
        'Réunir les **réserves alimentaires** dans des bocaux ou des bacs fermés.',
        'Prévoir une **place de stationnement** ou l’accès depuis le quai.',
      ],
      eviter: [
        'Allumer un **fumigène** dans une péniche ou un sous-sol.',
        'Verser de la **javel** dans toutes les évacuations la veille.',
        'Descendre un **appareil infesté** de la cuisine au garage.',
        'Jeter les **pièges pleins** avant de les avoir pris en photo.',
        'Laisser la **vaisselle** tremper toute la nuit.',
      ],
      note: 'L’insecte était dans une chambre, loin de la cuisine ? Notre article [cafard dans la chambre](/blog/cafard-dans-la-chambre) explique ce que cela peut vouloir dire.',
    },
    tarifsIntro: 'Une cave à blattes orientales, une cuisine de péniche et un sous-sol aménagé ne prennent pas le même temps. À Conflans, nous établissons le prix du traitement d’après le nombre de niveaux concernés et la facilité d’accès. Le devis est gratuit, écrit, et vous le recevez avant de fixer la date.',
    garantie: {
      titre: 'Cafards à Conflans-Sainte-Honorine : ce que couvre l’année de garantie',
      paras: [
        'Pendant **douze mois**, si des blattes reviennent dans une pièce que nous avons traitée, nous la contrôlons de nouveau et nous complétons le traitement. Dites-nous à quel niveau vous les avez vues : une réapparition en cuisine après un travail en cave ne s’interprète pas comme une récidive au même endroit.',
        'Quelques événements remettent le compteur à l’épreuve : une nouvelle montée d’eau, des travaux de plomberie, un appareil racheté, un changement de voisin. Aucun n’annule la garantie des pièces traitées, mais chacun nous intéresse, parce qu’il explique peut-être le retour. Signalez-le dans votre message.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtel, bureaux et foyers de Conflans : tenir les cafards loin du service',
      intro: 'L’Insee recense un hôtel et **51 chambres** dans la commune ; s’y ajoutent les tables, les commerces et les bureaux. Pour chacun, nous construisons un suivi simple, avec un plan des pièges, un relevé daté et une personne à prévenir.',
      items: [
        { t: 'Tables et commerces alimentaires', x: 'Le règlement (CE) 852/2004 exige des procédures contre les nuisibles. Nous les écrivons avec vous et visitons la plonge, la réserve et le local à déchets ([le plan de lutte expliqué](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hôtellerie', x: 'Lingerie, bagagerie, office du matin, salles d’eau : on contrôle par étage, sans fermer tout l’établissement, et la réception garde un registre.' },
        { t: 'Bureaux et boutiques', x: 'Un coin repas de quatre mètres carrés suffit à nourrir une colonie. Nous le traitons hors présence et laissons une consigne écrite à l’équipe.' },
        { t: 'Foyers et Ehpad', x: 'Tisanerie, chariots de repas, chambres : appât et vapeur en priorité, avec un calendrier validé par la direction.' },
      ],
    },
    prevention: {
      titre: 'Garder une maison ou une péniche de Conflans sans cafards : cinq habitudes de bord',
      items: [
        { t: 'Contrôler l’embarquement', x: 'Provisions, caisses, appareils : tout se regarde sur le quai ou sur le perron, avant de franchir la porte.' },
        { t: 'Assécher les fonds', x: 'Fond de placard, dessous de machine, coin de cave : là où l’eau stagne, essuyez et cherchez la fuite.' },
        { t: 'Ranger en hauteur', x: 'Dans une cave ou un cellier, posez les réserves sur une étagère, dans des bacs. Le sol dégagé se surveille en un coup d’œil.' },
        { t: 'Faire couler les robinets oubliés', x: 'Une douche de sous-sol inutilisée perd son bouchon d’eau. Une minute par mois suffit à le reconstituer.' },
        { t: 'Garder un piège par niveau', x: 'Un en bas, un en cuisine, un à l’étage. Datés, laissés au même endroit, ils racontent la maison mieux que la mémoire.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Conflans-Sainte-Honorine (78700) : prévenez, nous larguons les amarres',
      paras: [
        'Des blattes visibles en plein jour, une cuisine de restaurant à rouvrir, un nourrisson dans la pièce voisine : ces situations justifient une **urgence**. Fermez la porte de la pièce, couvrez les aliments, gardez un insecte dans un bocal et laissez les aérosols au placard.',
        'Contactez le **07 68 07 72 19** en donnant le lieu exact, y compris le quai si vous habitez un bateau. Un **exterminateur** équipé de gel, de pièges, de vapeur et d’un pulvérisateur vient dès que le planning le permet. En attendant, nous restons joignables pour adapter les premières mesures et préparer le traitement.',
      ],
    },
    mairieNote: 'Un cafard chez soi n’est pas du ressort de la mairie de Conflans-Sainte-Honorine. Le **propriétaire** gère son logement, le **syndic** les parties communes. Les services municipaux peuvent être saisis lorsque l’insalubrité d’un immeuble persiste après des courriers restés sans suite.',
  },
}

export default fiche
