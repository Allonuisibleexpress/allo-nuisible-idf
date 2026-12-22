import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77284',
  signes: {
    titre: 'Reconnaître les punaises de lit à Meaux : six indices à chercher chez vous',
    intro: 'Prenez une lampe de téléphone et une vieille carte de fidélité, commencez par le lit, puis élargissez d’un mètre à chaque tour. Voici ce que vous pouvez trouver dans un logement meldois, et à quel endroit.',
    items: [
      'Elle a la taille d’un pépin de pomme et se glisse sous l’étiquette du matelas. Dans un appartement de **Beauval**, regardez aussi derrière la plinthe qui longe le mur commun.',
      'Presque transparentes avant de se nourrir, elles se voient mal sur un drap clair. Passez la carte dans la fente du sommier : ce qui bouge au bout est à photographier.',
      'De minuscules grains blancs, collés en grappe. Les parquets et les boiseries du **centre ancien** leur offrent des rainures où un aspirateur ne passe pas.',
      'Des points d’encre qui bavent quand on les frotte avec un coton humide. Cherchez-les sur les lattes, puis autour des prises de la tête de lit.',
      'Elles ne prouvent rien à elles seules : moustiques et puces en laissent aussi. C’est la répétition, nuit après nuit, qui doit faire inspecter la chambre.',
      'Quand insectes, peaux vides et taches se trouvent au même endroit, l’installation date de plusieurs semaines. N’y touchez pas : déplacer le matelas sèmerait la colonie dans le couloir.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Meaux : les chiffres vérifiés du logement meldois',
    intro: 'L’Insee ne compte pas les punaises. Il décrit en revanche les logements et ceux qui y vivent, et ces données expliquent pourquoi un signalement ne se traite pas de la même façon à Dunant, dans le centre ou sur les hauteurs.',
    lignes: [
      { i: 'Appartements', v: '20 979, soit 80,0 %', x: 'Quatre logements sur cinq ont un voisin derrière la cloison : le contrôle ne s’arrête jamais à la porte d’entrée.' },
      { i: 'Maisons', v: '4 781, soit 18,2 %', x: 'Moins de murs partagés, mais plus de chambres. La recherche se fait étage par étage, chambre d’amis comprise.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '3 094, soit 12,8 %', x: 'Chaque arrivée fait entrer des cartons et une literie : c’est le moment d’inspecter, avant de monter les lits.' },
      { i: 'Logements d’une seule pièce', v: '2 286, soit 9,5 %', x: 'Le canapé y sert de lit, la penderie touche l’oreiller : toute la pièce fait partie du traitement.' },
      { i: 'Même chiffre en 2012', v: '1 335', x: 'Le nombre de studios occupés a nettement grandi en onze ans, avec des locataires qui changent plus vite.' },
      { i: 'Logements HLM loués vides', v: '7 312, soit 30,2 %', x: 'Un seul bailleur pour plusieurs étages : il peut organiser une visite commune des appartements touchés.' },
      { i: 'Ancienneté moyenne des locataires HLM', v: '13,2 ans', x: 'Après une si longue occupation, les placards sont pleins. Le tri avant la visite compte davantage que la surface.' },
      { i: 'Personnes vivant seules', v: '9 593, soit 39,7 % des ménages', x: 'Seul, on doute plus longtemps de ses piqûres. Une photo envoyée tôt évite des semaines d’hésitation et de lessives inutiles, faites au hasard à la moindre rougeur.' },
      { i: 'Hôtels au 1er janvier 2026', v: '4 hôtels, 221 chambres', x: 'Des lits qui changent d’occupant sans arrêt : une chambre suspecte se bloque avant la prochaine réservation.' },
    ],
    note: 'Lecture : ces valeurs viennent du recensement de 2023, publié par l’Insee, et du parc hôtelier au 1er janvier 2026. Elles décrivent un terrain, pas un nombre d’infestations. Pour l’ampleur du phénomène en France, voyez notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Quel traitement des punaises de lit pour votre logement à Meaux ?',
    intro: 'Le même insecte, six décors différents. Repérez la ligne qui ressemble à votre situation : elle vous dit où chercher, quelle méthode nous privilégions et ce que vous pouvez faire dès ce soir.',
    lignes: [
      { l: 'Studio autour de la gare', risque: 'Mécanisme du convertible, rideaux, dos de la penderie', methode: '**Cryogénie** sur le couchage et les textiles, vapeur sur les plinthes', preparer: 'Vider le coffre du canapé, mettre le linge en sacs fermés' },
      { l: 'Trois-pièces dans une tour de Beauval', risque: 'Chambres, puis gaine technique et mur du voisin', methode: 'Protocole **mixte**, barrière fine dans les fentes', preparer: 'Prévenir le bailleur et noter les étages concernés' },
      { l: 'Appartement ancien près de la cathédrale', risque: 'Lames de parquet, moulures, cheminée condamnée', methode: '**Vapeur sèche** joint par joint, froid sur la literie', preparer: 'Rouler les tapis, dégager le pourtour des pièces' },
      { l: 'Pavillon de Chantereine ou de la Corniche', risque: 'Chambre parentale, palier, lits des enfants', methode: 'Traitement de chaque chambre le même jour', preparer: 'Ne rien descendre au garage ni monter au grenier' },
      { l: 'Chambre d’étudiant sur la Grande-Île', risque: 'Lit d’une place, bureau, sac à dos', methode: 'Neige carbonique, sans résidu sur les livres', preparer: 'Isoler le sac de cours, laver la couette à 60 °C' },
      { l: 'Chambre d’hôtes ou meublé de tourisme', risque: 'Tête de lit capitonnée, porte-bagages', methode: 'Froid entre deux réservations, contrôle des chambres voisines', preparer: 'Bloquer la chambre, garder la date du dernier départ' },
    ],
    fin: 'Votre logement ne figure pas dans le tableau ? Décrivez-le en deux phrases avec une photo du lit : nous vous répondons avec une méthode et un prix. Le détail de ce qui fait varier le tarif est sur la page [prix du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre à Meaux sans punaises de lit : le guide pratique, du palier à la chambre d’amis',
    intro: 'Cinq moments de la vie meldoise où l’insecte peut entrer, et la façon de lui fermer la porte sans transformer la maison en laboratoire.',
    blocs: [
      {
        t: 'Vous emménagez à Meaux : l’heure qui compte est celle d’avant les meubles',
        paras: [
          'Un appartement vide se contrôle en une heure ; le même, meublé, en demande une demi-journée. Profitez de la remise des clés. Ouvrez les fenêtres pour la lumière, éclairez les plinthes en biais, démontez le cache d’une prise dans la chambre et passez la main sous la tablette du radiateur. Des points noirs alignés dans un angle méritent une photo **avant** la signature de l’état des lieux.',
          'Le recensement compte 1 793 logements vacants à Meaux. Un logement resté fermé n’est pas forcément débarrassé de ses occupants : privée de repas, une punaise adulte peut patienter plusieurs mois dans une fissure. L’absence de piqûre chez le locataire précédent ne prouve rien non plus, car certaines personnes ne réagissent pas.',
          'Côté camion, faites voyager la literie à part, dans une housse fermée au ruban adhésif. Montez d’abord les lits, contrôlez leurs vis, puis seulement ensuite ouvrez les cartons de linge. Si un doute apparaît la première semaine, laissez tout dans la même pièce et envoyez-nous une image : un traitement des punaises de lit reste simple tant que le reste du logement est encore en cartons.',
        ],
      },
      {
        t: 'Dans un immeuble de Beauval ou de Dunant : parler tôt, sans se cacher',
        paras: [
          'La gêne fait perdre plus de temps que l’insecte. Un habitant qui se tait, un autre qui sort son matelas la nuit, un troisième qui vaporise une bombe : en trois semaines, la cage d’escalier entière est concernée. Or la présence de punaises **n’a rien à voir avec la propreté**. Elles cherchent le gaz carbonique d’un dormeur, pas la poussière.',
          'Prévenez votre bailleur par écrit et proposez-lui un plan de l’étage, avec les portes où quelqu’un se plaint de démangeaisons. Ce croquis vaut mieux qu’un long courrier. Il montre tout de suite si la colonie monte par une colonne ou s’étend sur le palier, et combien d’appartements doivent ouvrir le même matin.',
          'Un mot dans le hall aide aussi, à condition de rester neutre : la date de la visite, les gestes utiles, un numéro. Jamais de nom ni de numéro de porte. Le jour prévu, chacun reste joignable ; un seul logement fermé peut suffire à relancer l’affaire. Notre [guide du retour des punaises](/blog/punaises-de-lit-reviennent-apres-traitement) détaille ce scénario.',
        ],
      },
      {
        t: 'Meuble trouvé, lit superposé d’occasion, canapé donné : le tri du dimanche',
        paras: [
          'Une commode en bois massif se contrôle ; un sommier tapissier, presque pas. Cette différence décide de ce que l’on peut accepter. Pour un meuble rigide, sortez les tiroirs, retournez-les, éclairez les glissières et les trous de cheville. Un pinceau blanc passé dans les angles ramène les peaux vides s’il y en a.',
          'Le lit superposé demande plus d’attention, car il a des dizaines de perçages. Démontez-le entièrement sur le balcon ou dans l’entrée, essuyez chaque barre, inspectez les vis à la loupe. S’il a servi dans une chambre où un enfant se grattait, renoncez : le prix d’un lit neuf reste inférieur à celui d’un appartement à traiter.',
          'Quant au canapé laissé sur le trottoir avec un papier « servez-vous », la règle est courte : **on n’y touche pas**. Personne ne se sépare d’un convertible propre un soir de pluie sans raison. Pour savoir comment l’insecte passe d’un foyer à l’autre, lisez [les causes d’une infestation](/blog/comment-attrape-t-on-des-punaises-de-lit).',
        ],
      },
      {
        t: 'Familles meldoises : garde alternée, cousins du week-end, classe de découverte',
        paras: [
          'L’Insee recense 4 052 familles monoparentales à Meaux. Quand un enfant partage sa semaine entre deux adresses, son doudou, son cartable et son pyjama font le trajet avec lui. Si l’un des parents découvre des traces, l’autre doit le savoir le soir même, sans reproche : traiter une seule des deux chambres ne sert à rien.',
          'Mettez en place un aller-retour simple. Un sac lavable réservé au change, vidé directement dans le tambour à l’arrivée ; une peluche par maison plutôt qu’une seule qui voyage ; le cartable accroché à une patère de l’entrée, jamais posé sur la couette. Ces trois habitudes tiennent sur la durée, contrairement à un grand ménage quotidien.',
          'Après une nuit chez des cousins ou un séjour avec l’école, regardez les bras de l’enfant, puis son lit, une fois par semaine pendant un mois. C’est à peu près le temps qu’il faut à un œuf pour donner un adulte entre 21 et 27 °C. Passé ce délai sans la moindre trace, vous pouvez ranger la lampe. Notre article sur les [piqûres et leurs signes](/blog/piqures-de-punaises-de-lit) aide à faire la différence.',
        ],
      },
      {
        t: 'Pavillons des hauteurs et des bords de Marne : la maison trompe son monde',
        paras: [
          'Avec 4 781 maisons recensées, Meaux garde de vrais secteurs pavillonnaires. On s’y croit protégé, faute de voisin mitoyen. Le risque, lui, vient de l’intérieur : le lit pliant ressorti deux fois par an, la valise rangée sous l’escalier, la chambre d’adolescent où l’on n’entre plus.',
          'Une maison laisse aussi à l’insecte le temps de s’étendre. Les dormeurs changent de pièce pour échapper aux piqûres, et les punaises suivent. Quand nous arrivons, la première chambre est parfois la moins touchée. Dites-nous **dans quel ordre chacun a commencé à se gratter** : cette chronologie guide l’inspection mieux qu’un plan.',
          'Dernier piège, le garage. On y descend le matelas suspect « en attendant », contre les vélos et les sièges auto. Le froid d’une nuit d’hiver ne suffit pas à tuer une colonie bien isolée dans la mousse. Laissez la literie sur place : la [neige carbonique](/services/cryogenie-punaises-de-lit) la traitera dans la chambre, sans la sortir ni la jeter.',
        ],
      },
      {
        t: 'Recevoir des visiteurs : chambres d’hôtes, meublés et quatre hôtels à protéger',
        paras: [
          'La cathédrale et le musée de la Grande Guerre amènent des voyageurs toute l’année. Une chambre louée reçoit en une saison plus de valises qu’un appartement familial en dix ans. Le propriétaire n’y peut rien, mais il peut **voir l’insecte avant le client** : draps blancs unis, sommier à lattes apparentes, tête de lit posée sur des crochets et non vissée au mur.',
          'Formez la personne qui fait le ménage à un contrôle de trois minutes. Un coin de matelas soulevé, un coup de lampe derrière la tête de lit, un regard sur le porte-bagages. Notez la date sur une fiche. Si un voyageur signale des boutons, remerciez-le, changez-le de logement et bloquez la chambre ; ne le déplacez pas dans la pièce mitoyenne, qui serait la prochaine touchée.',
          'Le traitement par le froid convient bien à ce cas : il ne laisse ni odeur ni produit sur le couvre-lit. Nous remettons une attestation datée, utile pour répondre à une plateforme ou à un client mécontent. Nos contrats pour hébergeurs et gestionnaires sont présentés sur la page [professionnels](/professionnels).',
        ],
      },
      {
        t: 'Vous vivez seul : ne restez pas avec le doute',
        paras: [
          'Près de quatre ménages meldois sur dix comptent une seule personne. Sans conjoint piqué lui aussi, on accuse la lessive, un moustique, le stress. Un test simple lève le doute : un drap clair, uni, lavé à 60 °C, et une photo de sa surface chaque matin pendant une semaine. Un point noir nouveau, près de l’oreiller, vaut mieux que dix hypothèses.',
          'Pour un parent âgé, passez voir vous-même. La vue baisse, la peau réagit moins, et le lit n’a parfois pas bougé depuis des années. Soulevez l’angle du matelas du côté du mur. S’il y a quelque chose, nous convenons d’un horaire avec vous, nous portons le lit et le chevet, et vous n’avez pas à vider les armoires avant notre avis. Dites-nous seulement si un déambulateur ou un lit médicalisé se trouve dans la pièce. Le jour du second passage, votre présence n’est utile que si votre parent le souhaite.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Meaux : le déroulé, de votre message à la fin de la garantie',
    intro: 'Prenons un T3 occupé par un couple et un enfant, troisième étage, deux chambres touchées. Voici comment les choses s’enchaînent.',
    etapes: [
      { t: 'Le message', x: 'Une photo sur WhatsApp ou un appel au 07 68 07 72 19. Nous confirmons l’insecte et posons quatre questions : surface, étage, durée, présence d’un bébé ou d’un animal.' },
      { t: 'Le devis', x: 'Vous le recevez par écrit et gratuitement. Au-delà du T1, il dépend du nombre de pièces et de l’étendue ; rien n’est engagé avant votre accord.' },
      { t: 'Les deux jours d’avant', x: 'Machine à 60 °C, sacs fermés, dessous de lit dégagé. Les meubles restent à leur place : les déplacer d’une pièce à l’autre brouille les pistes.' },
      { t: 'La première intervention', x: 'Inspection complète, puis froid, vapeur ou protocole mixte selon ce que nous trouvons. Le technicien vous montre les foyers et explique ce qu’il fait.' },
      { t: 'Dix à quinze jours plus tard', x: 'Le second passage vise les larves sorties des derniers œufs. Il est compris dans le prix. Entre-temps, vous dormez dans votre lit, sans changer de chambre.' },
      { t: 'Les douze mois suivants', x: 'Vous gardez l’attestation et notre numéro. Une trace réapparaît dans une pièce traitée ? La garantie joue, et le contrôle repart de cette pièce.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise choisir contre les punaises de lit à Meaux ? Six points à vérifier',
    intro: 'Un bon choix se fait en cinq minutes au téléphone. Posez ces questions à toute société de désinsectisation, la nôtre comprise.',
    criteres: [
      { t: 'Le prix, avant la route', x: 'Vous devez connaître le montant avant que quelqu’un ne monte chez vous. Chez nous, un studio ou un T1 commence à **290 € TTC** ; le reste est chiffré sur devis.' },
      { t: 'Le nombre de visites', x: 'Demandez si le retour, dix à quinze jours après, est facturé à part. Nos deux passages figurent sur le même devis.' },
      { t: 'Le certificat du technicien', x: 'L’usage d’un insecticide professionnel exige le **Certibiocide**. Il se présente sur simple demande, le jour de la visite.' },
      { t: 'La méthode, expliquée', x: 'Pourquoi le froid ici, la vapeur là ? Un exterminateur sérieux justifie son choix pièce par pièce et accepte de travailler sans insecticide quand c’est possible.' },
      { t: 'La garantie sur papier', x: 'Une durée, des pièces, des conditions : tout doit être écrit. La nôtre court un an sur les pièces traitées.' },
      { t: 'Le document final', x: 'L’attestation datée sert au locataire, au bailleur et à l’hébergeur. Sans elle, difficile de prouver que le nécessaire a été fait.' },
    ],
  },
  faq: [
    { q: 'Une punaise de lit peut-elle survivre dans un logement vide à Meaux ?', a: 'Oui, plusieurs mois, cachée dans une fissure et sans se nourrir. Un appartement resté fermé entre deux locations doit donc être inspecté comme les autres. Contrôlez les plinthes, les prises et les placards avant d’apporter vos meubles. En cas de doute, une visite ou une détection canine sur devis permet de trancher avant l’emménagement.' },
    { q: 'Peut-on dormir dans le salon en attendant le technicien ?', a: 'Mieux vaut rester dans votre lit. Les punaises repèrent le dormeur à sa respiration et le suivent dans la pièce voisine. Vous passeriez d’une chambre à traiter à un logement entier. Éloignez plutôt le lit du mur, évitez que la couette touche le sol et changez les draps à 60 °C jusqu’à la visite.' },
    { q: 'Comment prévenir ses voisins sans créer de tension ?', a: 'Parlez-leur simplement, de vive voix, en précisant qu’un traitement est prévu et que la propreté n’est pas en cause. Demandez s’ils ont remarqué des piqûres ou des points noirs. Transmettez ensuite l’information au syndic ou au bailleur, qui peut proposer un contrôle des appartements mitoyens le même jour.' },
    { q: 'Le froid de l’hiver peut-il tuer les punaises dans un garage ?', a: 'Non, on ne peut pas compter dessus. Il faut un froid profond et prolongé, comme un congélateur réglé à −20 °C pendant 72 heures au moins, et seulement pour de petits objets. Un matelas entreposé dehors garde de la chaleur en son centre. La cryogénie, elle, agit au contact à environ −78 °C.' },
    { q: 'Faut-il prévenir l’école si un enfant est piqué ?', a: 'Un mot discret à l’enseignant suffit, surtout après une classe de découverte : d’autres familles pourront vérifier leurs bagages. L’enfant n’a aucune raison de manquer la classe. À la maison, lavez ses vêtements à 60 °C, accrochez le cartable loin du lit et inspectez son sommier avant de conclure.' },
    { q: 'Quand peut-on considérer que les punaises de lit ont disparu ?', a: 'Après le second passage, surveillez pendant plusieurs semaines : ni piqûre nouvelle, ni point noir sur un drap clair, ni peau vide près du lit. Une housse blanche sur le matelas facilite ce contrôle. Si un indice revient dans une pièce traitée, prévenez-nous aussitôt, la garantie d’un an couvre cette situation.' },
  ],
}
export default plus
