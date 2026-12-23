import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Melun, refonte du 23/12/2026. Angle : les horaires. Une ville-préfecture dont les bureaux se vident le soir et les logements le
// jour ; la souris circule quand personne n’est là. Calculs sur Insee RP 2023 : (3 182 + 5 730) / 19 724 = 45,2 % installés depuis moins
// de cinq ans ; 866 résidences principales d’avant 1919. Autres faits : geo.api (77288), article Wikipédia (dossier derat-blocs).
// Écartés : part de 60 % des habitants au nord (citation), centre de détention, ancien hôpital, crues, caves de l’île (non sourcées).
// Limitrophes citées : Dammarie-les-Lys (page souris), Le Mée-sur-Seine et Vaux-le-Pénil (nommées dans l’article).
const GEO = geo('77288', 'Melun')
const WIKI_VILLE = wiki('Melun', 'préfecture, Seine et Almont, île Saint-Étienne, quartiers Saint-Aspais, Saint-Barthélemy, Saint-Ambroise, Saint-Liesne, Schuman et Montaigu')
const INSEE_MEL = { label: 'Insee, dossier complet, Melun (77288) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77288' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Le soir, les bureaux de la préfecture s’éteignent ; le matin, ce sont les appartements qui se vident. La souris, elle, attend simplement que la lumière tombe et que les pas s’éloignent. À Melun, nous partons de ses horaires pour trouver sa route, nous plaçons les pièges là où elle passera la nuit prochaine, puis nous fermons les accès.',
  societe: {
    titre: 'Société de dératisation à Melun (77000) : connaître l’heure de la souris pour la prendre',
    paras: [
      'Préfecture de Seine-et-Marne, Melun rassemble **45 995 habitants** sur **8 km²** (Insee), de part et d’autre de la Seine et sur l’île Saint-Étienne. On y travaille, on y étudie, on y prend le train. Chaque bâtiment a donc son creux : la boutique après la fermeture, le bureau le week-end, le studio en semaine. L’université du Nebraska situe l’activité de la souris surtout **après la tombée de la nuit** et **avant l’aube**. Autrement dit, elle vit dans nos absences.',
      'C’est pourquoi on la découvre tard. Un paquet troué, un bruit au moment d’éteindre, et l’on s’aperçoit que les crottes ne datent pas d’hier. Notre **société de dératisation** interroge d’abord les habitudes du lieu : qui ferme, à quelle heure, où reste la poubelle, quelle pièce ne sert que le matin. Le traitement se cale sur ces réponses. Un piège bien placé travaille pendant que vous dormez ou que l’équipe est rentrée chez elle.',
      'Nos techniciens, tous titulaires du **Certibiocide**, viennent de **Saint-Maurice**, en journée, en soirée et le week-end. Un rongeur massif vu en plein jour près d’un quai relève d’un autre diagnostic, celui de la page [dératisation à Melun](/deratisation/melun). Et si vos nuits sont gâchées par des boutons au réveil, ce n’est pas une souris : lisez [punaises de lit à Melun](/punaises-de-lit/melun).',
    ],
  },
  chiffres: [
    { valeur: '84,4 %', texte: 'des logements melunais sont des appartements (Insee, 2023). Vos horaires croisent ceux des voisins, et la souris profite des heures creuses de chacun.', source: INSEE_MEL },
    { valeur: '41,9 %', texte: 'des ménages se composent d’une seule personne (Insee, 2023). Quand elle part travailler, le logement reste silencieux jusqu’au soir.', source: INSEE_MEL },
    { valeur: '40 sorties', texte: 'quotidiennes au plus pour une souris (université du Nebraska) : de brefs trajets entre le nid et la nourriture, répétés le long des mêmes murs.', source: NEBRASKA_G1105 },
    { valeur: '18 à 21 jours', texte: 'de gestation, d’après l’université de Californie. Trois semaines de congés suffisent donc à laisser naître une portée derrière un meuble.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Melun : cinq quartiers et l’heure à laquelle ils leur appartiennent',
    intro: 'Un même animal n’a pas la même vie sous une boutique, dans une tour ou près d’un bureau. Nous avons donc regardé cinq secteurs de Melun à travers une question simple : quand est-ce que plus personne ne passe ici ? C’est le moment où les pièges ont le plus de chances de servir.',
    zones: [
      {
        nom: 'L’île Saint-Étienne, calme après les visites',
        texte: 'Entre deux bras de Seine, l’**île Saint-Étienne** réunit la collégiale Notre-Dame, le musée, la médiathèque et un jardin botanique (Wikipédia). La journée, on y passe ; le soir, les rues retrouvent leur calme. Dans un logement de l’île, nous demandons si la porte d’entrée ferme vraiment, si les déchets attendent dehors ou dedans, et ce que devient le rez-de-chaussée la nuit. L’eau toute proche n’est pas l’explication : la souris tire la sienne de ses repas.',
        photo: photoVille('melun', 'rue-pavee-chateau.jpg', 'Rue repavée avec bornes, jeunes arbres tuteurés et façades anciennes et récentes, à Melun', 'La **rue du Château** : quand la rue se vide, une porte d’immeuble mal ajustée devient une invitation, vérifiez le jour qui passe dessous.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_du_chateau_a_melun_2005.jpg'),
      },
      {
        nom: 'Saint-Aspais, le centre commerçant',
        texte: 'Mairie, commerces, rues piétonnes, maisons du Moyen Âge rue du Presbytère : **Saint-Aspais** est le centre-ville (Wikipédia). Après la fermeture, une réserve de magasin devient un appartement à souris, chauffé et approvisionné. Dans les immeubles anciens, un plancher ou une cloison mince peut être la seule séparation avec le logement voisin. Le plus efficace est de faire inspecter les deux côtés à des dates rapprochées, l’un avant l’ouverture, l’autre au retour du travail.',
        photo: photoVille('melun', 'toits-saint-aspais.jpg', 'Les toits de tuiles du centre de Melun dominés par l’église Saint-Aspais', 'Les toits serrés autour de **Saint-Aspais** : des bâtiments qui se touchent, donc une souris qui peut dormir chez l’un et dîner chez l’autre.', 'David Jouas', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Melun_%C3%89glise_St_Aspais_vue_des_Recollets.jpg'),
      },
      {
        nom: 'Saint-Barthélemy, le quartier des administrations',
        texte: 'La préfecture et l’hôtel du département occupent, à côté du **clocher Saint-Barthélemy**, des bâtiments anciens et d’autres plus modernes (Wikipédia). Dans un secteur de bureaux, la nuit commence dès la fin d’après-midi et le week-end dure deux jours pleins. Un goûter oublié dans un tiroir a tout son temps pour être découvert. Pour une étude, un cabinet ou une agence du quartier, le traitement peut commencer un vendredi soir et se vérifier à la reprise, sans gêner personne.',
        photo: photoVille('melun', 'clocher-saint-barthelemy.jpg', 'Le clocher Saint-Barthélemy de Melun, tour carrée à horloge coiffée d’une flèche d’ardoise', 'Le **clocher Saint-Barthélemy** et son horloge : dans un bureau du quartier, retenez l’heure de fermeture, c’est à partir de là que la souris se sent chez elle.', 'Kurillos77', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Tour_de_l%27ancienne_%C3%89glise_Saint-Barth%C3%A9l%C3%A9my_de_Melun.jpg'),
      },
      {
        nom: 'Schuman et Montaigu, sur les hauteurs du nord',
        texte: 'L’ancien Marché-Marais, rebaptisé **Schuman** en 1989, touche Le Mée-sur-Seine ; **Montaigu** est un grand ensemble dont les travaux ont débuté dans les années 1950 (Wikipédia). Dans une tour, il y a toujours quelqu’un d’éveillé : les départs de l’aube croisent les retours de nuit. La souris préfère alors les volumes où nul ne s’attarde, comme une gaine, un local à poussettes ou un sous-sol. Nous les visitons avec le gardien ou le bailleur, lampe allumée, minuterie comprise.',
        photo: photoVille('melun', 'schuman-tours.jpg', 'Pavillons derrière des grilles au premier plan et grandes tours d’habitation en arrière-plan, au nord-ouest de Melun', 'Pavillons et tours au nord-ouest de Melun : deux rythmes de vie différents, une même consigne, ne rien laisser à manger dans les locaux communs la nuit.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:MARCHE_MARAIS_g_pompidou.jpg'),
      },
      {
        nom: 'Saint-Liesne, un quartier où l’on habite',
        texte: 'Sur la côte que longe l’**Almont**, **Saint-Liesne** est surtout résidentiel ; les Récollets y ont établi leur couvent au XVIIe siècle (Wikipédia). Ici, pas de fermeture à dix-neuf heures : la vie suit celle des foyers. Le bon créneau pour inspecter une maison est la fin de journée, quand on peut éteindre, attendre et écouter ensemble. Nous regardons l’appentis, la cave s’il y en a une, le dessous de l’escalier et la porte qui donne sur le jardin.',
        photo: photoVille('melun', 'recollets-arriere.jpg', 'Arrière de bâtiments anciens à toits de tuiles avec une chapelle à lanternon, derrière de grands peupliers, à Melun', 'Les bâtiments des **Récollets** derrière leurs peupliers : autour de vieux murs et d’arbres, faites le tour de votre propre maison avant la nuit, pas après.', 'David Jouas', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Melun_Les_R%C3%A9collets-fa%C3%A7ade_arri%C3%A8re.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Melun : ce que l’on trouve le matin quand on n’a rien vu la nuit',
    intro: 'Peu de Melunais surprennent la souris en pleine course. Ils découvrent ses restes au petit déjeuner ou en rouvrant le bureau. Bonne nouvelle : une nuit d’activité laisse quatre sortes de preuves, et chacune donne une information différente.',
    items: [
      {
        nom: 'Une ombre au moment d’allumer',
        texte: 'Une seconde, pas plus : une petite bête grise glisse sous le réfrigérateur. Pour la reconnaître après coup, souvenez-vous de sa taille. La souris domestique pèse **11 à 30 g** (Wikipédia) et mesure de **13 à 18 cm**, la queue, longue de **7,5 à 10 cm**, étant comprise (université de Californie). Si l’animal vous a semblé grand comme une main ouverte sans même compter la queue, lisez [rat ou souris, comment trancher](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** : dans un couloir de Melun, c’est l’image que l’on garde après avoir pressé l’interrupteur, juste avant qu’elle ne rejoigne le mur.' },
      },
      {
        nom: 'Des crottes qui n’étaient pas là hier soir',
        texte: 'Essuyez à l’humide une zone suspecte avant de vous coucher, puis revenez au réveil. De nouveaux grains, longs de **3 à 6 mm**, confirment un passage récent. Comme une souris en produit **50 à 75** par jour (université du Nebraska), quelques unités isolées évoquent un simple trajet, un amas signale un lieu de repas. Plus gros qu’un grain de riz ? Comparez avec [les crottes de rat](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et des pièces pour l’échelle : notez aussi l’heure de votre photo, elle aide à dater le passage.' },
      },
      {
        nom: 'Un placard visité pendant votre absence',
        texte: 'Vous rentrez de week-end et le sachet de lentilles fuit. Au fond, des miettes, une **odeur musquée**, un coin d’emballage déchiqueté. Sortez les aliments un à un et jetez ceux qui sont entamés : l’université de Californie cite la **salmonellose** parmi les maladies transmises. Ne mettez pas tout au vide-ordures en vrac, fermez un sac. Les premiers gestes sont réunis dans [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **placard** au retour de quelques jours d’absence : la quantité de crottes au pied de la cloison dit si la souris est passée ou restée.' },
      },
      {
        nom: 'Une fente que la lumière révèle',
        texte: 'Profitez du soir. Éteignez la pièce, demandez à quelqu’un d’éclairer l’autre côté de la porte ou de la cloison : le moindre jour apparaît. À partir de **6 mm**, la souris peut passer. L’université du Nebraska recommande de fermer avec du **mortier**, un **treillis de cuivre**, de la **fibre d’inox** ou un grillage à mailles de 6 mm. Le carton et la mousse ne tiennent qu’une nuit ou deux.',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** au pied d’un mur : de jour, on ne voit qu’une ombre, de nuit une lampe rasante montre tout de suite le vide.' },
      },
    ],
  },
  local: {
    titre: 'Vingt-quatre heures à Melun : pourquoi la souris y trouve toujours un moment tranquille',
    paras: [
      'Le matin, une partie de la ville prend le train ou rejoint son lycée. Dans une commune où quatre ménages sur dix comptent une seule personne, cela laisse des logements sans un bruit pendant des heures. Une souris peut alors traverser une cuisine en plein jour, ce que l’on croit réservé aux grandes infestations. Une apparition à midi n’est donc pas une preuve de leur nombre, mais une invitation à regarder les crottes de plus près.',
      'En fin de journée, le mouvement s’inverse. La **cité administrative**, une barre et une tour construites de 1961 à 1965 dans le quartier Saint-Ambroise (Wikipédia), se vide, tout comme les bureaux du centre. Nous ne disons pas que ces lieux ont des souris. Le constat vaut pour tout local professionnel : une corbeille pleine, un coin café et douze heures de silence forment un ensemble que l’animal sait apprécier.',
      'Les déménagements ajoutent leur propre calendrier. **45,2 %** des ménages melunais occupent leur logement depuis moins de cinq ans, et **1 884** logements étaient vacants en 2023 (Insee). Entre deux occupants, plus personne n’allume, ne nettoie ni n’entend. Une femelle peut avoir **5 à 10 portées** par an (université de Californie) : une vacance prolongée lui laisse de l’avance, et le nouvel arrivant découvre la situation en rangeant ses assiettes.',
      'Il y a enfin l’année entière, avec un **hiver froid** et peu de pluie au printemps, selon la description de Météo-France reprise par Wikipédia. Les nuits s’allongent quand le chauffage démarre : la souris gagne à la fois de la chaleur et des heures de sortie. Elle vit moins d’un an dehors, mais deux à trois ans à l’abri. Si vous n’inspectez votre logement qu’une fois l’an, choisissez octobre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Melun (77000) : ce qui se passe avant, pendant et après la nuit',
    etapes: [
      { t: 'Dans la journée : vous racontez', x: 'Dites-nous au **07 68 07 72 19**, ou par message WhatsApp avec photo, à quel moment vous avez vu ou entendu quelque chose. Pour un appartement, le traitement démarre **à 120 € TTC**. Pour un immeuble, un commerce ou une maison, nous rédigeons un devis gratuit ([voir ce que couvre le prix](/tarifs/deratisation)).' },
      { t: 'Avant le soir : le technicien repère', x: 'Il recherche les crottes récentes, les frottements sombres au bas des murs, les emballages percés, puis les ouvertures : tuyaux, plinthes, seuils, trappes. Le nid se trouve en général à moins de neuf mètres, ce qui limite la zone à fouiller à quelques pièces.' },
      { t: 'Pendant la nuit : le matériel agit', x: 'Pièges mécaniques, plaques ou modèles connectés sont placés deux à deux contre les murs, au plus tous les trois mètres. Un appât, s’il est nécessaire, est enfermé dans un poste à clé et agit en plusieurs jours. Vous dormez chez vous. L’[option sans raticide avec l’Ekomille](/services/deratisation-ecologique) reste possible.' },
      { t: 'Au réveil : on compte, puis on ferme', x: 'Les prises et les nouvelles traces indiquent s’il faut continuer ou déplacer un piège. Quand les nuits redeviennent calmes, le technicien rebouche les passages. Un second passage est programmé si besoin, comme prévu au devis. L’attestation est remise et la garantie dure **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Melun (77000) : cinq situations types, d’une heure à l’autre',
    cas: [
      { t: 'Six heures, une cuisine d’immeuble', x: 'Le locataire part tôt et trouve chaque matin deux ou trois crottes près du grille-pain. Le trajet part du tuyau d’évier et s’arrête aux miettes. Deux pièges derrière le socle, un plan de travail nettoyé le soir, un anneau de cuivre autour du tuyau : le traitement tient dans une seule pièce.' },
      { t: 'Midi, un studio d’étudiant', x: 'Tout est dans vingt mètres carrés : lit, bureau, réfrigérateur, sacs de courses. L’animal entre par le bas de la porte palière. On pose un seuil adapté, on range la nourriture dans deux boîtes et l’on place les pièges hors du passage des pieds nus.' },
      { t: 'Dix-neuf heures, une boutique du centre', x: 'Le rideau tombe, la réserve reste pleine de cartons. L’inspection se fait après la fermeture, étagères écartées du mur. On équipe la réserve et la cave si elle communique, et l’on demande aux employés de noter ce qu’ils trouvent à l’ouverture.' },
      { t: 'Vingt-trois heures, une péniche habitée', x: 'Un bruit léger sous le plancher du carré, amarres tendues, quai désert. La souris a pu monter par une amarre, une passerelle ou dans un sac. On piège dans les fonds secs et la cuisine, jamais près d’une pompe, puis on protège les points d’accès au quai.' },
      { t: 'Le lundi matin, un cabinet au rez-de-chaussée', x: 'Un dossier grignoté, un sucre éparpillé près de la bouilloire. Le week-end a duré soixante heures sans passage. On traite la kitchenette et le local d’archives, on ferme les arrivées de câbles et l’on sort la poubelle le vendredi soir.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Melun : dans une ville de locataires, qui commande le traitement et qui le paie ?',
    paras: [
      'Plus de deux ménages melunais sur trois sont **locataires** (**68,5 %**, Insee 2023). La loi du 6 juillet 1989, dans son article 6, demande au bailleur de remettre un logement sans espèces nuisibles ni parasites. L’absence d’animaux nuisibles compte aussi parmi les critères du logement décent sur Service-public.fr. Votre premier geste est donc un écrit : date, pièce, photos, et demande d’intervention.',
      'Pour les **32,3 %** de ménages logés en HLM, l’interlocuteur est l’organisme gestionnaire. Précisez la cage d’escalier, l’étage et l’heure des bruits : ces détails orientent la recherche vers la gaine, le sous-sol ou le logement voisin. Si le courrier reste sans réponse, l’ADIL peut vous conseiller, puis un conciliateur de justice. Évitez de régler une prestation en comptant sur un remboursement que personne ne vous a promis.',
      'Les propriétaires occupants, **27,7 %** des ménages, prennent en charge leur appartement ou leur maison. Le reste de l’immeuble passe par le syndic : caves, hall, local à poubelles. La dératisation de ces parties communes peut être récupérée sur les charges des locataires (service-public.fr). Les cas intermédiaires sont détaillés dans notre article [nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À quelle heure les souris sortent-elles dans un appartement de Melun ?', a: 'Surtout une fois la nuit tombée et peu avant l’aube, d’après l’université du Nebraska. Dans un logement vide la journée, elles peuvent aussi s’aventurer en plein jour. Fiez-vous à vos propres horaires : elles choisissent les moments où vous n’êtes ni dans la cuisine ni dans le couloir.' },
    { q: 'J’ai vu une souris en plein après-midi : est-ce le signe d’une invasion ?', a: 'Pas nécessairement. Un logement silencieux, un nid dérangé ou la faim peuvent expliquer cette sortie. Regardez plutôt les traces : des crottes dans plusieurs pièces parlent d’une présence installée. Une photo du plus gros amas nous aide à évaluer le traitement avant même une visite.' },
    { q: 'Le traitement d’un studio ou d’un T3 à Melun, combien faut-il prévoir ?', a: 'À partir de **120 € TTC** pour un appartement. Le prix varie ensuite selon la surface et les passages à reboucher, et il vous est communiqué avant la venue du technicien. Copropriétés, bureaux et maisons reçoivent un devis gratuit. Le détail se trouve sur la page [prix d’une dératisation](/tarifs/deratisation).' },
    { q: 'Je rentre après minuit : pouvez-vous passer en soirée ou le samedi ?', a: 'Oui, nous intervenons sept jours sur sept, soirées et week-ends compris. Indiquez vos horaires lors de l’appel et nous fixerons un rendez-vous compatible. Si vous confiez vos clés à un proche ou au gardien, laissez-lui la liste des endroits où vous avez vu des traces.' },
    { q: 'Souris dans une tour de Montaigu : pourquoi en ai-je quand mon voisin n’en a pas ?', a: 'Il n’en a peut-être pas vu, ce qui n’est pas la même chose. Une gaine dessert plusieurs logements, mais seuls ceux dont le tour des tuyaux est ouvert reçoivent des visites. Comparez vos cuisines, puis prévenez le bailleur ensemble : deux signalements précis valent mieux qu’une plainte isolée.' },
    { q: 'La médiathèque et la collégiale sont près de chez moi : l’île est-elle un secteur à souris ?', a: 'À notre connaissance, aucune donnée publique ne compare les quartiers de Melun sur ce point. Un monument ou une rive de Seine n’envoie pas de souris dans votre cuisine. Ce sont votre porte d’entrée, vos soupiraux et le local à déchets de l’immeuble qui font la différence.' },
    { q: 'J’habite au-dessus d’un restaurant du centre : dois-je l’informer ?', a: 'Oui, simplement et sans accuser. Rien ne prouve que l’animal vienne de chez lui, mais un échange permet de comparer les dates et de traiter en même temps. L’exploitant est tenu d’avoir des procédures contre les nuisibles (règlement CE 852/2004), il a donc tout intérêt à être prévenu.' },
    { q: 'Je loue un logement à des étudiants : quand faire contrôler ?', a: 'Entre le départ de l’un et l’arrivée du suivant, quand les meubles peuvent être tirés. Un placard vide se lit en quelques secondes. Demandez aussi à vérifier le bas de la porte palière et l’arrière du réfrigérateur. L’attestation remise après un traitement complète utilement votre dossier.' },
    { q: 'Mon bureau est infesté mais les collègues ont peur des pièges : que proposez-vous ?', a: 'Des emplacements qu’ils ne verront pas : derrière un meuble fixe, dans un faux plancher, au fond du local technique. La vérification peut se faire avant l’arrivée de l’équipe. Le traitement reste ainsi invisible. Un piège connecté signale la capture, si bien que personne ne tombe dessus en cherchant une ramette de papier.' },
    { q: 'La souris de ma maison à Saint-Liesne vient-elle de l’Almont ?', a: 'Un cours d’eau ne suffit pas à expliquer une souris, car elle n’a pas besoin de boire. Les berges conviennent davantage au rat, traité sur la page [rats à Melun](/deratisation/melun). Chez vous, cherchez plutôt du côté de l’appentis, de la porte du jardin et du tas de bois.' },
    { q: 'Les travaux du voisin ont commencé et j’ai des bruits : coïncidence ?', a: 'Pas forcément. Quand on ouvre un doublage ou un plafond, un animal qui s’y cachait change de cloison. Notez les jours de chantier et ceux des bruits. Puis demandez au voisin si des trous seront refermés entre vos deux logements, et profitez-en pour contrôler votre côté.' },
    { q: 'Comment dormir quand ça gratte derrière la tête de lit ?', a: 'Éloignez le lit du mur, retirez toute nourriture de la chambre et fermez le bas de la porte avec un linge. Taper contre la cloison ne la fait taire que quelques minutes. Pour localiser le passage dès demain, suivez [notre méthode pour les souris dans les murs](/blog/souris-dans-les-murs-cloisons).' },
    { q: 'Je pars trois semaines : que faire pour ne pas retrouver une famille de souris ?', a: 'Videz la poubelle, dégivrez ou fermez bien le réfrigérateur, rangez farine, pâtes et croquettes en boîtes rigides. Bouchez le tour de l’évier s’il est ouvert. Un voisin peut jeter un œil une fois par semaine. Au retour, inspectez avant de cuisiner, pas après.' },
    { q: 'Faut-il laisser une lumière allumée pour tenir les souris à distance ?', a: 'Non, l’effet ne dure pas. Elles longent les murs, passent sous les meubles et s’habituent. Une radio ou un boîtier à ultrasons ne règle pas davantage le problème : [l’utilité de ces appareils est très limitée](/blog/ultrasons-anti-rongeurs-efficaces), selon l’université de Californie. Une ouverture fermée agit jour et nuit.' },
    { q: 'Combien de nuits faut-il pour se débarrasser des souris ?', a: 'La première capture peut avoir lieu dès la première nuit. Ensuite, tout dépend du nombre d’animaux et de l’accès aux locaux voisins. Nous considérons que le traitement a porté lorsque les pièges restent vides et qu’aucune crotte neuve n’apparaît, pas simplement quand le bruit s’arrête.' },
    { q: 'Que faire de la souris prise dans un piège au petit matin ?', a: 'Mettez des gants, glissez l’ensemble dans un sac, fermez-le puis placez-le dans un second. Lavez-vous les mains. Ne relâchez pas un animal vivant au bout du quai : il peut revenir d’une distance d’environ 800 mètres. Si la scène vous rebute, dites-le au technicien dès la pose du matériel.' },
    { q: 'Y a-t-il un risque de leptospirose avec des souris en ville ?', a: 'La souris fait partie des rongeurs réservoirs de cette maladie, indique Santé publique France. Le bon réflexe est d’éviter le contact avec l’urine et les crottes, surtout avec une plaie. En cas de fièvre après une exposition, parlez-en à un médecin. Pour en savoir plus : [leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Comment nettoyer avant de partir au travail sans soulever de poussière ?', a: 'Ouvrez les fenêtres une demi-heure et enfilez des gants. Humidifiez les crottes avec de la Javel étendue de neuf fois son volume d’eau, patientez cinq minutes, puis essuyez au papier. Les CDC américains demandent de ne jamais balayer ni aspirer à sec. Fermez le sac et descendez-le aussitôt.' },
    { q: 'Vos techniciens vont-ils aussi au Mée, à Vaux-le-Pénil ou à Dammarie ?', a: 'Oui, ces trois communes touchent Melun. La troisième a sa propre page : [souris à Dammarie-les-Lys](/souris/dammarie-les-lys). En remontant le RER D, voyez aussi [Savigny-le-Temple](/souris/savigny-le-temple). Le reste du département est présenté sur [souris en Seine-et-Marne](/souris/seine-et-marne).' },
    { q: 'Et si j’entends de nouveau des bruits quelques mois plus tard ?', a: 'Appelez-nous en précisant l’heure et la pièce. La garantie couvre pendant un an les zones que nous avons traitées : nous revenons vérifier les fermetures et chercher un nouveau passage. Si le bruit vient d’un endroit jamais inspecté, nous vous dirons clairement ce qui relève d’un autre devis.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MEL,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Melun (77000) : sept repères à lire avant d’éteindre la lumière',
      points: [
        '**Ses heures** : la nuit tombée et la fin de nuit, ou la journée si le logement est vide.',
        '**Votre test** : essuyer une zone le soir, regarder au réveil.',
        '**Son rayon** : moins de neuf mètres autour du nid en règle générale.',
        '**Votre écrit** : daté, avec photos, au bailleur ou au syndic si vous louez ou partagez une cave.',
        '**Notre prix** : traitement d’un appartement dès 120 € TTC, devis gratuit pour le reste ([tarifs détaillés](/tarifs/deratisation)).',
        '**Notre matériel** : pièges, plaques, postes à clé, ou méthode sans raticide.',
        '**Notre engagement** : passages rebouchés, attestation, garantie d’un an.',
      ],
    },
    barometre: 'Population, logements et ménages : Insee. Histoire et quartiers : Wikipédia. Mœurs de l’animal : universités du Nebraska et de Californie. À notre connaissance, aucun organisme ne compte les souris de Melun, et nous n’avançons aucun nombre. Notre prestation est décrite sur la page [dératisation des souris](/services/souris).',
    interventionNote: 'Une vraie intervention vaut mieux qu’une promesse : voyez [comment une souris a été capturée à Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous louez un meublé pour quelques nuits près de la gare ou du centre ? L’histoire de [la location de Saint-Maur-des-Fossés](/blog/souris-airbnb-saint-maur-des-fosses) vous parlera.',
    methodes: {
      titre: 'Quel piège à souris pour quelle nuit à Melun ? Studio, réserve, bureau ou cave',
      intro: 'Certains lieux sont occupés vingt-quatre heures sur vingt-quatre, d’autres restent clos tout un week-end. Nous choisissons le dispositif selon la personne qui pourrait le croiser, et selon celle qui pourra le relever.',
      items: [
        { t: 'Le piège mécanique, relevé chaque matin', x: 'Il convient à un appartement où quelqu’un peut jeter un œil au réveil. Nous le plaçons derrière un meuble, côté mur.' },
        { t: 'Le modèle connecté, pour les lieux fermés', x: 'Bureau, logement vacant, local d’archives : il avertit quand il s’est déclenché, sans ronde inutile.' },
        { t: 'La plaque engluée, pour confirmer un trajet', x: 'Une nuit sous un socle, au propre et au sec, suffit parfois à savoir quel mur la souris préfère.' },
        { t: 'Le poste fermé à clé, pour les sous-sols', x: 'Il protège l’appât professionnel des enfants, des animaux et du passage. Seul un technicien Certibiocide l’approvisionne.' },
        { t: 'L’Ekomille, pour enchaîner les captures', x: 'Cet [appareil sans raticide](/services/deratisation-ecologique) prend plusieurs rongeurs à la suite, intéressant dans une réserve ou une cour privée.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des souris à Melun : six points sur lesquels nous juger',
      items: [
        { t: 'Des questions avant des pièges', x: 'Vos horaires, vos bruits et vos habitudes guident la recherche.' },
        { t: 'Des rendez-vous qui suivent votre rythme', x: 'En journée, en soirée ou le week-end, avec un gardien ou un proche si vous travaillez.' },
        { t: 'Un dératiseur certifié', x: 'Le Certibiocide est exigé pour les produits professionnels, et nos techniciens l’ont.' },
        { t: 'Un rebouchage après les captures', x: 'Mortier, cuivre, inox : la porte d’entrée disparaît, pas seulement l’animal.' },
        { t: 'Des documents utilisables', x: 'Devis et attestation peuvent être transmis au bailleur, au syndic ou à un contrôleur.' },
        { t: 'Une arrivée discrète', x: 'Sur demande, le véhicule est banalisé. Vos voisins de palier n’ont pas à deviner le motif.' },
      ],
    },
    attente: {
      titre: 'Une souris ce soir à Melun : passer la nuit, puis nous recevoir',
      faire: [
        'Mettre **pain, fruits et biscuits** au four éteint ou au réfrigérateur.',
        'Descendre la **poubelle** avant de se coucher.',
        'Glisser un **linge serré** sous la porte de la chambre.',
        'Noter **l’heure et le mur** d’où vient le bruit.',
        'Nettoyer une **petite surface témoin** pour repérer les crottes neuves.',
      ],
      eviter: [
        'Chercher l’animal **toute la nuit** en déplaçant les meubles.',
        'Laisser la **gamelle** du chat pleine jusqu’au matin.',
        'Verser un **répulsif** dans la gaine de l’immeuble.',
        'Poser un appât **sans coffret** au pied d’un mur.',
        'Balayer les traces **avant de les photographier**.',
      ],
      note: 'Si vous possédez déjà un piège, placez-le contre le mur où vous avez trouvé des crottes, le déclencheur côté plinthe. Les erreurs classiques sont expliquées dans [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'À Melun, le traitement des souris en appartement commence à 120 € TTC. Pour un commerce, un bureau, une copropriété ou une maison, nous établissons un devis gratuit qui tient compte des horaires d’accès, des surfaces et des ouvertures à fermer.',
    garantie: {
      titre: 'Un an de garantie à Melun : trois cent soixante-cinq nuits pour vérifier',
      paras: [
        'Le vrai contrôle n’est pas la dernière capture, c’est le silence qui dure. Pendant un an, si une souris réapparaît dans les zones traitées, vous nous le signalez et nous revenons. Nous examinons d’abord les fermetures réalisées, puis ce qui a bougé autour : un joint, une porte, un appareil remplacé.',
        'Pour nous aider, conservez l’attestation et prenez l’habitude d’un petit tour mensuel sous l’évier, un soir avant d’éteindre. Une trace vue tôt se traite dans une pièce ; une trace ignorée tout l’hiver peut concerner tout le palier.',
      ],
    },
    pros: {
      titre: 'Bureaux, tables, hôtel et immeubles de Melun : agir contre les souris hors des heures d’ouverture',
      intro: 'La souris profite de vos heures creuses, nous aussi. L’inspection et le traitement peuvent se tenir avant l’ouverture ou après la fermeture, avec un devis préalable et une attestation à la fin du traitement.',
      items: [
        { t: 'Administrations, cabinets et agences', x: 'Coins repas, archives, faux planchers et locaux d’imprimantes. Une consigne simple affichée le vendredi réduit déjà les visites du week-end.' },
        { t: 'Restaurants et métiers de bouche', x: 'Contrôle en fin de service, cuisine éteinte. L’attestation rejoint les procédures d’hygiène demandées par le règlement (CE) 852/2004.' },
        { t: 'Hébergements', x: 'L’Insee recense un hôtel et une structure d’accueil collectif dans la commune. Pour ce type d’adresse, nous travaillons chambre libre, et sans matériel visible.' },
        { t: 'Bailleurs et syndics', x: 'Caves, gaines, locaux à vélos et logements vacants. Nous repérons les étages concernés avant de proposer l’étendue du traitement.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les souris à Melun : une routine calée sur le soir, la semaine et la saison',
      items: [
        { t: 'Chaque soir', x: 'Un coup d’éponge, une poubelle fermée, plus rien dans la gamelle. Deux minutes qui retirent son dîner à l’animal.' },
        { t: 'Le vendredi au bureau', x: 'Videz les tiroirs de leurs biscuits et sortez les corbeilles de la kitchenette avant de fermer.' },
        { t: 'Une fois par mois', x: 'Tirez le réfrigérateur, regardez derrière le four, vérifiez le bas de la porte palière avec une feuille de papier.' },
        { t: 'Avant un départ', x: 'Boîtes rigides pour les denrées sèches, tour des tuyaux contrôlé, clés confiées à une personne qui passera.' },
        { t: 'En octobre', x: 'Faites l’inspection complète au moment de rallumer le chauffage, cave et local à déchets compris.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Melun (77000) : nous appeler le soir ou le week-end',
      paras: [
        'Une souris près d’un berceau, un fil dénudé derrière un meuble, un service de restaurant prévu le lendemain : voilà des cas qui n’attendent pas. En **urgence**, fermez la pièce, coupez le circuit électrique s’il est touché et mettez la nourriture à l’abri. Ensuite, téléphonez.',
        'Le numéro est le **07 68 07 72 19**, WhatsApp fonctionne aussi. Donnez l’adresse, l’étage, l’heure à laquelle on peut entrer et la présence éventuelle d’un chien ou d’un chat. Une urgence bien décrite se prépare mieux : l’exterminateur saura quel matériel emporter, et nous fixerons avec vous le début du traitement.',
      ],
    },
    mairieNote: 'Des rongeurs dans une rue, un square ou sur un quai public de Melun se signalent à la mairie, avec le lieu, l’heure et une photo. Pour un appartement, une cave ou un commerce, adressez-vous au propriétaire, au bailleur ou au syndic concerné.',
  },
}
export default fiche
