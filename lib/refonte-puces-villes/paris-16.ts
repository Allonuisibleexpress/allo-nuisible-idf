// Puces à Paris 16e (75016, 75116) : page refondue le 24/12/2026. Angle : grands appartements, tapis, tentures, mobilier ancien,
// traiter sans abîmer. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-16.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75116', 'Paris 16e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 16e Arrondissement (75116) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75116' }
const WIKI_P16 = wiki('16e arrondissement de Paris', 'quartiers administratifs, codes postaux 75016 et 75116, anciens villages, limites')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un tapis noué à la main, des rideaux qui tombent jusqu’au sol, une bergère recouverte de velours : tout ce qui rend un salon chaleureux complique la chasse aux puces. Dans le 16e, la bonne question n’est pas seulement « comment les éliminer ? », mais « comment le faire sans abîmer ce qui compte pour vous ? ».',
  societe: {
    titre: 'Société de désinsectisation à Paris 16e (75016, 75116) : le soin des matières avant le choix du produit',
    paras: [
      'Une puce ne fait aucune différence entre une moquette de bureau et un tapis de famille. Vous, si. Dans un arrondissement où **16 935** résidences principales comptent cinq pièces ou plus, soit 21 % du total, il y a des couloirs, des chambres peu utilisées, un dressing, des meubles que l’on ne déplace qu’une fois par an. Notre **société de désinsectisation** commence donc par un tour des lieux, matière après matière : parquet, laine, soie, velours, bois ciré, pierre. Chacune reçoit une réponse adaptée, et certaines n’en réclament aucune.',
      'Cette lenteur du début fait gagner du temps ensuite. Un traitement lancé au hasard dans huit pièces peut laisser intact le petit tapis sur lequel dort le chien, tout en humidifiant sans raison une galerie où personne ne s’assoit. Nous cherchons d’abord le lieu de vie de l’animal ou du dernier animal connu, puis nous dessinons autour de lui la surface à traiter. Le reste de l’appartement est inspecté, pas arrosé.',
      'L’équipe part de **Saint-Maurice**, dans le Val-de-Marne, sept jours sur sept, y compris en soirée. Tous les techniciens détiennent le **Certibiocide**. Si un doute existe sur l’insecte, nos pages locales permettent de comparer : les [anthrènes à Paris 16e](/anthrenes/paris-16), qui rongent la laine mais ne piquent pas, les [punaises de lit](/punaises-de-lit/paris-16), qui se cachent près du sommeil, ou les [cafards](/cafards/paris-16), que l’on croise plutôt en cuisine.',
    ],
  },
  chiffres: [
    { valeur: '45 184', texte: 'résidences principales du 16e datent d’avant 1946, soit 56 % de celles achevées avant 2021. Un parquet de cette époque a des lames, des joints et des plinthes à examiner un par un.', source: INSEE },
    { valeur: '12 372', texte: 'résidences secondaires et logements occasionnels ont été recensés dans l’arrondissement. Un appartement ouvert quelques semaines par an laisse aux cocons le temps d’attendre.', source: INSEE },
    { valeur: '15 à 27 %', texte: 'des larves seulement sont retirées d’une moquette par l’aspirateur, contre environ 90 % des œufs. Les fibres épaisses protègent les premières.', source: WIKI_FELIS },
    { valeur: '12 mois', texte: 'c’est la durée pendant laquelle une puce déjà formée peut patienter dans son cocon quand il fait frais, sous un meuble que personne ne bouge par exemple.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Paris 16e : cinq décors, de l’avenue Foch aux villas d’Auteuil',
    intro: 'Auteuil, la Muette, la Porte-Dauphine et Chaillot : les quatre quartiers administratifs s’étirent entre la Seine et le bois de Boulogne. Pour chacun, nous avons retenu un type d’intérieur et la précaution qui va avec.',
    zones: [
      {
        nom: 'Porte-Dauphine et avenue Foch : l’appartement en enfilade',
        texte: 'Salon, petit salon, salle à manger, bureau : quand les portes restent ouvertes, le chien circule d’un tapis à l’autre et les œufs tombent en route. Dans ces grands plateaux, nous demandons un plan, même griffonné, avec les endroits où l’animal s’arrête. Une pièce qu’il traverse n’a pas le même poids qu’une pièce où il dort. Cela évite de rouler douze tapis pour en traiter trois. Les contre-allées et leurs pelouses peuvent servir aux sorties ; à la porte, un essuyage des pattes ne remplace pas la protection choisie avec le vétérinaire.',
        photo: photoVille('paris-16', 'avenue-foch.jpg', 'Une contre-allée et ses pelouses devant une rangée d’immeubles en pierre de taille', 'Une contre-allée de l’**avenue Foch** : derrière ces hautes fenêtres, on cherche d’abord la pièce préférée de l’animal.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Foch,_Paris_16e_7.jpg'),
      },
      {
        nom: 'Chaillot : l’appartement qui dort dix mois sur douze',
        texte: 'Au nord, sous le code postal 75116, se côtoient logements familiaux, ambassades, hôtels et pied-à-terre. Un logement occupé par intermittence a une particularité : rien ne s’y passe tant que personne n’y vit. Puis les valises arrivent, on marche, on ouvre les volets, et les adultes sortent des cocons. Si vous confiez les clés à quelqu’un, demandez-lui de regarder ses chaussettes claires après dix minutes dans le salon. C’est modeste, mais cela évite de découvrir le sujet le soir de votre retour, avec des invités.',
        photo: photoVille('paris-16', 'jardin-galliera.jpg', 'Un groupe sculpté en bronze sur son socle, devant les arbres et les immeubles du jardin du palais Galliera', 'Un bronze du **jardin du palais Galliera** : la statue ne craint rien, un tapis oublié dans un appartement fermé, si.', 'VladoubidoOo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Just_Becquet_Jardin_du_Palais_Galliera.jpg'),
      },
      {
        nom: 'La Muette et le Ranelagh : la famille, le chien et la chambre d’enfants',
        texte: 'Ici, l’inspection se fait à hauteur de jeu : tapis d’éveil, peluches, coussins au sol, panier installé au pied d’un lit. Les textiles lavables partent en machine à 60 °C quand l’étiquette l’autorise. Les autres se trient avec le technicien. Un enfant qui joue par terre se fait piquer ailleurs qu’aux chevilles, ce qui trompe parfois les parents. Au jardin, une pelouse en plein soleil convient mal aux jeunes puces, que la chaleur directe dessèche ; l’ombre et l’humidité leur vont mieux.',
        photo: photoVille('paris-16', 'jardin-du-ranelagh.jpg', 'Les hauts arbres et l’aire de jeux du jardin du Ranelagh à l’ombre', 'Le **jardin du Ranelagh** sous ses grands arbres : après la promenade, un coup d’œil au pelage prend moins d’une minute.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_du_Ranelagh,_Paris_16e_49.jpg'),
      },
      {
        nom: 'Auteuil : immeubles d’avant-guerre et parquets à joints ouverts',
        texte: 'Auteuil, encore en grande partie rural lors de son rattachement à Paris en 1860, s’est loti jusqu’à l’entre-deux-guerres. Dans un immeuble de ces générations, nous regardons les chevrons et les pointes de Hongrie, leurs joints élargis par le temps, l’espace sous une plinthe moulurée. Un œuf de puce est lisse : il glisse et finit là. L’aspirateur muni du suceur plat y travaille bien mieux que le balai. Nous évitons de détremper le bois, car un excès de liquide marque un parquet ciré sans rien apporter contre l’insecte.',
        photo: photoVille('paris-16', 'castel-beranger.jpg', 'La façade de brique et de pierre à bow-windows et balcons ouvragés du Castel Béranger', 'La façade du **Castel Béranger** : dans un immeuble ancien, on traite avec mesure les bois, les plinthes et les ferrures.', 'Mossot', 'CC BY 1.0', 'https://commons.wikimedia.org/wiki/File:Paris_16_-_Castel_B%C3%A9ranger_-1.JPG'),
      },
      {
        nom: 'Hameaux et villas : la maison, le jardin et l’appentis',
        texte: 'Le 16e ne se résume pas à ses immeubles : l’Insee y compte **1 258 maisons**. Une maison ajoute à l’enquête un sous-sol, un grenier, une remise et un jardin où passent des chats qui ne sont pas les vôtres. Nous vérifions si l’un d’eux a trouvé une entrée et un vieux plaid pour dormir. Le mobilier de jardin rentré pour l’hiver, avec ses coussins, mérite le même contrôle que le canapé du salon. Le devis d’une maison se fait à part, d’après des photos et la description des niveaux.',
        photo: photoVille('paris-16', 'hameau-boileau.jpg', 'Maisons à colombages et auvents de tuiles derrière une grille couverte de lierre, le long d’une allée arborée du hameau Boileau', 'Au **hameau Boileau**, grilles et lierre : dans une maison, on pense aussi à la remise et aux coussins d’extérieur.', 'Mbzt', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:P1240184_Paris_XVI_hameau_Boileau_rwk.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puce, larve, cocon, piqûre : quatre indices à lire sur un tapis ou un parquet',
    intro: 'Un intérieur clair et bien entretenu peut être touché. La propreté réduit les cachettes, elle ne dresse pas de barrière. Voici ce qu’il faut savoir reconnaître avant de soulever le premier meuble.',
    items: [
      {
        nom: 'La puce adulte : un point brun qui disparaît d’un bond',
        texte: 'Entre **1 et 3 mm**, brun foncé, comprimée sur les côtés comme une graine glissée entre deux pages. Elle n’a pas d’ailes, mais bondit jusqu’à 33 centimètres. Sur un tapis persan aux motifs sombres, vous ne la verrez pas. Posez un drap blanc au sol, marchez dessus en chaussettes claires, attendez : le contraste fait le travail. Son nom usuel, puce du chat, ne doit pas vous égarer, puisqu’elle représente plus de neuf puces sur dix trouvées sur les chats et les chiens réunis.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** en gros plan : sur un drap blanc, elle se repère ; sur un tapis à motifs, elle se devine à peine.' },
      },
      {
        nom: 'La larve : l’habitante du dessous',
        texte: 'Elle fuit la lumière et descend. Dans un tapis épais, cela signifie la base des fibres ; sur un parquet, le fond du joint. Blanchâtre, fine, sans pattes, elle ne pique pas et se nourrit de débris. On la confond avec la larve d’anthrène, qui est trapue, brune et poilue. La différence compte : l’anthrène mange la laine et troue, la puce ne détruit pas vos étoffes. Des trous dans un kilim racontent donc une autre histoire que des boutons aux chevilles.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce**, pâle et lisse : rien à voir avec la larve velue qui troue les lainages.' },
      },
      {
        nom: 'Le cocon : le coffre-fort de l’insecte',
        texte: 'Sa soie collante se couvre de poussière et l’accroche au tissu. C’est l’étape la plus difficile à atteindre, celle que ni l’aspirateur ni le produit ne règlent complètement en un jour. Une vibration, une présence, un peu de tiédeur peuvent en faire sortir l’adulte. Voilà pourquoi un canapé rarement utilisé devient subitement le lieu du problème quand toute la famille s’y installe un dimanche. Rien n’est arrivé ce jour-là : l’insecte patientait.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : la même ligne se cherche derrière un rideau qui touche le sol.' },
      },
      {
        nom: 'Les piqûres : un message à recouper',
        texte: 'Des boutons rouges rapprochés, sur le bas des jambes, évoquent la puce parce qu’elle saute depuis le sol. Dans un fauteuil bas ou sur un tapis, les bras et la taille peuvent être touchés à leur tour. Notez la pièce et l’activité qui précèdent. Ne grattez pas, lavez la peau, et demandez l’avis d’un pharmacien ou d’un médecin si la réaction s’étend. Seul l’insecte, capturé ou photographié, permet de trancher.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres groupées** : l’endroit où l’on était assis compte presque plus que leur aspect.' },
      },
    ],
  },
  local: {
    titre: 'Traiter sans abîmer : le guide matière par matière d’un intérieur du 16e',
    paras: [
      '**Les tapis de laine et de soie.** Première règle : pas de machine, pas d’eau très chaude, pas de détachant. Retournez le tapis sur place, sans le secouer par la fenêtre, et aspirez l’envers avant l’endroit. L’envers cache la poussière tombée à travers la trame. Aspirez ensuite le sol qu’il recouvrait, bande après bande. Un tapis de valeur se montre au technicien avant toute application ; s’il est fragile, ancien ou déjà restauré, son nettoyage relève d’un spécialiste du tapis. Prévenez ce dernier de la présence de puces et emballez la pièce avant le transport.',
      '**Les tentures et les rideaux doublés.** Une puce vit au sol, pas à trois mètres de hauteur. Ce qui nous intéresse est l’ourlet, surtout quand le tissu repose sur le parquet et que le chat dort dedans. Relevez-le sur une chaise, aspirez les vingt derniers centimètres, puis la plinthe située derrière. Inutile de décrocher tout un salon par précaution. Si la doublure est lavable, suivez l’étiquette ; si elle ne l’est pas, le pressing doit savoir pourquoi vous la lui confiez.',
      '**Les sièges anciens.** Crin, ressorts, sangles, velours : une bergère offre des creux que l’on ne soupçonne pas. L’assise amovible se retire et s’aspire des deux côtés. Le dessous, garni d’une toile noire, se contrôle à la lampe. La vapeur sèche convient à des textiles robustes, mais pas à toutes les colles, dorures ou soies. Nous préférons renoncer à un passage plutôt que laisser une auréole, et nous vous disons alors ce que l’aspiration et l’isolement du siège peuvent apporter à la place.',
      '**Le bois, la pierre et le métal.** Un marbre de cheminée ou une commode vernie n’hébergent pas de puces : aucun produit à y mettre. L’intérêt se porte sur l’espace entre les pieds du meuble et le mur, là où les moutons de poussière s’accumulent. Demandez de l’aide pour déplacer une armoire lourde, ou laissez-la en place et signalez-la. Un parquet vitrifié s’essuie sans mal ; un parquet ciré réclame davantage de retenue. Dites-nous quel entretien il reçoit : cette information oriente la façon d’appliquer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 16e (75016) : une visite réglée comme un déménagement délicat',
    etapes: [
      { t: 'L’inventaire à distance', x: 'Au téléphone ou par WhatsApp, vous décrivez les pièces, les sols, les animaux et les objets auxquels vous tenez. Des photos des tapis et des sièges nous aident à préparer la visite. Le devis est gratuit : l’appartement est traité **dès 120 € TTC**, une maison se chiffre sur devis. Toute la grille se trouve sur la page [prix d’un traitement anti-puces](/tarifs/puces).' },
      { t: 'La lecture des lieux', x: 'Nous commençons par la place favorite de l’animal, puis nous suivons ses trajets. Joints de parquet, bordures de tapis, dessous de sièges, dressing, chambre d’amis : chaque pièce reçoit une décision, traiter, aspirer ou laisser tranquille. Les objets fragiles sont signalés à ce moment-là, avec vous.' },
      { t: 'L’application mesurée', x: 'Sur les sols et les textiles retenus, un insecticide professionnel agit sur les adultes, et un **régulateur de croissance** empêche les stades jeunes d’arriver au bout de leur développement. La vapeur sèche complète le travail sur les tissus qui la supportent. Les occupants et les animaux restent dehors pendant l’application et jusqu’à l’heure indiquée.' },
      { t: 'Le retour à la vie du salon', x: 'Les tapis reprennent leur place une fois secs, et vous aspirez tous les jours ou tous les deux jours. Quelques puces peuvent encore apparaître pendant deux semaines environ. Un nouveau passage est décidé **si besoin**. Vous conservez l’attestation et la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 16e (75016) : cinq situations types et leur solution',
    cas: [
      { t: 'Situation type : le tapis hérité', x: 'Un tapis sort d’un garde-meuble et retrouve le salon. Deux semaines plus tard, les chevilles démangent. Il a pu transporter des cocons depuis la maison où vivait un chien. On l’isole sur un drap, on aspire ses deux faces, on inspecte le sol voisin. Personne, ici, ne possède d’animal : c’est l’objet qui a une histoire.' },
      { t: 'Situation type : le chien d’un week-end', x: 'Un parent passe trois jours avec son épagneul, qui dort sur le canapé de l’entrée. L’épisode est oublié quand les premières piqûres surviennent. Le périmètre est étroit : l’entrée, le canapé, le couloir. Le parent est prévenu, car son propre logement et son chien ont besoin d’attention eux aussi.' },
      { t: 'Situation type : le retour après huit mois', x: 'Volets fermés tout l’hiver, puis réouverture. Le soir même, des puces sautent sur les mollets des propriétaires. Le dernier séjour s’était fait avec un chat. L’appartement est traité avant le déballage des valises, qui patientent dans la salle de bains carrelée. Notre article sur les [puces au retour de vacances](/blog/puces-retour-de-vacances-logement-vide) détaille ce réveil.' },
      { t: 'Situation type : la chambre sous les toits', x: 'Une ancienne chambre de service sert de réserve à couvertures. Un étudiant s’y installe et se plaint aussitôt. L’appartement familial, quatre étages plus bas, n’a rien. On trie d’abord les textiles stockés, puis on traite la petite pièce. Les couvertures irrécupérables descendent dans des sacs fermés, jamais à découvert dans l’escalier.' },
      { t: 'Situation type : les souris de l’office', x: 'Ni chien ni chat, mais des bruits derrière les placards et des boutons au petit matin. Des rongeurs peuvent porter des puces. Si leurs traces sont confirmées, la [dératisation à Paris 16e](/deratisation/paris-16) et la fermeture des passages accompagnent le traitement des sols. Un seul des deux chantiers ne suffirait pas.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire, locataire, résidence secondaire : qui règle la facture anti-puces dans le 16e ?',
    paras: [
      'L’arrondissement est partagé : **44,4 %** des ménages possèdent leur résidence principale et **48,5 %** la louent. Pour les premiers, la réponse est rapide, puisque l’intérieur de l’appartement est à leur charge. Pour les seconds, tout dépend de l’origine. La loi du 6 juillet 1989 demande au bailleur un logement exempt d’infestation de parasites à la remise des clés ; un foyer apporté ensuite par l’animal du locataire se règle, en principe, du côté du locataire.',
      'La location meublée ajoute une question : à qui sont les tapis et les sièges ? Un canapé fourni par le bailleur figure à l’inventaire. Avant de le laver ou de le jeter, écrivez à son propriétaire et joignez des photos datées. Sans cet accord, un geste bien intentionné peut se transformer en retenue sur le dépôt de garantie. Si la discussion se bloque, l’ADIL de Paris renseigne locataires et bailleurs, et un conciliateur de justice peut les réunir.',
      'Quant au couloir, à l’escalier de service ou à la cave commune, ils dépendent de la copropriété. Le syndic décide du traitement de ces lieux, et la désinsectisation des parties communes compte parmi les charges que le bailleur peut récupérer auprès du locataire. Une résidence secondaire obéit au même principe : l’absence du propriétaire ne transfère pas ses frais au voisin. Le guide [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque configuration.',
    ],
  },
  faq: [
    { q: 'Le traitement va-t-il tacher mon tapis d’Orient ?', a: 'Il ne doit pas être appliqué à l’aveugle sur une pièce de valeur. Montrez-la d’abord au technicien, avec son étiquette ou sa facture si vous l’avez. Selon la fibre et la solidité des teintes, on peut se limiter à l’aspiration des deux faces, au traitement du sol qui se trouve dessous et à un nettoyage confié à un spécialiste.' },
    { q: 'Dois-je faire enlever tous les meubles anciens avant votre passage ?', a: 'Non. Libérez surtout les sols : chaises empilées, petits tapis roulés sur place, bibelots posés en hauteur. Une armoire pleine ou un secrétaire fragile restent où ils sont. Indiquez-nous simplement ce que nous ne devons pas déplacer. Un bois massif posé sur pieds n’est pas un abri à puces, c’est la poussière accumulée dessous qui nous intéresse.' },
    { q: 'Quel est le prix d’un traitement anti-puces dans un grand appartement du 16e ?', a: 'Le tarif commence à **120 € TTC pour un appartement**. Au-delà, la surface à traiter réellement pèse plus que la surface habitable : trois pièces concernées sur sept ne coûtent pas le même effort que sept. Envoyez un plan rapide et quelques photos, le devis est gratuit et vous est donné avant toute décision.' },
    { q: 'Peut-on passer la vapeur sur un canapé en velours ou en soie ?', a: 'Cela dépend du tissu et de sa colle. Un velours synthétique récent supporte en général mieux la chaleur qu’une soie ancienne, qui peut se marquer. Cherchez l’étiquette d’entretien, montrez-nous l’envers d’un coussin. En cas d’hésitation, nous écartons la vapeur et nous misons sur l’aspiration minutieuse des plis et le traitement du sol alentour.' },
    { q: 'Mon immeuble est en 75116 : intervenez-vous comme en 75016 ?', a: 'Oui, sans aucune différence. Le 16e est le seul arrondissement parisien à disposer de deux codes postaux, 75116 au nord et 75016 au sud. Précisez-le avec votre adresse, l’étage et le code d’entrée : une avenue longue peut réserver des surprises au moment de sonner.' },
    { q: 'L’appartement est habité trois mois par an : quand faut-il traiter ?', a: 'Au moment où quelqu’un peut l’occuper ou y revenir ensuite pour aspirer. Traiter puis refermer dix mois prive le logement du passage et du ménage qui font sortir les adultes tardifs. L’idéal est de programmer la visite au début d’un séjour, avant d’ouvrir les chambres inutilisées, avec les valises posées sur un sol dur.' },
    { q: 'Mes voisins ont un chien, mes tapis sont neufs : d’où viennent mes puces ?', a: 'Le voisin n’est pas le premier suspect. Passez en revue vos propres trois derniers mois : un ami venu avec son animal, un fauteuil acheté d’occasion, un séjour dans une maison de campagne, l’arrivée dans un logement où vivait un chat. Une puce ne traverse pas une porte palière bien ajustée ; elle est transportée.' },
    { q: 'Une promenade au bois de Boulogne peut-elle ramener des puces ?', a: 'C’est possible, comme après toute sortie où un chien côtoie d’autres animaux ou fouille des sous-bois ombragés. Cela n’a rien d’automatique. Peignez-le au retour, regardez la base de la queue et le cou, puis parlez prévention avec votre vétérinaire. Il est inutile de renoncer à la balade.' },
    { q: 'Comment protéger mes vêtements suspendus dans un dressing ?', a: 'Ils sont peu concernés tant qu’ils ne touchent pas le sol. Relevez les housses qui traînent, retirez les chaussures et aspirez le fond de la penderie. Lavez ou faites nettoyer ce qui a servi de couchage à l’animal. Des trous dans un cachemire désignent plutôt un insecte mangeur de laine que des puces.' },
    { q: 'La chambre d’amis est toujours fermée : faut-il l’inspecter quand même ?', a: 'Oui, surtout si un visiteur y a dormi avec un animal. Une porte close ralentit la découverte, elle n’élimine rien. Nous regardons le tapis de lit, l’espace sous le sommier et les plinthes. Si la pièce est saine, elle peut rester fermée pendant le traitement des autres et accueillir les objets fragiles.' },
    { q: 'Pouvez-vous venir en urgence dans le 16e un dimanche ?', a: 'Oui, nos équipes travaillent aussi le dimanche et en soirée. Appelez le **07 68 07 72 19** et dites dès le début s’il y a un nourrisson, une personne fragile ou un départ prévu. En attendant, fermez la pièce la plus touchée, gardez un lit propre et aspirez là où vous devez marcher.' },
    { q: 'Mon aide ménagère peut-elle préparer les lieux à ma place ?', a: 'Bien sûr, à condition de lui expliquer ce qu’elle va rencontrer. Laissez une liste écrite : aspirer lentement, relever les rideaux, trier le linge dans des sacs, sortir le sac de l’aspirateur dès la fin. Elle ne doit pulvériser aucun produit. Un pantalon long et des chaussures fermées lui éviteront des piqûres.' },
    { q: 'Peut-on conserver un vieux panier en osier garni de coussins ?', a: 'Le panier se nettoie mal, ses brins retiennent la poussière. Les coussins, eux, passent en machine à 60 °C si leur étiquette le permet. Quand la garniture ne supporte pas ce lavage et que l’animal l’a utilisée pendant l’infestation, le remplacement est le choix raisonnable. Emballez l’ancien avant de traverser l’appartement.' },
    { q: 'Les puces abîment-elles les tapis et les tissus ?', a: 'Non, elles ne mangent ni laine, ni soie, ni coton. Leurs larves se nourrissent des débris qui se trouvent dans les fibres. On peut observer de minuscules points sombres sur un textile clair, qui rougissent sur un papier humide : ce sont des déjections. Une usure en plaques ou des trous nets doivent orienter vers une autre recherche.' },
    { q: 'Faut-il annuler la venue du restaurateur de meubles ou du tapissier ?', a: 'Reportez-la jusqu’à la fin du traitement, ou prévenez-le franchement. Un siège qui part à l’atelier avec des cocons dans sa garniture déplace le problème chez un artisan. À l’inverse, un ouvrage qui revient d’un atelier où vit un chat mérite un contrôle. L’ordre logique : inspection, traitement, quelques semaines de calme, puis restauration.' },
    { q: 'Est-il utile de couvrir les fauteuils avec des draps ?', a: 'Un drap propre protège votre peau et rend les insectes visibles en attendant la visite. Il ne traite rien. Retirez-le en le repliant vers l’intérieur, puis lavez-le aussitôt. Ne laissez pas un tas de housses au pied du siège : vous offririez un second abri à ce que vous cherchez à éliminer.' },
    { q: 'Je loue mon appartement meublé pour des séjours courts : que dire au voyageur piqué ?', a: 'Remerciez-le, demandez une photo et la pièce où cela s’est produit, puis suspendez les arrivées jusqu’à l’inspection. Prévenez la personne chargée du ménage pour que le linge ne voyage pas à découvert. Ni accusation ni promesse avant d’avoir identifié l’insecte : puce et punaise de lit n’appellent pas les mêmes gestes.' },
    { q: 'Combien de temps garder les tapis roulés après l’intervention ?', a: 'Le technicien vous le dit selon ce qui a été appliqué et le séchage constaté. N’allez pas plus vite que la consigne. Un tapis roulé trop longtemps dans un coin échappe à l’aspirateur ; remettez-le donc en place dès que c’est autorisé, puis intégrez-le au ménage quotidien des deux semaines suivantes.' },
    { q: 'Une puce peut-elle transmettre un ver à mon chat ?', a: 'Oui, un ténia nommé **Dipylidium caninum**. Le chat s’infeste en avalant une puce pendant sa toilette ; le cas d’un enfant est rare. Parlez-en au vétérinaire si l’animal est porteur de puces, il jugera de ce qu’il faut faire. Nous traitons votre intérieur, jamais votre animal.' },
    { q: 'Quelles villes et quels arrondissements voisins desservez-vous contre les puces ?', a: 'Autour du 16e, nous allons à [Boulogne-Billancourt](/puces/boulogne-billancourt) et à [Neuilly-sur-Seine](/puces/neuilly-sur-seine) côté bois, dans le [17e](/puces/paris-17) au nord, dans le [15e](/puces/paris-15) et à [Issy-les-Moulineaux](/puces/issy-les-moulineaux) de l’autre côté de la Seine. Tous les arrondissements sont réunis sur la page [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P16, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 16e (75016, 75116) : l’essentiel avant de toucher aux tapis',
      points: [
        '**Le bon réflexe** : repérer où dort l’animal avant de vider toute la maison.',
        '**Le mauvais réflexe** : laver à chaud une laine ou une soie, qui n’y survivrait pas.',
        '**Le vrai foyer** : les stades jeunes, cachés dans les fibres, les joints et la poussière.',
        '**Le tarif** : dès 120 € TTC pour un appartement, devis gratuit sur photo, maison sur devis ([voir les prix](/tarifs/puces)).',
        '**Le duo gagnant** : le vétérinaire pour l’animal, notre équipe pour les sols et les textiles.',
        '**L’après** : aspiration tous les jours ou un jour sur deux, avec quelques puces tardives attendues.',
        '**La garantie** : un an, avec une attestation à conserver.',
      ],
    },
    barometre: 'Les données de logement citées ici sont celles du recensement : elles disent quels intérieurs existent dans le 16e, jamais combien sont touchés. Celles sur l’insecte proviennent d’universités, d’organismes publics et d’encyclopédies, listés plus bas. Pour le calendrier précis d’une génération, lisez [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Vous ne savez pas encore s’il s’agit de puces ? L’outil [identifier un nuisible](/identifier-nuisible) aide à écarter les autres pistes. Le principe général de nos interventions est présenté sur la page [traitement des puces en Île-de-France](/services/puces).',
    methodes: {
      titre: 'Élimination des puces dans un intérieur ancien du 16e : cinq moyens, chacun à sa place',
      intro: 'Tout n’a pas besoin de tout. Un bon traitement ressemble à une ordonnance courte : le moyen juste, au bon endroit, rien pour la forme.',
      items: [
        { t: 'L’aspiration des deux faces', x: 'Elle ouvre chaque chantier. Suceur plat dans les joints, brosse douce sur la laine, envers puis endroit. Le sac fermé quitte l’appartement aussitôt.' },
        { t: 'Le lavage raisonné', x: 'Coton, synthétique, plaids d’animaux : 60 °C si l’étiquette l’indique. Le reste est isolé dans une housse fermée, puis confié à un professionnel du textile.' },
        { t: 'Le traitement des sols', x: 'L’insecticide et son régulateur de croissance visent les plinthes, les joints et les zones sous tapis. La dose et les surfaces respectent la notice du produit.' },
        { t: 'La vapeur sèche', x: 'Elle a sa place sur une assise solide ou un matelas, pas sur une tapisserie fragile. Si une étoffe risque d’en souffrir, nous l’excluons.' },
        { t: 'L’enquête sur la source', x: 'Animal, meuble acheté, logement fermé, rongeurs : sans réponse à cette question, un salon impeccable peut être recolonisé.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir un exterminateur de puces dans le 16e : ce que nous nous engageons à respecter',
      items: [
        { t: 'Vos objets', x: 'Ce que vous désignez comme intouchable le reste. Nous préférons une question de trop à une surprise.' },
        { t: 'Votre discrétion', x: 'Le véhicule peut être banalisé si vous le demandez. L’échange avec le gardien se limite à ce que vous souhaitez lui dire.' },
        { t: 'Votre budget', x: 'Le montant est annoncé dans le devis, gratuit, avant le début du travail. Vous décidez ensuite, sans pression.' },
        { t: 'Vos horaires', x: 'Semaine, soir, samedi, dimanche : le rendez-vous s’accorde avec un séjour court ou une journée de réception.' },
        { t: 'Votre sécurité', x: 'Les techniciens sont titulaires du **Certibiocide**. Ils vous donnent les consignes de sortie, de retour et d’aération.' },
        { t: 'Votre suite', x: 'La garantie dure un an. L’attestation remise peut servir à un bailleur, à un acheteur ou à un gestionnaire.' },
      ],
    },
    attente: {
      titre: 'La veille du traitement dans un appartement du 16e : ce que l’on déplace, ce que l’on laisse',
      faire: [
        'Dresser une **courte liste** des objets fragiles et la remettre au technicien à son arrivée.',
        'Remonter les **rideaux longs** et dégager une bande le long des plinthes.',
        'Aspirer **sous les tapis**, puis jeter le sac fermé dans un conteneur extérieur.',
        'Laver le **couchage de l’animal** et prévoir où il passera la journée.',
        'Vider le bas des **penderies**, là où chaussures et sacs retiennent la poussière.',
      ],
      eviter: [
        'Battre un tapis au **balcon** : œufs et larves tomberaient chez les voisins et sur vos pieds.',
        'Appliquer un **produit ménager** sur une laine ancienne pour gagner du temps.',
        'Transporter des coussins **non emballés** jusqu’à la maison de campagne.',
        'Déplacer un **meuble lourd** seul, au risque de rayer le parquet et de vous blesser.',
        'Mettre en route un **fumigène** : l’université du Kentucky ne le recommande pas contre les puces.',
      ],
      note: 'Sans chien ni chat, commencez par une autre lecture : [d’où viennent les puces dans une maison sans animal](/blog/puces-maison-sans-animal).',
    },
    tarifsIntro: 'Deux appartements du même étage peuvent recevoir deux devis différents : l’un a du carrelage et un panier de chat, l’autre sept pièces de parquet, des tapis et trois chambres occupées. Décrivez les surfaces touchées, pas seulement les mètres carrés du bail. Le devis est gratuit.',
    garantie: {
      titre: 'Garantie d’un an contre les puces à Paris 16e : remettre chaque tapis à sa place, sereinement',
      paras: [
        'Les jours qui suivent, regardez au lieu de deviner. Un drap clair, cinq minutes de marche, un nombre noté sur un papier. Si vous relevez huit puces lundi, trois jeudi et une seule la semaine suivante, la tendance est bonne. Elles proviennent des derniers cocons. Ne remplacez pas l’aspirateur par une seconde application improvisée, qui mettrait vos étoffes en danger.',
        'Si leur présence se prolonge, appelez-nous. Il est normal d’en croiser encore pendant quelques semaines ; au-delà de **quatre semaines**, l’université du Kentucky considère qu’un nouveau traitement peut être nécessaire. La **garantie d’un an** s’applique alors : nous reprenons l’inspection, en particulier dans la pièce laissée de côté la première fois et sur le tapis revenu du nettoyage.',
      ],
    },
    pros: {
      titre: 'Hôtels, bureaux, syndics et gestion de biens dans le 16e : un traitement qui respecte le décor',
      intro: 'Moquettes épaisses, salons de réception, couloirs habillés de tissu : les professionnels de l’arrondissement partagent les soucis des particuliers, avec un public en plus. Chaque dossier est établi sur devis.',
      items: [
        { t: 'Hôteliers', x: 'Le 16e compte 73 hôtels et 3 417 chambres, d’après l’Insee. Bloquez la chambre signalée, gardez le linge dans des sacs fermés et transmettez le numéro des chambres où le même bagage est passé.' },
        { t: 'Bureaux et sièges', x: 'Une salle de réunion moquettée où un collaborateur amène son chien se traite en dehors des heures d’ouverture. Un responsable sur place facilite l’accès et la remise en service.' },
        { t: 'Syndics d’immeubles', x: 'Les tapis d’escalier, avec leurs barres et leurs plis, sont à inspecter si plusieurs habitants signalent des piqûres. Le devis est adressé au syndic, qui autorise les travaux dans les parties communes.' },
        { t: 'Gestionnaires de biens', x: 'Avant l’arrivée d’un locataire dans un meublé, une visite de contrôle peut porter sur les sièges, la literie et les sols, inventaire en main.' },
      ],
    },
    prevention: {
      titre: 'Garder de beaux textiles sans puces : cinq habitudes pour les intérieurs du 16e',
      items: [
        { t: 'Un couchage attitré', x: 'Un chien qui dispose d’un tapis lavable abandonne plus facilement la bergère. Vous n’avez qu’une pièce à laver au lieu de cinq.' },
        { t: 'La quarantaine des achats', x: 'Un fauteuil de brocante ou un kilim ancien s’examine sur un drap blanc avant d’entrer au salon. Aspirez-le, attendez, regardez.' },
        { t: 'Le tapis soulevé', x: 'Deux ou trois fois par saison, repliez un angle et aspirez le sol. C’est l’endroit que le ménage courant oublie.' },
        { t: 'Le calendrier du vétérinaire', x: 'La protection de l’animal se décide avec lui, même pour un chat qui ne sort jamais, et se vérifie avant un voyage.' },
        { t: 'La résidence aérée', x: 'Un logement peu habité gagne à être ouvert et aspiré entre deux séjours, sans oublier la chambre d’amis ni le fond des placards.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 16e : des invités ce soir, des piqûres ce matin',
      paras: [
        'Commencez par choisir une pièce refuge, de préférence sans tapis ni rideau long. Installez-y les affaires propres et fermez les portes des autres. Passez l’aspirateur dans l’entrée et la salle à manger, puis sortez le sac. Pour une **urgence**, nous répondons sept jours sur sept au **07 68 07 72 19** ; une photo envoyée sur WhatsApp aide à fixer la suite.',
        'Reporter un dîner est désagréable, mais installer dix personnes sur un canapé infesté l’est plus encore, pour elles et pour leurs chaussettes. Prévenez vos proches avec simplicité. Si quelqu’un fait une réaction importante, difficulté à respirer comprise, appelez les secours médicaux avant de penser aux tapis.',
      ],
    },
    mairieNote: 'La Ville de Paris entretient le bois de Boulogne, les jardins publics et les rues du 16e ; un problème s’y signale avec DansMaRue. Derrière la porte cochère, les responsabilités deviennent privées : votre logement pour vous ou votre bailleur, la cour et l’escalier pour la copropriété.',
  },
}

export default fiche
