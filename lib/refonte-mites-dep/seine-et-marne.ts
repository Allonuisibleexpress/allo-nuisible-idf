// Mites en Seine-et-Marne (77) : page département écrite le 25/12/2026. Fil conducteur : ce que l’on a déjà essayé (jeter, lessiver, chasser, piéger, laver, déplacer, congeler, attendre) et ce qui manque pour en finir.
// Faits : Insee RP 2023 et hôtels au 1er janvier 2026 (département et trente villes), géographie (Wikipédia), universités et textes publics cités dans lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { inseeDep, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from './commun'

const INSEE = inseeDep('77', 'Seine-et-Marne')
const COMMUNES = { label: 'Insee, dossiers complets des trente villes de Seine-et-Marne citées ici : types de logements, pièces, emménagements, résidences secondaires (RP 2023) et hôtels (2026)', url: 'https://www.insee.fr/fr/statistiques/2011101' }
const GEO_77 = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : les 507 communes de Seine-et-Marne', url: 'https://geo.api.gouv.fr/departements/77/communes?fields=nom,code,population' }
const WIKI_77 = wiki('Seine-et-Marne', 'superficie, Brie, Gâtinais, forêt de Fontainebleau')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous avez jeté la farine, lessivé les étagères, suspendu un piège, relavé les pulls. Et une mite traverse encore la pièce. En Seine-et-Marne, racontez-nous d’abord ce que vous avez déjà tenté : chaque essai manqué élimine une piste et désigne l’endroit où le foyer peut encore tenir.',
  societe: {
    titre: 'Société de désinsectisation en Seine-et-Marne (77) : reprendre la lutte contre les mites là où vous l’avez laissée',
    paras: [
      'Avant de téléphoner, on essaie. C’est normal, et ce n’est jamais du temps perdu. Un tri de placard a montré quels paquets étaient sains ; une lessive a écarté une partie des lainages. Notre **société de désinsectisation** part de ce travail au lieu de l’ignorer. Que reste-t-il à ouvrir ? Quel geste s’est arrêté trop tôt ? A-t-on visé la bonne mite ? Trois réponses suffisent pour préparer une visite utile.',
      'Car deux espèces se cachent derrière le même mot. La **mite alimentaire** se développe dans les denrées sèches, la **mite des vêtements** dans la laine, la soie, la fourrure, les plumes, le feutre ou le cuir. Relaver toute la penderie n’a aucun effet sur un sachet de noix infesté, et vider le garde-manger ne protège pas un tapis. Parmi les essais décevants, celui qui vise le mauvais insecte est le plus décourageant.',
      'La Seine-et-Marne couvre à elle seule la moitié de la superficie de l’Île-de-France (Wikipédia), avec **507 communes** et **1 468 108 habitants** (Insee). Nos techniciens **Certibiocide** viennent de Saint-Maurice, dans le Val-de-Marne, en semaine comme le dimanche. Trente villes ont leur page ; les autres sont desservies elles aussi. Pour un autre nuisible, ouvrez [tous nos services en Seine-et-Marne](/zones/seine-et-marne).',
    ],
  },
  chiffres: [
    { valeur: '365 163', texte: 'maisons en Seine-et-Marne, 55,2 % des logements : après un tri de cuisine, il peut rester un garage, une buanderie ou des combles que l’essai n’a pas couverts.', source: INSEE },
    { valeur: '64,4 % et 14,2 %', texte: 'de maisons à Mitry-Mory, puis à Melun. Ces parts comparent des logements et non des infestations ; elles rappellent que le même ménage de printemps n’a pas partout la même étendue.', source: COMMUNES },
    { valeur: '21 438', texte: 'résidences secondaires et logements occasionnels dans le département : fermer la porte et attendre ne fait pas partie des remèdes.', source: INSEE },
    { valeur: '4 jours ou 2 semaines', texte: 'au congélateur : la première durée concerne un petit sac de graines à −18 °C (université du Kentucky), la seconde, au minimum, des textiles entre −18 et −20 °C (English Heritage). Les confondre fait échouer l’essai.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites en Seine-et-Marne : huit essais classiques, trente villes, et ce qu’il reste à faire',
    intro: 'Nous avons réparti les villes entre huit tentatives que l’on peut faire partout. **Ce rangement est un moyen de lecture** : il ne décrit ni les habitudes des habitants ni la présence de mites. Repérez votre commune pour ouvrir sa page, puis lisez l’essai qui ressemble au vôtre.',
    zones: [
      {
        nom: '« J’ai jeté les paquets » : Chelles, Vaires-sur-Marne, Villeparisis, Claye-Souilly, Mitry-Mory',
        texte: 'Bon début, à condition d’avoir jeté tout ce qui était atteint. Les croquettes, les graines pour oiseaux et la composition d’épis du salon échappent facilement au sac-poubelle, parce qu’on ne les range pas avec la farine. La maison représente 64,4 % des logements à [Mitry-Mory](/mites/mitry-mory), 53,4 % à [Claye-Souilly](/mites/claye-souilly), 42,5 % à [Villeparisis](/mites/villeparisis), 41,3 % à [Chelles](/mites/chelles) et 39,8 % à [Vaires-sur-Marne](/mites/vaires-sur-marne). Si vous avez une annexe, reprenez le tri à cet endroit précis.',
        photo: photoVille('vaires-sur-marne', 'ecluse.jpg', 'Une péniche dans l’écluse de Vaires sur le canal de Chelles', 'L’**écluse de Vaires-sur-Marne** : jeter un paquet ferme une porte, il faut encore vérifier les réserves gardées ailleurs.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Vaires_%C3%A9cluse.jpg'),
      },
      {
        nom: '« J’ai lessivé tous les placards » : Champs-sur-Marne, Noisiel, Torcy, Lognes',
        texte: 'L’éponge nettoie la surface ; le cocon, lui, peut se trouver dans un trou de taquet, derrière une charnière ou à l’angle du plafond. L’appartement domine dans ces quatre villes de Marne-la-Vallée : 77,0 % des logements à [Lognes](/mites/lognes), 75,0 % à [Torcy](/mites/torcy), 74,2 % à [Noisiel](/mites/noisiel) et 69,6 % à [Champs-sur-Marne](/mites/champs-sur-marne). Dans une cuisine compacte, l’espace à reprendre est réduit, mais il se travaille à l’embout fin puis à la vapeur sèche, pas avec un second seau d’eau.',
        photo: photoVille('noisiel', 'ferme-buisson.jpg', 'La cour de la Ferme du Buisson à Noisiel', 'La **Ferme du Buisson**, à Noisiel : après une grande lessive, les cocons de mites peuvent rester dans les trous et les rainures.', 'Davric', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ferme_du_Buisson_cour.jpg'),
      },
      {
        nom: '« J’écrase tous les papillons » : Bussy-Saint-Georges, Montévrain, Lagny-sur-Marne',
        texte: 'La chasse du soir donne l’impression d’avancer. Or l’université du Kentucky est formelle : supprimer les adultes ne règle rien si l’aliment infesté demeure. À [Montévrain](/mites/montevrain), 17,4 % des ménages sont arrivés depuis moins de deux ans, contre 14,1 % à [Bussy-Saint-Georges](/mites/bussy-saint-georges) et 12,1 % à [Lagny-sur-Marne](/mites/lagny-sur-marne) (Insee). Quand on découvre encore son logement, on peut être porté à poursuivre ce qui vole avant d’en connaître les recoins. Observez plutôt d’où part l’insecte, puis baissez les yeux vers les denrées.',
        photo: photoVille('bussy-saint-georges', 'avenue-golf.jpg', 'L’avenue du Golf bordée d’arbres à Bussy-Saint-Georges', 'L’**avenue du Golf**, à Bussy-Saint-Georges : suivre un papillon des yeux renseigne plus que l’écraser contre un mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Golf_-_Bussy-Saint-Georges_(FR77)_-_2025-07-31_-_1.jpg'),
      },
      {
        nom: '« J’ai suspendu un piège » : Meaux et Coulommiers',
        texte: 'Une plaque couverte d’insectes n’est pas une preuve de réussite. Les phéromones attirent les **mâles** ; les femelles, les œufs et les larves n’y sont pas pris. De plus, un piège conçu pour la cuisine ne renseigne pas sur la penderie. [Meaux](/mites/meaux) compte 80,0 % d’appartements et [Coulommiers](/mites/coulommiers) 64,3 %. En étage comme en maison, gardez la plaque : la date de pose et le nombre de captures aideront le technicien, qui cherchera la source que le piège ne montre pas.',
        photo: photoVille('meaux', 'barrage-marne.jpg', 'Le barrage métallique de Meaux enjambant la Marne entre deux rives boisées', 'Le **barrage de Meaux**, sur la Marne : un piège retient une partie des mites, il ne barre pas la route à toutes.', 'DarkF 77', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Barrage_de_Meaux.jpg'),
      },
      {
        nom: '« J’ai relavé mes pulls » : Melun, Le Mée, Dammarie-les-Lys, Saint-Fargeau-Ponthierry',
        texte: 'Le lavage à chaud fait partie des bonnes méthodes, pour les tissus qui l’acceptent. Il ne traite pourtant ni le bord du tapis, ni le feutre d’un chapeau, ni la fente où des larves se sont réfugiées. De [Melun](/mites/melun), 84,4 % d’appartements, au [Mée-sur-Seine](/mites/le-mee-sur-seine), 73,5 %, puis à [Dammarie-les-Lys](/mites/dammarie-les-lys), 64,7 %, et à [Saint-Fargeau-Ponthierry](/mites/saint-fargeau-ponthierry), 48,1 %, le décor change, la consigne reste : pas de linge propre dans une armoire non contrôlée.',
        photo: photoVille('melun', 'almont-passerelle.jpg', 'Une passerelle de bois au-dessus de l’Almont à Melun, entre deux berges gazonnées', 'L’**Almont à Melun** : l’eau chaude aide pour les pulls qui la supportent, pas pour la penderie qui les attend.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Almontmelun2.jpg'),
      },
      {
        nom: '« J’ai tout mis au garage » : Combs-la-Ville, Savigny-le-Temple, Moissy-Cramayel, Lieusaint, Brie-Comte-Robert',
        texte: 'Éloigner n’est pas éliminer. Un carton suspect posé à côté du sac de croquettes peut offrir une seconde maison aux larves. Les pavillons forment 50,9 % des logements à [Savigny-le-Temple](/mites/savigny-le-temple), 50,7 % à [Combs-la-Ville](/mites/combs-la-ville), 45,3 % à [Moissy-Cramayel](/mites/moissy-cramayel), 39,2 % à [Lieusaint](/mites/lieusaint) et 38,2 % à [Brie-Comte-Robert](/mites/brie-comte-robert). Si le transfert est déjà fait, ne rapportez rien : signalez-nous les deux emplacements et le chemin suivi par les cartons.',
        photo: photoVille('lieusaint', 'canal.jpg', 'Le canal central de Carré Sénart bordé d’immeubles à Lieusaint', 'Le **canal de Carré Sénart**, à Lieusaint : un carton déplacé au garage emporte parfois ses mites avec lui.', 'Poudou99', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canaux_de_Carr%C3%A9_S%C3%A9nart_-_Canal_Sud_et_canal_central_Sud_-_IMG_0102.jpg'),
      },
      {
        nom: '« J’ai utilisé le congélateur » : Pontault-Combault, Roissy-en-Brie, Ozoir-la-Ferrière',
        texte: 'L’idée est bonne, la durée décide de tout. Un pull laissé une nuit au froid n’a pas reçu les deux semaines recommandées. Et pendant que le vêtement attend, le reste de la chambre n’est pas protégé. [Ozoir-la-Ferrière](/mites/ozoir-la-ferriere) compte 59,2 % de maisons, [Roissy-en-Brie](/mites/roissy-en-brie) 52,5 % et [Pontault-Combault](/mites/pontault-combault) 48,1 %. Notez ce que vous avez congelé, combien de temps et à quelle température : nous saurons ce qui peut être rangé et ce qui doit recommencer.',
        photo: photoVille('pontault-combault', 'avenue-platanes.jpg', 'Avenue sous une voûte de grands platanes, bordée de pelouses, à Pontault-Combault', 'Une **avenue de Pontault-Combault** : le froid est utile contre les mites des vêtements, à condition de lui laisser deux semaines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Caminha_-_Pontault-Combault_(FR77)_-_2023-08-10_-_1.jpg'),
      },
      {
        nom: '« J’ai fermé la porte et attendu » : Fontainebleau, Avon, Nemours, Montereau et les villages',
        texte: 'La mite des vêtements peut prendre jusqu’à deux ans pour boucler son cycle : le temps ne joue pas forcément pour vous. [Fontainebleau](/mites/fontainebleau) compte 686 résidences secondaires ou logements occasionnels, [Avon](/mites/avon) 249, [Nemours](/mites/nemours) 135 et [Montereau-Fault-Yonne](/mites/montereau-fault-yonne) 61 (Insee). Une chambre inoccupée pose la même question qu’une maison de week-end : qu’y a-t-on laissé en laine ou en denrées ? Dans la Brie et le Gâtinais, **nous nous déplaçons aussi dans les villages sans page dédiée**.',
        photo: photoVille('fontainebleau', 'mare-aux-evees.jpg', 'La mare aux Évées en forêt de Fontainebleau', 'La **mare aux Évées**, en forêt de Fontainebleau : dans une maison restée close, un lainage oublié se contrôle dès la réouverture.', 'Bruegel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mare_aux_Ev%C3%A9es.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre photos pour vérifier que vous combattez la bonne mite en Seine-et-Marne',
    intro: 'Un essai peut rater simplement parce qu’il visait l’autre insecte. Prenez une minute pour comparer. Si votre photo reste floue, envoyez-la quand même sur WhatsApp : l’identification est gratuite et vous évitera peut-être un second grand ménage.',
    items: [
      {
        nom: 'Aile claire, bout cuivré : laissez les pulls en paix',
        texte: 'C’est la **mite alimentaire**, même si elle s’est posée sur un rideau de la chambre. Laver les vêtements ne la concerne pas. Cherchez des graines, des farines grossières, des noix, du chocolat, des pâtes, du thé. L’adulte visible n’est que la fin de l’histoire : ses larves ont mangé avant lui, dans un aliment que votre premier tri a peut-être laissé passer.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si vous l’avez cherchée dans les vêtements, l’essai suivant commence en cuisine.' },
      },
      {
        nom: 'La même après un grand ménage : ancienne ou nouvelle ?',
        texte: 'Un insecte mort retrouvé derrière un appareil peut dater d’avant votre tri. Il ne prouve ni l’échec ni la réussite. Retirez-le, photographiez l’endroit et revenez voir. Ce qui compte, c’est une **larve de 12 à 14 mm**, blanc sale à rosée, ou des fils neufs dans une denrée ouverte depuis. Dans ce cas, l’élimination n’est pas terminée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : avant de refaire tout le ménage, demandez-vous si elle était déjà là.' },
      },
      {
        nom: 'Petit papillon doré : refermez le garde-manger',
        texte: 'La **mite des vêtements** mesure 7 à 10 mm et recherche l’obscurité. L’adulte ne se nourrit pas. Les larves, blanc crème, atteignent environ 1,3 cm et rongent les fibres animales. Un second tri des céréales n’apporterait rien. Décrochez les lainages un par un, puis regardez ce que l’on ne lave jamais : tapis, étole, chapeau, coussin de plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : son reflet doré désigne la penderie et les tapis, pas la réserve de farine.' },
      },
      {
        nom: 'Un nouveau trou : l’essai a laissé une larve',
        texte: 'Avant de conclure, comparez avec une ancienne photo si vous en avez une. Un dégât récent s’accompagne parfois de tubes ou de plaques de soie et de crottes de la teinte du tissu, près d’un col, d’un revers ou d’une couture. Des larves velues et leurs mues, sans soie, font penser à [l’anthrène](/blog/anthrenes-origine-traitement) : dans ce cas, le plan doit changer.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de mites sur un lainage** : un trou apparu après la lessive invite à contrôler un autre support.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un premier essai contre les mites échoue, même bien fait, dans une maison du 77',
    paras: [
      '**Il s’est arrêté à une porte.** On vide le placard de la cuisine, pas l’étagère de la buanderie. On trie la penderie, pas la malle des combles. En Seine-et-Marne, une résidence principale compte en moyenne 4,0 pièces et 37,2 % en ont cinq ou davantage (Insee). L’effort peut être sérieux et rester incomplet. Reprenez votre parcours sur une feuille : ce qui a été ouvert, ce qui ne l’a pas été. La seconde colonne est votre meilleure piste.',
      '**Il est arrivé après le départ des larves.** Une fois nourrie, la larve de mite alimentaire abandonne l’aliment et grimpe tisser son cocon, par exemple entre mur et plafond. Le paquet part à la poubelle, elle non. Quand l’adulte sort plus tard, on croit à une nouvelle invasion ou à un aliment neuf infesté. Il s’agit peut-être de la suite de la première. D’où l’intérêt d’un traitement qui va aussi dans les fentes et les angles.',
      '**Il a changé trop de choses à la fois.** Un même dimanche, on lave, on jette, on pulvérise et l’on déplace les meubles. Les papillons disparaissent quelques jours. Impossible, ensuite, de savoir ce qui a servi. Une démarche en ordre est plus facile à corriger : identifier, délimiter, retirer la source, traiter le support, surveiller. Si une étape manque, on la reprend sans recommencer les quatre autres.',
      '**Il a été jugé trop vite.** Le cycle de la mite alimentaire dure de 30 à 300 jours, parfois seulement 25 quand la chaleur est favorable ; celui de la mite des vêtements va d’un mois à deux ans. Une semaine calme n’est donc pas un verdict. À l’inverse, un papillon tardif ne prouve pas que tout est raté. Gardez un piège au même endroit et regardez surtout les denrées et les tissus.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites en Seine-et-Marne (77) : transformer vos essais en plan d’action',
    etapes: [
      { t: 'Vous racontez, nous écoutons', x: 'Téléphonez au **07 68 07 72 19** ou écrivez sur WhatsApp. Dites ce que vous avez jeté, lavé, congelé ou déplacé, même si vous pensez avoir mal fait. Joignez une photo de l’insecte ou du dégât et le nom de la commune. Le prix vous est donné avant la visite : **dès 120 € TTC pour une pièce**, sur devis gratuit au-delà ([comprendre le prix](/tarifs/mites)).' },
      { t: 'Nous repérons le maillon manquant', x: 'Sur place, le technicien compare votre récit et le logement. Les bocaux sains ne sont pas vidés pour rien. Il va droit vers ce qui n’a pas été vu : le dessous d’une tablette, le dos d’un meuble, le tapis sous le lit, la réserve du garage. La recherche s’arrête quand la source est trouvée et délimitée.' },
      { t: 'Nous complétons le travail', x: 'L’aspiration retire les cocons que l’éponge a contournés. La vapeur sèche traite les supports adaptés. Le froid s’organise pour les textiles sensibles, avec la bonne durée. Un insecticide professionnel peut être posé dans les fentes si besoin, sans contact avec les denrées, les vêtements ou la literie.' },
      { t: 'Nous fixons un moyen de juger', x: 'Vous repartez avec des repères simples : où regarder, quoi photographier, à quel endroit laisser le piège de surveillance. Vous recevez une attestation pour votre bailleur, votre syndic ou un contrôle d’hygiène. Le traitement est **garanti un an**, avec un autre passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites en Seine-et-Marne (77) : cinq essais ratés, cinq suites imaginées',
    cas: [
      { t: 'Trois sacs-poubelle et toujours des larves', x: 'Situation type dans une maison de Chelles. La cuisine a été vidée, bocaux compris, et des larves pâles montent encore au mur. Le technicien demande ce qui se mange sec en dehors de la cuisine. Réponse : un sac de graines pour oiseaux, dans l’entrée. Il est au bout de la piste. On l’évacue fermé, puis on traite les fentes où les larves se sont dispersées.' },
      { t: 'Le piège acheté pour l’autre mite', x: 'Imaginons un appartement de Torcy avec un piège destiné aux mites alimentaires, accroché dans une armoire. Il reste vide et l’on se croit tranquille. Pendant ce temps, un gilet se troue. L’exterminateur explique la confusion d’espèce, retire les lainages atteints et inspecte le tapis. Le piège n’était pas défectueux : il posait la mauvaise question.' },
      { t: 'La penderie propre et le tapis oublié', x: 'À Dammarie-les-Lys, supposons un dressing entièrement lavé. Un mois après, un pull montre une nouvelle zone rasée. Sous la commode, la bordure d’un tapis de laine porte des tubes de soie. On aspire les deux faces et le sol, on choisit la vapeur sèche ou un autre traitement selon la fibre, puis on contrôle la penderie sans tout relaver.' },
      { t: 'Le voyage entre la cuisine et le garage', x: 'Cas imaginé à Savigny-le-Temple : la semoule douteuse a été rangée au garage, puis rapportée après quelques jours froids. Voilà deux endroits à visiter. Le technicien suit le trajet du carton, isole la denrée et vérifie le bac du chien. Le devis couvre les deux zones, avec une explication pour chacune. Rien ne reprend sa place avant la fin.' },
      { t: 'La chambre close depuis des mois', x: 'Prenons une maison près de Nemours. Une chambre a été fermée dans l’espoir que les papillons disparaissent. À l’ouverture, une couverture de laine posée sur le lit est trouée. On ne la secoue pas dans le couloir. On l’emballe, on inspecte le tapis et le dessous du lit, puis le traitement vise les plinthes et les fentes concernées, jamais la literie.' },
    ],
  },
  quiPaie: {
    titre: 'Mites en Seine-et-Marne : vos essais comptent-ils quand il faut savoir qui paie ?',
    paras: [
      'Ils comptent comme éléments d’explication. Des photos avant et après, la liste des denrées retirées, la date d’un appel au gestionnaire : tout cela raconte l’origine du problème. Quand les mites viennent des provisions ou des textiles de l’occupant, celui-ci paie en général le traitement. Le département compte 61,1 % de ménages propriétaires et 37,1 % de locataires (Insee, 2023).',
      'Si les papillons vous attendaient à la remise des clés, ne lancez pas de grand nettoyage avant d’avoir prévenu le **propriétaire** par écrit. Vous effaceriez les cocons qui prouvent leur présence. L’article 6 de la loi du 6 juillet 1989 impose un logement remis sans infestation d’espèces nuisibles ou de parasites. Le même principe figure sur la page de service-public.fr consacrée au logement décent.',
      'Dans un immeuble, votre tri ne peut rien contre un local commun infesté. Signalez-le au **syndic** ou au bailleur social. Le coût d’une désinsectisation des parties communes peut ensuite figurer parmi les charges récupérables. Notre attestation sépare ce qui a été traité chez vous et ailleurs. L’article [location, copropriété et nuisibles : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) vous aide à préparer votre courrier.',
    ],
  },
  faq: [
    { q: 'J’ai tout nettoyé et les mites reviennent : ai-je mal travaillé ?', a: 'Pas forcément. Des cocons peuvent se trouver hors du placard et une denrée oubliée peut être gardée ailleurs. Dressez la liste de ce que vous avez ouvert, lavé et jeté. Les blancs de cette liste intéressent davantage le technicien que la propreté de vos étagères.' },
    { q: 'Dois-je cacher que j’ai utilisé une bombe insecticide ?', a: 'Non, dites-le dès l’appel, avec une photo de l’étiquette. Précisez la pièce, le jour et les surfaces touchées. Ne recommencez pas avant notre visite et n’en appliquez jamais sur des aliments, des vêtements ou un lit. Nous choisirons la suite du traitement en tenant compte de ce premier produit.' },
    { q: 'Quelles villes de Seine-et-Marne desservez-vous contre les mites ?', a: 'Toutes les communes du département, soit 507. Trente possèdent une page dédiée, de [Meaux](/mites/meaux) à [Nemours](/mites/nemours). Pour un village de la Brie ou du Gâtinais, il n’y a aucune démarche particulière : appelez, envoyez vos photos et donnez l’adresse.' },
    { q: 'Le prix baisse-t-il si j’ai déjà trié et lavé mes affaires ?', a: 'Le prix de départ reste de **120 € TTC pour une pièce**. Votre travail peut en revanche éviter de fouiller un endroit déjà contrôlé et rendre le devis plus précis quand il y a plusieurs pièces. Il vous est remis gratuitement, avant l’intervention.' },
    { q: 'Vaut-il mieux tout jeter ou tout congeler dans la cuisine ?', a: 'Ni l’un ni l’autre. Un aliment qui contient des larves ou des fils se jette, dans un sac bien fermé. Un petit sac de graines simplement suspect peut passer quatre jours à −18 °C. Les denrées saines rejoignent des récipients hermétiques. Le froid ne traite pas les cocons cachés dans le meuble.' },
    { q: 'J’ai congelé mon pull trois jours : puis-je le remettre dans l’armoire ?', a: 'Pas encore. Pour un textile emballé, English Heritage recommande au moins deux semaines entre −18 et −20 °C. Reprenez la durée complète dans un sac étanche. Laissez aussi le temps d’inspecter l’armoire, sinon le vêtement retrouvera la cause du problème.' },
    { q: 'Mon piège est plein de papillons : est-ce bon signe ?', a: 'C’est un signe d’activité, rien de plus. Il attrape les mâles et laisse les femelles, les œufs et les larves. Gardez la plaque, inscrivez la date, puis recherchez une denrée ou un textile atteint. Après le traitement, des captures qui diminuent seront plus intéressantes à lire.' },
    { q: 'Mon piège reste vide : suis-je débarrassé des mites ?', a: 'Pas nécessairement. Il peut viser l’autre espèce ou être placé trop loin. Des femelles et des larves peuvent aussi être présentes sans être prises. Vérifiez les coutures des lainages et l’intérieur des paquets avant de vous réjouir. Un piège vide ne vaut pas une inspection.' },
    { q: 'Lavande, cèdre, sachets parfumés : quel remède de placard fonctionne ?', a: 'Aucun ne retire une larve installée dans une farine ou un tapis. Pour le cèdre, l’université du Kentucky parle d’une efficacité rare. Un parfum agréable peut même donner l’impression que le problème est réglé. Cherchez la source, puis choisissez un traitement adapté au support.' },
    { q: 'Puis-je terminer la boîte de boules antimites de mes parents ?', a: 'Non, mettez-la de côté et lisez sa composition. Les anciennes boules peuvent contenir du paradichlorobenzène, un composé interdit comme biocide dans l’Union européenne depuis 2008. Refermez la boîte et n’en posez ni dans une penderie ni dans un coffre à couvertures. Pour des lainages déjà atteints, le bon traitement passe par le lavage, le nettoyage à sec, la vapeur ou le froid.' },
    { q: 'Le ménage de la cuisine doit-il recommencer juste avant votre arrivée ?', a: 'Inutile. Nous préférons voir les traces en place. Dégagez l’accès, gardez les emballages douteux fermés et préparez une table propre. Si vous avez déjà nettoyé, pas de regret : montrez-nous vos photos et indiquez où se trouvaient les larves.' },
    { q: 'J’ai mis les cartons au garage : faut-il les rentrer pour la visite ?', a: 'Non, laissez-les où ils sont. Chaque déplacement peut disperser les larves et brouiller la recherche. Fermez-les sans les secouer et tenez-les loin des croquettes et des lainages sains. Le technicien ira les examiner sur place, puis décidera ce qui peut revenir dans la maison.' },
    { q: 'Une chambre fermée tout l’hiver se débarrasse-t-elle seule de ses mites ?', a: 'Il ne faut pas compter dessus. Le cycle de la mite des vêtements peut durer jusqu’à deux ans. Une couverture laissée dans le calme reste une nourriture possible. Ouvrez la pièce avec un sac propre à portée de main et contrôlez les textiles avant d’y faire dormir quelqu’un.' },
    { q: 'La forêt de Fontainebleau explique-t-elle mes pulls troués ?', a: 'Rien ne permet de l’affirmer. Les larves mangent de la laine ou d’autres matières animales, pas les arbres. Une piste existe plus près de vous si un **nid d’oiseau abandonné** se trouve dans la toiture : il peut contenir des plumes. S’il est encore occupé, attendez le départ de ses habitants.' },
    { q: 'Je vis à Meaux, mon fils à Melun : avons-nous pu nous transmettre des mites ?', a: 'C’est possible si un paquet, un tapis ou un vêtement atteint est passé d’un logement à l’autre. Ne concluez pas pour autant à une origine unique. Comparez l’espèce, la date et les objets échangés. Chacun peut avoir son foyer, et chaque logement demande alors son propre contrôle.' },
    { q: 'Le propriétaire me reproche d’avoir laissé faire : que lui répondre ?', a: 'Restez factuel. Donnez la date du premier signe, les photos et les gestes accomplis. Une attestation peut préciser l’espèce et les zones atteintes, sans trancher seule la question du paiement. Si les mites étaient là à l’entrée, joignez tout ce qui le montre à votre courrier.' },
    { q: 'Je m’occupe de plusieurs meublés à Montévrain et à Bussy : comment éviter les essais désordonnés ?', a: 'Donnez une consigne unique aux personnes qui entretiennent les lieux : photographier, isoler, écrire, ne rien pulvériser. Transmettez-nous ensuite les logements concernés, le type de trace et les créneaux libres. Chaque adresse peut avoir son devis et son attestation.' },
    { q: 'Peut-on reprendre une location de vacances juste après le traitement ?', a: 'Le technicien vous indique le délai adapté à la méthode employée et aux surfaces traitées. Prévenez-nous de la prochaine arrivée avant de choisir le créneau. Aspiration et vapeur sèche peuvent être privilégiées si le support le permet. Vérifiez également les couvertures gardées en réserve.' },
    { q: 'Mes boutons viennent-ils des mites que je n’arrive pas à éliminer ?', a: 'Non, ni la mite alimentaire ni celle des vêtements ne pique. Cette dernière peut causer une réaction allergique chez certaines personnes. Pour des lésions au réveil, consultez un médecin et nos pages [punaises de lit en Seine-et-Marne](/punaises-de-lit/seine-et-marne) et [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'Après votre passage, comment ne pas refaire les mêmes erreurs ?', a: 'Choisissez deux gestes et tenez-les : une boîte hermétique pour toute denrée ouverte, un nettoyage avant de ranger un lainage. Placez le piège de contrôle là où le technicien l’a prévu, sans le déplacer. Si un signe réapparaît, faites une photo avant de tout sortir.' },
    { q: 'Mon logement est à la limite du 77 : qui s’en occupe ?', a: 'La même équipe. Vous trouverez une page pour la [Seine-Saint-Denis](/mites/seine-saint-denis), le [Val-de-Marne](/mites/val-de-marne), l’[Essonne](/mites/essonne) et le [Val-d’Oise](/mites/val-d-oise). Au-delà de l’Île-de-France, appelez avant toute chose pour savoir si nous pouvons venir.' },
  ],
  faqComplete: true,
  sources: [INSEE, COMMUNES, GEO_77, WIKI_77, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites en Seine-et-Marne (77) : 7 rappels avant un nouvel essai',
      points: [
        '**Jeter** retire un aliment ; les cocons du plafond restent à traiter.',
        '**Laver** protège un vêtement ; le tapis et l’armoire attendent leur tour.',
        '**Piéger** renseigne sur les mâles, pas sur la fin de l’infestation.',
        '**Congeler** demande une durée précise : quatre jours pour un petit sac de graines, deux semaines au moins pour un textile.',
        '**Déplacer** un carton suspect peut créer une deuxième adresse.',
        '**Confier le traitement** : dès 120 € TTC pour une pièce, devis gratuit pour davantage.',
        '**Rester couvert** : garantie d’un an, attestation remise après l’intervention.',
      ],
    },
    barometre: 'Les parts de maisons et d’appartements, les emménagements et les logements occasionnels viennent de l’Insee ; aucun de ces chiffres ne compte des mites. Les durées de cycle et de congélation sont tirées des références scientifiques et patrimoniales données plus bas. Côté penderie, complétez avec [l’origine et le traitement des mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant d’acheter un deuxième produit, vérifiez le nom de l’insecte avec [nos photos comparatives](/identifier-nuisible). Une bestiole qui court la nuit près de l’évier peut vous conduire vers la page [cafards en Seine-et-Marne](/cafards/seine-et-marne).',
    methodes: {
      titre: 'Élimination des mites : cinq gestes que vous connaissez, repris avec d’autres moyens',
      intro: 'Trier, aspirer, chauffer, refroidir, traiter : les mots sont familiers. La différence tient à l’endroit choisi, à la durée et à l’ordre dans lequel les opérations se suivent.',
      items: [
        { t: 'Trier avec une limite', x: 'Le professionnel ne vide pas toute la maison. Il part de la trace la plus sûre et ouvre ce qui l’entoure, jusqu’à rencontrer des contenants et des lainages sains.' },
        { t: 'Aspirer ce qui ne se voit pas', x: 'Trous de taquets, glissières, dessous de tablettes, lisières de moquette : un accessoire étroit suit les creux. Le déchet collecté quitte la maison dans un sac fermé.' },
        { t: 'Chauffer le bon support', x: 'La vapeur sèche convient à certains meubles, tapis et tissus d’ameublement. On vérifie d’abord la colle, la teinture et la fibre. Elle ne laisse aucun produit derrière elle, donc aucune protection durable non plus.' },
        { t: 'Refroidir assez longtemps', x: 'Le textile fragile est placé dans un emballage étanche. Deux semaines entre −18 et −20 °C constituent un minimum. Une étiquette avec la date de départ évite de sortir le lot trop tôt.' },
        { t: 'Appliquer un produit avec précision', x: 'Le technicien Certibiocide réserve l’insecticide aux fentes et aux plinthes qui le justifient. Il n’est pas question de couvrir une penderie, un matelas ou des provisions.' },
      ],
    },
    pourquoi: {
      titre: 'Quand passer la main à une société de désinsectisation en Seine-et-Marne ?',
      items: [
        { t: 'Quand le même essai se répète', x: 'Un troisième tri identique donnera probablement la même réponse. Un regard extérieur commence par ce que vous n’avez plus l’idée d’ouvrir.' },
        { t: 'Quand l’espèce reste incertaine', x: 'L’identification sur photo est gratuite. Elle évite de consacrer un week-end à la mauvaise pièce.' },
        { t: 'Quand un objet a de la valeur', x: 'Tapis ancien, étole ou couverture de famille : mieux vaut choisir la méthode avant de laver, chauffer ou découper.' },
        { t: 'Quand plusieurs zones sont touchées', x: 'La cuisine et l’annexe, la chambre et les combles se traitent dans un ordre défini, sur un seul devis.' },
        { t: 'Quand vos journées sont prises', x: 'Un rendez-vous le soir ou le week-end est possible, sans majoration. Une voiture banalisée peut être demandée.' },
        { t: 'Quand il faut un écrit', x: 'Bailleur, syndic ou contrôle d’hygiène : l’attestation précise ce qui a été constaté et traité.' },
      ],
    },
    attente: {
      titre: 'Entre votre dernier essai et notre visite en Seine-et-Marne : cinq oui, cinq non',
      faire: [
        'Écrire **ce qui a été fait**, dans l’ordre et avec les dates.',
        'Conserver **le piège** et les emballages des produits utilisés.',
        'Sortir du logement **les aliments infestés**, dans un sac noué.',
        'Mettre **les lainages troués** à part, sous emballage clos.',
        'Garder **un accès dégagé** au meuble que vous soupçonnez.',
      ],
      eviter: [
        'Relancer **un grand ménage** le matin du rendez-vous.',
        'Mélanger **plusieurs produits** pour essayer d’aller plus vite.',
        'Vaporiser **un insecticide** près d’un aliment, d’un lit ou d’un vêtement.',
        'Remonter **un carton du garage** dans une chambre saine.',
        'Donner **un pull ou un tapis** dont vous n’avez pas vérifié l’envers.',
      ],
      note: 'Votre dernier essai concernait la cuisine ? Relisez [d’où viennent les mites alimentaires](/blog/mites-alimentaires-cuisine) et cochez les denrées auxquelles vous n’aviez pas pensé. Cette liste nous servira.',
    },
    tarifsIntro: 'Après plusieurs achats sans résultat, on veut connaître le montant avant de s’engager. En Seine-et-Marne, le traitement d’une cuisine ou d’une penderie commence à 120 € TTC. Une maison, une dépendance ou un local professionnel reçoit un devis gratuit, établi à partir de vos photos et de ce que vous avez déjà contrôlé.',
    garantie: {
      titre: 'Une garantie d’un an dans le 77 : vous n’êtes plus seul face au prochain papillon',
      paras: [
        'C’est la grande différence avec un essai de plus. Après notre intervention, vous disposez d’**un an de garantie**. Si vous apercevez un adulte, prenez-le en photo et regardez le piège de contrôle. Il peut s’agir d’un insecte sorti d’un cocon ancien. Inutile de reprendre aussitôt les sacs-poubelle.',
        'Si une larve se montre, si une denrée neuve se couvre de fils ou si un lainage se troue, appelez. Nous repartons de l’attestation et de l’endroit traité, puis nous revenons si besoin. Personne ne vous demandera de prouver que votre ménage était parfait : notre travail consiste à retrouver ce qui a survécu.',
      ],
    },
    pros: {
      titre: 'Professionnels de Seine-et-Marne : remplacer les mesures improvisées par une procédure contre les mites',
      intro: 'Dans une équipe, chacun peut avoir son remède : l’un jette, l’autre pulvérise, un troisième déplace les cartons. Nos [prestations aux professionnels](/professionnels) donnent à tous la même marche à suivre, sur devis.',
      items: [
        { t: 'Hôtels et hébergements touristiques', x: 'Le département recense 130 hôtels et 15 304 chambres au 1er janvier 2026 (Insee). Une couverture suspecte est isolée, son lot est identifié et la réserve est inspectée. Changer seulement la parure de la chambre laisserait la question entière.' },
        { t: 'Boulangeries, restaurants et épiceries', x: 'Bloquez le lot, notez son emplacement, prévenez une seule personne responsable. Le règlement (CE) n° 852/2004 encadre l’hygiène alimentaire. Nous traitons les supports et les fentes, jamais les denrées, et remettons une attestation.' },
        { t: 'Entrepôts et boutiques textiles', x: 'Écarter un article troué ne dit rien du reste de l’arrivage. Le contrôle suit le carton, la palette et le rayon, puis le sol sous les portants. Les pièces saines regagnent ensuite un espace vérifié.' },
        { t: 'Gîtes, meublés et résidences', x: 'Entre deux séjours, une consigne de cinq lignes suffit au personnel : regarder les denrées laissées, soulever les plaids, photographier, isoler, appeler. Le traitement se cale sur les disponibilités du logement.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les mites en Seine-et-Marne : cinq bons réflexes à la place des remèdes de dernière minute',
      items: [
        { t: 'Fermer plutôt que parfumer', x: 'Un récipient hermétique isole une denrée mieux qu’un sachet odorant posé à côté. Commencez par les farines, les noix et les croquettes.' },
        { t: 'Nettoyer plutôt que cacher', x: 'La transpiration attire la mite des vêtements. Lavez un lainage porté avant de le glisser dans une housse, même s’il vous semble propre.' },
        { t: 'Regarder plutôt que supposer', x: 'Soulevez le tapis, dépliez l’étole, ouvrez la boîte de thé. Une minute d’observation vaut mieux qu’un placard traité par habitude.' },
        { t: 'Alléger plutôt qu’empiler', x: 'Au garage ou dans les combles, gardez les textiles utiles et retirez les denrées oubliées. Un nid vide s’enlève en dehors de la période de nidification.' },
        { t: 'Noter plutôt que recommencer', x: 'Une date sur le bocal, une autre sur la housse : vous saurez ce qui a été contrôlé. Le ménage suivant commencera là où le précédent s’est arrêté.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites en Seine-et-Marne (77) : cessez les essais, protégez ce qui peut l’être',
      paras: [
        'Certaines situations ne supportent pas une nouvelle tentative : une réserve de boulangerie atteinte, des larves dans l’alimentation d’un bébé, un tapis précieux qui se dégrade, un logement attendu par ses prochains occupants. Pour une **urgence**, composez le **07 68 07 72 19**, sept jours sur sept, soirs et week-ends compris, au même tarif.',
        'Expliquez en une phrase ce qui a été fait, puis arrêtez-vous là. Notre **exterminateur de mites** vous dira ce qu’il faut isoler et ce qu’il ne faut plus toucher. Dans l’**urgence**, la meilleure aide consiste à garder les traces visibles : elles permettent de choisir le traitement au lieu de deviner.',
      ],
    },
    mairieNote: 'Pour des mites dans un logement de Seine-et-Marne, la **mairie** ne remplace ni l’entreprise ni le propriétaire. Adressez-vous au bailleur ou au syndic si l’origine dépasse vos affaires. Le service d’hygiène communal devient un bon interlocuteur devant un logement insalubre, ou laissé à l’abandon, qui entretient des insectes chez les voisins.',
  },
}

export default fiche
