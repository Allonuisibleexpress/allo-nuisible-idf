// Mites à Courbevoie (25/12/2026). Angle : la chaleur et le calendrier, tours chauffées, bureaux de La Défense, une année de mites.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/courbevoie.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92026', 'Courbevoie')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Voir des papillons en plein mois de janvier au douzième étage n’a rien d’étrange : une tour chauffée ignore l’hiver, et les mites aussi. À Courbevoie, nous suivons l’insecte au rythme de la température, dans la cuisine, le dressing ou la salle de pause, pour agir au moment où il est le plus vulnérable.',
  societe: {
    titre: 'Société de désinsectisation à Courbevoie (92400) : les mites n’attendent pas le printemps',
    paras: [
      'On croit les mites saisonnières parce qu’on range les pulls au printemps. C’est la **température** qui commande, pas la date. La mite alimentaire donne des papillons dès qu’il fait autour de **20 °C**, et les larves de la mite des vêtements sont au mieux vers **28 °C**. Un appartement bien exposé, avec un chauffage collectif, offre la première condition toute l’année et s’approche de la seconde derrière une baie vitrée.',
      'Courbevoie, ses **82 902 habitants** et ses **4,16 km²**, cumule logements en hauteur, maisons de meulière et plateaux de bureaux. Notre **société de désinsectisation** y raisonne avec un thermomètre autant qu’avec une lampe : où fait-il chaud, où l’air ne bouge-t-il pas, quelle nourriture se trouve à cet endroit ? Le dessus d’un réfrigérateur, un placard traversé par une colonne d’eau chaude ou un local de reprographie répondent vite à ces trois questions.',
      'Nous partons de **Saint-Maurice** et nous intervenons sept jours sur sept, avec du personnel **Certibiocide**. Si la chaleur a aussi réveillé des dégâts dans les tapis sans qu’aucun papillon ne vole, le ravageur peut être un coléoptère : voyez [les anthrènes à Courbevoie](/anthrenes/courbevoie), qui aiment les mêmes lainages.',
    ],
  },
  chiffres: [
    { valeur: '82 902', texte: 'Courbevoisiens sur 4,16 km², du bord de Seine aux tours de La Défense : autour de 19 900 habitants par km².', source: GEO },
    { valeur: '50 jours', texte: 'la durée typique d’une génération de mites alimentaires, œuf, larve, cocon et papillon compris.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'la longueur de la mite des vêtements. Assez petite pour rester des mois dans un dressing sans se faire remarquer.', source: WIKI_TINEOLA },
    { valeur: '4 jours à −18 °C', texte: 'ce qu’il faut à un petit paquet de graines pour que le froid fasse son travail.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Courbevoie : les points chauds de la ville, des tours aux maisons de Bécon',
    intro: 'Quatre quartiers, une part de La Défense et une rive de Seine. Nous les parcourons ici du plus chaud au plus frais, car c’est l’ordre dans lequel les mites s’y développent.',
    zones: [
      {
        nom: 'La Défense, étages chauffés et open spaces',
        texte: 'Une partie du quartier d’affaires se trouve sur la commune. Dans une tour, la température varie peu et les fenêtres ne s’ouvrent pas toujours : une mite entrée avec un colis de fin d’année y trouve un climat constant. Sur les plateaux, le foyer se niche dans la **salle de pause**, le tiroir d’un collègue ou le distributeur. Dans les appartements, c’est le cellier aveugle. Le traitement suit la même logique. Nous demandons d’abord un plan de l’étage, ensuite les clés des placards.',
        photo: photoVille('courbevoie', 'courbevoie-la-defense-seine.jpg', 'Les immeubles de Courbevoie et les tours de La Défense au bord de la Seine', 'Courbevoie et les **tours de La Défense** : à température constante, les mites alimentaires n’ont pas de morte saison.', 'Poissons1957', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Courbevoie_et_La_D%C3%A9fense_vus_du_pont_de_Levallois.jpg'),
      },
      {
        nom: 'Le Faubourg de l’Arche et le Millénaire',
        texte: 'Construit sur l’ancienne ZAC Danton, le **Faubourg de l’Arche** rassemble des immeubles récents, bien isolés, autour du parc du Millénaire. L’isolation garde la chaleur, y compris dans le dressing sans fenêtre que l’on aménage dans l’entrée. Lampe allumée, porte fermée, manteaux serrés : quelques degrés de plus, et les larves grandissent plus vite. Un **détecteur d’ouverture** qui éteint l’ampoule et deux centimètres entre les cintres changent déjà la donne.',
        photo: photoVille('courbevoie', 'parc-du-millenaire.jpg', 'Les allées et les pelouses du parc du Millénaire à Courbevoie, entourées d’immeubles', 'Le **parc du Millénaire** et ses immeubles : un dressing aveugle et bien isolé garde la chaleur que recherchent les larves de mites.', 'Bretwa', 'CC0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Mill%C3%A9naire_at_Courbevoie_-_2026-01-03.jpg'),
      },
      {
        nom: 'Le Cœur de Ville et Gambetta',
        texte: 'Immeubles anciens, commerces, marchés et restaurants autour du **boulevard de Verdun** : ici, la source de chaleur est dans les murs. Colonne montante, chaufferie en sous-sol, fournil voisin réchauffent un placard sans que l’on sache pourquoi. Passez la main au fond du meuble : s’il est tiède, rangez-y la vaisselle, pas la semoule. Le technicien commence le traitement par ces **zones tièdes**, où se logent les premiers cocons.',
        photo: photoVille('courbevoie', 'hotel-de-ville.jpg', 'La façade de l’hôtel de ville de Courbevoie', 'L’**hôtel de ville**, au Cœur de Ville : dans les immeubles anciens du secteur, un placard tiède est le premier que les mites colonisent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_Courbevoie_1.jpg'),
      },
      {
        nom: 'Les bords de Seine et l’ancien port',
        texte: 'Devenu promenade, l’**ancien port** est bordé de logements tournés vers l’eau. Au soleil de l’après-midi, un tapis de laine posé contre la vitre chauffe en surface et reste sombre dessous. C’est un incubateur. Les propriétaires remarquent une bande dégarnie parallèle à la fenêtre et l’attribuent à la lumière. Soulevez : si la trame apparaît côté sol, la lumière n’y est pour rien et il faut **traiter la pièce**, pas changer les rideaux.',
        photo: photoVille('courbevoie', 'ancien-port-promenade.jpg', 'La promenade piétonne de l’ancien port de Courbevoie et la Seine', 'La promenade de l’**ancien port** : derrière les grandes vitres, un tapis de laine chauffé par le soleil convient aux mites.', 'Agfrbr', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27ancien_port_de_Courbevoie_transform%C3%A9_en_promenade_pi%C3%A9tonne.JPG'),
      },
      {
        nom: 'Bécon, ses maisons et ses jardins',
        texte: 'Au nord, vers Asnières, **Bécon** garde des maisons et des immeubles anciens autour de son parc en terrasses. Les combles y sont froids en hiver et brûlants en été : les larves ralentissent en janvier, reprennent en mai. Un **nid abandonné** sous la charpente ou une malle de vieux vêtements relance l’affaire chaque année. La bonne fenêtre pour monter voir se situe à l’automne, après le départ des oiseaux et avant que l’on ressorte les couvertures.',
        photo: photoVille('courbevoie', 'maison-rue-jean-moulin.jpg', 'Maison en moellons de meulière à chaînages de brique, toit d’ardoise à lucarnes et consoles de bois, derrière une clôture sur muret de pierre, rue Jean-Moulin à Courbevoie', 'Une **maison de meulière** de Courbevoie : sous un toit à lucarnes, un nid vide peut entretenir des mites d’une année sur l’autre.', 'Serge Oin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:IA00129965_maison_jumele%C3%A8rue_Jean_Moulin.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Deux mites, quatre indices : reconnaître la vôtre à Courbevoie',
    intro: 'L’heure à laquelle vous la voyez est déjà un renseignement. Au dîner sous la suspension : la cuisine. Le matin en ouvrant le dressing : la penderie. L’image fait le reste, et nous l’analysons gratuitement par WhatsApp.',
    items: [
      {
        nom: 'Le papillon des provisions',
        texte: 'Au repos, on dirait un éclat de bois : une moitié **gris clair**, l’autre **bronze**. Il apparaît par vagues, plusieurs adultes la même semaine, puis plus rien, puis une nouvelle série. Ce rythme correspond aux générations qui se succèdent. Notez la date de chaque vague, elle nous aide à deviner quand la suivante sortira.',
        photo: { ...PH_PYRALE, legende: 'Le **papillon des provisions** : gris clair devant, bronze derrière, il sort par vagues selon la chaleur.' },
      },
      {
        nom: 'La fin de vie du même insecte',
        texte: 'Sur l’appui d’une fenêtre fermée ou dans un plafonnier, vous retrouvez les adultes de la vague précédente. **Desséchés**, ils se cassent sous le doigt. Aspirez-les après en avoir photographié un. Leur nombre donne une idée de l’ancienneté du problème : trois, c’est un début ; une vingtaine, c’est une affaire installée.',
        photo: { ...PH_PLODIA, legende: 'Un **adulte desséché** de mite alimentaire : la vague est passée, la suivante se prépare dans un paquet.' },
      },
      {
        nom: 'La mite du dressing',
        texte: 'Toute **blonde**, sans dessin, plus courte qu’un ongle. Elle ne vient jamais à la lampe : au contraire, elle court vers le noir quand le plafonnier s’allume. L’adulte vit sans manger, occupée à pondre. Les larves peuvent mettre **un mois ou deux ans** à grandir, selon la chaleur et ce qu’elles trouvent à table.',
        photo: { ...PH_TINEOLA, legende: 'La **mite du dressing** : blonde et unie, elle s’échappe quand la lumière s’allume.' },
      },
      {
        nom: 'Les trous de la saison passée',
        texte: 'Un trou se découvre à l’automne, mais il a été fait plus tôt. Pour savoir si l’attaque est **en cours**, secouez le vêtement au-dessus d’une feuille blanche. Des grains frais, un fourreau de soie avec une larve qui bouge : l’affaire continue. Rien ne tombe ? L’épisode est peut-être terminé, il reste à contrôler les voisins de cintre.',
        photo: { ...PH_DEGATS, legende: 'Une **laine trouée par les mites** : le test de la feuille blanche dit si les larves sont encore là.' },
      },
    ],
  },
  local: {
    titre: 'Un an avec les mites à Courbevoie : ce qui se passe mois après mois',
    paras: [
      '**De décembre à février**, les radiateurs tournent. En cuisine, la mite alimentaire profite des coffrets de chocolats, des marrons, des dattes et des noix que l’on n’a pas terminés. Elle peut enchaîner les générations comme en été. Les pulls, eux, sortent chaque jour et courent peu de risques : ce que l’on porte régulièrement est rarement attaqué. Le danger est dans la pile du dessous, celle que l’on ne touche pas.',
      '**De mars à mai**, on range. C’est la période qui décide de tout pour les textiles. Un manteau suspendu avec la sueur de l’hiver dans la doublure est un repas servi pour six mois. À l’inverse, un nettoyage et une housse fermée suffisent à protéger une pièce saine. C’est également le bon moment pour déplacer le tapis du salon et passer l’aspirateur dessous.',
      '**De juin à septembre**, la chaleur accélère tout. Un cycle de mite alimentaire peut tomber à **25 jours**, ce qui laisse le temps à plusieurs générations de naître pendant les vacances. Avant de partir, jetez les paquets entamés et confiez les croquettes au voisin qui garde le chat. Un appartement vide, volets mi-clos à trente degrés, est le meilleur ami des deux espèces.',
      '**En octobre et novembre**, on découvre. Les téléphones sonnent parce que l’on rouvre les housses, pas parce que les mites arrivent. Agir à ce moment-là reste utile, à une condition : traiter la pièce avant de remettre les lainages en rayon. Sinon, le chauffage qui redémarre offre aux survivantes un second été, et l’histoire recommence en mars.',
    ],
  },
  intervention: {
    titre: 'Se débarrasser des mites à Courbevoie (92400) : le bon geste au bon moment',
    etapes: [
      { t: 'Dater l’infestation', x: 'Première apparition, vagues suivantes, dernier rangement : ce calendrier nous dit où en est le cycle. Vos photos donnent l’espèce. Vous recevez un prix, **120 € TTC pour une première pièce**, ou un devis gratuit pour un logement complet et pour les entreprises ([tarifs mites](/tarifs/mites)).' },
      { t: 'Chercher la chaleur et la nourriture', x: 'Moteur du réfrigérateur, tuyaux, dressing sans fenêtre, tapis en plein soleil : le technicien visite d’abord ces endroits. Il ouvre ensuite les denrées, retourne les textiles et délimite la surface à traiter.' },
      { t: 'Frapper tous les stades', x: 'Papillons, larves, cocons et œufs ne se retirent pas de la même manière. L’**aspiration** emporte ce qui se voit, la **vapeur sèche** atteint les joints et les tissus résistants, le **froid** s’occupe des lainages fins, l’**insecticide** professionnel sécurise les fentes. Ni la nourriture, ni les habits, ni le lit ne sont traités avec un produit.' },
      { t: 'Contrôler sur un cycle entier', x: 'Un traitement se juge après une génération, pas après trois jours. Les **pièges à phéromones** restent donc en place le temps nécessaire. Nous repassons si besoin, sous garantie, et vous recevez l’attestation que réclame votre bailleur ou votre employeur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Courbevoie (92400) : cinq moments de l’année, cinq situations types',
    cas: [
      { t: 'En plein hiver, dans une tour', x: 'Des papillons autour de la hotte alors qu’il gèle dehors. L’hypothèse d’une entrée par la fenêtre ne tient pas. Dans ce scénario, le coupable est un panier gourmand reçu à Noël et posé sur le réfrigérateur tiède. Le panier part, la cuisine est aspirée puis traitée, un piège surveille jusqu’au printemps.' },
      { t: 'Au printemps, le jour du rangement', x: 'Une larve dans un gant, au moment de tout mettre sous housse. Le traitement passe avant le rangement : emballer maintenant, c’est enfermer le loup avec les moutons. Nous vérifions chaque pièce, le lainage atteint passe au froid, le reste est lavé, et la penderie vide reçoit son traitement avant de servir de nouveau.' },
      { t: 'L’été, au retour des congés', x: 'Volets baissés, trois semaines de canicule, des dizaines de papillons dans la cuisine. Un sac de croquettes entamé était resté sur le balcon fermé. L’urgence est de le sortir de l’appartement. Le traitement des angles, des rails et des luminaires suit, puis un second contrôle à la rentrée.' },
      { t: 'À la rentrée, dans une salle de réunion', x: 'Imaginons, au bureau, un plaid et des fauteuils en laine montrent des plaques rases. Le mobilier avait passé l’été dans une salle inutilisée. Nous interviendrions un samedi : vapeur sur les assises, aspiration de la moquette, bords de plinthe traités. Le lundi, la salle pourrait resservir.' },
      { t: 'À l’automne, une maison de Bécon', x: 'Chaque hiver, des trous dans les couvertures de la chambre sous le toit. Une visite des combles, avant tout traitement, révèle dans cette situation type un nid vide au-dessus du plafond. Une fois le nid ôté et le plancher aspiré, le traitement de la chambre tient enfin d’une année à l’autre.' },
    ],
  },
  quiPaie: {
    titre: 'Logement, bureau, copropriété à Courbevoie : les frais d’un traitement contre les mites',
    paras: [
      'Pour un **locataire**, la date est l’argument principal. Des mites apparues un an après l’emménagement, dans vos vêtements ou vos aliments, relèvent de votre usage du logement et restent à vos frais. Des mites vues la première semaine, dans des meubles fournis, posent la question de l’état du logement à la remise des clés.',
      'Dans ce second cas, le **propriétaire** est tenu par la loi du 6 juillet 1989 : son article 6 exige un logement décent, sans infestation d’espèces nuisibles ou parasites. Service-public.fr détaille ces critères. Un courrier recommandé et des images horodatées donnent du poids à votre demande, surtout si l’état des lieux mentionne déjà des traces.',
      'Au **bureau**, la répartition dépend du bail commercial : relisez-le avant de commander le traitement. Dans une **copropriété**, halls, caves et locaux techniques dépendent du syndic, et la désinsectisation des parties communes fait partie des charges récupérables. Retrouvez le détail dans [notre article sur la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Pourquoi ai-je des mites en plein hiver à Courbevoie ?', a: 'Parce que votre logement, lui, est au printemps. À environ 20 °C, le papillon de la mite alimentaire sort de son cocon quel que soit le mois. Une tour ou un immeuble bien chauffé lui convient parfaitement. Baisser d’un degré ne suffit pas : c’est la nourriture infestée qu’il faut supprimer.' },
    { q: 'Quel prix pour un traitement contre les mites à Courbevoie ?', a: '**À partir de 120 € TTC** si une seule pièce est touchée. Un appartement complet, une maison de Bécon ou un plateau de bureaux font l’objet d’un devis gratuit, établi sur photos ou après visite. Notre [page tarifs](/tarifs/mites) détaille les cas courants.' },
    { q: 'J’habite très haut dans une tour : par où les mites sont-elles entrées ?', a: 'Par l’ascenseur, dans vos sacs. À cette hauteur, les courses, les colis et les meubles d’occasion sont une explication plus vraisemblable que la fenêtre. Reconstituez les achats des deux derniers mois : fruits secs, farine, nourriture pour animaux, tapis.' },
    { q: 'Des mites dans la salle de pause de mon entreprise à La Défense : qui prévenir ?', a: 'Les services généraux, qui commanderont l’intervention. En attendant, demandez à chacun de vider son tiroir et de reprendre ses biscuits. Nous passons tôt, tard ou le samedi, puis nous remettons une attestation. Voyez aussi notre page pour [les professionnels](/professionnels).' },
    { q: 'Mon dressing sans fenêtre au Faubourg de l’Arche est-il un risque ?', a: 'Il est sombre, tiède et peu aéré, trois points favorables aux larves. Laissez la porte ouverte de temps en temps, espacez les cintres, éteignez l’éclairage, et n’y rangez aucun lainage porté sans nettoyage. Un contrôle au printemps et un autre à l’automne limitent les surprises.' },
    { q: 'La lumière du soleil abîme-t-elle mon tapis, ou sont-ce des mites ?', a: 'Le soleil décolore, il ne coupe pas la laine. Si des poils manquent, si la trame est visible au dos, si vous sentez des grains sous les doigts, ce sont des larves. Déplacez le meuble voisin et comparez la partie éclairée avec la partie cachée.' },
    { q: 'Quand faut-il faire traiter une penderie : au printemps ou à l’automne ?', a: 'Dès que vous voyez des larves ou des trous récents, sans attendre la saison idéale. Si l’épisode est passé et que vous voulez prévenir, préférez le printemps, juste avant le rangement. L’armoire est vidée de toute façon, et rien n’y sera enfermé avec des œufs.' },
    { q: 'Ma maison de Bécon a des combles : dois-je y monter ?', a: 'Oui, une fois par an, à l’automne, avec une lampe et un masque. Cherchez un nid vide, une vieille couverture, une malle entrouverte. Un nid encore occupé ne se touche pas. Si vous trouvez des larves ou des tubes de soie, refermez et envoyez-nous une image.' },
    { q: 'Combien de générations de mites alimentaires peut-il y avoir par an ?', a: 'Cela dépend de la chaleur et de la nourriture. Un cycle prend de 30 à 300 jours selon les conditions, une cinquantaine en temps ordinaire, et l’université du Kentucky évoque même 25 jours. Dans une cuisine chauffée, plusieurs générations par an sont donc possibles.' },
    { q: 'Puis-je attendre que les mites meurent toutes seules ?', a: 'Les adultes meurent vite, leur descendance non. Les larves restent dans le paquet ou le pull et prennent le relais. Une infestation s’arrête d’elle-même seulement quand il n’y a plus rien à manger, et dans une cuisine ou un dressing, cela n’arrive pas.' },
    { q: 'Baisser le chauffage aide-t-il à éliminer les mites ?', a: 'Cela les ralentit, sans plus. Pour tuer, il faut un froid bien plus fort : −18 °C pendant quatre jours pour un petit sachet, au moins deux semaines pour un lainage. Aucun appartement n’atteint ces valeurs, même fenêtres ouvertes en février.' },
    { q: 'Quelle température de lavage choisir pour un vêtement infesté ?', a: 'La plus élevée qu’accepte l’étiquette. Le lavage à chaud et le nettoyage à sec sont tous deux cités par l’université du Kentucky, ainsi que le sèche-linge. Une laine qui ne supporte rien de cela passe au congélateur, en sac hermétique.' },
    { q: 'Le paquet infesté peut-il aller dans le vide-ordures ou la poubelle de cuisine ?', a: 'Ni l’un ni l’autre sans précaution. Enfermez-le dans deux sacs noués et descendez-le tout de suite dans le conteneur extérieur. Dans une poubelle de cuisine à vingt degrés, les larves continuent leur vie et repartent sur les murs.' },
    { q: 'Les larves peuvent-elles percer un sachet en plastique ?', a: 'Un film fin ou un pli mal soudé ne les arrête pas. Le verre épais, le métal et les boîtes rigides à joint, si. C’est la raison pour laquelle on retrouve des vers dans un paquet que l’on n’avait jamais ouvert.' },
    { q: 'Y a-t-il un lien entre mes démangeaisons et les mites ?', a: 'Ces insectes ne piquent pas. Une allergie aux débris de la mite des vêtements est possible, et c’est au médecin de le dire. Si vous avez de vraies piqûres, contrôlez le lit et consultez notre page sur les [punaises de lit à Courbevoie](/punaises-de-lit/courbevoie).' },
    { q: 'Que valent la lavande et les huiles parfumées contre les mites ?', a: 'Elles parfument. Aucune odeur ne remplace la suppression du foyer, et un placard infesté qui sent bon reste infesté. Quant aux boules blanches d’autrefois, certaines contenaient du paradichlorobenzène, retiré des usages biocides dans l’Union européenne en 2008.' },
    { q: 'Faut-il vider toute la cuisine avant votre arrivée ?', a: 'Non, gardez les choses en place pour que nous puissions lire les indices. Libérez simplement une table et préparez des sacs solides. Nous vidons les placards avec vous, dans l’ordre, et vous gardez une liste de ce qui est sain.' },
    { q: 'Allez-vous dans les villes autour de Courbevoie pour des mites ?', a: 'Oui : [La Garenne-Colombes](/mites/la-garenne-colombes), [Bois-Colombes](/mites/bois-colombes), [Asnières-sur-Seine](/mites/asnieres-sur-seine), [Puteaux](/mites/puteaux) et [Nanterre](/mites/nanterre), sans oublier les communes de la rive d’en face.' },
    { q: 'Votre produit laisse-t-il une odeur dans un logement fermé ?', a: 'L’aspiration, la vapeur et le froid n’en laissent aucune. Quand un insecticide est appliqué dans des fentes, une aération est prévue et le technicien vous en donne la durée. Dans un appartement où l’on ouvre peu, signalez-le dès l’appel pour que nous choisissions la méthode en conséquence.' },
    { q: 'Comment réserver un créneau sans quitter mon travail ?', a: 'Envoyez vos photos sur WhatsApp à la pause, nous revenons vers vous avec un prix. Le rendez-vous se fixe en soirée ou le samedi, voire le dimanche, au tarif de semaine. Par téléphone, c’est le **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Courbevoie', 'quartiers, La Défense, ancien port, communes limitrophes'),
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
      titre: 'Mites à Courbevoie (92400) : l’année des mites en 7 lignes',
      points: [
        '**Toute l’année** en cuisine : autour de 20 °C, la mite alimentaire se reproduit sans pause.',
        '**Au printemps** : laver, sécher et mettre sous housse les lainages de l’hiver.',
        '**En été** : ne laisser aucun paquet entamé dans un logement fermé.',
        '**À l’automne** : contrôler combles, malles et tapis avant de rallumer.',
        '**Prix** : 120 € TTC pour la première pièce, devis gratuit pour davantage ([détails](/tarifs/mites)).',
        '**Traitement** : aspirer, chauffer ou refroidir, et n’utiliser l’insecticide que dans les fentes.',
        '**Bureaux et logements** : sept jours sur sept, urgences comprises, garantie un an.',
      ],
    },
    barometre: 'Températures et durées de cycle proviennent de sources publiques, à retrouver sous la page. Le calendrier des provisions est développé dans [mites alimentaires : d’où elles viennent](/blog/mites-alimentaires-cuisine), celui des lainages dans [mites des vêtements : prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Coléoptère, papillon de nuit ou mite ? Prenez une minute sur [identifier un nuisible](/identifier-nuisible) avant de fixer un rendez-vous.',
    methodes: {
      titre: 'Chaud, froid, aspiration, insecticide : le traitement des mites expliqué par la température',
      intro: 'Une mite supporte bien vingt degrés et mal les extrêmes. Toute notre stratégie part de là, avec un renfort mécanique et, au besoin, chimique.',
      items: [
        { t: 'Le chaud : vapeur sèche', x: 'Un jet très chaud, passé lentement, dans les joints de meubles, sur un canapé ou une moquette. L’effet est immédiat et local. Nous le réservons aux matières qui l’acceptent, après un test.' },
        { t: 'Le très froid : congélation des textiles', x: 'Deux semaines au moins, entre −18 et −20 °C, sac clos. Une nuit sur le balcon en janvier n’a aucun rapport. La méthode convient aux petites pièces de laine, de soie ou de plume.' },
        { t: 'L’aspiration : à toute température', x: 'Elle n’a pas besoin de tuer, elle enlève. Rail de placard, dessous de radiateur, grille du réfrigérateur : partout où la poussière tiède s’accumule, elle passe en premier.' },
        { t: 'L’insecticide : pour ce qui échappe', x: 'Employé par un technicien Certibiocide, dans les interstices où ni l’air ni la chaleur n’arrivent. Il n’entre ni dans un tiroir à pulls ni dans une étagère à provisions.' },
        { t: 'Les phéromones : pour lire la suite', x: 'Un piège par pièce, relevé à dates fixes. S’il se remplit au bout de cinquante jours, une génération a survécu et nous reprenons la recherche.' },
      ],
    },
    pourquoi: {
      titre: 'Appeler notre société de désinsectisation à Courbevoie : ce que vous y gagnez',
      items: [
        { t: 'Du temps', x: 'Une génération de moins, c’est moins de paquets jetés et moins de vêtements troués.' },
        { t: 'De la méthode', x: 'Espèce, stade, température, support : chaque choix de traitement a une raison, et nous vous la donnons.' },
        { t: 'De la souplesse', x: 'Tours à accès contrôlé, bureaux en activité, maisons avec jardin : nous nous adaptons au badge, au planning et à la clé.' },
        { t: 'De la clarté', x: 'Un montant fixé avant la visite. Il ne dépend ni de l’étage, ni du jour, ni de l’heure.' },
        { t: 'De la discrétion', x: 'Dans un hall d’entreprise ou une résidence, l’équipe se présente sobrement, et le véhicule peut être banalisé.' },
        { t: 'De la durée', x: 'Un an de garantie, soit plusieurs cycles de mite alimentaire et la totalité des saisons.' },
      ],
    },
    attente: {
      titre: 'D’ici à notre arrivée à Courbevoie : ralentir les mites',
      faire: [
        'Baisser le **chauffage** dans la pièce atteinte, si personne n’y dort.',
        'Écarter les denrées du **réfrigérateur** et des tuyaux chauds.',
        'Ouvrir en grand le **dressing** et espacer les cintres.',
        'Placer un sachet suspect au **congélateur** plutôt que sur l’étagère.',
        'Marquer sur un calendrier la **date** de chaque papillon vu.',
      ],
      eviter: [
        'Emballer des lainages **sans les avoir examinés**.',
        'Laisser un sac entamé sur un **balcon vitré**.',
        'Poser un tapis atteint sur le **sol chauffant** pour le « sécher ».',
        'Attendre le **printemps** en pensant que le froid réglera tout.',
        'Vaporiser un **insecticide ménager** dans une pièce sans fenêtre.',
      ],
      note: 'Cuisine et dressing touchés en même temps ? Ce sont deux espèces, donc deux calendriers. L’article [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) aide à ne pas les confondre.',
    },
    tarifsIntro: 'Le prix d’un traitement anti-mites à Courbevoie reste le même en janvier et en août. Il varie avec la surface, le nombre de textiles à soigner et, dans les tours de bureaux, l’étendue du plateau.',
    garantie: {
      titre: 'Une garantie calée sur le cycle des mites',
      paras: [
        'Pourquoi un an ? Parce que la mite alimentaire boucle son cycle en quelques semaines quand il fait chaud, et que les lainages traversent quatre saisons avant de repasser au crible. Cette durée nous permet de vérifier le résultat au printemps comme à l’automne.',
        'Si les relevés remontent ou si une larve apparaît dans une pièce traitée, prévenez-nous avec une date et une image. Nous revenons, nous cherchons la zone tiède qui nous a échappé et nous reprenons le traitement si besoin. Les paquets ouverts laissés hors des bocaux sont, eux, sous votre responsabilité.',
      ],
    },
    pros: {
      titre: 'Mites en entreprise à Courbevoie et La Défense : agir hors des heures de bureau',
      intro: 'Un papillon dans une salle de réunion fait rire une fois. Nous mettons fin au sujet avec un relevé par étage et une intervention qui ne dérange personne.',
      items: [
        { t: 'Restaurants d’entreprise', x: 'Réserve sèche, légumerie, distributeurs : plan de pièges, contrôle des livraisons et traçabilité conforme à l’esprit du règlement (CE) n° 852/2004.' },
        { t: 'Plateaux de bureaux', x: 'Moquettes, sièges, cloisons acoustiques en feutre, tiroirs à goûter : traitement un soir ou un samedi, reprise de l’activité après aération.' },
        { t: 'Conciergeries et vestiaires', x: 'Colis en attente, uniformes de laine, manteaux oubliés : tri mensuel, nettoyage et surveillance par piège.' },
        { t: 'Commerces du Cœur de Ville', x: 'Épiceries, prêt-à-porter, restaurants : inspection avant la saison des livraisons, et rapport remis au gérant.' },
      ],
    },
    prevention: {
      titre: 'Agenda anti-mites pour un foyer courbevoisien',
      items: [
        { t: 'Janvier : finir les coffrets', x: 'Chocolats, dattes, noix de Noël : on termine, on congèle ou on jette avant la fin du mois.' },
        { t: 'Avril : nettoyer les lainages', x: 'Lavage ou pressing, séchage complet, housse étanche. Une étiquette avec la date évite de douter plus tard.' },
        { t: 'Juillet : vider avant de partir', x: 'Aucun paquet ouvert, poubelle sortie, croquettes en seau fermé. La chaleur travaille en votre absence.' },
        { t: 'Octobre : contrôler les hauteurs', x: 'Dessus d’armoires, combles, coffres de lit. On aspire, on secoue, on ressort ensuite les couvertures.' },
        { t: 'Chaque mois : toucher le fond du placard', x: 'Tiède ? On déplace les denrées. Granuleux ou soyeux ? On photographie et on nous l’envoie.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Courbevoie (92400) : quand la chaleur s’en mêle',
      paras: [
        'En période de forte chaleur, une réserve ou une cuisine infestée se dégrade vite. Nous donnons la priorité à ces **urgences**, comme à une collection de lainages attaquée ou à un restaurant d’entreprise attendu le lendemain, sans supplément de nuit, de samedi ou de dimanche.',
        'Le **07 68 07 72 19** est la ligne directe. Un **exterminateur** vous indique le premier objet à sortir de la pièce, évalue le stade du cycle avec vos images et prépare la venue de l’équipe basée à Saint-Maurice.',
      ],
    },
    mairieNote: 'Les services de la **mairie** de Courbevoie ne traitent pas l’intérieur des logements. Pour un appartement, voyez votre **bailleur** ; pour une cave ou un local technique, votre **syndic** ; pour un plateau de bureaux, votre gestionnaire. L’hygiène municipale concerne les situations d’insalubrité.',
  },
}

export default fiche
