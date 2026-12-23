import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92020',
  signes: {
    titre: 'Punaises de lit à Châtillon : six indices à relever dans une résidence récente ou ancienne',
    intro: 'Un immeuble livré dans les années 1990 n’a ni moulures ni parquet cloué, mais il a ses propres recoins. Voici où poser les yeux dans un logement châtillonnais, en allant de l’insecte visible au foyer installé.',
    items: [
      'Brune, plate, longue de 5 à 7 mm, elle se laisse surprendre derrière la tête de lit ou dans le rail d’un placard coulissant. **Repue, elle gonfle et vire au rouge sombre.**',
      'Claires comme une rognure d’ongle, de 1,5 à 4,5 mm selon leur âge. Elles restent près du repas : ourlet du sommier, dessous du cache-sommier, pied de lit côté mur.',
      'Un millimètre à peine, d’un blanc laiteux, soudés à leur support. Dans une chambre moquettée, écartez les poils le long de la baguette : c’est là qu’ils tiennent.',
      'On dirait un feutre fin qui aurait touché le tissu. Regardez la couture du matelas, puis l’arrière du chevet et la toile tendue sous le lit.',
      'Elles se voient au réveil, sur la peau restée hors de la couette. Aucun médecin ne peut nommer l’insecte à leur seule forme : cherchez toujours une deuxième preuve.',
      'Mues, œufs, taches et insectes vivants dans le même angle de sommier : la colonie s’est fixée. Photographiez, reposez le matelas, **ne secouez rien**.',
    ],
  },
  chiffres: {
    titre: 'Châtillon et les punaises de lit : le parc de logements lu en neuf lignes',
    intro: 'Moins de logements sociaux, davantage de studios, plus d’habitants qui vivent seuls : en onze ans, Châtillon a changé. Le recensement ne parle pas d’insectes, mais il montre où une inspection doit insister.',
    lignes: [
      { i: 'Personnes vivant seules', v: '7 764, soit 44,0 % des ménages', x: 'Elles étaient 5 801 en 2012. Sans second dormeur pour comparer ses boutons, on met plus de temps à comprendre.' },
      { i: 'Logements d’une pièce', v: '2 412, soit 13,9 %', x: 'Le bureau, la penderie et le couchage partagent les mêmes murs : aucune zone ne peut être laissée de côté.' },
      { i: 'Résidences bâties entre 1991 et 2005', v: '4 881, soit 28,2 %', x: 'C’est la première tranche d’âge du parc. Cloisons creuses, placards coulissants et goulottes y remplacent les vieilles lames de bois.' },
      { i: 'Résidences bâties entre 1946 et 1970', v: '4 368, soit 25,3 %', x: 'Des étages identiques et des tuyaux alignés : le logement du dessous se contrôle au même endroit que le vôtre.' },
      { i: 'Appartements', v: '16 032, soit 85,0 %', x: 'Un palier relie toujours au moins deux portes. Le voisin est un informateur précieux, pas un suspect.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '2 119, soit 12,2 %', x: 'Livraisons, meubles en kit, literie d’occasion : les premiers mois concentrent les entrées d’objets.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '15,9 ans', x: 'La literie, elle, n’a pas toujours suivi. Un sommier ancien offre des agrafes et des toiles distendues où se loger.' },
      { i: 'Logements HLM loués vides', v: '2 955, soit 17,0 %', x: 'Ils étaient 4 059 en 2012. Leurs occupants y sont depuis 16,7 ans en moyenne et connaissent bien leur escalier.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 174 chambres', x: 'Peu d’adresses, mais des chambres occupées à la chaîne : chaque départ devrait s’accompagner d’un regard sous le matelas.' },
    ],
    note: 'Source : Insee, recensement de 2023 pour les logements et les ménages, parc hôtelier au 1er janvier 2026. Ces lignes décrivent des murs et des habitants, pas une carte des infestations. Les données nationales sur l’insecte sont réunies dans notre [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Studio, duplex ou maison du marché : traiter les punaises de lit selon votre adresse à Châtillon',
    intro: 'Deux logements de même surface peuvent demander deux journées très différentes. Ce tableau vous aide à préparer la conversation avec le technicien.',
    lignes: [
      { l: 'Studio-bureau près du terminus', risque: 'Chaise de travail, clic-clac, étagère au-dessus de l’oreiller', methode: '**Froid** sur l’assise et la literie, vapeur au pied des cloisons', preparer: 'Débrancher le poste de travail, libérer le dessous du bureau' },
      { l: 'Deux-pièces des années 1990', risque: 'Moquette tendue, rail de placard, coffre de volet roulant', methode: '**Vapeur sèche** en bord de moquette, neige carbonique dans les rails', preparer: 'Vider le bas du placard, laisser les portes démontables accessibles' },
      { l: 'Trois-pièces le long de la coulée verte', risque: 'Chambre principale puis chambre d’enfant', methode: 'Cryogénie si le foyer est jeune, protocole mixte sinon', preparer: 'Rassembler les peluches dans un sac, sans les changer de pièce' },
      { l: 'Appartement du centre à l’escalier étroit', risque: 'Plinthes épaisses, marche de seuil, vieux sommier', methode: '**Vapeur** dans les joints du bois', preparer: 'Garder le matelas chez soi : aucun transport dans la cage' },
      { l: 'Maison agrandie vers la Folie Desmares', risque: 'Raccord entre l’ancien mur et l’extension', methode: 'Contrôle étage par étage, traitement des seules pièces atteintes', preparer: 'Noter qui dort où, y compris le week-end' },
      { l: 'Deux lots voisins dans une copropriété', risque: 'Gaine commune et mur mitoyen des chambres', methode: 'Deux interventions rapprochées, même méthode', preparer: 'Échanger les numéros, fixer une date commune' },
    ],
    fin: 'Un doute sur la bonne ligne ? Envoyez la photo du lit et une phrase sur l’immeuble au 07 68 07 72 19. Le chiffrage est gratuit et le [détail des tarifs](/tarifs/punaises-de-lit) reste consultable à tout moment.',
  },
  guide: {
    titre: 'Châtillon au jour le jour : le guide anti-punaises de lit du télétravailleur, du voisin et du copropriétaire',
    intro: 'Pas de liste d’interdits. Sept moments ordinaires, avec chaque fois un geste précis qui évite des semaines d’ennuis.',
    blocs: [
      {
        t: 'Travailler à un mètre de son lit : la chaise de bureau, deuxième matelas',
        paras: [
          'Dans 2 412 logements châtillonnais, une seule pièce fait tout. On y dort, on y dîne, on y tient ses réunions. La chaise de travail, rembourrée et immobile huit heures par jour, devient alors une cachette sérieuse : mousse tiède, coutures épaisses, dessous garni d’agrafes. Retournez-la une fois par mois et éclairez le tissu noir tendu sous l’assise.',
          'Le caisson à tiroirs mérite la même attention, surtout s’il touche le sommier. Laissez une largeur de main entre le lit et le bureau. Ce vide ne bloque pas l’insecte, qui sait marcher, mais il vous donne un couloir facile à aspirer et à surveiller.',
          'Quand un traitement est prévu, pensez au matériel. La **neige carbonique** se travaille sans eau, ce qui rassure autour d’un écran, mais le technicien a besoin d’un poste débranché. Sauvegardez, coupez la multiprise, rangez les câbles dans une boîte. Dites-lui aussi quel jour vous retournez sur site : un ordinateur portable et sa housse font l’aller-retour avec vous, et la housse se contrôle comme un bagage. Quant au fauteuil trouvé sur une annonce, dans le même tissu que celui du bureau, passez votre tour : l’envers de l’assise ne se vérifie pas sur une photo de vendeur. Nos conseils pour les bureaux figurent dans l’article [punaises de lit au travail](/blog/punaises-de-lit-au-travail).',
        ],
      },
      {
        t: 'Le livreur monte le matelas neuf et redescend l’ancien : que s’est-il passé dans le camion ?',
        paras: [
          'Un matelas neuf arrive scellé, mais il a pu voyager à côté de literies reprises chez d’autres clients. Ce n’est pas une raison d’avoir peur, c’en est une d’ouvrir l’emballage au bon endroit. Demandez que le colis reste dans l’entrée, Profitez-en pour jeter un œil au sol de l’utilitaire et aux couvertures. vérifiez que le film n’est pas déchiré, essuyez-le, puis coupez le plastique et sortez-le aussitôt vers les déchets.',
          'Dans l’autre sens, soyez loyal. Si votre ancien lit a hébergé des punaises, prévenez l’enseigne avant la reprise. Un matelas contaminé chargé nu dans un camion fait courir l’insecte chez les clients suivants. Il y va aussi de votre immeuble, puisque l’objet descend par l’escalier commun et frotte chaque mur. Emballez-le, scotchez les extrémités, écrivez la raison dessus.',
          'Surtout, ne commandez pas trop tôt. Changer de matelas ne débarrasse pas une chambre : les œufs collés au cadre et derrière la plinthe repeuplent le neuf en quelques semaines. Le bon ordre est le traitement des punaises de lit, le contrôle, puis l’achat, s’il est encore utile. Pour en juger, lisez [faut-il jeter son matelas](/blog/punaises-de-lit-faut-il-jeter-son-matelas).',
        ],
      },
      {
        t: 'Années 1990, moquette et portes coulissantes : lire son appartement comme un plan',
        paras: [
          'Avec 4 881 résidences principales achevées entre 1991 et 2005, Châtillon possède un vrai parc de cette époque. Ces appartements ont leurs signatures : une moquette collée dans les chambres, une baguette qui la maintient, un grand placard à portes glissantes et, au-dessus de la fenêtre, un coffre de volet.',
          'Commencez par la moquette. Glissez une spatule en plastique sous la baguette, sans l’arracher, et regardez ce qui remonte. Passez ensuite au rail bas du placard, qui retient la poussière et les mues ; un pinceau sec suffit à le vider sur une feuille blanche. Le coffre, lui, s’éclaire par la fente du tablier.',
          'Notez vos trouvailles sur un croquis de la chambre, même maladroit. Une croix pour un insecte, un point pour une tache. Trois croix contre la même cloison en disent plus long qu’une description au téléphone, et ce papier fait gagner du temps au technicien. Si le crayon revient toujours au même angle, inutile de fouiller la cuisine : le foyer est là. L’article [où se cachent les punaises](/blog/ou-se-cachent-les-punaises-de-lit) complète la visite.',
        ],
      },
      {
        t: 'Vivre seul et se faire piquer dans le dos : les preuves que l’on peut réunir sans témoin',
        paras: [
          'Quarante-quatre pour cent des ménages de Châtillon comptent une seule personne. Pas de conjoint pour confirmer, pas d’enfant qui se plaint aussi. On hésite, on change de lessive, on accuse le stress. Or le doute se lève avec un peu d’ordre, sans l’aide de personne.',
          'Placez un miroir face à la fenêtre et photographiez votre dos au lever, à la même distance, plusieurs matins de suite. La lumière du jour montre mieux les reliefs que le flash. Des boutons nouveaux à des endroits découverts pendant la nuit sont un indice. Ajoutez une bande de ruban adhésif large, face collante vers le haut, sur les pieds du lit : ce qui grimpe y reste prisonnier.',
          'Ne passez pas vos nuits à guetter. Un réveil à trois heures avec la lampe n’apporte pas plus qu’une bonne inspection de jour, et il épuise. Si rien n’apparaît après deux semaines, cherchez une autre cause avec un médecin ; notre comparaison [punaise, puce ou moustique](/blog/piqures-punaise-puce-ou-moustique-difference) oriente déjà la discussion.',
          'Dernier conseil pour qui vit seul : donnez à une personne de confiance la date du rendez-vous et un double des clés. Le second passage tombe parfois un jour de travail, et un ami qui ouvre la porte vaut mieux qu’une visite repoussée. Les larves, elles, n’attendent pas que votre agenda se libère.',
        ],
      },
      {
        t: 'Copropriétaire : le message au syndic qui obtient une réponse',
        paras: [
          'Une copropriété réagit mieux à des faits qu’à une plainte. Écrivez cinq lignes : votre numéro de lot, la date de la découverte, la pièce concernée, le nom de l’entreprise contactée et une demande claire, par exemple l’autorisation d’afficher une note dans le hall. Joignez une photo, une seule, nette.',
          'Précisez ce que vous n’attendez pas. Le syndic n’a pas à régler le traitement de votre chambre ; il peut en revanche prévenir les lots accolés, donner accès à une gaine palière et inscrire le sujet à l’ordre du jour si un second étage se manifeste. Cette distinction évite un échange tendu.',
          'Gardez une copie de tout. En cas de vente ou de location de votre bien, une attestation d’intervention et un courrier daté prouvent que vous avez agi. Rangez-les avec les procès-verbaux d’assemblée, là où un notaire les trouvera sans vous appeler. Se taire coûte plus cher : l’infestation finit par se savoir, et le voisinage retient surtout le silence. Si le lot voisin appartient à un bailleur public, l’article sur les [punaises en logement social](/blog/punaises-de-lit-hlm-logement-social) vous aide à comprendre ses démarches, qui ne suivent pas le même circuit que les vôtres.',
        ],
      },
      {
        t: 'Cave, box, cellier : où attendent les affaires que l’on n’a pas triées ?',
        paras: [
          'Quand un logement est petit, on descend le surplus au sous-sol. Pendant une infestation, ce réflexe crée un second dépôt. Un sac de vêtements oublié à la cave peut garder une punaise adulte vivante plusieurs mois, puis la ramener en haut à la première vague de froid, dans un manteau.',
          'La règle tient en un mot : **rien ne quitte l’appartement avant le premier passage**. Vous voulez dégager de la place ? Fermez les sacs, numérotez-les, empilez-les au milieu du séjour. Le technicien vous dira lesquels peuvent rester clos et lesquels doivent être ouverts.',
          'Après la fin du suivi, remontez les affaires du sous-sol une caisse à la fois. Textile en machine à 60 °C, petits objets au congélateur à −20 °C pendant 72 heures au moins, bibelots essuyés et éclairés. C’est aussi l’occasion de jeter les cartons fatigués, dont les cannelures font des abris parfaits, et de les remplacer par des bacs à couvercle.',
        ],
      },
      {
        t: 'Un dîner est prévu samedi : annuler, ou pas ?',
        paras: [
          'Tout dépend de l’endroit où vos amis vont s’asseoir. Un repas autour d’une table, chaises en bois, manteaux accrochés dans l’entrée, ne présente pas la même situation qu’une soirée sur le canapé où vous dormez. Si le foyer est cantonné à la chambre, fermez-la et recevez dans le séjour.',
          'Prévenez tout de même ceux qui comptent rester dormir : pour eux, la réponse est non, jusqu’au contrôle du second passage. Personne ne vous reprochera cette franchise. Et si une **urgence** familiale vous oblige à héberger quelqu’un, appelez-nous avant : nous cherchons le premier créneau libre, week-end compris, au tarif de la semaine.',
          'Et si c’est vous l’invité ? Inversez la logique. Tant que le traitement n’est pas terminé, partez de chez vous avec des vêtements sortis de la machine, un manteau secoué au-dessus de la baignoire et un sac léger, facile à retourner. Posez-le sur une chaise, pas sur le lit où s’entassent les vestes des autres. Vous n’avez pas à raconter votre vie à toute la table ; une phrase à l’hôte suffit.',
          'Le même bon sens vaut pour la voisine qui garde vos plantes ou le cousin qui emprunte le canapé une nuit de grève. Dites la date du dernier passage, montrez la chambre, laissez chacun décider. À Châtillon, où les logements sont proches les uns des autres, une réputation d’honnêteté vaut mieux qu’un secret mal gardé.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Châtillon : le film d’une situation type, de la photo au dernier contrôle',
    intro: 'Imaginons une locataire dans un deux-pièces des années 1990, moquette dans la chambre, bureau au pied du lit. Elle a trouvé un insecte sur sa taie.',
    etapes: [
      { t: 'Lundi soir, la photo part', x: 'L’image arrive sur WhatsApp. Nous donnons un avis sur l’insecte et demandons deux vues de plus : la tête de lit et le bas du mur.' },
      { t: 'Le chiffrage écrit', x: 'Un studio ou un T1 démarre à 290 € TTC. Ici, deux pièces : le devis gratuit précise ce qui est compris, et la locataire le transmet à son bailleur.' },
      { t: 'L’avant-veille, les sacs', x: 'Linge à 60 °C, vêtements propres enfermés, poste informatique débranché. Rien ne descend à la cave.' },
      { t: 'Le premier passage', x: 'Lit, chaise de travail et bord de moquette sont inspectés, puis traités au froid et à la vapeur. Les traces trouvées sont montrées et expliquées.' },
      { t: 'L’entre-deux', x: 'Dix à quinze jours pendant lesquels elle dort chez elle, aspire doucement et note toute nouvelle marque sur son croquis.' },
      { t: 'Le second passage, puis l’année', x: 'Les larves nées entre-temps sont visées à leur tour. L’attestation est remise, et la garantie d’un an commence.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit à Châtillon : six réponses à obtenir avant de dire oui',
    intro: 'Notez ces questions sur un papier avant d’appeler. Une société de désinsectisation sérieuse y répond sans détour, et vous comparez ensuite à tête reposée.',
    criteres: [
      { t: 'Que comprend exactement le devis ?', x: 'Un traitement des punaises de lit se décrit : les pièces, les méthodes, les deux dates. Une ligne « forfait appartement » sans autre détail ne vous protège pas.' },
      { t: 'Combien de passages ?', x: 'Chez nous, **deux passages compris**, espacés de dix à quinze jours. La seconde visite ne donne lieu à aucune facture supplémentaire.' },
      { t: 'Qui se présente à la porte ?', x: 'Un technicien Certibiocide, capable de montrer son certificat. C’est obligatoire pour appliquer un insecticide professionnel.' },
      { t: 'Que se passe-t-il pour ma moquette ?', x: 'Demandez comment elle sera traitée. Un bon exterminateur décrit son geste, le temps de séchage et ce que vous pourrez faire le soir.' },
      { t: 'Que vaut la garantie ?', x: 'Lisez sa durée et ses conditions sur le papier. La nôtre dure un an et concerne les pièces traitées.' },
      { t: 'Quel document me restera ?', x: 'Une attestation datée, à garder avec le bail ou le règlement de copropriété. Elle sert à prouver, relouer ou vendre.' },
    ],
  },
  faq: [
    { q: 'Les punaises de lit s’installent-elles dans une moquette ?', a: 'Elles se cachent sur ses bords plutôt qu’en son milieu. La baguette, l’angle derrière le lit et le seuil de la porte leur conviennent, car personne n’y marche. Passez l’aspirateur le long des murs avec un embout fin, jetez le sac fermé, puis faites traiter ces lignes à la vapeur. Arracher toute la moquette n’est pas nécessaire et disperse les insectes.' },
    { q: 'Puis-je vendre mon appartement de Châtillon pendant un traitement ?', a: 'Oui, mais dites-le. Un acheteur informé, à qui l’on montre un devis signé, les dates des deux passages et l’attestation, garde confiance. Celui qui découvre l’insecte après la signature se retournera contre vous. Le plus simple est d’attendre la fin du second passage pour organiser les visites, chambre rangée et documents à disposition.' },
    { q: 'Faut-il démonter les portes coulissantes du placard ?', a: 'Non, pas vous. Videz seulement le bas du placard et laissez l’accès libre. Le technicien juge sur place si les rails et l’arrière des panneaux doivent être ouverts. Un démontage improvisé fait tomber les insectes dans la pièce et abîme parfois les roulettes. Signalez-nous à l’avance un placard fixé ou très chargé.' },
    { q: 'Un collègue a des punaises chez lui : dois-je contrôler mon sac ?', a: 'Un contrôle rapide suffit. Videz le sac sur une table claire, retournez les poches, regardez les coutures du fond. Chez vous, gardez-le accroché dans l’entrée plutôt que posé sur le lit. Le collègue n’a pas à être mis à l’écart : l’insecte ne vit pas sur les personnes et ne saute pas de l’une à l’autre.' },
    { q: 'Le ruban adhésif sous les pieds du lit est-il un traitement ?', a: 'Non, c’est un outil de surveillance. Il retient quelques insectes qui montent ou descendent et confirme une présence. Il ne touche ni les œufs, ni la colonie logée dans le sommier ou le mur. Utilisez-le pour réunir une preuve ou vérifier la tranquillité des lieux après le second passage, jamais à la place d’un traitement des punaises de lit.' },
    { q: 'Que faire si j’ai des fourmis et des punaises de lit en même temps ?', a: 'Signalez les deux dès le premier message, car les méthodes diffèrent. Les fourmis suivent une piste vers la nourriture et ne s’intéressent pas au lit ; les punaises restent près du dormeur. Nous vous dirons par quoi commencer. Pour le premier insecte, consultez déjà notre page sur les [fourmis à Châtillon](/fourmis/chatillon).' },
  ],
}
export default plus
