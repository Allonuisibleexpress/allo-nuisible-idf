// Puces à Ablon-sur-Seine : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ablon-sur-seine.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94001', 'Ablon-sur-Seine')
const WIKI = wiki('Ablon-sur-Seine', 'Seine, écluse et Saussaie des Gobelins, communes limitrophes, logement, gare, histoire, chatel')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Maison de quai cachée derrière son mur, appartement reloué après un long hiver sans occupant, garage en rangée au pied d’un talus, balade du chien vers l’écluse : sur le petit territoire d’Ablon-sur-Seine, les puces arrivent par des chemins variés. Nous remontons le vôtre, puis le traitement atteint chaque recoin où mûrissent œufs, larves et cocons.',
  societe: {
    titre: 'Société de désinsectisation à Ablon-sur-Seine (94480) : un logement à assainir, pas seulement un animal',
    paras: [
      'Une pipette sur la nuque du chat calme les démangeaisons quelques jours, puis tout recommence. L’explication tient en deux chiffres : un foyer infesté héberge environ **5 %** de ses puces sur l’animal et **95 %** ailleurs, dans le plancher, la moquette, le fauteuil favori ou le fond de la corbeille. Notre **société de désinsectisation** vise ce réservoir, sans quoi le soin vétérinaire se heurte à des vagues successives.',
      'Ablon-sur-Seine loge **5 988 habitants** sur à peine **1,14 km²** (Insee), sur la rive gauche du fleuve, en vis-à-vis de l’Essonne. Wikipédia la décrit comme résidentielle et pavillonnaire ; pourtant, en 2019, ses logements se partageaient entre **65,5 %** d’appartements et **32,9 %** de maisons, et **8,8 %** restaient vacants. Maisons de quai, immeubles, logements inhabités : trois situations, trois enquêtes différentes.',
      'Basés à **Saint-Maurice**, nos techniciens **Certibiocide** viennent à Ablon du lundi au dimanche, y compris en début de soirée. Quand un rat ou une souris explique les piqûres, nous poursuivons avec la [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine) ou la lutte contre les [souris à Ablon-sur-Seine](/souris/ablon-sur-seine). Boutons découverts au réveil, sur les bras et le cou ? Consultez aussi la page [punaises de lit à Ablon-sur-Seine](/punaises-de-lit/ablon-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '5 245 hab/km²', texte: 'pour la commune (5 988 Ablonais, 1,14 km²) : un territoire resserré entre fleuve et rails, où un chat errant franchit trois jardins en une minute.', source: GEO },
    { valeur: '8,8 %', texte: 'de logements vacants à Ablon en 2019, d’après Wikipédia ; or un logement vide peut garder ses puces enfermées dans leurs cocons jusqu’au jour où quelqu’un emménage.', source: WIKI },
    { valeur: '95 %', texte: 'des puces d’une maison infestée se tiennent hors de l’animal, en œufs, larves et cocons enfouis dans sols et tissus : soigner le chat sans assainir le logement laisse le gros du problème en place.', source: WIKI_FELIS },
    { valeur: '12 mois', texte: 'd’attente possible, au frais, pour une puce adulte restée dans son cocon (université de Californie) : un appartement longtemps fermé n’a rien d’un appartement sain.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Ablon-sur-Seine : quais, écluse, parcs et rues de garages, cinq terrains à inspecter',
    intro: 'Petite par la surface, Ablon-sur-Seine change de visage d’une rue à l’autre : maisons alignées le long des **quais**, abords boisés de l’**écluse**, parcs ombragés, vieilles pierres autour de l’**église**, rangées de garages et immeubles un peu à l’écart du fleuve. Chaque décor procure aux puces ses propres abris.',
    zones: [
      {
        nom: 'Quais de Seine et murs de jardin',
        texte: 'Sur le **quai Pasteur**, le **quai Magne** ou le **quai de la Baronnie**, les maisons font face au fleuve derrière murs et haies. L’histoire locale évoque un hameau d’une trentaine de feux, déjà rangé sur la rive gauche. À l’arrière, cours et jardins clos offrent à un chat de quoi sommeiller tranquille, contre un muret ou sous une haie touffue. Rafraîchis par l’eau toute proche, ces coins d’ombre plaisent aux jeunes puces, contrairement à une allée en plein soleil. Le chien du foyer s’y frotte, se charge, puis sème des œufs sur le carrelage du séjour.',
        photo: photoVille('ablon-sur-seine', 'quai-pasteur.jpg', 'Haie pourpre, murs de clôture et arbres côté Seine sur le quai Pasteur, Ablon-sur-Seine', 'Le **quai Pasteur** : derrière une haie touffue, un chat des environs peut laisser derrière lui des œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Pasteur_-_Ablon-sur-Seine_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Écluse, passerelle et Saussaie des Gobelins',
        texte: 'Près de la **Saussaie des Gobelins**, l’**écluse d’Ablon** réunit deux sas sur les côtés, un barrage au centre surmonté d’une **passerelle** et un poste qui mesure le débit du fleuve. Les propriétaires de chiens connaissent les chemins herbeux qui y descendent. Le danger ne vient pas du chemin lui-même, mais des fourrés humides et des talus à l’ombre, où se réfugient rongeurs et animaux sauvages, potentiels porteurs de puces. Avec une protection antiparasitaire à jour, le risque reste modeste ; sans elle, chaque sortie compte.',
        photo: photoVille('ablon-sur-seine', 'passerelle.jpg', 'Passerelle métallique au-dessus de la Seine, au niveau des écluses d’Ablon', 'La **passerelle de l’écluse** : dans les buissons humides du bord de l’eau, rongeurs et animaux sauvages transportent parfois des puces.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Passerelle_des_%C3%A9cluses_d%27Ablon.jpg'),
      },
      {
        nom: 'Autour de Notre-Dame-de-l’Assomption : la mémoire du village',
        texte: 'Au-delà de l’**église Notre-Dame-de-l’Assomption**, le passé d’Ablon se lit dans la **tour du chatel**, seul reste d’un castel bâti en **1348** au quai Magne, et dans le souvenir d’un **temple protestant** du début du XVIIe siècle, où les réformés de Paris venaient prier, parfois en coche d’eau. Une maison d’une autre époque, avec plancher de bois, escalier et cave, offre aux larves et aux cocons des rainures et des marches où se loger. Le traitement anti-puces s’attarde alors sur ces recoins, pas uniquement sur les pièces à vivre.',
        photo: photoVille('ablon-sur-seine', 'eglise.jpg', 'Clocher et façade de Notre-Dame-de-l’Assomption, l’église d’Ablon-sur-Seine', 'Notre-Dame-de-l’Assomption : dans une demeure ancienne du voisinage, les cocons de puces se calent entre les lattes usées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Assomption_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Parc Dréher, parc des Sœurs : ombre et pelouses',
        texte: 'Le **parc Dréher**, avec ses bancs, ses arbres hauts et ses massifs, et le **parc des Sœurs**, où un petit pavillon de pierre s’efface sous la végétation, servent de poumons verts aux Ablonais. Sur la pelouse dégagée, un chien ne craint pas grand-chose : le soleil grille les stades jeunes de la puce. Les bases de haies, les massifs serrés et la terre fraîche sont une autre affaire, d’autant qu’un chat errant ou un petit mammifère peut s’y coucher. Examiner le pelage au retour, en particulier l’été, permet d’agir tôt.',
        photo: photoVille('ablon-sur-seine', 'parc-dreher.jpg', 'Bancs, gazon et arbres hauts du parc Dréher, Ablon-sur-Seine', 'Le **parc Dréher** : le gazon au soleil ne convient guère aux puces, l’ombre des massifs leur sied mieux.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Dr%C3%A9her_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Garages alignés, talus et immeubles à l’écart des quais',
        texte: 'Loin des cartes postales, certaines rues déroulent portes de garage, murets et talus d’herbe, comme la **rue Henry-Dunant**. Ablon a aussi ses immeubles : près de deux logements sur trois étaient des appartements en 2019, et **15,17 %** des résidences principales appartenaient au parc social. Un chat qui dort dans un box, une souris réfugiée dans une remise, un sous-sol d’immeuble mal clos : voilà de quoi lancer une infestation qui monte ensuite vers les rez-de-chaussée. Chez vous, le traitement passe en premier, la recherche de la source juste après.',
        photo: photoVille('ablon-sur-seine', 'rue-henry-dunant.jpg', 'Portes de garage en enfilade, muret et talus d’herbe, rue Henry-Dunant à Ablon-sur-Seine', 'La **rue Henry-Dunant** : derrière une porte basculante, un chat ou une souris peut déposer des puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Henry_Dunant_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Ablon-sur-Seine : ce que vous observez, en quatre clichés',
    intro: 'La puce elle-même passe rarement sous les yeux ; on remarque plutôt un chat qui se gratte, un point noir qui bondit, une rangée de boutons. Ces quatre clichés aident à nommer ce que vous voyez, et une photo envoyée sur WhatsApp nous permet de confirmer gratuitement.',
    items: [
      {
        nom: 'L’insecte adulte : de 1 à 3 mm',
        texte: 'Brun sombre, sans ailes, la puce a un corps aplati de profil, idéal pour se faufiler dans un pelage. D’un bond, elle monte à **18 cm** et franchit **33 cm**. Chiens et chats confondus, au moins neuf puces prélevées sur dix appartiennent à l’espèce du chat. Comme les adultes ne représentent que **5 %** de l’effectif, celles qui sautent devant vous ne sont que l’avant-garde d’une troupe restée au sol.',
        photo: { ...PH_PUCE, legende: 'Une **puce adulte** : à Ablon-sur-Seine, elle saute du tapis aux chevilles, avec ou sans chat à la maison.' },
      },
      {
        nom: 'La larve : un ver pâle dans les fibres',
        texte: 'Dépourvue de pattes, blanchâtre et allongée, elle fuit la lumière et ne quitte pas le sol. Elle grandit dans les fibres du tapis, sous le coussin de l’animal ou dans les rainures du parquet, et forme **35 %** de la population. Un aspirateur retire près de neuf œufs sur dix d’une moquette, mais n’emporte que **15 à 27 %** des larves : sans produit au sol, elles terminent leur croissance.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement ablonais, elle grignote la poussière sous le lit, jamais sur l’animal.' },
      },
      {
        nom: 'Le cocon : la salle d’attente des puces',
        texte: 'Avant sa mue finale, la larve s’entoure d’un **cocon** si discret qu’on le prend pour un grain de poussière, au ras d’une plinthe ou sous une armoire. La puce formée peut y séjourner **jusqu’à 12 mois** au frais. Dans un logement inhabité, sa sortie peut même attendre l’arrivée d’occupants (université du Kentucky) : d’où ces piqûres qui accueillent un locataire dès la remise des clés.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** collés au bas d’un mur : dans un logement d’Ablon longtemps vide, ils guettent les prochains habitants.' },
      },
      {
        nom: 'Les piqûres : petits boutons au ras du sol',
        texte: 'Des boutons rouges rapprochés, qui démangent, autour des chevilles et sur les mollets : avec un bond de 18 cm, la puce dépasse rarement ce niveau sur une personne debout. Moustiques et punaises de lit peuvent prêter à confusion ; notre comparatif [piqûre de puce, de punaise ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trancher. Si une rougeur s’étend, demandez l’avis d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe : à Ablon-sur-Seine aussi, la cheville et le mollet trinquent en premier.' },
      },
    ],
  },
  local: {
    titre: 'Puces à Ablon au quotidien : logements vides, jardins clos, rongeurs et saisons',
    paras: [
      'Premier scénario, propre à la commune : la vacance. Près d’un logement sur onze restait inoccupé en 2019, selon Wikipédia. Quand un locataire qui avait un chat s’en va et que l’appartement reste fermé, ses cocons demeurent, et l’université du Kentucky observe que les adultes peuvent y rester claquemurés jusqu’au prochain occupant. Le nouvel arrivant se fait piquer dès les premières nuits, sans comprendre. Avant de signer l’état des lieux, lisez [que faire face aux puces d’un logement inoccupé ou au retour de vacances](/blog/puces-retour-de-vacances-logement-vide).',
      'Deuxième source, les jardins clos des quais et des rues de maisons. Les chats y passent de muret en muret et s’endorment là où l’ombre et la fraîcheur durent : sous une terrasse, contre une haie, dans un appentis. Le soleil dessèche les jeunes puces (NPIC, université d’État de l’Oregon) ; ces recoins abrités les maintiennent en vie. Un chien qui y fourre son museau rapporte des œufs à l’intérieur, et l’infestation démarre dans sa corbeille.',
      'Troisième piste, les rongeurs. Entre la Seine et les voies ferrées, rats et souris trouvent talus, caves et garages ; or ces animaux, au même titre que la faune sauvage, peuvent apporter des puces (NPIC). Des piqûres dans une maison sans chien ni chat orientent donc vers le sous-sol et le garage. Si des indices de rongeurs se confirment, nous enchaînons avec une [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine).',
      'La saison, elle, compte surtout au jardin. D’œuf à adulte, comptez **12 à 174 jours**, la chaleur et l’humidité réglant la cadence : dehors, l’été accélère, l’hiver ralentit. Dans un logement chauffé, en revanche, les sols restent tièdes douze mois sur douze, et une infestation née à la Toussaint grossit jusqu’au printemps si rien n’est fait.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Ablon-sur-Seine (94480) : les étapes de notre passage',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Animal ou pas, date d’arrivée dans les lieux, absence récente, meuble chiné, garage ou cave : quelques questions cernent déjà l’origine. Sur la photo d’une puce, de vos boutons ou de la corbeille, nous confirmons l’insecte et fixons le prix du traitement : **dès 120 € TTC** en appartement, devis pour une maison ou un local ([le tarif du traitement anti-puces](/tarifs/puces)).' },
      { t: 'L’inspection sur place', x: 'Le technicien part de l’endroit où dort l’animal et remonte ses habitudes : canapé, fauteuils, tapis, chambres, couloir. Dans une maison de quai, il visite aussi garage, cave et dessous d’escalier ; dans un immeuble, il relève les signes de rongeurs près des locaux communs. Lattes et pieds de plinthes passent sous sa lampe.' },
      { t: 'Produit et vapeur', x: 'Un **insecticide professionnel doté d’un régulateur de croissance**, qui stoppe l’évolution des œufs et des larves, recouvre parquet, carrelage, tapis et tissus d’ameublement ; un jet de **vapeur sèche** s’occupe ensuite du canapé, des coussins et de la corbeille. L’animal relève de votre vétérinaire, non de nous : nous calons la date pour que les deux soins tombent ensemble.' },
      { t: 'Les quinze jours suivants', x: 'Des adultes vont encore quitter leurs cocons : aspirez chaque jour ou un jour sur deux, bannissez la serpillière détrempée et portez le sac dehors. Des puces visibles au-delà de **4 semaines** ? Nous revenons **si besoin**, sous **garantie 1 an**. Le document de fin de traitement sert de justificatif auprès d’un bailleur ou d’un syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Ablon-sur-Seine (94480) : cinq cas tirés de la vie locale',
    cas: [
      { t: 'L’appartement reloué après un hiver vide', x: 'Le logement a patienté plusieurs mois. Son précédent locataire vivait avec un chat ; les cocons sont restés. Dès les premières nuits, le nouvel occupant se réveille les chevilles couvertes de boutons. Nous traitons tous les sols, remettons une attestation, et le locataire avertit le propriétaire, censé livrer un logement sans parasites.' },
      { t: 'La maison de quai et le chat du voisin', x: 'Derrière le mur du jardin, un chat errant a pris ses habitudes sous l’appentis. Le chien de la famille, pourtant protégé, rentre couvert de puces. Le traitement couvre la maison et l’appentis ; nous vous indiquons ensuite comment rendre ce coin moins hospitalier : le dégager, l’éclairer, retirer les vieux chiffons.' },
      { t: 'Une souris installée au garage', x: 'Aucun animal au foyer, mais des piqûres à répétition dans l’entrée et la buanderie, qui communiquent avec le garage. Des crottes de souris désignent le coupable. Nous traitons ces pièces et le garage, puis la [lutte contre les souris à Ablon-sur-Seine](/souris/ablon-sur-seine) coupe l’approvisionnement.' },
      { t: 'Trois semaines d’absence, et le chien en pension', x: 'Au retour, des puces déjà formées attendaient dans leurs cocons et visent les premiers pieds nus. Chaque pièce où vivait le chien avant le départ reçoit le produit, et une aspiration quotidienne de deux semaines achève le travail.' },
      { t: 'Le chat d’intérieur d’un immeuble en retrait du fleuve', x: 'Il ne sort jamais, et pourtant il se gratte. Coussin d’occasion, souris passée par les parties communes, animal d’un ancien locataire : plusieurs hypothèses tiennent. Pendant que le vétérinaire soigne le chat, nous assainissons l’appartement le même jour, griffoir et dessous des meubles compris.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Ablon-sur-Seine : qui finance le traitement, de l’occupant au syndic ?',
    paras: [
      'Côté locataire, le texte qui compte est la loi du 6 juillet 1989 : son article 6 impose une remise des clés sans parasites ni espèces nuisibles, et Service-public.fr fait de l’absence d’animaux nuisibles une condition de décence. Un locataire piqué dès son entrée, a fortiori après une longue vacance du logement, peut donc en principe réclamer au **propriétaire** la prise en charge. Écrivez-lui rapidement, photos et date d’arrivée en pièces jointes.',
      'Lorsque les puces surgissent plus tard, apportées par votre animal, la dépense vous incombe en règle générale. Elle change de camp si la source se niche dans les parties communes : rongeurs du sous-sol, chat retranché dans un local. Il revient alors au **syndic** ou au bailleur de faire désinsectiser ces espaces, coût que la réglementation classe en **charges récupérables** auprès des locataires.',
      'Avec **62,4 %** d’habitants propriétaires de leur logement en 2019, d’après Wikipédia, Ablon tranche la question plus simplement qu’ailleurs : l’occupant propriétaire règle sa facture. Dans tous les cas, notre attestation consigne les pièces traitées et la cause probable ([qui paie les nuisibles en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel tarif pour le traitement des puces dans un appartement d’Ablon-sur-Seine ?', a: 'Le tarif démarre **à 120 € TTC** pour un appartement. Maison avec jardin, cave ou garage, local professionnel : nous chiffrons gratuitement sur photo ou par téléphone, sans venir sur place ([tarifs puces](/tarifs/puces)).' },
    { q: 'Venez-vous d’urgence à Ablon-sur-Seine un soir ou un dimanche ?', a: 'Oui : notre planning couvre toute la semaine, dimanche et fin de journée compris, depuis Saint-Maurice. Prévenez-nous si un nourrisson souffre de piqûres ou si vos cartons arrivent demain, nous ajustons l’horaire.' },
    { q: 'Je viens de louer un appartement resté vide plusieurs mois et je suis piqué : pourquoi ?', a: 'Les puces laissées par l’animal d’un ancien locataire ont pu rester dans leurs cocons ; dans un logement vide, leur sortie peut attendre l’arrivée d’occupants (université du Kentucky). Photographiez les boutons et écrivez sans tarder au propriétaire.' },
    { q: 'Ma maison donne sur le quai : les chats qui rôdent dans les jardins me menacent-ils ?', a: 'Oui. Le chat qui fait la sieste contre un muret ou au creux d’une haie y abandonne des œufs, ramassés ensuite par votre propre animal. Ombre et fraîcheur favorisent les jeunes puces : dégagez ces recoins et maintenez la protection de votre animal.' },
    { q: 'Je promène mon chien vers l’écluse et la Saussaie des Gobelins : est-ce risqué ?', a: 'Le risque tient aux fourrés humides et aux talus ombragés, où se cache la faune sauvage, plus qu’au sentier. Un antiparasitaire prescrit par le vétérinaire et renouvelé à temps protège correctement votre chien.' },
    { q: 'Des piqûres sans animal dans une pièce voisine du garage : faut-il penser aux rongeurs ?', a: 'C’est la piste numéro un. Une souris ou un rat logé au garage ou à la cave peut amener des puces (NPIC). Nous traitons les pièces touchées et, si des traces de rongeurs se confirment, vous orientons vers une [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine).' },
    { q: 'Ma maison ancienne a des parquets et une cave : faut-il plus de temps ?', a: 'Plus de minutie, surtout : rainures du plancher, bas des murs, escalier et cave abritent larves et cocons hors de portée de l’aspirateur. Après la visite, glissez l’embout fin dans ces fentes chaque jour ou tous les deux jours.' },
    { q: 'J’habite un immeuble à Ablon et plusieurs voisins sont piqués : que faire ?', a: 'Alertez ensemble le syndic ou le bailleur, courrier et clichés à l’appui : une origine commune, rongeurs en sous-sol ou chat dans un local, est probable. Chaque logement atteint reçoit un traitement, parties communes comprises, sinon la source réalimente les étages.' },
    { q: 'Les promenades au parc Dréher ou au parc des Sœurs exposent-elles mon chien ?', a: 'Peu sur les pelouses ensoleillées, où le soleil dessèche les jeunes puces. Davantage près des massifs, des pieds de haies et de la terre fraîche, où chats errants et petits mammifères se reposent. Un regard sur le pelage au retour suffit à réagir vite.' },
    { q: 'Chat d’appartement, jamais dehors, et malgré cela des puces : comment ?', a: 'Par un autre animal du foyer qui sort, d’un rongeur passé par l’immeuble, d’un ancien occupant ou d’un meuble chiné. L’article [des puces chez soi sans animal qui sort](/blog/puces-maison-sans-animal) explore ces pistes. Vétérinaire pour le chat, intervention chez vous le même jour : les deux vont ensemble.' },
    { q: 'Faut-il intervenir aussi dans le garage ou l’abri de jardin ?', a: 'Oui si un animal y dort, si un chat errant y a été vu ou si des crottes de souris y traînent ; nous les ajoutons au devis. Videz-les des vieux tissus et cartons, qui retiennent l’humidité et cachent les larves.' },
    { q: 'Enfant ou animal à la maison : quand revenir après le traitement ?', a: 'Une fois les sols secs ; le technicien précise l’horaire, qui varie avec le produit. L’animal patiente dehors ou chez un proche, l’aquarium reste couvert pompe arrêtée, et l’enfant ne s’assoit par terre qu’une fois tout sec.' },
    { q: 'Pourquoi voit-on encore des puces quelques jours après le traitement ?', a: 'Des adultes émergent encore pendant une quinzaine de jours des cocons formés avant notre venue (université de Californie). Quelques puces sur plusieurs semaines restent dans la norme ; passé **4 semaines**, téléphonez-nous, la **garantie 1 an** prévoit un retour si besoin.' },
    { q: 'Les puces peuvent-elles rendre malade mon animal ou mes enfants ?', a: 'Elles véhiculent le ténia **Dipylidium caninum**, que l’animal contracte en avalant une puce lors de sa toilette, un enfant plus rarement. Au moindre doute, voyez le vétérinaire ou le médecin. Supprimer les puces du logement coupe la chaîne.' },
    { q: 'Un aérosol acheté au supermarché peut-il remplacer votre intervention ?', a: 'Les fumigènes sont déconseillés contre les puces par l’université du Kentucky. Larves et cocons se terrent dans les fibres et les fentes, que vise une application localisée : c’est le métier de votre **exterminateur**.' },
    { q: 'Que faire du linge et du couchage de l’animal avant votre passage ?', a: 'Tout ce qui supporte 60 °C passe en machine : plaids, housses, draps, coussin de l’animal. Le reste recevra la vapeur sèche le jour J. Surtout, ne descendez pas ces textiles à la cave : les puces y patienteraient.' },
    { q: 'L’hiver suffit-il à faire disparaître les puces à Ablon ?', a: 'Non. Au jardin, le froid étire leur cycle, compris entre 12 et 174 jours selon la chaleur et l’humidité. Sous un toit chauffé, les sols restent tièdes, et une infestation repérée en décembre continue de s’étendre sans intervention.' },
    { q: 'Les puces passent-elles d’un logement à l’autre dans un petit immeuble ?', a: 'Elles ne parcourent pas de longues distances seules, mais un animal, un rongeur ou un textile les transporte. Dans un petit immeuble, une source partagée (cave, local, cour) suffit à toucher plusieurs foyers : prévenez le syndic.' },
    { q: 'Travaillez-vous aussi dans les communes limitrophes d’Ablon-sur-Seine ?', a: 'Oui : à [Villeneuve-le-Roi](/puces/villeneuve-le-roi), notre voisine val-de-marnaise, à [Athis-Mons](/puces/athis-mons), en Essonne, et à [Vigneux-sur-Seine](/puces/vigneux-sur-seine), de l’autre côté du fleuve. Le reste du secteur figure sur nos pages [Val-de-Marne](/puces/val-de-marne) et [Essonne](/puces/essonne).' },
    { q: 'Que dois-je envoyer pour obtenir un devis rapide à Ablon-sur-Seine ?', a: 'Une puce piégée sur un bout de ruban adhésif, un gros plan des boutons, la corbeille et le revêtement de sol. Indiquez surface, étage ou niveaux ; WhatsApp ou **07 68 07 72 19**, le chiffrage du traitement reste gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Ablon-sur-Seine (94480) : l’essentiel en sept lignes',
      points: [
        '**Prix** : 120 € TTC minimum pour un appartement ; maison, garage ou local chiffrés gratuitement ([grille tarifaire](/tarifs/puces)).',
        '**Où se trouvent les puces** : à 95 % dans le logement (sols, tapis, corbeille), pas sur l’animal.',
        '**Ce que nous recherchons** : logement resté vide, chats des jardins, rongeur du garage ou de la cave, retour de congés.',
        '**Notre méthode** : produit professionnel et régulateur de croissance, vapeur sèche sur les tissus.',
        '**Le vétérinaire** soigne l’animal à la même date que notre visite.',
        '**Après le traitement** : deux semaines d’aspiration rapprochée ; retour gratuit si besoin pendant la garantie 1 an.',
        '**Urgence** : intervention 7j/7 depuis Saint-Maurice, y compris le soir ; véhicule sans logo si vous le préférez.',
      ],
    },
    barometre: 'Saut, ponte, durée du cycle, part de chaque stade : toutes nos données chiffrées renvoient aux sources publiques listées en bas de page. Pour la méthode générale, voyez notre page [désinsectisation contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Pourquoi viser surtout les sols ? La réponse se trouve dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Un doute subsiste sur l’insecte ? Le questionnaire [identifier un nuisible](/identifier-nuisible) vous oriente.',
    methodes: {
      titre: 'Élimination des puces à Ablon-sur-Seine : nos moyens et leur rôle',
      intro: 'Chaque stade se cache à sa façon et réagit à des outils différents : nous les combinons, et nous vous expliquons l’utilité de chacun.',
      items: [
        { t: 'Le produit et son régulateur de croissance', x: 'Notre technicien Certibiocide en couvre parquet, carrelage, plinthes et tissus ; les adultes meurent, œufs et larves cessent d’évoluer. C’est le socle du traitement.' },
        { t: 'La vapeur sèche', x: 'Brûlante et peu mouillée, elle assainit sans produit canapé, coussins et matelas de corbeille, en appui de la pulvérisation.' },
        { t: 'L’aspirateur', x: 'Redoutable sur les œufs (neuf sur dix retirés d’une moquette), limité sur les larves (15 à 27 %) : il prépare et prolonge notre passage sans s’y substituer.' },
        { t: 'La machine à 60 °C', x: 'Plaids, draps, housses et corbeille de l’animal y tournent la veille ; ce qui ne se lave pas attend la vapeur.' },
        { t: 'Ce que nous écartons', x: 'Les fumigènes des rayons bricolage, déconseillés contre les puces par l’université du Kentucky : une application ciblée des sols et des tissus atteint mieux les jeunes stades.' },
      ],
    },
    pourquoi: {
      titre: 'Ablon-sur-Seine : ce qui distingue notre société de désinsectisation face aux puces',
      items: [
        { t: 'Un prix fixé d’avance', x: 'Dès 120 € TTC pour un appartement ; estimation gratuite sur photo pour une maison ou un local.' },
        { t: 'La source identifiée', x: 'Logement vacant, chat errant, rongeur du garage, meuble chiné : sans cause trouvée, les puces reviennent.' },
        { t: 'Tout le logement', x: 'Chaque pièce où va l’animal, garage ou appentis compris si besoin, plutôt que la seule chambre.' },
        { t: 'La certification Certibiocide', x: 'Des produits professionnels autorisés, des techniciens formés, des consignes écrites pour enfants et animaux.' },
        { t: 'La discrétion', x: 'Une voiture banalisée sur demande : vos voisins ignorent la raison de notre visite.' },
        { t: 'Un an de suivi', x: 'Garantie 1 an, retour si besoin, attestation pour bailleur ou syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Ablon-sur-Seine : bien préparer le logement',
      faire: [
        'Passer l’aspirateur partout, plinthes, canapé et dessous des lits inclus, puis sortir le **sac noué** de la maison.',
        'Mettre en machine à **60 °C** plaids, draps, housses et corbeille de l’animal.',
        'Réserver un créneau chez le **vétérinaire** à la même date.',
        'Débarrasser les **sols** : jouets, cartons, vêtements, chaussures.',
        'Laisser l’accès libre au **garage**, à la cave et à l’appentis si un animal y passe.',
      ],
      eviter: [
        'Les **fumigènes** et les aérosols de supermarché.',
        'Une **serpillière détrempée** la veille de notre venue.',
        'Le déménagement de la **corbeille** dans une autre pièce.',
        'Un logement traité avec un animal **non soigné**.',
        'Des textiles infestés relégués à la **cave** ou au garage.',
      ],
      note: 'Piqué alors qu’aucun animal ne vit chez vous ? Le dossier [les puces, tout savoir](/blog/puces-tout-savoir) répond aux premières questions ; un cliché des boutons nous aidera ensuite.',
    },
    tarifsIntro: 'À Ablon-sur-Seine, le prix d’un traitement anti-puces se calcule d’après la surface, le nombre de pièces où va l’animal, la nature des sols et l’existence d’un garage ou d’une cave. Vous le connaissez avant notre venue, sur photo ou par téléphone.',
    garantie: {
      titre: 'Toujours des puces après notre passage à Ablon-sur-Seine ? La garantie vous couvre',
      paras: [
        'Quelques puces pendant les deux semaines suivantes ne trahissent pas un échec : des adultes quittent les cocons tissés avant notre visite, et l’université du Kentucky admet que des retardataires persistent plusieurs semaines. Continuez l’aspiration.',
        'Passé **4 semaines**, des puces toujours actives justifient parfois un second traitement. Pendant douze mois, la garantie nous ramène chez vous : constat, recherche de ce qui entretient l’infestation (animal non soigné, rongeur, chat errant, pièce oubliée), puis nouvelle application si besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs et professionnels d’Ablon-sur-Seine : agir sur les puces à l’échelle d’un immeuble',
      intro: 'Dans un petit collectif comme dans une résidence plus vaste, une source partagée peut toucher plusieurs foyers. Compte rendu et attestation à chaque intervention.',
      items: [
        { t: 'Syndics et copropriétés', x: 'Enquête dans les caves, les locaux et les box, désinsectisation des parties communes et des appartements atteints, relais avec la dératisation.' },
        { t: 'Bailleurs et logement social', x: 'Intervention logement par logement, avec un suivi par cage d’escalier quand plusieurs familles sont touchées.' },
        { t: 'Propriétaires de logements vacants', x: 'Assainissement avant remise en location quand l’ancien occupant avait un animal, attestation à l’appui.' },
        { t: 'Écoles et locaux recevant des animaux', x: 'Établissements scolaires, toiletteurs, pensions : créneaux adaptés aux horaires, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des puces à Ablon-sur-Seine',
      items: [
        { t: 'Une protection sans trou', x: 'Pipette ou comprimé, le soin choisi avec le vétérinaire se renouvelle à date fixe, et la maison en profite autant que l’animal.' },
        { t: 'Des coins de jardin dégagés', x: 'Sous la terrasse, au pied des murets et des haies, sous l’appentis : la lumière dessèche les jeunes puces.' },
        { t: 'Garage et cave bien clos', x: 'Bas de porte, grilles, trous rebouchés : sans chat errant ni rongeur, plus de puces venues du dehors.' },
        { t: 'L’aspirateur à intervalles réguliers', x: 'Sols, plinthes, canapé : les œufs partent avant d’éclore.' },
        { t: 'Un logement vacant inspecté', x: 'Avant de relouer après un locataire qui avait un animal, un contrôle évite au suivant une mauvaise surprise.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Ablon-sur-Seine (94480) : une société de désinsectisation sur le pont 7j/7',
      paras: [
        'Locataire qui ne peut pas poser ses cartons, enfant aux jambes rouges de piqûres, aîné privé de sommeil : nous classons ces **urgences** en haut de la pile, y compris les soirs et le week-end.',
        'Le **07 68 07 72 19** ou un message WhatsApp avec photo : le prix et l’horaire suivent dans la foulée. Votre **exterminateur de puces** arrive de Saint-Maurice avec tout le matériel du traitement, produit et vapeur, pour régler le logement en un seul déplacement.',
      ],
    },
    mairieNote: 'À Ablon-sur-Seine, le premier interlocuteur, quand rongeurs ou chats errants occupent caves et locaux d’un immeuble, reste le **syndic** ou le **bailleur**. En cas d’inertie prolongée, avec un risque pour l’hygiène du bâtiment, la **mairie** peut être alertée, puisqu’elle fait appliquer les règles sanitaires sur son territoire.',
  },
}

export default fiche
