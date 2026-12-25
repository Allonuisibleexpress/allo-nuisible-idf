// Mites à Paris 4e (25/12/2026). Angle : le logement qui change de mains ; emménager, louer, hériter, vendre, rouvrir, et ce que les mites en font.
// Faits sur l’arrondissement : maquettes/outils/derat-blocs/dossiers/paris-4.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75104', 'Paris 4e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Les occupants partent, les larves restent. Clés remises, succession ouverte, meublé reloué, volets rouverts après des mois : dans le 4e, c’est à ces moments-là que les mites se découvrent. Nous inspectons le logement entre deux vies, de la cuisine aux tapis, et nous le rendons habitable.',
  societe: {
    titre: 'Société de désinsectisation à Paris 4e (75004) : les mites, passagères de l’ancien occupant',
    paras: [
      'Un appartement vide ne l’est jamais tout à fait. Derrière une crémaillère, un cocon de **mite alimentaire** attend de s’ouvrir. Sous une moquette de laine, quelques larves de **mite des vêtements** achèvent un repas commencé du temps des précédents locataires. Le nouvel arrivant range ses affaires, et l’histoire reprend avec lui. Appeler une **société de désinsectisation** avant de déballer, c’est couper le fil au bon endroit.',
      'Le logement change de mains de bien des façons : un bail qui commence, un meublé qui tourne, une vente, une maison de famille à vider, un retour après une longue absence. À chaque fois, trois questions reviennent. Qu’est-ce qui est resté sur place ? Qu’est-ce qui vient d’entrer ? Depuis quand personne n’a-t-il ouvert ce placard ? Les réponses orientent notre traitement plus sûrement que le nombre de papillons aperçus.',
      'Le 4e rassemble **27 332 habitants** sur **1,60 km²** (Insee), de l’Hôtel de Ville au port de l’Arsenal, l’île Saint-Louis comprise. Depuis notre base de Saint-Maurice, des techniciens **Certibiocide** y viennent sept jours sur sept, samedi de déménagement inclus, sans majoration. Si le logement repris abrite plutôt des insectes bruns qui filent sous l’évier, commencez par [cafards à Paris 4e](/cafards/paris-4).',
    ],
  },
  chiffres: [
    { valeur: '27 332', texte: 'habitants dans le 4e. Chaque emménagement est une occasion de regarder derrière les étagères avant de les remplir.', source: GEO },
    { valeur: '17 135', texte: 'habitants au km² : même un appartement inoccupé garde des voisins, et des cloisons communes.', source: GEO },
    { valeur: '300 jours', texte: 'la durée maximale citée pour le cycle de la mite alimentaire. Presque une année de vacance ne suffit donc pas à garantir un placard sain.', source: WIKI_EN_PLODIA },
    { valeur: '2 ans', texte: 'le temps que peut prendre une mite des vêtements pour se développer. Une génération a le temps de voir passer deux locataires.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Paris 4e : cinq adresses où les clés changent de main',
    intro: 'Saint-Merri, Saint-Gervais, Notre-Dame, Arsenal : voilà pour la carte officielle. Notre carte à nous distingue les situations de passage, car un pied-à-terre fermé et une boutique qui rouvre ne posent pas le même problème.',
    zones: [
      {
        nom: 'L’île Saint-Louis : l’appartement rouvert',
        texte: 'Des immeubles du **XVIIe siècle**, des quais, des cours étroites. Quand un logement y reste fermé plusieurs mois, un tapis de laine posé dans la pénombre offre aux larves exactement ce qu’elles cherchent : du calme et de quoi manger. À la réouverture, ne commencez pas par secouer les couvertures. **Allumez, regardez, photographiez** les bords de tapis et le fond des armoires, puis décidez de ce qui sort en premier.',
        photo: photoVille('paris-4', 'ile-saint-louis.jpg', 'Les immeubles du quai d’Orléans, sur l’île Saint-Louis', 'L’**île Saint-Louis** : à la réouverture d’un appartement resté clos, on inspecte les tapis avant de les secouer.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_4e_%C3%8Ele_Saint-Louis_Quai_d%27Orl%C3%A9ans_867.jpg'),
      },
      {
        nom: 'La place des Vosges et le sud du Marais : la succession',
        texte: 'Hôtels particuliers et immeubles anciens entourent la **place des Vosges**, partagée avec le 3e. Vider un appartement de famille, c’est répartir des fauteuils garnis, des fourrures, des tentures entre plusieurs foyers. Si l’un de ces objets porte des larves, le partage les distribue. Mieux vaut donc une **inspection avant les cartons** : ce qui est sain part, ce qui est douteux passe au froid ou au nettoyage.',
        photo: photoVille('paris-4', 'arcades-place-des-vosges.jpg', 'Les arcades de brique et de pierre de la place des Vosges', 'La **place des Vosges** : avant de partager les meubles d’une succession, vérifiez tapis, fourrures et tentures.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_Vosges_-_Paris_IV_(FR75)_-_2024-08-19_-_3.jpg'),
      },
      {
        nom: 'Le Village Saint-Paul : l’objet qui change de propriétaire',
        texte: 'Cours pavées, arcades et boutiques font le charme du **Village Saint-Paul**. Un siège ancien, un rideau doublé ou un coussin de plumes acheté en ville arrive avec son passé. Avant de le poser au salon, retournez-le sur un drap clair. **Soie, grains, laine rase** : renoncez à l’installer et envoyez-nous une image. Un meuble en bois nu, lui, ne fournit aucun repas aux larves.',
        photo: photoVille('paris-4', 'village-saint-paul.jpg', 'Une cour pavée du Village Saint-Paul, ses arcades et ses boutiques', 'Le **Village Saint-Paul** : un fauteuil ancien s’examine sur un drap clair avant d’entrer dans le salon.', 'Mbzt', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:P1270246_Paris_IV_Village_Saint-Paul_rwk.jpg'),
      },
      {
        nom: 'L’Hôtel de Ville et la rue de Rivoli : le meublé qui tourne',
        texte: 'Grands immeubles, cafés et commerces entourent l’**Hôtel de Ville**. Dans un logement loué pour de courtes périodes, les occupants se succèdent et laissent chacun un fond de paquet : riz, céréales, tisane. Au bout de quelques mois, le placard partagé ressemble à une réserve sans responsable. La règle la plus simple est de **remettre les étagères à zéro** à chaque départ, et de garder les couvertures de laine sous housse.',
        photo: photoVille('paris-4', 'hotel-de-ville.jpg', 'L’Hôtel de Ville de Paris vu depuis la Seine', 'L’**Hôtel de Ville** : dans un meublé du quartier, un fond de paquet laissé par un voyageur peut lancer une infestation.', 'Marcin Białek', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Hotel_de_Ville_de_Paris_2012.JPG'),
      },
      {
        nom: 'Le port de l’Arsenal : le bateau remis à flot',
        texte: 'Entre la Bastille et la Seine, le **port de l’Arsenal** accueille des bateaux de plaisance. Une cabine est un petit logement : quelques provisions, un plaid, une banquette. S’il est resté fermé une saison, contrôlez les coffres sous les couchettes et le rangement de la cuisine. Un paquet de pâtes entamé et un chandail oublié peuvent suffire. Le retour à bord est le bon moment, avant de charger des vivres.',
        photo: photoVille('paris-4', 'port-de-l-arsenal.jpg', 'Les bateaux du port de l’Arsenal et la colonne de Juillet au loin', 'Le **port de l’Arsenal** : avant de réapprovisionner un bateau, ouvrez les coffres et le placard à vivres.', 'Myrabella', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_port_Arsenal.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Paris 4e : quelle mite l’ancien occupant vous a-t-il laissée ?',
    intro: 'Vous ne connaissez pas encore le logement, mais vous pouvez reconnaître ses locataires clandestins. Quatre images pour vous y aider, et notre avis gratuit dès que vous nous adressez la vôtre.',
    items: [
      {
        nom: 'Elle vous accueille dans la cuisine vide',
        texte: 'Aucune course faite, et un papillon tourne déjà. Regardez l’aile : **claire du côté du corps, brun cuivré de l’autre**. Cette mite alimentaire a grandi sur les denrées d’un autre. Elle est sortie d’un cocon caché dans la pièce. Votre atout est immense, car rien ne vous appartient encore dans ces placards : on peut tout aspirer sans rien trier.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : la rencontrer dans une cuisine encore vide désigne les occupants d’avant.' },
      },
      {
        nom: 'Elle est morte avant votre arrivée',
        texte: 'Sur l’appui de fenêtre d’un logement fermé, plusieurs papillons secs au dessin **clair et foncé**. Ils racontent une génération éclose puis éteinte, faute de sortie. Comptez-les, photographiez-les avec la fenêtre en arrière-plan. Ils ne disent pas si d’autres larves survivent ; ils imposent de le vérifier avant de poser la première boîte de céréales.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : sur l’appui de fenêtre d’un logement fermé, elle mérite une photo.' },
      },
      {
        nom: 'Elle sort du dressing intégré',
        texte: 'Les placards restent quand les gens s’en vont, et leur moquette aussi. Une silhouette **dorée de 7 à 10 mm** qui se coule sous la plinthe à l’ouverture de la porte coulissante : c’est la mite des vêtements. Ne suspendez rien. Ses larves ont pu vivre sur la moquette, ou sur un feutre oublié au-dessus de la tringle.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si elle sort d’un dressing vide, n’y suspendez encore aucun manteau.' },
      },
      {
        nom: 'Elle a signé un objet reçu',
        texte: 'Couverture d’une grand-tante, chapeau trouvé dans une malle : l’étoffe est **percée, tissée de soie, poudrée de grains** assortis. L’attaque peut être éteinte depuis des années ou battre son plein. Isolez l’objet dans un sac transparent. Des grains nouveaux au fond du sac trancheront. Des dépouilles poilues sans fil désigneraient l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **textile hérité** marqué par les larves : le mettre sous sac dit vite si l’attaque est ancienne.' },
      },
    ],
  },
  local: {
    titre: 'Emménager, relouer, rouvrir : les quatre occasions que saisissent les mites dans le 4e',
    paras: [
      '**L’arrivée.** Le jour des clés, on regarde les murs et la chaudière, rarement le trou d’une cheville d’étagère. C’est pourtant là, ou dans l’angle du plafond, que la larve de mite alimentaire s’installe pour se transformer, après avoir quitté sa nourriture. Un placard propre à l’œil peut ainsi libérer des papillons durant des semaines. Une lampe, un aspirateur à embout fin et de la méthode, avant le premier carton : voilà le bon ordre.',
      '**Le départ.** Celui qui quitte les lieux a lui aussi intérêt à vérifier. Emporter un tapis atteint, c’est ouvrir un second front à la nouvelle adresse. Laisser un sachet de semoule au fond d’un tiroir, c’est offrir au suivant un problème qui vous sera peut-être reproché. Avant l’état des lieux de sortie, videz tout, puis passez les textiles de laine en revue un par un.',
      '**L’absence.** Un logement fermé n’est pas un logement protégé. Les larves de la mite des vêtements n’ont besoin de personne, seulement d’une fibre animale et de tranquillité ; les vêtements portés régulièrement sont d’ailleurs rarement touchés. Côté cuisine, le chauffage maintenu autour de 20 °C permet aux papillons de naître en hiver. Une visite de contrôle au milieu de l’absence, même brève, change la donne.',
      '**L’objet.** Dans un arrondissement où les cours abritent des boutiques et où les immeubles anciens recèlent des malles, un article peut passer d’un foyer à l’autre sans que l’on interroge son histoire. Un nid abandonné, un vieux tapis remonté de la cave, une écharpe oubliée font partie des sources classiques citées par l’université du Kentucky. Tout ce qui est en laine, en plumes ou en feutre se vérifie **avant** de franchir la porte.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Paris 4e (75004) : remettre un logement à zéro en quatre temps',
    etapes: [
      { t: 'L’état des lieux des insectes', x: 'Envoyez des photos pièce par pièce : placards, plafonds, bords de moquette, papillons éventuels. Nous repérons ce qui doit l’être et fixons un prix, **120 € TTC pour une pièce en premier tarif**, un devis gratuit pour l’ensemble d’un logement ([tarifs contre les mites](/tarifs/mites)).' },
      { t: 'La fouille du vide', x: 'Sans meuble ni carton, l’inspection est rapide et sûre. Le technicien ouvre les coffrages accessibles, sonde les trous d’étagères, soulève un angle de moquette. Dans un logement encore meublé, il procède par moitiés de pièce, pour garder toujours une zone propre.' },
      { t: 'L’assainissement', x: 'Tout commence par l’**aspiration** ; la **vapeur sèche** suit sur les étagères, les carrelages et les tapis qui l’acceptent. Un **insecticide** peut être placé dans une fente ou sous une plinthe si des larves s’y dissimulent. Les textiles que vous conservez passent par le **froid**, un lavage ou un pressing.' },
      { t: 'Le feu vert', x: 'Le traitement terminé, nous vous disons quand et dans quel ordre remplir les placards. Un **piège à phéromones** témoin reste en place durant les premiers mois. Attestation à joindre au dossier de location ou de vente, **garantie 1 an**, nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 4e (75004) : cinq passages de relais, cinq situations types',
    cas: [
      { t: 'Le bail signé, les cartons en bas de l’immeuble', x: 'Situation type : à l’ouverture de la cuisine, trois papillons et des fuseaux sous la planche du haut. Les cartons restent fermés dans l’entrée, loin des placards. Une photo datée part chez le propriétaire. La cuisine vide est aspirée, reçoit son traitement, puis n’est remplie qu’après notre accord. Rien de ce qui appartient aux nouveaux venus n’a été touché.' },
      { t: 'La maison de famille à vider entre cousins', x: 'Imaginons un grand appartement, des tapis, deux manteaux de fourrure, des édredons. Avant la répartition, nous examinons les pièces en fibres animales et dressons trois listes : sain, à assainir, à jeter. Chaque héritier emporte en connaissance de cause. Le traitement de l’appartement vide vient ensuite, ce qui simplifie sa remise en vente.' },
      { t: 'Le meublé loué à la semaine', x: 'Un voyageur mentionne « des petits papillons » dans son commentaire. Dans ce genre de cas, le logement a tourné sans qu’une même personne ouvre jamais tous les placards. On jette les denrées orphelines, on contrôle plaids et tapis, on place le traitement entre deux séjours. Une étagère vide et un bocal de sel remplacent la réserve commune.' },
      { t: 'Le retour après une mission à l’étranger', x: 'L’occupante retrouve son logement après un an. La penderie a l’air calme, mais des grains couvrent le fond. Supposons que deux pulls et un tapis soient en cause : ils partent sous sac, les autres vêtements sont inspectés, le placard et les plinthes sont traités. La valise, elle, n’est défaite qu’ensuite.' },
      { t: 'La boutique qui succède à une autre', x: 'Un local en pied d’immeuble change d’enseigne. L’ancienne activité utilisait des tissus, la nouvelle vendra du thé. Dans cette hypothèse, des larves de l’une n’intéresseraient guère l’autre, mais une moquette de laine laissée au sol suffirait à les garder. Nous inspectons le local nu, traitons les plinthes et remettons un compte rendu pour le dossier.' },
    ],
  },
  quiPaie: {
    titre: 'Mites découvertes à l’emménagement dans le 4e : qui règle, l’ancien ou le nouveau ?',
    paras: [
      'Tout se joue sur la **date**. Une infestation constatée dès l’entrée dans les lieux concerne le bailleur : la loi du 6 juillet 1989, en son article 6, lui impose de remettre un logement décent, sans espèces nuisibles ni parasites. Service-public.fr le confirme dans ses pages sur la décence. Faites inscrire vos observations sur l’état des lieux ou, à défaut, envoyez-les par écrit dans les tout premiers jours.',
      'Passé ce moment, il devient plus difficile de distinguer votre semoule de celle d’avant. Si les larves se trouvent dans **vos** paquets ou **vos** lainages, la dépense vous revient. En cas de désaccord, notre compte rendu décrit ce qui a été observé, l’espèce, les emplacements, l’état des cocons, sans désigner de coupable. Il sert de base à une discussion plus sereine.',
      'Pour une **succession** ou un logement que l’on s’apprête à vendre, le traitement est une dépense de remise en état, à prévoir avant les visites. Pour un **immeuble**, un foyer situé dans une cave commune ou sous la toiture relève du syndic, et le coût peut rejoindre les charges récupérables. Notre guide [qui prend en charge les nuisibles](/blog/nuisibles-location-copropriete-qui-paie) reprend ces situations une par une.',
    ],
  },
  faq: [
    { q: 'J’emménage à Paris 4e et des papillons volent dans la cuisine : par quoi commencer ?', a: 'Ne déballez rien d’alimentaire. Filmez ou photographiez les insectes et les placards, écrivez au bailleur, puis contactez-nous. Dans une cuisine encore vide, le traitement est plus simple et plus complet. Vous rangerez une fois les fentes aspirées et les étagères sèches.' },
    { q: 'Que coûte un traitement anti-mites avant d’entrer dans un logement du 4e ?', a: 'Une pièce seule est facturée **dès 120 € TTC**. Un appartement complet, vide ou meublé, reçoit un devis gratuit sur photos. L’absence de cartons et de meubles facilite l’accès, dites-nous donc où en est le déménagement ([consulter les tarifs](/tarifs/mites)).' },
    { q: 'Mon pied-à-terre de l’île Saint-Louis reste fermé l’hiver : comment le protéger des mites ?', a: 'Avant de partir, videz les denrées sèches ou enfermez-les dans du verre. Faites nettoyer lainages et plaids, rangez-les sous housse close, et relevez les bords des tapis. Demandez à quelqu’un d’y jeter un œil au milieu de l’absence. Au retour, inspectez avant d’aérer les couvertures.' },
    { q: 'Je loue un meublé près de l’Hôtel de Ville : que vérifier entre deux occupants ?', a: 'Les paquets abandonnés, le dessus des placards de cuisine, le dessous des tapis et l’état des couvertures. Retirez systématiquement toute nourriture entamée. En cas de papillon signalé, suspendez l’usage de la cuisine et demandez-nous un avis sur photo avant l’arrivée suivante.' },
    { q: 'J’ai acheté un fauteuil ancien au Village Saint-Paul : peut-il contenir des mites ?', a: 'S’il est garni de laine ou de plumes, un examen s’impose, où que vous l’ayez acheté. Retournez-le, observez la toile du dessous, passez un doigt dans les plis. Rien de suspect ? Aspirez-le avant de l’installer. De la soie ou des larves ? Laissez-le dehors ou sous film, et appelez.' },
    { q: 'Mon bateau à l’Arsenal sent le renfermé et un pull est troué : est-ce une mite ?', a: 'Le trou et la présence de soie sont de bons arguments, l’odeur n’en est pas un. Sortez le pull dans un sac, contrôlez les autres lainages, les banquettes et les coffres. Nous traitons une cabine comme une pièce, en tenant compte de l’humidité et des matériaux du bord.' },
    { q: 'Comment partager les tapis d’une succession sans disperser les mites ?', a: 'En ne déroulant rien dans vos logements respectifs. Regroupez-les dans une seule pièce, photographiez l’envers et les lisières, puis attendez notre avis. Un tapis atteint passe par l’aspiration, la vapeur ou un nettoyage spécialisé **avant** de rejoindre son nouveau propriétaire.' },
    { q: 'Faut-il signaler des mites dans l’état des lieux d’entrée ?', a: 'Oui, avec le lieu exact et des photos : « cocons sous l’étagère haute de la cuisine » vaut mieux que « traces d’insectes ». Si vous les découvrez après la signature, écrivez sans attendre au propriétaire ou à l’agence. Plus la mention est précoce, moins l’origine se discute.' },
    { q: 'Une maison inoccupée finit-elle par se débarrasser seule de ses mites ?', a: 'Pas forcément. Le cycle de la mite alimentaire peut durer jusqu’à 300 jours, celui de la mite des vêtements jusqu’à deux ans, et une moquette de laine nourrit longtemps. Compter sur la vacance est un pari. Une inspection, puis un traitement si elle révèle des larves, évitent de réoccuper les lieux avec elles.' },
    { q: 'Les cartons de déménagement peuvent-ils transporter des mites ?', a: 'Le carton lui-même ne nourrit pas les larves, son contenu si. Un paquet de farine entamé ou un lot de pulls atteints voyage très bien. Triez avant d’emballer, écrivez le contenu sur chaque boîte et ouvrez en premier celles qui renferment denrées et lainages.' },
    { q: 'Un placard repeint par le propriétaire est-il débarrassé de ses mites ?', a: 'La peinture recouvre, elle ne traite pas. Des cocons peuvent subsister dans les trous de fixation, derrière un rail, au-dessus d’une corniche. Passez une lampe rasante sur les angles. Un papillon à peine sorti sur un mur blanc se voit d’ailleurs très bien.' },
    { q: 'Dans quel ordre remplir la cuisine après votre passage ?', a: 'Attendez notre signal, puis commencez par la vaisselle et les conserves. Les denrées sèches viennent ensuite, déjà versées dans des bocaux. Laissez une étagère libre quelque temps, avec le piège témoin à proximité : elle sert de zone de contrôle.' },
    { q: 'Comment assainir des vêtements hérités avant de les porter ?', a: 'Selon l’étiquette : lavage à chaud, nettoyage à sec, ou froid d’au moins **deux semaines entre −18 et −20 °C** dans un sac étanche. Aucun insecticide ne doit être pulvérisé dessus. Contrôlez les cols, les ourlets et les doublures avant de les suspendre avec vos affaires.' },
    { q: 'Peut-on conserver les denrées trouvées dans un logement repris ?', a: 'Jetez tout ce qui est ouvert, sans hésiter. Une conserve intacte ne pose pas de difficulté. Pour un petit sac de graines encore scellé, quatre jours au congélateur à −18 °C sont une précaution. Le reste ne vaut pas le risque de recommencer avec les insectes d’un autre.' },
    { q: 'J’ai retrouvé des boules blanches dans une armoire ancienne : puis-je m’en servir ?', a: 'Mieux vaut ne pas y toucher. Elles peuvent contenir du paradichlorobenzène, retiré des usages biocides dans l’Union européenne depuis 2008. Pour l’armoire, un nettoyage suivi d’un traitement ciblé fera davantage.' },
    { q: 'Les précédents occupants avaient-ils des mites ou des punaises de lit ?', a: 'Les traces diffèrent. Fils, cocons et lainages percés pour les mites, qui ne piquent pas. Taches sombres sur un sommier laissé en place pour les punaises : notre page [punaises de lit à Paris 4e](/punaises-de-lit/paris-4) les montre. Dans le doute, n’installez pas votre literie avant d’avoir vérifié.' },
    { q: 'Une allergie peut-elle apparaître en arrivant dans un logement infesté ?', a: 'Des réactions allergiques sont rapportées avec la mite des vêtements ; aucune maladie n’est connue pour être transmise par ces deux insectes. Éternuements ou gêne persistante relèvent d’un avis médical. En parallèle, faites retirer la source plutôt que de parfumer la pièce.' },
    { q: 'Mon déménagement me mène dans un arrondissement voisin : y venez-vous aussi ?', a: 'Oui, d’une rive à l’autre : [mites à Paris 1er](/mites/paris-1), [mites à Paris 3e](/mites/paris-3), [mites à Paris 11e](/mites/paris-11), [mites à Paris 12e](/mites/paris-12) et [mites à Paris 5e](/mites/paris-5). Pour une adresse plus lointaine en Île-de-France, la page [service mites](/services/mites) liste nos secteurs.' },
    { q: 'Pouvez-vous intervenir le jour où je reçois les clés ?', a: 'Dites-nous la date dès que vous la connaissez, nous chercherons à caler le passage entre la remise des clés et l’arrivée des meubles. Les samedis et dimanches sont possibles au même tarif. L’idéal reste un logement vide, avec l’eau et l’électricité en service.' },
    { q: 'Que vous transmettre pour un logement que je n’habite pas encore ?', a: 'Les photos prises pendant la visite, le plan si vous l’avez, la nature des sols et la date d’entrée. Un message sur WhatsApp ou un appel au **07 68 07 72 19** suffit. Le devis, gratuit, peut être adressé au propriétaire, à l’agence ou au notaire.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('4e arrondissement de Paris', 'Hôtel de Ville, île Saint-Louis, limites'),
    WIKI_EN_PLODIA,
    UKY_609,
    WIKI_PLODIA,
    UKY_612,
    WIKI_TINEOLA,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    EH_FROID,
    WIKI_PDB,
    REG_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Paris 4e (75004) : à lire avant de poser ses cartons',
      points: [
        '**Regarder avant de ranger** : trous d’étagère, plafonds, bords de moquette.',
        '**Dater et photographier** toute trace trouvée le jour de l’entrée.',
        '**Jeter** les denrées ouvertes laissées par d’autres.',
        '**Isoler** les lainages, tapis et plumes reçus ou achetés, puis les assainir.',
        '**Prévoir le traitement à vide** : plus rapide, plus complet, moins de tri.',
        '**Prix** : une pièce dès 120 € TTC, logement entier sur devis gratuit ([barème mites](/tarifs/mites)).',
        '**Urgence d’emménagement** : tous les jours, avec une garantie d’un an.',
      ],
    },
    barometre: 'Les durées de développement citées ici, qui expliquent ces mauvaises surprises, sont tirées des références indiquées en bas de page. Pour identifier les restes trouvés sur place : [mite de cuisine ou mite de vêtement, sept différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) et [l’anthrène, l’autre mangeur de laine](/blog/anthrenes-origine-traitement).',
    interventionNote: 'Un logement repris peut cacher d’autres habitants. Notre page [reconnaître un nuisible](/identifier-nuisible) vous aide à faire le tour de la question avant de signer l’état des lieux.',
    methodes: {
      titre: 'Désinsectisation d’un logement vide ou meublé à Paris 4e : cinq moyens contre les mites',
      intro: 'Un logement nu autorise des gestes qu’un salon encombré interdit. Nous adaptons donc le traitement à l’état des lieux, au sens propre.',
      items: [
        { t: 'Aspirer jusque dans les chevilles', x: 'Dans une cuisine vide, chaque trou, chaque rail, chaque dessus de meuble est accessible. C’est l’opération la plus payante, à faire avant toute autre.' },
        { t: 'Chauffer les surfaces nues', x: 'La **vapeur sèche** balaie étagères, carrelages et moquettes compatibles. Elle n’exige pas d’attendre longtemps avant de ranger, seulement que tout soit sec.' },
        { t: 'Refroidir ce que l’on garde', x: 'Châles, fourrures et feutres d’une succession supportent bien deux semaines de **grand froid** sous emballage. Prévoir ce délai avant le partage.' },
        { t: 'Traiter les interstices', x: 'Le technicien Certibiocide dépose une dose ciblée d’insecticide sous une plinthe ou dans une fissure, quand le logement est inoccupé ou la pièce condamnée.' },
        { t: 'Laisser un témoin', x: 'Le **piège à phéromones** posé dans la cuisine ou le dressing vide signale les mâles éclos entre-temps. Il informe, il n’extermine pas.' },
      ],
    },
    pourquoi: {
      titre: 'Mites et changement d’occupant dans le 4e : pourquoi nous appeler tôt',
      items: [
        { t: 'Parce que le vide est une chance', x: 'Une inspection de placards sans affaires dedans dure moins longtemps et laisse moins de zones d’ombre.' },
        { t: 'Parce que la preuve s’efface', x: 'Un compte rendu daté de votre entrée a du poids. Six mois après, il ne démontre plus grand-chose.' },
        { t: 'Parce que le prix est fixé avant', x: 'Vous l’intégrez à votre budget de déménagement : dès 120 € TTC par pièce, week-end au même tarif.' },
        { t: 'Parce que nous parlons à tous', x: 'Propriétaire, agence, notaire, gardien : nos documents sont rédigés pour être transmis tels quels.' },
        { t: 'Parce que l’on ne veut pas de témoins', x: 'Premier contact avec les voisins, véhicule sans inscription sur simple demande : l’arrivée reste la vôtre.' },
        { t: 'Parce que la garantie vous suit', x: 'Elle couvre un an de vie dans les lieux traités, au moment où vous apprenez à les connaître.' },
      ],
    },
    attente: {
      titre: 'Clés en main, technicien en route : que faire des mites entre-temps ?',
      faire: [
        '**Empiler** vos cartons au centre d’une pièce sans moquette.',
        '**Filmer** l’intérieur des placards, porte par porte.',
        '**Réunir** dans un sac tous les restes alimentaires trouvés sur place.',
        '**Garder** vos lainages dans leurs housses de transport.',
        '**Conserver** les échanges écrits avec le bailleur ou l’agence.',
      ],
      eviter: [
        '**Remplir** la cuisine pour « gagner du temps ».',
        '**Dérouler** un tapis reçu en héritage sur une moquette saine.',
        '**Arracher** une moquette rongée sans en avoir averti le propriétaire.',
        '**Saturer** le logement d’aérosols avant d’y dormir.',
        '**Laisser** au trottoir un fauteuil infesté qu’un autre emportera.',
      ],
      note: 'Vous reprenez une cuisine déjà équipée ? Lisez [comment naît une infestation de mites alimentaires](/blog/mites-alimentaires-cuisine) avant d’y ranger vos premières courses.',
    },
    tarifsIntro: 'À Paris 4e, un logement vide et un logement meublé ne demandent pas la même durée de travail : le prix en tient compte, tout comme le nombre de pièces. Il est arrêté sur photos, avant votre emménagement si vous le souhaitez.',
    garantie: {
      titre: 'Après l’installation, un an de garantie contre le retour des mites à Paris 4e',
      paras: [
        'Les premiers mois dans un nouveau lieu sont les plus instructifs. Un papillon isolé peut encore sortir d’un recoin après le traitement ; il appartient au passé du logement. Si vous voyez naître une vraie série, ou si l’un de vos propres lainages est attaqué, contactez-nous avec une photo et la date.',
        'La garantie de **douze mois** prévoit alors une nouvelle recherche et, si besoin, un passage complémentaire. Elle vaut pour les pièces traitées et suppose que vous n’ayez pas réintroduit d’objet infesté. En cas de doute sur un meuble ou un tapis que vous comptez faire entrer, demandez-nous d’abord : la réponse est gratuite.',
      ],
    },
    pros: {
      titre: 'Meublés, agences, boutiques de Paris 4e : des locaux rendus sans mites',
      intro: 'Tous les métiers qui remettent des clés connaissent ce risque. Nous travaillons sur devis, avec un document de passage pour chaque lot ([page professionnels](/professionnels)).',
      items: [
        { t: 'Agences et gestionnaires de biens', x: 'Contrôle d’un logement entre deux baux, photos légendées, traitement si nécessaire. Le nouvel occupant reçoit un local vérifié, et vous un justificatif.' },
        { t: 'Hôtels et locations de courte durée', x: 'Inspection des plaids, tapis et placards entre deux séjours. Nous intervenons chambre par chambre, sans immobiliser tout l’établissement.' },
        { t: 'Restaurants et glaciers qui reprennent un fonds', x: 'Avant d’entrer vos farines, noix et chocolats, faites examiner la réserve. Le règlement (CE) n° 852/2004 vous demandera de maîtriser les nuisibles dès l’ouverture.' },
        { t: 'Brocanteurs et décorateurs', x: 'Un lot de sièges ou de tentures se contrôle à l’arrivée. Une zone d’attente séparée du reste du stock évite de traiter la boutique entière.' },
      ],
    },
    prevention: {
      titre: 'Installé pour de bon : cinq réflexes anti-mites dans votre logement du 4e',
      items: [
        { t: 'Le sas', x: 'Tapis, coussins et vêtements reçus attendent dans un sac fermé, le temps d’être examinés. Un coin d’entrée suffit.' },
        { t: 'Le placard remis à zéro', x: 'À chaque changement de saison, une étagère de cuisine se vide entièrement, s’aspire et se remplit de nouveau, bocaux seulement.' },
        { t: 'Le départ préparé', x: 'Avant une longue absence : plus de denrée ouverte, plus de lainage sale, pas de plaid abandonné sur un canapé.' },
        { t: 'Le retour surveillé', x: 'On ouvre les volets, on éclaire les tapis et les armoires, et seulement après on défait les valises.' },
        { t: 'L’histoire des objets', x: 'D’où vient ce tapis, où a-t-il dormi, qui l’a nettoyé ? Trois questions à poser avant d’accepter un cadeau en laine.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 4e (75004) : le camion arrive, les papillons sont déjà là',
      paras: [
        'Un déménagement ne se décale pas d’un claquement de doigts, une location promise non plus. Si la date vous presse, dites-le : nous classons la demande en **urgence** et cherchons un créneau de traitement qui colle à votre calendrier, week-ends et jours fériés compris, sans rien ajouter au prix.',
        'Le numéro est le **07 68 07 72 19**, et les photos passent par WhatsApp. Un **exterminateur de mites** vous indique où poser vos cartons sans les exposer, puis fixe avec vous le traitement, avant l’installation si c’est possible.',
      ],
    },
    mairieNote: 'S’installer dans le 4e, c’est dépendre de la **mairie de Paris Centre** pour de multiples démarches, mais pas pour des mites. Le **bailleur** répond de l’état du logement à l’entrée, le **syndic** des parties communes. Le service d’hygiène n’entre en jeu que si le logement remis se révèle insalubre.',
  },
}

export default fiche
