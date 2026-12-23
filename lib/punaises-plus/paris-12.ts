import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75112',
  signes: {
    titre: 'Paris 12e : reconnaître la présence de punaises de lit, du fauteuil restauré au lit d’enfant',
    intro: 'Dans le 12e, le mobilier a une histoire et les appartements aussi. Avant d’accuser l’un ou l’autre, prenez dix minutes au calme : une lampe, un carton fin, un téléphone pour les photos.',
    items: [
      'On la prend pour une lentille écrasée, jusqu’à ce qu’elle avance. Sous un fauteuil garni du **faubourg Saint-Antoine**, elle se tient dans la toile noire qui ferme l’assise.',
      'Cinq mues la séparent de l’âge adulte et chacune exige un repas. Une peau vide couleur paille, dans la rainure d’un lit à barreaux, trahit donc un dormeur déjà piqué.',
      'Longs d’un millimètre, blanc nacré, posés debout et serrés. Vérifiez les perforations d’une crémaillère de lit réglable et le revers de l’étiquette du matelas.',
      'Elles pénètrent le tissu comme de l’encre, alors qu’un grain de poussière se souffle. Dans une **résidence de Bercy**, éclairez le joint entre la plinthe et le sol stratifié.',
      'Trois boutons en ligne ne suffisent pas à conclure, un bras indemne non plus. Croisez avec une recherche dans le lit et, si la peau gonfle, demandez un avis médical.',
      'Un amas de coques vides, de points sombres et d’insectes immobiles. Vous le découvrez sous une latte ? Refermez doucement, sortez de la pièce et envoyez-nous l’image.',
    ],
  },
  chiffres: {
    titre: 'Les punaises de lit et le 12e arrondissement : dix chiffres de l’Insee à lire en habitant',
    intro: 'Paris 12e se situe à mi-chemin entre l’arrondissement de passage et le quartier où l’on vieillit. Les deux vies ont leurs points faibles. Voici, données à l’appui, où se posent les bonnes questions.',
    lignes: [
      { i: 'Ménages installés depuis dix ans ou plus', v: '33 378, soit 45,5 %', x: 'Une chambre qui n’a pas changé depuis dix ans contient des recoins oubliés. Tirez l’armoire une fois par an, au printemps.' },
      { i: 'Locataires en HLM', v: '15 371 ménages, soit 21,0 %', x: 'Un interlocuteur unique pour plusieurs cages d’escalier : demandez-lui un numéro de dossier dès le premier message.' },
      { i: 'Immeubles achevés de 1971 à 1990', v: '18 641 logements, soit 25,5 %', x: 'La période la plus représentée. Cloisons creuses, doubles plafonds de salle de bains et trappes de visite entrent dans le contrôle.' },
      { i: 'Immeubles d’avant 1919', v: '16 429 logements, soit 22,5 %', x: 'Près d’un logement sur quatre garde des sols et des boiseries que l’on traite sans eau, joint après joint.' },
      { i: 'Femmes vivant seules', v: '22 434, soit 30,6 % des ménages', x: 'Bouger un sommier seule n’est pas nécessaire : envoyez la photo, le technicien s’occupera du poids.' },
      { i: 'Habitants de 80 ans ou plus', v: '8 225, soit 6,0 %', x: 'Une peau âgée réagit peu. C’est l’aidant, au moment de refaire le lit, qui verra le premier point noir.' },
      { i: 'Familles monoparentales', v: '6 544, soit 8,9 %', x: 'Deux foyers pour un même sac d’enfant. L’information doit voyager aussi vite que lui.' },
      { i: 'Hôtels', v: '77 établissements, 5 640 chambres', x: 'Une chambre voisine contrôlée à temps évite d’immobiliser tout un couloir.' },
      { i: 'Résidences de tourisme et assimilées', v: '8 établissements, 1 714 places', x: 'Des séjours d’une semaine ou davantage : le ménage quotidien, qui repère les traces, n’y passe pas toujours.' },
      { i: 'Logements vacants', v: '7 040, contre 4 935 en 2012', x: 'Avant de rouvrir un appartement hérité, inspectez la chambre, puis seulement ensuite triez les armoires.' },
    ],
    note: 'Chiffres Insee : recensement 2023 pour l’habitat et la population, 1er janvier 2026 pour le tourisme. Ils disent comment on loge dans le 12e et rien de plus. La fréquence nationale des infestations figure dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit : quel traitement choisir selon votre logement du 12e',
    intro: 'Un lit de coin, un fauteuil Louis-Philippe, une chambre prêtée à une étudiante : chaque situation a son point sensible. Ce tableau vous aide à préparer l’échange avec notre technicien.',
    lignes: [
      { l: 'Appartement d’artisan près d’Aligre', risque: 'Fauteuils garnis, lit en bois assemblé, lambris', methode: '**Vapeur sèche** sur les assemblages, froid sur les garnitures', preparer: 'Signaler les vernis fragiles et les pièces de valeur' },
      { l: 'Résidence de Bercy avec gaine commune', risque: 'Trappe de visite, dressing intégré, tête de lit capitonnée', methode: '**Cryogénie**, puis insecticide ciblé dans la gaine si besoin', preparer: 'Prévenir le syndic, libérer l’accès à la trappe' },
      { l: 'Chambre au dernier étage, avenue Daumesnil', risque: 'Lit une place, couloir partagé, radiateur électrique', methode: 'Froid sur le couchage, vapeur jusqu’au seuil', preparer: 'Sortir les livres du dessous de lit, un par un' },
      { l: 'Trois-pièces en location sociale, Bel-Air', risque: 'Lits d’enfants, canapé d’angle, coffre à couettes', methode: 'Protocole **mixte** dans les pièces atteintes', preparer: 'Obtenir l’accord du bailleur, trier les couettes' },
      { l: 'Meublé touristique vers la gare de Lyon', risque: 'Lit escamotable, valises des voyageurs, rideaux occultants', methode: 'Neige carbonique, contrôle du mécanisme du lit', preparer: 'Interrompre la location et conserver les draps en sac' },
      { l: 'Logement d’un proche âgé, Picpus', risque: 'Lit médicalisé, fauteuil releveur, chevet', methode: 'Méthodes à sec, rythme adapté à la personne', preparer: 'Donner les horaires des soins et des aides' },
    ],
    fin: 'Nos prix commencent à 290 € TTC pour un studio ou un T1, avec les deux passages compris : c’est le traitement des punaises de lit dans sa forme la plus courante. Pour une surface plus grande, un établissement ou un mobilier délicat, le devis est gratuit et arrive avant nous. Tout est expliqué sur la page des [tarifs du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Sept situations du 12e où les punaises de lit se jouent de nous, et comment les devancer',
    intro: 'Un fauteuil à restaurer, une nourrice partagée, un appartement échangé pour l’été. Rien de grave dans tout cela, à condition de savoir à quel moment ouvrir l’œil.',
    blocs: [
      {
        t: 'Un fauteuil chez le tapissier : dans quel sens va le risque ?',
        paras: [
          'Le quartier du meuble a laissé des traces, et l’on y confie encore une bergère à une main experte. La question se pose dans les deux sens. Le siège apporte peut-être un occupant à l’atelier ; l’atelier, où patientent d’autres fauteuils, peut vous en rendre un. Un artisan dégarnit, observe et vous dira ce qu’il a vu, pour peu que vous lui posiez la question.',
          'Avant le dépôt, retournez le siège sur une couverture claire. Décousez dix centimètres de la toile de fond et regardez entre les sangles. Le crin et les ressorts n’attirent pas l’insecte, il s’y abrite parce que **quelqu’un s’assoupit au-dessus**. Un fauteuil d’entrée, où l’on pose son chapeau, court bien moins de risques que celui de la télévision.',
          'Si vous trouvez des traces, n’envoyez rien à l’atelier et ne changez pas le tissu : une étoffe neuve cousue sur une garniture infestée enferme le problème. Le froid se travaille par l’extérieur et par le dessous, la vapeur se réserve aux bois qui la supportent. Montrez-nous la pièce en photo, dessus, dessous, côté, avec une précision sur le vernis. Le tapissier intervient ensuite, sur un siège contrôlé.',
        ],
      },
      {
        t: 'Garde partagée : le lit parapluie qui fait la navette',
        paras: [
          'Deux familles, une nourrice, une semaine chez l’un, une semaine chez l’autre. Le lit pliant, le tapis d’éveil et le sac à langer traversent l’avenue Daumesnil chaque dimanche soir. L’organisation est maligne. Elle fait aussi circuler, dans une housse de nylon, tout ce qui a dormi près du bébé.',
          'Le plus simple consiste à doubler le matériel de couchage : un lit par adresse, et seul l’enfant se déplace. Si le budget ne le permet pas, choisissez une aire de déballage dans chaque logement, sur du carrelage, et inspectez les **quatre angles du filet** ainsi que le velcro du matelas. Le drap-housse part au lavage à 60 °C au retour. Confiez cette vérification à une seule personne, sinon chacun croira que l’autre l’a faite.',
          'En cas de découverte, les deux foyers se parlent le soir même et la nourrice est prévenue, car elle a aussi un lit chez elle. Suspendez la rotation, pas la garde : l’enfant reste dans le logement indemne, avec des vêtements lavés. Notre article [bébé et punaises de lit](/blog/punaises-de-lit-bebe) détaille ce que l’on fait, et surtout ce que l’on ne pulvérise pas, autour d’un berceau.',
        ],
      },
      {
        t: 'Tente, duvet, tapis de sol : le placard des week-ends',
        paras: [
          'Le bois est au bout de la rue et donne des envies de grand air. On campe trois nuits quelque part, on rentre fatigué, on pousse le duvet au fond du placard de la chambre. La forêt n’y est pour rien, l’insecte ne vit pas dehors. Le gîte d’étape de la deuxième nuit, avec ses matelas alignés, demande davantage d’attention.',
          'Au retour, ouvrez la tente sur le balcon ou dans la baignoire et retournez les poches intérieures. Le sac de couchage se lave selon son étiquette ; s’il craint la chaleur, un passage de 72 heures au moins à −20 °C convient, à condition que le congélateur soit assez grand. **Rangez ensuite ce matériel hors de la chambre**, dans une caisse à couvercle clipsé, avec une étiquette indiquant la date. Au prochain départ, vous saurez d’un coup d’œil si le duvet a été nettoyé ou simplement roulé.',
          'Le même raisonnement vaut pour le tapis de yoga, la housse de guitare et le sac de sport de la salle. Ils ont côtoyé d’autres affaires, posées par terre. Un crochet près de l’entrée leur évite le pied du lit. Si vous revenez avec des marques, consultez [les cachettes de l’insecte](/blog/ou-se-cachent-les-punaises-de-lit) avant de vider toute la maison.',
        ],
      },
      {
        t: 'Échanger son appartement contre une maison au soleil',
        paras: [
          'Une famille espagnole dort dans votre lit, vous dormez dans le sien. Personne ne paie, tout le monde fait confiance, et chacun emporte deux valises par personne. Cette formule séduit les habitants d’un quartier bien relié par la gare de Lyon. Elle mérite trois lignes de plus dans le message de préparation : avez-vous eu des nuisibles récemment, qui a dormi là avant nous, où ranger les bagages ?',
          'Avant de partir, laissez un lit simple à lire. Un protège-matelas blanc, un cadre écarté du mur, aucun carton dessous. Photographiez la literie et la tête de lit, vos hôtes feront de même chez eux. Ce n’est pas de la défiance : ces images serviront à dater un problème éventuel et à **éviter un procès d’intention** entre gens de bonne volonté.',
          'Au retour, contrôlez avant de défaire vos propres bagages, pour ne pas mélanger deux histoires. Un drap propre, deux nuits, un regard sur les coutures et derrière la tête de lit. Si vous trouvez un indice, écrivez à la famille sans attendre ; elle doit examiner ses valises. Puis faites venir un professionnel : une infestation de quinze jours tient encore dans une seule chambre et se traite bien plus légèrement.',
        ],
      },
      {
        t: 'Vous travaillez chez les autres : aides à domicile, soignants, gardes d’enfants',
        paras: [
          'Dans un arrondissement où 8 225 habitants ont au moins 80 ans, des professionnelles se succèdent au chevet de personnes fragiles. Elles refont les lits, aident à la toilette, s’assoient au bord du matelas. Elles sont donc les premières à voir une tache noire, et parfois les dernières à oser en parler.',
          'Dites ce que vous avez vu, sans interpréter : « il y a des points sombres sur la couture, côté fenêtre ». Notez-le dans le cahier de liaison et prévenez votre employeur comme la famille. Pour vous protéger, gardez le manteau sur un cintre, le sac sur une chaise en bois, et prévoyez une **blouse qui reste au domicile visité** ou part en machine le soir. Asseyez-vous de préférence sur un siège sans tissu, et changez-vous avant de vous installer sur votre propre canapé.',
          'Du côté de la famille, remerciez au lieu de soupçonner. Une aide qui signale tôt fait gagner des semaines. Pendant le traitement des punaises de lit, nous convenons d’un créneau entre deux soins et nous expliquons à la personne âgée ce que nous faisons, à son rythme. Une situation proche, racontée étape par étape, se trouve dans [notre intervention à Ivry](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
        ],
      },
      {
        t: 'Une hospitalisation est prévue et vous avez des punaises : en parler ou se taire ?',
        paras: [
          'En parler, sans hésiter. Appelez le service quelques jours avant l’admission, demandez le cadre de santé et exposez la situation en une phrase. Vous ne serez pas refusé pour cela : le personnel pourra simplement vous indiquer comment emballer vos affaires. Le silence, lui, expose d’autres malades et vous fera porter une gêne inutile.',
          'Préparez un bagage minimal, sorti d’un cycle à 60 °C et enfermé dans un sac neuf : deux pyjamas, une trousse en plastique rigide, des chaussons lavables. Laissez à la maison le coussin, le plaid et le sac en toile que vous aimez. Un livre récent, rangé loin de la chambre, voyage très bien ; celui de la table de nuit attendra votre retour.',
          'Profitez de l’absence, avec l’accord d’un proche, pour faire avancer les choses. Le logement est libre, le linge se trie calmement, le premier passage peut se dérouler sans vous fatiguer. Nous envoyons compte rendu et photos à la personne que vous désignez. Au moment de rentrer, **le lit est déjà traité** et le second rendez-vous fixé. Une convalescence se passe mieux dans une chambre où l’on dort.',
        ],
      },
      {
        t: 'Cave, box, garde-meuble : ce qui descend finit par remonter',
        paras: [
          'Les résidences du sud de l’arrondissement disposent de parkings et de caves alignées, avec des portes à claire-voie. On y stocke le lit du petit dernier, le canapé du premier studio, les coussins de terrasse. Puis un neveu s’installe, et tout remonte en une matinée, sans qu’un regard soit posé sur les tissus.',
          'Établissez une règle familiale : aucun textile ne descend sans avoir été lavé et enfermé, aucun meuble ne remonte sans avoir été éclairé. Un mot sur la housse, « lit de Paul, chambre bleue, vérifié en juin », évite les suppositions. Pour un garde-meuble extérieur, choisissez des cartons neufs et scellez-les ; vous ignorez ce que contient le compartiment voisin.',
          'Un objet suspect retrouvé au sous-sol n’est pas perdu. Laissez-le où il est, filmé, et demandez conseil. L’insecte affamé depuis des mois ne cherchera pas à voyager tant qu’aucun dormeur n’est à proximité, mais il **se réveillera dans votre salon**. Un traitement des punaises de lit coûte moins d’efforts sur un matelas emballé que dans un appartement remeublé. Et si vous songez à tout jeter, lisez d’abord [combien de temps il faut pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Six étapes contre les punaises de lit dans un trois-pièces de Paris 12e',
    intro: 'Prenons une mère et son fils de huit ans, au deuxième étage d’une résidence, dans un logement social. Les taches se trouvent sur le lit de l’enfant.',
    etapes: [
      { t: 'Identifier sans démonter', x: 'Elle photographie la couture, la tache et la pièce. Notre réponse précise l’insecte et la zone à laisser tranquille.' },
      { t: 'Informer le bailleur', x: 'Un courriel daté, les images en pièce jointe, puis le devis. L’autre parent reçoit la même information le même soir.' },
      { t: 'Alléger la chambre', x: 'Peluches et pyjamas à 60 °C, jouets en plastique essuyés, livres laissés sur l’étagère. L’enfant continue de dormir dans son lit.' },
      { t: 'Intervenir une première fois', x: 'Pendant la classe, le lit et le canapé sont traités au froid, les plinthes à la vapeur. Le technicien détaille ce qu’il a trouvé.' },
      { t: 'Vérifier l’éclosion', x: 'De dix à quinze jours après, la seconde visite, comprise, s’attaque aux larves récentes et contrôle le canapé.' },
      { t: 'Classer et surveiller', x: 'Une attestation pour elle, une copie pour le bailleur. Le drap uni du mercredi sert de témoin pendant l’année de garantie.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un traitement contre les punaises de lit à Paris 12e ?',
    intro: 'Vous allez laisser quelqu’un entrer dans votre chambre et toucher vos affaires. Ces six vérifications sont donc légitimes, et aucune ne prend plus d’une minute.',
    criteres: [
      { t: 'L’écoute au premier appel', x: 'On doit vous interroger sur les personnes du foyer, leur santé, les animaux et l’âge des meubles, avant de parler de matériel.' },
      { t: 'Un montant écrit', x: 'À partir de **290 € TTC** chez Allo Nuisible IDF pour un studio ou un T1. Le devis mentionne la surface, les pièces et les deux visites.' },
      { t: 'Le respect du mobilier', x: 'Vernis, cuir, tissu ancien : un exterminateur soigneux teste, protège et renonce à une méthode si elle abîme la pièce.' },
      { t: 'La qualification', x: 'Un **Certibiocide** en cours de validité autorise l’usage professionnel des insecticides. Demandez à le voir, c’est votre droit de client.' },
      { t: 'La proximité', x: 'Notre base se trouve à Saint-Maurice, de l’autre côté du bois. Pour toute société de désinsectisation, demandez d’où partent les équipes et quels soirs elles travaillent.' },
      { t: 'Le suivi', x: 'Garantie d’un an, attestation, numéro joignable le week-end : vous devez savoir qui répondra si un point noir réapparaît en août.' },
    ],
  },
  faq: [
    { q: 'Un fauteuil ancien infesté peut-il être sauvé ?', a: 'Oui, dans bien des cas. Le froid agit sur la garniture, la vapeur sur les assemblages qui la supportent, et un second passage vérifie les éclosions. Évitez de le recouvrir ou de le déposer à la cave avant d’avoir un avis. Précisez le type de vernis et l’état du tissu, car certaines pièces fragiles exigent une méthode particulière.' },
    { q: 'La nourrice doit-elle être prévenue si nous avons des punaises de lit ?', a: 'Oui, et le plus tôt possible. Elle pourra contrôler son sac, ses vêtements et son propre logement. Donnez-lui la date du traitement des punaises de lit et un endroit propre pour poser ses affaires. L’autre famille, en cas de garde partagée, doit recevoir le même message. Personne n’est responsable, mais chacun doit pouvoir vérifier sa literie.' },
    { q: 'Peut-on faire du camping près du bois de Vincennes sans ramener de punaises de lit ?', a: 'Oui, la nature n’en héberge pas. La prudence concerne les lits que d’autres ont utilisés : refuge, mobil-home, chambre d’hôtes. Au retour d’un tel séjour, lavez le linge à 60 °C, videz les poches de la tente et stockez le duvet dans une caisse fermée, loin de la chambre à coucher.' },
    { q: 'Un lit médicalisé peut-il être traité à domicile ?', a: 'Oui, avec quelques précautions. Le moteur, la télécommande et les câbles excluent l’eau ; nous travaillons à sec et section par section. Indiquez à l’appel les horaires de l’infirmière et la mobilité de la personne. Le loueur du matériel doit être informé, car il pourra remplacer une pièce ou vérifier le lit après son retour.' },
    { q: 'Mon box de stockage à Paris 12e peut-il abriter des punaises ?', a: 'Il peut garder pendant des mois un insecte arrivé avec un matelas ou un canapé. Il ne devient pas un foyer actif, puisque personne n’y dort. Vérifiez chaque textile avant de le rapporter chez vous. En cas de traces, laissez l’objet emballé sur place et demandez-nous si un traitement ou une évacuation convient mieux.' },
    { q: 'Que faire en urgence avant l’arrivée d’un enfant en garde alternée ?', a: 'Prévenez l’autre parent, puis préparez à l’enfant un couchage vérifié, avec des draps sortis de la machine à 60 °C. N’utilisez aucun aérosol dans sa chambre. Une photo envoyée au 07 68 07 72 19 permet de confirmer l’insecte et de réserver un créneau, y compris le samedi ou le dimanche, au même prix.' },
  ],
}
export default plus
