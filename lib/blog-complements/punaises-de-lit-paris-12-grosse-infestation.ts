import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Pulvérisation, nébulisation, fumigène : trois traitements que l'on confond" },
    { t: 'p', x: "**La pulvérisation protège des surfaces dans la durée, la nébulisation frappe vite dans l'air de la pièce, le fumigène du commerce ne fait bien ni l'un ni l'autre.** La Ville de Paris décrit les deux premiers comme complémentaires dans une intervention professionnelle : un produit à effet durable sur les plinthes et les sols, puis un produit à effet de choc diffusé dans l'atmosphère. Ce sont les deux techniques employées sur ce chantier du 12e." },
    { t: 'table', head: ["Technique", "Où va le produit", "Ce qu'elle ne fait pas"], rows: [
      ["Pulvérisation professionnelle", "Fentes, plinthes, cadre du lit, dos des meubles", "Elle ne détruit pas les œufs"],
      ["Nébulisation professionnelle", "Fines gouttelettes dans toute la pièce", "Elle ne remplace pas le travail fente par fente"],
      ["Fumigène du commerce", "Un nuage qui retombe sur les surfaces visibles", "Il n'atteint guère les cachettes"],
      ["Bombe aérosol", "Là où la main vise", "Elle ne traite pas une colonie"],
      ["Poudre répandue au sol", "Partout, même dans l'air respiré", "Elle ne se dose pas, et la terre de diatomée est déconseillée"],
    ] },
    { t: 'p', x: "La nuance compte au moment de lire un devis. Une **nébulisation seule**, sans inspection ni pulvérisation dans les cachettes, laisse de côté l'essentiel du problème, car les insectes passent la journée à l'abri. Demandez donc deux précisions : quelles zones reçoivent un produit durable, et quel est le délai avant de rentrer. Pour les produits vendus en magasin, l'explication complète est dans [fumigène contre les punaises de lit](/blog/fumigene-punaises-de-lit)." },
    { t: 'p', x: "Gardez aussi en tête l'avis des autorités. L'Anses demande d'utiliser les méthodes physiques en priorité et réserve l'insecticide aux cas où l'infestation persiste, par un professionnel. Une très grosse infestation peut justifier ce renfort. Il s'ajoute alors à l'aspiration, au linge chauffé et à la vapeur, il ne les remplace pas." },

    { t: 'h2', x: "Tout le logement est infesté : par quelle pièce commencer ?" },
    { t: 'p', x: "**Par une petite pièce que vous rendez propre et que vous gardez propre, presque toujours la salle de bains.** Quand les punaises sont partout, on veut tout vider en même temps. On mélange alors le sain et l'infesté, et la fatigue fait le reste. Une pièce carrelée, claire, avec peu de meubles, devient votre sas : c'est là que l'on se change, et que l'on stocke les sacs déjà traités." },
    { t: 'table', head: ["Ordre", "Pièce", "Ce que vous y faites"], rows: [
      ["1", "Salle de bains", "La vider, l'inspecter, y ranger les sacs propres"],
      ["2", "Chambre la plus touchée", "Linge en sacs, dessous du lit dégagé, tiroirs vidés"],
      ["3", "Autres chambres", "Même travail, une chambre terminée avant la suivante"],
      ["4", "Salon", "Canapé écarté du mur, coussins et plaids en sacs"],
      ["5", "Entrée et couloir", "Manteaux, sacs et chaussures isolés"],
      ["6", "Cuisine", "Aliments fermés, chaises tapissées contrôlées"],
    ] },
    { t: 'img', src: '/blog/commode-tiroir-ouvert.jpg', alt: "Commode en bois avec un tiroir vide entièrement ouvert, à préparer avant un traitement contre les punaises de lit", legende: "Un **tiroir vidé et ouvert** : son fond, ses angles et ses rails deviennent visibles, donc contrôlables.", credit: 'FASTILY', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Chest_of_drawers_1_2019-05-06.jpg' },
    { t: 'p', x: "Avancez par **petits lots** plutôt que par journées entières. Un sac de linge rempli, fermé, étiqueté « à traiter » avec un ruban rouge, puis porté directement à la machine, vaut mieux que dix sacs ouverts dans le couloir. Changez de couleur pour le propre. Un proche qui aide doit laisser son manteau et son sac hors de la zone touchée. La liste complète des gestes se trouve dans [préparer son logement avant le traitement](/blog/preparer-logement-traitement-punaises-de-lit)." },
    { t: 'p', x: "Parfois, l'encombrement rend tout accès impossible. Ne forcez pas et ne jetez pas tout sur le trottoir : prévenez-nous avant la visite. Nous proposons le débarras et le [nettoyage de logements Diogène](/services/nettoyage-diogene), et l'ordre des opérations se décide sur place. Si la personne est sous tutelle ou sous curatelle, le devis est adressé au tuteur ou au curateur." },

    { t: 'h2', x: "Fatigue, boutons, pâleur : quand consulter lors d'une grosse infestation ?" },
    { t: 'p', x: "**Voyez un médecin dès que les nuits ne suffisent plus à récupérer, que les boutons s'infectent ou qu'une personne fragile devient pâle et essoufflée.** Les punaises de lit ne sont pas connues pour transmettre de maladie, rappelle l'Anses. Leurs conséquences sont pourtant réelles : troubles du sommeil, anxiété, hypervigilance, isolement par peur du regard des autres. L'agence évoque même des signes proches d'un stress post-traumatique chez des victimes d'infestations longues." },
    { t: 'p', x: "Le **manque de fer** est plus rare et moins connu. L'Anses le dit possible lors d'une infestation massive et ancienne, surtout chez l'enfant. En 2021, une étude hospitalière américaine a comparé 332 patients des urgences porteurs de punaises à près de 5 000 autres : 59,5 % des premiers étaient anémiés, contre 36,9 % des seconds. Elle montre un lien, pas une cause certaine, car ces patients pouvaient avoir d'autres raisons d'être anémiés." },
    { t: 'ul', items: [
      "**Consultez dans les jours qui viennent** : boutons chauds, douloureux ou suintants, insomnie qui dure, tristesse, idée fixe de vérifier le lit.",
      "**Demandez un avis rapide** : enfant, femme enceinte ou personne âgée pâle, très fatiguée, essoufflée à l'effort.",
      "**Appelez le 15** : visage ou gorge qui gonfle, difficulté à respirer, malaise.",
      "**Appelez le 3114**, jour et nuit, si vous avez des idées suicidaires. La honte et l'épuisement ne doivent pas se porter seul.",
    ] },
    { t: 'p', x: "Un point trompe souvent les familles : certains ne réagissent presque pas aux piqûres, en particulier chez les personnes âgées. L'absence de boutons chez un parent ne prouve donc pas que son lit est sain. Inspectez-le comme les autres. Notre récit [chez une personne âgée à Ivry-sur-Seine](/blog/punaises-de-lit-ivry-sur-seine-personne-agee) montre jusqu'où une situation peut aller. Pour soulager la peau, lisez [piqûres de punaises de lit](/blog/piqures-de-punaises-de-lit)." },

    { t: 'h2', x: "Deux passages suffisent-ils quand les punaises sont partout ?" },
    { t: 'p', x: "**Souvent, mais pas toujours : deux visites sont le minimum, et c'est le contrôle qui décide de la suite.** La Ville de Paris parle bien de deux interventions « au minimum », à environ deux semaines d'écart. Une étude menée par l'université Rutgers en 2017 aide à comprendre pourquoi. Dans 32 appartements infestés, les chercheurs revenaient tous les quinze jours tant qu'il restait des insectes, avec un maximum fixé à **28 semaines**." },
    { t: 'p', x: "Ils n'ont pas traité tout le monde de la même façon. Jusqu'à 12 punaises comptées, les méthodes physiques seules donnaient un résultat dans un délai comparable à celui de l'insecticide. Au-delà, combiner les deux prenait autant de temps que le produit seul, mais demandait nettement moins d'insecticide. La leçon vaut pour un grand appartement parisien : on dose l'effort selon ce que l'on compte, et on ne pulvérise pas plus fort parce que l'on a peur." },
    { t: 'p', x: "Quels signes annoncent qu'il faudra revenir ? Plusieurs pièces où l'on dort, un voisin de palier touché qui refuse la visite, des meubles qui n'ont pas pu être vidés, ou des insectes vifs deux semaines après la seconde visite. Chez nous, deux passages sont inclus à partir de 290 € TTC, avec une garantie d'un an. Si les punaises reviennent pendant cette année, nous revenons. Le détail du prix figure sur [tarifs punaises de lit](/tarifs/punaises-de-lit)." },
    { t: 'callout', tone: 'info', title: "Une grosse infestation ne se compte pas en insectes", x: "L'Anses reprend une échelle fondée sur les **lieux touchés**. Le lit seul : un début. D'autres pièces : une infestation importante. Les appartements voisins : très importante. Dites donc au technicien où vous en avez vu, pièce par pièce, plutôt que « il y en a partout »." },

    { t: 'h2', x: "Partir, recevoir, déménager : que peut-on faire pendant le traitement ?" },
    { t: 'p', x: "**Vous pouvez sortir, travailler et voir du monde, mais chaque objet qui quitte le logement doit être contrôlé.** Entre les deux passages, la vie ne s'arrête pas : les insectes voyagent dans les affaires, très peu sur les personnes en mouvement. Une veste passée au sèche-linge et gardée en sac jusqu'au départ suffit, le plus souvent, pour aller travailler sans crainte." },
    { t: 'ul', items: [
      "**Dormir ailleurs quelques nuits** : à éviter si possible. Vous risquez d'emporter des punaises chez un proche, et celles du logement attendront votre retour.",
      "**Recevoir** : reportez les nuits d'invités. Une visite courte dans une pièce peu touchée, manteaux sur une chaise en bois, pose moins de problèmes.",
      "**Garde d'enfants entre deux maisons** : une tenue, un doudou et un cartable vérifiés à chaque passage, et l'autre parent prévenu.",
      "**Aide à domicile, infirmier** : prévenez avant la venue. Prévoyez une chaise lisse et un crochet pour les affaires.",
      "**Déménagement prévu** : dites-le dès le premier appel. Déplacer des meubles avant la fin du traitement infeste le camion, puis le nouveau logement.",
      "**Vente ou prêt d'un meuble** : à suspendre jusqu'à la fin de la surveillance.",
    ] },
    { t: 'p', x: "Pour un déménagement que l'on ne peut pas décaler, demandez une inspection des meubles avant l'emballage, et préférez des bacs en plastique à couvercle aux cartons récupérés. Le voisinage, le bailleur et le nouveau propriétaire gagnent à être informés tôt. Au travail, rien n'oblige à raconter sa vie, mais il existe des précautions simples, détaillées dans [punaises de lit au travail](/blog/punaises-de-lit-au-travail)." },

    { t: 'h2', x: "Paris 12e : qui appeler selon que vous êtes locataire, propriétaire ou aidant ?" },
    { t: 'p', x: "**Le bailleur d'abord si vous louez, une société de traitement tout de suite si vous êtes propriétaire.** La Ville de Paris précise que ses services n'interviennent pas chez les particuliers, sauf pour des personnes en situation précaire adressées par un travailleur social. Attendre une équipe municipale ferait donc perdre des semaines à la plupart des foyers." },
    { t: 'img', src: '/blog/facades-avenue-daumesnil-paris-12.jpg', alt: "Façades d'immeubles avec balcons en fer forgé et platanes, avenue Daumesnil à Paris 12e", legende: "**Avenue Daumesnil, dans le 12e** : un immeuble ancien en pierre accolé à un bâtiment récent.", credit: 'La Citta Vita (photo recadrée)', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Avenue_Daumesnil,_12th_Arrondissement.jpg' },
    { t: 'ul', items: [
      "**Locataire du parc privé** : écrivez au propriétaire avec photos et date. Le site de l'État indique que la détection et la désinfestation sont à sa charge.",
      "**Locataire d'un logement social** : passez par le gardien ou le bailleur. Les recours sont expliqués dans [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social).",
      "**Propriétaire occupant** : appelez une entreprise de désinsectisation et prévenez le syndic si un mur mitoyen est concerné.",
      "**Personne isolée ou en difficulté** : contactez son travailleur social, qui peut saisir la Ville.",
      "**Refus ou silence du bailleur** : le service public Info logement indigne répond au **0806 706 806**.",
    ] },
    { t: 'p', x: "Pour une urgence dans le 12e, nous venons de Saint-Maurice, juste de l'autre côté du bois de Vincennes, sans majoration la nuit ni le week-end. Appelez le 07 68 07 72 19 ou envoyez une photo. Un exterminateur titulaire du Certibiocide confirme l'insecte, évalue l'étendue et vous remet un devis gratuit. Les informations du quartier sont sur [punaises de lit à Paris 12e](/punaises-de-lit/paris-12), et la méthode complète sur [notre traitement des punaises de lit](/services/punaises-de-lit)." },
  ],
  faq: [
    { q: "Faut-il débrancher le détecteur de fumée avant une nébulisation ?", a: "Ne le retirez pas de vous-même. Les fines gouttelettes peuvent le déclencher : signalez au technicien son emplacement et l'existence d'une alarme reliée à l'immeuble. S'il doit être protégé pendant le traitement, vérifiez avec lui qu'il est remis en service et testez-le avant la première nuit." },
    { q: "Peut-on nébuliser une seule chambre d'un appartement ?", a: "Oui, si l'inspection montre que les autres pièces sont saines. Mais l'inspection doit couvrir tout le logement, surtout le canapé et les autres lits. Traiter une seule chambre alors que le salon est touché laisse une réserve d'insectes à quelques mètres." },
    { q: "Combien de punaises peut contenir un logement très infesté ?", a: "Personne ne peut le dire à l'œil, car la plupart restent cachées. C'est pourquoi l'échelle reprise par l'Anses regarde les lieux touchés et non le nombre d'insectes. Une estimation chiffrée donnée au téléphone, sans visite, n'a pas de valeur." },
    { q: "Les punaises de lit peuvent-elles rendre anémique ?", a: "C'est possible mais rare, lors d'une infestation massive et ancienne. Des cas graves ont été publiés chez des personnes âgées ou isolées, avec transfusion. Pâleur, essoufflement et grande fatigue demandent un avis médical et une prise de sang, sans attendre la fin du traitement." },
    { q: "Dois-je prévenir mon assurance habitation ?", a: "Relisez votre contrat et posez la question par écrit. Certaines garanties d'assistance prévoient une aide contre les nuisibles, d'autres l'excluent. Gardez le devis, la facture, les photos et le rapport d'intervention, qui vous seront demandés en cas de prise en charge." },
    { q: "Une aide financière existe-t-elle pour payer le traitement ?", a: "Le site de l'État sur les punaises de lit signale que la CAF peut aider ses allocataires dans certains cas. Contactez-la, ainsi que le service social de votre secteur. Si vous êtes locataire, écrivez d'abord au bailleur, puisque le traitement est en principe à sa charge." },
    { q: "Peut-on traiter quand un occupant refuse de quitter le logement ?", a: "Pas avec une pulvérisation ou une nébulisation : personne ne doit rester dans les pièces traitées. Pour une personne alitée ou très fragile, nous proposons d'abord la vapeur ou le froid, pièce par pièce, en la déplaçant dans une autre chambre pendant le travail." },
    { q: "Faut-il traiter la cave et le local à vélos ?", a: "Rarement en premier. Les punaises restent près des endroits où l'on dort. Contrôlez en revanche un matelas, un canapé ou des valises que vous y avez descendus depuis l'apparition des piqûres : ce sont eux qui ramèneront des insectes à l'étage." },
  ],
  sources: [
    { label: "Ville de Paris : tout savoir sur les punaises de lit", url: 'https://www.paris.fr/pages/tout-savoir-sur-les-punaises-de-lit-et-que-faire-en-cas-d-infestation-24844' },
    { label: "Anses : avis de 2023 sur les punaises de lit, saisine 2021-SA-0147 (PDF)", url: 'https://www.vie-publique.fr/files/rapports/fichiers_joints/290435_AVIS.pdf' },
    { label: "ARS Île-de-France : punaises de lit, prévention, piqûres et traitements", url: 'https://www.iledefrance.ars.sante.fr/punaises-de-lit-en-ile-de-france-prevention-piqures-et-traitements' },
    { label: "Punaises de lit : site d'information de l'État", url: 'https://stop-punaises.gouv.fr/' },
    { label: "Insects, 2017 : lutte selon le nombre de punaises, dans 32 appartements (en anglais)", url: 'https://doi.org/10.3390/insects8030076' },
    { label: "Étude 2021 sur les punaises de lit et l'anémie aux urgences (PubMed, en anglais)", url: 'https://pubmed.ncbi.nlm.nih.gov/33221110/' },
    { label: "Cas publié en 2025 : anémie sévère sans éruption chez une femme de 82 ans (en anglais)", url: 'https://doi.org/10.12890/2025_005877' },
    { label: "3114 : numéro national de prévention du suicide", url: 'https://3114.fr/' },
  ],
}

export default complement
