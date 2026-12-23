import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77373',
  signes: {
    titre: 'Pontault-Combault : reconnaître les punaises de lit en six images et six endroits',
    intro: 'Une lampe frontale laisse les deux mains libres : c’est le meilleur outil du dimanche. Suivez les photos dans l’ordre, depuis le lit le plus proche de la porte.',
    items: [
      'Sans ailes, brun acajou, de 5 à 7 mm : elle marche, elle ne saute pas. Dans un pavillon du **Village Anglais**, cherchez-la au dos de la tête de lit et sous les patins du sommier.',
      'Translucides à la naissance, elles ne dépassent pas 4,5 mm avant leur dernière mue. Un lit gigogne d’adolescent, avec ses rails et ses équerres, leur fournit des abris sur mesure.',
      'Comptez un millimètre, pas davantage. Collés dans une fente, ils résistent au balai. Regardez l’envers des lattes et les trous de vis des lits montés en kit.',
      'Des taches rondes, brun très foncé, qui traversent la housse. Dans une chambre du **Pavé**, passez aussi la lampe sur la plinthe et le bas du rideau.',
      'Elles démangent plus ou moins selon les personnes. Si elles apparaissent après chaque nuit dans la même pièce et jamais ailleurs, c’est la pièce qu’il faut interroger.',
      'Un amas mêlant bêtes, mues et œufs signale un point de départ. Notez son emplacement sur un plan de l’étage : le technicien ira droit dessus.',
    ],
  },
  chiffres: {
    titre: 'Le logement à Pontault-Combault : neuf chiffres utiles face aux punaises de lit',
    intro: 'La ville pavillonnaire a changé : pour la première fois dans ces relevés, les appartements y dépassent les maisons. Cette bascule modifie la façon de chercher l’insecte.',
    lignes: [
      { i: 'Appartements', v: '8 450, soit 51,4 %', x: 'Ils n’étaient que 6 364 en 2012. Des habitants venus d’une maison découvrent la vie avec un plafond qui est aussi le plancher de quelqu’un.' },
      { i: 'Maisons', v: '7 905, soit 48,1 %', x: 'Presque à égalité : une même rue peut demander deux méthodes, par étage d’un côté, par palier de l’autre.' },
      { i: 'Construction entre 1971 et 1990', v: '6 313 résidences, soit 41,5 %', x: 'Les grandes années de la commune : étages mansardés, placards sous pente, lambris de sous-sol.' },
      { i: 'Logements de cinq pièces ou plus', v: '4 840, soit 31,0 %', x: 'Presque un sur trois. Avec quatre chambres, on inspecte d’abord celle du dormeur piqué, puis ses voisines.' },
      { i: 'Logements de deux pièces', v: '2 685, soit 17,2 %', x: 'Ils étaient 1 926 en 2012 : premiers logements de couple, où la chambre et le salon ne sont séparés que par une cloison légère.' },
      { i: 'Couples avec enfants', v: '5 079, soit 32,3 % des ménages', x: 'Des soirées pyjama, des camps d’été, des sacs de sport : la maison vit, et l’insecte profite de ces allées et venues.' },
      { i: 'Ancienneté moyenne des locataires', v: '8,2 ans', x: 'Contre 18,2 ans chez les propriétaires. Le locataire a plus de chances de prendre la suite de quelqu’un dont il ne sait rien.' },
      { i: 'Habitants de 65 à 79 ans', v: '4 280, soit 10,9 %', x: 'Ils étaient 2 840 en 2012. Une génération de grands-parents qui garde, héberge et prête des lits.' },
      { i: 'Hôtels au 1er janvier 2026', v: '3 hôtels, 266 chambres', x: 'Des étapes au bord des grands axes, où la valise mérite de rester sur son support.' },
    ],
    note: 'Ces données proviennent de l’Insee (recensement 2023, parc hôtelier au 1er janvier 2026) et décrivent la ville, pas l’insecte. Ce que l’on sait des punaises de lit à l’échelle du pays figure dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit à Pontault-Combault : à chaque logement son plan de traitement',
    intro: 'Six profils types, du lotissement ancien à la résidence neuve. Trouvez le vôtre et regardez surtout la dernière colonne : c’est ce que vous pouvez faire avant notre arrivée.',
    lignes: [
      { l: 'Maison agrandie du Val du Muguet', risque: 'Extension, ancienne véranda devenue chambre', methode: 'Contrôle de l’ancien et du neuf, **vapeur** à la jonction des deux', preparer: 'Dire quelles pièces ont été ajoutées' },
      { l: 'Pavillon des Berchères ou des Hantes', risque: 'Chambres sous pente, lits d’adolescents', methode: '**Neige carbonique** sur les couchages, vapeur dans les lambris', preparer: 'Dégager les placards bas sous le toit' },
      { l: 'Deux-pièces dans une résidence récente', risque: 'Lit coffre, cloison avec le salon', methode: 'Froid, puis contrôle du canapé', preparer: 'Vider le coffre du lit dans des sacs fermés' },
      { l: 'Appartement du Bouquet de Pontault', risque: 'Palier commun, deux chambres mitoyennes', methode: 'Protocole **mixte** quand plusieurs pièces sont atteintes', preparer: 'Avertir le syndic et le voisin direct' },
      { l: 'Longère ou maison du vieux bourg', risque: 'Escalier de bois, meubles de famille', methode: 'Vapeur sèche marche par marche', preparer: 'Retirer le tapis d’escalier, le rouler sur place' },
      { l: 'Chambre d’hôtel au bord de la RN 4', risque: 'Tête de lit fixée, banquette, moquette', methode: 'Froid sans odeur, pièces voisines visitées', preparer: 'Fermer la chambre à la vente, garder le linge à part' },
    ],
    fin: 'Le prix dépend du nombre de pièces atteintes et de l’ancienneté du foyer, pas du quartier. Une photo du lit et un croquis de l’étage suffisent pour un premier chiffrage. Avant la visite, notre [liste de préparation](/blog/preparer-logement-traitement-punaises-de-lit) vous évitera de trop en faire.',
  },
  guide: {
    titre: 'Vivre sans punaises de lit à Pontault-Combault : le guide des maisons, des résidences et des trajets',
    intro: 'Entre la forêt et la nationale, la ville mêle vieux lotissements et immeubles récents. Chaque scène qui suit part d’une situation que l’on connaît tous.',
    blocs: [
      {
        t: 'Une maison qui a grandi par morceaux',
        paras: [
          'Les premiers lotissements de Pontault-Combault remontent au **début du XXe siècle**, face à la gare. Depuis, les maisons ont vécu : une véranda fermée, un garage transformé, un étage gagné sous le toit. De dehors, on voit un pavillon. De dedans, l’insecte trouve des raccords, des doublages, des seuils entre deux époques, et ce sont ces coutures-là qu’il emprunte.',
          'Avant notre visite, racontez l’histoire des travaux. Où passait l’ancien mur ? Quelle chambre a été ajoutée, et quand ? Un lambris posé sur un ancien papier peint cache un espace que l’on n’explore pas de la même façon qu’une cloison pleine. Cinq minutes de récit nous évitent de découvrir à la fin de la matinée une pièce dont personne n’avait parlé. Si vous avez encore les plans, sortez-les ; sinon, un dessin au dos d’une enveloppe fait l’affaire, avec une croix par lit.',
          'De votre côté, faites un tour simple, carnet en main. Combien de couchages, en comptant la banquette de la mezzanine et le futon du bureau ? Lesquels ont servi depuis l’été ? Un lit inutilisé peut rester longtemps silencieux, car une adulte se passe de repas pendant plusieurs mois. Il figure donc sur la liste au même titre que les autres. La fiche [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit) vous guide pièce après pièce.',
        ],
      },
      {
        t: 'La leçon de Madame Sans-Gêne',
        paras: [
          'Un maréchal fut maire de Combault au début du XIXe siècle, et son épouse est passée à la postérité sous le nom de **Madame Sans-Gêne**. Empruntons-lui son franc-parler, car c’est la gêne qui fait durer les punaises. On cache ses bras sous des manches longues, on décline les invitations, on achète des produits en cachette. L’insecte, lui, ne connaît pas la honte.',
          'Dites-le donc à voix haute, à ceux que cela concerne : le conjoint, les enfants, les personnes qui ont dormi chez vous ces dernières semaines, le voisin de palier. Une phrase suffit : « Nous avons des bêtes dans la chambre, un traitement des punaises de lit est prévu, regardez de votre côté. » Vous n’avez rien à justifier, ni la poussière sous le lit, ni le voyage de l’été dernier. D’après l’Anses, **11 %** des ménages français ont connu ce problème entre 2017 et 2022.',
          'Certains répondront par un conseil miracle, entendu ou lu quelque part. Remerciez et n’en faites rien : un produit mal choisi chasse l’insecte plus loin et complique la suite. Demandez-leur plutôt une chose utile, comme garder les enfants pendant la visite ou prêter un congélateur. Une épreuve partagée se règle mieux. Et si la honte persiste, sachez que notre véhicule peut rester discret : il suffit de le demander en fixant le rendez-vous.',
        ],
      },
      {
        t: 'Adolescents : la chambre où l’on n’entre plus',
        paras: [
          'Pontault-Combault compte 5 377 habitants de 15 à 24 ans. À cet âge, la porte est fermée, le linge vit au sol et le matelas sert de canapé, de bureau et de table à manger. Aucun reproche là-dedans, mais un vrai problème de détection : les traces sont là, et **le seul qui pourrait les voir ne sait pas ce qu’il regarde**.',
          'Montrez-lui une photo, une seule, et confiez-lui la mission. Les adolescents repèrent très bien une bête de 6 mm quand on leur explique l’enjeu. Il soulève l’angle du matelas, éclaire la fente du sommier, photographie, vous envoie le résultat. La démarche lui laisse son intimité, et vous obtenez l’information que trois semaines de remarques n’auraient pas donnée.',
          'Si le lit est touché, pensez aux copains. Une soirée à plusieurs sur des matelas au sol suffit pour qu’un sac emporte un passager. Prévenez les parents, sans enquête ni coupable. Votre enfant préférera peut-être l’annoncer lui-même à ses amis ; laissez-lui cette première phrase, puis appelez les adultes. Pour la chambre elle-même, le froid évite d’imprégner les livres, la console et les vêtements. Et un sol dégagé, pour une fois, sera demandé par quelqu’un d’autre que vous : le technicien.',
        ],
      },
      {
        t: 'Remplacer un lit sans déplacer le problème',
        paras: [
          'Le réflexe est ancien : il y a des bêtes dans le matelas, achetons un matelas. Deux semaines plus tard, le neuf est habité à son tour, parce que l’insecte logeait aussi dans le cadre, la plinthe et la table de chevet. Le vendeur n’y est pour rien, la literie non plus. Un achat ne remplace pas un traitement des punaises de lit. Il peut le **suivre**, si la literie était vraiment à changer.',
          'L’ordre compte donc plus que la marque. On inspecte, on traite, on revient dix à quinze jours après, on surveille ; ensuite seulement, on se fait livrer. Si la livraison est déjà prévue, demandez à la décaler, ou laissez le nouveau matelas dans son emballage, debout, hors de la chambre, jusqu’au second passage.',
          'Pour l’ancien, une règle de politesse et de prudence : filmez-le entièrement avant de lui faire franchir la porte, fermez le film au ruban et inscrivez dessus « punaises ». Celui qui serait tenté de le récupérer sur le trottoir vous en saura gré. Vous hésitez entre garder et jeter ? L’article [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) pèse les deux solutions.',
        ],
      },
      {
        t: 'Sur la route toute la semaine : la voiture, la valise, l’hôtel',
        paras: [
          'La nationale 4, l’A4 et la Francilienne se croisent aux portes de la ville. On y vit parce que l’on roule : commerciaux, techniciens, formateurs, une nuit ici, deux nuits là. Le voyage fait partie des facteurs de risque relevés par l’Anses, et le voyageur régulier multiplie les lits inconnus.',
          'Adoptez une routine de trois minutes à l’arrivée. La valise attend dans la salle de bains pendant que vous écartez l’oreiller, tirez le drap et regardez la couture côté mur. Rien ? Installez-vous, valise fermée sur le support. Un doute ? Descendez à la réception **avant** d’avoir ouvert vos affaires, demandez une autre chambre, éloignée de la première. Prenez aussi une photo, avec le numéro de la chambre et la date : elle aidera l’établissement à réagir, et vous à savoir quoi surveiller en rentrant.',
          'Reste la voiture, où le sac passe la semaine. Personne n’y dort, ce qui en fait un mauvais refuge pour l’insecte, mais un sac de linge oublié dans le coffre rentrera un jour à la maison. Videz ce coffre le vendredi, examinez les coutures du siège s’il a porté une valise suspecte, et consultez nos conseils sur les [punaises en voiture](/blog/punaises-de-lit-voiture). Le linge de route, lui, ne monte pas à l’étage : il va droit au tambour.',
        ],
      },
      {
        t: 'Copropriété récente : apprendre à être voisins',
        paras: [
          'En 2023, les appartements sont passés devant les maisons. Dans une résidence neuve, on se salue au parking sans toujours connaître les prénoms, et personne ne sait très bien à qui signaler une punaise. Le gardien, s’il existe ? Le conseil syndical ? Commencez par le **syndic**, par écrit, avec la date, la pièce et une photo.',
          'Votre logement reste votre affaire, ou celle de votre bailleur ; l’immeuble, lui, a besoin d’être averti. Le syndic peut écrire aux lots contigus et rassembler les demandes sur une même journée. Pour le technicien, trois portes ouvertes à la suite valent mieux que trois visites étalées sur deux mois, et chaque occupant garde un devis à son nom. Si vous louez, prévenez votre propriétaire le même jour : c’est lui qui doit vous fournir un logement exempt de nuisibles, et il siège peut-être à l’assemblée où l’on parlera de l’immeuble.',
          'Deux détails comptent dans le bâti neuf. Les cloisons creuses et les gaines passent d’un lot à l’autre, exactement comme dans les immeubles plus vieux. Et les placards livrés d’usine, avec leurs trous de réglage, font d’excellentes cachettes. Signalez-nous les rangements collés au lit. Côté ambiance, évitez l’affiche accusatrice dans l’ascenseur ; un message factuel et daté fait plus pour la résidence que dix soupçons.',
        ],
      },
      {
        t: 'Deux appartements qui n’en font plus qu’un',
        paras: [
          'Vous vous installez ensemble. Chacun arrive avec son lit, son canapé, ses coussins, et l’on discute longuement de la table basse à garder. Une autre question mérite cinq minutes : où ces meubles ont-ils vécu ? L’un sort d’une colocation, l’autre d’un studio meublé loué trois ans. En réunissant deux foyers, on réunit aussi **deux passés de literie**.',
          'Décidez avant le camion. Inspectez les deux lits, chacun chez soi, le même soir, en vous envoyant les photos. Gardez celui dont la structure est la plus simple, celle que l’on voit et que l’on démonte. Ce qui part chez un cousin ou sur un site d’annonces reçoit le même examen que ce qui reste. Puis lavez à 60 °C tout le linge de maison des deux côtés, avant de le mêler dans la même armoire.',
          'Si l’un des logements est touché, dites-le sans détour à l’autre. Mieux vaut retarder un emménagement de deux semaines que commencer une vie commune par une chasse nocturne. Le traitement des punaises de lit se fait alors à l’ancienne adresse, meubles en place, et le second passage intervient avant le départ si le calendrier le permet. Parlez-nous des deux dates, nous chercherons un enchaînement tenable.',
        ],
      },
      {
        t: 'Chez les grands-parents, le mercredi et les vacances',
        paras: [
          'Papi et mamie habitent à dix minutes, gardent les enfants, prêtent la chambre du fond. Quand une maison est touchée, l’autre doit être regardée, et l’on commence rarement par là. On pense à l’école, au train, au dernier hôtel, avant de penser à la chambre où l’enfant fait la sieste chaque semaine. Le trajet se fait dans les deux sens : un sac de change, un oreiller fétiche, un **lit parapluie** qui passe de coffre en coffre et que l’on replie toujours trop vite.',
          'Ouvrez ce lit en plein jour, sur la terrasse. Regardez les tubes, les angles cousus, le petit matelas roulé avec son scratch. Lavez ce qui se lave à 60 °C, essuyez le reste, et laissez-lui un domicile fixe tant que l’affaire n’est pas close. Faites la même chose avec le tapis de sieste et les sièges d’appoint en tissu. Un second jeu de draps et un doudou qui ne quitte pas la maison des grands-parents allègent les bagages, donc les occasions de voyage pour l’insecte.',
          'Des grands-parents qui vivent seuls n’osent pas toujours parler de leurs boutons. Posez la question franchement, puis proposez de faire le lit avec eux : à deux, on soulève un matelas sans effort et l’on voit tout. Si les deux maisons sont atteintes, dites-le dès le premier appel. En cas d’urgence, une rentrée ou un départ par exemple, précisez-le. Nous établissons un devis pour chacune et rapprochons les dates, afin que l’insecte n’ait nulle part où revenir.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Pontault-Combault : à quoi ressemble un traitement, semaine après semaine',
    intro: 'Exemple type : une maison des Tourelles, un couple, deux adolescents, un salon avec convertible. Les piqûres ont commencé dans la chambre du cadet.',
    etapes: [
      { t: 'Le doute', x: 'Une photo du drap, une autre de la bête, envoyées sur WhatsApp ou décrites au 07 68 07 72 19. Si ce n’est pas une punaise de lit, nous vous le disons et l’affaire s’arrête là.' },
      { t: 'L’accord', x: 'Prix écrit, pièces nommées, deux visites indiquées. Vous signez quand vous êtes prêt ; aucun déplacement n’est lancé avant.' },
      { t: 'Les préparatifs du cadet', x: 'Lui trie le sol de sa chambre, vous lancez les machines à 60 °C. Les affaires propres sont enfermées et restent dans la pièce où elles étaient.' },
      { t: 'Le jour de la visite', x: 'Inspection des trois chambres et du convertible, traitement des pièces touchées, explications sur place. La famille redort chez elle, chacun dans son lit.' },
      { t: 'La seconde visite', x: 'Elle tombe dix à quinze jours plus tard, le temps que les derniers œufs éclosent. Nous reprenons les mêmes fentes et contrôlons ce qui était resté propre.' },
      { t: 'La vie reprend', x: 'Vous rangez l’attestation, vous gardez une housse claire sur le matelas du cadet. La garantie couvre un an ; un signe suspect se photographie, il ne s’attend pas.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Pontault-Combault : les six vérifications',
    intro: 'Un traitement des punaises de lit réussi commence au téléphone. Voici ce que vous pouvez contrôler vous-même, sans rien connaître aux insectes, avant de confier vos clés.',
    criteres: [
      { t: 'Elle accepte de regarder avant de vendre', x: 'Une photo doit suffire à dire oui, non ou peut-être. Une société de désinsectisation honnête vous le dit si vous n’avez pas de punaises.' },
      { t: 'Elle écrit son prix', x: 'Montant total, taxes comprises, communiqué avant le rendez-vous. Chez nous, **290 € TTC** pour un studio ou un T1, devis gratuit pour toute autre surface.' },
      { t: 'Elle annonce deux rendez-vous', x: 'L’un pour l’essentiel de la colonie, l’autre pour les éclosions tardives. Les deux figurent dans notre tarif.' },
      { t: 'Elle montre son Certibiocide', x: 'Ce certificat concerne la personne qui applique le produit. Demandez-le à l’exterminateur qui sonne chez vous, pas seulement au standard.' },
      { t: 'Elle sait travailler autour de votre vie', x: 'Samedi, soirée, télétravail, enfant malade : un horaire réaliste évite d’annuler. Nous venons sept jours sur sept, au même prix.' },
      { t: 'Elle s’engage après son départ', x: 'Un an de garantie sur les pièces traitées, écrit noir sur blanc, avec une attestation. Demandez à lire ces deux documents avant l’intervention.' },
    ],
  },
  faq: [
    { q: 'Le jardin ou la forêt Notre-Dame peuvent-ils amener des punaises de lit ?', a: 'Non. Cet insecte vit à l’intérieur, près des personnes qui dorment. Les punaises que vous voyez sur les tomates ou les volets en automne sont d’autres espèces et ne s’intéressent pas à vous. Si une bête trouvée près d’une fenêtre vous intrigue, envoyez-nous une photo : l’identification évite un traitement inutile.' },
    { q: 'Faut-il annuler une soirée pyjama si l’on a des punaises ?', a: 'Oui, reportez-la après le second passage. Les sacs et les duvets posés au sol sont le moyen le plus simple d’exporter l’insecte chez les invités. Si la soirée a déjà eu lieu, prévenez les parents : un lavage à 60 °C et un coup d’œil au lit pendant quelques semaines leur suffisent pour être tranquilles.' },
    { q: 'Un lit coffre est-il plus difficile à traiter ?', a: 'Il demande plus de temps, car le caisson, les vérins et le tissu du fond offrent des cachettes supplémentaires. Videz-le dans des sacs fermés, sans déplacer son contenu vers une autre chambre. Nous traitons ensuite l’intérieur, les charnières et la base. Signalez-le au moment du devis, avec une photo du mécanisme ouvert.' },
    { q: 'Peut-on partir en vacances entre les deux passages ?', a: 'C’est possible, mais parlez-nous-en : la date du second passage doit rester dans la fenêtre des dix à quinze jours. Une maison vide ne fait pas mourir les punaises, qui supportent un long jeûne. Partez avec du linge lavé à 60 °C et une valise contrôlée, afin de ne pas emporter le problème.' },
    { q: 'Comment savoir si les punaises viennent du salon ou de la chambre ?', a: 'Cherchez où les traces sont les plus denses. Les points noirs, les mues et les œufs s’accumulent près de l’endroit où l’on reste immobile le plus longtemps. Si quelqu’un s’endort chaque soir devant la télévision, le canapé doit être inspecté comme un lit. Notre article sur les [punaises de canapé](/blog/punaises-de-lit-canape) montre où regarder.' },
    { q: 'Une maison neuve ou rénovée protège-t-elle des punaises de lit ?', a: 'Non. L’insecte ne naît pas dans les murs, il arrive avec des affaires. Une chambre refaite à neuf peut donc être touchée dès le premier meuble d’occasion. Des plinthes jointives et des fissures rebouchées réduisent seulement le nombre de cachettes, ce qui facilite l’inspection et le traitement.' },
  ],
}
export default plus
