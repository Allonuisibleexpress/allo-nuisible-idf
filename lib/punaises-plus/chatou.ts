import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78146',
  signes: {
    titre: 'Punaises de lit à Chatou : six détails à observer de près, puis de plus près encore',
    intro: 'À Chatou, on sait qu’un tableau change selon la distance. Une chambre aussi. De loin, tout va bien ; à vingt centimètres du matelas, de petites touches de couleur racontent autre chose.',
    items: [
      'Un ovale brun-roux, mat, plus large que haut. Dans une **villa ancienne**, éclairez le revers d’un lit en bois sculpté : les creux du décor lui conviennent mieux que le matelas.',
      'Couleur paille à jeun, rouge vif après le repas. Posez une feuille blanche sous la couture et tapotez : une larve qui tombe se met aussitôt à marcher.',
      'Une touche de blanc nacré, ovale, longue d’un millimètre. Dans un appartement de l’**Europe**, regardez l’envers des lattes et les embouts en plastique qui les tiennent.',
      'Du brun presque noir, posé en pointillé. Sur une toile de sommier claire, la tache s’étale en auréole ; sur un mur peint, elle reste ronde et se sent sous l’ongle.',
      'Des touches roses, au réveil, là où le pyjama s’arrête. Avant de conclure, demandez-vous si vous avez passé la soirée sur les berges, fenêtre ou veste ouverte.',
      'Le motif complet : insectes, peaux, œufs et taches sur quelques centimètres. C’est l’image à nous envoyer. Prenez-la de près, puis reculez pour montrer où elle se trouve dans la pièce.',
    ],
  },
  chiffres: {
    titre: 'Chatou, portrait chiffré d’une ville face aux punaises de lit',
    intro: 'La carte postale montre des villas et des canotiers. Le recensement dessine un autre tableau, fait d’appartements familiaux et de parents très occupés. C’est celui-là qu’il faut regarder pour organiser une inspection.',
    lignes: [
      { i: 'Maisons', v: '4 045, soit 27,9 %', x: 'Elles étaient 4 214 en 2017. Certaines sont divisées en plusieurs logements : une même toiture peut abriter deux ou trois chambres mitoyennes.' },
      { i: 'Appartements', v: '10 364, soit 71,4 %', x: 'De la petite copropriété de la gare à la résidence des hauteurs, l’échelle change, la question des voisins demeure.' },
      { i: 'Logements de trois pièces', v: '3 521, soit 26,8 %', x: 'Deux chambres côte à côte et un salon qui en devient une troisième les soirs de visite : trois couchages à passer en revue.' },
      { i: 'Familles monoparentales', v: '1 403, soit 10,7 % des ménages', x: 'Un seul adulte pour le linge, les sacs et le rendez-vous. La préparation doit tenir dans une soirée normale.' },
      { i: 'Habitants de 40 à 54 ans', v: '6 799, soit 22,2 %', x: 'L’âge des déplacements professionnels, des enfants en stage et des parents à dépanner : plusieurs lits par an, donc plusieurs contrôles.' },
      { i: 'Logements bâtis avant 1919', v: '811, soit 6,2 %', x: 'Planchers à lames, moulures, portes à panneaux. Peu d’adresses, mais du relief partout, et une inspection plus lente.' },
      { i: 'Logements bâtis de 1971 à 1990', v: '4 562, soit 35,1 %', x: 'Le premier bloc de la ville. Les plinthes y sont droites, les gaines communes, et les étages se répètent.' },
      { i: 'Résidence de tourisme', v: '1 établissement, 153 places', x: 'Le plus gros point d’accueil de la commune. On y reste parfois assez longtemps pour défaire entièrement ses bagages.' },
      { i: 'Hôtel', v: '1 hôtel, 17 chambres', x: 'Une petite maison, où une chambre fermée pour contrôle se voit tout de suite dans le planning.' },
    ],
    note: 'Source des neuf lignes : Insee, recensement de 2023 et hébergements touristiques au 1er janvier 2026. Aucune ne mesure la présence de l’insecte. Elles aident seulement à savoir par où commencer.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Chatou : six intérieurs, six compositions',
    intro: 'Chaque logement impose son ordre de travail. Lisez la ligne qui ressemble à la vôtre, puis occupez-vous seulement de la dernière colonne : le reste est notre affaire.',
    lignes: [
      { l: 'Villa divisée en appartements, quartier Est', risque: 'Plancher commun, porte condamnée, escalier de service', methode: '**Vapeur sèche** dans le bois, froid sur la literie de chaque étage', preparer: 'Prévenir les autres occupants de la maison' },
      { l: 'Deux-pièces proche de Chatou-Croissy', risque: 'Chambre étroite, lit contre deux murs', methode: '**Cryogénie** du lit et des rideaux, vapeur en plinthe', preparer: 'Dégager le côté du lit que l’on n’atteint jamais' },
      { l: 'Quatre-pièces en étage à l’Europe', risque: 'Chambres d’enfants, gaine, canapé d’angle', methode: 'Protocole **mixte** si plusieurs pièces sont atteintes', preparer: 'Retirer les coussins du canapé et les laisser dessus' },
      { l: 'Appartement social des Landes ou des Sabinettes', risque: 'Lits superposés, palier, voisin mitoyen', methode: 'Froid et vapeur, contrôle des logements contigus avec le bailleur', preparer: 'Rassembler les courriers déjà échangés' },
      { l: 'Meulière avec combles aménagés', risque: 'Rampants, lit bas, malle ancienne', methode: 'Inspection du haut vers le bas, vapeur sur les soupentes', preparer: 'Ouvrir la malle sans la déplacer' },
      { l: 'Logement de séjour en résidence de tourisme', risque: 'Convertible, valises, tête de lit murale', methode: 'Neige carbonique, contrôle des unités voisines', preparer: 'Signaler l’heure de départ de l’occupant' },
    ],
    fin: 'Le studio et le T1 débutent à 290 € TTC. Une villa ou un appartement familial reçoit un devis gratuit, chiffré d’après vos photos ; nos critères sont expliqués sur la page des [tarifs punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Berges, brocante et villas partagées : le carnet catovien contre les punaises de lit',
    intro: 'Sept croquis pris sur le vif de la vie locale. Pour chacun, l’endroit où l’insecte peut se glisser dans le tableau, et la retouche qui l’en fait sortir.',
    blocs: [
      {
        t: 'Un soir au bord de l’eau, des boutons le lendemain : moustique ou punaise ?',
        paras: [
          'Voici une confusion bien excusable au bord de la Seine. On dîne dehors, on rentre tard, on se réveille avec quatre marques au mollet. La piqûre seule ne permet pas de désigner le coupable, et un œil exercé s’y trompe aussi. Il faut donc regarder ailleurs que sur la peau.',
          'Le moustique vole et bourdonne ; la punaise de lit n’a pas d’ailes utilisables et se déplace en marchant, la nuit, depuis une cachette proche. Le premier laisse une chambre intacte. La seconde laisse des traces : points noirs, peaux vides, parfois une petite tache de sang sur l’oreiller. **Cherchez dans le lit avant de chercher sur internet.** Une nuit sans sortie, fenêtre fermée, apporte également un renseignement utile.',
          'Tenez un relevé sur deux semaines, avec trois colonnes : soirée dehors, marques nouvelles, tache sur le drap. Si les boutons n’apparaissent qu’après les promenades, la piste de l’insecte volant se confirme. S’ils continuent par temps froid et que le drap se tache, envoyez-nous la photo de la literie. Ce relevé nous servira aussi à estimer l’ancienneté du problème. Le comparatif [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) complète cette enquête, sans remplacer l’avis d’un médecin si une réaction s’étend.',
        ],
      },
      {
        t: 'La foire de l’île : acheter un objet, pas son passager',
        paras: [
          'Quand les brocanteurs s’installent sur l’île des Impressionnistes, les Catoviens rentrent avec un cadre, une malle, un paravent. L’objet ancien a du charme parce qu’il a vécu. Encore faut-il savoir où il a passé la semaine précédente : dans un magasin éclairé, dans un camion rempli de literie, au fond d’une maison vidée la veille.',
          'Posez la question au vendeur, sans détour. Puis faites tourner l’objet entre vos mains. Un cadre s’inspecte par l’arrière, le long du papier de bordage et des petits clous. Une malle se vérifie dans sa doublure, sous les courroies, dans la serrure. Un paravent tendu de tissu pose davantage de difficultés : si l’étoffe est agrafée et que l’on ne voit pas derrière, **admirez-le et laissez-le sur le stand**.',
          'Une fois rentré, réservez à votre trouvaille un lieu d’attente. Un garage, une buanderie, un coin de cuisine carrelé font l’affaire, sur un drap blanc. Regardez le drap au bout de quelques jours. Les petits textiles, napperons ou rideaux, passent à 60 °C si la matière l’accepte. Les petits objets qui tiennent dans un congélateur peuvent y rester 72 heures au moins, à −20 °C. Accrochez ensuite le cadre où vous voulez, mais évitez la première semaine le mur situé juste au-dessus du lit. Et si la trouvaille était un sommier ancien au charme fou, contentez-vous de la photo : il est fait de fentes, de sangles et de toile tendue. Pour connaître les autres portes d’entrée, lisez [comment on attrape des punaises](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Une villa, trois sonnettes : le plafond de l’un est le plancher de l’autre',
        paras: [
          'Derrière une façade de brique et de pierre, il n’est pas rare de trouver plusieurs foyers. La salle de réception est devenue un deux-pièces, l’étage noble un quatre-pièces, les chambres du haut un studio. Les cloisons ajoutées après coup ne suivent pas toujours la structure, et une porte condamnée derrière une bibliothèque reste une porte.',
          'Dans ce type de maison, faites l’inventaire des anciens passages. Où menait l’escalier de service ? Quelle pièce communiquait avec la vôtre ? Le conduit de cheminée sert-il encore ? Ces questions passionnent les amateurs de patrimoine ; elles intéressent aussi le technicien, car **un parquet qui court sous une cloison relie deux chambres**. Une ancienne photo ou un plan de vente aident à comprendre en cinq minutes ce que l’œil met une heure à deviner. Joignez-les à votre demande de devis, elles éviteront de découvrir une seconde chambre le jour de la visite.',
          'Entre occupants, réglez l’affaire à trois plutôt que chacun de son côté. Un message commun, une même semaine, une inspection à tous les étages. Si un seul logement est atteint, il sera le seul traité. La vapeur sèche avance le long des lames et des moulures sans détremper le bois ; la neige carbonique s’occupe des matelas et des tentures. Demandez une attestation par logement. Quand l’un des trois vendra son lot, il n’aura pas à réclamer un papier aux deux autres.',
        ],
      },
      {
        t: 'Seul parent à la maison : préparer sans y passer la nuit',
        paras: [
          'Quatorze cent trois familles monoparentales vivent à Chatou, selon l’Insee. Pour elles, la liste de préparation d’un traitement peut ressembler à une montagne : laver, trier, ensacher, coucher les enfants, recommencer. Respirez. Tout n’a pas la même importance, et l’essentiel tient en trois gestes.',
          'Premier geste, le linge des lits touchés, à 60 °C, une machine par soir s’il le faut. Deuxième geste, les vêtements propres dans des sacs fermés, sans repassage ni pliage soigné. Troisième geste, l’accès : que l’on puisse faire le tour de chaque lit. **Le reste peut attendre notre arrivée.** Ne videz pas les bibliothèques, ne démontez pas la chambre des enfants à minuit, ne descendez aucun matelas à la cave.',
          'Aux enfants, dites les choses simplement. « Il y a de petits insectes dans le lit, un monsieur ou une dame vient les enlever, tu dormiras ici ce soir. » Un sac à leur nom, avec le doudou lavé et le pyjama propre, leur donne un rôle. Prévenez aussi l’autre parent si les enfants dorment ailleurs une partie du temps, et choisissez un créneau qui vous arrange réellement : nous travaillons le soir et le week-end au même tarif. Si le devis vous inquiète, demandez ce qui le compose ligne par ligne avant de le signer. En urgence, un soir où les enfants pleurent, contentez-vous de changer les draps et de nous écrire ; la nuit ne se prête pas aux grands travaux. La liste complète se trouve dans [préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Sur les hauteurs, l’ascenseur monte tout, y compris les bonnes intentions',
        paras: [
          'Le quartier de l’Europe et la résidence Bel-Air regardent la vallée depuis le nord de la ville. Dans un immeuble haut, le bruit d’un matelas que l’on descend passe inaperçu. Le voisin croit bien faire : il débarrasse sa chambre, appuie sur le bouton du rez-de-chaussée et laisse l’objet contre le mur du local. En chemin, le tissu a touché la cabine, le hall et trois poignées.',
          'Gardez la literie dans la chambre jusqu’à l’avis du technicien. Si elle doit partir, elle voyagera enfermée dans une housse, avec un mot dessus : « punaises, ne pas récupérer ». Cette étiquette n’a rien d’humiliant. **Elle évite qu’un autre habitant ne la remonte** en pensant faire une bonne affaire, deux étages plus haut.',
          'Pour situer un foyer, raisonnez à la fois par palier et par colonne. Le logement du même numéro à l’étage supérieur possède sa chambre au-dessus de la vôtre, sa gaine dans le même axe. Prévenez le syndic ou le bailleur avec ces deux informations, votre colonne et votre étage. Un message affiché dans la cabine touche tout le monde, mais il doit rester neutre : une date de visite, un contact, aucun numéro de porte. Demandez aussi que l’on puisse accéder aux logements inoccupés, car un traitement des punaises de lit réussi suppose de connaître l’état de chaque voisin immédiat. L’article [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas) répond à la question que l’on se pose devant l’ascenseur.',
        ],
      },
      {
        t: 'Cyclistes de passage, sacoches au salon : l’étape sur la véloroute',
        paras: [
          'La véloroute de Paris à Londres suit les berges, et certains habitants ouvrent leur porte à des cyclistes, amis d’amis ou parents en vacances. Ils ont dormi la veille dans une auberge, l’avant-veille dans une tente, et leurs quatre sacoches contiennent toute leur garde-robe. On les installe au salon, on parle du vent de face, on oublie le reste.',
          'Accueillez l’équipage dans l’ordre. Les vélos et les sacoches restent dans l’entrée ou au garage. Proposez une machine à laver dès l’arrivée : un voyageur ne refuse jamais ce luxe, et le linge passe à chaud sans que personne ne se sente visé. Donnez-lui ensuite une serviette et **une chaise pour poser ses affaires**, plutôt que le bord du canapé.',
          'Après le départ, retirez les draps du couchage, pliez-les sur eux-mêmes et portez-les directement au tambour. Ouvrez le convertible en grand, éclairez la pliure, puis laissez-le nu une journée. Une semaine plus tard, jetez encore un coup d’œil. Si c’est vous qui prenez la route, appliquez la même règle en sens inverse : sacoches vidées sur le carrelage, tapis de sol déroulé à la lumière, sac de couchage inspecté à la capuche. Le voyage y gagne en légèreté, et la chambre retrouve son occupant seul. Les sacoches vides se rangent suspendues, rabat ouvert, dans un endroit clair où un intrus se remarquerait.',
        ],
      },
      {
        t: 'Vivre quelques semaines en résidence, le temps d’un chantier ou d’une mutation',
        paras: [
          'Les travaux de la maison prennent du retard, une mutation tombe en février, et la famille s’installe dans un logement de séjour. La commune possède une résidence de tourisme de 153 places. On y arrive avec bien plus qu’une valise : des couettes, des jouets, un carton de vaisselle, parfois l’oreiller de chacun.',
          'Le jour de l’entrée, inspectez avant de ranger. Demandez à la réception **quand la literie a été vérifiée** ; la question est légitime et la réponse doit être simple. Gardez vos cartons fermés, n’ouvrez que le nécessaire, étiquetez ce qui a touché un lit. Un logement provisoire à moitié déballé se quitte plus facilement.',
          'Le jour du départ, refaites le chemin à l’envers. Lavez à chaud ce qui a servi, contrôlez les coutures des oreillers, fermez les sacs, et ne les ouvrez pas dans la chambre fraîchement repeinte. Si vous avez vu un insecte pendant le séjour, signalez-le avant de rendre les clés : l’établissement pourra bloquer l’unité et faire vérifier celles d’à côté. Un traitement des punaises de lit s’organise d’autant mieux que l’information arrive tôt. Les exploitants trouveront nos modalités sur la page [professionnels](/professionnels), et les voyageurs un complément dans [location de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Exemple type à Chatou : les étapes d’un traitement des punaises de lit dans une villa partagée',
    intro: 'Imaginons une maison divisée en trois logements. Au premier étage, un couple découvre des taches derrière un lit en noyer. Le studio des combles est loué, le rez-de-chaussée habité par une retraitée.',
    etapes: [
      { t: 'Premier regard', x: 'Le couple photographie les taches et l’arrière du lit, puis nous écrit au 07 68 07 72 19. Nous demandons une vue de la cloison et le nom des pièces situées dessus et dessous.' },
      { t: 'Esquisse', x: 'Un devis gratuit est établi pour l’étage. Les deux autres occupants sont prévenus ; une inspection de leurs chambres est prévue au même rendez-vous.' },
      { t: 'Mise en place', x: 'Linge à 60 °C, vêtements ensachés, tapis levé. Le lit en noyer reste debout : le démonter ferait tomber des insectes entre les lames.' },
      { t: 'Première séance', x: 'La literie est traitée par le froid, le bois sculpté et le parquet à la vapeur. Le studio du haut est sain ; au rez-de-chaussée, rien non plus.' },
      { t: 'Seconde séance', x: 'Dix à quinze jours ont passé. Les larves écloses sont éliminées, et le technicien revoit la chambre du dessus par précaution.' },
      { t: 'Vernissage', x: 'Le couple reçoit son attestation et garde un drap clair pendant un mois environ. La garantie, elle, court un an sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Chatou : reconnaître une entreprise soignée en six coups d’œil',
    intro: 'Un faux tableau se trahit dans les détails, une offre bâclée aussi. Prenez cinq minutes pour examiner la proposition de chaque société de désinsectisation, y compris la nôtre.',
    criteres: [
      { t: 'La signature', x: 'Raison sociale, coordonnées, nom d’un interlocuteur : vous devez savoir qui viendra et qui répondra dans six mois, quand la garantie courra encore.' },
      { t: 'Le prix sous le cadre', x: 'Il doit être visible avant la visite. Nous annonçons **290 € TTC** pour un studio ou un T1, et un devis gratuit pour les surfaces supérieures.' },
      { t: 'La matière', x: 'Bois verni, velours, laine : demandez comment chaque support sera traité. Un exterminateur qui connaît la vapeur et la neige carbonique vous répondra sans hésiter.' },
      { t: 'La seconde couche', x: 'Le retour, dix à quinze jours après, vise les œufs éclos dans l’intervalle. Chez nous, ces deux passages sont compris dans le montant annoncé.' },
      { t: 'Le certificat', x: 'Le **Certibiocide** encadre l’emploi des insecticides professionnels. Faites-vous présenter celui du technicien le matin de l’intervention.' },
      { t: 'Le cartel', x: 'Une attestation datée et une garantie écrite d’un an closent le dossier. Vérifiez que les pièces traitées y sont nommées une à une.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles venir du jardin ou des berges de la Seine ?', a: 'Non, cette espèce vit à l’intérieur, près des personnes qui dorment. Les insectes du jardin et les moustiques des bords de l’eau n’ont rien à voir avec elle. Elle arrive dans un bagage, un vêtement ou un meuble venu d’un lieu infesté. Si vous trouvez une punaise sur un rideau, photographiez-la : la forme du corps permet de distinguer les espèces.' },
    { q: 'Un tableau accroché au-dessus du lit peut-il cacher des punaises ?', a: 'Oui, si le lit voisin est infesté. L’espace entre le cadre et le mur est étroit, sombre et proche du dormeur. Décrochez-le doucement au-dessus d’un drap blanc et regardez le dos, les clous et l’attache. S’il y a des taches noires, reposez-le à plat dans la chambre et signalez-le au technicien. Ne pulvérisez rien sur la toile.' },
    { q: 'Que faire d’un matelas infesté dans un immeuble avec ascenseur ?', a: 'Laissez-le dans la chambre : il peut être traité sur place. Le descendre sans protection risque de semer des insectes dans la cabine et le hall. Si le technicien conseille de vous en séparer, il devra partir dans une housse hermétique, avec une mention claire. Renseignez-vous auprès de la mairie pour le retrait des encombrants avant de le sortir.' },
    { q: 'Le traitement peut-il se faire pendant que les enfants sont à l’école ?', a: 'Oui, c’est un bon moment. Avec le froid et la vapeur, ils retrouvent leur chambre le soir même. Si un insecticide est nécessaire dans une fente, le technicien vous indique combien de temps attendre et aérer. Laissez leurs doudous lavés dans un sac fermé, à leur portée, et prévoyez que chacun redorme dans son propre lit.' },
    { q: 'Comment inspecter une chambre mansardée sous les toits ?', a: 'Commencez par le lit, plus bas et plus proche des murs que dans une chambre ordinaire. Suivez ensuite la ligne où le rampant rejoint le sol, puis la trappe de la soupente. Éclairez de côté pour faire ressortir le relief. Ne sortez pas les cartons entreposés derrière : décrivez-les-nous, ils seront examinés sur place.' },
    { q: 'Puis-je continuer à recevoir des amis pour la nuit ?', a: 'Attendez la fin du second passage et la vérification des couchages. Un invité pourrait repartir avec un insecte dans son sac, ou réveiller une chambre inoccupée qui ne montrait rien. En journée, recevez normalement au salon. Si des amis ont dormi chez vous récemment, prévenez-les : une inspection de leur lit suffit pour les rassurer.' },
  ],
}
export default plus
