import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('93', 'Seine-Saint-Denis')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un canapé chiné aux Puces, une valise rentrée de Roissy, un cousin hébergé quelques semaines : en Seine-Saint-Denis, la punaise de lit ne manque pas d’occasions de changer d’adresse. Nous lui coupons la route en deux passages, avec un prix écrit et un an de garantie, dans les 39 communes du 93.',
  societe: {
    titre: 'Société de désinsectisation en Seine-Saint-Denis (93) : traiter les punaises de lit sans juger personne',
    paras: [
      'Commençons par ce qui bloque. Dans ce métier, le premier obstacle n’est pas l’insecte, c’est la honte. On cache les piqûres sous les manches, on évite d’inviter, on dort habillé. Or une punaise de lit entre aussi bien dans un appartement impeccable du Raincy que dans une chambre partagée de Saint-Denis. Quand vous nous appelez, vous n’avez rien à justifier : nous cherchons un insecte, pas un coupable.',
      'La Seine-Saint-Denis rassemble **1 704 316 habitants**. Six ménages sur dix y louent leur logement et trois sur dix vivent en HLM. Ces chiffres dictent notre façon de travailler : un constat lisible pour le bailleur, des visites qui tiennent compte des étages voisins, et une feuille de préparation que toute la famille peut suivre, grands-parents compris.',
      'Notre équipe part de **Saint-Maurice**, dans le Val-de-Marne, et rejoint le 93 par l’A86, l’A3 ou l’A4 selon la ville. Le **traitement des punaises de lit** associe la neige carbonique (**cryogénie**), la **vapeur sèche** et, si la colonie est bien installée, un **insecticide professionnel** posé par un technicien titulaire du Certibiocide.',
      'Le tarif ne dépend ni de la ville, ni de l’heure : dès **290 € TTC** pour un studio ou un T1, visite de contrôle comprise, et un devis gratuit pour les logements plus grands. Un autre insecte partage votre cuisine ou votre chambre ? Voyez nos pages [cafards en Seine-Saint-Denis](/cafards/seine-saint-denis) et [puces en Seine-Saint-Denis](/puces/seine-saint-denis).',
    ],
  },
  chiffres: [
    { valeur: '407 483', texte: 'ménages locataires en Seine-Saint-Denis, soit 60,5 % (Insee, 2023). La loi leur garantit un logement sans nuisibles : le bailleur est donc le premier à prévenir.', source: INSEE },
    { valeur: '209 032', texte: 'foyers en HLM loué vide, 31,0 % du total. Traiter une cage d’escalier ensemble y vaut mieux que dix visites isolées.', source: INSEE },
    { valeur: '12 634', texte: 'chambres dans les 107 hôtels du département au 1er janvier 2026, du stade à l’aéroport : des lits qui voient passer le monde entier.', source: INSEE },
    { valeur: '866 €', texte: 'par an et par ménage infesté, c’est la dépense moyenne relevée par l’Anses, avec une bonne part de bombes et de nettoyages sans effet.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Punaises de lit dans le 93 : huit territoires, trente-neuf villes, mille façons d’habiter',
    intro: 'De la Plaine rebâtie autour du stade jusqu’aux maisons de Coubron cernées par la forêt, la Seine-Saint-Denis change de visage à chaque pont. Voici ce que cela implique pour votre lit.',
    zones: [
      {
        nom: 'Le long du périphérique, de Montreuil à Pantin',
        texte: 'Ateliers reconvertis, petits immeubles imbriqués, colocations, cours communes. La densité est celle de Paris, la mobilité aussi. Les briques et les planchers d’anciennes fabriques cachent des fissures que l’on traite une par une à la chaleur. À Bagnolet, de grands hôtels ajoutent leurs voyageurs. Nos pages : [Montreuil](/punaises-de-lit/montreuil), [Bagnolet](/punaises-de-lit/bagnolet), [Les Lilas](/punaises-de-lit/les-lilas), [Le Pré-Saint-Gervais](/punaises-de-lit/le-pre-saint-gervais), [Pantin](/punaises-de-lit/pantin) et [Romainville](/punaises-de-lit/romainville).',
        photo: photo('pantin', 'grands-moulins.jpg', 'Les Grands Moulins de Pantin illuminés au bord du canal de l’Ourcq', 'Les Grands Moulins de **Pantin** : neuf logements sur dix sont ici des appartements, donc neuf sur dix ont un mur commun à surveiller.', 'Benh LIEU SONG (Flickr)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Grands_Moulins_de_Pantin.jpg'),
      },
      {
        nom: 'La Plaine, les Puces et la Seine',
        texte: 'Saint-Denis accueille supporters, étudiants et familles ; Saint-Ouen vend chaque week-end des meubles qui ont déjà vécu plusieurs vies ; Aubervilliers loge chercheurs et étudiants autour du campus Condorcet. Trois raisons de regarder un tissu avant de s’y asseoir. Dans le centre ancien de Saint-Denis, les murs fissurés demandent un vrai travail de rebouchage après le traitement. Nos pages : [Saint-Denis](/punaises-de-lit/saint-denis), [Saint-Ouen-sur-Seine](/punaises-de-lit/saint-ouen-sur-seine), [Aubervilliers](/punaises-de-lit/aubervilliers), [L’Île-Saint-Denis](/punaises-de-lit/l-ile-saint-denis) et [Épinay-sur-Seine](/punaises-de-lit/epinay-sur-seine).',
        photo: photo('saint-ouen-sur-seine', 'puces.jpg', 'Une allée fleurie du marché aux puces de Saint-Ouen', 'Les Puces de **Saint-Ouen** : un fauteuil ancien se retourne et s’éclaire avant de monter dans la camionnette.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_5_March%C3%A9_Paul_Bert_-_Saint-Ouen-sur-Seine_(FR93)_-_2022-06-21_-_1.jpg'),
      },
      {
        nom: 'Le nord : cités-jardins, campus et aérodrome',
        texte: 'Les immeubles de brique de Stains, la cité-jardin de l’Eguillez à Dugny, l’université de Villetaneuse, les ensembles de La Courneuve : on y est locataire, parfois depuis toujours. Le logement a de l’âge, les plinthes ont bougé, les prises aussi. Tout près, l’ancien village des médias remplit ses premiers appartements. Nos pages : [Stains](/punaises-de-lit/stains), [Villetaneuse](/punaises-de-lit/villetaneuse), [La Courneuve](/punaises-de-lit/la-courneuve), [Dugny](/punaises-de-lit/dugny) et [Le Bourget](/punaises-de-lit/le-bourget).',
        photo: photo('stains', 'marcel-pointet.jpg', 'L’immeuble de brique de la place Marcel-Pointet, dans la cité-jardin de Stains', 'La cité-jardin de **Stains** : dans la brique et le bois anciens, la vapeur suit chaque joint.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_2_Place_Marcel_Pointet_-_Stains_(FR93)_-_2022-08-15_-_1.jpg'),
      },
      {
        nom: 'Le cœur du département, autour de Bobigny',
        texte: 'Dalles et tours d’un côté, rues de meulière de l’autre. À Drancy ou à Bondy, on passe du grand ensemble au pavillon en traversant un canal ou une voie ferrée. Le même technicien doit donc savoir lire deux bâtiments dans la même matinée. À Bobigny, la hauteur des immeubles impose un relevé par colonne. Nos pages : [Bobigny](/punaises-de-lit/bobigny), [Drancy](/punaises-de-lit/drancy), [Bondy](/punaises-de-lit/bondy), [Noisy-le-Sec](/punaises-de-lit/noisy-le-sec) et [Le Blanc-Mesnil](/punaises-de-lit/le-blanc-mesnil).',
        photo: photo('bobigny', 'chemin-vert.jpg', 'Les tours de la dalle du Chemin-Vert à Bobigny', 'La dalle du Chemin-Vert à **Bobigny** : une tour se lit de bas en haut, le long de ses gaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Chemin_Vert_-_Bobigny_(FR93)_-_2022-08-06_-_1.jpg'),
      },
      {
        nom: 'Vers Roissy : le RER B et les hôtels',
        texte: 'Parc des expositions, zone de Paris-Nord 2, plateforme aéroportuaire : dans ce coin du département, un lit peut changer d’occupant chaque soir. Ceux qui y travaillent rentrent ensuite dormir ailleurs ; un contrôle du sac au retour leur évite bien des soucis. Au sud, des rues entières de pavillons vivent à un autre rythme. Nos pages : [Aulnay-sous-Bois](/punaises-de-lit/aulnay-sous-bois), [Sevran](/punaises-de-lit/sevran), [Villepinte](/punaises-de-lit/villepinte) et [Tremblay-en-France](/punaises-de-lit/tremblay-en-france).',
      },
      {
        nom: 'La forêt de Bondy et ses hauteurs',
        texte: 'Grandes copropriétés à Clichy-sous-Bois, maisons sur le plateau à Montfermeil, village à Coubron : les logements s’opposent, la forêt les rassemble. Rassurez-vous, les punaises rencontrées en promenade ne sont pas celles du matelas ; une [punaise des bois](/blog/punaises-des-bois-maison) ne pique pas les dormeurs. Nos pages : [Clichy-sous-Bois](/punaises-de-lit/clichy-sous-bois), [Montfermeil](/punaises-de-lit/montfermeil), [Coubron](/punaises-de-lit/coubron), [Livry-Gargan](/punaises-de-lit/livry-gargan) et [Vaujours](/punaises-de-lit/vaujours).',
      },
      {
        nom: 'L’est résidentiel, du plateau d’Avron au canal',
        texte: 'Villas du Raincy tracées sur les allées d’un ancien parc, pavillons à flanc de coteau, petites résidences près des gares du RER E. On y garde ses meubles longtemps, et la cave aménagée devient parfois une chambre d’étudiant. C’est elle que nous demandons à voir quand personne ne comprend d’où viennent les boutons. Nos pages : [Rosny-sous-Bois](/punaises-de-lit/rosny-sous-bois), [Villemomble](/punaises-de-lit/villemomble), [Le Raincy](/punaises-de-lit/le-raincy), [Gagny](/punaises-de-lit/gagny) et [Les Pavillons-sous-Bois](/punaises-de-lit/les-pavillons-sous-bois).',
        photo: photo('les-pavillons-sous-bois', 'canal.jpg', 'Le canal de l’Ourcq bordé de maisons récentes aux Pavillons-sous-Bois', 'Le canal de l’Ourcq aux **Pavillons-sous-Bois** : dans une maison récente, on commence par les lits, pas par les murs.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Les_Pavillons-sous-Bois_-_le_canal_de_l_Ourcq_02.jpg'),
      },
      {
        nom: 'Les rives de la Marne',
        texte: 'Noisy-le-Grand juxtapose un vieux centre de maisons, la dalle du Mont d’Est et les immeubles spectaculaires du Pavé-Neuf. En face et en aval, les communes descendent vers la rivière avec leurs jardins. Nous passons par l’A4, et la tournée relie facilement les deux rives. Nos pages : [Noisy-le-Grand](/punaises-de-lit/noisy-le-grand), [Neuilly-sur-Marne](/punaises-de-lit/neuilly-sur-marne), [Neuilly-Plaisance](/punaises-de-lit/neuilly-plaisance) et [Gournay-sur-Marne](/punaises-de-lit/gournay-sur-marne).',
        photo: photo('noisy-le-grand', 'ancienne-mairie.jpg', 'L’ancienne mairie de Noisy-le-Grand et son horloge', 'L’ancienne mairie de **Noisy-le-Grand** : du pavillon à la dalle, la méthode change en quelques rues.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_Mairie_Noisy_Grand_11.jpg'),
      },
    ],
  },
  local: {
    titre: 'Comment les punaises de lit circulent en Seine-Saint-Denis : le département raconté par ses logements',
    paras: [
      '**On construit, donc on emménage.** Le parc est passé de 627 186 logements en 2012 à **728 182** en 2023. Chaque programme livré déclenche une vague de camions. Un immeuble sorti de terre n’abrite aucune punaise ; six mois plus tard, tout dépend des sommiers qui y sont entrés.',
      '**On partage.** Des couples avec enfants forment **29,9 %** des ménages, et les familles monoparentales **15,4 %**. Deux enfants par chambre, un lit gigogne, un matelas sorti pour le week-end : les couchages se touchent, les insectes passent de l’un à l’autre. Nous traitons alors la chambre comme un seul grand lit, tiroirs, peluches et tapis compris, au lieu de nous limiter à l’enfant qui se plaint.',
      '**On héberge.** Un frère entre deux baux, une tante venue pour des soins, un ami de passage : l’hospitalité est une force du département. Elle demande un geste, un seul, à faire sans gêne. Le bagage de l’invité reste dans l’entrée, son linge part en machine à 60 °C, et tout le monde dort mieux.',
      '**On chine.** Entre Saint-Ouen et les ressourceries de quartier, le mobilier circule, et c’est une bonne chose pour le portefeuille. Encore faut-il choisir : le bois se nettoie et se contrôle ; la mousse, le crin et les ressorts gardent leurs secrets. Notre article sur le [canapé infesté](/blog/punaises-de-lit-canape) montre où glisser la lampe avant de sortir le billet.',
      '**On voyage, et l’on reçoit ceux qui voyagent.** Saint-Denis aligne 17 hôtels, Bagnolet six établissements et **1 630 chambres** à eux seuls. Un grand match peut tout remplir en une soirée. Pour l’hôtelier, la prévention tient dans un planning : un étage contrôlé par semaine, une fiche signée, aucune chambre oubliée.',
      '**On prend le RER.** La ligne B relie l’aéroport au reste du département, et la question revient sans cesse : peut-on attraper des punaises dans le train ? C’est possible, rare, et cela ne justifie ni panique ni aérosol. Une punaise cherche un dormeur immobile, pas un voyageur debout.',
      '**On étudie.** Villetaneuse, Saint-Denis, Aubervilliers et Noisy-le-Grand attirent des étudiants ; le département compte **231 686** jeunes de 15 à 24 ans. En résidence, prévenez l’accueil avant vos voisins de couloir : lui seul peut faire vérifier les chambres mitoyennes sans déclencher une rumeur.',
      '**Le bâti d’après-guerre pèse lourd.** L’Insee dénombre **190 874** résidences principales achevées entre 1946 et 1970, puis **186 245** entre 1971 et 1990 : plus de la moitié du parc. Panneaux préfabriqués, joints entre dalles, coffres techniques : l’insecte n’a pas besoin d’une porte. Nous inspectons donc les murs mitoyens avant de regarder les murs de façade.',
      '**Des copropriétés sous tension.** À Clichy-sous-Bois ou à Montfermeil, un même palier peut réunir un propriétaire, un locataire et un logement vide. Trois interlocuteurs pour un seul insecte. Le compte rendu que nous rédigeons sert à les réunir autour des mêmes faits.',
      '**Et l’on tarde à en parler.** L’Anses rappelle que ces insectes n’ont rien à voir avec l’hygiène. Pourtant, le silence reste leur meilleur allié : chaque femelle pond de 200 à 500 œufs au cours de sa vie. Un message envoyé la première semaine vaut mieux qu’une chambre vidée au bout de six mois.',
    ],
  },
  intervention: {
    titre: 'Punaises de lit en Seine-Saint-Denis : ce que fait notre technicien chez vous, étape par étape',
    etapes: [
      { t: '1. Il écoute, puis il chiffre', x: 'Qui se gratte, où, depuis quand ; combien de personnes dorment là. Une photo complète le récit. Le devis part ensuite par écrit, sans frais et sans relance pressante.' },
      { t: '2. Il cherche avant de traiter', x: 'Lampe rasante, spatule fine, ruban adhésif. Les lits sont ouverts un à un, puis les meubles proches, puis les murs partagés avec un voisin. Vous voyez ce qu’il voit.' },
      { t: '3. Il traite tout ce qui abrite la colonie', x: 'La neige carbonique, à environ −78 °C, s’occupe des matelas et des tissus. La vapeur descend dans les assemblages. Un produit professionnel ferme les fissures quand c’est justifié.' },
      { t: '4. Il revient contrôler', x: 'Entre 10 et 15 jours plus tard, il reprend chaque cachette et neutralise les jeunes larves. L’attestation est signée ce jour-là, et la garantie d’un an débute.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit dans le 93 : des situations types, des réponses précises',
    cas: [
      { t: 'Cinq personnes dans un T3', x: 'Trois couchages dans la même chambre, un canapé-lit au salon. Nous avançons lit par lit et la famille rentre ensuite dormir chez elle.' },
      { t: 'Un canapé acheté le dimanche', x: 'Livré, déplié, puis des piqûres. On isole le meuble sans le déménager, on le traite au froid et l’on vérifie le mur derrière lui.' },
      { t: 'Une chambre louée chez l’habitant', x: 'Le propriétaire occupe le reste du pavillon. La pièce louée et sa chambre sont inspectées le même jour, car le couloir est commun.' },
      { t: 'Un studio d’étudiant à Villetaneuse', x: 'Une pièce, un lit, un bureau : **290 € TTC**, contrôle compris. L’attestation part à la résidence ou au bailleur.' },
      { t: 'Un hôtel près du parc des expositions', x: 'Client mécontent, chambre 4 fermée. Froid sur la tête de lit et le porte-bagages, inspection de la 3, de la 5 et des chambres au-dessus.' },
      { t: 'Un foyer ou une résidence sociale', x: 'Plusieurs chambres identiques, un seul local de linge. Le planning suit les étages, et le chariot de blanchisserie est contrôlé lui aussi.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie le traitement des punaises de lit en Seine-Saint-Denis ? La réponse selon votre statut',
    paras: [
      '**Vous louez à un particulier.** L’article 6 de la loi du 6 juillet 1989 l’oblige à fournir un logement décent, sans nuisibles. Racontez-lui les faits par écrit et proposez-lui notre devis : un propriétaire qui voit un montant et une date décide plus vite qu’un propriétaire qui lit une plainte.',
      '**Vous êtes en HLM.** Trois foyers du département sur dix sont dans ce cas. Signalez le problème à l’agence de votre bailleur, demandez un numéro de dossier, relancez avec ce numéro. Si deux voisins font la même démarche la même semaine, la cage d’escalier devient un sujet, et non plus votre seul appartement.',
      '**Vous possédez votre logement.** C’est le cas de **253 015** ménages. Le traitement des pièces privatives vous revient. Dans une copropriété, inscrivez la question à l’ordre du jour dès qu’un deuxième lot est touché : des frais répartis pèsent moins que des traitements dispersés.',
      '**Vous êtes hébergé ou sous-locataire.** Votre position est plus fragile, votre droit à dormir sans piqûres est le même. Une assistante sociale ou une permanence juridique de votre ville peut écrire avec vous. Conservez les photos datées, elles parlent d’elles-mêmes.',
      '**Le bailleur ne répond pas.** Le site de l’État stop-punaises.gouv.fr décrit les recours et donne le numéro de la ligne nationale. Vous pouvez aussi lire notre dossier [location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement des punaises de lit dans le 93 ?', a: 'Un studio ou un T1 coûte **290 € TTC** au départ, avec deux passages compris et un an de garantie. À partir du T2, nous établissons un devis gratuit selon les pièces et l’étendue ([tarifs](/tarifs/punaises-de-lit)).' },
    { q: 'Venez-vous dans toute la Seine-Saint-Denis ?', a: 'Oui, dans les 39 communes, de L’Île-Saint-Denis à Coubron. Pierrefitte-sur-Seine, réunie à Saint-Denis depuis 2025, est évidemment desservie.' },
    { q: 'Êtes-vous installés dans le département ?', a: 'Non, et nous préférons le dire : notre base est à Saint-Maurice, dans le Val-de-Marne, commune proche de Montreuil et de Bagnolet. Le déplacement est compris dans le prix.' },
    { q: 'Peut-on vous appeler le soir ou un jour férié ?', a: 'Oui. Nous travaillons chaque jour de la semaine, y compris tard, et ces horaires ne sont pas facturés davantage. C’est utile quand toute la famille travaille en journée.' },
    { q: 'Nous sommes six dans le logement : est-ce plus cher ?', a: 'Le nombre d’habitants ne change pas le tarif en lui-même. Ce sont les couchages, les pièces atteintes et l’ancienneté de la colonie qui comptent dans le devis.' },
    { q: 'Les punaises de lit viennent-elles d’un manque de propreté ?', a: 'Non. Elles suivent la chaleur et le gaz carbonique d’un dormeur. Le désordre leur offre davantage de cachettes, rien de plus : un logement parfaitement tenu peut être infesté.' },
    { q: 'Peut-on acheter un meuble aux Puces de Saint-Ouen sans crainte ?', a: 'Un buffet, une table ou un miroir, oui, après un examen des joints et des tiroirs. Pour un siège rembourré, demandez à le retourner et cherchez des points noirs sous la toile du dessous.' },
    { q: 'Que faire d’un matelas infesté ?', a: 'Le laisser dans la chambre jusqu’à notre visite. Il se traite sur place, au froid ou à la vapeur, sauf s’il est déchiré ou hors d’usage. Le descendre dans le hall exposerait tout l’immeuble ([faut-il le jeter ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)).' },
    { q: 'J’héberge un proche qui a peut-être des punaises : comment réagir ?', a: 'Avec tact et méthode. Son sac reste dans l’entrée, ses vêtements passent à 60 °C, son couchage est contrôlé au bout de quelques nuits. Proposez-lui aussi de faire vérifier son propre logement.' },
    { q: 'Mon bailleur social a déjà traité, mais les piqûres reprennent. Pourquoi ?', a: 'Trois pistes : une seconde visite qui n’a pas eu lieu, un voisin non contrôlé, un meuble revenu du dehors. Notre inspection sert à trancher, et le constat relance le dossier ([le retour des punaises](/blog/punaises-de-lit-reviennent-apres-traitement)).' },
    { q: 'Combien de temps faut-il pour s’en débarrasser ?', a: 'Comptez au minimum l’intervalle entre les deux passages, soit 10 à 15 jours, puis quelques semaines de surveillance. Un grand logement très atteint peut demander un suivi plus long, annoncé dès le devis.' },
    { q: 'Le froid tue-t-il aussi les œufs ?', a: 'Oui, quand la neige carbonique les touche. Un œuf collé au fond d’une fente peut y échapper, d’où l’intérêt du second passage, calé sur la durée d’éclosion ([comprendre la cryogénie](/blog/cryogenie-punaises-de-lit)).' },
    { q: 'Les bombes du supermarché fonctionnent-elles ?', a: 'Elles touchent ce que vous voyez et font fuir le reste dans les cloisons. Les œufs, eux, n’en souffrent guère. Un seul aérosol peut ainsi transformer une chambre à traiter en trois.' },
    { q: 'Un bébé dort dans la pièce : quelle méthode ?', a: 'La vapeur sèche et le froid, sans insecticide près du berceau. Prévoyez une autre pièce pour la durée du travail et gardez la turbulette lavée dans un sac fermé jusqu’au soir.' },
    { q: 'Peut-on attraper des punaises de lit dans le RER B ?', a: 'C’est possible mais rare, car personne n’y dort assez longtemps pour qu’une colonie s’y établisse. Évitez de poser votre manteau sur un siège en tissu usé, et gardez vos inspections pour la chambre.' },
    { q: 'Mon hôtel de Seine-Saint-Denis reçoit une plainte : par où commencer ?', a: 'Changez le client de chambre, pas de voisin : choisissez-en une à un autre étage. Fermez la première, laissez-y le linge en sacs et appelez-nous. Le contrôle des pièces mitoyennes se fait dans la même visite.' },
    { q: 'Comment être certain qu’il s’agit bien d’une punaise de lit ?', a: 'Par une photo nette ou un spécimen conservé. Taille de 5 à 7 mm, corps ovale et plat, pas d’ailes, pas de saut. Si elle bondit, pensez à la puce ([à quoi elle ressemble](/blog/punaise-de-lit-a-quoi-ca-ressemble)).' },
    { q: 'La détection canine est-elle utile en HLM ?', a: 'Elle l’est quand il faut contrôler plusieurs étages sans savoir où chercher. Le bailleur peut la demander sur devis, puis limiter le traitement aux logements signalés par le chien et confirmés à la lampe.' },
    { q: 'Que contient l’attestation remise à la fin ?', a: 'L’adresse, les dates des deux passages, les pièces concernées et la technique employée. Elle sert auprès du propriétaire, d’une école, d’un employeur ou d’un nouveau bailleur.' },
    { q: 'Puis-je faire traiter sans que mes voisins le sachent ?', a: 'Oui : demandez un véhicule discret au moment de la réservation. Nous vous conseillerons malgré tout d’en parler au voisin de mur, car son logement peut être la source ou la prochaine étape.' },
    { q: 'Je viens d’emménager dans un immeuble neuf de la Plaine et je suis piqué : est-ce possible ?', a: 'Oui. L’insecte est arrivé avec un meuble, le vôtre ou celui d’un voisin de palier. Inspectez d’abord le couchage et le canapé, puis prévenez le gestionnaire : dans un immeuble qui se remplit, une alerte rapide protège tous les étages.' },
    { q: 'Un pavillon divisé en plusieurs logements se traite-t-il en une fois ?', a: 'C’est préférable. Les cloisons ajoutées après coup laissent des vides où l’insecte circule. Nous visitons chaque logement le même jour, avec l’accord de ses occupants, et le propriétaire reçoit un relevé unique.' },
  ],
  faqComplete: true,
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Punaises de lit en Seine-Saint-Denis (93) : la page en six lignes',
      points: [
        '**Votre budget** : studio ou T1 dès 290 € TTC, [devis gratuit](/tarifs/punaises-de-lit) au-delà.',
        '**Votre ville** : une page dédiée pour chacune des 39 communes.',
        '**Votre emploi du temps** : visites possibles chaque jour, soir compris, sans majoration.',
        '**Votre logement** : deux passages, à 10 à 15 jours d’écart, avec contrôle des murs mitoyens.',
        '**Votre santé** : méthodes sans insecticide disponibles près des enfants et des personnes fragiles.',
        '**Votre dossier** : constat, attestation et garantie d’un an, le tout par écrit.',
      ],
    },
    barometre: 'Envie de vérifier nos chiffres ou d’en trouver d’autres ? Ils sont réunis, avec leurs sources, dans le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
    interventionNote: 'La colonie n’est pas toujours dans le lit. Dans un hôtel, nous l’avons retrouvée derrière [une goulotte électrique](/blog/punaises-de-lit-introuvables-goulotte-hotel), à l’abri de tous les regards.',
    methodes: {
      titre: 'Quel traitement des punaises de lit pour un logement de Seine-Saint-Denis ?',
      intro: 'La question n’est pas « quel est le produit le plus fort ? », mais « où l’insecte peut-il se cacher ici ? ». Une chambre pleine de peluches et une chambre d’hôtel dépouillée n’appellent pas la même réponse.',
      items: [
        { t: 'Quand la chambre est pleine : la neige carbonique', x: 'Elle passe sur les matelas empilés, les jouets, les cartons de livres et les sièges. Rien n’est mouillé, rien ne sent, et le couchage sert de nouveau très vite.' },
        { t: 'Quand le logement est ancien : la vapeur sèche', x: 'Meulière, parquet, lambris, vieux placards : la chaleur s’insinue dans le joint et y reste le temps nécessaire. Le geste est lent, c’est ce qui fait son efficacité.' },
        { t: 'Quand la colonie est partout : l’insecticide professionnel', x: 'Il complète le reste, en ligne fine, dans les fissures et derrière les plinthes. Vous recevez les consignes d’absence et d’aération avant qu’il ne soit ouvert.' },
        { t: 'Quand l’immeuble entier est concerné : le plan d’ensemble', x: 'Même technicien, même semaine, même relevé pour toutes les portes. Le détail de chaque technique est sur la page [cryogénie](/services/cryogenie-punaises-de-lit).' },
      ],
      note: 'Allergie, grossesse, traitement lourd, animal en cage : une phrase au téléphone suffit pour que la méthode soit adaptée avant notre venue.',
    },
    pourquoi: {
      titre: 'Notre entreprise anti-punaises de lit dans le 93 : quatre engagements à vérifier',
      items: [
        { t: 'Parler clairement', x: 'Pas de jargon ni de sigles. Les consignes tiennent sur une feuille et se comprennent à tout âge ; nous les répétons au téléphone si besoin.' },
        { t: 'Dire quand ce n’en est pas une', x: 'Une photo d’anthrène ou de blatte ne vous vaudra aucun devis « punaises ». Vous saurez simplement de quel insecte il s’agit.' },
        { t: 'Tenir le prix annoncé', x: 'Il est écrit avant notre départ de Saint-Maurice. Un escalier sans ascenseur ou un dimanche soir ne le modifie pas.' },
        { t: 'Montrer notre travail', x: 'Un foyer pour enfants traité au froid, un sommier repris latte par latte : nos [récits d’intervention](/blog/cryogenie-punaises-de-lit-foyer-enfants) sont illustrés par nos propres photos.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien en Seine-Saint-Denis : cinq choses à faire, cinq à éviter',
      faire: [
        'Garder chacun son lit et sa chambre habituelle.',
        'Regrouper le linge en sacs noués, étiquetés « à laver » ou « propre ».',
        'Aspirer les insectes visibles, puis jeter le sac fermé hors du logement.',
        'Prévenir l’agence du bailleur et noter le numéro du dossier.',
        'Dégager un passage autour des lits, sans vider la pièce.',
      ],
      eviter: [
        'Brûler, tremper ou bomber un meuble soi-même.',
        'Déposer un canapé au pied de l’immeuble sans prévenir la collecte.',
        'Confier les enfants avec leurs couettes et leurs oreillers.',
        'Attendre le retour du gardien ou la fin des vacances.',
        'Accuser un voisin avant toute inspection.',
      ],
      note: 'Un vêtement qui supporte 60 °C se lave ; un doudou fragile passe au congélateur à −20 °C, au moins 72 h. Entre les deux, le guide [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) répond cas par cas.',
    },
    tarifsIntro: 'Aubervilliers ou Vaujours, rez-de-chaussée ou dixième étage : le tarif du studio reste le même. Les autres logements sont chiffrés gratuitement.',
    garantie: {
      titre: 'Un an de garantie en Seine-Saint-Denis : comment elle fonctionne',
      paras: [
        'Elle démarre à la signature de l’attestation, lors du second passage. Si vous revoyez un insecte vivant dans une pièce traitée durant les douze mois qui suivent, une photo suffit à déclencher un nouveau contrôle, gratuit. Nous reprenons le relevé initial et comparons.',
        'La garantie ne peut pas surveiller la porte d’entrée à votre place. Un matelas récupéré, une valise posée sur le lit ou un logement voisin resté fermé peuvent ramener des punaises. Dans ce cas, nous vous disons franchement ce que nous observons, et nous vous aidons à convaincre le bailleur d’agir à la source.',
      ],
    },
    pros: {
      titre: 'Hôtels, résidences, bailleurs, associations : l’appui professionnel contre les punaises dans le 93',
      items: [
        { t: 'Hôtels du stade, du Bourget et de Roissy', x: 'Contrôle par étage, fiche pour l’équipe de ménage, intervention sans enseigne visible, document daté pour répondre à la clientèle.' },
        { t: 'Résidences étudiantes et foyers', x: 'Un calendrier établi avec la direction, une réunion d’information, puis des chambres traitées par séries.' },
        { t: 'Bailleurs sociaux et syndics', x: 'Relevé par colonne, rappel des absents, bilan chiffré par bâtiment. Vous savez à tout moment quelles portes restent à voir.' },
        { t: 'Ressourceries et associations', x: 'Zone de tri séparée, contrôle des meubles rembourrés à l’arrivée, traitement au froid des lots douteux.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les punaises de lit en Seine-Saint-Denis : six réflexes pour une maison où l’on reçoit',
      liste: [
        '**Un crochet par invité** : manteaux et sacs suspendus, jamais entassés sur un lit.',
        '**Un siège chiné** : retourné, éclairé, brossé avant de franchir la porte.',
        '**Une valise rentrée de Roissy** : vidée près de la machine, puis aspirée.',
        '**Un lit gigogne** : ouvert et inspecté chaque mois, roulettes comprises.',
        '**Une prise ou une plinthe qui baille** : refermée au mastic.',
        '**Une piqûre inexpliquée** : datée, photographiée, et suivie d’un contrôle du sommier.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit en Seine-Saint-Denis : un appel, et l’on s’organise',
      paras: [
        'Le numéro est le **07 68 07 72 19**, pour la voix comme pour WhatsApp. Envoyez l’insecte, la chambre vue de la porte et le nom de votre ville. Vous recevez un avis, un montant et une proposition de rendez-vous ; à vous de décider.',
        'Signalez ce qui ne peut pas attendre : un enfant couvert de boutons, une sortie d’hôpital, une chambre d’hôtel réservée pour un soir de match, un départ du logement déjà programmé. Nous ajustons l’ordre de nos visites en conséquence. Et si le doute porte sur la santé, consultez d’abord : le traitement du logement ne remplace pas l’avis d’un médecin.',
      ],
    },
    mairieNote: '**Vos appuis en Seine-Saint-Denis** : le site public **stop-punaises.gouv.fr** et sa ligne d’information, l’agence de votre bailleur social, les travailleurs sociaux de votre ville. Avant de sortir un meuble infesté, enveloppez-le, inscrivez « punaises » dessus et prenez rendez-vous avec le service des encombrants.',
  },
}

export default fiche
