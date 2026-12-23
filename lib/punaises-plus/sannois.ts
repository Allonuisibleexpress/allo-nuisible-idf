import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95582',
  signes: {
    titre: 'Punaises de lit à Sannois : apprendre à voir ce qui se cache',
    intro: 'Vous cherchez seul, un soir, avec le téléphone dans une main ? Commencez assis au bord du lit, regardez vers le bas, puis faites le tour. Six images et six endroits où elles prennent sens.',
    items: [
      'On la compare à une graine de lin brune, un peu plus large. Dans une **maison des années 1920**, inspectez le cadre de bois du vieux sommier, surtout sous les bandes de tapissier.',
      'Leur ventre transparent laisse voir le dernier repas, un point rouge au milieu d’un corps pâle. Elles restent près des adultes, dans la même couture, rarement seules.',
      'Groupés par petites poignées, ils résistent au souffle et au chiffon sec. Un studio meublé en recèle parfois sous la **bande antidérapante** du clic-clac.',
      'Si la tache s’étale en brun quand vous l’humidifiez, elle vient d’un insecte qui s’est nourri. Sur un oreiller, cherchez-la dans l’ourlet de la taie, pas au centre.',
      'Difficile d’examiner son propre dos : utilisez deux miroirs ou le retardateur du téléphone. Datez les photos, puis comparez-les au réveil et le soir.',
      'Un amas de ce genre se trouve près d’une fixation : charnière, équerre, agrafe. Dans une résidence, relevez de quel côté du lit il se situe, le mur voisin nous intéresse.',
    ],
  },
  chiffres: {
    titre: 'Sannois en neuf mesures : qui dort où, et face aux punaises de lit, avec qui en parler',
    intro: 'Entre 2017 et 2023, la ville a changé de visage : davantage d’habitants seuls, davantage de studios. Le recensement enregistre ce glissement avec précision, et il modifie la façon dont une infestation se découvre.',
    lignes: [
      { i: 'Personnes vivant seules', v: '4 567 ménages, soit 39,1 %', x: 'Ils étaient 3 132 en 2017. Sans regard extérieur, on hésite : une photo envoyée à un professionnel remplace le deuxième avis.' },
      { i: 'Femmes seules', v: '2 593 ménages, soit 22,2 %', x: 'Plus d’un foyer sur cinq. Vous pouvez demander qu’un proche soit au téléphone pendant l’inspection, cela ne nous gêne pas.' },
      { i: 'Logements d’une pièce', v: '910, contre 591 en 2017', x: 'La hausse est nette. Dans un studio, on traite tout en une fois, puisqu’aucune porte ne sépare le lit du reste.' },
      { i: 'Deux-pièces', v: '2 164, soit 18,9 %', x: 'Le couchage d’appoint se trouve au salon, à côté du sac de l’invité. Il s’inspecte comme un lit à part entière.' },
      { i: 'Achevés entre 1971 et 1990', v: '4 581, soit 40,7 %', x: 'Quatre résidences principales sur dix. Ces immeubles ont des colonnes techniques communes et des loggias où l’on entrepose de vieux meubles.' },
      { i: 'Achevés entre 1919 et 1945', v: '1 306, soit 11,6 %', x: 'Plus d’un sur dix. Sommiers anciens, planchers cloués et chambres sous le toit demandent un œil exercé.' },
      { i: 'Locataires', v: '5 275 ménages, soit 46,0 %', x: 'Près d’un sur deux. Un message daté au propriétaire précède toute dépense de leur part.' },
      { i: 'Habitants de 65 ans et plus', v: '2 913 de 65 à 79 ans, 1 142 de 80 ans ou plus', x: 'Des générations qui reçoivent des soins à domicile et la visite des petits-enfants : deux circulations à garder en tête.' },
      { i: 'Hôtel au 1er janvier 2026', v: '1 établissement, 45 chambres', x: 'Un trois étoiles. À cette échelle, contrôler toutes les têtes de lit une fois par trimestre reste réaliste.' },
    ],
    note: 'Provenance : Insee, recensement de 2023 (et de 2017 pour les comparaisons), hôtels au 1er janvier 2026. Ces effectifs décrivent des logements et leurs occupants ; aucun ne renseigne sur le nombre d’infestations. Voir le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) pour les données de santé publique.',
  },
  logements: {
    titre: 'Punaises de lit à Sannois : la méthode change entre un studio et une maison de la butte',
    intro: 'Trouvez la ligne qui vous correspond. Elle indique le point que nous ouvrirons en premier et le geste qui nous fera gagner du temps.',
    lignes: [
      { l: 'Studio meublé loué à l’année', risque: 'Clic-clac, étagère au-dessus du lit, rideau de séparation', methode: '**Cryogénie** sur tout le couchage, vapeur au sol', preparer: 'Prévenir le bailleur, puisque les meubles sont à lui' },
      { l: 'Trois-pièces dans une résidence de 1971 à 1990', risque: 'Colonne technique, loggia encombrée, cloison mitoyenne', methode: '**Mixte** : froid sur la literie, insecticide ciblé si la colonie est ancienne', preparer: 'Vider la loggia des matelas et coussins, sous housse' },
      { l: 'Maison du parc loti dans les années 1920', risque: 'Sommier à ressorts, plancher cloué, chambre mansardée', methode: '**Vapeur sèche** latte par latte', preparer: 'Ne pas démonter le vieux lit, dégager son pourtour' },
      { l: 'Pavillon du mont Trouillet', risque: 'Palier, coffre à couvertures, chambre des petits-enfants', methode: 'Froid et vapeur dans chaque chambre atteinte', preparer: 'Ouvrir le coffre à couvertures et ne rien en sortir' },
      { l: 'Logement avec lit médicalisé', risque: 'Vérins, protections de matelas, fauteuil releveur', methode: 'Techniques sans insecticide, adaptées aux horaires des soins', preparer: 'Donner le planning des visites de l’infirmière' },
      { l: 'Appartement en garde partagée', risque: 'Lits d’enfants utilisés une semaine sur deux, sacs de va-et-vient', methode: 'Contrôle des chambres occupées ou non, traitement groupé', preparer: 'Convenir de la date avec l’autre parent' },
    ],
    fin: 'Aucune ligne ne correspond ? Les cas mêlés sont courants, comme un studio aménagé dans une maison. Une description courte et une photo suffisent pour un devis gratuit ; la page [prix du traitement](/tarifs/punaises-de-lit) en éclaire les postes.',
  },
  guide: {
    titre: 'Sannois sans punaises de lit : le guide de ceux qui vivent seuls, à deux ou par semaines',
    intro: 'Une ville où l’on vit de plus en plus en petit comité, entre la butte, les boulevards et la ligne J. Ces pages parlent de visites, de vêtements, de vieux sommiers et de sorties. Bref, de la vie normale.',
    blocs: [
      { t: 'Seul face au doute : une méthode en sept matins', paras: [
        'À Sannois, **4 567** ménages se composent d’une seule personne. Quand on vit seul, le doute tourne en rond. On fouille le lit à minuit, on ne trouve rien, on recommence le lendemain, on finit par dormir dans le fauteuil. Cette fatigue est réelle, et elle brouille le jugement plus sûrement que les piqûres.',
        'Remplacez la fouille quotidienne par un protocole court. Premier matin : draps blancs lavés, lit écarté du mur. Du deuxième au sixième : une photo du drap déplié, avant le café, rangée dans le même album. Septième matin : inspection complète du matelas et du sommier, pendant vingt minutes, pas une de plus. À la fin, soit une trace s’est ajoutée, soit l’album est vide et vous pouvez souffler.',
        '**Restez dans votre lit pendant cette semaine.** En migrant vers le canapé, vous donneriez deux adresses à un insecte qui n’en avait qu’une. Si les images montrent des points noirs, transmettez-les. Si elles ne montrent rien et que les boutons continuent, parlez-en à un médecin ou à un pharmacien : la gale, une allergie ou des puces donnent parfois le même tableau. L’article [gale ou punaises de lit](/blog/gale-ou-punaises-de-lit-difference) expose ces différences.',
      ] },
      { t: 'Infirmière, aide à domicile, kiné : la visite de neuf heures', paras: [
        'Dans un logement où l’on reçoit des soins, la porte s’ouvre plusieurs fois par jour. Les professionnels passent d’un domicile à l’autre, posent un sac, s’assoient au bord du lit. Le risque de transport reste limité, car ils n’y dorment pas. Il existe pourtant, dans les deux sens, et il se gère par des gestes très simples.',
        'Installez une chaise en bois ou en métal près de l’entrée, réservée aux sacs et aux manteaux. Le matériel de soin se prépare sur une table, pas sur la couverture. Si votre parent a des punaises, prévenez chaque intervenant par un mot clair, **avant** sa venue : il pourra organiser sa tournée en conséquence. Cacher la situation mettrait en difficulté des personnes dont on a besoin.',
        'Le lit médicalisé demande une attention particulière. Le cadre métallique offre peu de prises, mais les boîtiers, les roulettes et la housse du matelas ont des recoins. Dites-nous les horaires des soins : la séance se place entre deux visites et la literie peut être traitée par le froid, sans dépôt d’insecticide sur le couchage. Un fauteuil releveur, où l’on somnole l’après-midi, sera examiné avec le même soin que le lit.',
      ] },
      { t: 'Deux parents, deux adresses, un seul problème', paras: [
        'Un dimanche sur deux, dix-huit heures, le même sac change de voiture. Quand une punaise se déclare, chaque foyer regarde l’autre. « Ça vient de chez toi. » La phrase est tentante, elle n’a jamais rien réglé.',
        'Prenez les choses par la fin : que faut-il pour que les enfants dorment tranquilles ? Il faut deux inspections la même semaine, une dans chaque logement, avec des photos partagées. Si une seule adresse est touchée, elle reçoit un traitement des punaises de lit et l’autre surveille. Si les deux le sont, on cale les passages **à quelques jours d’écart**, pour que personne ne réinfeste personne.',
        'Pendant ce temps, allégez le sac. Chaque maison garde sa brosse à dents, son pyjama, sa veilleuse. Seuls voyagent les cahiers et une tenue propre. Le doudou unique, irremplaçable, celui qu’on ne peut pas dédoubler, suit un régime strict : lavage à 60 °C si son étiquette le permet, pochette fermée pour le trajet. Et côté facture, chacun reçoit son propre devis, avec sa propre attestation. Les rancunes ont assez de sujets pour ne pas y ajouter celui-là.',
      ] },
      { t: 'Friperie, dons, vide-dressing : la vie d’une veste avant vous', paras: [
        'Acheter des vêtements déjà portés est une excellente habitude, et une punaise n’en fait pas son logis préféré. Elle s’y retrouve par accident, quand la veste est restée des semaines sur un lit ou dans un sac au pied d’un matelas infesté. Le danger ne vient pas du tissu, il vient de la chambre d’où il sort.',
        'Donnez à vos trouvailles un parcours sans détour. Le sac reste noué dans le coffre ou dans l’entrée, puis son contenu passe directement au lave-linge. Le coton et le lin acceptent 60 °C. Pour un manteau de laine, une ceinture ou un sac à main, comptez au moins **72 heures à −20 °C**, dans un sachet fermé. Ensuite seulement, la penderie.',
        'Regardez les endroits que l’on néglige : l’envers du col, la poche intérieure, l’ourlet double, le dessous des épaulettes. Une bottine se tape sur le bord d’un évier, une ceinture se déroule. Si vous vendez à votre tour, faites la même chose avant l’envoi, et ne stockez pas vos colis sous le lit. Dans un studio, un portant installé près de la porte vaut mieux qu’une pile sur la couette. Nos conseils par matière sont réunis dans [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit).',
      ] },
      { t: 'Concert, cinéma, salle d’attente : que risque-t-on assis dans le noir ?', paras: [
        'Près de la gare, une salle de concerts programme depuis 1992. Après le spectacle, une question revient chez ceux qui ont lu trop d’articles : et si le siège était infesté ? Restons mesurés. Un fauteuil de salle ne retient personne huit heures par nuit, il est nettoyé, et l’insecte préfère de loin un dormeur régulier.',
        'Le bon réflexe porte sur le manteau. Gardez-le sur vos genoux ou accrochez-le, plutôt que de le tasser entre deux assises. En rentrant, posez-le à la patère. **Une soirée ne justifie ni lavage général ni insomnie.** Si vous avez remarqué un insecte sur votre siège, photographiez-le et prévenez l’équipe d’accueil, qui a tout intérêt à le savoir.',
        'Ces lieux publics servent parfois de coupable commode. Quand des boutons apparaissent, on repense au dernier fauteuil, au dernier train, à la salle d’attente. Il est plus utile de retracer les nuits que les soirées : où avez-vous dormi, qui a dormi chez vous, quel meuble est entré ? Trois réponses précises valent mieux qu’une longue théorie. Notre article sur les [punaises au cinéma](/blog/punaises-de-lit-cinema) fait la part des choses.',
      ] },
      { t: 'Le lit des grands-parents : sommier à ressorts et matelas de laine', paras: [
        'Dans les maisons bâties sur l’ancien parc, loti pendant les années 1920, on garde parfois le lit de famille. Un cadre en noyer, un sommier à ressorts recouvert de toile, un matelas de laine refait deux fois. On y dort mal et l’on y est attaché, si bien que personne n’ose y toucher.',
        'C’est aussi le couchage le plus difficile à lire. Entre la toile et les ressorts, il y a un volume entier que la main n’atteint pas. Une petite déchirure sous le sommier est une entrée. Inspectez à la lampe, par en dessous, le meuble relevé contre un mur. Cherchez des points sombres autour des clous de tapissier et dans les moulures sculptées. **Ne recousez rien** avant d’avoir regardé.',
        'Bonne nouvelle : ancien ne veut pas dire condamné. Le bois se traite à la vapeur, la toile et la laine reçoivent [le froid](/blog/cryogenie-punaises-de-lit-sommier), et le lit garde sa place dans l’histoire familiale. Il arrive cependant que l’état du sommier rende le résultat incertain. Dans ce cas, nous vous le disons avant de commencer. Garder le cadre et changer le sommier est alors un compromis honnête, moins triste qu’il n’y paraît. L’ancien sommier part sous bâche, étiqueté, jamais sur le trottoir à la vue des amateurs de meubles : un ressort bien fait attire toujours quelqu’un.',
      ] },
      { t: 'Loggias et celliers : la réserve à matelas des immeubles de 1971 à 1990', paras: [
        'Ces résidences ont été généreuses en rangements. Une loggia fermée, un cellier, une cave numérotée. On y met ce que l’on ne jette pas : le matelas d’un fils parti, les coussins de jardin, une couette d’hiver. L’objet attend dehors, personne n’y dort, donc personne n’y pense.',
        'Un matelas froid et sec abrite peu de monde, mais un adulte en jeûne peut y tenir plusieurs mois. Il redevient un problème le jour où l’on rentre l’objet pour dépanner un invité. Avant de le remettre au milieu du salon, déroulez-le en pleine lumière et examinez le tour. S’il porte des traces, n’essayez pas de le descendre à découvert par l’ascenseur : **une bâche fermée, une étiquette « punaises »**, puis l’enlèvement selon les consignes de la résidence.',
        'Le syndic, de son côté, peut rappeler une fois par an que les parties communes ne sont pas un dépôt. Une cave encombrée retarde tout contrôle. Lorsqu’un appartement doit recevoir un traitement des punaises de lit, un cellier vide et une loggia dégagée raccourcissent la séance, limitent les oublis et facilitent la vérification des logements qui l’entourent.',
      ] },
      { t: 'Une lettre au propriétaire, sans colère ni flou', paras: [
        'Près d’un ménage sannoisien sur deux est locataire. Le premier message que vous enverrez comptera, car il sera relu. Trois phrases suffisent : ce que vous avez vu, où, depuis quand. Joignez deux images et demandez une réponse sous une date précise. Pas d’adjectif, pas de menace.',
        'Rappelez que la loi du 6 juillet 1989, article 6, impose de louer un logement **exempt de nuisibles**. Proposez un devis plutôt que d’exiger un nom : le propriétaire décide plus vite quand il a un prix sous les yeux. Si rien ne bouge, le 0806 706 806 vous informera sur la suite. Pendant l’attente, gardez les preuves et évitez les bombes du commerce, qui compliquent la recherche et ne prouvent rien.',
        'Il se peut aussi que votre bailleur ne connaisse rien aux punaises et prenne votre message pour une question de ménage. Répondez par des faits. L’insecte cherche un dormeur, pas la poussière, et il s’installe aussi bien dans un appartement impeccable. Proposez-lui de nous joindre directement : nous lui expliquons la méthode, le déroulement des deux passages et ce qui restera à votre charge, c’est-à-dire **la préparation du linge et l’accès aux murs**. Gardez une copie de chaque échange dans le même dossier que votre bail. Le jour où vous quitterez les lieux, ces papiers montreront que vous avez signalé tôt et laissé faire le nécessaire.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Vaincre les punaises de lit à Sannois : six étapes pour un studio type',
    intro: 'Situation type : une femme de quarante ans, locataire d’un studio meublé près du centre, travaille la journée et trouve une punaise vivante sur son drap un mercredi matin.',
    etapes: [
      { t: 'Mercredi, 7 h : capturer', x: 'Un verre, une feuille de papier, une photo. L’insecte est enfermé dans un bocal. Elle part travailler avec des vêtements pris dans l’armoire et secoués dans la douche.' },
      { t: 'Mercredi midi : écrire deux messages', x: 'Le premier à notre numéro WhatsApp, 07 68 07 72 19. Le second à son propriétaire, avec la même photo. L’ordre importe peu ; la date, elle, doit figurer dans les deux.' },
      { t: 'Réception du devis', x: 'Studio, deux passages compris : **290 € TTC** comme point de départ. Le document est au nom du bailleur, qui le valide.' },
      { t: 'La veille au soir', x: 'Draps et serviettes à 60 °C, trois sacs fermés dans la salle de bains, le dessous du clic-clac libéré. Rien d’autre.' },
      { t: 'La séance en soirée', x: 'Rendez-vous après le bureau, sans supplément. Couchage au froid, plinthes à la vapeur, étagère démontée. Elle dort chez elle, dans son lit, selon les consignes du technicien.' },
      { t: 'Contrôle et repos', x: 'Entre dix et quinze jours plus tard, le second passage a lieu. L’album photo du matin reste vide, l’attestation part chez le propriétaire, la garantie court pendant un an.' },
    ],
  },
  choisir: {
    titre: 'Sannois : comment reconnaître une bonne entreprise de traitement des punaises de lit',
    intro: 'La peur fait accepter n’importe quel devis. Voici six repères concrets, valables pour toute société de désinsectisation, à relire avant de rappeler.',
    criteres: [
      { t: 'Elle vous écoute jusqu’au bout', x: 'Le récit des piqûres, des voyages et des invités oriente la recherche. Une personne pressée au téléphone le sera aussi devant votre sommier.' },
      { t: 'Elle accepte de dire « je ne sais pas encore »', x: 'Sans trace visible, un technicien prudent propose une inspection ou une détection canine sur devis, pas un traitement complet à l’aveugle.' },
      { t: 'Elle chiffre par écrit', x: 'Le devis mentionne le logement, la méthode, les deux dates. Gratuit chez nous, il vous parvient avant que quiconque se déplace.' },
      { t: 'Elle maîtrise plusieurs outils', x: 'Neige carbonique, vapeur, insecticide appliqué par un titulaire du Certibiocide : un exterminateur qui n’a qu’une seule réponse adapte votre logement à sa machine.' },
      { t: 'Elle travaille aux heures où vous êtes là', x: 'Soir, week-end, jour férié : pour une urgence, la question n’est pas un détail. Nous intervenons sans majoration, tous les jours.' },
      { t: 'Elle reste joignable après', x: 'Un an de garantie n’a de valeur que si quelqu’un décroche. Gardez le numéro, l’attestation et le devis dans la même pochette.' },
    ],
  },
  faq: [
    { q: 'Comment savoir si je me fais des idées ou si j’ai vraiment des punaises ?', a: 'Fiez-vous au lit, pas à la peau. Un point noir nouveau, une peau vide ou un insecte capturé apporte une preuve ; une démangeaison, non. Photographiez le drap chaque matin pendant une semaine. Sans aucune trace au bout de ce délai, consultez un médecin et gardez une surveillance légère du sommier.' },
    { q: 'Mon infirmière peut-elle refuser de venir s’il y a des punaises ?', a: 'Prévenez-la d’abord, car les soins se réorganisent mieux avec une information claire. Elle peut placer votre visite en fin de tournée et limiter ce qu’elle pose chez vous. De votre côté, prévoyez une chaise en métal et une surface propre. Informez-la aussi du calendrier du traitement des punaises de lit, afin d’éviter tout chevauchement.' },
    { q: 'Peut-on attraper des punaises en essayant des vêtements d’occasion ?', a: 'Un essayage présente très peu de risques. L’insecte ne vit pas sur le corps et ne s’agrippe pas à la peau comme un pou. Le point sensible est le rangement chez vous : lavez à 60 °C, ou congelez à −20 °C pendant 72 heures au moins, avant de suspendre le vêtement.' },
    { q: 'Que faire d’un matelas stocké sur la loggia depuis un an ?', a: 'Contrôlez-le dehors, en pleine lumière, avant de le rentrer. Coutures, étiquettes, dessous : prenez votre temps. S’il est propre, placez-le dans une housse intégrale. S’il montre des points noirs ou des mues, laissez-le dans une bâche fermée et demandez-nous conseil avant de le jeter ou de le déplacer dans l’immeuble.' },
    { q: 'Le lit de famille en bois massif peut-il être sauvé ?', a: 'Oui, dans bien des cas. Le bois supporte une vapeur sèche appliquée avec soin, et la neige carbonique atteint les moulures. C’est le sommier garni de toile qui pose le plus de difficultés. Envoyez une photo du dessous : nous vous dirons s’il paraît traitable ou s’il vaut mieux remplacer cette partie.' },
    { q: 'Faut-il jeter l’aspirateur utilisé sur des punaises ?', a: 'Non, mais il faut le vider aussitôt. Retirez le sac ou le bac dehors, enfermez son contenu dans un sac plastique noué, puis jetez-le. Nettoyez la brosse et le tube avant de ranger l’appareil loin des chambres. L’aspiration réduit le nombre d’insectes visibles, elle ne détache pas tous les œufs collés.' },
  ],
}
export default plus
