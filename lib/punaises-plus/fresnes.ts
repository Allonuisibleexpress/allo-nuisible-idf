import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94034',
  signes: {
    titre: 'Punaises de lit à Fresnes : six clichés pour inspecter un appartement de résidence',
    intro: 'Imaginez la chambre comme une horloge dont l’oreiller marquerait midi. Tournez lentement autour du lit, dans le sens des aiguilles, et arrêtez-vous dès qu’un détail ressemble à l’une de ces images.',
    items: [
      'À midi, sous l’oreiller et le long de la tête de lit : l’adulte y attend, immobile. Son dos plissé et ses pattes ambrées se voient bien avec le zoom du téléphone.',
      'À une heure, dans les plis de la taie et sous le bouton du matelas. Les larves ont besoin d’un repas de sang avant chaque mue, elles s’éloignent donc peu.',
      'À trois heures, côté chevet. Tirez le tiroir complètement : les œufs se collent sur les glissières en bois ou derrière la façade, dans un angle que l’on ne nettoie pas.',
      'À six heures, au pied du lit. Dans un appartement de la **Peupleraie**, suivez la plinthe jusqu’au tuyau de chauffage : les déjections marquent parfois le passage.',
      'Ce cadran-là est votre peau. Relevez l’emplacement des boutons au réveil et comparez-le à la position du drap ; un bras hors de la couette explique bien des lignes.',
      'Vous avez trouvé le centre de l’horloge : adultes, coques et taches ensemble. Ne démontez rien, fermez la porte du placard et transmettez une vue large de la pièce.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Fresnes : neuf mesures d’une ville de résidences et de jeunes ménages',
    intro: 'Le bâti a peu changé d’allure, ses habitants si. Davantage de locataires, de personnes seules et de petits logements qu’il y a dix ans : l’Insee décrit une ville dont les portes s’ouvrent davantage aux nouveaux venus.',
    lignes: [
      { i: 'Logements achevés de 1946 à 1970', v: '5 080, soit 44,0 % des résidences principales', x: 'Le grand âge des résidences fresnoises : gaines en série, plinthes repeintes, sols posés les uns sur les autres.' },
      { i: 'Habitants de 25 à 39 ans', v: '7 616, soit 25,8 %', x: 'Plus d’un quart de la population, entre premier achat, première poussette et chambres à remeubler.' },
      { i: 'Logements d’une pièce', v: '1 479, soit 12,6 %', x: 'On n’en comptait que 497 en 2012. La kitchenette et le lit se partagent le même mur.' },
      { i: 'Quatre-pièces', v: '2 767, soit 23,5 %', x: 'Trois chambres probables : on demande qui a bougé de lit depuis les premiers boutons.' },
      { i: 'Locataires', v: '6 171 ménages, soit 52,4 %', x: 'Ils étaient 44,7 % en 2012. Le message au propriétaire entre désormais dans plus d’un scénario sur deux.' },
      { i: 'Logements HLM loués vides', v: '3 465, soit 29,4 % des ménages', x: 'Le gardien peut relier trois plaintes que chacun croyait isolées.' },
      { i: 'Personnes vivant seules', v: '5 218, soit 44,0 % des ménages', x: 'Elles gagnent à fixer un rendez-vous de contrôle avec un proche, comme on partirait marcher.' },
      { i: 'Emménagés depuis moins de deux ans', v: '1 241 ménages, soit 10,5 %', x: 'Un sur dix. Avant de percer le mur, regardez les anciens trous laissés par la tête de lit précédente.' },
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 179 chambres', x: 'Tous deux classés trois étoiles. Le même contrôle doit s’appliquer un soir de semaine et un soir complet.' },
    ],
    note: 'Lire ces lignes comme un portrait du logement, établi par l’Insee avec le recensement de 2023, le rappel de 2012 et les hôtels ouverts au 1er janvier 2026. Elles n’indiquent pas combien d’appartements ont des punaises. Pour les connaissances sanitaires et nationales, voyez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Votre appartement à Fresnes et les punaises de lit : cachettes, méthode, préparation',
    intro: 'Deux logements au même étage peuvent demander deux approches, selon les meubles, les travaux passés et le nombre de dormeurs. Le tableau part de situations types observables dans les résidences et les maisons de la ville.',
    lignes: [
      { l: 'Quatre-pièces à la Peupleraie', risque: 'Colonne de chauffage, parquet collé, trois chambres', methode: 'Protocole **mixte** après examen de chaque lit', preparer: 'Repérer sur un plan qui dort dans quelle pièce' },
      { l: 'Studio réaménagé dans une résidence ancienne', risque: 'Coffrage neuf, banquette, cloison mince', methode: '**Froid** sur le couchage, vapeur au bas des murs', preparer: 'Indiquer où se trouvait la cloison avant les travaux' },
      { l: 'Logement social aux Tourvoies', risque: 'Porte palière, radiateur, canapé convertible', methode: 'Traitement ciblé et contrôle décidé avec le bailleur', preparer: 'Prévenir le gardien du jour et de l’étage' },
      { l: 'Appartement avec jeunes enfants à Charcot-Zola', risque: 'Lit évolutif, matelas à langer, peluches', methode: '**Cryogénie**, sans insecticide sur les couchages', preparer: 'Remplir un seul bac avec les jouets en tissu' },
      { l: 'Maison près des Prés de la Bièvre', risque: 'Palier, chambre d’amis, bureau sous les toits', methode: '**Vapeur sèche** sur les bois, froid sur les lits', preparer: 'Fermer les chambres inutilisées sans les vider' },
      { l: 'Appartement neuf à la Cerisaie', risque: 'Tête de lit fixée, placard coulissant, lit d’appoint', methode: 'Neige carbonique et inspection des rails', preparer: 'Dévisser les caches faciles, laisser les prises fermées' },
    ],
    fin: 'Des travaux sont prévus ? Mentionnez-les avant de demander un prix : une façade isolée par l’extérieur ou des plinthes neuves modifient l’ordre des opérations. Un devis gratuit vous est remis pour toute surface au-delà du T1, comme l’indique notre [grille contre les punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Résidence, travaux, vie de famille : vivre à Fresnes sans laisser de place aux punaises de lit',
    intro: 'Dix-sept grands ensembles, des immeubles neufs et quelques rues de maisons : la ville se lit de l’intérieur. Voici sept sujets que l’on aborde rarement avant d’en avoir besoin.',
    blocs: [
      {
        t: 'Lire son immeuble depuis sa chambre : la leçon d’anatomie',
        paras: [
          'Un appartement des années d’après-guerre possède des artères. Le tuyau de chauffage qui traverse le plafond, la gaine de la salle de bains, le fourreau des câbles : chacun relie votre étage au suivant. Mettez-vous au centre de la pièce et suivez ces lignes du regard. Là où un tube entre dans une paroi, cherchez un jour, même mince. Une punaise n’a pas besoin d’une porte.',
          'Dessinez ensuite ce que vous avez vu. Sur une feuille, placez le lit, le tuyau, la prise, la cloison mitoyenne. Notez de quel côté se couche la personne la plus piquée. Ajoutez le sens d’ouverture de la porte et la place du radiateur. Ce croquis aide à choisir le premier mur à examiner et indique quel voisin interroger. À la Peupleraie comme aux Thibaudes, un schéma propre vaut mieux qu’une longue explication dans l’ascenseur.',
          'Ne rebouchez pas ces passages tout de suite. Un mastic posé avant le traitement des punaises de lit peut enfermer l’insecte dans le mur ou le pousser vers une autre pièce. La bonne séquence est connue : inspection, premier passage, second passage, surveillance, puis joint. Le syndic ou le bailleur peut ensuite profiter du compte rendu pour réparer toute la colonne, au lieu d’un seul trou chez vous.',
        ],
      },
      {
        t: 'Rénover sans enfermer : l’ordre des travaux après une infestation',
        paras: [
          'Changer les fenêtres, isoler, coller un nouveau sol : une résidence ancienne vit au rythme des chantiers. L’artisan arrive avec ses outils, déplace le lit vers le salon, entasse les rideaux. Si des punaises se trouvaient dans la chambre, elles viennent de découvrir l’appartement. Signalez donc toute infestation, même passée, avant de confirmer la date du chantier.',
          'Demandez à voir les parois ouvertes. Quand la plinthe est déposée ou le coffrage retiré, une cachette habituellement inaccessible apparaît pour quelques heures. Une photo suffit parfois à nous dire s’il faut intervenir. Un traitement des punaises de lit à cet instant sera plus précis qu’après trois couches de peinture. Prévoyez simplement un peu de marge entre notre second passage et l’enduit final.',
          'À la fin, faites des choix de bon sens. Un joint continu au pied des murs, un nombre réduit de baguettes décoratives, un lit que l’on peut avancer d’une main. L’esthétique n’y perd rien. Conservez aussi les photos prises pendant les travaux : le jour où un doute reviendra, elles montreront ce qui se cache derrière la belle surface blanche.',
        ],
      },
      {
        t: 'Jeunes parents fresnois : une nouvelle chambre à chaque saison',
        paras: [
          'Entre 25 et 39 ans, on change de lit d’enfant plus vite que de voiture. Couffin prêté, lit à barreaux acheté à une collègue, puis lit évolutif deux ans après. Tenez une fiche pour chaque meuble : qui l’a donné, quand, ce qui a été contrôlé. Elle vous servira encore au moment de le transmettre à la famille suivante, avec une réponse franche à la question des punaises.',
          'Avant le premier usage, dévissez les éléments et rangez les vis dans une assiette. Les trous restés vides se regardent à la lampe, les barreaux s’essuient un à un. Lavez les tissus à 60 °C, laissez sécher complètement, montez le lit loin d’un radiateur ou d’un rideau. Remplacez le matelas, dont la mousse ne permet pas un contrôle convaincant.',
          'Votre assistante maternelle ou un grand-parent dispose aussi d’un lit pour la sieste. Si une infestation est confirmée, donnez-leur l’information le soir venu, sans détour. Ils pourront laver la turbulette, examiner le couchage et protéger les autres enfants. L’accueil peut continuer en respectant leur organisation. Pour les tout-petits, notre dossier [bébé et punaises de lit](/blog/punaises-de-lit-bebe) complète ces repères.',
        ],
      },
      {
        t: 'Sac de sport, vestiaire, tatami : bouger sans ramener d’intrus',
        paras: [
          'Un sac de judo passe du coffre au vestiaire, du vestiaire à la chambre. Il y reste jusqu’au mercredi suivant, humide, entre le lit et le bureau. Le risque de croiser une punaise au gymnase demeure faible, car personne n’y dort. L’erreur consiste plutôt à garder ce sac contre un lit déjà touché, puis à le promener toute la semaine.',
          'Donnez-lui une adresse fixe : un crochet dans l’entrée, le balcon, une étagère ouverte. Videz-le le soir même, lavez la tenue, retournez la poche à chaussures. Pour un déplacement avec nuitée, joignez un grand sac plastique fermable ; il recevra le duvet et le linge du tournoi. Au retour, le duvet se déplie dans la baignoire et non sur le tapis de la chambre.',
          'Dirigeant de club, évitez les mesures spectaculaires. Un cas chez un licencié n’impose pas de vider les vestiaires. Demandez-lui de contrôler son lit et de vider son casier, puis regardez les bancs rembourrés, les tapis empilés, le canapé du club-house, puis demandez un avis si une trace se confirme. Informez les familles avec sobriété, sans nom. Le moyen le plus utile reste le plus simple : chacun suspend ses affaires, personne ne les mélange au sol.',
        ],
      },
      {
        t: 'Compter ce que coûte l’attente, sans se faire peur',
        paras: [
          'Une bombe, puis une housse bon marché, puis un second spray. La dépense se fait par petits morceaux et passe inaperçue. L’Anses évalue à 866 € par an le coût moyen pour un foyer concerné. Ce chiffre national n’annonce pas votre facture ; il rappelle que trois mois d’essais peuvent coûter plus que prévu, alors que les œufs continuent d’éclore.',
          'Dressez deux colonnes avant de passer à la caisse. Dans la première, ce qui restera utile : une housse solide, des sacs, un lavage à 60 °C, un devis gratuit. Dans la seconde, ce qui promet une chambre nettoyée en une nuit. Barrez-la, et lisez plutôt [ce que valent les insecticides](/blog/insecticide-punaises-de-lit) avant d’en acheter un. Si votre budget est serré, dites-le dès l’appel et demandez ce qui peut être préparé sans achat.',
          'Pour un studio ou un T1, l’intervention commence à 290 € TTC, deux passages compris. Au-delà, le devis d’un traitement des punaises de lit précise les pièces, et rien ne vous oblige à répondre dans la minute. Locataire, transmettez-le d’abord à votre propriétaire, qui doit un logement sans nuisibles. Copropriétaire, gardez une facture distincte pour votre lot. L’attente la plus chère est celle où chacun croit que l’autre a appelé.',
        ],
      },
      {
        t: 'Après le traitement : retrouver le sommeil autant que la chambre',
        paras: [
          'Un traitement des punaises de lit se termine aussi dans la tête. Le technicien est reparti, le lit est refait, et pourtant vous vérifiez l’oreiller trois fois. C’est humain. La peau peut encore réagir à une piqûre ancienne, une peluche noire devient un insecte dans la pénombre. Donnez un cadre à cette vigilance, comme on le ferait après un cambriolage : un contrôle le dimanche, cinq minutes, avec une bonne lampe. Le reste de la semaine, le lit redevient un lit.',
          'Tenez un tableau à trois cases : rien, un doute, une preuve. Une tache qui ne bouge pas depuis le premier passage va dans la première. Un bouton seul reste un doute. Une punaise vivante, une nouvelle mue ou un point frais sur une taie propre passent dans la troisième et déclenchent un appel. Cette façon de noter calme les nuits et nous donne des informations exploitables.',
          'Ne déplacez pas les meubles tous les deux jours, et ne pulvérisez aucun produit par-dessus notre travail. Laissez agir la méthode jusqu’au second passage. Si l’angoisse s’installe malgré l’absence de trace, parlez-en à un médecin ou à un proche ; le manque de sommeil compte autant que l’insecte. Pour savoir quoi attendre et à quel moment, relisez [combien de temps dure le problème](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
      {
        t: 'L’assemblée générale : préparer un vote qui servira un jour',
        paras: [
          'En copropriété, on parle d’ascenseur, de toiture, rarement d’insectes. L’absence de règle se paie le jour où trois paliers se plaignent. Demandez au conseil syndical d’inscrire un point simple à l’ordre du jour : à qui écrire, sous quel délai le gardien transmet, comment proposer un contrôle aux logements mitoyens. Personne n’est mis en cause, puisqu’il n’y a encore aucun cas.',
          'Séparez clairement les dépenses. Chaque propriétaire règle son lot, le syndicat prend en charge les espaces communs s’ils sont touchés. Un bailleur garde ses obligations envers son locataire. Prévoyez aussi un modèle de message, neutre, avec les gestes à éviter : bombe dans la gaine, matelas sans emballage dans le hall, porte laissée close le jour de l’inspection.',
          'Le vote terminé, donnez la règle aux nouveaux arrivants avec les codes de l’immeuble. Dix lignes suffisent, glissées avec le badge et le plan des caves. Quand le premier signalement tombera, le syndic pourra demander un devis pour plusieurs appartements et organiser une même journée. Pour l’autre versant de la question, celui de la facture entre locataire et propriétaire, gardez notre article [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans une résidence de Fresnes : les étapes d’un quatre-pièces',
    intro: 'Prenons un T4 au cinquième étage, loué par un couple avec deux enfants. Un tuyau traverse la chambre des parents, et le voisin du dessous a reçu un traitement récemment.',
    etapes: [
      { t: 'Le relevé', x: 'Le couple photographie la plinthe près du tuyau, dessine la chambre et nous envoie le tout avec l’âge des enfants.' },
      { t: 'La décision', x: 'Devis gratuit adressé aux locataires et au propriétaire. Ce dernier contacte le bailleur du dessous pour connaître la date de l’ancien traitement.' },
      { t: 'La mise à distance', x: 'Lits avancés de vingt centimètres, linge à 60 °C, peluches en bac fermé. Le trou autour du tuyau reste ouvert pour l’instant.' },
      { t: 'L’intervention', x: 'Froid sur les quatre couchages, vapeur le long du mur, insecticide limité à la fente technique si l’examen le justifie.' },
      { t: 'La relecture', x: 'Le second passage arrive dix à quinze jours après. Croquis en main, nous contrôlons les mêmes points et les éclosions possibles.' },
      { t: 'La fermeture', x: 'Une fois la surveillance rassurante, le joint du tuyau est posé. Attestation rangée, garantie d’un an ouverte pour les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Société contre les punaises de lit à Fresnes : six questions qui font gagner du temps',
    intro: 'Un exterminateur ne se choisit pas à la taille de son logo. Posez ces questions dans l’ordre, au calme, et demandez à la société de désinsectisation de répondre avec des mots que tout le palier pourrait comprendre.',
    criteres: [
      { t: 'Que contient le devis ?', x: 'Les pièces, les deux passages, la méthode, le total. Le premier tarif est de **290 € TTC** pour un studio ou un T1.' },
      { t: 'Travaillez-vous avec les résidences ?', x: 'L’entreprise doit savoir parler au gardien, au syndic et au bailleur, sans vous demander de porter tous les messages.' },
      { t: 'Puis-je voir le certificat ?', x: 'Le **Certibiocide** du technicien prouve qu’il peut utiliser des insecticides professionnels. Un document lisible, pas une simple mention.' },
      { t: 'Que ferez-vous sans produit ?', x: 'La vapeur sèche et la neige carbonique ont chacune leurs surfaces. Faites préciser celles du lit, du canapé et de la plinthe.' },
      { t: 'Qui décide en cas d’urgence ?', x: 'Nourrisson, personne fragile, logement à rendre : exposez votre priorité. Nous travaillons 7j/7, week-end et soir au même prix.' },
      { t: 'Que se passe-t-il ensuite ?', x: 'Une garantie écrite d’un an, une attestation, un numéro qui répond. Lisez les conditions avant la visite plutôt qu’après.' },
    ],
  },
  faq: [
    { q: 'Peut-on faire des travaux d’isolation pendant un traitement contre les punaises de lit ?', a: 'Mieux vaut attendre la fin des deux passages. Les ouvriers déplacent les meubles, ouvrent les cloisons et peuvent disperser l’insecte. Si le chantier est imposé par la résidence, donnez-nous ses dates : nous adapterons l’inspection. Des murs ouverts offrent parfois un bon accès, à condition que le traitement soit réalisé avant de les refermer.' },
    { q: 'Pourquoi ai-je encore des boutons après le passage du technicien ?', a: 'Une ancienne piqûre peut réagir avec retard, et des larves peuvent sortir d’œufs restés cachés avant la seconde visite. Notez la date, photographiez la peau et regardez si une trace nouvelle apparaît sur le drap. Ne pulvérisez rien. Prévenez-nous si vous voyez un insecte vivant ou si les boutons se multiplient.' },
    { q: 'Mon assistante maternelle doit-elle savoir que nous avons des punaises de lit ?', a: 'Oui, dites-le-lui rapidement afin qu’elle puisse contrôler les affaires qui font le trajet. Apportez des vêtements lavés à 60 °C dans un sac propre, et laissez le doudou de la maison chez vous s’il n’a pas été traité. Elle gardera un œil sur le lit de sieste, sans avoir à interrompre l’accueil par principe.' },
    { q: 'Un ascenseur peut-il transporter des punaises de lit entre les étages ?', a: 'La cabine n’est pas un lieu de vie pour elles, mais un matelas ou un sac peut les transporter avec lui. Emballez entièrement tout meuble suspect avant de le sortir et évitez de le frotter contre les parois. Aspirez la cabine en cas de doute. Les conduits, les seuils et les meubles déplacés restent des chemins plus plausibles.' },
    { q: 'Faut-il reboucher les trous autour des tuyaux avant votre venue ?', a: 'Non, laissez-les accessibles pour l’inspection. Le trou peut servir de passage ou de cachette, et nous devons pouvoir le voir. Une fois les deux passages terminés, le bailleur ou un artisan pourra poser un joint adapté au tuyau. Ne bloquez jamais une grille de ventilation : elle est nécessaire au logement et relève d’un autre traitement.' },
    { q: 'Combien de voisins faut-il prévenir dans une grande résidence de Fresnes ?', a: 'Commencez par les logements qui touchent le vôtre : les côtés, le dessus, le dessous. Ajoutez la porte d’en face et le gardien. Si l’un d’eux signale des traces, le bailleur ou le syndic peut élargir le contrôle à la colonne. Restez factuel, protégez les noms et donnez la date de votre propre rendez-vous.' },
  ],
}
export default plus
