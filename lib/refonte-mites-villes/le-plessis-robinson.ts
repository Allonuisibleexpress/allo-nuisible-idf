// Mites au Plessis-Robinson (25/12/2026). Angle : le neuf ne protège pas. Une ville largement rebâtie depuis 1991 : cuisines équipées, dressings, cartons d’emménagement, et des mites quand même.
// Faits sur la ville : pas de dossier derat-blocs ; repris des pages en ligne (lib/refonte-punaises.ts, lib/punaises-plus/le-plessis-robinson.ts, lib/refonte-guepes.ts) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92060', 'Le Plessis-Robinson')
const INSEE = { label: 'Insee, dossier complet du Plessis-Robinson (recensement de 2023 : logements par période d’achèvement)', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92060' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« C’est impossible, l’immeuble est récent. » Une mite ne consulte pas le permis de construire. Au Plessis-Robinson, où près d’un logement sur deux a été achevé depuis 1991, elle entre dans une cuisine équipée avec un paquet de riz et dans un dressing avec un manteau. Nous cherchons où, puis nous traitons sans abîmer le neuf.',
  societe: {
    titre: 'Société de désinsectisation au Plessis-Robinson (92350) : des murs récents, des mites comme ailleurs',
    paras: [
      'Voici une ville qui a changé de visage en trente ans : le **Cœur de Ville**, douze hectares construits entre **1991 et 2005**, puis une **nouvelle cité-jardin** inaugurée en **2008**, d’après Wikipédia. Qui dit récent dit façade nette, hall à digicode, placards qui ferment en douceur. Rien de tout cela ne concerne la mite. Elle ne vit pas des fissures d’un mur, mais de ce que l’on pose derrière la porte : un sachet de semoule, un col de laine, une couette en plumes.',
      'La confusion habituelle porte sur le mot. **Mite alimentaire** et **mite des vêtements** sont deux insectes séparés : la première se développe dans les denrées sèches, la seconde dans les fibres d’origine animale. Dans un appartement ouvert, où la cuisine donne sur le séjour et le séjour sur la chambre, on voit passer un papillon sans savoir de quelle pièce il sort. La première tâche de notre **société de désinsectisation** consiste à lui rendre son adresse.',
      'Depuis **Saint-Maurice**, l’A86 mène nos techniciens **Certibiocide** au sud de la commune, sept jours sur sept, soir et week-end inclus, au tarif habituel. Si vos soupçons portent sur des boutons plutôt que sur des trous, ce n’est pas la bonne page : aucune mite ne pique, et nous vous renvoyons vers les [punaises de lit au Plessis-Robinson](/punaises-de-lit/le-plessis-robinson).',
    ],
  },
  chiffres: [
    { valeur: '28 848', texte: 'Robinsonnais sur 3,41 km², soit 8 467 au km² : des cuisines qui se touchent, dans des immeubles anciens comme dans des neufs.', source: GEO },
    { valeur: '46,2 %', texte: 'des logements ont été achevés entre 1991 et 2020 (26,5 % jusqu’en 2005, 19,7 % ensuite) : une ville jeune, avec des placards jeunes, et des mites qui n’en tiennent pas compte.', source: INSEE },
    { valeur: '50 jours', texte: 'c’est la durée typique du cycle d’une mite alimentaire, qui peut aller de 30 à 300 : à peine le temps de finir ses cartons.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la taille d’une mite des vêtements adulte : assez petite pour passer inaperçue derrière un panneau de dressing.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Cinq secteurs du Plessis-Robinson, cinq façons pour les mites de s’installer dans du propre',
    intro: 'Entre un plateau à l’ouest et des pentes boisées à l’est, la commune passe de **86 à 172 mètres** d’altitude. Ce n’est pas la hauteur qui guide notre recherche, mais la date des meubles, celle de l’emménagement et la place laissée aux rangements.',
    zones: [
      {
        nom: 'Le Cœur de Ville, ses cuisines intégrées',
        texte: 'Autour de la Grand’Place et de la Grande Rue, les immeubles ont été élevés entre **1991 et 2005** dans un style classique. Dans une cuisine intégrée, le mobilier est fixé, aligné, encastré. Une larve de mite alimentaire rassasiée y trouve ce qu’il lui faut pour se transformer : le **perçage d’une étagère réglable**, l’arrière d’un bandeau, la jonction du meuble haut et du plafond. Laver les portes ne suffit pas. Nous déposons les tablettes, aspirons chaque trou, puis passons la vapeur sèche dans les angles.',
        photo: photoVille('le-plessis-robinson', 'tour-horloge-grande-rue.jpg', 'La tour de l’horloge du Plessis-Robinson, cadran bleu et or et toit d’ardoise pointu', 'La **tour de l’horloge**, au Cœur de Ville : derrière une cuisine équipée, un simple trou d’étagère peut loger un cocon.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Horloge_-_Le_Plessis-Robinson_(FR92)_-_2023-08-14_-_1.jpg'),
      },
      {
        nom: 'La halle du marché et les provisions du quartier',
        texte: 'Verrières cintrées et charpente verte : la **halle** abrite un marché de type Baltard. Fruits secs, épices, légumes secs, farines : les denrées vendues au poids sont précisément celles qu’apprécie la mite alimentaire, et un grain peut être porteur sans que personne s’en aperçoive. Le bon réflexe est de ne pas verser l’achat du jour sur le reste du bocal. Si vous l’avez fait, c’est tout le bocal que nous examinons.',
        photo: photoVille('le-plessis-robinson', 'halles-marche.jpg', 'La halle du marché du Plessis-Robinson, charpente métallique verte et verrières cintrées', 'La **halle du marché** : versez vos achats dans un bocal vide et propre, jamais sur un ancien fond de paquet.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_-_Le_Plessis-Robinson_(FR92)_-_2021-07-31_-_1.jpg'),
      },
      {
        nom: 'Les deux cités-jardins, l’ancienne et la nouvelle',
        texte: 'La première date de **1924 à 1939**, a été rénovée en **2000** et mêle logements individuels et collectifs ; la seconde a ouvert en **2008**. Repeindre et isoler n’a jamais sorti un tapis infesté d’une chambre. Dans l’ancienne, nous regardons les rangements sous l’escalier et les armoires transmises ; dans la nouvelle, les cartons jamais rouverts depuis l’arrivée. Lorsque le logement appartient à un bailleur social, il reçoit de notre part un constat clair, pièce par pièce.',
        photo: photoVille('le-plessis-robinson', 'cite-jardin-carte.jpg', 'Carte postale ancienne de la cité-jardin du Plessis-Robinson sur le coteau', 'La **cité-jardin** d’avant-guerre sur une carte postale : la rénovation des murs ne vide pas les armoires de leurs larves.', 'Département des Hauts-de-Seine, données ouvertes', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Carte_postale_-_Le_Plessis-Robinson_-_La_Cit%C3%A9_Jardin_-_9FI-PLE_102.jpg'),
      },
      {
        nom: 'La Pépinière et les abords de l’étang',
        texte: 'Dix bâtiments couleur saumon, de trois à cinq étages : la résidence de la **Pépinière** se trouve tout près de l’étang. Dans un logement que l’on occupe depuis longtemps, un dessus d’armoire ou un fond de placard peut rester des années sans être dérangé, et c’est exactement ce que cherche la mite des vêtements. Nous travaillons par petites zones, en commençant par la laine la plus ancienne, sans demander de vider tout l’appartement.',
        photo: photoVille('le-plessis-robinson', 'etang-colbert-automne.jpg', 'L’étang du Plessis-Robinson en automne, les coteaux boisés reflétés dans l’eau', 'L’**étang** en automne, voisin de la Pépinière : la saison où l’on ressort les pulls, et où l’on découvre les trous.', 'Rouletabille', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Etang_Colbert_Automne.jpg'),
      },
      {
        nom: 'Les coteaux de Robinson, maisons et jardins',
        texte: 'Côté est, le terrain descend entre les arbres et les murets. Les maisons ne sont que **9,9 %** des logements de la commune selon Wikipédia, mais elles offrent aux mites des pièces qu’un appartement n’a pas : garage, cellier, dessous de toiture. Un sac de graines pour oiseaux, un chapeau oublié à la patère du sous-sol, un nid déserté dans l’avant-toit : trois foyers possibles, tous hors du champ de vision depuis la cuisine ou la chambre.',
        photo: photoVille('le-plessis-robinson', 'sentier-du-coteau.jpg', 'L’escalier du sentier du Coteau au Plessis-Robinson, entre un mur enduit et un muret', 'Le **sentier du Coteau** : dans les maisons en pente, la recherche des mites va du garage à l’avant-toit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Coteau_-_Le_Plessis-Robinson_(FR92)_-_2023-08-15_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Un papillon dans un intérieur neuf : comment le reconnaître au Plessis-Robinson',
    intro: 'Sur un mur blanc et lisse, l’avantage est pour vous : tout se voit. Approchez-vous, prenez une photo nette et comparez. Notre réponse sur WhatsApp est gratuite et tranche les cas douteux.',
    items: [
      {
        nom: 'Sur le mur de la cuisine : la mite alimentaire',
        texte: 'Posée à plat, elle montre une aile coupée en deux teintes, **claire et grise** sur la première moitié, **rouge cuivré** sur la seconde. Entomologistes et fiches techniques l’appellent pyrale des fruits secs. Elle ne mord dans rien. Mais sa ponte, de **100 à 300 œufs**, vise vos denrées sèches, y compris celles que vous venez d’acheter.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses deux teintes : sur un mur clair, elle se repère de loin.' },
      },
      {
        nom: 'Dans le caisson du placard : un adulte mort',
        texte: 'Les meubles fermés gardent leurs morts. En vidant une étagère, vous pouvez tomber sur un corps sec dont l’aile reste **bicolore**. Ne l’aspirez pas tout de suite : posez une pièce de monnaie à côté et photographiez. Puis suivez la soie. Un paquet dont le contenu tient en bloc, ou une larve **rosée à blanchâtre** sur la paroi, vous amènera au bon étage.',
        photo: { ...PH_PLODIA, legende: 'Un **adulte sec** trouvé dans un caisson : la double couleur de l’aile suffit à le nommer.' },
      },
      {
        nom: 'Au fond du dressing : la mite des vêtements',
        texte: 'Un dressing sans fenêtre lui va comme un gant, car elle **évite la lumière**. Son corps doré ne dépasse pas le centimètre. Elle trottine plus qu’elle ne vole, disparaît sous un pli, et ne prend aucun repas à l’âge adulte. Si votre éclairage intérieur s’allume à l’ouverture de la porte, guettez le premier mouvement, au ras des ourlets.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : dans un dressing aveugle, elle vit à l’abri du jour et des regards.' },
      },
      {
        nom: 'Sur le lainage : la signature des larves',
        texte: 'Un accroc est droit et propre ; une attaque de mites laisse un bord **irrégulier et aminci**, avec des grains minuscules assortis à la couleur du fil. Tubes et plaques de soie complètent le tableau, surtout le long des coutures. Vous trouvez des dépouilles poilues mais rien de soyeux ? Passez plutôt par notre article sur [les anthrènes](/blog/anthrenes-origine-traitement).',
        photo: { ...PH_DEGATS, legende: 'De la **laine attaquée** : bords amincis et petits grains, l’inverse d’un accroc net.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un logement neuf du Plessis-Robinson n’est pas à l’abri des mites',
    paras: [
      'Première raison : **on n’emménage jamais les mains vides**. La commune est passée de 11 718 à 13 850 logements entre 2008 et 2018, d’après Wikipédia, et chacun s’est rempli avec les affaires d’un logement précédent. Un tapis roulé trop vite, un carton de provisions fermé au ruban adhésif, un fauteuil en laine donné par un proche : la mite voyage en passager, puis profite d’une adresse où personne ne l’attend.',
      'Deuxième raison : **le confort lui convient**. La mite alimentaire donne un papillon à partir de 20 °C environ, une température ordinaire dans un séjour. Un logement chauffé de façon régulière supprime donc la pause hivernale. Pour la mite des vêtements, l’idéal des larves se situe autour de 28 °C ; elles n’en ont pas besoin pour vivre, elles vont simplement plus lentement, d’un mois à deux ans selon les cas.',
      'Troisième raison : **le rangement intégré cache**. Dans un meuble ancien, on voit le dos, les pieds, le dessous. Dans une cuisine posée d’un mur à l’autre, il existe des zones que personne n’a revues depuis le montage : arrière des plinthes amovibles, dessus des colonnes, espace entre deux caissons. Un peu de farine tombée là peut entretenir un foyer après un tri soigné, et le traitement doit aller jusque-là. Nous retirons ce qui se démonte sans outil spécial et éclairons le reste.',
      'Dernière raison : **le neuf rend confiant**. On accuse la fenêtre, le jardin, le voisin, et l’on perd plusieurs semaines. Or l’université du Kentucky rappelle un principe simple : plus les insectes sont visibles, plus l’infestation est ancienne. Dans une ville où 89,2 % des logements sont des appartements, ce temps perdu peut profiter à la cuisine d’à côté. Un papillon par soir pendant une semaine mérite un appel.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites au Plessis-Robinson (92350) : une méthode qui respecte vos meubles',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Vous photographiez l’insecte, puis le meuble ouvert. Nous identifions l’espèce, estimons l’étendue et chiffrons : **à partir de 120 € TTC pour une pièce**, devis gratuit au-delà. Le barème complet est sur la page [tarif d’un traitement anti-mites](/tarifs/mites).' },
      { t: 'La visite, meubles démontés au strict nécessaire', x: 'Tablettes retirées, plinthes de cuisine déclipsées, portes coulissantes tirées des deux côtés. Le technicien ne force rien. Il remonte la piste des fils de soie vers le paquet ou le textile d’origine, et poursuit au garage ou à la cave si la piste s’arrête.' },
      { t: 'L’assainissement', x: 'D’abord l’**aspirateur**, avec un embout fin pour les perçages. Puis la **vapeur sèche**, dosée selon le revêtement : un stratifié, un bois plaqué et un tapis ne réagissent pas de la même manière. Les lainages fragiles passent au **froid**. L’**insecticide**, si nécessaire, se limite aux fentes d’un meuble vide.' },
      { t: 'Le contrôle et les papiers', x: 'Un **piège à phéromones** vous dira si des mâles circulent encore. Nous remettons une attestation d’intervention à présenter au bailleur, au syndic ou au promoteur, et la garantie d’**un an** démarre, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites au Plessis-Robinson (92350) : cinq situations dans du récent',
    cas: [
      { t: 'La cuisine livrée depuis quelques mois', x: 'Situation type : meubles neufs, électroménager neuf, et des papillons. Imaginons qu’un sachet de couscous venu de l’ancien logement ait été rangé tel quel au premier jour. La larve a grimpé, le cocon est derrière la corniche du meuble haut. On supprime le sachet, on démonte la corniche, on aspire, on chauffe.' },
      { t: 'Le dressing sur mesure', x: 'Imaginons des trous sur trois vestes suspendues au fond, là où la lumière n’arrive pas. Les vestes ne sont pas toujours la source : un feutre de chapeau posé sur la tablette du haut peut l’être. Nous vidons rayon par rayon, traitons les rainures des portes et confions la laine au lavage chaud ou au pressing.' },
      { t: 'Le garde-meuble rapatrié', x: 'Cas type d’un déménagement en deux temps. Des tapis et des coussins de plumes reviennent après des mois de stockage. Avant de les dérouler au salon, un contrôle dans l’entrée s’impose. S’il y a de la soie, le froid ou la vapeur règlent le cas des textiles sans que l’appartement soit jamais touché.' },
      { t: 'Le placard partagé d’un bureau', x: 'Imaginons une entreprise du parc **Novéos** : thé en vrac, biscuits, müesli, et des papillons au-dessus de la machine à café. Personne ne sait à qui est le paquet. Le traitement se fait hors des heures de travail, le placard est vidé puis assaini, et une règle simple s’affiche : tout ce qui entre porte un nom.' },
      { t: 'La maison du coteau et son avant-toit', x: 'Situation type d’un foyer que l’on n’imagine pas : les oiseaux sont partis, le nid est resté. Ses plumes nourrissent des larves de mite des vêtements, qui trouvent le chemin de la chambre mansardée. Une fois le nid ôté et la pièce traitée, on revoit chaque lainage avant de le remettre en place.' },
    ],
  },
  quiPaie: {
    titre: 'Logement neuf, location ou copropriété au Plessis-Robinson : qui prend en charge les mites ?',
    paras: [
      'Dans un logement que vous venez de recevoir neuf, des mites signifient en général qu’elles ont fait le trajet avec vous. Le traitement est alors à vos frais, comme pour tout insecte entré avec des courses ou des affaires personnelles. Vous évitez au moins un débat : l’occupant d’avant n’existe pas.',
      'Dans une location déjà habitée, la date fait foi. Le bailleur doit, selon l’article 6 de la loi du **6 juillet 1989**, livrer un logement exempt d’infestation de nuisibles et de parasites. Le **logement décent** défini sur service-public.fr va dans le même sens. Cocons visibles le jour de l’état des lieux ? Faites-les inscrire sur le document, avec une photo, avant de poser le premier carton.',
      'Dans l’immeuble, enfin, tout dépend de la porte. Derrière la vôtre, vous décidez. Local à poussettes, sous-sol, gaine technique, toiture : c’est au **syndic** ou au bailleur social de commander le traitement, et le bailleur peut récupérer cette dépense dans les charges. Notre guide [locataire, propriétaire, syndic : à qui de payer ?](/blog/nuisibles-location-copropriete-qui-paie) détaille chaque cas.',
    ],
  },
  faq: [
    { q: 'Mon appartement du Plessis-Robinson a cinq ans : comment des mites ont-elles pu y entrer ?', a: 'Dans vos affaires ou vos courses. Une mite alimentaire naît d’un paquet contaminé, une mite des vêtements d’un lainage, d’un tapis ou d’un coussin de plumes. L’âge du bâtiment n’intervient à aucun moment. Cherchez ce qui est entré dernièrement, ou ce qui n’a pas bougé depuis l’emménagement.' },
    { q: 'Quel est le tarif d’un traitement contre les mites au Plessis-Robinson ?', a: 'Il démarre à **120 € TTC pour une pièce**, qu’il s’agisse de la cuisine ou du dressing. Un appartement complet ou des locaux de travail font l’objet d’un devis gratuit, sans supplément le soir ou le dimanche. Tout est sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Allez-vous abîmer ma cuisine équipée en la démontant ?', a: 'Non. Nous retirons ce qui est prévu pour l’être : tablettes, plinthes clipsées, tiroirs. Le reste s’inspecte à la lampe et à l’embout fin. La vapeur sèche se règle selon le matériau, et nous évitons les chants décollés ou les façades sensibles.' },
    { q: 'Les larves peuvent-elles vivre dans les trous des étagères réglables ?', a: 'Elles s’y transforment. La mite alimentaire se nourrit dans le paquet, puis s’éloigne, monte et file son cocon dans un recoin. Un perçage de tablette fait très bien l’affaire. Voilà pourquoi un placard vide, propre et sec peut encore produire des papillons.' },
    { q: 'J’ai un dressing sans fenêtre : est-ce plus risqué pour mes lainages ?', a: 'L’obscurité et le calme plaisent à la mite des vêtements, donc oui, un peu plus. Ouvrez-le, déplacez les cintres, passez l’aspirateur au sol et dans les rails. Surtout, n’y rangez aucun lainage déjà porté : la transpiration attire les larves plus sûrement que le noir.' },
    { q: 'Je suis locataire dans la cité-jardin : à qui signaler des mites ?', a: 'Au bailleur, par écrit et avec photos, si elles étaient présentes dès l’entrée ou si elles viennent d’un espace commun. Pour un paquet infesté rapporté des courses, vous pouvez nous appeler directement. Dans les deux cas, notre attestation décrit ce qui a été trouvé et traité.' },
    { q: 'J’achète des épices et des fruits secs au poids sous la halle : que faire en rentrant ?', a: 'Videz le sachet dans une assiette claire et regardez : grains agglomérés, fils, petite chenille. Si tout est net, direction un bocal à joint, vide et propre. Pour un petit sachet qui vous laisse un doute, quatre jours au congélateur à **−18 °C** sont la durée citée par l’université du Kentucky.' },
    { q: 'Ma maison est sur le coteau boisé : les papillons peuvent-ils venir des arbres ?', a: 'Les papillons du jardin ne sont pas des mites domestiques. Celles-ci naissent à l’intérieur, dans une réserve ou un textile. L’extérieur ne compte que par un détail : un nid d’oiseau vide contre la toiture, dont les plumes peuvent faire vivre la mite des vêtements.' },
    { q: 'Je travaille dans le parc Novéos : intervenez-vous dans des bureaux ?', a: 'Oui, avant l’ouverture, le soir ou le week-end, sur devis. Salle de pause, tapis d’accueil, moquette, fauteuils : nous délimitons la zone atteinte et vous conseillons sur le rangement des denrées communes. Un véhicule banalisé est possible sur demande.' },
    { q: 'Les mites vont-elles passer chez mon voisin de palier ?', a: 'La mite alimentaire le peut, puisqu’elle vole et que les portes s’ouvrent. La mite des vêtements voyage plutôt avec un objet. Prévenir son voisin n’est pas un aveu : c’est ce qui évite qu’une cuisine recontamine l’autre après le passage du technicien.' },
    { q: 'Faut-il jeter toutes les provisions du placard ?', a: 'Non. On jette ce qui contient des larves, de la soie ou des grumeaux, et ce qui était ouvert juste à côté. Conserves, bouteilles et bocaux à joint restent. Essuyez-les avant de les remettre, car un cocon peut être collé sous un couvercle.' },
    { q: 'Un sac sous vide protège-t-il les pulls ?', a: 'Un emballage étanche empêche une mite d’entrer, à condition que le contenu soit sain et lavé. Enfermer un lainage déjà colonisé ne tue rien à température ambiante. Commencez par un lavage à chaud ou un nettoyage à sec, ensuite seulement fermez.' },
    { q: 'Le nettoyage à sec suffit-il pour une veste trouée ?', a: 'Pour la veste, oui : il fait partie des procédés que recommande l’université du Kentucky. Pour le problème, non. D’autres larves restent dans la penderie, le tapis ou une écharpe voisine. Le textile part au pressing pendant que nous nous occupons du meuble.' },
    { q: 'Puis-je congeler un pull dans mon congélateur de cuisine ?', a: 'Oui, si l’appareil descend entre **−18 et −20 °C** et si le pull y reste **au moins deux semaines** dans un sac bien fermé. C’est la durée conseillée par English Heritage pour les textiles de collection. Ce geste sauve l’objet, il ne remplace pas le traitement de la pièce.' },
    { q: 'Les plaquettes parfumées ou le cèdre protègent-ils un dressing ?', a: 'Pas de façon fiable. L’université du Kentucky juge le cèdre rarement efficace, et aucune senteur ne remplace le traitement du foyer. Le paradichlorobenzène de certaines anciennes plaquettes est interdit comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Quel est l’intérêt d’un piège s’il n’attrape que des mâles ?', a: 'Il renseigne. Une capture prouve qu’une population existe, une série décroissante montre que le traitement agit, et une hausse nous alerte. Comme les femelles et les larves lui échappent, il ne peut pas servir de solution à lui seul.' },
    { q: 'Les mites sont-elles un signe de manque d’hygiène ?', a: 'Non. Elles arrivent dans des produits emballés et dans des vêtements bien pliés. Un intérieur soigné les découvre même plus tôt, parce qu’un papillon s’y remarque. Ce qui les aide, c’est l’oubli, pas la poussière sur une étagère.' },
    { q: 'Peut-on rester chez soi pendant l’intervention ?', a: 'Oui pour l’aspiration, la vapeur et le tri. Si un insecticide est utilisé dans des fentes, le technicien vous indique quelle pièce laisser libre et jusqu’à quand. Signalez à l’avance un jeune enfant, une personne allergique ou un animal : la méthode en tient compte.' },
    { q: 'Vous déplacez-vous aussi autour du Plessis-Robinson ?', a: 'Oui, chez les quatre voisines : [Clamart](/mites/clamart), [Fontenay-aux-Roses](/mites/fontenay-aux-roses), [Sceaux](/mites/sceaux) et [Châtenay-Malabry](/mites/chatenay-malabry). La page [service mites](/services/mites) présente les autres communes d’Île-de-France.' },
    { q: 'Comment prendre rendez-vous au Plessis-Robinson ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, avec une photo de l’insecte et une du meuble. Dites-nous aussi s’il y a un digicode et un parking. L’**exterminateur** vous donne un tarif, puis un créneau, week-end compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Le Plessis-Robinson', 'Cœur de Ville, cités-jardins, marché, relief, habitat et logement'),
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
      titre: 'Se débarrasser des mites au Plessis-Robinson (92350) : sept vérités sur le neuf',
      points: [
        '**Un immeuble récent** n’arrête pas une mite : elle arrive dans un sac ou un carton.',
        '**Une cuisine équipée** cache des cocons dans ses perçages et derrière ses plinthes.',
        '**Un dressing fermé** convient à la mite des vêtements, qui évite la lumière.',
        '**Tarif** : à partir de 120 € TTC pour une pièce, devis gratuit pour le reste ([grille](/tarifs/mites)).',
        '**Aucun produit** sur la nourriture, les habits ou la literie.',
        '**Urgence** prise en compte tous les jours, sans majoration de soirée ni de week-end.',
        '**Un an de garantie** après le traitement, avec attestation.',
      ],
    },
    barometre: 'Les dates de construction viennent de l’Insee et de Wikipédia, les données sur les insectes de fiches publiques, toutes listées plus bas. À lire en complément : [ce qui attire les mites dans une cuisine](/blog/mites-alimentaires-cuisine) et [le cycle de la mite des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un papillon croisé dans le couloir, entre cuisine et chambre ? Le comparatif [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous dira quelle porte ouvrir la première. Pour un insecte d’un autre genre, essayez [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Stratifié, laque, moquette : quel traitement anti-mites pour quel matériau ?',
      intro: 'Dans un intérieur récent, la question n’est pas seulement de tuer l’insecte, mais de rendre la pièce dans l’état où nous l’avons trouvée. Chaque méthode a donc son terrain.',
      items: [
        { t: 'Le vide avant la chimie', x: 'Aspirer un perçage, une rainure ou un rail de porte coulissante retire larves et cocons sans rien mouiller. C’est la première opération sur tous les supports, sans exception.' },
        { t: 'La vapeur sèche, à la bonne distance', x: 'Très efficace sur le carrelage, les joints, la moquette rase et les tapis solides. Plus délicate sur un placage : le technicien règle le débit et ne s’attarde pas sur un chant collé.' },
        { t: 'Le froid pour les matières nobles', x: 'Cachemire, soie, plume, feutre : pas de vapeur, pas de produit. L’objet reste emballé au moins deux semaines entre −18 et −20 °C, puis retrouve sa place.' },
        { t: 'L’insecticide dans les jonctions', x: 'Entre le caisson et le mur, sous une plinthe fixe, au fond d’une gaine : seulement là, et seulement si l’infestation le justifie. Le meuble est vide au moment de l’application.' },
        { t: 'Le piège, posé bien en vue', x: 'Il n’a rien d’élégant sur une crédence, mais il parle. Laissez-le le temps convenu : son silence, semaine après semaine, valide notre passage.' },
      ],
    },
    pourquoi: {
      titre: 'Au Plessis-Robinson, une société de désinsectisation qui sait travailler dans du neuf',
      items: [
        { t: 'Des gestes de monteur', x: 'Tablettes, tiroirs et plinthes sont retirés puis remis à leur place, dans le bon ordre.' },
        { t: 'Un tarif lisible', x: 'Un traitement à partir de 120 € TTC pour une pièce, le reste sur devis, au même prix le matin et le soir.' },
        { t: 'Un avis franc', x: 'Si votre papillon n’est pas une mite, nous vous le disons sur photo et il n’y a pas de déplacement.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’emploi des produits professionnels, que nous réservons aux cas qui l’exigent.' },
        { t: 'De la réserve', x: 'Un véhicule sans marquage peut se garer devant la résidence si vous en faites la demande.' },
        { t: 'Un dossier pour la suite', x: 'Attestation, zones concernées par le traitement, conseils : de quoi répondre à un bailleur, à un syndic ou à un acheteur.' },
      ],
    },
    attente: {
      titre: 'Avant la venue du technicien au Plessis-Robinson : ce qui aide, ce qui complique',
      faire: [
        'Ouvrir les **meubles hauts** et éclairer la jonction avec le plafond.',
        'Retrouver les **cartons** jamais déballés depuis l’emménagement.',
        'Enfermer le **paquet source** dans deux sacs, l’un dans l’autre.',
        'Compter les **papillons** vus chaque soir, pièce par pièce.',
        'Libérer l’accès aux **plinthes** de la cuisine et au bas du dressing.',
      ],
      eviter: [
        'Démonter soi-même un **meuble suspendu**.',
        'Diffuser un **insecticide du commerce** dans un dressing plein.',
        'Remplacer les meubles : les mites suivront avec le **contenu**.',
        'Donner un **tapis** ou un manteau sans l’avoir contrôlé.',
        'Conclure trop vite à une **fenêtre** restée ouverte.',
      ],
      note: 'Vous n’avez qu’un trou et aucun insecte ? Un lainage peut s’user ou s’accrocher. Cherchez la soie et les petits grains avant de conclure, et envoyez une photo au moindre doute.',
    },
    tarifsIntro: 'Au Plessis-Robinson, le devis tient compte du mobilier autant que de la surface : une petite cuisine très équipée demande plus de temps qu’une grande presque vide. Voici comment se construit le prix d’un traitement.',
    garantie: {
      titre: 'Mites revenues au Plessis-Robinson : comment joue la garantie d’un an',
      paras: [
        'Un traitement réussi peut laisser échapper un cocon logé au fond d’un perçage. L’adulte qui en sort trouvera des étagères sans nourriture accessible et une laine propre : il s’éteindra là. Nous vous prévenons de ce délai avant de partir, pour que ce dernier vol ne vous inquiète pas.',
        'Le signal à nous transmettre est différent : une chenille, un fil de soie récent, un piège qui se remplit de nouveau. Dans l’année, le technicien reprend alors la visite là où elle s’était arrêtée, ouvre ce qui ne l’avait pas été et traite encore **si besoin**. Seule condition, tenir les bocaux fermés et les lainages propres.',
      ],
    },
    pros: {
      titre: 'Commerces du Cœur de Ville, bureaux et bailleurs : les mites côté professionnel',
      intro: 'Une vingtaine de boutiques au centre, un parc d’activités, des résidences sociales : chaque métier a sa réserve à surveiller. Voyez aussi notre page [professionnels](/professionnels).',
      items: [
        { t: 'Boulangers et restaurateurs', x: 'Un local de stockage neuf se contamine avec la première livraison infestée. Nous contrôlons sacs et étagères, comme le demande l’esprit du règlement (CE) n° 852/2004 sur l’hygiène des denrées.' },
        { t: 'Hôtellerie', x: 'Couvertures, plaids et moquettes inspectés chambre par chambre. La vapeur sèche permet un traitement sans produit là où un client doit dormir ensuite.' },
        { t: 'Gestionnaires d’immeubles', x: 'Un constat écrit par logement, une visite des locaux communs, un seul interlocuteur : ce qu’il faut pour décider en assemblée.' },
        { t: 'Marchands de tissus et retoucheurs', x: 'Coupons de laine et chutes de feutre se gardent en bacs fermés. Nous vérifions les arrivages suspects et traitons l’atelier après la journée de travail.' },
      ],
    },
    prevention: {
      titre: 'Garder un intérieur sans mites au Plessis-Robinson : cinq réflexes de l’emménagement',
      items: [
        { t: 'Trier avant le camion', x: 'Un paquet entamé ne mérite pas de déménager. Finissez-le ou jetez-le : c’est autant à ne pas porter.' },
        { t: 'Dérouler les tapis dans l’entrée', x: 'Regardez l’envers et les bords avant de les poser dans une chambre. La soie se voit mieux à la lumière du palier.' },
        { t: 'Équiper le placard de contenants', x: 'Une série de bocaux à joint, tous transparents : une larve s’y repère au premier regard et n’en sort pas.' },
        { t: 'Aérer le dressing', x: 'Ouvrir, déplacer, porter. Ce qui bouge est rarement mangé, ce qui dort au fond l’est davantage.' },
        { t: 'Rouvrir les oubliés', x: 'Un an après l’arrivée, il reste des cartons fermés. Fixez une date et videz-les, la laine en premier.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites au Plessis-Robinson (92350) : sept jours sur sept, neuf ou ancien',
      paras: [
        'Vous remettez les clés lundi et des papillons volent dans la cuisine. Un bébé commence les céréales et le paquet grouille. La tenue d’un mariage est percée. Ces situations sont des **urgences**, et nous les traitons sans attendre un jour ouvré ni gonfler la note.',
        'Composez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. Un **exterminateur** vous guide pour isoler ce qui doit l’être, établit le devis et organise l’élimination des mites, meubles compris.',
      ],
    },
    mairieNote: 'La **mairie** du Plessis-Robinson n’intervient pas pour des mites dans un appartement. Adressez-vous au **bailleur**, au **syndic**, ou directement à un professionnel. Le service d’hygiène garde un rôle quand un logement insalubre met en cause la santé de ses occupants.',
  },
}

export default fiche
