import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75116',
  signes: {
    titre: 'Punaises de lit à Paris 16e : lire les traces, de la chambre de maître au sixième étage',
    intro: 'Dans un appartement de Passy ou d’Auteuil, le lit touche des boiseries, des doubles rideaux, un cosy garni de livres. Voici à quoi correspondent les six images, et l’endroit où chacune se vérifie.',
    items: [
      'De 5 à 7 mm, brune, aplatie comme une lentille avant son repas. Inspectez la jonction entre la **tête de lit** et la boiserie : elle s’y tient de chant, immobile en plein jour.',
      'Il y a cinq stades avant l’âge adulte, donc cinq tailles, de 1,5 à 4,5 mm. En trouver de plusieurs tailles sur un même sommier signifie que la reproduction a commencé.',
      'Un millimètre, blanc nacré, collé au support. Sur un lit ancien, éclairez l’intérieur des mortaises et le dos des montants sculptés.',
      'Ce sont des déjections de sang digéré. Sur la toile claire d’un dessous de fauteuil, elles forment un semis brun-noir près des clous de tapissier.',
      'Le cou, les avant-bras, les chevilles : les zones découvertes la nuit. Si seule la personne logée au dernier étage est piquée, commencez par **sa chambre**, pas par la vôtre.',
      'Insectes, mues et points noirs réunis dans une même fente. Photographiez sans gratter, refermez la porte et notez les pièces où quelqu’un a dormi ce mois-ci.',
    ],
  },
  chiffres: {
    titre: 'Paris 16e vu par l’Insee : les logements où les punaises de lit trouvent un dormeur',
    intro: 'L’image du grand appartement familial est juste à moitié. Le recensement montre un arrondissement où les petites surfaces pèsent exactement le même poids que les grandes, et où près d’un ménage sur deux se compose d’une personne seule.',
    lignes: [
      { i: 'Logements d’une pièce', v: '16 944, soit 21,0 %', x: 'Un ménage sur cinq dort, mange et range ses valises au même endroit. Le traitement des punaises de lit couvre alors tout le logement.' },
      { i: 'Logements de cinq pièces ou plus', v: '16 935, soit 21,0 %', x: 'Neuf logements d’écart avec la ligne du dessus. Ici, le premier travail consiste à délimiter la zone touchée.' },
      { i: 'Femmes vivant seules', v: '25 707, soit 31,7 % des ménages', x: 'Presque un ménage sur trois. Vous choisissez l’heure du rendez-vous et la personne qui vous tient compagnie.' },
      { i: 'Habitants de 80 ans ou plus', v: '12 318, soit 7,7 %', x: 'Aides à domicile, infirmiers, famille : ceux qui font le lit sont les mieux placés pour voir la première tache.' },
      { i: 'Jeunes de 15 à 24 ans', v: '23 081, soit 14,5 %', x: 'Stages, échanges, colocations : à cet âge, on change de matelas plusieurs fois par an.' },
      { i: 'Ménages logés gratuitement', v: '5 743, soit 7,1 %', x: 'Loge, chambre prêtée, logement de fonction : personne ne sait qui doit appeler, et le temps passe.' },
      { i: 'Logements achevés avant 1919', v: '24 504, soit 30,4 %', x: 'Plinthes hautes, parquets cloués, portes à panneaux : des mètres de fentes à suivre à la **vapeur**.' },
      { i: 'Logements construits de 1946 à 1970', v: '20 510, soit 25,4 %', x: 'Un quart du parc date de l’après-guerre. Moins de moulures, davantage de gaines et de placards encastrés.' },
      { i: 'Logements vacants', v: '9 569 en 2023', x: 'Entre deux ventes ou pendant des travaux, un matelas oublié dans une pièce suffit à entretenir le doute.' },
      { i: 'Hôtels et résidences de tourisme', v: '73 hôtels (3 417 chambres) et 1 268 lits en résidence', x: 'Vos invités y ont peut-être dormi la veille. Leur valise mérite le même accueil que la vôtre au retour d’un séjour.' },
    ],
    note: 'Source : Insee, recensement de 2023 ; hébergement touristique au 1er janvier 2026. Ces nombres parlent de lits et d’habitants. Aucun ne compte les infestations de l’arrondissement.',
  },
  logements: {
    titre: 'Six logements de Paris 16e, six façons de conduire un traitement des punaises de lit',
    intro: 'La surface compte moins que la façon dont on circule entre les lits. Prenez la ligne la plus proche de votre cas ; la dernière colonne se prépare la veille.',
    lignes: [
      { l: 'Chambre de service louée à un étudiant', risque: 'Matelas au sol, valise sous la fenêtre, cloison avec la chambre voisine', methode: '**Cryogénie** du couchage, vapeur au pied des cloisons', preparer: 'Rassembler les vêtements en sacs, prévenir le voisin de couloir' },
      { l: 'Grand appartement partagé à plusieurs', risque: 'Chaque chambre a son propre historique de voyages', methode: 'Inspection de toutes les chambres, traitement de celles qui parlent', preparer: 'Donner accès à toutes les pièces, même en l’absence d’un colocataire' },
      { l: 'Deux-pièces d’après-guerre près d’une porte de Paris', risque: 'Placards encastrés, coffres de volets, gaines', methode: 'Protocole **mixte** quand les fentes sont profondes', preparer: 'Vider le bas des placards, dégager la tête de lit' },
      { l: 'Loge ou logement de gardien', risque: 'Lit d’appoint, réserve d’objets confiés', methode: 'Froid et vapeur, sans immobiliser la loge longtemps', preparer: 'Mettre de côté les colis et le linge des tiers' },
      { l: 'Maison sur plusieurs niveaux à Auteuil', risque: 'Chambres d’enfants, combles, lit d’invités', methode: 'Du haut vers le bas, **vapeur sèche** sur l’escalier', preparer: 'Laisser chaque matelas à son étage' },
      { l: 'Appartement en travaux, à moitié vidé', risque: 'Bâches, matelas entreposé, plinthes déposées', methode: 'Traitement avant la pose des nouveaux revêtements', preparer: 'Suspendre le chantier dans les chambres concernées' },
    ],
    fin: 'Pour un studio, un T1 ou une chambre sous les toits, comptez dès 290 € TTC, deux passages compris. Au-delà, un devis gratuit suit vos photos ; voyez les [critères de prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Paris 16e, vie de famille et vie d’immeuble : sept situations où les punaises de lit s’invitent',
    intro: 'Un jeune au pair, un parquet que l’on dépose, une aide à domicile inquiète : partez de votre situation et allez directement au bloc qui la décrit.',
    blocs: [
      {
        t: 'Dresser la carte des nuits avant de toucher au moindre meuble',
        paras: [
          'Dans un logement de cinq pièces, la question « où sont-elles ? » décourage vite. Remplacez-la par « qui a dormi où ? ». Sur une feuille, dessinez l’appartement à la main, puis marquez chaque couchage des deux derniers mois : le lit conjugal, le canapé du bureau où l’on finit ses nuits, le matelas gonflable sorti pour un cousin. Ajoutez à côté les prénoms et la date des premières rougeurs.',
          'Ce plan fait gagner un temps précieux. La punaise de lit reste près de son repas : un salon où personne ne s’endort vient très loin derrière une petite chambre occupée chaque nuit. Le croquis révèle aussi les **relais**, par exemple une banquette où l’adolescent s’assoupit devant un film avant de regagner son lit avec le même plaid. C’est ce plaid qui fait le lien entre deux pièces. Notez aussi les siestes : une punaise affamée peut sortir en journée si quelqu’un dort longtemps au même endroit, volets fermés.',
          'Photographiez la feuille et envoyez-la avec vos images de matelas. Nous saurons par quelle porte commencer, et vous recevrez un devis bâti sur vos nuits plutôt que sur vos mètres carrés. Pour compléter la recherche, notre article sur [les cachettes habituelles](/blog/ou-se-cachent-les-punaises-de-lit) indique les distances à respecter autour du lit.',
        ],
      },
      {
        t: 'Accueillir un jeune au pair, ou loger un proche au dernier étage',
        paras: [
          'Il ou elle arrive avec deux valises, après un avion, un car, parfois quelques nuits d’auberge. La chambre du sixième est prête depuis la veille. Profitez de l’accueil pour faire les choses simplement : un porte-bagages ou une chaise pour la valise, une machine à **60 °C** proposée d’office, et la visite de la chambre à deux, matelas soulevé. Présenté ainsi, le contrôle est une attention, pas un soupçon.',
          'Donnez ensuite une consigne claire : au premier bouton inexpliqué, on vous prévient le matin même. Une personne nouvellement arrivée craint d’être jugée ou renvoyée. Elle dormira trois semaines avec sa gêne si vous ne l’avez pas rassurée d’avance. Rappelez que l’insecte ne transmet **aucune maladie connue**, selon l’Anses, et que personne ne l’attrape par négligence.',
          'Si la chambre est touchée, elle n’est pas une annexe que l’on règle plus tard. La même personne garde vos enfants, plie leur linge, s’assoit sur leurs lits. Nous examinons les deux étages au cours du même rendez-vous et nous traitons selon ce que nous trouvons. Le jeune redescend dormir chez vous ? Mieux vaut éviter : il ou elle emporterait dans ses affaires ce que l’on cherche justement à contenir.',
        ],
      },
      {
        t: 'Rénover un appartement ancien sans enfermer l’insecte sous le vernis',
        paras: [
          'Trois logements sur dix ont été achevés avant 1919 dans l’arrondissement. Ils se vendent, puis on casse, on ponce, on repeint. Un chantier paraît radical ; il ne l’est pas pour une punaise. Le ponçage passe sur la lame, pas dessous. La peinture couvre la plinthe, pas le vide derrière. Et l’insecte privé de dormeur peut attendre plusieurs mois que la chambre retrouve un lit.',
          'Le bon moment se situe entre la dépose et la pose. Quand les plinthes sont au sol, que les prises pendent et que les tissus tendus ont été retirés, la vapeur entre là où elle ne passera plus jamais aussi bien. Demandez à l’entrepreneur de vous signaler les points noirs qu’il découvre derrière un panneau, et **gardez une photo** avant qu’il ne passe l’enduit.',
          'Dernier détail, la literie des occupants. Pendant six mois de travaux, on entrepose les matelas dans un salon, on campe dans une pièce, on dort chez ses parents. Chaque aller-retour est une occasion de transport. Emballez les matelas dans des housses fermées dès le premier jour, et contrôlez le lit provisoire avec la même rigueur que l’ancien.',
        ],
      },
      {
        t: 'Vivre seule dans un grand immeuble : se faire aider sans perdre la main',
        paras: [
          'Au recensement, 25 707 femmes vivent seules dans le 16e. Certaines ont trente ans et un studio, d’autres quatre-vingt-cinq et un quatre-pièces que les enfants ont quitté. Le premier réflexe est le même : on se tait, par peur du regard du voisin ou de la famille. Écrivez plutôt un message à une seule personne de confiance, avec une photo. Dire la chose à voix haute la ramène à sa taille réelle.',
          'Pour une personne âgée, l’aide à domicile compte énormément. Elle ouvre les volets, refait le lit, voit le drap de dessous. Demandez-lui de signaler tout point noir et de laisser son sac et son manteau dans l’entrée, sur un crochet : c’est une protection pour vous comme pour les personnes chez qui elle se rend ensuite.',
          'Le jour de la visite, vous n’avez rien à porter. Dites-nous si vous vous déplacez difficilement, si un fauteuil est fixé à sa place, si le lit est électrique. Nous adaptons la préparation avec un proche et le technicien vous explique, avant de commencer, ce qu’il va faire dans chaque pièce. Un cas voisin est raconté dans [cet article](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).',
        ],
      },
      {
        t: 'Un même appartement, quatre colocataires, quatre valises',
        paras: [
          'Un vaste logement de la Muette ou de Chaillot peut très bien se louer chambre par chambre. L’Anses cite le logement partagé parmi les facteurs de risque, avec les voyages et les meubles d’occasion. La colocation étudiante réunit les trois. L’un rentre d’un semestre à l’étranger, l’autre a acheté un sommier en ligne, le troisième héberge sa sœur.',
          'Fixez la règle avant le problème, dans le groupe de discussion de l’appartement : celui qui se gratte le dit, et les autres **soulèvent leur matelas le soir même**. Pas d’enquête pour savoir qui a commencé, puisque la question ne change rien au traitement. Les chambres fermées à clé pendant les vacances sont le vrai obstacle : laissez un double à quelqu’un.',
          'Côté argent, prévenez le bailleur par écrit, tous signataires réunis. La loi du 6 juillet 1989, à son article 6, lui demande de fournir un logement exempt de nuisibles. Un courrier commun avec des photos datées pèse davantage que quatre appels séparés. En cas de silence, le 0806 706 806 renseigne les locataires sur leurs droits. Notre page sur [qui règle la facture](/blog/nuisibles-location-copropriete-qui-paie) détaille les cas de figure.',
        ],
      },
      {
        t: 'Garde-meuble, succession, maison de famille : les lits qui voyagent en caisse',
        paras: [
          'Quand on vide l’appartement d’un parent, tout part le même week-end. Les fauteuils vont chez un frère, la literie dans un box, les cartons de draps chez la petite-fille qui s’installe. Si une chambre abritait des punaises, trois adresses les reçoivent en un samedi. Un tour de lampe dans les chambres **avant** de réserver le camion évite cette dispersion.',
          'Commencez par le lit où dormait la personne, puis le fauteuil des siestes et le chevet. Des traces anciennes, sèches, sans insecte, demandent un avis : elles peuvent dater d’un épisode réglé. Une photo de près et une photo d’ensemble nous suffisent généralement pour vous dire s’il faut venir. À défaut, une [détection canine](/blog/detection-canine-punaises-de-lit), sur devis, évite de démonter des meubles auxquels on tient.',
          'En garde-meuble, l’obscurité et le calme n’éliminent rien. Emballez séparément matelas, sommiers et fauteuils, inscrivez la chambre d’origine sur chaque housse, et rouvrez-les un jour de disponibilité, pas à vingt-deux heures au milieu des cartons. Les livres se feuillettent dehors ou au-dessus d’une baignoire, tranche tapotée. Le linge, lui, passe à 60 °C avant de rejoindre une armoire.',
        ],
      },
      {
        t: 'Parler au syndic quand l’immeuble a deux escaliers et trois étages de chambres',
        paras: [
          'L’escalier de maître et l’escalier de service racontent deux immeubles différents. En haut, un couloir dessert des chambres qui appartiennent à des propriétaires distincts, louées, prêtées ou closes. Quand un cas s’y déclare, le syndic ne sait pas toujours qui occupe quoi. Aidez-le : relevez les numéros peints sur les portes, l’emplacement des points d’eau communs, et les chambres d’où personne ne sort plus.',
          'Demandez ensuite deux choses précises : un message à **tous** les copropriétaires du couloir, et une date unique pour l’inspection. L’intérêt est collectif, car une chambre laissée de côté peut réalimenter ses voisines après un traitement réussi. Le gardien rend un service immense en ouvrant les portes et en confirmant qui dort réellement sur place. Si un propriétaire ne répond pas, demandez au syndic de lui écrire en recommandé : la trace écrite protège tout l’étage.',
          'Nous remettons une attestation par logement, qui distingue ce qui a été contrôlé de ce qui a été traité. Le syndic peut la joindre à son compte rendu sans citer d’occupant. Les immeubles qui veulent organiser la surveillance sur l’année trouveront la formule adaptée du côté de [nos services aux professionnels](/professionnels).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Paris 16e : le suivi d’un quatre-pièces, semaine après semaine',
    intro: 'Situation type : à Passy, un couple dans une chambre, une grand-mère dans l’autre, un bureau qui sert aux invités. Seule la grand-mère est piquée.',
    etapes: [
      { t: 'Le constat', x: 'Sa fille soulève l’angle du matelas, voit des points noirs, prend deux photos et les envoie par WhatsApp. Nous identifions l’insecte et demandons la liste des couchages.' },
      { t: 'Le prix écrit', x: 'Le devis arrive avant toute visite. Il précise la méthode envisagée, les deux passages et la garantie. La famille décide sans personne dans son salon.' },
      { t: 'La veille', x: 'Le linge des deux chambres et du bureau passe à 60 °C. Les bibelots du chevet restent là. On écarte les lits du mur, sans changer de pièce.' },
      { t: 'La première visite', x: 'Le technicien inspecte les trois couchages, traite au froid le lit et le fauteuil, à la vapeur les plinthes. Le bureau, sans trace, est seulement contrôlé.' },
      { t: 'La seconde visite', x: 'Entre dix et quinze jours plus tard, les derniers œufs ont éclos. Le passage atteint les larves avant qu’elles ne deviennent adultes, et l’attestation est remise.' },
      { t: 'L’année qui suit', x: 'L’aide à domicile regarde le drap à chaque change. Une nouvelle trace dans une pièce traitée, et nous revenons au titre de la garantie d’un an.' },
    ],
  },
  choisir: {
    titre: 'À qui confier un appartement de Paris 16e envahi par les punaises de lit ? Six preuves à demander',
    intro: 'Vous ouvrez vos chambres, vos placards et quelquefois ceux de vos parents. Avant de donner un rendez-vous à une société de désinsectisation, obtenez ces réponses par écrit.',
    criteres: [
      { t: 'Un périmètre nommé', x: 'Le devis doit lister les pièces traitées et celles seulement inspectées. « Appartement complet », sans détail, ne permet aucune vérification.' },
      { t: 'Une méthode pour chaque matière', x: 'Demandez ce qui sera utilisé sur un velours, un parquet ciré, une tenture. Froid, **vapeur** ou produit : la réponse doit changer selon le support.' },
      { t: 'Un technicien identifié et certifié', x: 'Le **Certibiocide** est personnel. Vous pouvez demander à le voir avant l’application d’un insecticide professionnel.' },
      { t: 'Deux visites dans un seul prix', x: 'Les œufs éclosent en sept à quinze jours. Un traitement des punaises de lit vendu en une fois laisse cette question sans réponse ; le nôtre comprend le retour.' },
      { t: 'Des horaires qui ne changent pas le tarif', x: 'Soir, samedi, dimanche : faites confirmer l’absence de supplément. Chez nous, le montant annoncé reste celui du devis, sept jours sur sept.' },
      { t: 'Une garantie que l’on peut relire', x: 'Durée, pièces, conditions. La nôtre court douze mois et repose sur l’attestation remise à la fin : gardez les deux documents ensemble.' },
    ],
  },
  faq: [
    { q: 'Puis-je confier mes rideaux au pressing pendant une infestation dans le 16e ?', a: 'Oui, à condition de prévenir le pressing et de fermer les rideaux dans un sac avant de sortir de la chambre. Sans cela, vous déplacez le problème dans l’ascenseur et la voiture. Pour des doublures lourdes ou fragiles, demandez-nous d’abord : la neige carbonique peut les traiter suspendus, sans les décrocher ni les mouiller.' },
    { q: 'Les punaises de lit se cachent-elles dans une bibliothèque ou un piano ?', a: 'Elles le peuvent, si le meuble se trouve à côté d’un lit ou d’un canapé où l’on dort. Un piano de salon ou un mur de livres éloigné des couchages est rarement concerné. Contrôlez d’abord le lit, puis les tranches des livres du chevet. Aucun aérosol dans un instrument ou sur des reliures : signalez-les au technicien.' },
    { q: 'Faut-il prévenir le gardien de l’immeuble ?', a: 'Oui, le plus tôt possible. Il connaît les logements voisins, les chambres vides et les demandes récentes des autres étages. Restez factuel : un traitement est prévu, telle date, telles précautions. Demandez-lui aussi de surveiller le local où l’on dépose les encombrants, afin qu’aucun matelas suspect ne remonte chez un autre habitant.' },
    { q: 'Des invités arrivent dans quinze jours : est-ce trop court pour traiter ?', a: 'Le délai permet de commencer, pas de tout conclure sereinement. Il faut dix à quinze jours entre les deux passages. Lancez le traitement des punaises de lit maintenant et logez vos invités ailleurs jusqu’à la seconde visite. Une chambre jamais touchée peut servir si l’inspection la déclare saine ; évitez de promettre le canapé où quelqu’un a dormi récemment.' },
    { q: 'Mon logement de fonction est infesté : qui dois-je appeler ?', a: 'La personne ou l’organisme qui met le logement à votre disposition, par écrit, avec des photos et la date de découverte. Demandez qui valide le devis et sous quelle forme. En attendant la réponse, ne déménagez rien et n’utilisez pas de bombe. Nous pouvons adresser le devis directement au responsable désigné et vous remettre une copie de l’attestation.' },
    { q: 'La vapeur sèche a-t-elle déjà servi dans des appartements du 16e ?', a: 'Oui, une [intervention à la vapeur](/blog/vapeur-seche-punaises-de-lit-paris-16) dans l’arrondissement est filmée sur notre blog. Un second article présente une [tête de lit traitée au froid](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16), elle aussi dans le 16e. Vous y verrez comment le technicien suit les joints du mobilier. En cas d’urgence, appelez le 07 68 07 72 19 : un exterminateur certifié vous répond et annonce le prix avant de venir.' },
  ],
}
export default plus
