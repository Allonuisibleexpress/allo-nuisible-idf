import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95268',
  signes: {
    titre: 'Garges-lès-Gonesse : lire les traces de punaises de lit avant qu’elles ne se multiplient',
    intro: 'Rien ne ressemble plus à une punaise de lit qu’un pépin, une miette ou un petit coléoptère. Comparez ce que vous avez trouvé avec ces six photos, puis allez voir à l’endroit indiqué pour chaque type de logement gargeois.',
    items: [
      'Corps rouille, six pattes, pas d’ailes utiles : l’adulte mesure de 5 à 7 mm et se déplace en marchant. À la **Dame Blanche**, regardez derrière la plinthe électrique ou le cache de l’antenne, près de la tête du lit.',
      'Elles franchissent cinq stades et laissent une peau à chacun. Ces enveloppes vides, légères comme une pelure d’oignon, s’accumulent dans le fond du tiroir placé sous le lit.',
      'Ils mesurent un millimètre et tiennent même quand on souffle dessus. Dans un pavillon de la **Lutèce**, contrôlez les moulures basses et l’intérieur des vieilles serrures de chambre.',
      'Un semis brun foncé sur la toile du sommier, plus dense vers l’oreiller. Sur un mur peint, la tache reste en surface et laisse une auréole quand on la mouille.',
      'Une jambe piquée, l’autre non : la couverture explique tout. Notez l’heure à laquelle les boutons apparaissent ; ceux du matin intéressent davantage l’enquête que ceux du soir.',
      'Le foyer réunit toutes les générations au même endroit. Dans une barre, il se trouve près d’un dormeur et non dans la cage d’escalier, même si la rumeur dit l’inverse.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Garges : le logement gargeois passé au crible, en neuf données',
    intro: 'Peu de studios, des familles, des baux qui durent, des immeubles d’après-guerre et quelques rues centenaires. L’Insee dresse ce portrait sans jamais parler d’insectes ; à nous d’en tirer des conseils pratiques.',
    lignes: [
      { i: 'Construits de 1971 à 1990', v: '5 204, soit 37,3 %', x: 'La tranche la plus représentée, devant celle de 1946 à 1970. Doublages de cloison et gaines verticales y créent des vides que l’on ne soupçonne pas depuis la chambre.' },
      { i: 'Construits de 1919 à 1945', v: '766, soit 5,5 %', x: 'De petites maisons où le bois a travaillé. Un jour entre deux lames suffit à loger un insecte plat.' },
      { i: 'Installés depuis dix ans et plus', v: '7 757 ménages, soit 55,4 %', x: 'Ces foyers totalisent 22 636 personnes. L’enfant né à l’arrivée est devenu un adolescent, et son lit a changé trois fois.' },
      { i: 'Quatre-pièces', v: '3 977, soit 28,4 %', x: 'Trois chambres et un séjour : l’inspection demande un ordre, sinon on repasse deux fois au même endroit et jamais dans l’angle qui compte.' },
      { i: 'Couples avec enfants', v: '5 152 ménages, soit 36,5 %', x: 'Un parent peut tenir la lampe pendant que l’autre occupe les petits. À deux, la fouille d’une chambre prend un quart d’heure.' },
      { i: 'Familles monoparentales', v: '2 864 ménages, contre 2 140 en 2012', x: 'Leur part atteint 20,3 %. Dites-le-nous : on peut étaler la préparation du linge sur plusieurs soirs sans perdre en efficacité.' },
      { i: 'Appartements', v: '11 862, soit 81,0 % du parc', x: 'Quatre logements sur cinq ont un plafond qui est le sol de quelqu’un. La question « et au-dessus ? » fait partie de toute visite.' },
      { i: 'Propriétaires', v: '4 292 ménages, soit 30,6 %', x: 'En copropriété, ils règlent le traitement de leur lot et peuvent demander au syndic d’informer l’escalier.' },
      { i: 'Logements vacants', v: '570', x: 'Chiffre modeste. Quand un appartement se libère, le contrôler avant la remise des clés profite à celui qui arrive comme à ceux qui l’entourent.' },
    ],
    note: 'Origine des données : recensement 2023 de l’Insee pour la commune. L’institut ne comptait aucun hôtel à Garges au 1er janvier 2026. Pour les études nationales sur l’insecte, reportez-vous au [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit selon votre adresse à Garges ?',
    intro: 'Une barre des années 1960 et un pavillon vendu par lots vers 1910 n’ont ni les mêmes fentes ni le même voisinage. Le tableau suivant part du bâtiment, puis va vers le lit.',
    lignes: [
      { l: 'Quatre-pièces à la Dame Blanche', risque: 'Doublage de cloison, prises dos à dos, trois chambres', methode: 'Protocole **mixte**, pourtour des prises compris', preparer: 'Repérer les prises situées derrière les lits' },
      { l: 'Appartement de la Muette', risque: 'Chambre d’enfants, placard du couloir', methode: '**Froid** sur la literie, vapeur au pied des murs', preparer: 'Vider le sol du placard, pas les étagères hautes' },
      { l: 'Pavillon de Carnot ou de la Croix Buard', risque: 'Plancher qui bouge, porte ancienne, soupente', methode: '**Vapeur sèche** dans les jours du bois', preparer: 'Rendre la soupente accessible, chien et chat dans une autre pièce' },
      { l: 'Maison partagée entre deux générations', risque: 'Deux chambres parentales, fauteuil, literie prêtée', methode: 'Les deux étages dans la même visite', preparer: 'Lister qui dort où, y compris le week-end' },
      { l: 'Logement au-dessus des commerces du centre', risque: 'Gaines communes, faux plafond de l’entrée', methode: 'Traitement de la chambre, contrôle des mitoyens', preparer: 'Prévenir syndic et bailleur par le même courriel' },
      { l: 'Premier studio d’un jeune actif', risque: 'Clic-clac, tapis, meuble télé bas', methode: '**Cryogénie**, à partir du couchage', preparer: 'Déplier le clic-clac et le laisser ouvert' },
    ],
    fin: 'Le vôtre combine deux cas ? C’est courant dans une ville où l’on a agrandi, divisé, transmis. Envoyez deux photos, l’une du lit, l’autre de la pièce entière, et recevez un devis gratuit. Les tarifs sont expliqués [sur la page des prix](/tarifs/punaises-de-lit). Et si vous hésitez encore sur l’insecte lui-même, comparez-le à notre fiche [acariens ou punaises de lit](/blog/acariens-ou-punaises-de-lit).',
  },
  guide: {
    titre: 'Garges sans punaises de lit : huit situations de tous les jours, huit réponses',
    intro: 'Pas de théorie, des scènes : un adolescent, une vieille porte, un parent hébergé, un paquet qui arrive. Piochez celle qui vous concerne.',
    blocs: [
      { t: 'Derrière la prise électrique : la petite porte que personne ne surveille', paras: [
        'Dans un immeuble, deux chambres voisines peuvent avoir leurs prises posées dos à dos, dans la même cloison. Entre les deux boîtiers, un vide de quelques centimètres, sec, sombre, à hauteur de matelas. L’insecte ne traverse pas le béton ; il emprunte cette découpe faite pour un câble.',
        'Ne démontez rien vous-même : le courant est là. Contentez-vous d’éclairer le pourtour du cache et de chercher des points noirs sur le papier peint, juste sous la prise. Une multiprise posée sur la moquette, sous le lit, mérite aussi un regard. Débranchez-la, retournez-la, observez les trous de fixation.',
        'Surtout, n’injectez aucun produit dans un boîtier. Un aérosol y présente un danger électrique et pousse les insectes de l’autre côté. Le jour de la visite, montrez l’endroit au technicien : il décidera, courant coupé, s’il faut aller voir derrière et avec quel outil. Si votre voisin se plaint lui aussi, la date commune prend tout son sens : **une cloison a deux faces**, et ne s’occuper que de l’une laisse le travail à moitié fait. Notre liste des [cachettes habituelles](/blog/ou-se-cachent-les-punaises-de-lit) vous aidera à compléter le repérage.',
      ] },
      { t: 'Il a quinze ans et sa porte reste fermée', paras: [
        'Garges compte **6 263** habitants de 15 à 24 ans. L’un d’eux vit peut-être chez vous, derrière un poster et une pile de vêtements dont le statut, propre ou sale, reste incertain. Il a remarqué des boutons et n’a rien dit, parce qu’il pense que cela passera ou que l’on va fouiller ses affaires.',
        'Présentez la chose autrement. Donnez-lui la lampe, montrez-lui une photo de l’insecte et laissez-le chercher seul dans son lit, porte fermée s’il le souhaite. Un adolescent qui mène l’enquête la mène bien. S’il trouve, il envoie l’image ; s’il ne trouve rien, il recommence le dimanche suivant. Vous n’entrez que s’il vous appelle, et il appellera plus vite s’il sait que personne ne commentera l’état de ses chaussettes.',
        'Le linge au sol est le seul point à négocier. Contre un sommier, il forme une passerelle et une cachette. Un grand bac à couvercle, posé loin du lit, règle la question sans leçon de rangement. Le casque audio, la manette, le sac de sport se contrôlent d’un coup d’œil aux coutures. Expliquez-lui aussi que ces insectes ne transmettent **aucune maladie connue**, selon l’Anses : l’inquiétude des adolescents se cache mieux encore que les punaises.',
      ] },
      { t: 'Un pavillon de 1910 : écouter les portes et les planchers', paras: [
        'La Lutèce, la Croix Buard et Carnot sont nées entre 1910 et 1913. Depuis, les familles se sont succédé ; l’une a pu ajouter une pièce, l’autre refaire un sol ou poser un lambris. La maison est devenue un mille-feuille. Sous le revêtement que vous voyez, il y en a un autre, et entre les deux un espace que l’air connaît.',
        'Commencez par ce qui grince. Une lame qui bouge s’est écartée de sa voisine ; une porte qui frotte a perdu l’ajustement de ses gonds. Ces petits jeux du bois n’attirent pas la punaise, mais lui conviennent. Dans la chambre piquée, faites le tour à genoux, un mètre à la fois, lampe au ras du sol.',
        'Gardez en tête la règle de distance : le dormeur attire, le reste n’est qu’abri. Un grenier vide de lits a peu de chances d’être un foyer, tandis que la soupente où dort l’aîné en a davantage. La vapeur sèche convient à ces matériaux, car elle chauffe la fente sans la tremper. Après le second passage, un menuisier peut refixer les lames, et la maison y gagne sur deux tableaux : **moins de grincements, moins de cachettes**.',
      ] },
      { t: 'Votre père vient vivre avec vous : accueillir sa chambre entière', paras: [
        'Il quitte son logement, il apporte son lit, son fauteuil et la commode de sa mère. Dans cette commode, il y a quarante ans de vie. Refuser ces meubles serait cruel ; les installer sans les regarder serait imprudent. La réunion de deux foyers est un déménagement à part entière, même quand il ne s’agit que de trois rues.',
        'Passez une heure dans sa chambre avant le transport, à la lumière du jour. Défaites le lit avec lui, commentez ce que vous voyez, demandez depuis quand il dort dans le fauteuil. Les personnes âgées ne se plaignent pas toujours de démangeaisons, ou les attribuent à un médicament. Le tissu parle à leur place : une couture mouchetée se remarque sur un matelas clair.',
        'Si tout va bien, chargez les meubles directement, sans étape dans un garage. S’il y a un doute, **traitez d’abord, déménagez ensuite**. Deux semaines de patience coûtent moins qu’une maison où dorment désormais trois générations. Une fois installé, placez son lit de façon à pouvoir en faire le tour ; vous changerez les draps plus facilement et vous verrez les quatre côtés. Pensez à la lampe de chevet : posée du bon côté, elle éclaire la couture à surveiller sans qu’il ait à se baisser. Un cas proche est raconté dans notre article sur une [personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
      ] },
      { t: 'Bouche à oreille : trier les remèdes qui circulent dans l’escalier', paras: [
        'Le voisin du second jure par la lavande, celle du cinquième par la poudre blanche, un cousin a vu une vidéo avec un sèche-cheveux. Chacun veut aider. Le résultat, c’est une chambre où l’on a essayé quatre choses en dix jours et où l’on ne sait plus ce que l’on regarde.',
        'Les odeurs dérangent les dormeurs, pas une colonie installée. Le sèche-cheveux souffle les larves plus loin qu’il ne les chauffe. Quant aux poudres, elles finissent dans l’air que les enfants respirent quand on les répand à la main ; leur intérêt et leurs limites sont décrits dans notre page sur la [terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit). Les fumigènes, eux, vident la boîte et remplissent les pièces voisines.',
        'Que garder ? Le lavage à 60 °C, le congélateur à −20 °C pour les petits objets, l’aspirateur sur une grappe visible à condition de jeter aussitôt le sac dans une poche fermée, et la photo. Ces quatre gestes n’abîment rien et préparent un vrai **traitement des punaises de lit**. Le reste coûte du temps, et le temps joue en faveur des œufs, qui éclosent au bout de 7 à 15 jours.',
      ] },
      { t: 'Un colis, un tapis roulé, un carton de livraison : que craindre vraiment ?', paras: [
        'Le livreur dépose le paquet dans l’entrée, un enfant court l’ouvrir sur son lit. Le carton neuf d’un magasin ne présente guère de raison de s’alarmer. Celui qui vient d’un particulier, avec du ruban adhésif marron et une odeur de cave, demande une minute d’attention.',
        'Tout dépend de l’endroit où l’objet a dormi. Une console de jeux posée depuis trois ans sous un lit, un tapis de chambre, un réveil lumineux, un cadre accroché au-dessus d’un oreiller : voilà les candidats. Ouvrez-les sur le sol de la cuisine, au-dessus d’un drap blanc. Regardez les vis en creux, les pieds en caoutchouc, l’envers des étiquettes.',
        'Pliez ensuite le carton et descendez-le le soir même au local de tri. Empilé dans une chambre « parce qu’il peut servir », il offre une série de rainures parfaitement calibrées. Les punaises ne mangent pas le papier, elles apprécient ses plis. Et si le colis contient un matelas compressé tout neuf, attendez pour le dérouler que l’ancien soit parti ou contrôlé : poser le propre sur le douteux annule l’achat.',
      ] },
      { t: 'Être propriétaire de son lot dans un grand ensemble : à qui revient quoi ?', paras: [
        'La Dame Blanche mêle location et propriété. Deux voisins de palier peuvent donc avoir, pour le même insecte, des démarches différentes : l’un écrit à son bailleur, l’autre règle lui-même le traitement de son appartement. Cette différence retarde les choses quand personne ne l’explique.',
        'Propriétaire occupant, vous choisissez l’entreprise et la date. Prévenez tout de même le syndic, par écrit, en indiquant le numéro du lot et la pièce touchée. Il n’a pas à payer votre chambre, mais il peut transmettre l’information, ouvrir une gaine commune, proposer un contrôle aux logements voisins. Un courriel de six lignes suffit, avec la date du passage et une phrase sur la méthode employée, pour que les voisins sachent à quoi s’attendre dans l’escalier ce jour-là.',
        'Vous louez votre bien à quelqu’un ? Le rôle s’inverse. Depuis la loi du 6 juillet 1989, article 6, vous devez au locataire un logement exempt de nuisibles. Répondez vite, commandez la visite, conservez l’**attestation** avec le bail. Un propriétaire réactif garde un locataire confiant et un appartement en état. La question de la preuve et des frais se pose bien moins quand la première photo a reçu une réponse claire.',
      ] },
      { t: 'Vacances au pays : l’aller, les cadeaux, le retour à une heure du matin', paras: [
        'Trois semaines d’absence, dix nuits chez une tante, le reste chez des cousins, puis un avion en retard. On rentre à Garges épuisés, on pousse les valises dans la chambre et l’on s’endort dessus, ou presque. Personne ne vous le reprochera. Prévoyez seulement cette fatigue avant de partir.',
        'La veille du départ, videz un coin de la salle de bains et laissez-y un rouleau de sacs. Au retour, à une heure du matin, vous n’aurez qu’un geste à faire : tout déposer là, fermer la porte, dormir. Le tri attendra le réveil. Les vêtements passent en machine à 60 °C quand ils le supportent ; les cadeaux en tissu brodé peuvent séjourner au congélateur.',
        'Examinez les valises souples près des roulettes et sous la doublure décousue. Rangez-les ailleurs que sous un lit : en haut d’une armoire, dans une housse, elles cessent d’être une maison secondaire. Prévoyez aussi un sac pour les chaussures et la trousse de toilette, qui n’ont rien à faire sur une couette. Et si la tante vous appelle un mois plus tard parce qu’elle a trouvé quelque chose, remerciez-la. Son appel vous donne **un mois d’avance** sur l’insecte.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Comment se déroule un traitement des punaises de lit à Garges, de l’appel à l’attestation',
    intro: 'Situation type : deux familles d’un même palier de la Muette, un bailleur, deux chambres touchées de part et d’autre d’une cloison.',
    etapes: [
      { t: 'Deux photos pour une même date', x: 'Chaque famille envoie son image. Nous comparons les pièces et vérifions si les lits se font face de chaque côté du mur.' },
      { t: 'Un bailleur informé une fois', x: 'Un seul message, deux numéros de logement. Le devis, gratuit, distingue ce qui sera traité et ce qui sera seulement contrôlé.' },
      { t: 'Les gestes d’avant', x: 'Literie à 60 °C, sacs fermés, meubles laissés à leur place. Les deux familles s’accordent pour ne rien se prêter pendant ces quelques jours.' },
      { t: 'La visite groupée', x: 'Les deux chambres dans la même matinée : lits au froid, plinthes et pourtour des prises à la vapeur, insecticide en dernier choix.' },
      { t: 'La surveillance croisée', x: 'Chacun note ce qu’il voit sur un drap clair. Une piqûre isolée avant le retour du technicien n’est pas un échec, c’est une information.' },
      { t: 'La clôture', x: 'Second passage 10 à 15 jours après, deux attestations, deux garanties d’un an. Le bailleur classe un dossier au lieu d’en ouvrir trois.' },
    ],
  },
  choisir: {
    titre: 'Avant de signer à Garges : six vérifications sur l’entreprise anti-punaises de lit',
    intro: 'Le certificat, le calendrier, le papier : trois minutes pour chacun. Avant de confier un traitement des punaises de lit, voici de quoi juger n’importe quelle société de désinsectisation sur des faits.',
    criteres: [
      { t: 'Le premier échange', x: 'On vous questionne sur le lit, l’étage, les voisins, les enfants en bas âge. Un interlocuteur qui n’écoute pas chiffrera à côté.' },
      { t: 'Le montant annoncé', x: 'Vous le recevez par écrit avant la visite. À partir de **290 € TTC** pour un studio ou un T1 ; un quatre-pièces fait l’objet d’un devis.' },
      { t: 'La formation du technicien', x: 'Le **Certibiocide** est exigé pour manier un insecticide professionnel. Demandez le document, un exterminateur sérieux l’a sur lui ou peut vous l’envoyer.' },
      { t: 'Le choix de l’outil', x: 'Froid pour le tissu, vapeur pour le bois et les joints, produit en complément. Exigez une phrase d’explication pour chaque pièce.' },
      { t: 'Le retour programmé', x: 'Deux passages compris dans le devis, espacés de 10 à 15 jours. La seconde date se fixe en même temps que la première.' },
      { t: 'La suite', x: 'Garantie d’un an, attestation datée, numéro qui répond sept jours sur sept, soirs compris, y compris si une **urgence** survient un dimanche.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit passent-elles par les prises électriques ?', a: 'Elles peuvent emprunter le vide qui entoure un boîtier électrique, surtout quand deux prises se tournent le dos dans une même cloison. Elles ne vivent pas du courant et n’abîment pas les fils. Ne pulvérisez rien dans une prise. Signalez l’endroit au technicien, qui l’inspectera hors tension.' },
    { q: 'Un locataire peut-il refuser de laisser entrer le technicien ?', a: 'En pratique, un refus bloque le contrôle de l’étage, d’où l’importance d’expliquer la visite à l’avance. Personne ne peut forcer une porte sans cadre légal. Le bailleur doit écrire, proposer plusieurs créneaux et préciser la méthode. Un voisin de confiance convainc parfois mieux qu’une lettre officielle.' },
    { q: 'Peut-on repeindre une chambre où il y a eu des punaises de lit ?', a: 'Oui, mais après le second passage et quelques semaines sans trace. Peindre plus tôt recouvre les indices et scelle des fentes qui n’ont pas fini d’être surveillées. Profitez ensuite des travaux pour reboucher les trous de cheville, refixer les plinthes et choisir un mur clair, sur lequel la moindre tache se verra.' },
    { q: 'Les punaises de lit s’installent-elles dans une poussette ?', a: 'C’est possible si elle passe ses nuits contre un lit, mais ce n’est pas leur endroit préféré. Retirez la housse et lavez-la à 60 °C si l’étiquette l’autorise. Regardez les plis du siège et les articulations. Rangez-la dans l’entrée, dépliée, plutôt que dans la chambre. Même règle pour le siège-auto qui monte dormir à l’étage : contrôlez-le avant chaque nuit passée ailleurs.' },
    { q: 'Pourquoi les piqûres continuent-elles quelques jours après le premier passage ?', a: 'Des œufs peuvent éclore après la visite, et les jeunes larves cherchent aussitôt à se nourrir. C’est prévu : le second passage, 10 à 15 jours plus tard, les vise. Continuez à dormir dans votre lit, notez les dates et n’ajoutez aucun produit, qui les disperserait avant notre retour.' },
    { q: 'Faut-il se débarrasser du tapis ou de la moquette ?', a: 'Pas d’office. Une moquette se contrôle surtout sur son pourtour, là où elle passe sous la plinthe, et se traite à la vapeur sèche. Un tapis se relève et s’examine sur ses bords. Remplacez-les pour leur usure si vous le souhaitez, mais seulement quand la chambre est redevenue saine.' },
  ],
}
export default plus
