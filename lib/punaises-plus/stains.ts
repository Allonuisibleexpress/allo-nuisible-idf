import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93072',
  signes: {
    titre: 'Punaises de lit à Stains : reconnaître l’insecte et ses traces, chambre après chambre',
    intro: 'La brique de la cité-jardin et le béton des grands ensembles n’offrent pas les mêmes abris. Pour chaque cliché, nous indiquons où se pencher dans l’un et dans l’autre.',
    items: [
      'Un grain de café aplati qui marche. Il se cache dans la **feuillure des portes** autant que dans le lit : ouvrez celle de la chambre et regardez côté gonds.',
      'Prises une à une, les larves échappent au regard. Posez une feuille blanche au sol et tapotez le cadre du lit : ce qui tombe et se déplace mérite une photo.',
      'Ils adhèrent à la verticale, même sur une surface lisse. Dans un salon à banquettes, soulevez l’assise et inspectez le contreplaqué du coffre.',
      'Le long d’un mur commun entre deux **pavillons accolés**, une traînée sombre au ras de la plinthe indique un passage régulier. Photographiez toute la longueur.',
      'Une peau foncée montre moins la rougeur : fiez-vous au relief et à la démangeaison. Passez le doigt, puis comparez les deux bras.',
      'Le mélange de coques, de points noirs et d’insectes vivants situe leur quartier général. Notez la distance jusqu’à l’oreiller, elle renseigne sur l’ancienneté.',
    ],
  },
  chiffres: {
    titre: 'Stains et ses logements en neuf chiffres : que regarder avant de traiter des punaises de lit ?',
    intro: 'La commune est jeune, locataire et fidèle à ses adresses. Trois traits qui ne disent rien d’un insecte, mais tout de la manière d’organiser une intervention.',
    lignes: [
      { i: 'Locataires d’un HLM', v: '7 212 ménages, soit 50,3 %', x: 'La moitié des foyers. Un signalement groupé, avec les étages et les dates, parle au bailleur mieux que dix appels isolés.' },
      { i: 'Durée moyenne d’occupation en HLM', v: '15,0 ans', x: 'On se connaît entre voisins depuis longtemps. C’est la meilleure base pour convenir d’une date commune.' },
      { i: 'Habitants de moins de 15 ans', v: '10 451, soit 25,3 %', x: 'Un Stanois sur quatre. Le sommeil des écoliers est donc la première raison de ne pas laisser traîner.' },
      { i: 'Couples avec enfants', v: '5 083 ménages, 23 050 personnes', x: 'Plus de quatre personnes par foyer en moyenne : la liste des couchages se fait par écrit, pas de tête.' },
      { i: 'Familles monoparentales', v: '2 657, soit 18,5 %', x: 'Une seule paire de bras pour préparer le logement. Demandez une consigne étalée sur la semaine.' },
      { i: 'Maisons', v: '3 987, soit 26,1 % des logements', x: 'Accolées par deux, quatre ou six dans la cité-jardin. Le voisin compte autant qu’en immeuble.' },
      { i: 'Logements d’une pièce', v: '1 771, contre 970 en 2012', x: 'Un parc de petites surfaces qui grandit, où le lit occupe le centre de la vie.' },
      { i: 'Constructions de 1919 à 1945', v: '1 780, soit 12,6 %', x: 'L’époque de la cité-jardin. Brique, escaliers étroits, menuiseries de bois à inspecter sans les abîmer.' },
      { i: 'Constructions de 1946 à 1970', v: '4 480, soit 31,8 %', x: 'Près d’un tiers des résidences principales. Les pièces s’y superposent, ce qui permet de prévoir où chercher à l’étage du dessous.' },
    ],
    note: 'Chiffres de l’Insee, recensement de 2023. La commune n’a pas d’hôtel dans l’inventaire du 1er janvier 2026. Le recensement compte des logements et des habitants, à aucun moment des insectes. Les enquêtes menées sur la punaise de lit en France sont citées dans le [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Cité-jardin, grand ensemble, vieux village : traiter les punaises de lit selon le bâti de Stains',
    intro: 'Un siècle de logement social se lit dans les rues, et chaque époque a laissé ses recoins. Le tableau va droit au but.',
    lignes: [
      { l: 'Pavillon groupé de la cité-jardin', risque: 'Mur commun, escalier étroit, chambre sur rue', methode: 'Vapeur sèche sur les bois, froid sur les lits', preparer: 'Parler aux occupants des maisons accolées' },
      { l: 'Appartement du Clos Saint-Lazare', risque: 'Chambres superposées, plinthes, placards', methode: 'Protocole **mixte**, étages voisins inspectés', preparer: 'Transmettre au bailleur la liste des piqûres datées' },
      { l: 'Séjour équipé de banquettes', risque: 'Coffres, coussins longs, tapis épais', methode: '**Neige carbonique** sur chaque face des coussins', preparer: 'Laisser les coussins en place, ouvrir les coffres' },
      { l: 'Maison ancienne de Stains-Village', risque: 'Poutres, plancher, alcôve', methode: '**Vapeur** dirigée dans les joints, lentement', preparer: 'Dégager le pied des murs, ôter les descentes de lit' },
      { l: 'Studio ou T1 loué', risque: 'Lit unique, chaise à vêtements, étagère', methode: 'Cryogénie complète de la pièce', preparer: 'Mettre le linge de la chaise en sac fermé' },
      { l: 'Chambre d’une personne asthmatique ou enceinte', risque: 'Matelas, oreillers, tour de lit', methode: 'Froid et vapeur uniquement', preparer: 'Nous le dire dès le premier appel' },
    ],
    fin: 'Notre tarif part de **290 € TTC** pour un studio ou un T1, deux passages compris. Pour les autres surfaces, le devis est gratuit et se fait sur photos. Retrouvez la grille de lecture sur la page [tarifs du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Bien dormir à Stains : guide de voisinage et de vie quotidienne face aux punaises de lit',
    intro: 'Une ville où l’on reste longtemps a une ressource que les autres lui envient : des voisins qui se parlent. Ce guide s’appuie dessus, puis entre dans la maison, du salon à la chambre des enfants.',
    blocs: [
      {
        t: 'Maisons accolées : quatre familles, un même mur, un seul plan',
        paras: [
          'Dans la cité-jardin, les pavillons se tiennent par l’épaule. On a son jardin, sa porte, son escalier, et pourtant la chambre des uns touche celle des autres. La brique pleine arrête l’insecte. Les saignées faites pour un câble, un tuyau ou une ancienne cheminée lui laissent parfois un couloir.',
          'Réunissez-vous dehors, devant les jardins, avec un croquis du groupe de maisons. Chacun y pointe la place de ses lits. Si deux croix se font face de part et d’autre d’un mur, commencez par là. **La visite des maisons mitoyennes peut se limiter à une chambre**, ce qui rassure ceux qui n’ont aucun bouton et ne souhaitent pas ouvrir toute leur maison.',
          'Avant le rendez-vous, chacun dégage le bas du mur commun sur un mètre. Une armoire pleine se décale de la largeur d’une main, pas davantage. Le technicien passe d’un pavillon à l’autre, note ce qu’il trouve et propose au bailleur un traitement des punaises de lit limité aux logements atteints. Les autres gardent une date de contrôle. Une fois l’affaire close, un joint autour du câble commun fermera le passage. Pensez-y ensemble : un trou rebouché d’un seul côté reste une cachette de l’autre.',
        ],
      },
      {
        t: 'S’organiser à l’échelle d’une cage d’escalier',
        paras: [
          'Un locataire seul obtient une réponse, douze locataires obtiennent un calendrier. Si une association ou une amicale existe dans votre résidence, passez par elle. Sinon, une feuille à remplir suffit, déposée chez une personne de confiance plutôt qu’affichée au mur : étage, date des premières piqûres, pièces touchées, téléphone.',
          'Demandez au bailleur trois choses précises. Une date de visite pour les logements signalés, une proposition de contrôle pour ceux qui les entourent, un compte rendu à la fin. **La présence de chacun le jour prévu fait la réussite de l’opération.** Notez aussi les horaires de travail de chacun, pour que personne ne perde une journée de salaire. Prévoyez un relais pour les absents : une voisine qui garde les clés, un fils qui se libère une heure.',
          'Entre-temps, ne laissez pas la rumeur s’installer. On désigne vite « la famille du troisième », et la famille du troisième cesse de répondre. Rappelez que la punaise de lit ne distingue pas un foyer soigneux d’un autre, et que le premier à parler rend service à tous. Après les deux passages, conservez les attestations ensemble. Si un cas reparaît six mois plus tard, on saura tout de suite s’il s’agit du même palier ou d’une arrivée nouvelle.',
        ],
      },
      {
        t: 'Le grand salon, ses banquettes et son tapis',
        paras: [
          'Des banquettes sur trois murs, des coussins longs, un tapis épais où l’on s’allonge après le repas. C’est la pièce où l’on reçoit, où les cousins s’endorment, où le grand-père fait sa sieste. Pour l’inspection, elle vaut donc une chambre à six places. On l’oublie parce qu’elle n’en porte pas le nom.',
          'Prenez un coussin à la fois. Regardez la fermeture à glissière, puis les quatre arêtes, enfin la face qui touche le mur. Reposez-le à la même place, dans le même sens. Les coffres sous les assises servent de réserve à couvertures : videz-les dans des sacs, lavez à 60 °C, laissez-les vides quelque temps. **Un coffre vide se contrôle d’un seul regard.** Côté dossier, vérifiez le tasseau vissé au mur, s’il y en a un.',
          'Le tapis n’est pas un lit, sauf quand on y dort. Roulez-en un bord, examinez l’envers et la frange côté banquette. Ne le battez pas à la fenêtre avant l’avis du technicien. Le froid traite l’épaisseur sans la mouiller et sans altérer les couleurs habituelles ; signalez néanmoins un tapis ancien ou teint à la main, un essai discret sera fait d’abord. Et pour recevoir pendant ces deux semaines, préférez les chaises de la cuisine. Personne ne s’en plaindra.',
        ],
      },
      {
        t: 'Un enfant fatigué en classe : ce que les nuits racontent',
        paras: [
          'Il bâille à neuf heures, s’énerve à onze, s’endort devant ses devoirs. L’enseignant évoque les écrans. L’enfant, lui, se réveille toutes les nuits pour se gratter et n’ose pas le dire. Avant de changer les règles du coucher, regardez son matelas. Une chambre atteinte vole du sommeil bien avant de laisser des traces évidentes.',
          'Parlez-lui avec des mots justes. Ce sont de petits insectes, ils ne transmettent pas de maladie connue, et des adultes s’en occupent. Évitez « on est envahis », qui l’empêcherait de fermer l’œil. **Confiez-lui une mission** : tenir le calendrier et dessiner un soleil après chaque nuit sans démangeaison. Le retour des soleils se voit, et il rassure aussi les parents.',
          'Faut-il en parler à l’école ? Deux phrases suffisent, si l’enfant est épuisé : il dort mal en ce moment, un traitement est prévu à telle date. Vous n’avez pas à en dire plus. À la maison, coupez ses ongles court et rafraîchissez la peau avec un linge humide ; un pharmacien ou un médecin conseillera une crème si les boutons s’infectent. Pour comparer ces marques avec d’autres affections, lisez [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference).',
        ],
      },
      {
        t: 'Budget serré : les gestes gratuits, dans le bon ordre',
        paras: [
          'Quand chaque dépense est comptée, les rayons antiparasitaires font mal : une bombe, puis une autre, un spray, une housse trop fine. Le total grimpe sans que rien ne change. Commencez par ce qui ne coûte presque rien. Une photo envoyée sur WhatsApp, une lettre au bailleur, un lit éloigné du mur, des draps rentrés sous le matelas.',
          'Ensuite, la lessive. Inutile de laver toute la maison ; seuls les textiles du lit et ceux qui traînent à proximité comptent. Groupez-les, lancez la machine aux heures creuses, à 60 °C. **Un sac-poubelle solide et fermé** remplace très bien une boîte de rangement. Un vieux drap blanc posé sur le matelas joue le rôle de révélateur, sans rien acheter ; notre page sur les [taches noires](/blog/taches-noires-draps-punaises-de-lit) vous aide à lire ce qu’il montre.',
          'Locataire, vous n’avez pas à avancer seul le prix d’un traitement : votre logement doit être exempt de nuisibles, c’est la loi du 6 juillet 1989. Le 0806 706 806 vous dit comment présenter la demande. Et si vous devez renouveler un meuble, attendez la fin du second passage. Le traitement des punaises de lit conserve en général la literie ; l’argent gardé servira plus tard à une bonne housse, qui protège le matelas et rend chaque trace visible.',
        ],
      },
      {
        t: 'Asthme, grossesse, allergies : adapter la méthode à la personne',
        paras: [
          'La question surgit dès le premier appel : « Ma fille est asthmatique, est-ce possible ? » Oui, à condition de le savoir avant. La cryogénie projette de la neige carbonique, sèche, à environ −78 °C, et la vapeur n’emploie que de l’eau chauffée. Ces deux techniques suffisent dans une chambre où l’infestation est récente et bien localisée.',
          'Aidez-nous à décider en décrivant la situation réelle. Qui dort où, quel traitement médical est suivi, à quelle heure se prend-il ? La personne concernée s’absente pendant l’intervention, puis revient dans une pièce aérée. **Le technicien indique l’heure de retour**, il ne la laisse pas deviner. Si un insecticide se révélait nécessaire dans une autre partie du logement, il vous en parlerait avant, avec le lieu exact et les précautions.',
          'Le vrai danger vient des essais improvisés. Fumigènes, poudres et mélanges trouvés en ligne irritent les bronches bien plus sûrement qu’ils n’atteignent les œufs. Avec une femme enceinte ou un nourrisson à la maison, abstenez-vous de toute pulvérisation. Lavez, aspirez, patientez. En cas de réaction forte aux piqûres, consultez un médecin sans attendre notre visite. Les solutions sans biocide sont expliquées dans [traiter sans insecticide](/blog/punaises-de-lit-sans-insecticide).',
        ],
      },
      {
        t: 'Vivante, morte ou vide : interpréter ce que l’on trouve entre deux passages',
        paras: [
          'Le traitement des punaises de lit se joue sur deux visites, et l’intervalle met les nerfs à l’épreuve. Trois jours après la première, un insecte apparaît au milieu du drap. La panique remonte. Regardez-le mieux : bouge-t-il ? Une punaise morte garde ses pattes repliées et sèche en quelques jours. Une dépouille vide, transparente, n’est qu’un ancien vêtement de larve. Ni l’une ni l’autre ne signifie que le traitement a échoué.',
          'Une petite larve vivante, en revanche, peut sortir d’un œuf resté à l’abri. C’est attendu : l’éclosion prend 7 à 15 jours, et **le second passage existe pour elle**. Relevez la date et l’endroit, prenez une photo, continuez à dormir là. Votre présence attire les dernières vers les zones traitées, alors qu’un départ les ferait chercher ailleurs.',
          'Que ne faut-il pas faire ? Nettoyer les plinthes à grande eau, déplacer le lit, ajouter une bombe. Chacun de ces gestes brouille le travail en cours. Tenez plutôt un relevé sur trois colonnes : vivant, mort, trace. S’il se vide à mesure que les jours passent, tout va bien. S’il se remplit, appelez avant la date prévue et lisez-nous vos trois colonnes : elles diront au technicien quelle pièce revoir en premier. Un article raconte le cas de [punaises trouvées mortes](/blog/punaises-de-lit-vincennes-punaises-mortes) et ce qu’il faut en penser.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Stains : six rendez-vous avec le calendrier pour en finir avec les punaises de lit',
    intro: 'Imaginons un pavillon de la cité-jardin : un père, trois enfants, une banquette au salon et une voisine mitoyenne qui se gratte aussi.',
    etapes: [
      { t: 'Le mot à la voisine', x: 'Une conversation par-dessus la haie, deux photos échangées. Les deux chambres se touchent : le père nous envoie les images des deux côtés du mur.' },
      { t: 'Deux devis, une demande', x: 'Chaque logement a le sien, gratuit. Les familles les adressent ensemble au bailleur avec les dates des piqûres.' },
      { t: 'Cinq soirs, cinq petites tâches', x: 'Lundi les draps, mardi les pyjamas, mercredi le coffre de la banquette, jeudi les jouets, vendredi le bas des murs. Le père n’y passe jamais plus d’une demi-heure.' },
      { t: 'Le matin des deux maisons', x: 'Le technicien inspecte une chambre puis sa jumelle. Froid sur les lits et la banquette, vapeur dans l’escalier. Il montre au père l’endroit où passait un vieux câble.' },
      { t: 'La seconde visite', x: 'Dix à quinze jours après, le relevé ne compte plus que deux larves. Ce passage, déjà compris dans le prix, vérifie et termine.' },
      { t: 'Le trou refermé', x: 'Le câble est jointoyé des deux côtés, les attestations sont classées. Chaque foyer garde un an de garantie sur ses pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement des punaises de lit à Stains ? Six réponses à obtenir',
    intro: 'Que le bailleur commande ou que vous régliez vous-même, vous ouvrez votre porte. Vous êtes en droit de savoir ce qui va s’y passer.',
    criteres: [
      { t: 'Le coût, sans astérisque', x: 'Le prix de départ, 290 € pour un T1, s’affiche et se confirme sur devis. Demandez que le total comprenne les deux visites.' },
      { t: 'Le nom de la méthode', x: 'Froid, vapeur, produit : faites-vous expliquer chaque étape avec des mots ordinaires. Un exterminateur qui maîtrise son sujet sait le raconter simplement.' },
      { t: 'La formation', x: 'Le **Certibiocide** est obligatoire pour employer des biocides professionnels. Il porte un nom et une date, vérifiez les deux.' },
      { t: 'L’attention aux personnes', x: 'Âge des enfants, santé, horaires : une société de désinsectisation doit noter ces éléments avant de fixer la date, pas les découvrir sur le palier.' },
      { t: 'La réaction en cas d’urgence', x: 'Demandez qui répond un dimanche soir et à quel tarif. Notre ligne fonctionne sept jours sur sept, sans majoration.' },
      { t: 'L’après', x: 'Garantie écrite d’un an, attestation, conseils adaptés à vos meubles. Une intervention réussie laisse un logement calme et un dossier complet.' },
    ],
  },
  faq: [
    { q: 'Que faire si ma voisine de la cité-jardin a des punaises de lit et pas moi ?', a: 'Vérifiez la pièce qui touche la sienne, sans attendre d’être piqué. Éclairez les coutures du matelas et le bas du mur commun, puis autour des câbles et des tuyaux qui le traversent. Rien trouvé ? Recommencez chaque semaine pendant un mois. Proposez-lui aussi de prévenir le bailleur ensemble, afin qu’un contrôle des deux logements soit prévu.' },
    { q: 'Les punaises de lit peuvent-elles se cacher dans un tapis ou un salon à banquettes ?', a: 'Oui, dès que l’on dort ou que l’on fait la sieste dans cette pièce. Elles se glissent dans les fermetures des coussins, les coffres et la bordure du tapis. Contrôlez chaque coussin sans le changer de place et videz les coffres dans des sacs. Le froid convient à ces textiles épais, car il ne les mouille pas.' },
    { q: 'Je trouve encore des punaises après le premier traitement : est-ce un échec ?', a: 'Non, pas à ce stade. Des larves peuvent naître jusqu’à 15 jours après la ponte, ce que le second passage prend en compte. Distinguez les insectes morts, les peaux vides et les individus qui bougent, puis notez les dates. Leur nombre doit décroître. Si vous constatez l’inverse, contactez-nous avant le rendez-vous prévu.' },
    { q: 'Le traitement par le froid convient-il à une personne asthmatique ?', a: 'Oui, c’est même la technique que nous privilégions dans ce cas, avec la vapeur sèche. La personne quitte la pièce durant l’intervention et y revient après aération, à l’heure indiquée par le technicien. Signalez l’asthme, l’âge et les médicaments dès l’appel. Évitez surtout les fumigènes du commerce, irritants pour les voies respiratoires.' },
    { q: 'Mon enfant peut-il transmettre des punaises de lit à ses camarades ?', a: 'Pas par contact : l’insecte ne vit pas sur la peau ni dans les cheveux, à la différence du pou. Il peut voyager dans un sac ou un duvet resté près du lit. Suspendez donc le cartable dans l’entrée et lavez les vêtements portés. L’enfant continue d’aller à l’école normalement, traitement en cours ou non.' },
    { q: 'Comment se préparer quand on élève seul ses enfants ?', a: 'Étalez les tâches sur cinq soirs au lieu de tout faire la veille. Un soir les draps, un autre les jouets, puis les coffres et le pourtour des lits. Demandez-nous la liste minimale : elle tient en quelques lignes. Le technicien déplace les lits avec vous et vous dit ce qui peut rester en place, dont la vaisselle et les livres.' },
  ],
}
export default plus
