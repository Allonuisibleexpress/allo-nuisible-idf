// Punaises de lit dans l’Essonne (23/12/2026) : page département, texte écrit à la main
import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('91', 'Essonne')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Sur le plateau, des chambres d’étudiants. Au bord de l’Orge, des pavillons. Près des pistes, des hôtels ; à Évry, des immeubles en gradins. L’Essonne loge ses habitants de mille façons, et la punaise de lit s’accommode de toutes. Notre réponse tient en quatre mots : chercher, traiter, revenir, garantir. Prix écrit dès 290 €, garantie d’un an.',
  societe: {
    titre: 'Désinsectisation des punaises de lit dans l’Essonne (91) : une équipe voisine, du plateau de Saclay à Corbeil',
    paras: [
      'Prenez la carte : Saint-Maurice, où se trouve notre base, est à quelques kilomètres de la limite nord du département. De là, la vallée de la Seine mène droit à Vigneux, Athis-Mons, Ris-Orangis et Corbeil-Essonnes. Notre **société de désinsectisation** se déplace **tous les jours de la semaine**, soirées et dimanches compris, sans gonfler la note.',
      'L’Insee recense **549 736 résidences principales** dans l’Essonne en 2023 : 54,3 % des logements sont des appartements, 44,4 % des maisons. Cet équilibre nous oblige à savoir tout faire. Le matin peut commencer dans une chambre d’étudiant à Palaiseau et l’après-midi se finir dans un sous-sol aménagé de Savigny-sur-Orge, avec deux matériels différents.',
      'Un bon **traitement des punaises de lit** ne se résume pas à un produit. Nous disposons de la cryogénie, de la vapeur sèche et d’insecticides que seul un titulaire du **Certibiocide** peut employer. Nous les combinons, ou nous nous passons du troisième, selon ce que révèle l’inspection et selon les personnes qui vivent dans les lieux.',
      'Le studio et le T1 sont à **290 € TTC**, avec les deux visites. Pour les autres surfaces, le devis gratuit vous parvient avant tout déplacement. Vos insectes sautent ou courent dans la cuisine ? Regardez plutôt nos pages [puces dans l’Essonne](/puces/essonne) et [cafards dans l’Essonne](/cafards/essonne), ou l’ensemble de [nos services dans le 91](/zones/essonne).',
    ],
  },
  chiffres: [
    { valeur: '59 492', texte: 'ménages essonniens ont emménagé depuis moins de deux ans (10,8 %, Insee, 2023). Leurs lits et leurs canapés ont pris la route avec eux.', source: INSEE },
    { valeur: '174 928', texte: 'habitants de 15 à 24 ans, soit 13,1 % de la population (Insee, 2023) : une jeunesse qui loge en résidence, en colocation ou à mi-temps chez ses parents.', source: INSEE },
    { valeur: '6 586', texte: 'chambres dans les 88 hôtels du département au 1er janvier 2026 (Insee), dont une partie vit au rythme des vols.', source: INSEE },
    { valeur: '866 €', texte: 'de dépense annuelle moyenne pour un foyer infesté, selon l’Anses : lessives, literie rachetée et produits inefficaces pèsent lourd.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Punaises de lit dans l’Essonne, secteur par secteur : ce que nous regardons en premier',
    intro: 'Une rivière, une ligne de RER ou un aéroport en disent parfois plus qu’une adresse. Nous avons réuni nos dix villes en six secteurs. Repérez le vôtre et suivez le lien : la page de la commune détaille ses quartiers.',
    zones: [
      {
        nom: 'Le plateau de Saclay et la vallée de l’Yvette',
        texte: 'C’est le secteur des petites surfaces et des grandes rentrées. À [Palaiseau](/punaises-de-lit/palaiseau), 18,9 % des logements n’ont qu’une pièce et 17,7 % des ménages sont arrivés depuis moins de deux ans : les campus du haut expliquent ces chiffres, pas les maisons de Lozère. [Massy](/punaises-de-lit/massy), avec 88,7 % d’appartements et une gare à grande vitesse, additionne les étages et les bagages. En aval, l’Yvette rejoint l’Orge à [Savigny-sur-Orge](/punaises-de-lit/savigny-sur-orge), où l’on retrouve le jardin et la cage d’escalier privée.',
        photo: photo('palaiseau', 'eglise-saint-martin.jpg', 'L’église Saint-Martin de Palaiseau et sa flèche au-dessus des maisons du centre', '**Palaiseau** : maisons de bourg en bas, chambres d’étudiants en haut, deux inspections bien différentes.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Martin_de_Palaiseau_le_17_d%C3%A9cembre_2017_-_1.jpg'),
      },
      {
        nom: 'La vallée de l’Orge, royaume du pavillon',
        texte: 'Sous-sol transformé en chambre, combles aménagés, véranda où dort parfois un neveu : la maison essonnienne a plus de couchages qu’elle n’en avoue. À [Sainte-Geneviève-des-Bois](/punaises-de-lit/sainte-genevieve-des-bois), nous passons des lotissements aux tours de Saint-Hubert. [Savigny-sur-Orge](/punaises-de-lit/savigny-sur-orge) se partage à parts égales entre maisons et appartements, dont ceux de Grand-Vaux. [Viry-Châtillon](/punaises-de-lit/viry-chatillon) se partage entre la plaine de Port-Aviation et les ensembles du Plateau, et [Athis-Mons](/punaises-de-lit/athis-mons) ferme la vallée.',
        photo: photo('savigny-sur-orge', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Savigny-sur-Orge', '**Savigny-sur-Orge** : autour de la gare, chaque pavillon a son grenier et son lit de secours.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_096.jpg'),
      },
      {
        nom: 'Aux portes d’Orly : équipages, voyageurs et riverains',
        texte: 'Une partie de l’aéroport s’étend sur le territoire d’[Athis-Mons](/punaises-de-lit/athis-mons), qui compte deux hôtels et 54,0 % de locataires. Ici vivent des salariés aux horaires décalés, qui dorment le jour et vident leur valise la nuit. De l’autre côté du fleuve, [Vigneux-sur-Seine](/punaises-de-lit/vigneux-sur-seine) accueille des familles, et [Viry-Châtillon](/punaises-de-lit/viry-chatillon) reste à quelques arrêts. Le conseil vaut pour tous : la valise d’équipage a sa place dans l’entrée, jamais au pied du lit.',
        photo: photo('athis-mons', 'eglise-saint-denis.jpg', 'Le clocher de pierre de l’église Saint-Denis entre les maisons d’Athis-Mons', '**Athis-Mons** : du vieux bourg aux quartiers du plateau, les bagages comptent plus que l’adresse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Denis_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'La ville nouvelle d’Évry et le plateau',
        texte: 'Terrasses des Pyramides, barres du Parc-aux-Lièvres, pavillons de Courcouronnes : [Évry-Courcouronnes](/punaises-de-lit/evry-courcouronnes) a grandi par quartiers entiers, et chacun a ses plans d’origine. Le même placard, à la même place, sur huit niveaux : quand nous trouvons un foyer derrière une cloison, nous savons où regarder chez le voisin. Quatre hôtels et 13,9 % de studios complètent le tableau. [Ris-Orangis](/punaises-de-lit/ris-orangis) prolonge le plateau, [Corbeil-Essonnes](/punaises-de-lit/corbeil-essonnes) commence dès la limite sud.',
        photo: photo('evry-courcouronnes', 'lavoir.jpg', 'Le lavoir couvert du vieux village d’Évry', 'Le **vieux village d’Évry** : quelques maisons anciennes au pied d’une ville bâtie en trente ans.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EvryLavoir.JPG'),
      },
      {
        nom: 'La Seine côté Sénart : Vigneux, Ris et leurs berges',
        texte: 'À [Vigneux-sur-Seine](/punaises-de-lit/vigneux-sur-seine), on dort dans une tour remodelée, dans un pavillon des années 1950, dans un immeuble neuf en lisière de forêt ou sur une péniche du Port Premier. À [Ris-Orangis](/punaises-de-lit/ris-orangis), 73,1 % des logements sont des appartements, étagés entre le fleuve et le plateau. En face, [Athis-Mons](/punaises-de-lit/athis-mons) regarde la même eau. Rassurez-vous sur un point : les berges et les bois n’abritent aucune punaise de lit.',
        photo: photo('vigneux-sur-seine', 'croix-blanche.jpg', 'La tour 27 de la Croix-Blanche en cours de remodelage à Vigneux-sur-Seine', 'La **Croix-Blanche** à Vigneux : avant de changer une façade, on contrôle aussi les chambres.', 'Florent Pécassou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Remodelage_de_la_tour_27,_Croix_Blanche_ou_Concorde,_Vigneux-sur-Seine.jpg'),
      },
      {
        nom: 'Corbeil-Essonnes, le confluent et le sud du département',
        texte: '[Corbeil-Essonnes](/punaises-de-lit/corbeil-essonnes) réunit des logements ouvriers près des moulins, des immeubles sur les quais et les tours des Tarterêts. 60,7 % des ménages y louent, 14,2 % viennent d’emménager. Plus au sud, le département devient rural : fermes, villages et longères à l’approche de la Beauce, avec des murs épais et des chambres d’hôtes. Nous y allons aussi, sur devis, en groupant quand c’est possible avec une visite à [Évry-Courcouronnes](/punaises-de-lit/evry-courcouronnes) ou à [Sainte-Geneviève-des-Bois](/punaises-de-lit/sainte-genevieve-des-bois).',
        photo: photo('corbeil-essonnes', 'seine.jpg', 'La Seine et ses quais à Corbeil-Essonnes', '**Corbeil-Essonnes** : au bord du fleuve, des appartements anciens où la plinthe raconte tout.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Corbeil-Essonnes_Seine.JPG'),
      },
    ],
  },
  local: {
    titre: 'Pourquoi trouve-t-on des punaises de lit dans l’Essonne ? Les chemins qu’elles empruntent ici',
    paras: [
      '**Par la rentrée universitaire.** Chaque fin d’été, les clés changent de main autour de Palaiseau, de Massy et d’Évry. Un matelas de résidence reçoit un nouveau dormeur sans avoir été retourné. Avant de poser la première couette, prenez cinq photos : les quatre angles du matelas et le dessous du sommier. Elles valent un état des lieux.',
      '**Par le deux-pièces trop vite loué.** Un propriétaire pressé, un locataire qui part le samedi, un autre qui arrive le dimanche. Dans l’Essonne, **225 474 ménages** sont locataires, avec une ancienneté moyenne de 9,1 ans. Une demi-heure de contrôle entre deux baux coûte moins cher à tout le monde qu’un litige au bout de trois semaines.',
      '**Par le terrain des bonnes affaires.** Vide-greniers de village, annonces entre voisins, dons devant une résidence : le département aime la seconde main, et il a raison. Le bois verni, le métal et le verre se nettoient. Un pouf, un matelas à langer rembourré ou une tête de lit en tissu se refusent poliment ([comment l’insecte arrive](/blog/comment-attrape-t-on-des-punaises-de-lit)).',
      '**Par la soute d’un avion.** La punaise supporte très bien un vol. À l’arrivée, une valise passe du tapis au coffre, puis du coffre à la chambre. Rompez cette chaîne une seule fois, dans le garage ou la salle d’eau, et vous aurez éliminé l’essentiel du problème. Le linge part à 60 °C, la coque se passe à l’aspirateur.',
      '**Par la cloison du voisin.** L’Insee compte **133 765 résidences principales** achevées entre 1946 et 1970, l’âge de Massy-Opéra, de Grand-Vaux ou des Tarterêts. Entre deux appartements, le passage d’un tuyau de chauffage laisse un jour de quelques millimètres. C’est assez pour un insecte dérangé par une bombe du commerce ([pourquoi la fumée échoue](/blog/fumigene-punaises-de-lit)).',
      '**Par le bois des charpentes anciennes ?** Non. Seules 24 238 résidences principales datent d’avant 1919, et l’âge du bâtiment n’attire pas l’insecte. Il complique simplement notre travail : plus de rainures, plus de temps à la buse. Un appartement livré l’an dernier, à Massy ou à Vigneux, peut être touché par un simple sac de voyage.',
      '**Par le partage d’un toit.** 69 048 familles monoparentales, des colocations d’étudiants, des parents hébergés quelques mois : on dort chez les uns, on prête une chambre aux autres. L’Anses cite le logement partagé parmi les facteurs de risque. Personne n’a fauté pour autant. Il faut juste que l’information circule aussi vite que la valise.',
      '**Par une maison restée fermée.** Le département comptait **39 490 logements vacants** en 2023, et 11 596 résidences secondaires ou occasionnelles. Le jeûne ne tue pas rapidement une punaise adulte : elle peut attendre plusieurs mois. Après une succession ou une longue vente, contrôlez la chambre avant d’y installer un lit d’enfant ([ses cachettes](/blog/ou-se-cachent-les-punaises-de-lit)).',
      '**Par le RER ? Peu.** Les lignes B, C et D transportent l’Essonne chaque matin, et l’on y voit des sièges en tissu avec suspicion. Une colonie a pourtant besoin d’un dormeur, nuit après nuit. Un wagon n’en offre pas. Gardez votre énergie pour le bagage rapporté d’une auberge ou d’une location.',
      '**Par le silence.** C’est le chemin le plus sûr. Un parent âgé qui n’ose rien dire, un colocataire gêné, un locataire qui craint d’être mal vu : pendant ce temps, une femelle pond et les larves muent cinq fois avant l’âge adulte. La propreté n’est pas en cause. En parler le premier jour reste la mesure la plus efficace, et la seule gratuite.',
    ],
  },
  intervention: {
    titre: 'Intervention contre les punaises de lit dans l’Essonne : ce que fait le technicien, étape après étape',
    etapes: [
      { t: '1. Il pose des questions avant de prendre la route', x: 'Combien de couchages, quel étage, depuis quand, qui dort là ? Vos photos et vos réponses donnent un devis gratuit et écrit. **290 € TTC** en studio ou en T1.' },
      { t: '2. Il démonte et il éclaire', x: 'Lattes, tête de lit, plinthe mobile, cache de prise, tringle. La lampe rase les surfaces pour faire ressortir les reliefs. Ce qu’il découvre, il vous le montre avant de commencer.' },
      { t: '3. Il choisit et il applique', x: 'Neige carbonique, vapeur sèche, insecticide dans les interstices, seuls ou ensemble. Chaque mètre traité correspond à une trace observée ou à une cachette voisine.' },
      { t: '4. Il revient vérifier', x: 'Second passage entre le dixième et le quinzième jour, compris dans le prix. Puis l’**attestation**, les conseils adaptés à votre logement et le départ de la garantie d’un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit dans l’Essonne : six scénarios et la marche à suivre',
    cas: [
      { t: 'Une chambre de résidence étudiante', x: 'Neuf mètres carrés, un lit fixé au mur, une kitchenette. Le froid traite la literie et le bureau, puis nous contrôlons les chambres qui partagent une cloison, avec l’accord du gestionnaire.' },
      { t: 'Un sous-sol aménagé en chambre d’ado', x: 'Moquette, matelas au sol, cloison en plâtre. Nous relevons le matelas, nous suivons le pourtour à la vapeur et nous vérifions l’escalier, car il relie cette chambre à toutes les autres.' },
      { t: 'Une famille au huitième étage', x: 'Traitement complet des chambres, joints de gaines examinés, fiche transmise au bailleur avec les logements à visiter autour. Les enfants retrouvent leurs lits, montés comme avant.' },
      { t: 'Un salarié de l’aéroport en horaires de nuit', x: 'Il dort de huit heures à quinze heures, les punaises aussi se sont adaptées. Nous fixons la visite après son réveil et traitons l’armoire où il range son sac de vol.' },
      { t: 'Une maison louée à plusieurs', x: 'Cinq locataires, cinq serrures, un seul problème. Un message commun, une date commune, une machine de linge par personne : sans cette coordination, la chambre oubliée relance tout.' },
      { t: 'Une grand-mère et son lit médicalisé', x: 'Barrières, moteur, matelas à air : rien n’est mouillé. La cryogénie convient aux mécanismes, hors tension, et le lit est rendu avant la nuit ([un cas chez une personne âgée](/blog/punaises-de-lit-ivry-sur-seine-personne-agee)).' },
    ],
  },
  quiPaie: {
    titre: 'Punaises de lit dans l’Essonne : à qui revient le coût du traitement ?',
    paras: [
      '**La règle pour un logement loué.** L’article 6 de la **loi du 6 juillet 1989** demande au bailleur un logement décent, exempt de toute infestation de nuisibles et de parasites. Meublé ou vide, studio ou maison, le principe est le même. Écrivez-lui sans attendre et conservez la preuve d’envoi.',
      '**Pour les 106 556 ménages du parc HLM.** Le bailleur social dispose en principe d’une procédure et d’un interlocuteur. Demandez la date prévue et la liste des logements qui seront visités avec le vôtre. Si vous avez déjà un constat de notre part, joignez-le : il évite une seconde expertise ([le guide du locataire HLM](/blog/punaises-de-lit-hlm-logement-social)).',
      '**Pour les propriétaires qui habitent chez eux.** Ils représentent 57,3 % des ménages essonniens. La dépense leur revient, le calendrier aussi. Notre devis sépare les pièces, de sorte que l’on comprend chaque ligne avant de signer.',
      '**Pour une résidence étudiante ou un foyer.** Adressez-vous au gestionnaire, par courriel, avec votre numéro de chambre et vos photos. Ne payez pas un traitement de votre poche sans réponse écrite de sa part : il doit d’abord organiser le contrôle des chambres mitoyennes.',
      '**Quand personne ne répond.** Composez le **0806 706 806**, le numéro public consacré à la punaise de lit, ou consultez stop-punaises.gouv.fr. Vous y trouverez les démarches, dans l’ordre, avec les documents à réunir.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement des punaises de lit dans l’Essonne ?', a: 'Comptez **290 € TTC** pour un studio, un T1 ou une chambre d’étudiant, deux passages compris. Un appartement plus grand ou un pavillon fait l’objet d’un devis gratuit, établi sur photos ([grille et explications](/tarifs/punaises-de-lit)).' },
    { q: 'Quelles villes de l’Essonne desservez-vous ?', a: 'Toutes. Dix d’entre elles ont une page détaillée, de Massy à Corbeil-Essonnes. Pour un village du sud, donnez-nous simplement le code postal : le devis tient compte du trajet et vous le lisez avant d’accepter.' },
    { q: 'Que faire en urgence, ce soir, si je viens d’en voir une ?', a: 'Attrapez-la avec du ruban adhésif, photographiez-la, changez les draps et restez dans votre lit. Envoyez-nous ensuite l’image. N’achetez aucun aérosol avant notre réponse : il rendrait la suite plus longue.' },
    { q: 'J’étudie à Palaiseau et ma résidence tarde à agir, que puis-je faire ?', a: 'Relancez par écrit en rappelant l’obligation de fournir un logement exempt de nuisibles. Prévenez les voisins de palier pour qu’ils signalent aussi. En l’absence de réponse, le 0806 706 806 vous indiquera le recours adapté.' },
    { q: 'Est-ce que je risque d’en rapporter chez mes parents ?', a: 'Oui, si votre sac a séjourné près du lit. Vêtements dans un sachet noué, lavage direct à 60 °C, bagage laissé dans le garage ou la salle de bains : avec ces trois précautions, vous pouvez rentrer le week-end.' },
    { q: 'La vapeur sèche abîme-t-elle un parquet flottant ?', a: 'Bien réglée, non : elle contient très peu d’eau et la buse ne stationne pas. Le technicien teste un coin discret, puis suit les plinthes et les joints. Un nettoyeur ménager, plus humide, peut en revanche faire gonfler les lames ([la méthode](/blog/vapeur-seche-punaises-de-lit)).' },
    { q: 'Le traitement par le froid laisse-t-il une odeur ?', a: 'Aucune. La neige carbonique redevient du gaz au contact de la pièce, sans dépôt sur le tissu. Nous aérons pendant et après l’opération. C’est un avantage dans une chambre d’hôtel ou d’enfant ([tout savoir](/services/cryogenie-punaises-de-lit)).' },
    { q: 'Quand employez-vous un insecticide ?', a: 'Lorsque l’infestation dure depuis longtemps ou touche des fentes que ni le froid ni la vapeur n’atteignent. Il est posé par un technicien Certibiocide, en quantité limitée et à des endroits précis, avec une consigne d’absence et d’aération ([l’insecticide expliqué](/blog/insecticide-punaises-de-lit)).' },
    { q: 'Combien de temps restent-elles en vie sans me piquer ?', a: 'Un adulte peut tenir plusieurs mois. Partir en vacances, fermer une chambre ou dormir chez un ami ne les fera donc pas disparaître. Vous les retrouverez au même endroit, et affamées.' },
    { q: 'D’où viennent les petites taches de sang sur ma taie ?', a: 'D’une punaise repue écrasée pendant le sommeil, ou d’un bouton gratté. Associées à des points noirs dans une couture, elles orientent fortement vers cet insecte ([lire les taches](/blog/taches-noires-draps-punaises-de-lit)).' },
    { q: 'Comment les différencier des acariens ?', a: 'Un acarien est invisible à l’œil nu et ne pique pas : il provoque éternuements et yeux rouges. La punaise de lit se voit, laisse des traces et des boutons. Notre comparatif [acariens ou punaises](/blog/acariens-ou-punaises-de-lit) tranche en deux minutes.' },
    { q: 'Le médecin évoque la gale, et si c’était autre chose ?', a: 'Suivez son avis, lui seul pose un diagnostic médical. De votre côté, inspectez le lit : la gale ne laisse ni insecte ni point noir sur le matelas. Notre article [gale ou punaises](/blog/gale-ou-punaises-de-lit-difference) aide à préparer la consultation.' },
    { q: 'Dois-je me débarrasser de mon canapé-lit ?', a: 'Pas avant un examen. Le mécanisme, les coutures et la toile du dessous se traitent sur place. S’il est vraiment condamné, il doit sortir emballé et marqué, pour que personne ne le récupère ([le canapé](/blog/punaises-de-lit-canape)).' },
    { q: 'Vos techniciens peuvent-ils venir après 19 heures ?', a: 'Oui, comme le samedi et le dimanche, au tarif habituel. Dites-nous vos contraintes de travail, surtout si vous dormez en journée : le rendez-vous se cale sur votre rythme.' },
    { q: 'Faut-il quitter les lieux pendant l’intervention ?', a: 'Avec le froid ou la vapeur, une autre pièce suffit. Avec un insecticide, prévoyez plusieurs heures dehors, animaux compris, puis une bonne aération. La durée exacte vous est donnée avec la préparation.' },
    { q: 'Un chien peut-il les détecter à ma place ?', a: 'Un chien formé, oui. La [détection canine](/blog/detection-canine-punaises-de-lit) se fait sur devis et rend service quand rien n’est visible : chambres d’hôtel en série, grand logement encombré, contrôle avant un emménagement.' },
    { q: 'J’ai jeté mon lit et elles sont toujours là, pourquoi ?', a: 'Parce qu’une partie de la colonie vit autour du lit, pas dedans : plinthes, chevet, rideaux, prises. Le nouveau couchage leur offre le même dormeur. Mieux vaut traiter d’abord, et acheter ensuite, si c’est encore utile.' },
    { q: 'Puis-je porter plainte contre l’ancien locataire ?', a: 'Prouver l’origine est très difficile. La voie la plus simple passe par le bailleur, tenu de fournir un logement décent. Rassemblez l’état des lieux, vos photos datées et notre constat, puis prenez conseil auprès du numéro public.' },
    { q: 'Traitez-vous une école, une crèche ou un internat de l’Essonne ?', a: 'Oui, en privilégiant les méthodes sans biocide et en dehors de la présence des enfants. Une salle de sieste, un dortoir ou un vestiaire se contrôle rapidement. La direction reçoit un compte rendu et une attestation.' },
    { q: 'Que vérifiez-vous au second passage ?', a: 'Les endroits notés la première fois, puis tous les couchages. Nous cherchons des larves sorties des derniers œufs, des taches fraîches et des peaux vides. Si une zone reste active, elle est retraitée sur-le-champ.' },
    { q: 'La garantie est-elle maintenue si je déménage ?', a: 'Elle est attachée aux pièces traitées, pas à vos meubles. Si vous quittez le logement, l’attestation reste utile à votre bailleur et au suivant. Pour la nouvelle adresse, un contrôle de la literie avant le camion est la meilleure précaution.' },
  ],
  faqComplete: true,
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Traitement des punaises de lit dans l’Essonne (91) : six réponses rapides',
      points: [
        '**Combien ?** 290 € TTC le studio ou le T1, devis gratuit pour les autres logements ([voir les prix](/tarifs/punaises-de-lit)).',
        '**Quand ?** Au premier créneau libre, tous les jours, sans supplément le soir.',
        '**Où ?** Du plateau de Saclay au sud rural, en passant par les vallées de l’Orge et de la Seine.',
        '**Comment ?** Par le froid, la vapeur sèche, l’insecticide professionnel, ou un mélange raisonné.',
        '**En combien de fois ?** Deux visites, espacées de dix à quinze jours.',
        '**Et après ?** Une attestation et douze mois de garantie écrite.',
      ],
    },
    barometre: 'Vous voulez situer votre cas dans l’ensemble du pays ? Notre [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur) réunit les enquêtes officielles, avec leur date et leur lien.',
    interventionNote: 'Avant la visite, prenez connaissance de [la préparation du logement](/blog/preparer-logement-traitement-punaises-de-lit). Après la visite, comparez avec [nos chantiers filmés](/nos-interventions).',
    methodes: {
      titre: 'Quelle méthode contre les punaises de lit pour votre logement essonnien ?',
      intro: 'On nous demande la meilleure technique. Il n’y en a pas une, il y a celle qui touche l’insecte là où il est. Nous partons donc de l’endroit, et non de l’outil.',
      items: [
        { t: 'Il est dans le tissu : le froid', x: 'Matelas, oreiller, rideau, siège auto, peluche. Un jet de neige carbonique, à environ −78 °C, fige l’adulte, la larve et l’œuf. Rien à rincer, rien à attendre pour refaire le lit.' },
        { t: 'Il est dans une rainure : la chaleur', x: 'Joint de carrelage, assemblage d’armoire, marche d’escalier. La vapeur sèche entre là où la lame d’un couteau s’arrête. Le geste est lent, car aller vite reviendrait à chatouiller l’insecte.' },
        { t: 'Il est dans le mur : le produit', x: 'Gaine, doublage, fissure profonde. L’insecticide professionnel, appliqué en trait fin, prend le relais. Il est réservé aux cas qui le justifient et tenu à l’écart des couchages d’enfants.' },
        { t: 'Il est partout : la combinaison', x: 'Colonie ancienne, plusieurs chambres, voisins atteints. On libère d’abord la literie, on ferme ensuite les murs, et l’on compare au second passage ce que chaque outil a donné.' },
      ],
      note: 'Grossesse, bébé, traitement médical, animal fragile : ces informations changent notre choix. Glissez-les dans votre message, même si elles vous paraissent sans rapport.',
    },
    pourquoi: {
      titre: 'Une entreprise contre les punaises de lit dans l’Essonne : nos engagements concrets',
      items: [
        { t: 'Un chiffre avant un camion', x: 'Vous recevez le montant par écrit, puis vous décidez. Personne ne se présente chez vous pour « voir sur place » et négocier dans le couloir.' },
        { t: 'Une explication avant un geste', x: 'Le technicien nomme la cachette et l’outil. S’il préfère la vapeur au froid sur votre escalier, il vous dit pourquoi, en une phrase.' },
        { t: 'Une visite de contrôle comprise', x: 'Le retour fait partie du travail, au même titre que l’inspection. Il est inscrit dès l’origine et ne donne lieu à aucune ligne supplémentaire.' },
        { t: 'Une trace écrite', x: 'Attestation, pièces traitées, dates : le document parle au bailleur, au gestionnaire de résidence, à l’acheteur. Et à nous, si vous rappelez au bout de dix mois.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous dans l’Essonne : cinq gestes utiles, cinq fausses bonnes idées',
      faire: [
        'Photographiez chaque lit, dessus et dessous, même ceux qui semblent intacts.',
        'Lavez en priorité ce qui touche la peau : draps, pyjamas, plaids, à **60 °C**.',
        'Fermez hermétiquement les sacs de linge propre et écrivez la date dessus.',
        'Libérez trente centimètres le long des murs de la chambre.',
        'Avertissez le gardien, le gestionnaire ou les colocataires, par message écrit.',
      ],
      eviter: [
        'Découper ou éventrer le matelas pour regarder à l’intérieur.',
        'Arroser les plinthes de vinaigre, de javel ou d’huiles parfumées.',
        'Descendre des coussins à la cave commune ou au local à vélos.',
        'Passer un sèche-cheveux sur les coutures : l’air disperse les larves.',
        'Annuler la visite parce que les piqûres ont cessé trois jours.',
      ],
      note: 'Les remèdes odorants ne règlent rien : l’insecte contourne l’odeur et revient au dormeur. Nous avons fait le tri dans [notre article sur les répulsifs](/blog/repulsif-punaises-de-lit).',
    },
    tarifsIntro: 'Du plateau de Saclay aux quais de Corbeil, la grille ne change pas. Pour chaque traitement des punaises de lit, le montant couvre l’inspection, l’élimination et le retour du technicien.',
    garantie: {
      titre: 'Garantie d’un an sur vos punaises de lit : l’Essonne aussi',
      paras: [
        'Douze mois à compter de la visite de contrôle : si l’insecte se montre à nouveau dans une pièce traitée, nous reprenons le chantier à nos frais. Inutile de prouver quoi que ce soit, une photo et votre attestation font l’affaire.',
        'La garantie n’est pas un vaccin. Elle ne peut pas empêcher un sac d’hôtel ou un sommier récupéré d’apporter une nouvelle femelle. Voilà pourquoi nous terminons par quelques conseils propres à votre logement. Suivez-les un mois, le temps qu’un œuf oublié aurait mis à donner un adulte, et vous saurez à quoi vous en tenir ([le cycle complet](/blog/cycle-de-vie-punaise-de-lit)).',
      ],
    },
    pros: {
      titre: 'Hôtels d’aéroport, campus, bailleurs, foyers : nos interventions professionnelles dans le 91',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Avec 88 hôtels et 19 résidences de tourisme ou assimilées, l’Essonne reçoit des clients d’une seule nuit. Nous intervenons entre un départ matinal et une arrivée tardive, chambre signalée et voisines comprises.' },
        { t: 'Résidences étudiantes', x: 'Un plan d’étage, un ordre de passage, une consigne claire affichée à chaque palier. Les chambres sont contrôlées par grappes, et l’on évite de déplacer un étudiant vers un couloir sain.' },
        { t: 'Bailleurs et syndics', x: 'Nous fournissons un tableau par cage : logement vu, logement absent, logement à revoir. Ce suivi évite que la même porte close fasse échouer la campagne.' },
        { t: 'Foyers et hébergements collectifs', x: 'Casiers, lits métalliques, couvertures partagées : nous formons aussi l’équipe à repérer un début d’infestation. Les conditions pour les structures figurent sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder les punaises de lit hors de chez soi dans l’Essonne : la méthode des six portes',
      liste: [
        '**La porte d’entrée** : un crochet pour les sacs, une caisse pour les affaires de voyage.',
        '**La porte du garage** : tout rembourré d’occasion y reste, jusqu’à preuve du contraire.',
        '**La porte de la chambre** : ni valise, ni carton, ni linge sale sous le lit.',
        '**La porte de l’armoire** : les couettes d’hiver rangées propres, en housse fermée.',
        '**La porte du voisin** : on y frappe dès le premier doute, sans attendre la preuve.',
        '**La porte du technicien** : une image envoyée tôt, au lieu d’un produit acheté tard.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit dans l’Essonne : qui appeler, que dire ?',
      paras: [
        'Un seul numéro, le **07 68 07 72 19**, et trois informations : la commune, le nombre de lits, ce que vous avez vu. La photo peut suivre sur WhatsApp. Nous confirmons l’insecte, vous donnons un prix et vous proposons le créneau le plus proche, dimanche inclus.',
        'Certaines situations passent devant les autres : un nourrisson couvert de boutons, une chambre d’hôtel vendue, un malade alité, un état des lieux imminent. Dites-le d’emblée. Et si votre insecte se révèle être un petit coléoptère de tapis, vous repartirez avec un conseil sur les [anthrènes](/services/anthrenes), sans intervention inutile.',
      ],
    },
    mairieNote: '**Aide et informations dans l’Essonne** : le **0806 706 806** pour vos droits, stop-punaises.gouv.fr pour les démarches, votre gestionnaire pour une résidence ou un logement social. Un meuble atteint ne se dépose pas tel quel sur le trottoir : emballez-le, inscrivez « punaises de lit » dessus et demandez à votre mairie la marche à suivre pour l’enlèvement.',
  },
}

export default fiche
