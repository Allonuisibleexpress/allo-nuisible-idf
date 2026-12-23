import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78335',
  signes: {
    titre: 'À Limay, démasquer les punaises de lit : six passagères sans billet',
    intro: 'Au bout du vieux pont subsiste la maison du passeur. Il connaissait chaque voyageur de la Seine. Chez vous, le contrôle se fait au bord du matelas, et voici six visages à reconnaître.',
    items: [
      'La grande voyageuse, 5 à 7 mm, brune et plate à jeun, ronde et rouge après avoir bu. Dans une maison de pierre, éclairez l’espace entre le **chevet et la poutre** : elle aime le bois brut.',
      'Ses cadettes passent par cinq stades et se font oublier par leur pâleur. Sur un matelas sombre, tendez un mouchoir blanc le long de la couture et regardez ce qui le traverse.',
      'Des grains d’un millimètre, en petits paquets, que l’on prend pour du plâtre. Dans un **appartement bâti entre 1971 et 1990**, passez le doigt derrière la baguette de seuil, puis regardez-le à la lampe.',
      'Des points d’un brun noirâtre qui pénètrent le tissu au lieu de rouler comme une poussière. Vérifiez le revers de la taie, puis la planche qui tient les lattes au centre.',
      'Des lésions qui démangent au lever, chez un enfant et pas chez son frère. Elles invitent à regarder les deux lits, en commençant par celui qui touche le mur.',
      'L’embarcadère : un angle de sommier où l’on trouve ensemble mues, taches, œufs et insectes. N’y versez ni vinaigre ni poudre ; une image nette vaut toutes les préparations maison.',
    ],
  },
  chiffres: {
    titre: 'Limay en chiffres : ce que le logement dit du trajet possible des punaises de lit',
    intro: 'Une ville en amphithéâtre, trois étages de relief et trois façons d’habiter. Le recensement en donne la mesure. Il ignore tout des insectes, mais il renseigne bien sur les allées et venues.',
    lignes: [
      { i: 'Moins de 15 ans', v: '4 351, soit 24,3 % des habitants', x: 'Près d’un Limayen sur quatre. Des lits bas, des doudous, des nuits interrompues : l’inspection se fait à hauteur d’enfant.' },
      { i: 'Studios et logements d’une pièce', v: '516, soit 7,8 %', x: 'Ils n’étaient que 193 en 2017. Un petit logement s’équipe vite, avec ce que donnent les amis et la famille.' },
      { i: 'Hommes vivant seuls', v: '1 101, soit 16,6 % des ménages', x: 'Contre 631 en 2012. Seul face à trois boutons, on hésite ; une photo du matelas fait gagner du temps.' },
      { i: 'Résidences principales bâties de 1971 à 1990', v: '2 609, soit 40,2 %', x: 'La période la mieux représentée, en immeubles comme en lotissements. Les menuiseries y ont l’âge de cacher quelques fentes.' },
      { i: 'Maisons', v: '3 284, soit 46,0 %', x: 'Presque à égalité avec les 3 610 appartements : à Limay, un conseil unique pour tous n’aurait aucun sens.' },
      { i: 'Ménages en logement social loué vide', v: '2 118, soit 32,1 %', x: 'Ils y vivent depuis 11,5 ans en moyenne. Le bailleur peut retrouver l’historique d’une cage et convoquer les bons étages.' },
      { i: 'Familles monoparentales', v: '923, soit 13,9 % des ménages', x: 'Elles étaient 659 en 2012. Préparer seul une intervention suppose une liste courte et des horaires souples.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '3 343, soit 50,6 %', x: 'Un sur deux. Les meubles changent de pièce avant de changer de maison, et leur passé se perd en route.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 072, soit 31,4 %', x: 'La place d’héberger un frère, une nièce, des grands-parents. Chaque lit ajouté rejoint la liste des endroits à vérifier.' },
    ],
    note: 'Toutes ces valeurs sont issues du recensement de 2023. Elles décrivent des foyers et des murs ; aucune ne permet d’affirmer qu’une rue est touchée. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) réunit les données consacrées aux infestations.',
  },
  logements: {
    titre: 'Bords de Seine, coteau, plateau : comment nous traitons les punaises de lit dans chaque logement de Limay',
    intro: 'Descendez l’amphithéâtre et arrêtez-vous au bon gradin. Pour chaque type de logement, voici le premier endroit à regarder, notre manière d’agir et le geste qui nous aide.',
    lignes: [
      { l: 'Maison de pierre près de Saint-Aubin', risque: 'Poutre au-dessus du lit, plancher, niche dans le mur', methode: '**Vapeur sèche** dans le bois et la pierre, froid sur la literie', preparer: 'Dégager la niche, garder les objets dans la chambre' },
      { l: 'Studio équipé de meubles donnés', risque: 'Convertible, fauteuil, matelas de récupération', methode: '**Cryogénie** sur chaque pièce de mobilier, vapeur en périphérie', preparer: 'Noter d’où vient chaque meuble' },
      { l: 'Appartement familial avec le bailleur social', risque: 'Chambres d’enfants, gaine, palier', methode: 'Froid et vapeur, protocole **mixte** selon l’ancienneté', preparer: 'Signaler les absences prévues des voisins' },
      { l: 'Pavillon de lotissement sur les hauteurs', risque: 'Lit des parents où dorment aussi les enfants', methode: 'Tous les couchages inspectés dans la même séance', preparer: 'Laisser les oreillers sur leur lit habituel' },
      { l: 'Pièce prêtée à un proche hébergé', risque: 'Matelas au sol, sacs, vêtements suspendus', methode: 'Froid sur le couchage et les bagages, plinthes à la vapeur', preparer: 'Réunir les sacs dans cette pièce, sans les vider ailleurs' },
      { l: 'Véranda ou petit salon meublé d’ancien', risque: 'Vieux canapé, coussins, rideaux épais', methode: 'Contrôle du mobilier, traitement si quelqu’un y dort', preparer: 'Retirer les housses de coussin pour un lavage à 60 °C' },
    ],
    fin: 'Le tarif part de 290 € TTC pour un studio ou un T1, retour du technicien compris. Pour une maison ou un appartement familial, demandez un devis gratuit : le [détail des prix](/tarifs/punaises-de-lit) vous permettra de le lire sans aide.',
  },
  guide: {
    titre: 'Le carnet du passeur : sept traversées limayennes que les punaises de lit pourraient emprunter',
    intro: 'Une punaise de lit ne vole pas et ne nage pas vers la rive d’en face. Elle se fait porter. Pour l’arrêter, il faut donc regarder nos propres mouvements, à commencer par les plus généreux.',
    blocs: [
      {
        t: 'Un studio à meubler en une semaine, avec les meubles des autres',
        paras: [
          'Les petits logements ont poussé vite à Limay, et avec eux une situation connue : une séparation, un premier emploi, une clé remise le vendredi. Le lundi, il faut un lit, une table, de quoi s’asseoir. La famille se mobilise, un collègue offre son convertible, un ami prête sa camionnette. En trois voyages, tout y est.',
          'Cette générosité mérite qu’on la reçoive sans la gâcher. Établissez une priorité : **le couchage est la seule chose à ne pas accepter les yeux fermés**. Dormez une nuit de plus chez un proche s’il le faut, mais ne prenez pas un matelas dont personne ne connaît l’histoire. Une table et des chaises en bois, au contraire, se contrôlent en quelques minutes, retournées sous la fenêtre. Un sommier métallique aussi, à condition de regarder l’intérieur de chaque tube ouvert.',
          'Tenez la liste des donateurs. Un prénom, un objet, une date, sur la dernière page d’un carnet. Si des marques apparaissent dans un mois, vous saurez qui interroger et qui avertir, sans soupçonner tout le monde. Dans une pièce unique, l’insecte a peu de chemin à parcourir : le convertible, la penderie et le tapis se touchent presque. C’est aussi un avantage, car le traitement des punaises de lit couvre l’ensemble en une séance, répétée au second passage, et vous gardez vos meubles.',
        ],
      },
      {
        t: 'Héberger un frère trois mois : la solidarité avec un drap blanc',
        paras: [
          'Il devait rester deux semaines. Le bail promis a pris du retard, l’hiver est arrivé, et la chambre du fond est devenue la sienne. Ses affaires tiennent dans cinq sacs, dont trois n’ont pas été ouverts. Dans une maison de cinq pièces, on se serre un peu et l’on continue. L’Anses range le logement partagé parmi les facteurs de risque : raison de plus pour s’organiser.',
          'Le bon moment pour parler des punaises de lit est le premier soir, sur le ton d’une règle qui vaut pour tous. Les vêtements passent à la machine à 60 °C avant de rejoindre l’armoire. Les sacs vides se rangent dans l’entrée. **Un drap blanc recouvre le matelas prêté**, et on le regarde ensemble chaque semaine en changeant la literie. Personne n’est visé : vous faites la même chose dans votre chambre.',
          'S’il quitte un lieu où il y avait des piqûres, demandez-lui d’en parler franchement. Une nuit passée dans un logement infesté n’implique pas forcément un transport, mais elle justifie d’ouvrir les sacs un par un, sur le carrelage. En cas de trace, ne le renvoyez pas ailleurs avec ses affaires : le problème suivrait son chemin et reviendrait par une autre porte. Laissez-le dormir au même endroit et contactez-nous. Le jour où il aura son bail, il partira avec du linge propre et l’esprit tranquille.',
        ],
      },
      {
        t: 'Deux heures du matin, l’enfant change de lit',
        paras: [
          'Dans les familles de Limay, les couchages sont rarement fixes. Le petit fait un cauchemar et rejoint ses parents ; la grande s’endort dans le canapé ; le père finit la nuit dans le lit à une place, les pieds dehors. Au réveil, chacun a dormi quelque part, sans que l’on sache toujours où. Les punaises de lit, elles, profitent de chaque dormeur à portée de marche.',
          'Ce ballet complique la lecture des piqûres. L’enfant marqué est-il celui dont le lit est touché, ou celui qui a passé deux heures dans le vôtre ? Accrochez une feuille à la porte de la salle de bains. Le matin, notez en face de chaque prénom **le lit du soir et le lit du réveil**. Au bout de dix jours, un couchage revient plus que les autres, et l’inspection commence là.',
          'Évitez en revanche de réorganiser les chambres au premier bouton. Rassembler tout le monde au salon crée une pièce supplémentaire à surveiller. Gardez les doudous avec leur propriétaire, lavez-les, et laissez chacun revenir dans son lit dès que possible. Lors du traitement, nous regardons tous les couchages utilisés, y compris ceux d’une demi-nuit. Pour distinguer cette piqûre d’une autre, consultez [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference), et montrez à un médecin une réaction qui s’étend.',
        ],
      },
      {
        t: 'Le voisin qui n’ouvre pas : garder le lien, avancer quand même',
        paras: [
          'La visite est fixée, le palier prévenu, et une porte reste close. Il travaille de nuit, il est parti voir sa mère, il a honte ou il n’a pas compris le courrier. Les hypothèses vont bon train. Pendant ce temps, votre logement attend, et l’inquiétude monte plus vite que l’escalier.',
          'Commencez par le geste le plus simple : un mot glissé sous la porte, écrit à la main, avec votre prénom et votre étage. « Nous avons un traitement prévu, votre logement touche le nôtre, je peux vous expliquer. » Proposez une heure plutôt qu’une date limite. **Une voix connue ouvre plus de portes qu’un en-tête.** Un enfant du même âge que le sien, une langue partagée, un voisin de confiance : passez par là si vous le pouvez.',
          'Prévenez aussi le bailleur ou le syndic, par écrit, en indiquant les dates de vos tentatives. C’est à lui de reprendre contact et d’organiser un nouveau passage. De votre côté, ne reportez pas le traitement des punaises de lit prévu chez vous sans nous en parler. Nous traitons ce qui est accessible, nous notons le mur concerné, et la seconde visite permet de le contrôler encore. L’article sur le [retour des punaises après traitement](/blog/punaises-de-lit-reviennent-apres-traitement) explique pourquoi un logement resté à l’écart compte autant.',
        ],
      },
      {
        t: 'Le grand départ de juillet : cinq semaines, neuf valises, une maison vide',
        paras: [
          'On charge la voiture à l’aube pour traverser l’Europe, ou l’on enregistre neuf bagages à l’aéroport. Cinq semaines chez les grands-parents, les tantes, les cousins, un lit différent presque chaque semaine. Pendant ce temps, la maison de Limay dort elle aussi, volets clos. Au retour, tout le monde est épuisé et le linge envahit le couloir.',
          'La fatigue est mauvaise conseillère. Décidez avant le départ où iront les valises en rentrant : garage, buanderie, entrée, n’importe quel endroit sans lit. Le soir même, on ne sort que les brosses à dents et un pyjama resté à la maison. **Le déballage attend le lendemain**, valise par valise, avec une machine à 60 °C qui tourne en continu. Les cadeaux textiles suivent le même chemin que les chemises.',
          'Regardez aussi la maison d’un œil neuf. Si une colonie s’y trouvait avant l’été, votre absence ne l’a pas fait disparaître : un adulte peut patienter plusieurs mois sans se nourrir. Des piqûres dès la première nuit du retour peuvent donc avoir commencé avant les vacances. Avant de repartir l’an prochain, laissez les lits défaits, matelas visibles, et prenez une photo de chaque chambre. Elle vous servira de point de comparaison en août. Et si vous préférez partir l’esprit libre, faites vérifier avant l’été plutôt qu’après : les deux passages demandent d’être présents à dix ou quinze jours d’écart.',
        ],
      },
      {
        t: 'Le canapé change de pièce : enquête sur une seconde carrière',
        paras: [
          'Il a trôné quinze ans au salon. Un modèle plus moderne est arrivé, et l’ancien a gagné la véranda, puis la chambre du grand, puis le sous-sol aménagé. Chaque étape l’a rapproché d’un dormeur. On y fait la sieste, on y regarde un match, un cousin y passe la nuit. Voilà un meuble de salon devenu lit, sans que personne l’ait décidé.',
          'Avant de le déplacer, retournez-le. La toile noire tendue sous l’assise est agrafée : une déchirure, un coin décollé, et l’intérieur devient accessible. Éclairez les coutures des accoudoirs, la jonction du dossier, les pieds. **Contrôlez-le dans la pièce où il se trouve**, pas dans celle où vous l’emmenez. S’il porte des traces, il reste sur place et la chambre du grand est épargnée.',
          'Même prudence pour les coussins, qui voyagent plus que le canapé. Lavez les housses, brossez les fermetures, exposez l’intérieur à la lumière. Et si vous comptez le donner, dites à son futur propriétaire dans quelles pièces il a servi. Un canapé infesté n’est pas condamné, et le traitement des punaises de lit peut l’inclure au même titre qu’un matelas : la neige carbonique s’applique dans les plis de l’assise et ne mouille pas la garniture. Notre page [cryogénie et sommier](/blog/cryogenie-punaises-de-lit-sommier) montre comment nous procédons sur une literie garnie de tissu.',
        ],
      },
      {
        t: 'Raconter le problème en trente secondes, quand les mots manquent',
        paras: [
          'Au téléphone, on commence par la fin : « ça fait trois semaines que je ne dors plus ». C’est vrai, cela compte, mais le technicien a besoin d’autre chose. D’autres appelants cherchent leurs mots, parce que le français n’est pas leur première langue ou parce que la gêne serre la gorge. Il existe un raccourci : l’image.',
          'Envoyez trois photos par WhatsApp. La première montre l’insecte ou la tache, de très près. La deuxième, le meuble. La troisième, la pièce entière depuis la porte. Ajoutez **quatre informations** : maison ou appartement, étage, nombre de chambres, date des premiers boutons. Un message vocal convient aussi, et un enfant ou un voisin peut traduire. Vous n’avez pas à fournir d’explication sur l’origine.',
          'Avec ces éléments, nous pouvons dire si le cliché ressemble à une punaise de lit, demander un complément et annoncer un prix. Gardez les photos : elles serviront au bailleur, puis à la comparaison lors du second passage. Si vous préférez vérifier seul avant d’appeler, l’article [comment savoir si on a des punaises de lit](/blog/comment-savoir-si-on-a-des-punaises-de-lit) vous guide pas à pas. En urgence, un appel le soir ou le dimanche est traité au même tarif qu’un mardi matin.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Exemple type d’un traitement des punaises de lit dans une maison de pierre à Limay',
    intro: 'Imaginons une famille de cinq personnes, dans le noyau ancien, avec un oncle hébergé depuis l’automne. Les enfants ont changé de lit plusieurs fois avant que l’on trouve la première mue.',
    etapes: [
      { t: 'Rive de départ', x: 'Trois photos et un message vocal arrivent au 07 68 07 72 19. Nous confirmons l’espèce et demandons la liste des lits occupés, même quelques heures.' },
      { t: 'Le passage se négocie', x: 'Le devis est gratuit, écrit, établi pour quatre couchages et un canapé. La famille donne son accord et retient un samedi matin.' },
      { t: 'On allège la barque', x: 'Les parents lavent la literie à 60 °C sur deux soirées. Les sacs de l’oncle restent dans sa chambre, regroupés et fermés.' },
      { t: 'Première traversée', x: 'Le foyer principal est derrière la poutre de la chambre parentale. Vapeur dans la pierre et le bois, froid sur les matelas ; le lit de l’oncle est sain.' },
      { t: 'Seconde traversée', x: 'Le technicien revient dix à quinze jours après. Il recherche les larves issues des derniers œufs et relit chaque joint traité.' },
      { t: 'Sur l’autre rive', x: 'La famille garde l’attestation, regagne ses habitudes et surveille les draps durant un mois. Pendant un an, la garantie couvre les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Quel professionnel faire entrer chez vous contre les punaises de lit à Limay ? Le péage en six questions',
    intro: 'Le passeur annonçait son prix avant de lâcher la corde. Demandez la même franchise à l’entreprise que vous appelez, quelle qu’elle soit.',
    criteres: [
      { t: 'Le prix de la traversée', x: 'Un studio ou un T1 se traite à partir de **290 € TTC**. Pour une maison, le devis gratuit dit précisément ce qui est compté, et ce montant vous est donné avant le trajet.' },
      { t: 'L’aller et le retour', x: 'Deux passages compris, c’est la base d’un travail suivi. Refusez l’idée que l’on « verra plus tard » : la seconde date s’inscrit tout de suite.' },
      { t: 'Le bon outil pour le bon mur', x: 'La pierre, le placoplâtre et le velours ne se traitent pas pareil. Une société de désinsectisation doit nommer la méthode prévue pour chacun.' },
      { t: 'Le brevet de capacité', x: 'Pour un insecticide professionnel, il s’appelle **Certibiocide**. L’exterminateur qui vous rend visite le présente sans se faire prier.' },
      { t: 'Une préparation à votre portée', x: 'Seul avec trois enfants, vous ne viderez pas la maison en deux jours. Demandez ce qui est indispensable et ce qui peut attendre.' },
      { t: 'La preuve de l’arrivée', x: 'Attestation datée et garantie d’un an, toutes deux écrites. Elles parlent à votre place devant un bailleur, une agence ou un voisin inquiet.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit peuvent-elles survivre à cinq semaines de vacances ?', a: 'Oui. Un adulte peut rester plusieurs mois sans se nourrir, caché dans une fente. Laisser la maison vide tout l’été ne remplace donc pas un traitement. Au retour, si des piqûres reprennent, inspectez les lits avant d’accuser les valises. Vous pouvez aussi programmer une intervention avant le départ, à condition d’être présents pour le second passage, dix à quinze jours après.' },
    { q: 'J’héberge un proche qui vient d’un logement infesté : que faire ?', a: 'Accueillez-le, en organisant ses affaires dès l’arrivée. Lavez ses vêtements à 60 °C, laissez les sacs sur un sol dur et donnez-lui un lit que vous pourrez inspecter facilement. Regardez les draps chaque semaine pendant un mois environ. Si une trace apparaît, gardez tout dans la même pièce et envoyez-nous une photo avant de déplacer quoi que ce soit.' },
    { q: 'Mon voisin refuse l’inspection : mon traitement servira-t-il à quelque chose ?', a: 'Oui, il traite les insectes présents chez vous et le mur mitoyen est examiné avec soin. Si le logement d’à côté est infesté, le risque de retour demeure toutefois. Informez le bailleur ou le syndic par écrit pour qu’il reprenne contact avec l’occupant. Conservez vos courriers, et signalez-nous la situation avant la première visite.' },
    { q: 'Peut-on trouver des punaises de lit dans une poutre ?', a: 'Oui, dans ses fentes, si elle se trouve près d’un couchage occupé. Le bois ancien offre des creux étroits et sombres. Observez-la à la lampe, sans la gratter ni appliquer de produit. Des points noirs regroupés à l’entrée d’une fissure sont à photographier. La vapeur sèche permet d’atteindre ces fentes sans repeindre ni démonter la pièce.' },
    { q: 'Faut-il parler français pour prendre rendez-vous ?', a: 'Quelques photos suffisent pour commencer. Envoyez par WhatsApp l’insecte, le lit et la pièce, avec votre adresse et le nombre de chambres. Un proche ou un voisin peut compléter par téléphone. Le devis écrit reprend le prix et les pièces concernées : prenez le temps de le faire relire avant de donner votre accord.' },
    { q: 'Pourquoi mon enfant est-il piqué alors que son lit est propre ?', a: 'Il a peut-être dormi ailleurs une partie de la nuit, dans votre lit ou sur le canapé. Notez pendant dix jours les couchages réellement occupés, puis inspectez celui qui revient. Un lit bien tenu peut aussi être touché : l’insecte cherche un dormeur, non la saleté. D’autres causes sont possibles, et un médecin peut examiner les marques.' },
  ],
}
export default plus
