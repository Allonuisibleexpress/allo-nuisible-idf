import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78642',
  signes: {
    titre: 'Punaises de lit à Verneuil-sur-Seine : passer sa chambre au tamis en six gestes',
    intro: 'Les étangs de la ville sont d’anciennes sablières. On y séparait le sable du gravier, du plus gros au plus fin. Pour lire un lit, procédez dans le même ordre, sans rien secouer.',
    items: [
      'Le gros grain d’abord : un insecte brun et plat de 5 à 7 mm, sans ailes pour voler. Dans un **pavillon du vallon**, commencez par la tête de lit et les vis qui la tiennent au cadre.',
      'Puis le grain moyen : des larves couleur paille, de 1,5 à 4,5 mm selon leur stade. Après un repas, un point rouge se devine à travers leur corps.',
      'Le grain fin demande de la patience : l’œuf, blanc, long d’un millimètre, collé dans une fente. Passez la lampe à plat sous les **lits superposés** ; de face, il se confond avec le bois.',
      'La poudre noire n’en est pas une. Elle forme de petits points secs sur les coutures, et s’étale comme de l’encre au contact d’un coton humide. Une poussière ordinaire, elle, s’en va.',
      'Des boutons alignés ou groupés au réveil invitent à ouvrir l’enquête. Ils ne la referment pas : un moustique ou une allergie laisse parfois des marques voisines.',
      'Au fond du tamis, il reste le foyer : une fente où se mêlent adultes, peaux vides, œufs et points noirs. Prenez la photo, remettez le matelas, ne balayez rien.',
    ],
  },
  chiffres: {
    titre: 'Verneuil-sur-Seine en chiffres : de grandes maisons, et des punaises de lit à chercher dans plus de chambres',
    intro: 'Une ville où l’on reste, où l’on a de la place, où les enfants occupent les étages. Le recensement dessine ce portrait vernolien. Il ne compte aucune infestation, mais il dit combien de portes il faudra ouvrir.',
    lignes: [
      { i: 'Logements de cinq pièces ou plus', v: '2 456, soit 36,6 %', x: 'Le format le plus courant de la ville. Plusieurs chambres à examiner, dont une sert parfois de débarras.' },
      { i: 'Maisons', v: '2 725, soit 38,3 %', x: 'Elles étaient 2 685 en 2012 : leur nombre bouge à peine. Un pavillon change de propriétaire bien plus qu’il ne s’en construit.' },
      { i: 'Appartements', v: '4 188, soit 58,8 %', x: 'Plus d’un logement sur deux, malgré l’image pavillonnaire. Derrière la cloison du lit, il y a donc parfois un autre lit.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '3 440, soit 51,3 %', x: 'Un foyer sur deux. Le matelas d’origine a peut-être changé, le sommier moins, la tête de lit presque pas.' },
      { i: 'Résidences principales bâties de 1971 à 1990', v: '2 713, soit 40,7 %', x: 'La grande vague de construction locale. Lambris de combles et placards intégrés de cette époque se regardent joint après joint.' },
      { i: 'Enfants de moins de 15 ans', v: '3 343, soit 20,5 % des habitants', x: 'Plus d’un Vernolien sur cinq. Cela fait des lits en hauteur, des tiroirs-lits et des sacs qui partent en colonie.' },
      { i: 'Logements HLM', v: '1 925, soit 28,7 % des ménages', x: 'Les locataires y vivent depuis 13,3 ans en moyenne. Le gardien connaît chaque palier : c’est lui qu’il faut prévenir tôt.' },
      { i: 'Familles monoparentales', v: '830, soit 12,4 %', x: 'On en comptait 632 en 2012. Un seul adulte pour vider les chambres : le plan de préparation doit tenir en deux soirées.' },
      { i: 'Hôtels et résidences de tourisme', v: '0', x: 'Aucun au 1er janvier 2026. Vos invités dorment donc sous votre toit, sur le lit que vous leur préparez.' },
    ],
    note: 'Chiffres de l’Insee : recensement 2023 pour la population et les logements, janvier 2026 pour le tourisme. Posséder une grande maison n’expose pas davantage, cela allonge la visite. Ce que l’on sait des ménages touchés en France figure dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, HLM, combles : le traitement des punaises de lit selon votre logement à Verneuil-sur-Seine',
    intro: 'Le même tamis ne convient pas à tous les sables. Voici six logements comme on en croise dans la commune, avec l’endroit qui retient l’insecte et le geste qui l’en sort.',
    lignes: [
      { l: 'Pavillon de cinq pièces près du vallon', risque: 'Chambres en enfilade sur le palier, chambre débarras', methode: '**Neige carbonique** sur chaque couchage occupé, contrôle des autres', preparer: 'Dégager l’accès à la chambre qui sert de réserve' },
      { l: 'Combles aménagés sous lambris', risque: 'Matelas au ras de la pente, joints de lambris', methode: '**Vapeur sèche** dans les joints, froid sur la literie', preparer: 'Descendre le linge propre, laisser le lit en place' },
      { l: 'Appartement familial avec lits superposés', risque: 'Montants creux, échelle, lattes des deux niveaux', methode: 'Froid de haut en bas, vis et embouts compris', preparer: 'Laver les deux literies, laisser le lit monté' },
      { l: 'Logement HLM le long de la RD 154', risque: 'Cloison mitoyenne, gaine, chambre voisine', methode: 'Vapeur en plinthe, vérification des logements autour', preparer: 'Prévenir le bailleur par écrit avant la visite' },
      { l: 'Séjour où l’on a installé un lit médicalisé', risque: 'Relève-buste, barrières, fauteuil de repos', methode: 'Méthode choisie avec l’occupant, sans produit sur le couchage', preparer: 'Donner les horaires de soins et le contact du loueur' },
      { l: 'Maison ancienne autour de l’église Saint-Martin', risque: 'Plancher à lames, escalier de bois, vieux placards', methode: 'Vapeur lame par lame, neige carbonique sur les tissus', preparer: 'Rouler les tapis sans les sortir de la pièce' },
    ],
    fin: 'Un studio ou un T1 coûte à partir de 290 € TTC, les deux passages compris. Pour une maison, nous établissons un devis gratuit, chambre par chambre, d’après vos photos. Notre page [prix d’un traitement](/tarifs/punaises-de-lit) montre comment il se construit.',
  },
  guide: {
    titre: 'Punaises de lit : sept situations vernoliennes à passer au crible',
    intro: 'Un crible ne juge pas, il sépare. D’un côté ce qui est utile, de l’autre ce qui fait perdre du temps, de l’argent ou un matelas en bon état. Sept histoires de maison à trier ensemble.',
    blocs: [
      {
        t: 'Attraper le suspect sans l’écraser : l’art de garder une preuve',
        paras: [
          'Il est six heures, quelque chose marche sur la taie, et le premier réflexe est de l’aplatir du pouce. Il ne reste qu’une trace impossible à nommer. Dans une ville bordée de champs, de forêt et de plans d’eau, bien des petites bêtes entrent par la fenêtre. Un spécimen entier règle la question ; une bouillie la complique.',
          'Gardez dans la table de nuit un verre, une carte postale et un rouleau d’adhésif transparent. Posez le verre sur l’insecte, glissez la carte, retournez l’ensemble. Vous pouvez aussi appliquer l’adhésif dessus, puis le replier sur lui-même : l’animal est immobilisé et reste lisible. **Photographiez-le à côté d’une pièce de monnaie**, de dessus puis de profil, en laissant l’appareil faire la mise au point. Une image nette vaut mieux que dix images de près et floues.',
          'Notez l’endroit exact : le mur, le drap, le bord de la fenêtre. Un insecte vert en forme d’écusson, trouvé sur un rideau en automne, n’a rien à voir avec votre lit. Un insecte brun, rond et plat, trouvé sous l’oreiller, justifie d’inspecter la literie dans la foulée. Conservez le ruban dans une enveloppe datée, au cas où un bailleur le demanderait. La fiche [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble) permet une première comparaison. Ensuite, envoyez-nous la photo : la réponse ne vous engage à rien.',
        ],
      },
      {
        t: 'Lits superposés : inspecter deux étages sans se cogner la tête',
        paras: [
          'Avec un habitant sur cinq âgé de moins de quinze ans, les chambres vernoliennes ont pris de la hauteur. Le lit superposé fait gagner de la place et multiplie les jonctions : échelle, barrière, tasseaux, tubes creux, embouts de plastique. Le parent change les draps du bas avec soin, ceux du haut à bout de bras, et ne voit jamais le dessous du second sommier.',
          'Allongez-vous donc à la place de l’enfant du bas. C’est le meilleur poste d’observation de la chambre. Éclairez les lattes au-dessus de vous, puis l’endroit où elles reposent sur le cadre. Montez ensuite, retirez le matelas supérieur et regardez le long de la barrière. **Si un seul enfant est piqué, vérifiez les deux couchages** : la peau de l’un peut réagir, celle de l’autre rester muette.',
          'Évitez de démonter le lit pour voir. Chaque montant couché dans le couloir promène ce qu’il contient, et le remontage du soir s’achève rarement dans la bonne humeur. Laissez-le debout, lavez les draps, les couettes et les pyjamas à 60 °C, videz le tiroir du dessous en rangeant son contenu dans des sacs fermés. Les peluches résistantes au froid peuvent passer au moins 72 heures à −20 °C. Racontez le traitement des punaises de lit avec des mots simples : un technicien viendra souffler du froid sur le lit, et il reviendra une seconde fois vérifier son travail. Les enfants retiennent surtout la neige.',
        ],
      },
      {
        t: 'La chambre que l’on n’ouvre plus dans une maison de cinq pièces',
        paras: [
          'Les enfants sont partis, la porte du fond reste close. On y a mis l’étendoir, le vélo d’appartement, trois valises et un lit qui sert à poser des choses. Quand une piqûre apparaît dans la chambre parentale, cette pièce n’entre pas dans la conversation. « Personne n’y dort. » C’est justement la phrase qui mérite d’être vérifiée.',
          'Reconstituez son année. Un cousin y a passé deux nuits à Pâques. Les valises du mois d’août y ont été posées ouvertes. Un matelas venu d’un studio d’étudiant s’y repose. **Une pièce sans dormeur peut être une pièce d’arrivée**, et un adulte supporte plusieurs mois de jeûne. Elle n’est donc pas à traiter d’office, mais elle doit être regardée le même jour que les autres.',
          'Rendez-la visitable. Dégagez un passage d’un mètre autour du lit, libérez les plinthes, suspendez ou fermez les valises. Ne transférez rien dans la chambre voisine : regroupez au milieu de la pièce, sur un drap clair. Et résistez à l’idée d’y dormir pour fuir votre propre lit. Changer de couchage déplace l’appât, donc le problème, et la maison compte alors deux chambres à traiter. Restez à votre place jusqu’à notre venue, dans des draps lavés chaud. Le devis distinguera les pièces traitées de celles qui sont seulement contrôlées ; dans un grand logement, cette ligne change la facture.',
        ],
      },
      {
        t: 'Un lit médicalisé dans le séjour : agir sans bousculer personne',
        paras: [
          'Après une opération ou avec l’âge, le lit descend au rez-de-chaussée. Le séjour devient chambre, un fauteuil s’installe à côté, les aides se succèdent. Si des piqûres apparaissent, la famille hésite : est-ce la peau, un médicament, un tissu ? Personne n’ose soulever la question, encore moins le matelas.',
          'Prévenez d’abord les personnes qui interviennent. L’infirmière ou l’auxiliaire de vie voit la peau de près et peut signaler l’évolution des marques au médecin. De votre côté, regardez le relève-buste, la jonction des barrières, l’envers du matelas et les plis du fauteuil. Faites-le pendant un transfert déjà prévu, pas au prix d’une manœuvre de plus. **Le confort de l’occupant fixe le rythme**, pas l’inverse.',
          'Si le lit est loué, avertissez le loueur avant toute intervention et avant tout retour. Ne laissez repartir ni matelas ni fauteuil sans l’avoir informé. Lorsque vous nous appelez, indiquez les heures de soins, l’appareillage branché, la possibilité ou non de passer dans une autre pièce. Nous choisirons la méthode avec vous, en privilégiant ce qui ne laisse aucun produit sur le couchage. Le second passage se cale dix à quinze jours plus tard, sur un créneau aussi calme que le premier. Un proche peut servir d’interlocuteur unique, avec un cahier posé sur la table : date, observation, prénom. Tous ceux qui entrent dans la pièce sauront où l’on en est.',
        ],
      },
      {
        t: 'Retour de camping : la tente, le duvet et le matelas gonflable',
        paras: [
          'Les pieds dans l’herbe, la tête sous la toile : le camping paraît le séjour le plus éloigné des punaises de lit. Le plein air n’est pas leur domaine, c’est exact. Le matériel, lui, a pu dormir une nuit dans un refuge, un dortoir, une chambre d’étape ou chez un ami, puis finir roulé en boule sous un lit vernolien.',
          'Ouvrez tout au garage ou dans l’entrée, le soir du retour plutôt qu’au printemps suivant. Étalez la tente, regardez les coins et le sac de rangement. Retournez le duvet, suivez la fermeture éclair, lisez l’étiquette : si elle autorise les 60 °C, lavez ; sinon, le congélateur à −20 °C pendant 72 heures au moins reste une possibilité quand la taille le permet. Le matelas gonflable se contrôle **autour de la valve et le long des soudures**.',
          'Rangez ensuite dans une caisse à couvercle, au garage, et non sous le sommier. Cette caisse aura une étiquette avec la date du retour. Quand un ami vous emprunte le duvet pour un festival, il revient par la même porte : vérification, lavage, caisse. Si vous découvrez une trace, laissez le matériel où il est et photographiez-la. N’étendez pas la toile dans la chambre pour qu’elle sèche. Un sac à dos de randonnée mérite le même examen, poche ventrale et bretelles comprises. Quant aux petites bêtes trouvées dans l’herbe collée au tapis de sol, elles appartiennent presque sûrement à une autre histoire.',
        ],
      },
      {
        t: 'Vos invités ont dormi chez vous : faut-il les prévenir ?',
        paras: [
          'Au début du dix-neuvième siècle, le château de Verneuil recevait une foule d’invités. La commune n’a toujours pas d’hôtel, et l’on continue de loger ses proches à la maison. Imaginons que vous découvriez un foyer dans le canapé-lit dix jours après leur départ. Le téléphone pèse soudain très lourd.',
          'Appelez quand même. Un message court suffit : « Nous avons trouvé des punaises de lit dans la chambre où vous avez dormi. Regardez vos valises et vos matelas, nous faisons traiter la maison. » Donnez les dates du séjour, joignez la photo, évitez les hypothèses sur l’origine. **Peut-être sont-elles venues avec eux, peut-être sont-elles reparties avec eux** : le savoir ne changera pas ce que chacun doit faire maintenant.',
          'Dites aussi ce qu’il est inutile d’entreprendre. Vos amis n’ont pas à jeter leurs bagages ni à vaporiser leur chambre. Une lessive à 60 °C, une lampe dans les coutures du sac, un contrôle hebdomadaire du lit pendant un mois : voilà une réponse proportionnée. S’ils trouvent un signe, une photo permettra de trancher. Le guide [retour d’hôtel ou de séjour](/blog/punaises-de-lit-hotel-que-faire) leur donnera la marche à suivre pour les bagages. De votre côté, attendez la fin du second passage pour rouvrir la chambre d’amis. La prochaine invitation pourra même s’accompagner d’un clin d’œil et de l’attestation, accrochée au-dessus du porte-manteau. L’embarras d’un appel dure cinq minutes ; celui d’un silence découvert plus tard s’invite à chaque repas de famille.',
        ],
      },
      {
        t: 'Donner, vendre ou jeter un meuble quand la maison a été touchée',
        paras: [
          'Une infestation donne envie de faire le vide. L’armoire part sur un site d’annonces, le sommier au trottoir, la commode chez un neveu. C’est humain, et c’est la manière la plus rapide de confier son problème à quelqu’un qui ne l’a pas demandé. Tant que le traitement des punaises de lit n’est pas achevé, second passage compris, la règle est simple : rien ne sort.',
          'Après le traitement, triez en trois tas. Ce qui a été traité et contrôlé peut rester ou être donné, en disant ce qui s’est passé et en montrant l’attestation. Ce qui est cassé ou trop usé sera emballé, fermé, **marqué « punaises de lit » en grosses lettres**, puis déposé selon les règles de la commune. Ce dont vous doutez attend, sous housse, le contrôle suivant.',
          'Ne vous précipitez pas pour racheter. Un sommier neuf livré avant la seconde visite prendrait la place de l’ancien au milieu d’une pièce encore surveillée. Dans une maison où l’on vit depuis plus de dix ans, le mobilier a une histoire, et il n’y a aucune raison qu’un insecte vous oblige à vous en séparer. Le traitement des punaises de lit se fait justement sur les meubles en place, par le froid et la vapeur ; notre page sur la [neige carbonique](/services/cryogenie-punaises-de-lit) en montre l’application. L’article [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas) vous aidera à trancher sans remords. Et si un acheteur vous demande pourquoi vous vendez, répondez avec franchise : la confiance se transporte plus facilement qu’une armoire.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Une maison de Verneuil-sur-Seine débarrassée des punaises de lit : le récit d’un exemple type',
    intro: 'Imaginons une famille dans un pavillon de cinq pièces. Le plus jeune, qui dort en haut des lits superposés, compte ses boutons au petit déjeuner. Ses parents soupçonnaient les moustiques des étangs.',
    etapes: [
      { t: 'Le premier tri', x: 'La mère s’allonge dans le lit du bas, lève la lampe et voit des points noirs entre deux lattes. La photo part au 07 68 07 72 19, sur WhatsApp.' },
      { t: 'Le devis', x: 'Gratuit et écrit, il sépare la chambre des enfants, à traiter, des deux autres chambres, à contrôler. La date convient à tous, un samedi, sans majoration.' },
      { t: 'La veille', x: 'Lessive à 60 °C, tiroir du lit vidé dans des sacs, passage libre autour des couchages. Le lit reste monté et la chambre débarras devient accessible.' },
      { t: 'Le premier passage', x: 'Neige carbonique sur les deux niveaux, embouts et échelle compris ; vapeur sèche en plinthe et dans les joints du lambris. Les autres pièces sont inspectées.' },
      { t: 'Le retour', x: 'Dix à quinze jours plus tard, le technicien reprend chaque latte. Il cherche les larves sorties des derniers œufs et traite de nouveau la chambre.' },
      { t: 'Le tamis vide', x: 'L’attestation rejoint le classeur de la maison et la garantie court un an. Pendant un mois, les enfants tiennent eux-mêmes la lampe du dimanche.' },
    ],
  },
  choisir: {
    titre: 'Quelle société de désinsectisation retenir à Verneuil-sur-Seine ? Le crible en six mailles',
    intro: 'Une annonce promet vite et bien. Faites-la passer à travers ces six mailles avant d’ouvrir votre porte ; ce qui reste au-dessus mérite votre appel, le nôtre comme celui d’un confrère.',
    criteres: [
      { t: 'La maille du regard', x: 'Une photo est demandée avant tout rendez-vous. Traiter une maison pour un insecte de jardin entré par la fenêtre n’aiderait personne.' },
      { t: 'La maille du prix', x: 'Un chiffre écrit avant la visite : **290 € TTC** pour un studio ou un T1 chez nous, et un devis gratuit qui nomme chaque chambre d’un pavillon.' },
      { t: 'La maille du métier', x: 'Le technicien qui applique un insecticide professionnel détient un **Certibiocide**. Un exterminateur sérieux le montre sans soupirer.' },
      { t: 'La maille de la méthode', x: 'On vous explique où ira le froid, où ira la vapeur et dans quel cas un insecticide viendrait compléter. Les mots restent simples, les pièces sont citées.' },
      { t: 'La maille du retour', x: 'La seconde visite est inscrite sur le devis, à dix ou quinze jours de la première, et n’ajoute rien à la somme annoncée.' },
      { t: 'La maille du papier', x: 'Une attestation datée et un an de garantie. En cas d’**urgence**, soirs et week-ends compris, le tarif reste celui qui a été écrit.' },
    ],
  },
  faq: [
    { q: 'Comment capturer une punaise de lit pour la faire identifier ?', a: 'Posez un verre dessus et glissez une carte, ou immobilisez-la dans un ruban adhésif transparent replié. Évitez de l’écraser : un corps entier se reconnaît bien mieux. Prenez deux photos, de dessus et de profil, avec une pièce de monnaie pour l’échelle. Notez l’endroit et la date, puis envoyez les images au 07 68 07 72 19. L’identification ne vous engage pas.' },
    { q: 'Faut-il démonter des lits superposés infestés ?', a: 'Non, laissez-les montés jusqu’au passage du technicien. Déplacer les montants risque de faire tomber des insectes dans le couloir ou dans une autre chambre. Lavez les deux literies à 60 °C et videz le tiroir du dessous dans des sacs fermés. Le traitement se fait de haut en bas, sur les lattes, l’échelle, la barrière et les embouts, puis se répète au second passage.' },
    { q: 'Une chambre fermée depuis des mois doit-elle être inspectée ?', a: 'Oui, dès que des punaises sont confirmées dans la maison. Un adulte peut rester plusieurs mois sans se nourrir, et une chambre inoccupée reçoit parfois des valises ou un vieux matelas. Libérez les abords du lit et les plinthes pour permettre le contrôle. Elle n’entrera au devis comme pièce à traiter que si des traces y sont relevées.' },
    { q: 'Un lit médicalisé loué peut-il être traité contre les punaises de lit ?', a: 'Cela se décide avec l’occupant, la famille et le loueur, qu’il faut informer avant toute action. Signalez les horaires de soins, les appareils branchés et les déplacements impossibles. Nous choisissons une méthode qui ne laisse pas de produit sur le couchage. Ne rendez pas le lit au loueur sans avoir mentionné la situation. Pour les lésions de la peau, demandez l’avis du médecin.' },
    { q: 'Une tente ou un duvet peut-il ramener des punaises de lit ?', a: 'C’est possible si le matériel a séjourné dans un dortoir ou une chambre infestée ; l’herbe d’un terrain n’est pas leur milieu. Ouvrez les sacs au garage, regardez les coutures et les fermetures, puis lavez le duvet à 60 °C si l’étiquette le permet. Rangez l’ensemble dans une caisse fermée, loin des chambres. Une trace noire suspecte se photographie avant tout nettoyage.' },
    { q: 'Peut-on donner un meuble après un traitement contre les punaises de lit ?', a: 'Oui, une fois les deux passages réalisés et le contrôle satisfaisant. Informez la personne qui le reçoit et montrez-lui l’attestation. Avant la fin du traitement, rien ne doit quitter le logement, même gratuitement. Un meuble hors d’usage se jette emballé et marqué, afin que personne ne le récupère. Les modalités de dépôt sont à demander à la commune.' },
  ],
}
export default plus
