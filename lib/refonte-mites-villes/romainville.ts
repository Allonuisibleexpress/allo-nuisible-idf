// Mites à Romainville (25/12/2026). Angle : la gêne. On n’ose pas dire que l’on a des mites ; à qui en parler (voisin, bailleur, invités, client), avec quels mots, et pourquoi le silence leur profite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/romainville.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93063', 'Romainville')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'On referme vite le placard quand un ami entre dans la cuisine. On met le pull troué au fond du sac. À Romainville comme ailleurs, les mites embarrassent, et ce silence leur laisse le champ libre. Parlez-nous-en simplement : une photo, trois phrases, et nous cherchons le foyer avant de le traiter.',
  societe: {
    titre: 'Société de désinsectisation à Romainville (93230) : parler des mites sans rougir',
    paras: [
      'Avoir des mites n’est ni une faute ni un aveu. Une farine peut arriver du magasin avec des œufs invisibles ; un manteau rangé après une seule sortie peut accueillir une ponte. L’état de la cuisine n’y change pas grand-chose : la **mite alimentaire** cherche une denrée sèche, la **mite des vêtements** une fibre animale. Un logement impeccable possède les deux. Ce premier point posé, la conversation devient plus facile, et le traitement aussi.',
      'Le silence, lui, a un coût. Pendant que l’on hésite à appeler, la larve mange. Pendant que l’on n’ose pas sonner chez le voisin, deux cuisines continuent de s’échanger des papillons. Avec **37 152 habitants** sur **3,44 km²**, Romainville est une ville où l’on vit près les uns des autres. Notre **société de désinsectisation** y voit une raison de plus pour dire les choses tôt, avec des mots justes et sans accuser personne.',
      'Basés à Saint-Maurice et titulaires du **Certibiocide**, nos techniciens se déplacent aussi le dimanche ou après le travail, sans supplément. Le véhicule peut être **banalisé** sur simple demande : vous décidez qui est au courant. Et si l’insecte que vous n’osez pas nommer court sur le matelas plutôt que dans la farine, notre page [punaises de lit à Romainville](/punaises-de-lit/romainville) répond avec la même franchise.',
    ],
  },
  chiffres: [
    { valeur: '37 152', texte: 'habitants à Romainville sur 3,44 km² : plus de 10 000 par kilomètre carré, donc des voisins à qui il vaut mieux parler tôt.', source: GEO },
    { valeur: '78,4 %', texte: 'des logements romainvillois sont des appartements : la question « est-ce chez moi ou à côté ? » se pose sur chaque palier.', source: wiki('Romainville', 'habitat et logement') },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : une semaine d’hésitation, et une génération est en route.', source: WIKI_EN_PLODIA },
    { valeur: 'Zéro piqûre', texte: 'à craindre de l’une ou de l’autre : personne, dans votre entourage, n’a de raison de s’éloigner de vous.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à Romainville : quartier par quartier, à qui en parler d’abord',
    intro: 'La ville occupe la pointe orientale de la colline de Belleville et descend vers Bobigny et Noisy-le-Sec. Selon l’endroit où l’on habite, la bonne personne à prévenir n’est pas la même : un voisin de palier, un gérant de commerce, un syndic, ou simplement la famille.',
    zones: [
      {
        nom: 'Le centre et la mairie : prévenir la petite copropriété',
        texte: 'Autour de la mairie de **1873**, petites maisons et immeubles bas se partagent des caves et des arrière-cours. Dans un immeuble de quelques lots, tout le monde se croise, et c’est justement ce qui retient d’en parler. Une phrase neutre suffit : « j’ai trouvé des mites alimentaires, en avez-vous vu ? ». La réponse nous sert, car elle dit si le **foyer** peut se trouver ailleurs que chez vous. Nous inspectons ensuite la cave si des lainages y sont remisés.',
        photo: photoVille('romainville', 'mairie.jpg', 'La façade en pierre de la mairie de Romainville, ses hautes fenêtres, son fronton et des drapeaux tricolores', 'La **mairie de Romainville** : dans les petits immeubles du centre, une question posée au voisin fait gagner du temps contre les mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_Romainville_1.jpg'),
      },
      {
        nom: 'La place Carnot et le métro : prévenir le bailleur',
        texte: 'La station **Romainville - Carnot** de la ligne 11 dessert le centre. Un logement qui vient de changer d’occupant peut garder des cocons de l’ancien, collés sous une étagère ou dans un trou de taquet. Le nouvel arrivant croit alors que c’est sa faute et ne dit rien. C’est l’inverse qu’il faut faire : un message daté au **propriétaire** dès le premier papillon, avant même de remplir les placards. Le traitement d’une cuisine encore vide va bien plus vite.',
        photo: photoVille('romainville', 'place-carnot-ancienne.jpg', 'Carte postale ancienne de la place Carnot à Romainville, ses immeubles, ses commerces et sa chaussée pavée', 'La **place Carnot** sur une carte postale ancienne : à l’arrivée dans un logement, signaler des mites au bailleur dès le premier jour change tout.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Romainville_Place_Carnot.jpg'),
      },
      {
        nom: 'Le Trianon et les commerces : prévenir l’équipe',
        texte: 'Le cinéma **Le Trianon**, ouvert en 1929 et reconstruit en 1953, montre sa façade de paquebot au milieu des commerces. Chez un épicier ou un restaurateur, la gêne prend une autre forme : on craint le client. Or un employé qui signale un sachet voilé de soie rend service à toute la réserve. Nous conseillons d’en faire un réflexe d’équipe. Le lot est mis à l’écart, le local est inspecté en dehors du service, et le passage laisse une attestation.',
        photo: photoVille('romainville', 'trianon.jpg', 'La rotonde de style paquebot du cinéma Le Trianon à Romainville', 'La rotonde du **Trianon** : dans un commerce alimentaire, le premier qui voit une mite doit pouvoir le dire sans crainte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cin%C3%A9ma_Trianon_Romainville_1.jpg'),
      },
      {
        nom: 'Les Grands-Champs et les sentes : en parler à la famille',
        texte: 'Le quartier des **Grands-Champs** s’est bâti autour des années 1930, avec des pavillons et de petits immeubles ; d’étroites **sentes** relient encore les rues. En maison, l’enquête passe par ceux qui y vivent. Qui a rangé la couverture de laine au garage ? Qui nourrit les oiseaux et garde le sac de graines ? Demandé sans reproche, cela fait surgir en cinq minutes l’objet que l’on cherchait depuis des semaines.',
        photo: photoVille('romainville', 'sente-des-mares.jpg', 'Chemin goudronné de la sente des Mares à Romainville, maisons à bardage de bois, poteau électrique et haute clôture de lames métalliques', 'La **sente des Mares** : dans une maison, la piste des mites s’éclaire quand chacun dit ce qu’il a rangé et où.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sente_Mares_-_Romainville_(FR93)_-_2021-04-23_-_1.jpg'),
      },
      {
        nom: 'La Corniche des forts et le Bas-Pays : prévenir le syndic',
        texte: 'Les anciennes carrières de gypse sont devenues l’**île de loisirs de la Corniche des forts**, ouverte en 2021 ; plus au nord, le **Bas-Pays** touche la limite de Bobigny. Un immeuble qui longe un boisement peut porter un nid d’oiseau sous sa toiture, et un nid délaissé nourrit les larves de lainages. Ce n’est plus une affaire privée : le toit relève de la copropriété. Un courrier au **syndic**, avec la photo du nid et celle du trou, fait avancer le dossier.',
        photo: photoVille('romainville', 'corniche.jpg', 'Les talus boisés de la promenade de la Corniche des forts à Romainville', 'Les talus boisés de la **Corniche des forts** : un nid abandonné sous le toit d’un immeuble voisin se signale au syndic.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Partie_nord_de_la_promenade_%C3%A9cologique_de_la_Corniche_des_forts._Vue_sur_la_partie_sanctuaris%C3%A9ee.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mettre un nom sur la mite : quatre photos à montrer sans honte',
    intro: 'Dire « j’ai des bestioles » inquiète tout le monde. Dire « j’ai des pyrales des fruits secs » rassure, parce que le problème devient précis. Voici de quoi trouver le mot exact.',
    items: [
      {
        nom: 'Celle de la cuisine : la pyrale des fruits secs',
        texte: 'Un petit papillon posé en toit, l’avant des ailes **gris pâle**, l’arrière d’un brun **cuivré**. Elle ne s’intéresse pas à vos miettes mais à vos stocks : semoule, noix, chocolat, croquettes. Une femelle laisse **100 à 300 œufs**. Vous pouvez donc la présenter ainsi à votre voisin : un insecte de placard, venu dans un paquet, qui ne pique pas et n’a rien à voir avec la propreté.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : un nom, une photo, et la conversation avec le voisin devient plus simple.' },
      },
      {
        nom: 'La même, sans vie, celle que l’on cache à la poubelle',
        texte: 'Le premier mouvement est de jeter le papillon mort et de n’en rien dire. Gardez-le plutôt dans un verre retourné. Ses ailes à deux tons suffisent à l’identifier, même fanées. S’il gisait près d’un sachet, ouvrez-le : une **toile fine**, des grains soudés ou une chenille **blanchâtre à rosée** confirment que le foyer est là, à portée de main.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** : gardez-la, cette pièce à conviction évite bien des suppositions.' },
      },
      {
        nom: 'Celle de la penderie : la mite des vêtements',
        texte: 'Plus discrète que son hôte, elle mesure **moins d’un centimètre** et porte un **or pâle** uniforme. Elle se glisse sous un revers quand on allume. On la voit peu, et l’on découvre les trous des mois plus tard, en plein dîner. L’adulte ne mange pas ; ses larves, elles, vivent de laine, de soie, de plume, de fourrure, de feutre ou de cuir.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si petite que l’on accuse d’abord le fer à repasser ou un clou.' },
      },
      {
        nom: 'Le trou que l’on recoud en silence',
        texte: 'Un trou unique peut venir d’un accroc. Plusieurs, de tailles différentes, avec des **grains de la couleur du tissu** et de petits **tubes soyeux**, viennent d’une larve. Avant de repriser, regardez les voisins de cintre. Si vous découvrez des **mues hérissées de poils** sans le moindre fil, il s’agit d’un anthrène, et le mot à employer change.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves** sur un lainage : mieux vaut les montrer que les repriser trop vite.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le silence fait durer les mites dans un logement romainvillois',
    paras: [
      'Première raison : on **bricole seul**, et mal. Par discrétion, on achète une bombe, on essuie une étagère, on jette un paquet au hasard. Les papillons diminuent quelques jours, puis reviennent, puisque les larves sont restées. L’université du Kentucky est nette sur ce point : supprimer les adultes ne sert à rien tant que l’**aliment infesté** n’a pas été trouvé et détruit. La gêne repousse simplement la date de la vraie recherche.',
      'Deuxième raison : on **attend un meilleur moment**. Après les fêtes, après la visite des parents, après la fin du mois. Pendant ce temps, le cycle de la mite alimentaire continue, en **50 jours** dans un cas courant, parfois en 25 si la cuisine est chaude. Dans la penderie, il peut s’étirer sur **deux ans** sans que rien ne se voie. Plus le nombre d’insectes augmente, plus l’affaire est ancienne ; la montrer tôt, c’est la garder petite.',
      'Troisième raison : on **désigne un coupable**. Le voisin du dessus, l’ancien locataire, la belle-sœur et son tapis. Une accusation ferme les portes, alors que l’on a besoin qu’elles s’ouvrent. Nous préférons une demande : « pouvez-vous regarder vos paquets de riz ? ». Dans une ville où près de huit logements sur dix sont des appartements, cette courtoisie fait partie de l’élimination des mites autant que l’aspirateur.',
      'Voici, pour finir, une manière d’écrire à un propriétaire ou à un voisin : « Bonjour, j’ai observé le (date) des papillons de type mite alimentaire dans ma cuisine. J’ai contrôlé mes provisions et une société de désinsectisation doit passer. Avez-vous remarqué la même chose ? » Trois phrases, une date, aucun reproche. Joignez une photo. Il se peut que l’on vous réponde : « nous aussi », et le traitement s’organisera alors à deux.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Romainville (93230) : une visite sans jugement, en quatre moments',
    etapes: [
      { t: 'La confidence', x: 'Un message, un appel, une image floue : peu importe la forme. Vous racontez, nous posons deux ou trois questions, nous nommons l’insecte. Le prix suit, **à partir de 120 € TTC** pour une pièce, sur devis si le logement entier ou un commerce est concerné ([grille des prix](/tarifs/mites)).' },
      { t: 'La visite', x: 'Le technicien a déjà vu des placards en désordre et des penderies pleines. Il regarde les paquets, les rainures, l’angle du plafond, les cols, l’envers du tapis. Son but est de localiser les larves, pas de noter votre ménage.' },
      { t: 'Le traitement', x: 'Les objets perdus sont ensachés. Les cachettes sont **aspirées**, puis passées à la **vapeur sèche** si le support le permet. Les étoffes délicates vont au **froid**. Un **insecticide** peut compléter, dans les fentes uniquement, à l’écart des denrées, du linge et de la literie.' },
      { t: 'Ce que l’on dit après', x: 'Nous vous laissons des consignes courtes, un **piège à phéromones** pour surveiller et une attestation à montrer si on vous la demande. La **garantie d’un an** permet de nous rappeler sans devoir tout expliquer de nouveau.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Romainville (93230) : cinq gênes ordinaires, cinq réponses',
    cas: [
      { t: '« Mes invités ont vu un papillon »', x: 'Scène type : il traverse la table au dessert et chacun fait semblant de regarder ailleurs. Dites simplement qu’un paquet est arrivé infesté. Le lendemain, ouvrez les réserves sèches et envoyez-nous une photo ; nous traitons la cuisine si le tri révèle des larves hors du paquet.' },
      { t: '« Je rends un manteau emprunté, troué »', x: 'Imaginons que l’on vous ait prêté un manteau de laine et qu’il revienne percé. Prévenez son propriétaire, car sa propre penderie mérite un contrôle. De notre côté, nous examinons la vôtre : le vêtement prêté peut avoir été la victime ou le porteur.' },
      { t: '« Mon colocataire refuse de jeter ses paquets »', x: 'Cas classique d’une étagère partagée. Un tri imposé vexe, un tri fait devant le technicien passe mieux. Il montre la soie dans le sachet, chacun constate, et l’étagère peut être vidée avant un traitement d’un seul tenant.' },
      { t: '« La nounou a trouvé des vers dans les biscuits »', x: 'Personne n’est en danger de piqûre, et aucune maladie n’est connue. Le paquet part tout de même dans un sac noué. Nous cherchons d’où viennent les larves, en commençant par les denrées rangées juste au-dessus et juste en dessous.' },
      { t: '« Un client a rapporté un sachet »', x: 'Pour un commerçant, mieux vaut remercier que contester. Le lot est retiré de la vente, les bacs voisins sont ouverts, la réserve est inspectée hors des heures d’accueil. Nous fournissons un compte rendu à joindre au dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Romainville : qui paie, et comment aborder le sujet avec son propriétaire',
    paras: [
      'Le plus simple d’abord : si l’infestation est née de vos courses ou de vos lainages, le traitement est pour vous. Inutile de le cacher au bailleur, qui n’a rien à vous reprocher ; prévenez-le seulement si l’insecte gagne un placard fixe ou un local commun.',
      'Si les mites vous attendaient à l’entrée dans les lieux, le ton peut rester cordial et le droit rester ferme. Le propriétaire doit fournir un logement sans parasites, dit la **loi de 1989** dans son article 6, et l’absence d’animaux nuisibles fait partie de ce que l’administration nomme un logement décent. Rappelez-le par écrit, photos à l’appui, sans attendre d’avoir déballé vos cartons.',
      'Pour les parties communes, l’interlocuteur est le syndic ou le gestionnaire. Le coût d’une désinsectisation de ces espaces peut ensuite être réparti dans les **charges récupérables**. Après le traitement, notre attestation décrit ce que nous avons constaté et où ; elle parle à votre place quand le sujet devient délicat. Pour aller plus loin : [nuisibles en location, qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Avoir des mites veut-il dire que ma cuisine est sale ?', a: 'Non. Un paquet peut être infesté avant l’achat, et une étagère brillante n’y change rien. Ce qui compte, c’est la fermeture des récipients et la durée de stockage. Vous pouvez donc en parler sans vous excuser.' },
    { q: 'Combien faut-il prévoir pour un traitement contre les mites à Romainville ?', a: 'Le premier prix est de **120 € TTC**, pour la cuisine ou pour la penderie. Au-delà d’une pièce, ou pour un professionnel, un devis gratuit est rédigé à partir de vos photos. Voir [nos tarifs](/tarifs/mites).' },
    { q: 'Pouvez-vous venir sans que mes voisins le sachent ?', a: 'Oui, demandez un **véhicule banalisé** au moment de la prise de contact. Vous choisissez aussi l’heure du passage. Nous vous conseillons malgré tout de prévenir le palier si des papillons circulent dans l’escalier.' },
    { q: 'Comment annoncer à mon voisin que les mites viennent peut-être de chez lui ?', a: 'Posez une question plutôt qu’un verdict. Dites ce que vous avez vu, dites que vous avez déjà contrôlé vos placards, puis demandez s’il a observé la même chose. S’il accepte de regarder ses paquets, tout l’immeuble y gagne.' },
    { q: 'Je viens d’emménager près de la station Carnot et je trouve des cocons : que dire au bailleur ?', a: 'La date, la pièce, le nombre, et rien de plus. Joignez les photos et demandez qui organise l’intervention. N’installez pas vos provisions tant que la cuisine n’a pas été vue ; elle est plus rapide à traiter vide.' },
    { q: 'Ma maison des Grands-Champs a une chambre d’amis peu utilisée : faut-il la contrôler ?', a: 'Oui, surtout si la literie est en plume ou la couverture en laine. Une pièce calme et sombre convient à la mite des vêtements. Ouvrez l’armoire, soulevez le tapis, et montrez-nous tout étui de soie.' },
    { q: 'Un immeuble voisin de la Corniche des forts risque-t-il davantage d’avoir des mites ?', a: 'Le boisement en lui-même n’y est pour rien. Un nid d’oiseau vide, accroché à la façade ou sous le toit, peut en revanche nourrir des larves de lainages. Il se signale au gestionnaire, et il ne se touche pas tant qu’il est occupé.' },
    { q: 'Que répondre à un client qui a trouvé une mite dans mon commerce ?', a: 'Remerciez, reprenez l’article, isolez le lot. Le règlement (CE) n° 852/2004 vous oblige à maîtriser les nuisibles, pas à prétendre qu’ils n’existent pas. Une intervention documentée vaut mieux qu’un démenti.' },
    { q: 'Mon enfant a mangé une céréale infestée, dois-je m’inquiéter ?', a: 'A priori non : on ne lui connaît pas de maladie à transmettre. Le reste du paquet doit être jeté, car la soie et les déjections n’ont rien à y faire. Un symptôme, une allergie : voyez un médecin ou un pharmacien.' },
    { q: 'Les mites peuvent-elles provoquer une allergie ?', a: 'C’est possible pour celle des **lainages**. Si vous toussez près d’une penderie infestée, éloignez les textiles atteints dans un sac clos et parlez-en à un professionnel de santé. Précisez-le aussi à notre technicien.' },
    { q: 'Comment reconnaître la mite des vêtements quand on ne la voit jamais ?', a: 'À ses traces : trous groupés, étuis de soie, grains de la teinte de l’étoffe, bord de tapis dégarni. Elle évite la lumière et les adultes sont rares à découvert. Notre page [identifier un nuisible](/identifier-nuisible) la montre à côté de ses sosies.' },
    { q: 'Où regarder en premier dans la penderie ?', a: 'Sur ce que vous ne mettez plus. Les vêtements portés régulièrement sont rarement atteints. Un chapeau, une écharpe égarée, une veste héritée ont davantage de chances d’abriter des larves que le pull de la semaine.' },
    { q: 'Et dans la cuisine ?', a: 'Dans l’ordre : farines complètes, semoule, fruits secs, chocolat, graines, croquettes, puis thé et épices. Regardez aussi les fleurs séchées. Une lampe posée derrière un sachet transparent fait apparaître les fils.' },
    { q: 'Pourquoi ces petites chenilles au plafond, au vu de tout le monde ?', a: 'Parce qu’elles ont fini de manger. Elles gagnent le haut du mur pour se transformer à l’abri dans un cocon. Les enlever ne suffit pas : le paquet qui les a nourries est resté plus bas.' },
    { q: 'Le lavage de mes pulls règle-t-il le problème ?', a: 'Un lavage à chaud, un nettoyage à sec ou un passage au sèche-linge traitent le vêtement, si son étiquette l’admet. Ils ne traitent ni la fente du placard ni le tapis. Le foyer doit être cherché en entier, sans quoi le pull propre sera repris.' },
    { q: 'Le congélateur est-il une solution discrète ?', a: 'Discrète et sérieuse, si l’on respecte les temps : quatre jours à −18 °C pour un petit sac de graines, deux semaines au minimum entre −18 et −20 °C pour un lainage en sac étanche. Au-delà d’un ou deux objets, le traitement devient notre affaire.' },
    { q: 'Boules, huiles, cèdre : que valent les recettes que l’on se passe ?', a: 'Peu. Le cèdre déçoit d’après l’université du Kentucky, et le **paradichlorobenzène** des anciennes boules est banni des biocides dans l’Union européenne depuis 2008. Aucune odeur ne remplace la recherche des larves et un vrai traitement.' },
    { q: 'Le traitement laisse-t-il une odeur qui me trahirait ?', a: 'L’aspiration, la vapeur et le froid n’en laissent pas. Si un insecticide est employé, il l’est en petite quantité, dans des interstices, et le technicien vous dit quand réoccuper la pièce et quand remettre vos affaires.' },
    { q: 'Traitez-vous les mites dans les villes qui entourent Romainville ?', a: 'Oui : [Les Lilas](/mites/les-lilas), [Bagnolet](/mites/bagnolet), [Montreuil](/mites/montreuil), [Noisy-le-Sec](/mites/noisy-le-sec), [Bobigny](/mites/bobigny) et [Pantin](/mites/pantin). Le reste de notre secteur figure sur la page du [service anti-mites](/services/mites).' },
    { q: 'Je n’ai pas envie d’appeler : puis-je seulement écrire ?', a: 'Bien sûr. WhatsApp convient très bien, avec une image et le nom de votre quartier. Si vous changez d’avis, le **07 68 07 72 19** répond tous les jours. Le devis ne coûte rien et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Romainville', 'situation, quartiers, logement, transports, patrimoine'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Romainville (93230) : sept choses à savoir dire',
      points: [
        '**« J’ai des mites »** : une phrase banale, qui ne dit rien de votre hygiène.',
        '**« Dans la cuisine »** : alors c’est un aliment sec qu’il faut trouver.',
        '**« Dans la penderie »** : alors c’est une laine, une plume ou un cuir.',
        '**« Combien ? »** : dès 120 € TTC, ou devis gratuit ([prix détaillés](/tarifs/mites)).',
        '**« Avec quoi ? »** : aspiration, vapeur sèche, froid, produit dans les fentes seulement.',
        '**« C’est une urgence »** : nous répondons 7j/7, week-end compris, sans majoration.',
        '**« Et si ça revient ? »** : la garantie dure un an.',
      ],
    },
    barometre: 'Nos chiffres viennent de fiches universitaires et d’articles consultables, cités plus bas. À lire aussi : [l’origine des mites alimentaires](/blog/mites-alimentaires-cuisine) et [le dossier sur les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous hésitez entre deux mots ? Le guide [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) donne les critères pour trancher.',
    methodes: {
      titre: 'Traitement anti-mites : ce que l’on vous proposera, expliqué sans jargon',
      intro: 'Un bon technicien doit pouvoir justifier chaque geste en une phrase. Voici les nôtres, avec ce qu’ils font et ce qu’ils ne font pas.',
      items: [
        { t: '« On ouvre tout »', x: 'Le tri vient en premier. Il retire la nourriture et les larves en même temps. Il ne règle pas le sort des cocons déjà partis dans les murs du placard.' },
        { t: '« On aspire »', x: 'Un embout fin entre dans les trous, les gonds, les plinthes et le long des tapis. L’effet est immédiat et sans produit, mais une fente trop profonde lui échappe.' },
        { t: '« On chauffe »', x: 'La vapeur sèche pénètre là où l’embout s’arrête. Elle ne mouille presque pas et n’apporte aucun produit. Certains bois, colles ou tissus ne la supportent pas : nous vérifions.' },
        { t: '« On refroidit »', x: 'Réservé aux textiles que la chaleur abîmerait. Le sac doit être fermé, le froid continu, et le délai compté en semaines.' },
        { t: '« On traite la fente »', x: 'Si les larves sont dispersées, un insecticide professionnel est posé en filet, dans les interstices. Jamais sur ce que vous mangez, portez ou étendez sur le lit.' },
      ],
    },
    pourquoi: {
      titre: 'Mites à Romainville : six raisons de nous en parler à nous',
      items: [
        { t: 'Aucun commentaire', x: 'Nous sommes là pour des larves. L’état du placard, le contenu de la penderie et la décoration ne nous regardent pas.' },
        { t: 'Une réponse claire', x: 'L’insecte porte un nom, le traitement un prix. Vous avez les deux avant d’ouvrir la porte.' },
        { t: 'Des horaires discrets', x: 'Tôt, tard, le samedi, le dimanche : choisissez l’heure où l’immeuble est calme, le tarif reste le même.' },
        { t: 'Un document neutre', x: 'L’attestation décrit des faits. Elle se transmet à un bailleur ou à un syndic sans autre explication.' },
        { t: 'Des techniciens certifiés', x: 'Tous détiennent le Certibiocide et savent vous dire quand un insecticide est inutile.' },
        { t: 'Un numéro qui reste', x: 'Pendant la garantie, vous rappelez, vous donnez votre nom, et nous reprenons le dossier où il en était.' },
      ],
    },
    attente: {
      titre: 'En attendant la visite à Romainville : quoi faire, quoi dire',
      faire: [
        'Prévenir les **personnes du foyer** pour que nul ne remette un paquet suspect en rayon.',
        'Garder **un insecte** ou une bonne photo comme preuve.',
        'Fermer les **denrées atteintes** dans un sac, puis les descendre à la poubelle.',
        'Mettre à part le **vêtement percé** avec ses voisins immédiats.',
        'Écrire la **date du premier papillon**, même approximative.',
      ],
      eviter: [
        'Cacher le problème en changeant les **provisions de placard**.',
        'Vider une **bombe** dans le placard pour masquer le problème avant la visite.',
        'Accuser le **voisin** sur le groupe de messagerie de l’immeuble.',
        'Prêter ou offrir un **lainage** sorti de l’armoire touchée.',
        'Laver l’étagère à grande eau et **remettre les paquets** sans les ouvrir.',
      ],
      note: 'Et si ce n’étaient pas des mites ? Des peaux velues sans fil de soie font penser à [l’anthrène](/blog/anthrenes-origine-traitement), qui trouve aussi la laine à son goût.',
    },
    tarifsIntro: 'Parler d’argent gêne parfois plus que parler d’insectes. À Romainville, notre prix de départ est écrit, et tout ce qui le dépasse est annoncé dans un devis avant le traitement.',
    garantie: {
      titre: 'Oser rappeler : comment joue la garantie d’un an contre les mites',
      paras: [
        'On peut hésiter à nous recontacter, par peur de déranger ou d’avoir mal suivi les consignes. Ce serait dommage : la garantie existe pour cela. Un ou deux papillons sortis d’anciens cocons restent possibles après le passage, et nous vous le disons dès le premier jour.',
        'Si leur nombre remonte, si une larve apparaît dans un aliment neuf ou si un autre lainage se perce, écrivez-nous. Nous reprenons la recherche à l’endroit indiqué et effectuons un nouveau traitement si besoin, **pendant un an**. Il vous revient de garder les denrées dans des récipients étanches et de nettoyer les lainages avant leur mise au repos.',
      ],
    },
    pros: {
      titre: 'Professionnels de Romainville : une mite se signale, elle ne se dissimule pas',
      intro: 'Restauration, fabrication de plats, prêt-à-porter, bureaux : l’activité de la ville est variée. Partout, la même règle vaut : celui qui signale tôt protège le stock et la réputation. Prix sur devis.',
      items: [
        { t: 'Cuisines et laboratoires', x: 'Nous contrôlons la réserve sèche et ses fentes, isolons les lots avec l’équipe et laissons une preuve d’intervention pour les services d’hygiène.' },
        { t: 'Épiceries et marchés de quartier', x: 'Les produits en vrac s’inspectent bac par bac. Nous vous aidons à fixer un geste simple pour le personnel : voir, retirer, prévenir.' },
        { t: 'Ateliers et boutiques de mode', x: 'Laine, feutre et cuir dorment en rouleaux ou sur portant. Le lot suspect est séparé, le traitement vise le local, l’étoffe est ménagée.' },
        { t: 'Bureaux et espaces partagés', x: 'Un placard de pause plein de biscuits oubliés, un tapis de laine à l’accueil : deux foyers possibles, faciles à inspecter un soir.' },
      ],
    },
    prevention: {
      titre: 'Une fois l’élimination acquise : cinq habitudes à partager à la maison',
      items: [
        { t: 'Dire où l’on range', x: 'Une réserve connue de tous est une réserve que quelqu’un finit par ouvrir. L’inconnue devient un foyer.' },
        { t: 'Transvaser au retour des courses', x: 'Le contenu passe dans un bocal à joint. Si une larve s’y trouvait, elle ne contaminera pas la rangée.' },
        { t: 'Ne rien suspendre de sale', x: 'La transpiration attire les larves vers les cols. Un vêtement fatigué passe à la machine avant de retrouver son cintre.' },
        { t: 'Inspecter ce que l’on vous donne', x: 'Tapis, chapeau, manteau d’occasion : un coup d’œil aux coutures avant qu’ils n’entrent dans la chambre.' },
        { t: 'Prévenir au premier signe', x: 'Un papillon se dit le soir même à table. C’est la meilleure habitude de cette liste.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Romainville (93230) : n’attendez pas d’être prêt à en parler',
      paras: [
        'Une réception dans deux jours, un contrôle annoncé dans un restaurant, une garde-robe de laine qui se troue : l’**urgence** ne laisse pas le temps d’être gêné. Nous travaillons aussi en soirée, le week-end et les jours fériés, à prix constant.',
        'Le **07 68 07 72 19** est ouvert, tout comme WhatsApp. Votre **exterminateur de mites** vous écoute, vous dit quoi isoler, chiffre l’intervention et fixe un créneau à Romainville.',
      ],
    },
    mairieNote: 'Inutile de redouter un signalement à la **mairie** : des mites dans un logement privé n’intéressent pas les services municipaux. L’hygiène communale intervient plutôt pour un local à l’abandon ou un habitat insalubre. Pour un placard ou une armoire, voyez votre **propriétaire**, votre **syndic** ou nous.',
  },
}

export default fiche
