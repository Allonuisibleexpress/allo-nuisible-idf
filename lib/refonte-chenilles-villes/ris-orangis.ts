// Chenilles processionnaires à Ris-Orangis : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (91130 : 31 189 habitants, 8,36 km², 3 730 hab/km²), Insee RP 2023 (dossier complet 91521),
// dossier maquettes/outils/derat-blocs/dossiers/ris-orangis.txt (extrait Wikipédia : réunion de Ris dans la vallée et d’Orangis sur le
// plateau en 1793, versant ouest de la vallée, pente vers la Seine, lac des Docks de Ris réaménagé en 2013, pièces d’eau de l’Aunette, du
// parc de Fromont et de l’Orme Pomponne, ru de l’Écoute-s’il-Pleut, aqueducs de la Vanne et du Loing, Institut royal horticole de
// Fromont, gares de Ris-Orangis, Grand Bourg et Orangis - Bois de l’Épine, station T12 Bois de Saint-Eutrope, quartiers, Bois du Kiosque
// et Bois du Temple, occupation des sols 2017), OpenStreetMap via la fiche (parcs de Trousseau, de la Theuillerie, de la Cité des
// Oiseaux, Fromont, lac des Docks), IGN BD Forêt V2 (0 ha), photos (voie verte de l’aqueduc, parc de l’hôtel de ville, promenade en bois
// sur la Seine, grille du château d’Orangis, chemin de l’Écorne-Bœuf).
// Écartés : établissement de soins du château de la vallée, longueur de berge (seulement dans le texte de notre page dératisation),
// essences des parcs et des bois (absentes du dossier), établissements scolaires nommés, marché intercommunal de dératisation.
// Commune limitrophe avec page chenilles : Évry-Courcouronnes.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91521', 'Ris-Orangis')
const WIKI_RIS = wiki('Ris-Orangis', 'relief, hydrographie, quartiers, transports, occupation des sols')
const INSEE_RIS = { label: 'Insee, dossier complet, Ris-Orangis (91521) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91521' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Ris en bas, au bord de la Seine ; Orangis en haut, sur le plateau ; entre les deux, un coteau, des résidences des Trente Glorieuses et une voie verte posée le long d’un aqueduc. À Ris-Orangis, les chenilles processionnaires se cherchent arbre par arbre, sur le trajet de l’école comme au pied des immeubles. Vous nous montrez l’arbre, nous retirons les nids et protégeons le tronc.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Ris-Orangis (91130) : deux villages, un coteau, une seule équipe',
    paras: [
      'La commune est née en **1793** du mariage de Ris, village de vallée, et d’Orangis, village du plateau. Plus de deux siècles après, le relief se lit encore : la pente reste douce autour de la nationale 7, puis elle s’accentue en direction du fleuve. **31 189 Rissois** (Insee) vivent sur ce versant, entre grands ensembles, lotissements et anciens domaines de château. Wikipédia note qu’en 2017, **29,92 %** du sol appartenait encore aux champs, aux bois et aux milieux voisins.',
      'Que dit l’inventaire forestier ? Que Ris-Orangis n’a **aucune forêt de pins** : la BD Forêt de l’IGN n’en recense pas. Conclusion pratique, le pin colonisé d’ici est un arbre planté : au centre d’une pelouse, à l’angle d’un parking, contre un pignon. Le Département de la santé des forêts décrit justement des femelles attirées par les sujets isolés, qu’elles distinguent mieux. Quant à la processionnaire du chêne, elle suppose un chêne, et rien d’autre ne la nourrit.',
      'Notre **société de lutte contre les chenilles processionnaires** part de **Saint-Maurice** (94) et travaille à Ris-Orangis en semaine, le soir, le samedi et le dimanche. Le **traitement** d’un nid accessible commence à **89 € TTC**. Vous trouverez l’ensemble de la prestation sur la page [chenilles processionnaires, notre service](/services/chenilles-processionnaires). Une précision utile en été : si l’activité vient d’insectes qui volent autour d’un trou dans l’arbre, consultez plutôt la page [guêpes à Ris-Orangis](/destruction-nid-guepes/ris-orangis).',
    ],
  },
  chiffres: [
    { valeur: '7 519', texte: 'Rissois ont moins de 15 ans, soit 24,1 % de la population (Insee, 2023). Ce sont eux qui ramassent, qui s’assoient par terre et qui s’approchent d’une file de chenilles : le premier traitement, c’est de leur apprendre à ne pas toucher.', source: INSEE_RIS },
    { valeur: '52,4 %', texte: 'des résidences principales datent de 1946 à 1970 (Insee, 2023, logements achevés avant 2021). L’Insee ne dit rien des plantations de cette époque ; un arbre du même âge que l’immeuble aurait aujourd’hui plus d’un demi-siècle, donc une belle hauteur.', source: INSEE_RIS },
    { valeur: '8 heures', texte: 'le délai dans lequel la peau réagit après un contact avec les poils, selon Santé.fr. Une plaque qui apparaît le soir peut donc venir de la récréation du matin ou du raccourci pris à midi.', source: SANTE_FR },
    { valeur: '5 à 6 km', texte: 'la distance que l’espèce du pin peut gagner depuis son lieu de naissance en terrain ouvert, d’après Wikipédia. Le nid d’une pelouse du plateau a pu commencer sur l’autre rive de la Seine.', source: WIKI_PIN },
  ],
  quartiers: {
    titre: 'De l’aqueduc à la Seine : où observer les arbres à Ris-Orangis avant l’arrivée des chenilles processionnaires',
    intro: 'Nous avons suivi la pente, du plateau vers l’eau, en retenant cinq endroits que l’on traverse à pied. Pour chacun, un conseil d’observation. Citer un lieu ne veut pas dire qu’il abrite des nids : sans photo ni visite, personne ne peut l’affirmer.',
    zones: [
      {
        nom: 'La voie verte de l’aqueduc de la Vanne',
        texte: 'Les **aqueducs de la Vanne et du Loing** traversent le sud-ouest de la commune du sud au nord, en route vers un réservoir parisien. À côté, une bande de terre battue file entre deux talus touffus. Pour un joggeur, un cycliste ou un enfant à trottinette, c’est un couloir : on y passe vite, et l’on frôle la végétation. D’avril à juillet, levez les yeux sur les troncs des chênes, s’il y en a le long de votre parcours, et restez au centre du chemin. Une procession au sol se contourne à pied, vélo à la main, sans rouler dessus.',
        photo: photoVille('ris-orangis', 'voie-verte-vanne.jpg', 'Voie verte de terre battue entre des talus couverts de végétation dense, le long de l’aqueduc de la Vanne à Ris-Orangis', 'La **voie verte de l’aqueduc**, bordée de verdure des deux côtés : au printemps, on roule au milieu et l’on ne pose pas son vélo contre un tronc.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Verte_Aqueduc_Vanne_-_Ris-Orangis_(FR91)_-_2024-05-18_-_1.jpg'),
      },
      {
        nom: 'Le château d’Orangis, le Plateau et le Moulin à Vent',
        texte: 'Derrière sa grille ouvragée, le **château d’Orangis** garde le souvenir du village d’en haut. Autour, le décor a changé : grands ensembles du **Plateau** et du **Moulin à Vent**, **Domaine de l’Aunette** et sa pièce d’eau, **Ferme du Temple**. Sur ce plateau dégagé, une cime de conifère se remarque de loin, y compris par un papillon. Dans une résidence, faites le tour des bâtiments en décembre : la boule de soie est tournée vers le soleil, elle se voit donc mieux depuis la façade sud que depuis l’entrée.',
        photo: photoVille('ris-orangis', 'chateau-orangis.jpg', 'Grille ouvragée encadrée de deux piliers maçonnés devant la façade claire du château d’Orangis, à Ris-Orangis', 'La **grille du château d’Orangis** : dans les propriétés closes du plateau, seul l’occupant peut inspecter les arbres que la rue ne montre pas.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_Chateau_Orangis.JPG'),
      },
      {
        nom: 'Le parc de l’hôtel de ville et le centre',
        texte: 'Un massif de fleurs, une pièce d’eau, un petit obélisque et des **saules pleureurs** : le parc de la mairie se prête à la pause du midi. Bonne nouvelle, le saule n’intéresse aucune des deux processionnaires. Restent les autres arbres, à identifier un par un. OpenStreetMap signale aussi les parcs de la **Theuillerie** et de la **Cité des Oiseaux**. Dans tous ces jardins publics, votre rôle s’arrête à l’observation : un nid présumé se photographie de loin et se déclare à la mairie, qui décide du traitement.',
        photo: photoVille('ris-orangis', 'parc-obelisque.jpg', 'La pelouse du parc de l’hôtel de ville de Ris-Orangis, un massif fleuri et l’obélisque entre les saules', 'Le **parc de l’hôtel de ville** : les saules n’hébergent pas de processionnaires, les conifères et les chênes d’un parc sont les seuls à contrôler.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Ris-Orangis_IMG_5364.jpg'),
      },
      {
        nom: 'Grand Bourg et le chemin de l’Écorne-Bœuf',
        texte: 'Au sud-est, le secteur pavillonnaire de **Grand Bourg** se partage entre Ris-Orangis et Évry, et la rue de l’**Écorne-Bœuf** sert de limite. Un mur de meulière couvert de mousse, une palissade, des jardins derrière : l’arbre dépasse, son pied reste invisible. Quand des chenilles tombent côté rue, il faut retrouver la bonne adresse, et parfois la bonne commune. Notez le numéro le plus proche et la face du mur. Une fois le propriétaire connu, notre traitement peut s’organiser chez lui, avec son accord.',
        photo: photoVille('ris-orangis', 'ecorne-boeuf.jpg', 'Chemin de l’Écorne-Bœuf entre un haut mur de meulière couvert de mousse et une palissade de bois, à Ris-Orangis', 'Le **chemin de l’Écorne-Bœuf** et son long mur : un arbre qui déborde sur la rue appartient à la parcelle où il est planté, pas au trottoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Écorne_Bœuf_-_Ris-Orangis_(FR91)_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Les Docks de Ris, Fromont et la rive',
        texte: 'En bas du coteau, on marche sur une promenade de bois posée au-dessus de la Seine. Tout près s’étend le **lac des Docks**, ancienne réserve d’eau contre l’incendie de la zone industrielle, réaménagée en 2013. Non loin, le parc de **Fromont** a accueilli autrefois un Institut royal horticole : on plantait ici par métier. Si vous achetez dans un immeuble récent, un point à vérifier dès la livraison : quelles essences le promoteur a-t-il choisies ? Un jeune pin se surveille facilement et se traite à portée de main.',
        photo: photoVille('ris-orangis', 'seine-berge.jpg', 'Un chemin de bois longeant la Seine à Ris-Orangis, entre une haie et l’eau', 'La **promenade de bois sur la Seine** : pas de terre meuble sous les planches, donc aucun intérêt pour une procession qui veut s’enfouir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fleuve_Seine_-_Ris-Orangis_%28FR91%29_-_2023-10-21_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Au sol, en l’air, sur l’écorce : quatre images pour identifier les chenilles processionnaires à Ris-Orangis',
    intro: 'Une chenille poilue n’est pas forcément une processionnaire. Trois indices la trahissent : elle vit en groupe, elle tisse de la soie, elle avance en file. Le reste se joue sur l’arbre. Si votre insecte ne correspond à aucune image, essayez notre outil pour [reconnaître un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'Sur le bitume ou dans l’herbe : l’espèce du pin en marche',
        texte: 'La colonne part du tronc et traverse ce qui se présente, allée, cour ou trottoir, jusqu’à un sol chaud et meuble. Les chenilles s’y enfouissent à quelques centimètres et s’y transforment. Certaines patientent sous terre un an de plus, précise le Département de la santé des forêts, ce qui explique des papillons là où l’on croyait l’affaire close. Inutile de jouer du bâton pour rompre la file : vous ne feriez que remuer les poils.',
        photo: { ...PH_PROCESSION, legende: 'Des **chenilles du pin en déplacement** : sur un chemin d’école de Ris-Orangis, on arrête le groupe, on recule et l’on change de trottoir.' },
      },
      {
        nom: 'Dans la cime : le cocon d’hiver du pin',
        texte: 'Imaginez une barbe à papa accrochée à la pointe d’une branche. Elle apparaît avec les premiers froids de novembre et abrite toute une colonie ; à l’éclosion, celle-ci comptait en moyenne 200 individus, selon le ministère de l’Agriculture. De loin, un sac plastique pris dans un arbre fait illusion. Le zoom d’un téléphone lève le doute : la soie enveloppe le rameau lui-même, alors qu’un sac s’y accroche et bat au vent.',
        photo: { ...PH_NID_PIN, legende: 'Un **cocon de soie au bout d’un rameau** : sur le plateau d’Orangis, un conifère isolé se vérifie au zoom, sans quitter le chemin.' },
      },
      {
        nom: 'Contre le tronc : la plaque du chêne',
        texte: 'Le nid du chêne n’a rien de spectaculaire. C’est une croûte de soie plaquée sur le tronc ou sur une grosse branche, d’une couleur proche de celle du bois. Les chenilles peuvent atteindre 50 mm, d’après l’ARS Île-de-France. En juin, elles se changent en chrysalide à l’intérieur même du nid. Un nid silencieux n’est donc pas un nid vide, et un nid vide garde ses poils. Dans les deux cas, on ne gratte pas.',
        photo: { ...PH_CHENE_NID, legende: 'Une **plaque de soie et ses chenilles** sur un chêne : dans une résidence rissoise, elle passe pour une tache d’écorce tant qu’on ne s’approche pas.' },
      },
      {
        nom: 'De bas en haut : les rangs serrés du chêne',
        texte: 'Les chenilles du chêne circulent sur l’écorce par rangs de plusieurs individus et ne descendent pas s’enterrer. Elles sont gris argenté au dernier stade, selon Wikipédia, avec des touffes de poils microscopiques d’environ 200 microns. Impossible de les voir flotter. Si plusieurs personnes se grattent après avoir partagé le même banc, regardez au-dessus et autour, puis changez de place.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles en rangs sur un tronc de chêne** : le long d’une voie verte, on ne s’adosse pas pour relacer sa chaussure.' },
      },
    ],
  },
  local: {
    titre: 'Sur le chemin de l’école, du RER ou du parc : Ris-Orangis au quotidien pendant la saison des processionnaires',
    paras: [
      '**Trois gares** du RER D desservent la ville : Ris-Orangis dans la vallée, Grand Bourg au sud-est, Orangis - Bois de l’Épine sur le plateau. Le tramway T12 ajoute un arrêt près de la forêt régionale de **Saint-Eutrope**. Cela fait des trajets à pied matin et soir, et des arbres sur le parcours. Le matin, on regarde son téléphone ; de janvier à juillet, regardez aussi le sol devant vous et les troncs à côté du banc.',
      'Aux **enfants**, une phrase suffit : « on regarde, on ne touche pas, on prévient un adulte ». Expliquez que la chenille ne pique pas, que ce sont ses poils qui se plantent dans la peau, et qu’ils sont trop fins pour être vus. En cas de contact, Santé.fr conseille une douche en rinçant bien les cheveux et une machine immédiate pour les habits. Un œil rouge et douloureux dans les heures qui suivent réclame un avis médical : la conjonctivite peut apparaître entre une et quatre heures après.',
      'Le **potager** mérite aussi un mot, dans les pavillons de Grand Bourg par exemple. Le dépliant de l’ARS Île-de-France demande de laver les fruits et les légumes cueillis près d’un arbre infesté. Si une procession s’est enterrée dans une plate-bande, ne bêchez pas à cet endroit cette année-là : les poils restent aussi dans les zones d’enfouissement. Plantez un piquet pour vous en souvenir à l’automne, quand plus rien ne signalera la zone.',
      'Vous promenez un **chien** au bord du lac des Docks ou sur la voie verte ? À partir de janvier, tenez l’animal près de vous chaque fois qu’un pin borde le chemin. Le danger se concentre sur la gueule : langue atteinte, bave, vomissements, gêne respiratoire. Santé.fr décrit aussi des troubles digestifs après ingestion chez l’humain. Pour l’animal, le vétérinaire est la seule adresse, et l’on y va sans attendre d’autres signes.',
    ],
  },
  intervention: {
    titre: 'Comment se déroule un traitement contre les chenilles processionnaires à Ris-Orangis (91130)',
    etapes: [
      { t: 'L’enquête sur l’arbre', x: 'Tout commence par vos images et trois réponses : où se trouve l’arbre, à qui appartient-il, peut-on s’en approcher à pied ? Un talus ou une cour intérieure changent le matériel à prévoir. Notre prix suit : à partir de **89 € TTC** pour un nid que l’on atteint sans matériel de hauteur.' },
      { t: 'Le choix du matériel', x: 'La **perche télescopique**, à **149 € TTC**, évite de monter dans l’arbre et suffit pour une bonne partie des conifères de jardin. Au-delà, nacelle et devis gratuit. Pour un chêne, la perche sert peu si la plaque est à hauteur d’épaules : là, ce sont la combinaison et le masque qui comptent.' },
      { t: 'Le retrait des nids', x: 'Le technicien isole l’endroit, détache la soie avec la branche ou depuis l’écorce, enferme le tout et le détruit de manière sécurisée. Il recherche ensuite les nids plus petits, faciles à manquer dans l’ombre. Le moment idéal du traitement : l’hiver pour le pin, le printemps ou l’été pour le chêne.' },
      { t: 'La barrière et le calendrier', x: 'Un **écopiège** peut rester autour du tronc jusqu’à la fin des descentes. Vous recevez des conseils datés pour la suite : pièges à phéromones, nichoirs, contrôle de décembre. La garantie du traitement est d’**un an** ; une attestation est remise au syndic ou au bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Ris-Orangis (91130) : cinq cas types, du plateau à la vallée',
    cas: [
      { t: 'Cas type n° 1 : le pin au milieu d’une pelouse de copropriété', x: 'Trois bâtiments, un seul conifère, et des nids à dix mètres. Personne ne sait qui doit appeler. La réponse : le conseil syndical alerte le syndic, qui nous transmet les photos. Le devis précise la hauteur et la méthode ; les résidents sont prévenus de garder leurs fenêtres closes pendant l’échenillage.' },
      { t: 'Cas type n° 2 : l’arbre penché au-dessus d’un mur', x: 'Des chenilles tombent sur le trottoir, l’arbre pousse derrière la meulière. Le passant n’a rien à commander, mais il peut glisser un mot dans la boîte aux lettres et avertir la mairie. Dès que le propriétaire nous contacte, le retrait se fait depuis son jardin.' },
      { t: 'Cas type n° 3 : la cour d’un établissement privé', x: 'La direction découvre un nid la veille d’une sortie. On condamne le secteur avec des barrières, on déplace la récréation, on consigne le ballon resté dessous. Le traitement se cale hors présence des enfants, et l’attestation est conservée par le gestionnaire.' },
      { t: 'Cas type n° 4 : un chêne au bout d’un jardin en pente', x: 'Sur le coteau, le pied de l’arbre est deux mètres plus bas que la terrasse : la plaque de soie se retrouve à hauteur des chaises. Tant que l’arbre n’est pas traité, on n’utilise plus la terrasse les jours de vent. L’exterminateur travaille depuis le bas, sol stable et accès dégagé.' },
      { t: 'Cas type n° 5 : un achat récent aux Docks de Ris', x: 'Le jardin de rez-de-chaussée compte deux jeunes pins de deux mètres. Premier nid, gros comme un pamplemousse. C’est le cas le plus simple : nid accessible, prix de départ, et une discussion sur le choix de garder ou non ces arbres près de la baie vitrée.' },
    ],
  },
  quiPaie: {
    titre: 'Copropriété, bail, espace public : qui commande le traitement des chenilles processionnaires à Ris-Orangis ?',
    paras: [
      'La ville se partage presque à parts égales : **50,1 %** de ménages propriétaires et **49,0 %** de locataires, dont une partie en logement social (Insee, 2023). Elle compte aussi **9 109 appartements** pour 3 294 maisons : au pied d’un immeuble, l’arbre relève de la copropriété ou du bailleur, et un habitant seul ne peut pas le faire traiter. Pour un pin de copropriété, écrivez au syndic, photo jointe, et demandez l’inscription du sujet au prochain ordre du jour si plusieurs arbres sont concernés. Un seul nid au-dessus d’un passage peut appeler une décision plus rapide.',
      'Locataire d’un appartement, vous signalez au bailleur ou au gardien. Locataire d’un pavillon, vous prévenez le propriétaire et vérifiez ce que le bail prévoit pour le jardin. Gardez un double daté de vos messages. Si la discussion s’enlise, l’ADIL peut vous éclairer et un conciliateur de justice peut rapprocher les positions. Nous établissons le devis au nom de la personne qui en fait la commande, jamais au nom d’un tiers qui l’ignore.',
      'Les arbres des rues, des parcs et des écoles publiques relèvent de la commune. Depuis 2022, le code de la santé publique (article D. 1338-1) range la processionnaire du pin et celle du chêne parmi les espèces nuisibles à la santé humaine. Le ministère de la Santé, répondant à un sénateur en 2023, indique que la destruction peut être imposée lorsque l’impact sanitaire est manifeste, et cite la cour d’école et le parc municipal. Le préfet fixe les règles ; la mairie de Ris-Orangis vous dira si un arrêté vous concerne.',
    ],
  },
  faq: [
    { q: 'Peut-on emprunter la voie verte de l’aqueduc en saison des chenilles ?', a: 'Oui, en restant au centre du chemin. Si une file traverse, descendez du vélo et contournez-la largement. Évitez les pauses assis dans l’herbe au pied d’un chêne entre avril et juillet, et rincez-vous mains et avant-bras au retour si vous avez frôlé des branches.' },
    { q: 'Un nid pend au-dessus du trajet vers l’école : qui doit agir ?', a: 'Le propriétaire de l’arbre, qui est la commune si l’arbre est sur la voie publique ou dans une école publique. Signalez-le à la mairie avec le nom de la rue. En attendant, faites passer les enfants de l’autre côté et prévenez les parents que vous croisez.' },
    { q: 'Les saules du parc de l’hôtel de ville peuvent-ils être touchés ?', a: 'Non, les processionnaires du pin et du chêne ne vivent pas sur les saules. Des chenilles trouvées sur un saule sont d’une autre espèce. Ne les manipulez pas pour autant : une photo suffit pour lever le doute.' },
    { q: 'La forêt de Saint-Eutrope et les bois rissois ont-ils des processionnaires ?', a: 'Nous n’avons aucune donnée publique qui le confirme, et nous préférons l’écrire. L’IGN ne recense pas de forêt de pins à Ris-Orangis. Pour l’espèce du chêne, appliquez en sous-bois les conseils de l’ARS : vêtements longs, pas d’arrêt sous les chênes d’avril à juillet.' },
    { q: 'Quel budget prévoir pour un nid à Ris-Orangis ?', a: 'Prévoyez **89 € TTC** pour un nid accessible et **149 € TTC** pour un nid en hauteur pris à la perche. Une résidence avec plusieurs arbres reçoit un devis gratuit. La destruction du nid et l’équipement sont compris : [consulter les tarifs chenilles](/tarifs/chenilles-processionnaires).' },
    { q: 'Mon jardin est en forte pente : est-ce un obstacle au retrait ?', a: 'Non, mais dites-le dès le premier message. La pente change l’appui au sol et la longueur de perche utile. Une photo prise depuis le bas du terrain, avec une personne ou une porte pour l’échelle, nous aide à choisir le matériel et à fixer le prix.' },
    { q: 'Un pin des années soixante au pied de mon immeuble doit-il être abattu ?', a: 'Non, l’âge n’est pas un motif, et les chenilles ne tuent pas l’arbre. Un pin ancien demande surtout un contrôle chaque hiver et un accès pour la nacelle. L’abattage se discute pour d’autres raisons, avec un spécialiste des arbres et l’accord de la copropriété.' },
    { q: 'La gare d’Orangis - Bois de l’Épine est entourée de verdure : que surveiller en attendant le train ?', a: 'Surveillez le sol et les troncs proches si vous attendez à l’extérieur entre janvier et juillet. Un nid vu sur une emprise ferroviaire se signale au personnel de la gare ou à la mairie. Ne franchissez aucune clôture pour prendre une photo.' },
    { q: 'J’ai un doute entre un nid de chenilles et une toile d’araignée : comment choisir ?', a: 'Regardez l’épaisseur. Une toile laisse passer la lumière et bouge au moindre souffle ; un nid de processionnaires est dense, opaque, et abrite tout un groupe de chenilles. Sa place compte aussi : bout de branche pour le pin, écorce pour le chêne.' },
    { q: 'Notre balcon donne sur un chêne colonisé : pouvons-nous étendre du linge ?', a: 'Mieux vaut faire sécher à l’intérieur tant que le nid est là. L’ARS Île-de-France donne ce conseil près des arbres infestés, car les poils se déposent sur les tissus. Gardez aussi les fenêtres fermées les jours de vent, et prévenez le syndic ou le bailleur pour que le traitement soit commandé.' },
    { q: 'Un hôtel ou un restaurant rissois peut-il garder sa terrasse ouverte ?', a: 'Oui, si l’arbre concerné est loin des tables et que personne ne passe dessous. Sinon, fermez la partie exposée jusqu’au traitement. Nous intervenons pour les hôtels, restaurants et commerces à un horaire sans clients, avec une attestation à conserver.' },
    { q: 'Pourquoi des nids reviennent-ils après deux hivers tranquilles ?', a: 'Parce que l’espèce du pin fonctionne par vagues : un à trois ans de forte présence, puis cinq à huit ans plus calmes, selon le ministère de l’Agriculture. S’y ajoutent des chrysalides qui patientent un an de plus dans le sol. Deux bons hivers ne dispensent pas du troisième contrôle.' },
    { q: 'Les chenilles du chêne reviennent-elles aussi chaque année ?', a: 'Elles le peuvent : Wikipédia évoque des pullulations sur quatre ou cinq années de suite. Les œufs sont pondus en juillet et éclosent au printemps suivant. Un chêne traité en juin se regarde donc à nouveau dès le mois d’avril de l’année d’après.' },
    { q: 'En quoi consiste le traitement d’un nid du chêne ?', a: 'Il consiste à retirer la plaque à la main, en tenue complète, en la décollant de l’écorce sans la briser, puis à la détruire. C’est un travail minutieux, très différent de la coupe d’une branche de pin. Notre article sur le [retrait manuel d’un nid de processionnaires du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel) le montre pas à pas.' },
    { q: 'Avons-nous intérêt à poser des pièges à phéromones dans toute la résidence ?', a: 'Oui si plusieurs pins ont été touchés, car ces pièges capturent les papillons mâles pendant l’été. L’ARS d’Auvergne-Rhône-Alpes situe leur pose autour des arbres au mois d’août. Ils ne concernent que l’espèce du pin et complètent le retrait des nids en hiver.' },
    { q: 'Que faire si je trouve un nid par terre après un coup de vent ?', a: 'Laissez-le où il est et tenez tout le monde à distance. Posez une chaise ou un ruban autour, sans rien jeter dessus. Même ancien, il conserve des poils actifs. Envoyez une photo : nous vous dirons s’il s’agit bien d’un nid et comment le faire enlever.' },
    { q: 'Quel numéro composer pour une réaction cutanée qui s’étend ?', a: 'Le centre antipoison, au **01 40 05 48 48**, ou votre médecin. Si la personne a du mal à respirer ou si son visage gonfle, appelez le **15** ou le **112**. Selon l’ARS d’Auvergne-Rhône-Alpes, les symptômes de la peau peuvent durer de dix à dix-huit jours.' },
    { q: 'Existe-t-il une date pour sensibiliser les enfants aux processionnaires ?', a: 'Oui, le **18 mai** est la journée des chenilles processionnaires, d’après Wikipédia. À cette date, celles du chêne sont actives : bon moment pour une affiche dans le hall ou un rappel au centre de loisirs. Pour les pins, parlez-en plutôt dès la rentrée de janvier.' },
    { q: 'Venez-vous aussi à Évry-Courcouronnes, Grigny ou Draveil ?', a: 'Oui. Au sud-est, la limite passe au milieu de Grand Bourg : lisez la page [chenilles processionnaires à Évry-Courcouronnes](/chenilles-processionnaires/evry-courcouronnes) si votre arbre est de l’autre côté de la rue. Grigny touche Ris au nord-ouest, Fleury-Mérogis à l’ouest, Bondoufle au sud-ouest ; Draveil et Soisy-sur-Seine sont en face, au-delà du fleuve.' },
    { q: 'Répondez-vous aux appels du soir pour une situation pressante ?', a: 'Oui, le soir, le week-end et en semaine. Dites « **urgence** chenilles » dès la première phrase au 07 68 07 72 19 ou sur WhatsApp, puis indiquez s’il y a des enfants ou des animaux. Nous vous disons quoi isoler, nous annonçons le prix, et nous venons dès que possible.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_RIS,
    WIKI_RIS,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    SANTE_FR,
    ARS_ARA,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    PARIS_CHENILLES,
    SENAT_DECRET,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Ris-Orangis (91130) : ce qu’il faut savoir en une minute',
      points: [
        '**Deux arbres seulement** sont en cause : le pin (parfois le cèdre) et le chêne. Saules, haies et fruitiers sont hors de cause.',
        '**De janvier à mai**, prudence sous les pins ; **d’avril à juillet**, prudence sous les chênes.',
        '**Pas de forêt de pins** à Ris-Orangis selon l’IGN : les conifères à contrôler sont ceux des jardins et des résidences.',
        '**Prix de départ** : 89 € TTC, puis 149 € TTC avec la perche ; devis gratuit pour les grands arbres.',
        '**Traitement mécanique** : nids retirés et détruits, colliers, pièges à papillons.',
        '**Arbre commun** : le syndic ou le bailleur décide ; **arbre public** : la mairie.',
        '**Garantie d’un an** et attestation pour les gestionnaires.',
      ],
    },
    barometre: 'Les statistiques de logement et de population viennent de l’Insee, les données de santé des agences régionales de santé, celles sur l’insecte du ministère de l’Agriculture et de Wikipédia. Tout est référencé en bas de page. Pour approfondir l’espèce la plus visible en hiver : [la chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Un exemple réel, filmé : à Versailles, notre technicien décroche à la perche les nids d’un pin et de plusieurs cèdres, sans nacelle. Un arbre déjà haut n’impose donc pas toujours un engin de levage, et le traitement s’en trouve simplifié.',
    methodes: {
      titre: 'À chaque arbre son traitement : notre lutte contre les chenilles processionnaires à Ris-Orangis',
      intro: 'Nous partons d’une question simple : où sont les chenilles aujourd’hui ? Dans le nid, sur le tronc, dans la terre ou en vol, la réponse n’est pas la même.',
      items: [
        { t: 'Elles sont dans le nid', x: 'C’est le moment du **retrait des nids**, à la main ou à la perche. On agit sur toute la colonie à la fois, et chaque nid ôté est une procession de moins au printemps.' },
        { t: 'Elles s’apprêtent à descendre', x: 'L’écopiège entoure le tronc et les dirige vers un sac où elles restent prisonnières. La Ville de Paris emploie elle aussi des pièges à gouttière, chaque hiver, quand le retrait est impossible.' },
        { t: 'Elles volent', x: 'En été, place aux papillons. Les pièges à phéromones attirent les mâles de l’espèce du pin. On les accroche près des arbres déjà touchés, puis on les retire en fin de saison.' },
        { t: 'Elles ont des prédateurs', x: 'Les mésanges s’en nourrissent ; la charbonnière s’attaque même aux chenilles âgées. Un nichoir par petit groupe d’arbres, posé avant le printemps, entretient leur présence autour des immeubles.' },
        { t: 'Elles sont encore jeunes', x: 'Certains traitements reposent alors sur le Bacillus thuringiensis. Cette méthode existe, mais elle ne fait pas partie de nos prestations.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de nous confier vos arbres à Ris-Orangis',
      items: [
        { t: 'Vous parlez à des gens de terrain', x: 'Une image envoyée sur WhatsApp suffit pour savoir s’il faut venir, et avec quoi.' },
        { t: 'Le montant ne bouge pas en route', x: 'Il est annoncé avant le déplacement, sur la base de vos photos et de la hauteur.' },
        { t: 'Pin et chêne, sans confusion', x: 'Deux espèces, deux gestes, deux saisons : nous ne vendons pas un collier pour un chêne.' },
        { t: 'Un équipement complet', x: 'Tenue intégrale, protection du visage et des mains, y compris pour un nid tombé au sol.' },
        { t: 'Des papiers en ordre', x: 'L’attestation d’intervention aide un syndic, un bailleur ou une direction à justifier son action.' },
        { t: 'Une adresse francilienne', x: 'Nous sommes basés à Saint-Maurice et joignables tous les jours.' },
      ],
    },
    attente: {
      titre: 'Chenilles repérées à Ris-Orangis : dix réflexes avant l’arrivée de l’équipe',
      faire: [
        'Tracer un **périmètre** avec des chaises ou une corde.',
        'Avertir la **gardienne** ou les voisins de palier.',
        'Porter des **manches longues** pour rentrer les objets proches.',
        'Doucher les enfants, **cheveux compris**, en cas de doute.',
        'Garder les **chaussures** du jardin à l’extérieur.',
      ],
      eviter: [
        'Donner un **coup de pied** dans la file.',
        'Souffler ou **aspirer** les chenilles.',
        'Mettre un nid dans la **poubelle** de l’immeuble.',
        'Grimper à l’arbre avec un **sécateur**.',
        'Se gratter puis toucher son **visage**.',
      ],
      note: 'Le risque expliqué stade par stade : [cycle de vie et dangers des chenilles processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    },
    tarifsIntro: 'Entre un jeune pin des Docks et un grand conifère de résidence sur le plateau, le travail n’a rien de commun. Le prix se calcule selon trois éléments visibles en photo : la hauteur du nid, le nombre de nids et l’accès au pied de l’arbre. Pour une copropriété, le devis détaille chaque arbre.',
    garantie: {
      titre: 'La garantie d’un an, expliquée aux habitants de Ris-Orangis',
      paras: [
        'Vous avez fait retirer un nid en janvier et vous en voyez un autre, au même endroit, à l’automne ? La garantie d’un an couvre cette situation, sur l’arbre traité. Une photo et la date de la première visite suffisent pour ouvrir le dossier.',
        'Un arbre voisin que nous n’avons pas vu, lui, n’est pas couvert. C’est pourquoi nous conseillons de nous montrer tous vos pins et chênes dès le départ, même ceux qui paraissent sains : le devis sera plus juste et la garantie plus claire.',
      ],
    },
    pros: {
      titre: 'Résidences, hôtels, bureaux : prévoir les chenilles processionnaires à Ris-Orangis plutôt que les subir',
      intro: 'Un gestionnaire qui s’y prend en décembre choisit sa date. Celui qui attend la procession la subit, avec des occupants inquiets et des accès à fermer.',
      items: [
        { t: 'Copropriétés du plateau et du coteau', x: 'Recensement photo des pins et des chênes, devis unique, retrait groupé en hiver, puis au printemps si un chêne est touché.' },
        { t: 'Logements sociaux', x: 'Coordination avec le gardien pour l’accès aux pelouses, information des résidents, attestation d’intervention au bailleur.' },
        { t: 'Hôtels, restaurants, commerces', x: 'Parking, terrasse, entrée : nous traitons en dehors du service. L’Insee recense un hôtel de 52 chambres à Ris-Orangis ; un jardin de réception demande le même soin.' },
        { t: 'Bois de l’Épine, Orme Pomponne, Terres Saint-Lazare', x: 'Dans ces secteurs d’activité, l’arbre à surveiller est celui du parking et du coin pause. Un écopiège y passe inaperçu et fait son office.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des chenilles processionnaires à Ris-Orangis, saison par saison',
      items: [
        { t: 'Hiver : compter', x: 'Un tour complet de la résidence, téléphone en main, et des colliers posés sur les pins à risque avant février.' },
        { t: 'Printemps : protéger', x: 'Colliers laissés en place jusqu’à la fin des descentes, bancs éloignés des chênes, affichette dans le hall.' },
        { t: 'Été : piéger', x: 'Pièges à phéromones près des conifères déjà colonisés, laissés hors de portée des enfants.' },
        { t: 'Automne : planter et percher', x: 'Pose des nichoirs, choix d’essences autres que le pin près des jeux et des entrées.' },
        { t: 'Toute l’année : noter', x: 'Un carnet avec la date, l’arbre et la photo de chaque nid aide à comprendre d’où vient le suivant.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Ris-Orangis (91130) : quand appeler sans attendre',
      paras: [
        'Appelez sans attendre si des chenilles circulent dans une cour, sur un palier de rez-de-chaussée ou autour d’une aire de jeux, si un nid est tombé, ou si un chêne colonisé surplombe une terrasse occupée. Dans ces cas, le **07 68 07 72 19** est plus rapide qu’un formulaire. Un nid haut dans un arbre peu approché, en décembre, laisse le temps d’un devis.',
        'Pour une personne en détresse, le **15** et le **112** passent avant nous (**114** pour les personnes sourdes ou malentendantes). Une fois tout le monde à l’abri, notre **société de lutte contre les chenilles processionnaires** prend le relais : consignes immédiates, prix, puis déplacement d’un **exterminateur** à Ris-Orangis, week-end compris. C’est notre définition de l’**urgence**.',
      ],
    },
    mairieNote: 'Un arbre de rue, un parc communal, une école publique : à Ris-Orangis, le signalement se fait en mairie, avec une adresse et une photo. Pour une résidence, adressez-vous d’abord au syndic ou au bailleur. L’ARS Île-de-France rappelle qu’un dispositif national de signalement complète ces démarches.',
  },
}
export default fiche
