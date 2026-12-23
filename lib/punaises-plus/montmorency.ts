import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95428',
  signes: {
    titre: 'Montmorency : six indices de punaises de lit, du lambris au matelas',
    intro: 'Les belles chambres compliquent la recherche : moulures, tentures, lits hauts, tapis épais. Avancez par zones d’un mètre carré, comme un restaurateur de tableaux, et comparez avec ces images.',
    items: [
      'Un insecte sans ailes, couleur de cuir ciré. Dans une demeure du XIXe siècle, il se loge dans la **corniche du lit** ou derrière la baguette qui borde un tissu mural.',
      'La jeune punaise a la teinte du miel clair. Contre un drap de lin écru, on ne la voit pas : posez une serviette blanche sous l’angle du matelas et tapotez.',
      'Alignés dans la rainure d’une boiserie, ils passent pour des gouttes de peinture. Grattez-en un du bout d’un cure-dent, il se détache d’un bloc.',
      'Sur une tenture imprimée, elles se confondent avec le motif. Retournez le bas du **rideau doublé** : l’envers uni ne sait pas mentir.',
      'Des piqûres sur un seul flanc indiquent le côté exposé pendant le sommeil. Commencez la fouille par le bord du lit qui lui correspond, puis par le chevet.',
      'La découverte la plus nette, et la plus rare quand on surveille ses lits. Dans une **ancienne chambre de service**, elle peut dater de l’occupant précédent : montrez-la avant de repeindre.',
    ],
  },
  chiffres: {
    titre: 'Montmorency : l’âge des murs, le nombre de lits et les punaises, neuf valeurs commentées',
    intro: 'Des maisons d’avant 1919, de grands volumes, des familles qui possèdent parfois deux adresses : Montmorency se lit d’abord dans ses pierres. Voici les valeurs qui guident notre inspection.',
    lignes: [
      { i: 'Achevés avant 1919', v: '973, soit 10,7 %', x: 'Plus d’une résidence principale sur dix. Lames larges, solives apparentes, moulures : du bois à inspecter à la buse, pas au balai.' },
      { i: 'Achevés entre 1919 et 1945', v: '1 134, soit 12,5 %', x: 'Les pavillons des lotissements. Leurs placards sous pente et leurs escaliers cirés demandent la même patience.' },
      { i: 'Cinq pièces ou plus', v: '2 582, soit 28,3 %', x: 'Plus d’un logement sur quatre. On y dort dans trois pièces, on en chauffe cinq, et l’on oublie les deux dernières.' },
      { i: 'Appartements', v: '6 566, soit 64,8 %', x: 'Malgré ses allures de village, la ville vit surtout en immeuble. La question du voisin reste donc entière.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '215, contre 149 en 2012', x: 'Des lits qui attendent leur occupant pendant des semaines. Le premier soir du retour est le bon moment pour les ouvrir.' },
      { i: 'Ancienneté moyenne en HLM', v: '17,1 ans', x: 'Plus longue encore que celle des propriétaires, qui est de 17,0 ans. Des logements habités à fond, à trier avec tact.' },
      { i: 'Emménagés depuis moins de deux ans', v: '915 ménages, soit 10,0 %', x: 'Un sur dix. Dans une maison ancienne, l’état des plinthes de chambre se regarde avant celui des robinets.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 323, soit 6,1 %', x: 'Un proche attentif découvre plus vite l’insecte que la personne elle-même. Le lit se vérifie en même temps que les médicaments.' },
      { i: 'Hôtels au 1er janvier 2026', v: 'aucun recensé', x: 'Les amis de passage dorment sous votre toit. La chambre bleue du second étage est un petit hôtel qui s’ignore.' },
    ],
    note: 'Références Insee : recensement de 2023, avec 2012 pour point de comparaison, et tourisme au 1er janvier 2026. Ces chiffres dépeignent un habitat, ils ne dénombrent pas les logements touchés. Pour cela, rendez-vous sur le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026), qui cite les études publiques.',
  },
  logements: {
    titre: 'Punaises de lit à Montmorency : un traitement pensé pour chaque architecture',
    intro: 'Un éperon rocheux, trois plateaux, des époques qui se superposent. Nos gestes changent à mesure que l’on descend de la forêt vers Enghien.',
    lignes: [
      { l: 'Demeure bourgeoise dans son parc', risque: 'Boiseries, chambres de service, lits à tentures', methode: '**Vapeur sèche** sur le bois, froid sur les tissus', preparer: 'Établir la liste des lits, étage par étage, même inutilisés' },
      { l: 'Maison de ville accolée, au centre', risque: 'Mur commun, escalier étroit, cheminée fermée', methode: 'Vapeur dans les joints, contrôle du mur mitoyen', preparer: 'Décrocher les cadres du mur commun' },
      { l: 'Appartement de standing, bas-Montmorency', risque: 'Tête de lit capitonnée, moquette épaisse, dressing', methode: '**Neige carbonique**, sans résidu sur les étoffes', preparer: 'Séparer les vêtements fragiles et noter leur matière' },
      { l: 'Logement collectif aux Champeaux', risque: 'Gaines, cloisons entre chambres, cave', methode: 'Protocole **mixte** et visite des lots attenants', preparer: 'Prévenir le syndic, vider le dessous des lits' },
      { l: 'Pavillon du Mont-Griffard ou des Berceaux', risque: 'Chambres d’enfants, soupente, lit gigogne', methode: 'Froid et vapeur, un niveau après l’autre', preparer: 'Sortir le lit gigogne de son logement et le laisser ouvert' },
      { l: 'Chambre d’une personne au pair', risque: 'Lit d’une place, valise internationale, combles', methode: 'Cryogénie, inspection du palier et des pièces proches', preparer: 'Ranger la valise dans un sac fermé, hors de la chambre' },
    ],
    fin: 'Une grande maison n’appelle pas nécessairement un grand chantier. Nous inspectons largement et traitons au plus juste, sur la base d’un devis gratuit. Les critères sont exposés dans la page [prix du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Demeures, étoffes et allées et venues : Montmorency face aux punaises de lit',
    intro: 'Ce guide s’adresse aux maisons où l’on hésite à déplacer un meuble parce qu’il vaut cher ou parce qu’il est là depuis toujours. Et aux autres, qui ont simplement envie de dormir.',
    blocs: [
      { t: 'Boiseries, alcôves et lits à tentures : chercher sans rien abîmer', paras: [
        'Dans une chambre du XIXe siècle, il n’y a pas un mur nu. Plinthe haute, panneau mouluré, baguette, corniche. Chaque raccord cache un filet de vide. À Montmorency, **973** résidences principales ont été achevées avant 1919 : ici, l’ancien n’est pas une exception, il a ses règles.',
        'La première est de ne pas forcer. Un panneau qui résiste reste en place. Éclairez le joint par le bas, glissez une carte souple, observez ce qui glisse sur le parquet. La seconde concerne les textiles. Un ciel de lit, un tissu tendu, un rideau à double épaisseur ont un envers : c’est lui qu’il faut lire, et surtout la ligne de clous qui le tient. Prenez vos photos **sans flash**, avec une lampe de côté, le relief ressort mieux.',
        'Pour le traitement des punaises de lit, le bois ancien demande un réglage prudent et une main lente. Si un vernis paraît fragile, demandez un essai sur une zone discrète avant que la vapeur ne parcoure toute la pièce. Le froid s’occupe des étoffes, sans les mouiller. Signalez-nous les dorures, les papiers peints d’époque et les réparations récentes. Un inventaire de trois lignes vaut mieux qu’une découverte en cours de séance. Sur la méthode elle-même, lisez [la cryogénie contre les punaises](/services/cryogenie-punaises-de-lit).',
      ] },
      { t: 'La personne au pair et la petite chambre sous le toit', paras: [
        'Imaginons-la : elle arrive de Madrid ou de Prague avec une grande valise et pas mal de courage. On lui a préparé l’ancienne chambre de service, un lit d’une place, un bureau, une lucarne. Elle dormira là dix mois et partira en week-end chez des amies rencontrées au cours de français. Sa chambre est la plus voyageuse de la maison.',
        'Accueillez-la avec un lit irréprochable. Matelas sous housse claire, draps lavés, sommier inspecté devant elle : vous lui montrez que la règle vaut pour tous. Proposez un placard pour la valise, sur le palier. Expliquez le mot « punaise » dans sa langue, avec une image, parce qu’il ne figure pas dans les manuels. Elle osera ainsi vous parler de deux boutons **avant que l’étage entier ne soit concerné**.',
        'Si elle vous alerte, écoutez les dates. Un séjour, une auberge, une visite ? Ne lui demandez pas de laver toute sa garde-robe à ses frais, et ne la déplacez pas dans la chambre des enfants. Nous inspectons sa pièce, le palier, puis les chambres situées dessous. Un traitement des punaises de lit sans résidu sur la literie lui permet de garder son coin à elle, ce qui compte lorsqu’on vit chez les autres.',
      ] },
      { t: 'Le panier du vendredi : une maison ici, une maison là-bas', paras: [
        'Certaines familles ont une seconde adresse, en Normandie ou dans l’Yonne. D’autres viennent à Montmorency comme on va à la campagne : l’Insee y compte **215** résidences secondaires et logements occasionnels. Dans les deux cas, un panier fait la navette avec des oreillers, un plaid, le linge à laver et le doudou.',
        'Ce va-et-vient relie deux chambres distantes de cent kilomètres aussi sûrement qu’une porte. Coupez le lien en équipant chaque maison. Deux jeux d’oreillers, deux plaids, deux pyjamas. Le linge sale voyage dans un sac noué et passe directement à la machine. Quant à la literie, elle ne change pas d’adresse au gré des besoins : **un matelas « en trop » reste là où il est**, ou s’en va pour de bon.',
        'À l’ouverture de la maison fermée, commencez par retirer les couvre-lits et regarder les angles des matelas, avant d’allumer la cheminée. Une punaise adulte sait jeûner plusieurs mois. En cas de trace, ne repartez pas le dimanche avec les mêmes sacs. Photographiez, enfermez, appelez. Et prévoyez de contrôler l’autre résidence dans la semaine, même si personne ne s’y gratte encore. Traiter une seule extrémité de la navette, c’est laisser le billet de retour sur la table.',
      ] },
      { t: 'Chalet à douze : la semaine de février', paras: [
        'Trois couples, six enfants, un dortoir et une seule salle de bains. On dépose les sacs où l’on peut, les gants sèchent sur les lits, les duvets changent d’étage au gré des ronflements. Le chalet loué a vu passer un groupe la semaine d’avant, un autre la semaine d’avant encore. Personne n’a eu le temps de regarder les sommiers.',
        'À l’arrivée, envoyez deux adultes en éclaireurs pendant que les autres déchargent la voiture. Ils ouvrent chaque lit côté tête, vérifient les lattes des superposés et les plis des banquettes. Dix minutes. Si une chambre est suspecte, on ferme sa porte et l’on prévient le loueur, image à l’appui. Pendant le séjour, les bagages dorment **sur les étagères ou dans la baignoire**, jamais sous les lits.',
        'Le samedi du retour est une course. Prévoyez donc l’arrivée à Montmorency : les sacs s’arrêtent au garage, les combinaisons à l’entrée, les sous-vêtements dans la machine. Les housses de skis et les sacs à chaussures ne présentent guère d’intérêt pour l’insecte ; les polaires roulées dans un duvet, si. Pensez à échanger des nouvelles avec les autres familles quinze jours plus tard. Un simple « rien chez nous, et vous ? » clôt le chapitre.',
      ] },
      { t: 'Soie, cachemire et costumes : ce que l’on dit au pressing', paras: [
        'Une chambre infestée contient aussi des vêtements que l’on ne peut pas jeter dans un tambour à 60 °C. Robe de mariée dans sa housse, costume, étole, couverture en mohair. On hésite, on les laisse pendus, et ils deviennent les seuls oubliés d’une préparation par ailleurs parfaite.',
        'Triez-les en trois tas, dans la chambre elle-même ; notre article sur [les vêtements](/blog/traiter-vetements-punaises-de-lit) complète ces repères. Ce qui était loin du lit et protégé se contrôle à la lampe, couture par couture. Ce qui est petit et supporte le grand froid passe au congélateur, bien emballé, à −20 °C pendant 72 heures au moins. Ce qui relève d’un professionnel part au pressing **dans un sac fermé, avec un mot clair sur la raison du nettoyage**. Prévenez avant de vous déplacer : l’établissement pourra refuser, isoler ou programmer votre dépôt.',
        'Au retour, ne remettez pas ces pièces dans l’armoire tant que le suivi n’est pas terminé. Des housses transparentes, zippées, suspendues dans une autre pièce, font très bien l’affaire. Vérifiez aussi les cintres de bois et les épaulettes rembourrées. Quant à la penderie, laissez-la ouverte et vide sur son tiers inférieur : le technicien verra les angles sans avoir à manipuler vos plus belles affaires.',
      ] },
      { t: 'Immeuble de standing : la discrétion sans le secret', paras: [
        'Un hall de marbre, un ascenseur silencieux, un règlement de copropriété de quarante pages. En limite d’Enghien, l’avenue de la Division-Leclerc aligne de grands immeubles soignés. Quand des punaises s’y montrent, la première demande est toujours la même : que personne ne le sache. Nous la comprenons, dans une certaine mesure.',
        'Le véhicule peut être discret, sur demande. L’horaire aussi, en soirée ou le week-end, sans supplément. Mais le syndic et les voisins immédiats doivent recevoir une information, car leurs murs sont aussi les vôtres. Choisissez des termes sobres : « contrôle de parasites dans un appartement, visite possible des logements attenants ». **La gêne passe en une semaine**, une infestation d’étage en prend bien davantage.',
        'Rappelez-vous que l’insecte ignore les loyers. Il lui faut un dormeur et une cachette, et une tête de lit en velours capitonné lui convient mieux qu’un cadre en fer. Le personnel de ménage, le gardien, une dame de compagnie sont les premiers à voir une tache. Dites-leur que vous préférez une fausse alerte à un silence poli. Notre dossier sur le [traitement au froid d’une tête de lit](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16) montre ce que ce type de mobilier exige.',
      ] },
      { t: 'Des piqûres, une grande maison, aucune trace : le moment du chien', paras: [
        'Vous avez inspecté cinq chambres, retourné huit matelas, sorti la loupe de votre grand-père. Rien. Pourtant, chaque semaine, quelqu’un se réveille marqué. Dans une maison à trois niveaux, un petit nombre d’insectes peut échapper longtemps à l’œil humain. Traiter au hasard serait coûteux, attendre serait pire.',
        'La détection canine, possible sur devis, sert à cela. Un chien dressé suit une odeur et désigne une zone, que l’on vérifie ensuite à la lampe. Préparez-lui le terrain : pas de parfum d’ambiance, pas d’insecticide récent, animaux de la maison à l’écart, portes ouvertes. Son signalement **oriente la recherche, il ne la remplace pas**. Un technicien doit confirmer par un insecte, un œuf ou une tache.',
        'Il arrive aussi que le chien ne désigne rien. Ce résultat est utile. Il invite à regarder ailleurs, du côté d’un médecin, d’un animal, d’un vêtement ou d’un nid d’oiseau proche d’une fenêtre. Conservez dans tous les cas une surveillance simple, un drap clair et une photo par semaine. Notre article sur la [détection canine](/blog/detection-canine-punaises-de-lit) précise ce que l’on peut en attendre et ce qu’il ne faut pas lui demander.',
      ] },
      { t: 'De la grande maison au trois-pièces des Champeaux : choisir ce que l’on emporte', paras: [
        'Les enfants ont leur vie, le jardin fatigue, et l’on vend la maison pour un appartement avec ascenseur sur le plateau. Six chambres à faire entrer dans deux. Pendant un mois, tout passe entre vos mains : c’est la meilleure occasion que vous aurez jamais de regarder vos meubles sous toutes leurs faces.',
        'Commencez par les lits. Un seul vous suivra, peut-être deux. Démontez-les au grand jour, une semaine avant le camion, et lisez les trous de vis, les traverses, le dessous des tasseaux. Les autres seront donnés ou vendus après la même lecture, par respect pour ceux qui les recevront. Gardez une photo de chaque meuble rembourré : si un acheteur vous appelle au printemps, vous saurez quoi répondre. Les matelas anciens, eux, s’en vont sous bâche.',
        'L’immeuble des Champeaux a ses propres règles. Dans ces logements collectifs, apparus surtout à partir des années 1970, vos nouveaux voisins sont à une cloison de vous. Arrivez avec une literie saine, contrôlez les chambres vides à la remise des clés, et présentez-vous. **Une poignée de main sur le palier** vaut une assurance : le jour où l’un de vous trouvera une tache suspecte, l’autre l’apprendra tout de suite. Si un traitement des punaises de lit s’impose dans la maison avant la vente, faites-le avant les cartons, jamais pendant.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Un traitement des punaises de lit à Montmorency, acte par acte : exemple type',
    intro: 'Prenons une maison de trois étages près de la collégiale : un couple, deux adolescents, une étudiante au pair sous les toits. Elle signale des marques à son retour d’un long week-end.',
    etapes: [
      { t: 'Acte I, l’alerte', x: 'On regarde son lit ensemble. Deux points sombres sur une latte, une mue dans l’angle. Les photos partent au 07 68 07 72 19, et la valise rejoint un sac fermé.' },
      { t: 'Acte II, l’inventaire', x: 'La famille compte huit couchages, canapé compris. Nous demandons lesquels ont servi depuis un mois, puis envoyons un devis gratuit, somme écrite et méthode détaillée.' },
      { t: 'Acte III, les préparatifs', x: 'Lessive à 60 °C pour l’étage du haut, vêtements fragiles triés, palier vidé. Les tapis restent dans leur pièce, roulés. La salle à manger ne voit aucun changement.' },
      { t: 'Acte IV, la première séance', x: 'Le technicien descend du toit vers le premier étage. Il traite la petite chambre et le palier, contrôle les autres lits, note chaque passage dans le bois.' },
      { t: 'Entracte, dix à quinze jours', x: 'L’étudiante garde sa chambre. Une feuille au dos de la porte reçoit les observations. Chacun résiste à l’envie d’acheter une bombe.' },
      { t: 'Acte V, le dénouement', x: 'Seconde séance, comprise dans le prix. Les larves de l’intervalle sont visées, l’attestation signée. Une année de garantie suit, avec le même numéro à appeler.' },
    ],
  },
  choisir: {
    titre: 'Faire traiter ses punaises de lit à Montmorency : les six exigences d’un client averti',
    intro: 'On choisit un ébéniste sur la précision de ses réponses. Appliquez la même règle à la société de désinsectisation que vous ferez entrer dans vos chambres.',
    criteres: [
      { t: 'Du respect pour le décor', x: 'Demandez comment seront protégés le parquet, les vernis et les tentures. Le professionnel doit parler de réglage, de distance et d’essai préalable.' },
      { t: 'Un compte juste', x: 'Vous payez les pièces traitées, pas la superficie du parc. Le montant est fixé avant la visite ; à titre indicatif, un studio ou un T1 débute à **290 € TTC**.' },
      { t: 'Une seconde séance écrite', x: 'Œufs et larves suivent leur calendrier, pas le vôtre. Deux passages compris, à dix ou quinze jours d’écart : exigez de lire ces mots sur le devis.' },
      { t: 'Une compétence attestée', x: 'Tout exterminateur utilisant des insecticides professionnels possède le Certibiocide. Lisez le nom et la validité, puis proposez un café.' },
      { t: 'Une vraie disponibilité', x: 'En cas d’urgence avant un départ ou une réception, nous répondons chaque jour de la semaine, soirs compris, au même tarif. Cela ne dispense pas de l’inspection.' },
      { t: 'Une mémoire du chantier', x: 'Attestation datée, pièces concernées, garantie d’un an. Dans une vieille maison, ce feuillet rejoint les plans et les factures du toit.' },
    ],
  },
  faq: [
    { q: 'La vapeur sèche peut-elle abîmer un parquet ancien ou un vernis ?', a: 'Employée sans précaution, elle pourrait marquer une finition fragile. Elle s’applique donc lentement, à la bonne distance, et vous pouvez demander un essai sur une zone peu visible. Signalez les cires, les dorures et les restaurations récentes. Quand le support ne s’y prête pas, le froid ou une application très localisée prend la suite.' },
    { q: 'Une personne au pair doit-elle payer le traitement de sa chambre ?', a: 'La chambre fait partie de votre maison, et c’est à vous d’organiser l’intervention. Évitez de faire porter la dépense à une personne qui n’a pas choisi son lit et dont l’alerte vous rend service. Demandez-lui seulement de préparer son linge et de suivre les consignes. Le devis est établi à votre nom.' },
    { q: 'Comment protéger une robe ou un costume qui ne supporte ni chaud ni froid ?', a: 'Contrôlez-le à la lampe, coutures et doublure comprises, puis placez-le dans une housse transparente bien fermée. Adressez-vous ensuite à un pressing en l’informant de la situation avant le dépôt. Gardez le vêtement à l’écart des chambres pendant toute la période de suivi. Une étiquette datée sur la housse évite de l’ouvrir par erreur.' },
    { q: 'Un chien détecteur peut-il se tromper ?', a: 'Oui, comme tout outil. Une odeur ancienne, un parfum ou un produit récent peuvent le gêner. Son marquage doit toujours être vérifié par une preuve visible. Il reste précieux dans une grande maison, où il réduit la recherche à quelques endroits. La prestation est possible sur devis, avec des consignes de préparation remises à l’avance.' },
    { q: 'Doit-on renoncer à une location au ski par peur des punaises ?', a: 'Non. Un contrôle de dix minutes à l’arrivée et un tri du linge au retour réduisent nettement le risque. Demandez au loueur si la literie est protégée par des housses intégrales. En cas de trace, changez de chambre ou faites constater le problème tout de suite. Lavez ensuite à 60 °C et inspectez vos sacs avant de les ranger.' },
    { q: 'Faut-il décrocher les tableaux avant l’intervention ?', a: 'Oui, ceux qui se trouvent près des lits, et en douceur. Posez-les à plat dans la même pièce, sur un drap clair, sans les emporter au salon. Le technicien examinera le dos du cadre et les coins du châssis. Pour une œuvre de valeur, prévenez-nous à l’avance et demandez conseil à un restaurateur : la vapeur et les produits n’ont rien à faire sur une toile peinte.' },
  ],
}
export default plus
