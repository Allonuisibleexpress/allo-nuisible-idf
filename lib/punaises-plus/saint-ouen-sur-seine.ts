import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93070',
  signes: {
    titre: 'Punaises de lit à Saint-Ouen-sur-Seine : l’œil du chineur appliqué à votre chambre',
    intro: 'Un bon chineur retourne l’objet avant d’en admirer la face. Faites la même chose avec votre lit. Voici ce que chaque image vous apprend, et le dessous qu’il faut aller voir.',
    items: [
      'Elle a la couleur d’un vieux vernis, ce qui la rend presque invisible sur du bois. Sur un lit **chiné aux Puces**, cherchez l’ombre qu’elle projette plutôt que sa teinte.',
      'Il leur faut un repas entre chaque mue, donc elles restent près de vous. Passez un ongle dans la nervure d’un matelas futon ou sous la sangle d’un sommier tapissier.',
      'Un œuf éclos garde sa coque, comme un minuscule bol renversé. Dans un immeuble **Art déco**, éclairez les moulures de placard et l’intérieur des poignées creuses.',
      'Taches anciennes ou récentes ? Un coton humide répond : la trace fraîche s’étale en brun. Testez l’envers d’un **fauteuil** avant de vous asseoir dedans tous les soirs.',
      'Une rougeur seule n’a pas de signature. Dans un couple récent, comparez les deux logements où vous dormez : celui où les boutons apparaissent mérite la première visite.',
      'Une grappe serrée au croisement de deux tissus. Dans une résidence des **Docks**, démontez le cache des pieds du canapé : ce coin rembourré n’est contrôlé par personne.',
    ],
  },
  chiffres: {
    titre: 'Saint-Ouen en neuf données : une ville qui tourne, et ce que cela change face aux punaises de lit',
    intro: 'On y arrive, on y reste deux ans, on y achète parfois. Peu de communes du département se renouvellent à ce rythme. Ces valeurs de l’Insee racontent les entrées et les sorties ; à nous d’en tirer des réflexes, sans leur faire dire combien de logements sont infestés.',
    lignes: [
      { i: 'Ménages arrivés depuis moins de deux ans', v: '3 828, soit 15,2 %', x: 'Plus d’un foyer sur sept a encore l’adresse du déménageur en tête. C’est le bon moment pour interroger l’origine de chaque meuble.' },
      { i: 'Habitants de 25 à 39 ans', v: '15 024, soit 28,0 %', x: 'La tranche d’âge des premiers achats, des voyages courts et des canapés de seconde main.' },
      { i: 'Logements achevés de 2006 à 2020', v: '5 848, soit 24,3 %', x: 'Un parc jeune, surtout au bord de la Seine. Peu de fissures, mais des centaines de meubles arrivés la même année.' },
      { i: 'Logements achevés de 1919 à 1945', v: '4 259, soit 17,7 %', x: 'Façades soignées, parquets étroits, portes doubles. L’insecte aime ces menuiseries travaillées.' },
      { i: 'Deux-pièces', v: '8 178, soit 32,5 %', x: 'Un logement sur trois environ. Entre lit et canapé, dix pas : nous inspectons toujours les deux.' },
      { i: 'Propriétaires', v: '6 859, contre 4 693 en 2012', x: 'La hausse se voit en assemblée générale. De nouveaux copropriétaires découvrent ensemble comment décider d’une visite.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,4 ans', x: 'À l’opposé des nouveaux venus, des locataires qui connaissent chaque voisin et chaque gaine de l’immeuble.' },
      { i: 'Hôtels au 1er janvier 2026', v: '10 hôtels, 765 chambres', x: 'Dont 352 en quatre étoiles. Les Puces, Paris et le Stade de France à côté : les lits y changent d’occupant toute l’année.' },
      { i: 'Logements vacants', v: '2 442', x: 'Certains attendent des travaux. Une pièce fermée ne se débarrasse pas toute seule de ses insectes : le traitement des punaises de lit précède la peinture.' },
    ],
    note: 'Lecture des sources : recensement Insee 2023 pour les logements et la population, capacité hôtelière au 1er janvier 2026. Les données sur l’insecte et son coût pour les ménages sont dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Des Puces aux Docks : quel traitement des punaises de lit selon votre logement audonien',
    intro: 'Commode de marchand, cuisine neuve, chambre au-dessus d’une boutique : chaque intérieur cache l’insecte à sa façon, et le **traitement des punaises de lit** s’y ajuste. Repérez le vôtre.',
    lignes: [
      { l: 'Appartement meublé de pièces chinées', risque: 'Assemblages, marqueterie, dossiers capitonnés', methode: '**Froid** sur les tissus après essai, vapeur sur les bois bruts', preparer: 'Signaler les vernis fragiles et les pièces de valeur' },
      { l: 'Deux-pièces Art déco à Garibaldi', risque: 'Portes doubles, placards hauts, parquet étroit', methode: '**Vapeur sèche** le long des boiseries', preparer: 'Ouvrir les placards et vider l’étagère du bas' },
      { l: 'Appartement neuf aux Docks', risque: 'Cloison légère, canapé modulable, lit coffre', methode: 'Cryogénie ciblée, palier contrôlé', preparer: 'Désassembler les modules seulement devant nous' },
      { l: 'Immeuble social du Vieux Saint-Ouen', risque: 'Colonne montante, chambre partagée, séchoir', methode: 'Protocole **mixte**, plusieurs étages le même jour', preparer: 'Donner au bailleur la liste des portes voisines' },
      { l: 'Petite maison à Debain ou Pasteur-Zola', risque: 'Escalier raide, atelier au rez-de-chaussée', methode: 'Du lit piqué vers les autres pièces', preparer: 'Isoler les cartons de l’atelier sans les monter' },
      { l: 'Logement au-dessus d’un stand ou d’une boutique', risque: 'Réserve de meubles, escalier intérieur', methode: 'Traitement du couchage, conseils de tri pour la réserve', preparer: 'Séparer le stock entré ce mois-ci' },
    ],
    fin: 'Studio ou T1 : à partir de **290 € TTC**, les deux rendez-vous compris. Pour une autre surface, trois photos suffisent à établir un devis gratuit ; la page [tarifs](/tarifs/punaises-de-lit) donne les repères.',
  },
  guide: {
    titre: 'Guide audonien contre les punaises de lit : chiner, louer, acheter, dormir',
    intro: 'Une ville célèbre pour ses vieux meubles et désormais pour ses immeubles neufs. L’insecte se moque des deux ; il s’intéresse au lit que vous mettez dedans.',
    blocs: [
      {
        t: 'Lit bateau, méridienne, coffre : inspecter une belle pièce sans l’abîmer',
        paras: [
          'Aux Puces, les marchands ont l’habitude des clients curieux. Demandez à voir le meuble **hors de sa mise en scène**, loin des coussins et de l’éclairage flatteur. Pour un lit, ce sont les traverses et leurs entailles. Pour une méridienne, le tissu cloué sous l’assise. Pour un coffre, les charnières et le papier qui tapisse le fond. Vous cherchez des grains noirs, des pellicules, une odeur qui vous surprend.',
          'Interrogez ensuite l’objet comme un historien. D’où vient-il, combien de temps est-il resté en réserve, a-t-il été regarni, traité, décapé ? Une réponse vague n’est pas un aveu, mais elle justifie dix minutes de plus. Notez le numéro du stand et gardez la facture. Si vous découvrez un problème le soir, vous saurez à qui parler.',
          'Chez vous, la quarantaine dépend du meuble. Un bois nu se vérifie en une heure. Un siège rembourré patiente dans une pièce sans lit, posé sur un drap clair, et vous l’observez pendant plusieurs semaines, car un œuf met 7 à 15 jours pour éclore. Si le doute persiste, ne le revendez pas et ne le poncez pas. Nous traitons [au froid](/services/cryogenie-punaises-de-lit) des velours et des tapisseries, après un test sur un revers. L’objet garde son histoire, moins ses passagers.',
        ],
      },
      {
        t: 'Marchand ou réparateur : protéger son stock et le lit à l’étage',
        paras: [
          'Vivre au-dessus de sa réserve a du charme et un inconvénient. Une literie ancienne achetée lundi, un fauteuil rentré mardi, un tapis de vestiaire repris jeudi : l’escalier intérieur relie tout cela à votre chambre. Mettez en place un **sas d’entrée**. Un coin de la réserve, sol clair, bonne lumière, où chaque arrivage reste isolé jusqu’à son examen. Rien ne rejoint la boutique ni l’étage avant d’en être sorti.',
          'Le registre que vous tenez déjà peut servir. Ajoutez-y une colonne : date d’arrivée, date d’examen, ce qui a été vu. En cas de réclamation, vous montrerez que vous travaillez sérieusement. Les matelas anciens et les sommiers tapissiers ne méritent en général pas le risque ; gardez le bois de lit et laissez la garniture.',
          'Un client revient avec une photo inquiétante ? Écoutez, proposez d’examiner le meuble chez lui ou dans le sas, ne le reprenez pas parmi les autres. Notre société de désinsectisation inspecte le logement de l’étage, traite ses couchages et vous dit franchement quoi surveiller dans la réserve. Nous venons en semaine comme le dimanche, et une voiture sans inscription est possible si vous ne souhaitez pas de commentaires dans l’allée. L’attestation que nous laissons rassure plus qu’un long discours.',
        ],
      },
      {
        t: 'Acheter son premier appartement : la visite que l’agent ne propose pas',
        paras: [
          'Les propriétaires audoniens étaient 4 693 en 2012, ils sont 6 859 en 2023. Lors des visites, on interroge sur la chaudière et le vis-à-vis. Peu de gens osent demander : « y a-t-il eu des punaises de lit ? » Posez-la pourtant, avec le même ton que pour les charges. Un vendeur de bonne foi répondra, et une réponse écrite dans un courriel vaut mieux qu’un souvenir de visite.',
          'Lors de la seconde visite, restez deux minutes dans la chambre. Regardez la plinthe derrière la tête de lit et l’angle du placard. Vous n’êtes pas là pour fouiller, mais **un alignement de points sombres se voit debout**. Consultez aussi les procès-verbaux d’assemblée : une dépense de désinsectisation y laisse une ligne. Elle n’est pas mauvais signe, elle prouve que l’immeuble réagit.',
          'Entre la signature et l’emménagement, l’appartement est vide. Profitez-en. C’est la seule période où l’on accède à tous les murs. Faites reprendre les plinthes, fermer les trous autour des tuyaux, poser des prises sans jeu. Si un doute existe, la recherche par un chien spécialisé est possible sur devis, comme l’explique notre page [détection canine](/blog/detection-canine-punaises-de-lit). Vous apporterez ensuite votre lit dans une pièce que vous connaissez par cœur.',
        ],
      },
      {
        t: 'Louer un studio meublé : le lit appartient au bailleur, le doute aussi',
        paras: [
          'Vous possédez un studio près de la mairie, vous le louez avec un canapé-lit, une table et quatre chaises. Entre deux locataires, quinze jours passent. Servez-vous-en. Tirez le canapé au milieu, enlevez les coussins, ouvrez le mécanisme, passez l’aspirateur puis la lampe. **Un meublé se rend et se reprend avec son lit** ; c’est donc à vous de savoir dans quel état il part.',
          'Équipez le logement pour le contrôle. Une [housse intégrale](/blog/housse-anti-punaises-de-lit) à fermeture fine, un chevet en métal, des rideaux courts qui ne balaient pas le sol. Le locataire vous en saura gré et vous gagnerez une heure à chaque départ. Ajoutez au dossier de location une page simple : comment reconnaître l’insecte, qui prévenir, quoi ne pas faire. La phrase importante est la dernière : « prévenez-moi, ce ne sera pas retenu contre vous ».',
          'Si un message arrive avec une photo, répondez dans la journée, comme pour une fuite d’eau : c’est une urgence. Demandez au locataire de ne pas déplacer le canapé, commandez une inspection, informez le syndic si l’immeuble est concerné. Payer un traitement précoce dans une seule pièce coûte bien moins que de relouer un studio dont personne ne veut plus. La facture, l’attestation et l’inventaire du mobilier vont ensuite dans la même pochette.',
        ],
      },
      {
        t: 'Aux Docks et sur l’ancien village des athlètes : voisins tout frais, règles à inventer',
        paras: [
          'Un quartier neuf n’a pas encore ses habitudes. Personne ne sait qui prévenir, le gardien découvre les codes d’accès, les groupes de discussion parlent du parking. Installez tout de suite un réflexe collectif contre les nuisibles. Le conseil syndical désigne **une personne et une adresse**, le livret d’accueil les cite, et la première réunion y consacre trois minutes. C’est peu, et c’est exactement ce qui manque quand l’affaire arrive au mois d’août.',
          'Les cloisons légères et les gaines partagées ne sont pas des défauts ; elles demandent de fermer les passages. Faites le tour de votre logement avec un tube de mastic : sous l’évier, derrière les toilettes, autour de la VMC, là où un fourreau traverse. Ce travail d’une heure sert aussi contre les odeurs et le bruit.',
          'Le mobilier de terrasse, les poufs d’extérieur, les coussins laissés sous un parasol ne sont pas des refuges pour cette espèce, qui veut un dormeur. Le hamac où l’on fait la sieste non plus, sauf s’il finit roulé sous un lit. Regardez plutôt le local de partage : jouets, étagères, matelas de bébé y attendent un second propriétaire. Une affichette « pas de literie ici » fait davantage pour l’immeuble qu’un contrat annuel.',
        ],
      },
      {
        t: 'Partir le vendredi, rentrer le dimanche : la petite valise qui revient chaque semaine',
        paras: [
          'Porto, Marseille, un mariage à Nantes : le bagage de cabine reste ouvert toute l’année sur la chaise de la chambre. C’est précisément le problème. Un sac qui ne se range jamais n’est jamais vérifié. Donnez-lui une place fixe, loin du lit, en hauteur, **fermeture tirée**. Et inspectez-le à date régulière, le premier dimanche du mois par exemple, avec les doublures retournées.',
          'Sur place, votre routine peut durer deux minutes. Sac dans la salle de bains, coin du drap soulevé, coup d’œil à la tête de lit. Rien ne vous oblige à dévisser quoi que ce soit. Si une trace vous arrête, demandez une autre chambre, à un autre étage. Prenez deux photos avant de sortir, elles vous serviront si un bouton apparaît le mercredi suivant.',
          'De retour, évitez la grande lessive panique. Séparez ce qui a touché le lit de ce qui est resté plié. Tout passe à 60 °C si l’étiquette l’accepte ; un jean brut ou un pull fin attendent au congélateur, 72 heures au moins à −20 °C. Gardez enfin en tête qu’une piqûre peut mettre plusieurs jours à se montrer. Avant d’accuser l’hôtel, comparez avec nos repères sur les [acariens et les punaises](/blog/acariens-ou-punaises-de-lit), deux gênes que l’on confond facilement.',
        ],
      },
      {
        t: 'Seize ans dans le même appartement : l’expérience au service de l’immeuble',
        paras: [
          'Le contraste est frappant. D’un côté des ménages arrivés l’an dernier, de l’autre des locataires du parc social installés depuis 16,4 ans en moyenne. Au Vieux Saint-Ouen, ces habitants connaissent l’immeuble mieux que n’importe quel plan. Ils savent quel placard communique avec la gaine, quel appartement a changé trois fois de famille, quand on a refait les colonnes. **Demandez-leur, ils n’attendent que cela.**',
          'Leur propre logement demande un effort particulier. En seize ans, on a poussé des meubles contre les murs, posé du lino par-dessus le lino, rangé des albums sous le lit. Commencez par un seul côté de la chambre. Deux heures, un voisin, des sacs transparents plutôt que des noirs : on voit ce que l’on garde. Les papiers et les photos ne partent pas à la poubelle ; ils se feuillettent au-dessus d’une nappe blanche.',
          'Pour le traitement, le technicien soulève le lino libre et suit les bords. S’il faut intervenir chez plusieurs voisins, le bailleur fixe une matinée. Proposez votre cuisine comme point de rendez-vous et votre cafetière comme argument : on ouvre plus facilement sa porte quand on vient de boire un café ensemble. Et si quelqu’un refuse, n’insistez pas sur le palier. Prévenez le gestionnaire, dont c’est le rôle, et gardez la relation intacte.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Saint-Ouen : les étapes autour d’un fauteuil chiné',
    intro: 'Prenons un exemple : un couple, un deux-pièces de l’entre-deux-guerres, un siège acheté il y a deux mois et des boutons depuis dix jours.',
    etapes: [
      { t: 'Le soupçon', x: 'Ils retournent le fauteuil et trouvent des peaux vides. Ils le laissent exactement où il est et nous envoient trois images.' },
      { t: 'Le diagnostic à distance', x: 'La punaise est confirmée. Un devis gratuit couvre la chambre et le séjour, avec une ligne pour le siège, et le propriétaire est averti.' },
      { t: 'Les préparatifs', x: 'Linge à 60 °C, étagère du bas vidée, tapis roulé et noué. Personne ne s’assied plus dans le fauteuil, personne ne le couvre.' },
      { t: 'La première intervention', x: 'Un essai de froid derrière le dossier, puis le siège, le lit et le canapé. La vapeur longe ensuite les lames du parquet.' },
      { t: 'Le rendez-vous de confirmation', x: 'Au bout de 10 à 15 jours, le technicien démonte la toile du dessous, cherche des larves et refait les bords de la chambre.' },
      { t: 'L’année tranquille', x: 'Le fauteuil reste, avec une attestation dans le tiroir du bureau. En cas de retour dans une pièce traitée, notre garantie d’un an s’applique.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir contre les punaises de lit à Saint-Ouen-sur-Seine : six bons réflexes',
    intro: 'Aux Puces, on ne paie pas sans avoir retourné l’objet. Pour un traitement des punaises de lit, le principe est le même : regardez l’envers du devis.',
    criteres: [
      { t: 'Demandez ce qui est compris', x: 'Inspection, produit, déplacement, second passage : tout doit entrer dans le total. Chez nous, un studio ou un T1 commence à **290 € TTC**.' },
      { t: 'Parlez de vos meubles', x: 'Un exterminateur habitué aux intérieurs anciens annonce ce qu’il teste, ce qu’il évite et ce qu’il préfère laisser en l’état.' },
      { t: 'Vérifiez l’identité', x: 'Nom de la société, numéro d’immatriculation, coordonnées complètes sur le papier. Une adresse introuvable doit vous arrêter.' },
      { t: 'Réclamez le certificat', x: 'Le **Certibiocide** appartient au technicien, pas au camion. Demandez-le à la personne qui se présente chez vous.' },
      { t: 'Fixez les deux dates', x: 'Le second rendez-vous a lieu dix à quinze jours après le premier. Inscrivez-les ensemble au calendrier, avant même le début.' },
      { t: 'Lisez la garantie', x: 'Un an, pièces traitées, retour sans nouvelle facture : la nôtre tient en quelques lignes. Trop de conditions, et elle ne servirait à rien.' },
    ],
  },
  faq: [
    { q: 'Peut-on rapporter un meuble infesté de punaises de lit au vendeur ?', a: 'Contactez-le d’abord, avec des photos et la preuve d’achat, avant tout déplacement. Transporter le meuble risque de disperser les insectes dans votre immeuble et votre voiture. Laissez-le en place, isolé des couchages si possible. Pour vos droits exacts entre particuliers ou avec un professionnel, renseignez-vous auprès d’une association de consommateurs.' },
    { q: 'Un tapis ancien peut-il contenir des punaises de lit ?', a: 'Oui, surtout sur ses bords et sous sa doublure, s’il a été placé près d’un lit. Inspectez-le au soleil, face puis envers, en insistant sur les franges. Les trous proviennent plutôt des mites ou des anthrènes. Un tapis suspect se roule sur place et attend la visite ; la cryogénie peut le traiter sans le mouiller.' },
    { q: 'Faut-il demander un certificat anti-punaises avant d’acheter un appartement ?', a: 'Aucun diagnostic obligatoire ne porte sur les punaises de lit à ce jour. Vous pouvez toutefois interroger le vendeur par écrit, lire les procès-verbaux de copropriété et demander une attestation si un traitement a eu lieu. En cas de doute sérieux, une inspection avant l’emménagement coûte moins cher qu’un chantier une fois les meubles installés.' },
    { q: 'Le ponçage d’un parquet élimine-t-il les punaises de lit ?', a: 'Non. La machine passe en surface, alors que l’insecte se tient dans les rainures et sous les plinthes. Les vibrations peuvent même le pousser vers une autre pièce. Traitez d’abord à la vapeur sèche, attendez le second passage, puis poncez et rebouchez les joints. Les travaux deviennent alors une vraie protection.' },
    { q: 'Les punaises de lit peuvent-elles vivre dans une boutique de meubles ?', a: 'Elles y survivent un temps, faute de dormeur, cachées dans un siège ou un lit ancien. Un adulte peut jeûner plusieurs mois. C’est pourquoi chaque arrivage doit être examiné et isolé. Les meubles en bois nu présentent moins de risque que les garnitures. En cas de découverte, isolez la réserve et faites inspecter le logement le plus proche.' },
    { q: 'Combien de temps observer un meuble avant de l’installer dans la chambre ?', a: 'Comptez au moins un mois pour un siège rembourré, le temps qu’un œuf éclose et qu’une larve grandisse assez pour laisser des traces. Posez-le sur un drap blanc, à l’écart des lits, et regardez-le chaque semaine. Un bois nu bien inspecté peut entrer plus vite. L’absence de trace rassure sans donner de certitude absolue.' },
  ],
}
export default plus
