// Mites à Lagny-sur-Marne (25/12/2026). Angle : donner sans transmettre. Ville de foire, de « Troc et Puces » et de boîtes à livres : que peut-on prêter, vendre, offrir ou léguer quand on a eu des mites, et dans quel état ?
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/lagny-sur-marne.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77243', 'Lagny-sur-Marne')
const INSEE = { label: 'Insee, dossier complet, Lagny-sur-Marne (77243) : logements par type et époque de construction, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77243' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un manteau pour votre sœur, un paquet de farine pour la voisine, un tapis pour le prochain « Troc et Puces » : à Lagny-sur-Marne, ville de foire depuis le Moyen Âge, les objets aiment changer de mains. Et si des mites partaient avec ? Nous traitons votre cuisine ou votre penderie, et nous vous disons ce que vous pouvez donner l’esprit tranquille.',
  societe: {
    titre: 'Société de désinsectisation à Lagny-sur-Marne (77400) : arrêter les mites avant qu’elles ne passent chez un autre',
    paras: [
      'Au Moyen Âge, Lagny accueillait l’une des grandes foires de Champagne, parmi les six plus célèbres. On y échangeait des marchandises ; aujourd’hui, on se prête un pull, on partage un gros sac de riz, on cède un fauteuil. Chacun de ces gestes peut transporter des œufs. Notre **société de désinsectisation** travaille donc dans deux directions : éliminer les mites là où elles vivent, et empêcher qu’un objet encore habité quitte la maison.',
      'Ce qui se transmet dépend de l’insecte. Avec la **mite alimentaire**, c’est un paquet : farine, noix, chocolat, graines, croquettes. Avec la **mite des vêtements**, c’est une matière animale : laine, soie, plumes, feutre, cuir, fourrure. Un tee-shirt en coton ou une boîte de conserve ne transmet rien de tel. Pour les **21 461 Latignaciens** (Insee), cette distinction évite deux erreurs opposées, tout jeter par crainte ou tout distribuer par gentillesse.',
      'Depuis Saint-Maurice, l’A4 nous conduit à Lagny tous les jours. Le technicien, titulaire du **Certibiocide**, identifie d’abord ce qui voyage. Un canapé reçu en cadeau et des démangeaisons la nuit ? Consultez plutôt la page [punaises de lit à Lagny](/punaises-de-lit/lagny-sur-marne). Des paquets grignotés et des crottes au fond du cellier ? Il s’agit d’un rongeur, voyez la [dératisation à Lagny](/deratisation/lagny-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '45,4 %', texte: 'des ménages latignaciens sont installés depuis au moins dix ans. Au moment de vider une armoire, il y a de quoi donner, donc de quoi vérifier.', source: INSEE },
    { valeur: '735', texte: 'résidences principales datent d’avant 1919. Dans une maison ancienne, ce que l’on transmet peut avoir attendu longtemps sous le toit ou à la cave.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'pour que les œufs de mite alimentaire éclosent. Un sachet offert le samedi peut révéler ses larves une ou deux semaines plus tard, chez le destinataire.', source: WIKI_EN_PLODIA },
    { valeur: '2 semaines', texte: 'de congélation au moins pour un textile, à une température située entre −18 et −20 °C : le délai à respecter avant de prêter un lainage suspect.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Lagny : ce qui se donne, se prête et se garde, d’un quartier à l’autre',
    intro: 'La ville descend du plateau de la Brie jusqu’à la **Marne**, avec un centre ancien au milieu. Nous avons associé à chaque secteur un échange plausible et la vérification qui l’accompagne.',
    zones: [
      {
        nom: 'Les berges et la boîte à livres',
        texte: 'Sur les bords de Marne, une boîte vitrée permet de déposer un roman et d’en prendre un autre. C’est le don le plus simple qui soit : le papier d’un livre de poche ne fait pas partie des repas de nos deux mites. Il n’en va pas de même d’une couverture en cuir ou d’un marque-page en feutre. Avant de déposer un ouvrage resté dans une armoire infestée, feuilletez-le, secouez-le dehors et regardez sa tranche.',
        photo: photoVille('lagny-sur-marne', 'boite-livres.jpg', 'Une boîte à livres vitrée installée devant une grille à Lagny-sur-Marne', 'Une **boîte à livres** de Lagny : un roman se partage sans crainte des mites, un lainage demande un contrôle.', 'Davric', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:D%C3%A9pose_de_livres_%C3%A0_Lagny.jpg'),
      },
      {
        nom: 'La place de la Fontaine et le centre ancien',
        texte: 'Rues étroites, maisons hautes, caves : le centre garde la forme de la ville médiévale. L’échange type y serait le meuble de famille que l’on descend d’un étage à l’autre. Une commode peut abriter des larves dans le feutre d’un tiroir ou derrière un fond disjoint. Nous la vidons, nous aspirons les glissières et les angles, et nous traitons les fentes avant qu’elle rejoigne une autre chambre.',
      },
      {
        nom: 'Le quai Saint-Père',
        texte: 'Le long du **quai**, l’échange se fait plutôt à table. Si vous partagez des biscuits, des noix ou un mélange de graines, prenez-les dans un bocal contrôlé et non dans un sachet ouvert depuis l’été. Les immeubles et maisons voisins n’ont pas de mites parce qu’il y a de l’eau : elles suivent la nourriture. Dans la cuisine, nous vérifions en priorité les denrées achetées en grande quantité et réparties entre plusieurs personnes.',
        photo: photoVille('lagny-sur-marne', 'quai-saint-pere.jpg', 'Des promeneurs sur le large quai Saint-Père, au bord de la Marne', 'Le **quai Saint-Père** : pour un goûter partagé, mieux vaut un bocal vérifié qu’un vieux sachet où des mites ont pu pondre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Saint_P%C3%A8re_-_Lagny-sur-Marne_(FR77)_-_2025-07-22_-_1.jpg'),
      },
      {
        nom: 'Les coteaux et les quartiers sud',
        texte: 'Pavillons et jardins occupent les hauteurs. Une maison a de la place, elle sert parfois de garde-meuble aux enfants partis, aux amis entre deux logements. Un carton confié reste fermé, personne n’ose l’ouvrir, et les plumes ou la laine qu’il contient restent à la disposition des larves. Nous recommandons une règle simple : on accepte un dépôt textile seulement s’il est lavé, sec et enfermé dans une housse.',
        photo: photoVille('lagny-sur-marne', 'vue-generale.jpg', 'Carte postale ancienne montrant les maisons et les arbres de Lagny', '**Lagny sur une carte ancienne** : dans les maisons des coteaux, un carton confié par un proche peut héberger des mites.', 'Lomita', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L1650_-_Lagny-sur-Marne_-_Vue_g%C3%A9n%C3%A9rale.jpg'),
      },
      {
        nom: 'Vers la gare, de l’autre côté des ponts',
        texte: 'La gare de **Lagny - Thorigny** se trouve sur les communes voisines, et l’on franchit la Marne pour la rejoindre. Pour un étudiant qui repart avec des provisions et des pulls dans le même sac, l’échange a lieu le dimanche soir. Les deux mites peuvent alors faire le trajet ensemble. Séparez nourriture et lainages, choisissez des boîtes rigides, et demandez comment vont les placards à l’arrivée.',
      },
    ],
  },
  especes: {
    titre: 'Quatre indices de mites à relever avant de donner quelque chose à Lagny',
    intro: 'Posez l’objet sur une surface claire et comparez. Si l’un de ces signes apparaît, il ne part pas : photographiez-le, emballez-le et demandez-nous un avis.',
    items: [
      {
        nom: 'Une aile grise et cuivrée près du paquet',
        texte: 'La **mite alimentaire**, ou pyrale des fruits secs, a la base de l’aile gris clair et le bout couleur cuivre. Présente autour d’un paquet, elle peut y avoir pondu : la femelle dépose de 100 à 300 œufs. L’emballage n’offre pas toujours de trace visible. En cas de doute, gardez le produit en observation dans un bocal, plutôt que de l’offrir.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : vue près d’un paquet, elle suffit à suspendre le cadeau.' },
      },
      {
        nom: 'Un papillon mort dans la boîte de réserve',
        texte: 'Un cadavre aux deux teintes, au fond d’une boîte que l’on s’apprêtait à donner, signale un passage. Videz-la entièrement. Fils soyeux, grumeaux, petites peaux : le contenu se jette. Boîte lavée et bien sèche, elle peut servir de nouveau, y compris chez quelqu’un d’autre. C’est la denrée qui transmet, pas le récipient propre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** au fond d’une boîte : on jette la denrée, on lave, puis on peut donner le récipient.' },
      },
      {
        nom: 'Un petit papillon doré dans la housse',
        texte: 'Entre 7 et 10 mm, uni, brillant, il disparaît dans un pli. L’adulte de la **mite des vêtements** ne mange pas, il se reproduit : 40 à 50 œufs par femelle. En voir un dans une housse fermée veut dire que l’insecte y a grandi. Tout ce qui partage la housse est concerné, même la pièce qui semble intacte.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : trouvée dans une housse, elle met tout le contenu en attente.' },
      },
      {
        nom: 'Une zone rasée au revers d’un col',
        texte: 'Avant le trou, il y a parfois une simple usure : les fibres de surface sont mangées, la trame reste. Autour, des **plaques de soie** et des crottes de la teinte du lainage. Un acheteur ou un proche s’en apercevrait tôt ou tard. S’il y a des mues velues et pas de fil, c’est à l’anthrène qu’il faut penser.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu mangé par des mites** : un vêtement dans cet état ne se prête pas avant d’avoir été soigné.' },
      },
    ],
  },
  local: {
    titre: 'Comment une mite change de foyer à Lagny : offrir, vendre, hériter, partager',
    paras: [
      '**On offre.** Vêtements d’enfant en laine qui passent du grand au petit, plaid neuf jamais utilisé, boîte de chocolats que l’on n’ouvrira pas. L’intention est bonne, le stockage l’est moins. Un cadeau rangé six mois dans une armoire atteinte arrive avec ses larves. Lavez les lainages juste avant de les remettre, et non au moment où vous les avez mis de côté. Pour une denrée, regardez la date, la fermeture et les plis de l’emballage.',
      '**On vend.** Lagny a son « Troc et Puces » au printemps et sa « Foire aux jouets » à la rentrée. Peluches garnies de laine, tapis, chapeaux et manteaux s’y prêtent. Un vendeur scrupuleux contrôle les coutures et précise que la pièce a été nettoyée ; un acheteur prudent la garde emballée jusqu’au lavage. Rien n’indique que ces manifestations posent problème : c’est l’objet qui compte, où qu’il change de mains.',
      '**On hérite.** Vider le logement d’un parent oblige à décider vite. Fourrures, édredons, tapis roulés et couvertures se retrouvent dans le même carton, l’atteint avec le sain. Faites trois tas : ce qui a été inspecté, ce qui attend, ce qui est abîmé. Le tas du milieu reste emballé et ne rejoint aucune chambre. Le cycle de la mite des vêtements pouvant durer d’un mois à deux ans, un contrôle unique le jour du déménagement ne suffit pas.',
      '**On partage.** Acheter à plusieurs un grand sac de riz ou de farine revient à partager aussi son sort. Si un foyer signale des papillons, prévenez les autres sans gêne. Chacun vérifie sa part, la verse dans une boîte à joint et surveille ; un traitement ne concerne que les cuisines où des larves sont trouvées. L’immeuble fonctionne de même : deux tiers des logements latignaciens sont des appartements (Insee), et une mite alimentaire qui vole peut trouver seule la cuisine d’à côté.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Lagny-sur-Marne (77400) : de la source jusqu’à l’objet que l’on peut rendre',
    etapes: [
      { t: 'Suivre l’objet', x: 'Au téléphone, nous demandons ce qui est arrivé récemment et ce qui est reparti. Une photo confirme l’espèce. Le prix vous est donné tout de suite : **dès 120 € TTC** pour la cuisine ou la penderie, un devis gratuit si la maison entière ou un commerce est en cause ([détail des tarifs mites](/tarifs/mites)).' },
      { t: 'Séparer le sain du suspect', x: 'Sur place, le technicien examine denrées et textiles et les répartit : à jeter, à soigner, à garder, à rendre. Il contrôle ensuite le meuble qui les contenait, puis les pièces voisines. Un objet prêté qui n’est plus là figure tout de même sur la liste, pour que vous puissiez prévenir.' },
      { t: 'Traiter ce qui reste chez vous', x: '**Aspiration** des fentes et des angles, **vapeur sèche** sur les bois, tapis et sièges qui l’acceptent, **froid** pour la laine fine ou la soie. Si des larves occupent les plinthes, un **insecticide professionnel** y est déposé avec précision, à distance des vêtements, de la literie et des provisions.' },
      { t: 'Autoriser de nouveau les échanges', x: 'Des **pièges à phéromones** suivent les mâles. Quand plus rien ne bouge et que les lainages ont été soignés, vous pouvez prêter et donner. Une attestation est remise, la garantie dure **un an** et un nouveau passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Lagny (77400) : cinq échanges qui tournent mal, situations types',
    cas: [
      { t: 'Le manteau rendu avec un trou', x: 'Situation type : un manteau de laine prêté à une amie revient percé. Chez laquelle des deux vit la mite ? Le trou ne le dit pas. Nous comparons les deux penderies en photo, cherchons soie et crottes, puis traitons là où des larves sont présentes. Le manteau part au nettoyage avant de retrouver son cintre.' },
      { t: 'Le tapis du grenier destiné à la vente', x: 'Imaginons un tapis de laine descendu la veille d’un vide-grenier. Déroulé au soleil, il montre des bords rasés et des fils. Il ne part pas. Nous aspirons les deux faces, évaluons la solidité, et proposons la vapeur sèche si le tissage la supporte. S’il se défait, il quitte la maison emballé, et le traitement se concentre sur le grenier.' },
      { t: 'Le sac de farine coupé en trois', x: 'Dans ce cas imaginé, trois foyers se partagent vingt-cinq kilos. L’un voit des papillons, les deux autres pas encore. Chacun ouvre sa part au-dessus d’un plateau clair. Celui qui trouve des fils jette tout et fait traiter les fentes du placard ; les deux autres transvasent, puis surveillent leur bocal.' },
      { t: 'Les vêtements du grand frère', x: 'Situation type : gilets et bonnets de laine attendent dans une valise le deuxième enfant. À l’ouverture, un petit papillon doré. Nous traitons le placard où dormait la valise. Les lainages lavables passent à la température que permet l’étiquette, les autres au froid, le temps complet. La valise est aspirée avant de resservir.' },
      { t: 'La boutique qui reprend et revend', x: 'Supposons un commerce de seconde main qui reçoit des dépôts. Un seul lainage atteint menace les pièces voisines. Nous proposons un point d’arrivée séparé, un contrôle des coutures, puis un traitement de la réserve et des cabines après la fermeture. Le devis se fait sur visite ou sur photos.' },
    ],
  },
  quiPaie: {
    titre: 'Mites transmises à Lagny : qui paie quand l’insecte vient d’ailleurs ?',
    paras: [
      'Entre particuliers, la réponse est modeste. Prouver qu’un pull prêté a apporté des larves est difficile, puisque le cycle peut s’étaler sur des mois. L’occupant prend donc en charge le traitement de son logement, et l’on s’épargne une brouille. Mieux vaut un message franc à la personne concernée qu’une facture disputée.',
      'Avec un logement, la règle est plus nette. Celui que l’on vous remet doit être libre de toute infestation : la **loi du 6 juillet 1989** l’impose au bailleur dans son article 6, et l’État le rappelle parmi les critères de décence. Si l’appartement vous a été « transmis » avec ses mites, photographiez les cocons dès l’entrée dans les lieux et écrivez au propriétaire.',
      'Reste ce qui appartient à tous. Un local à vélos où s’entassent des tapis abandonnés, un comble commun rempli de nids : le **syndic** doit s’en occuper. La désinsectisation de ces parties peut être répercutée dans les charges locatives. Vous trouverez d’autres exemples dans [nuisibles : locataire, propriétaire ou copropriété ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Puis-je donner mes vêtements si j’ai eu des mites ?', a: 'Oui, après les avoir soignés. Un lavage à chaud, un passage au sèche-linge ou un nettoyage à sec, selon l’étiquette, conviennent aux pièces solides. Les plus fragiles vont au froid pendant deux semaines au moins. Remettez-les ensuite dans un sac neuf, pas dans la housse d’origine.' },
    { q: 'Je vends un tapis au « Troc et Puces » de Lagny : que vérifier ?', a: 'Les quatre bords et l’envers, en plein jour. Cherchez des fils blancs, des zones sans poil, de petites crottes assorties à la laine. Aspirez les deux faces la veille, dehors si possible. Au moindre doute, ne le vendez pas et envoyez-nous une photo.' },
    { q: 'Et si j’achète un ours en peluche à la Foire aux jouets ?', a: 'Lisez l’étiquette ou touchez la matière. Une peluche ancienne peut contenir de la laine ou du feutre, que la larve consomme. Gardez-la dans un sac fermé, puis lavez-la ou placez-la au froid avant de l’installer dans une chambre d’enfant.' },
    { q: 'Combien coûte votre passage à Lagny-sur-Marne ?', a: 'La première pièce, cuisine ou penderie, est traitée **dès 120 € TTC**. Pour une maison des coteaux où cuisine, combles et garage sont en cause, nous préparons un devis gratuit. Le jour choisi, même un dimanche, ne modifie pas le prix.' },
    { q: 'Je garde les cartons de ma fille dans ma maison des coteaux : que lui demander ?', a: 'Trois choses. Y a-t-il de la laine, des plumes ou du cuir ? Ces affaires ont-elles été nettoyées ? A-t-elle vu des papillons chez elle ? Ouvrez les cartons textiles ensemble, puis refermez en housse ce qui est sain. Le carton nu ne protège pas.' },
    { q: 'Une vieille armoire du centre ancien peut-elle transmettre des mites une fois vide ?', a: 'Elle peut garder des cocons ou quelques larves dans un joint, un fond doublé de feutre ou l’arrière d’un tiroir. Aspirez toutes les rainures avant de la céder. Si elle a contenu des lainages troués, un traitement des fentes est plus sûr pour celui qui la reçoit.' },
    { q: 'Mon fils rentre chaque week-end par la gare de Lagny - Thorigny : qui contamine qui ?', a: 'Impossible à dire sans regarder des deux côtés. Demandez-lui une photo de ses placards et de sa penderie, et faites la même chose chez vous. Transportez provisions et lainages dans des contenants séparés tant que l’un des deux logements n’est pas sain.' },
    { q: 'Une boîte à livres peut-elle propager des mites ?', a: 'Ce serait étonnant pour des livres de poche, car le papier n’est pas l’aliment de ces larves. Restent les reliures en cuir et les objets en laine parfois glissés dans un ouvrage. Un coup d’œil à la tranche et quelques pages tournées suffisent.' },
    { q: 'Dois-je avertir mes voisins si j’ai des mites alimentaires ?', a: 'C’est utile en immeuble, et cela n’a rien de honteux : un paquet contaminé peut venir de n’importe quel magasin. Dites simplement quel aliment était atteint et depuis quand. Vos voisins contrôleront leurs propres réserves, ce qui protège aussi la vôtre.' },
    { q: 'Puis-je offrir des biscuits maison si ma farine était infestée ?', a: 'Non, cette farine se jette, même tamisée. Attendez que le placard ait été vidé et nettoyé, rachetez un paquet neuf et versez-le sans attendre en bocal. Vos biscuits seront alors irréprochables. Pour comprendre d’où venait le problème, lisez [les mites dans la cuisine](/blog/mites-alimentaires-cuisine).' },
    { q: 'La banque alimentaire ou une collecte peut-elle prendre mes paquets ?', a: 'Donnez seulement des produits neufs, scellés, conservés hors du placard infesté. Ce qui a voisiné avec des larves n’a pas sa place dans une collecte, car un stock entier pourrait être touché. Dans le doute, abstenez-vous et faites votre don après le traitement.' },
    { q: 'Comment envoyer un pull de laine par la poste sans y joindre une mite ?', a: 'Lavez-le, laissez-le sécher complètement, examinez le col et les poignets à la lumière, puis fermez-le dans un sachet étanche. Conseillez au destinataire de le porter : un vêtement qui sert régulièrement est rarement attaqué.' },
    { q: 'Une fourrure héritée est-elle perdue si elle perd ses poils ?', a: 'Pas forcément. Écartez-la des autres textiles et ne la secouez pas à l’intérieur. Le froid, tenu au moins deux semaines dans un emballage étanche, peut arrêter les larves. Il ne remplace pas les poils tombés, et une peau trop abîmée ne se répare pas toujours.' },
    { q: 'Faut-il traiter toute la maison à cause d’un seul objet reçu ?', a: 'Non, si l’objet a été isolé dès son arrivée. S’il est resté plusieurs mois dans une pièce, nous contrôlons cette pièce, le meuble et les textiles proches. L’étendue du traitement suit les traces, elle n’est jamais fixée d’avance.' },
    { q: 'Les mites peuvent-elles passer d’une personne à une autre ?', a: 'Non. Elles ne vivent pas sur nous et ne piquent pas. Ce sont les objets qui voyagent. Une personne sensible peut avoir une réaction allergique liée à la mite des vêtements ; un médecin saura la conseiller.' },
    { q: 'Un sachet de lavande glissé dans le colis protège-t-il ?', a: 'Il parfume, sans plus. Aucun sachet ne fait disparaître des larves déjà présentes. Même le cèdre donne rarement un résultat, selon l’université du Kentucky. Un vêtement propre dans un emballage étanche offre une vraie garantie au destinataire.' },
    { q: 'On m’a donné une boîte de boules antimites : puis-je m’en servir ?', a: 'Laissez-la fermée. Si l’étiquette mentionne le paradichlorobenzène, sachez que cette substance est interdite comme biocide dans l’Union européenne depuis 2008. Ne la donnez pas à votre tour, et ne comptez pas sur elle pour remplacer un traitement.' },
    { q: 'Que fait concrètement votre technicien des objets infestés ?', a: 'Il vous les montre, vous explique s’ils se soignent, puis vous décidez. Rien n’est jeté sans votre accord. Les aliments ouverts partent en sac noué ; les textiles récupérables sont orientés vers la chaleur ou le froid, jamais vers une pulvérisation.' },
    { q: 'Travaillez-vous aussi à Montévrain et de l’autre côté de la Marne ?', a: 'Oui. Une page est consacrée aux [mites à Montévrain](/mites/montevrain), commune qui touche Lagny. Pour Thorigny, Pomponne et le reste de la région, partez du [service de traitement des mites](/services/mites), puis envoyez-nous votre adresse.' },
    { q: 'Que vous dire en premier au téléphone ?', a: 'Ce que vous avez vu, puis ce qui est entré ou sorti de chez vous ces derniers mois : don, achat, prêt, héritage. Une photo envoyée par WhatsApp au **07 68 07 72 19** complète le récit. Le devis est gratuit et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Lagny-sur-Marne', 'foire médiévale, coteaux, gare de Lagny - Thorigny, manifestations'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Lagny (77400) sans les refiler à personne : 7 repères',
      points: [
        '**Rien ne sort** de la maison avant d’avoir été contrôlé à la lumière.',
        '**Un paquet ouvert** ne se donne pas, un bocal vérifié se partage.',
        '**Laine, soie, plume, feutre, cuir** : les seules matières textiles à surveiller.',
        '**Laver, chauffer ou congeler** le vêtement avant de le prêter.',
        '**Traiter le meuble** où l’objet se trouvait, faute de quoi le suivant sera touché.',
        '**Prix annoncé d’avance** : une pièce dès 120 € TTC, devis pour le reste ([grille des mites](/tarifs/mites)).',
        '**Une année de garantie**, et une équipe joignable 7j/7 en cas d’urgence.',
      ],
    },
    barometre: 'Les durées et les quantités citées ici viennent de travaux universitaires, de l’Insee ou d’organismes du patrimoine, dont la liste figure plus bas. Avant de prêter un lainage, prenez cinq minutes pour lire [l’origine des mites des vêtements et leur prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’objet que l’on vous a confié cache un insecte inconnu ? La page [reconnaître un nuisible](/identifier-nuisible) aide à le classer. Pour départager les deux papillons, voyez [ce qui sépare mite de cuisine et mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Élimination des mites à Lagny : la bonne méthode selon ce que vous voulez garder ou donner',
      intro: 'Un objet promis à quelqu’un mérite le même soin qu’un objet que l’on conserve. Nous choisissons la méthode d’après sa matière, sa valeur et le délai dont vous disposez.',
      items: [
        { t: 'Pour un meuble : l’aspiration', x: 'Tiroirs sortis, l’embout plat suit les glissières, les angles, le dos. Le meuble peut ensuite changer de pièce ou de propriétaire sans emporter de cocons visibles.' },
        { t: 'Pour un tapis ou un fauteuil : la vapeur sèche', x: 'Elle tue par la chaleur, au contact, sans déposer de produit. Certaines teintures et certaines colles ne la supportent pas : le traitement est alors orienté vers une autre méthode.' },
        { t: 'Pour une étole ou un feutre : le froid', x: 'Le textile reste dans son sac pendant toute la durée. C’est la méthode la plus douce pour un souvenir de famille, à condition de ne pas être pressé.' },
        { t: 'Pour les murs et les fentes : l’insecticide', x: 'Il concerne le logement, jamais l’objet offert. Le technicien le réserve aux creux où des larves restent hors de portée des autres moyens.' },
        { t: 'Pour savoir si l’on peut prêter : le piège', x: 'Une plaquette à phéromones encore garnie de mâles invite à attendre. Vide pendant des semaines, elle va dans le bon sens, sans dispenser de l’examen du vêtement.' },
      ],
    },
    pourquoi: {
      titre: 'Mites à Lagny : ce que nous vous transmettons, en dehors d’une facture',
      items: [
        { t: 'Un nom', x: 'Mite de la cuisine, mite de la laine ou anthrène, vous saurez quoi dire à ceux qui ont reçu vos affaires.' },
        { t: 'Un prix', x: 'Fixé après examen des photos, identique le soir et le samedi.' },
        { t: 'Un tri raisonné', x: 'Nous sauvons ce qui peut l’être et nous le disons quand une pièce est perdue.' },
        { t: 'Une méthode expliquée', x: 'Vapeur, froid ou produit : vous connaissez la raison du choix avant le début du travail.' },
        { t: 'De la réserve', x: 'Un véhicule banalisé peut être demandé, et nous ne prévenons vos voisins de rien.' },
        { t: 'Un écrit', x: 'L’attestation de traitement se joint à un dossier de location, de copropriété ou d’hygiène.' },
      ],
    },
    attente: {
      titre: 'D’ici notre arrivée à Lagny : bloquer les départs, préparer le tri',
      faire: [
        'Suspendre les **dons** et les **ventes** de textiles.',
        'Rappeler le **bénéficiaire** d’un objet parti récemment.',
        'Fermer chaque denrée suspecte dans un **sac distinct**.',
        'Mettre de côté l’**emballage** où l’insecte a été vu.',
        'Dresser la liste des **arrivages** : colis, meubles, achats.',
      ],
      eviter: [
        'Déposer un tapis atteint sur le **trottoir**, où quelqu’un pourrait le prendre.',
        'Confier vos lainages à un **proche** pour les mettre à l’abri.',
        'Rendre un vêtement emprunté **sans le dire**.',
        'Pulvériser un produit sur un **objet à offrir**.',
        'Mélanger la **valise reçue** avec votre propre linge.',
      ],
      note: 'Un héritage textile troué sans le moindre fil de soie peut venir d’un coléoptère. Notre page sur [l’anthrène, cet autre mangeur de laine](/blog/anthrenes-origine-traitement) vous aidera à le reconnaître.',
    },
    tarifsIntro: 'À Lagny, nous chiffrons le traitement du lieu, puis nous indiquons ce que chaque objet réclame. Une cuisine seule ne se compare pas à une maison où sont entreposés les lainages de trois générations.',
    garantie: {
      titre: 'Un an de garantie à Lagny : et si les mites reviennent avec un nouvel objet ?',
      paras: [
        'Durant les premières semaines, un adulte peut encore éclore d’un cocon formé auparavant. Il ne remet pas le traitement en cause. Regardez surtout s’il y a de nouvelles larves, de la soie fraîche ou des trous que vos photos ne montraient pas.',
        'Dans ce cas, contactez-nous. La garantie court pendant **un an** : nous réexaminons le logement, ce qui y est resté et ce qui y est entré depuis, puis nous traitons encore si besoin. Vous n’avez pas à démontrer d’où vient l’insecte.',
      ],
    },
    pros: {
      titre: 'Commerces et associations de Lagny : recevoir et revendre sans mites',
      intro: 'Commerces du centre, vestiaires, cuisines collectives : dès qu’un lieu reçoit des objets ou des denrées de provenances diverses, l’arrivée est le moment à surveiller. Nos devis précisent le local, l’espèce et la méthode.',
      items: [
        { t: 'Dépôts-ventes et friperies', x: 'Une table claire, un sac par déposant, un contrôle des cols. Les pièces suspectes attendent à part, la réserve est traitée quand les portants sont vides.' },
        { t: 'Restaurants et traiteurs', x: 'Ce qui sort de votre cuisine porte votre nom. Nous inspectons farines, noix et épices, dans l’esprit du règlement (CE) n° 852/2004, qui demande de maîtriser les nuisibles.' },
        { t: 'Épiceries et coffrets cadeaux', x: 'Chocolats, fruits secs et thés composent de jolis paniers. Un lot stocké longtemps mérite d’être ouvert avant d’être emballé.' },
        { t: 'Associations et vestiaires', x: 'Les lainages donnés se déballent loin du stock propre. Si des larves sont trouvées, nous traitons la pièce et vous aidons à fixer une règle d’accueil.' },
      ],
    },
    prevention: {
      titre: 'Cinq réflexes de bon voisin contre les mites à Lagny',
      items: [
        { t: 'Donner propre', x: 'Le lavage se fait juste avant le don. Ainsi, le destinataire peut ranger la pièce sans hésiter.' },
        { t: 'Recevoir emballé', x: 'Tout lainage d’occasion reste dans son sac jusqu’à son passage au lavage, au pressing ou au froid.' },
        { t: 'Partager en bocaux', x: 'Un achat groupé se répartit dès la livraison entre des boîtes fermées, avec la date d’ouverture.' },
        { t: 'Ne pas stocker pour les autres sans regarder', x: 'Un carton confié s’ouvre une fois à l’arrivée. On sait alors ce que l’on abrite.' },
        { t: 'Le dire', x: 'Une mite signalée tôt se traite dans un placard. Passée sous silence, elle peut finir par occuper deux logements.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Lagny-sur-Marne (77400) : quand un objet doit partir demain',
      paras: [
        'Un trousseau à remettre, un logement à rendre, une commande gourmande à livrer : la date ne bouge pas et des larves sont apparues. Appelez, c’est une **urgence** que nous comprenons. Notre équipe répond 7 jours sur 7, tard le soir et le week-end compris, sans tarif majoré.',
        'Au **07 68 07 72 19**, un **exterminateur** vous indique ce qui peut partir, ce qui doit rester et ce qui réclame un traitement. Il convient ensuite d’un créneau à Lagny et vous donne le montant avant de se déplacer.',
      ],
    },
    mairieNote: 'La **mairie de Lagny-sur-Marne** ne traite pas les mites d’un logement privé. Elle peut être alertée, par son service d’hygiène, si un dépôt de textiles ou de denrées abandonné affecte un immeuble et que le **syndic** ou le **propriétaire** reste sans réaction.',
  },
}

export default fiche
