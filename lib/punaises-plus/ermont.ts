import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95219',
  signes: {
    titre: 'Ermont : à quoi ressemblent les punaises de lit, et où elles se tiennent chez vous',
    intro: 'Un quart d’heure, une lampe et un ruban adhésif transparent : c’est tout le matériel nécessaire pour une première fouille. Collez ce que vous trouvez sur une feuille blanche, puis comparez avec ces six images.',
    items: [
      'Un petit ovale roux, aplati comme une lentille, de 5 à 7 mm. Dans une copropriété des années 1970, dévissez la patère ou l’applique la plus proche de l’oreiller : l’arrière fait un abri sombre et tiède.',
      'Blondes, à peine visibles, elles mesurent de 1,5 à 4,5 mm. Dans un lit d’enfant sous les **combles du Gros Noyer**, inspectez les rainures où s’emboîte la barrière.',
      'On dirait du sucre semoule resté collé. Une femelle les dépose dans le bois brut, là où le vernis s’arrête : dessous de latte, chant d’un tiroir, dos du chevet.',
      'De minuscules traces brunes, plus denses vers l’angle du matelas. Si vous dormez contre une cloison, suivez aussi le bord du papier peint sur la largeur du lit.',
      'Des boutons au réveil, sur un bras ou une épaule qui dépassait de la couette. Dans un couple, il arrive qu’un seul des deux réagisse : l’autre est peut-être piqué sans le savoir.',
      'Peaux vides, œufs, insectes et taches sur quelques centimètres : le quartier général est là. Refermez le lit tel quel et envoyez l’image avant de toucher aux draps.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit : ce que les chiffres du logement disent d’Ermont',
    intro: 'Personne ne tient le compte des punaises ermontoises. Le recensement montre en revanche une ville serrée, où l’on reste longtemps et où les petits logements se multiplient. Trois traits qui changent la manière de chercher.',
    lignes: [
      { i: 'Deux-pièces', v: '2 030, contre 1 250 en 2012', x: 'La plus forte poussée du parc ermontois. Une seule chambre, un salon juste derrière la porte : on y contrôle toujours les deux.' },
      { i: 'Appartements', v: '9 480, soit 71,6 %', x: 'Des planchers et des gaines en commun. Avant de fixer le périmètre, nous demandons qui dort de l’autre côté du mur.' },
      { i: 'Logements achevés entre 1971 et 1990', v: '4 444, soit 35,3 %', x: 'La période la mieux représentée ici. Moquettes d’origine, plinthes en bois et coffres de volets sont à passer en revue.' },
      { i: 'Ménages installés depuis dix ans ou plus', v: '6 266, soit 49,2 %', x: 'Chez eux, l’insecte arrive rarement par un déménagement : interrogez plutôt le dernier voyage ou le dernier meuble acheté.' },
      { i: 'Ancienneté moyenne en HLM', v: '16,0 ans', x: 'Une longue occupation remplit les placards. Mieux vaut commencer le tri dès la prise de rendez-vous que la veille au soir.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '1 119, soit 8,8 %', x: 'Un flux modeste, mais un moment sensible : pendant un mois, un regard hebdomadaire sur le sommier suffit.' },
      { i: 'Enfants de moins de 15 ans', v: '6 010, soit 20,4 % des habitants', x: 'Un habitant sur cinq dort dans un petit lit, un lit mezzanine ou un lit à barreaux : trois modèles pleins de perçages.' },
      { i: 'Femmes et hommes vivant seuls', v: '4 704 ménages, soit 37,1 %', x: 'Aucun témoin à la maison pour confirmer les piqûres. La photo du drap, matin après matin, remplace l’avis du conjoint.' },
      { i: 'Hôtels au 1er janvier 2026', v: '0', x: 'Vos visiteurs dorment donc chez vous, sur le canapé ou le lit pliant. Ce couchage mérite le même contrôle que le vôtre.' },
    ],
    note: 'Valeurs de l’Insee : recensement de 2023 pour les logements et les habitants, 1er janvier 2026 pour l’hôtellerie. Elles décrivent la ville, elles ne disent pas combien de foyers sont touchés. Les données nationales sur l’insecte sont réunies dans notre [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'À chaque logement ermontois son traitement contre les punaises de lit',
    intro: 'Quatre gares, un vieux centre, des résidences et des rues de pavillons : le terrain change en dix minutes de marche. Cherchez la situation la plus proche de la vôtre.',
    lignes: [
      { l: 'Deux-pièces neuf près d’Ermont-Eaubonne', risque: 'Lit coffre, canapé livré récemment, dressing ouvert', methode: '**Neige carbonique** sur la literie, vapeur le long des plinthes', preparer: 'Garder les cartons fermés et regroupés dans une seule pièce' },
      { l: 'Quatre-pièces d’une copropriété des années 1970', risque: 'Moquette tendue, coffre de volet, cloison du voisin', methode: 'Protocole **mixte** si la colonie est ancienne', preparer: 'Prévenir le syndic, dégager une bande de cinquante centimètres au pied des murs' },
      { l: 'Appartement HLM occupé depuis longtemps', risque: 'Armoires pleines, matelas superposés, couloir encombré', methode: 'Traitement pièce après pièce, avec inspection des logements contigus', preparer: 'Trier un placard par jour, sans rien sortir de la chambre à découvert' },
      { l: 'Maison ancienne autour de Saint-Flaive', risque: 'Plancher à lames, escalier de bois, poutres', methode: '**Vapeur sèche** dans les joints, à vitesse lente', preparer: 'Retirer les tapis et les laver si leur tissu le permet' },
      { l: 'Pavillon du Gros Noyer', risque: 'Chambres sous pente, trappe, placard de soupente', methode: 'Froid et vapeur à chaque niveau, dans la même séance', preparer: 'Libérer l’accès aux rangements bas, laisser les lits montés' },
      { l: 'Domicile d’une assistante maternelle', risque: 'Lits parapluie, tapis d’éveil, canapé des siestes', methode: 'Froid et vapeur, sans insecticide sur les couchages', preparer: 'Laver les turbulettes à 60 °C, isoler les doudous par famille' },
    ],
    fin: 'Un doute sur la bonne ligne ? Indiquez-nous l’étage, le nombre de chambres et joignez deux photos. Le devis pour un traitement des punaises de lit est gratuit, et la page des [tarifs](/tarifs/punaises-de-lit) explique ce qui le fait varier.',
  },
  guide: {
    titre: 'Ermont au quotidien : huit moments pour tenir les punaises de lit à distance',
    intro: 'Pas de grand ménage permanent ici, mais des gestes placés au bon endroit : le jour où deux foyers n’en font plus qu’un, la veille d’une assemblée générale, le matin où un bébé s’endort chez sa nourrice.',
    blocs: [
      { t: 'Vivre à deux : quand deux appartements se versent dans un deux-pièces', paras: [
        'Il apporte son canapé, elle garde son lit, et chacun a sa valise pleine de pulls. En un samedi, deux logements qui n’avaient aucun lien partagent la même chambre. Les deux-pièces sont passés de 1 250 à **2 030** à Ermont entre 2012 et 2023 : ce scénario n’a rien de rare. Il a une particularité : si une punaise se montre un mois plus tard, personne ne sait de quel côté elle est venue.',
        'Réglez la question avant le camion. Que chacun retourne son propre matelas, chez lui, et photographie les quatre angles. C’est une vérification mutuelle, pas un interrogatoire. Si une des deux literies présente des points noirs, l’autre part devant et celle-là attend. On évite ainsi de contaminer un meuble sain et de se demander, à la première rougeur, à qui la faute.',
        'Le jour venu, montez **un seul lit**. Le second sommier, gardé « pour plus tard » derrière une porte, deviendrait une réserve que personne n’inspecte. Donnez-lui une housse intégrale ou un départ immédiat. Quant aux vêtements, le plus simple est de les laver avant de les mélanger : une machine chaude par sac, et chaque tiroir se remplit avec du linge dont on connaît l’histoire. Notre article sur le [traitement des vêtements](/blog/traiter-vetements-punaises-de-lit) précise les températures selon les tissus.',
      ] },
      { t: 'Résidence neuve près de la gare : cent emménagements dans le même ascenseur', paras: [
        'Autour de la gare d’Ermont-Eaubonne, certains bâtiments comptent plus de cent logements. Les murs sont neufs, l’insecte n’a donc pas pu y attendre les premiers occupants. Il arrive autrement : en quelques semaines, des dizaines de familles font monter leurs matelas par la même cabine, les posent dans le même hall, les appuient contre le même mur du palier.',
        'Vous ne contrôlez pas la literie des autres, mais vous pouvez soigner la vôtre. Housse fermée du départ à l’arrivée, montée directe, aucune halte dans les parties communes. Une fois chez vous, ouvrez la housse dans la chambre et regardez le passepoil avant de poser le matelas. Faites la même chose pour les meubles livrés en retour d’exposition ou reconditionnés, car ils ont déjà connu d’autres pièces.',
        'Dans un immeuble qui se remplit, **l’information circule moins vite que les cartons**. On ne connaît pas encore le voisin, le conseil syndical vient d’être élu, chacun croit être seul concerné. Un message sobre au gestionnaire, avec le numéro du bâtiment et une photo, permet de savoir si une autre alerte existe déjà. Prise à ce stade, une infestation tient généralement dans une chambre, et le traitement des punaises de lit s’y limite.',
      ] },
      { t: 'Lit parapluie, sieste, turbulette : les couchages des tout-petits', paras: [
        'Une assistante maternelle ouvre sa porte à plusieurs familles chaque matin. Un sac à langer se pose, une peluche sort, un manteau s’accroche à côté de cinq autres. Rien de tout cela n’est inquiétant en soi. Il faut simplement que les affaires d’un enfant ne passent pas la nuit au contact du couchage d’un autre.',
        'Trois habitudes tiennent sans effort. Une caisse en plastique par enfant, avec couvercle. Un drap de sieste attribué, lavé à 60 °C, jamais prêté. Et chaque vendredi, au moment de replier le lit parapluie, un coup de lampe dans les angles de la toile et sous le petit matelas pliable. Le velcro du fond est l’endroit que tout le monde oublie : on l’ouvre, on regarde, on referme.',
        'Si un parent annonce des punaises chez lui, **remerciez-le de l’avoir dit**. L’enfant peut continuer à venir. Demandez que le sac reste à la maison pendant la durée du traitement et que les vêtements sortent du lave-linge le matin même. Chez vous, une fouille des couchages suffit tant que rien n’est trouvé. En cas de découverte, le froid et la vapeur évitent tout résidu sur les lits, comme l’explique notre page sur les [punaises de lit et les bébés](/blog/punaises-de-lit-bebe).',
      ] },
      { t: 'Dormir sous le toit, du Gros Noyer à Saint-Prix', paras: [
        'Dans les pavillons du nord de la ville, la place gagnée l’a été vers le haut. Une trappe devient escalier, un grenier devient chambre d’adolescent. Le résultat est charmant et compliqué à inspecter : lambris qui descendent jusqu’au sol, placards bas dans la soupente, lit poussé contre la pente faute de recul.',
        'L’adolescent, de son côté, n’alertera personne. Il mettra ses boutons sur le compte de l’acné ou d’un moustique, et il aura parfois raison. Convenez d’une règle claire : une fois par mois, on tire le lit au milieu ensemble et on regarde la tranche du sommier. Deux minutes, sans commentaire sur l’état du sol. Les vêtements en boule ne créent pas de punaises ; ils leur donnent seulement plus d’endroits où se tenir.',
        'S’il y a des traces, ne redescendez rien. Une couette traînée dans l’escalier passe devant chaque porte de l’étage inférieur. **Fermez la porte des combles** et laissez l’occupant y dormir jusqu’à la visite, aussi étrange que cela paraisse : l’insecte reste près de lui au lieu de partir à sa recherche. Le bois du lambris reçoit la vapeur, la literie le froid. Pour repérer les bons recoins en nous attendant, la page sur [les cachettes des punaises](/blog/ou-se-cachent-les-punaises-de-lit) donne un ordre de recherche.',
      ] },
      { t: 'Seize ans dans le même HLM : traiter sans vider une vie', paras: [
        'Un locataire HLM ermontois habite son logement depuis **16,0 ans** en moyenne. Les enfants ont grandi là, l’un d’eux est revenu, les cartons d’une tante sont restés. Quand le mot « punaises » tombe, la première peur n’est pas l’insecte. C’est l’idée de devoir tout jeter.',
        'Disons-le nettement : on ne vide pas un appartement pour un traitement. Nous avons besoin de voir le tour des lits, le bas des murs et l’arrière des meubles qui touchent un couchage. Le buffet de la salle à manger, les papiers, la vaisselle peuvent rester à leur place. Commencez par le dessous des lits, un sac à la fois, puis le bas de la penderie. Si vous vous fatiguez, arrêtez-vous et dites-le-nous.',
        'Côté démarches, prévenez l’organisme par écrit et conservez une copie. Le propriétaire doit un logement exempt de nuisibles ; le **0806 706 806** renseigne les locataires qui ne savent pas par où commencer. Demandez aussi si d’autres signalements existent dans votre entrée. Un étage où trois familles se connaissent depuis quinze ans a un avantage que les immeubles neufs n’ont pas : on peut frapper à la porte et en parler autour d’un café. Le dossier [logement social](/blog/punaises-de-lit-hlm-logement-social) reprend chaque étape du courrier à la visite.',
      ] },
      { t: 'Copropriété des années 1970 : un point de dix minutes à l’assemblée générale', paras: [
        'Plus d’un tiers des résidences principales d’Ermont datent de 1971 à 1990. Ces immeubles ont leurs habitudes : un syndic, un carnet d’entretien, une réunion par an où l’on parle du ravalement. Les punaises n’y figurent jamais, sauf l’année où il est trop tard et où deux copropriétaires s’accusent à voix haute.',
        'Proposez l’inverse : aborder le sujet **quand tout va bien**. Dix minutes suffisent pour décider qui reçoit les alertes, qui choisit l’entreprise et comment on demande l’accès aux appartements voisins. Le traitement d’un lot privé regarde son propriétaire ; celui des parties communes relève de la copropriété. Écrire cette répartition noir sur blanc évite deux mois d’échanges le jour où un cas se présente.',
        'Ajoutez une consigne pour les encombrants. Un sommier abandonné au local à vélos peut contaminer celui qui le récupère « parce qu’il est encore bon ». Une étiquette, une date d’enlèvement, une bâche fermée : la copropriété y gagne en propreté et en tranquillité. Pour les immeubles qui veulent un interlocuteur régulier, nos formules sont décrites sur la page [professionnels](/professionnels). Une détection canine des étages concernés peut également être chiffrée, sur devis, quand les témoignages se contredisent.',
      ] },
      { t: 'Un seul piqué dans la famille : l’enquête du petit déjeuner', paras: [
        'Le père a trois boutons au poignet, la mère et les deux filles n’ont rien. On en conclut que ce n’est pas la literie. Le raisonnement est faux : la peau de chacun répond à sa façon, parfois après plusieurs jours, parfois pas du tout. Une personne indemne peut très bien dormir sur le lit touché.',
        'Tenez plutôt un relevé sur la porte du réfrigérateur, avec le prénom, la date et l’endroit du bouton. À côté, notez ce que montre le drap. Au bout d’une semaine, **la colonne du drap compte davantage** que celle des boutons. Si seules les piqûres s’accumulent, sans un point noir ni une peau vide, un avis médical s’impose autant qu’une fouille ; la comparaison entre [punaise, puce et moustique](/blog/piqures-punaise-puce-ou-moustique-difference) aide à préparer la discussion.',
      ] },
      { t: 'La valise que l’on prête à toute la famille', paras: [
        'Aucun hôtel n’est recensé à Ermont, mais les Ermontois voyagent, et ils se prêtent leurs bagages. La grande valise bleue part à Lisbonne avec une cousine, revient au grenier, repart au ski avec un neveu. Elle a connu plus de chambres que son propriétaire. Or c’est dans la doublure, sous la fermeture à glissière et autour des roulettes que l’insecte se tient.',
        'Au retour d’un prêt, ne la rangez pas sur l’armoire. Ouvrez-la dans la baignoire, brossez les coutures, aspirez les soufflets, puis jetez aussitôt le contenu de l’aspirateur dans un sac fermé. Un grand sac plastique noué fait ensuite un très bon rangement. Il empêche surtout une valise douteuse de passer l’hiver **au-dessus de votre lit**, l’endroit où presque tout le monde la met.',
        'Même prudence pour le sac de sport d’un interne ou le duvet d’une colonie. Le duvet se lave selon son étiquette, ou passe au moins 72 heures à −20 °C s’il tient dans le congélateur. Si vous découvrez un insecte vivant dans un bagage, enfermez le tout et cherchez calmement s’il est seul. Rien sur le sommier, rien sur les plinthes ? Une surveillance de quelques semaines suffira peut-être.',
      ] },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Ermont : une situation type, semaine après semaine',
    intro: 'Imaginons un couple installé dans un deux-pièces au troisième étage, non loin d’Ermont-Halte. Des boutons depuis dix jours, un doute sur le canapé, un chat.',
    etapes: [
      { t: 'La photo qui tranche', x: 'Un insecte collé sous un morceau d’adhésif, une image nette, un message au 07 68 07 72 19. Nous disons s’il s’agit bien d’une punaise de lit ou d’autre chose.' },
      { t: 'Les réponses et le prix', x: 'Deux pièces, un lit, un convertible, un animal : le devis gratuit arrive par écrit avant tout déplacement. Vous prenez le temps de le lire.' },
      { t: 'L’avant-veille', x: 'Draps, plaids et coussins du chat à 60 °C. La penderie reste en l’état si elle ne touche pas le lit. Le couple continue de dormir dans sa chambre.' },
      { t: 'La séance', x: 'Le lit est démonté, le canapé retourné, les plinthes traitées à la vapeur. Le chat attend chez un proche ou dans la salle de bains, porte close.' },
      { t: 'L’entre-deux', x: 'Pendant 10 à 15 jours, on dort normalement et on évite le grand nettoyage des plinthes. Une nouvelle piqûre se note, elle ne signe pas un échec.' },
      { t: 'Le retour et la suite', x: 'La seconde visite, comprise dans le prix, s’attaque aux larves nées depuis. L’attestation est remise et la garantie couvre les douze mois suivants.' },
    ],
  },
  choisir: {
    titre: 'Traitement des punaises de lit à Ermont : comment juger une entreprise avant de signer',
    intro: 'Vous n’avez pas à devenir spécialiste. Même dans l’urgence, six vérifications faites au téléphone ou sur le papier suffisent pour savoir si la société de désinsectisation que vous appelez travaille proprement.',
    criteres: [
      { t: 'Elle pose des questions', x: 'Étage, surface, ancienneté des piqûres, enfants, animaux : un chiffrage sans questions repose sur du vent. Méfiez-vous d’un prix lancé en dix secondes.' },
      { t: 'Elle écrit son prix', x: 'La somme doit vous parvenir avant la visite. Pour un studio ou un T1, le nôtre part de **290 € TTC** ; les autres surfaces font l’objet d’un devis gratuit.' },
      { t: 'Elle prévoit de revenir', x: 'Les œufs éclosent en 7 à 15 jours. Un traitement des punaises de lit limité à une visite laisse donc une question ouverte. Chez nous, deux passages compris.' },
      { t: 'Elle montre un certificat', x: 'Tout exterminateur qui emploie un insecticide professionnel doit détenir le Certibiocide. Demandez à le voir, la requête n’a rien d’impoli.' },
      { t: 'Elle adapte sa technique', x: 'Froid sur une literie, vapeur dans un parquet, insecticide pour une colonie ancienne : la réponse change selon la pièce. Exigez qu’on vous explique ce choix.' },
      { t: 'Elle laisse des traces écrites', x: 'Garantie d’un an, attestation datée, consignes de préparation : trois documents à ranger ensemble. Ils serviront au bailleur, au syndic ou à un futur acheteur.' },
    ],
  },
  faq: [
    { q: 'Une résidence toute neuve à Ermont peut-elle avoir des punaises de lit ?', a: 'Oui, car l’insecte arrive avec les occupants, pas avec le béton. Un matelas, un canapé reconditionné ou une valise suffisent. Le bâtiment récent a tout de même un atout : moins de fentes, donc moins de cachettes. Contrôlez votre sommier une fois par semaine pendant le mois qui suit l’installation et signalez tôt la moindre trace.' },
    { q: 'Peut-on confier son enfant à une nourrice quand on traite son logement ?', a: 'Oui, à condition de la prévenir. Habillez l’enfant avec des vêtements sortis de la machine, laissez le sac habituel à la maison et prêtez un doudou lavé à 60 °C. Le trajet de la journée présente peu de risques ; ce sont les affaires qui ont dormi près d’un lit touché qu’il faut éviter de déplacer.' },
    { q: 'Mon syndic peut-il m’obliger à ouvrir ma porte pour un contrôle ?', a: 'Un syndic ne peut pas entrer chez vous sans votre accord. Il peut en revanche vous solliciter par écrit et organiser une visite commune. Accepter est dans votre intérêt : un contrôle dure peu, il ne vous engage pas à un traitement et il vous apprend si votre chambre est touchée avant que les piqûres commencent.' },
    { q: 'Un chat gêne-t-il le traitement ?', a: 'Non, il faut seulement l’éloigner pendant la séance. Signalez-le au moment du devis, retirez ses gamelles et lavez son plaid à 60 °C. Le technicien vous indique quand il peut retrouver la pièce, selon la méthode employée. Pensez aussi à montrer l’arbre à chat s’il se trouve à côté de votre lit : ses plateformes en tissu seront examinées.' },
    { q: 'Les coffres de volets roulants abritent-ils des punaises ?', a: 'Rarement, car elles préfèrent rester à moins de deux ou trois mètres du dormeur, dans le lit lui-même. Un coffre placé juste au-dessus de la tête de lit mérite cependant un coup de lampe. Ne le bourrez pas de mousse ni d’adhésif avant notre visite : nous devons pouvoir l’ouvrir et le traiter à la vapeur.' },
    { q: 'Combien de temps surveiller un canapé acheté d’occasion ?', a: 'Comptez un mois environ, une inspection par semaine. C’est le temps nécessaire à un œuf pour devenir adulte entre 21 et 27 °C. Regardez sous le voile de fond, dans les glissières et derrière les coussins. Évitez d’y faire dormir quelqu’un pendant cette période. En cas de trace suspecte, notre [guide du canapé](/blog/punaises-de-lit-canape) indique les bons gestes.' },
  ],
}
export default plus
