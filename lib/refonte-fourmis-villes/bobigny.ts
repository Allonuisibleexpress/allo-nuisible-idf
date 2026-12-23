// Fourmis à Bobigny (93000) : page refondue le 23/12/2026, écrite pour la ville. Angle : trois bandes (pavillons au nord,
// dalles au centre, activités au sud), une ville au bâti récent, et l’organisation d’un traitement collectif.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/bobigny.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93008', 'Bobigny')
const INSEE = { label: 'Insee, dossier complet, Bobigny (93008) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93008' }
const WIKI_BOB = wiki('Bobigny', 'situation, canal de l’Ourcq, morphologie urbaine, huit quartiers, passé maraîcher, destruction de 1870, communes limitrophes')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Bobigny se lit en trois bandes : des pavillons au nord, des tours sur dalle au centre, des entrepôts et le canal au sud. Une fourmi n’y a pas la même vie d’une bande à l’autre. Dites-nous où vous habitez, montrez-nous l’insecte, et nous saurons déjà s’il faut soulever une dalle de jardin ou frapper à la porte du voisin.',
  societe: {
    titre: 'Société de désinsectisation à Bobigny (93000) : pavillons, dalles et entrepôts, trois métiers en un',
    paras: [
      'La préfecture de Seine-Saint-Denis compte **56 927 habitants** sur **6,78 km²**. Wikipédia y distingue un nord et un nord-est pavillonnaires, bâtis au début du XXe siècle, un centre dense où des tours entourent la mairie et la préfecture, puis un sud et un ouest voués surtout aux activités économiques. Trois paysages dans une seule commune, et donc trois façons de recevoir des fourmis.',
      'Pour une **société de désinsectisation**, le nord ressemble à une petite ville de jardins : on cherche un nid dans la terre. Le centre demande de l’organisation : clés, gardien, bailleur, voisins de palier. Le sud réclame des horaires adaptés aux entreprises. Le principe du traitement reste le même partout, mais la préparation du rendez-vous n’a rien de commun. C’est ce que nous réglons avec vous dès le premier échange, avant même de parler de date.',
      'Nos techniciens arrivent de **Saint-Maurice**, en semaine comme le dimanche. Pour un autre nuisible, consultez nos pages locales : [punaises de lit à Bobigny](/punaises-de-lit/bobigny), [rats et souris à Bobigny](/deratisation/bobigny), [guêpes à Bobigny](/destruction-nid-guepes/bobigny) ou [frelons à Bobigny](/destruction-nid-frelon/bobigny).',
    ],
  },
  chiffres: [
    { valeur: '0,4 %', texte: 'seulement des résidences principales achevées avant 2021 datent d’avant 1919, soit 85 logements. Bobigny est une ville au bâti récent, ce qui n’empêche pas une fourmi de trouver un joint ouvert.', source: INSEE },
    { valeur: '49 %', texte: 'des ménages balbyniens sont locataires d’un logement HLM (10 225 sur 20 851). Ce chiffre parle d’habitat, pas de fourmis, mais il dit qui il faut prévenir en premier : le bailleur.', source: INSEE },
    { valeur: '7 à 15 mm', texte: 'pour une ouvrière de fourmi charpentière. À cette taille, on la distingue sans loupe d’une fourmi noire des jardins, qui ne dépasse pas 5 mm.', source: WIKI_CAMPONOTUS },
    { valeur: '5 à 10 jours', texte: 'avec un appât pour voir nettement moins d’ouvrières, selon l’université de Californie. Prévoyez plusieurs semaines pour une colonie entière, surtout dans un grand immeuble.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Bobigny du nord au sud : ce que chaque bande de la ville change à nos recherches',
    intro: 'Huit quartiers composent la commune, de l’Abreuvoir au Pont-de-Pierre. Plutôt que de les énumérer, nous avons choisi cinq décors balbyniens. Chacun correspond à une question que nous posons au téléphone.',
    zones: [
      {
        nom: 'Les pavillons : votre maison touche-t-elle un jardin ?',
        texte: 'Dans l’**allée des Pensées**, des maisons à toits de tuiles se suivent derrière des haies de lierre et une palissade. Un tel alignement multiplie les limites de parcelles, et chaque limite cache un muret, un grillage ou une bordure. Au printemps, une fourmi noire peut partir de l’un de ces pieds de clôture et gagner la cuisine la plus proche. Nous commençons par le tour de la maison, un genou à terre, avant de passer le seuil.',
        photo: photoVille('bobigny', 'allee-des-pensees.jpg', 'Petite rue bordée de pavillons crépis de jaune à toits de tuiles, haies de lierre et palissade vert sombre, allée des Pensées à Bobigny', 'L’**allée des Pensées** : pavillons, haies et palissade, un décor où l’on cherche le nid des fourmis au ras du sol.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Pens%C3%A9es_-_Bobigny_(FR93)_-_2021-05-20_-_1.jpg'),
      },
      {
        nom: 'La dalle : qui d’autre en voit dans votre tour ?',
        texte: 'Le centre-ville porte un surnom parlant, « Les Dalles » : **Karl-Marx**, **Paul-Éluard**, **Chemin-Vert**, Hector-Berlioz. À Paul-Éluard, des jardinières et des arbres entourent les tours. Une jardinière est une petite parcelle de terre posée sur du béton, et des fourmis de plein air peuvent s’y plaire. Dans les logements chauffés, l’hypothèse à écarter d’abord est celle de la pharaon. D’où notre question : combien de voisins sont concernés ?',
        photo: photoVille('bobigny', 'tours-paul-eluard.jpg', 'Une dalle pavée bordée de jardinières et d’arbres, entourée de tours d’habitation dans le centre de Bobigny', 'La dalle de la **cité Paul-Éluard** : des jardinières en bas, des logements au-dessus. L’espèce aide à savoir d’où vient la fourmi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tours_Cit%C3%A9_Paul_%C3%89luard_-_Bobigny_(FR93)_-_2026-03-28_-_1.jpg'),
      },
      {
        nom: 'Le vieux bourg : les murs ont-ils été repris ?',
        texte: 'L’**ancienne mairie**, en brique et en pierre, a été élevée entre 1875 et 1899, après la destruction du village pendant le siège de Paris. Les logements d’avant 1919 sont rares à Bobigny. Quand on en habite un, ou une maison à peine plus jeune, il faut regarder les reprises : un enduit moderne sur une brique ancienne finit parfois par se décoller, et l’on obtient un vide mince et sec, idéal pour une file discrète.',
        photo: photoVille('bobigny', 'ancienne-mairie.jpg', 'L’ancien hôtel de ville de Bobigny, de brique et de pierre', 'L’**ancien hôtel de ville** : la brique vieillit bien, ses joints un peu moins. Dans une maison ancienne, ce sont eux que l’on inspecte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_H%C3%B4tel_Ville_Bobigny_10.jpg'),
      },
      {
        nom: 'Les résidences récentes : où passent les réseaux ?',
        texte: 'Autour du **square Jean-Ferrat**, de jeunes arbres et des immeubles neufs à balcons. **3 918** résidences principales de Bobigny ont été achevées entre 2006 et 2020, soit 19,4 %. Leurs habitants s’étonnent parfois de voir des fourmis dans du neuf. Une construction récente a pourtant ses passages : fourreaux de câbles, tours de tuyaux, joint entre la terrasse et la baie. Si l’entrée se trouve dans une partie commune, une photo au gestionnaire évite de traiter dix fois le même appartement.',
        photo: photoVille('bobigny', 'square-jean-ferrat.jpg', 'Le square Jean-Ferrat à Bobigny, un terrain de sport grillagé, de jeunes arbres et des immeubles neufs à balcons', 'Le **square Jean-Ferrat** et ses immeubles neufs : ici, on suit les gaines et les seuils de balcon plutôt que les vieux joints.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Jean_Ferrat_-_Bobigny_(FR93)_-_2022-08-06_-_1.jpg'),
      },
      {
        nom: 'Le sud et le canal : à quelle heure peut-on entrer ?',
        texte: 'Le **canal de l’Ourcq** borde la commune au sud, non loin des Vignes, zone d’activité économique. Dans un entrepôt ou un atelier, la file se repère là où l’on mange : distributeur, coin café, vestiaire. Le reste du bâtiment n’a généralement pas besoin de traitement. Nous venons quand les machines sont arrêtées ou quand l’équipe change, et nous plaçons l’appât hors des zones de passage. Quant aux colonies des bandes d’herbe, elles peuvent y rester.',
        photo: photoVille('bobigny', 'chemin-de-halage.jpg', 'Piste bitumée du chemin de halage le long du canal de l’Ourcq, bandes d’herbe, grillage et caténaires à Bobigny', 'Le **chemin de halage** : entre l’herbe et le bitume, la fourmi des gazons ne gêne personne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Halage_Canal_Ourcq_-_Bobigny_(FR93)_-_2021-10-16_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Noire, jaune, géante ou brune : à quelle fourmi avez-vous affaire à Bobigny ?',
    intro: 'Oubliez les noms latins un instant. Quatre portraits suffisent pour se faire une idée avant de nous écrire, et chaque portrait renvoie à une partie de la ville où on la soupçonne plus vite que les autres.',
    items: [
      {
        nom: 'La noire : fourmi des jardins (Lasius niger)',
        texte: 'Elle mesure **3 à 5 mm** et marche en file, l’abdomen brun-noir. On pense à elle dans les pavillons du nord et les rez-de-chaussée. Sa colonie compte de **5 000 à 15 000** individus selon la saison, mais une seule pièce maîtresse : la reine, qui vit environ vingt ans. Voilà pourquoi des fourmis balayées chaque avril reviennent chaque avril. Tant que la ponte se poursuit, les pertes sont remplacées.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire** : dans un pavillon balbynien, la file du matin mène en général à un nid proche du mur.' },
      },
      {
        nom: 'La jaune : fourmi pharaon (Monomorium pharaonis)',
        texte: 'Entre **1,5 et 2,5 mm**, d’un jaune pâle, elle se confond avec une miette. Elle passe l’année entière dans les **bâtiments chauffés**. Pour un appartement du centre-ville, c’est l’hypothèse que nous vérifions en premier, car elle change toute l’organisation : l’appât doit être posé dans tous les logements où elle se montre. Une photo en gros plan, prise sur un papier blanc, évite bien des erreurs.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : à Bobigny, un signalement au bailleur dès la première photo fait gagner du temps à toute la cage d’escalier.' },
      },
      {
        nom: 'La géante : fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ouvrière de **7 à 15 mm**, reine d’environ **19 mm** : elle surprend toujours. Elle a besoin d’un bois **humide ou abîmé** pour y creuser ses galeries. Dans une ville de béton, on la cherche là où il reste du bois : charpente de pavillon, abri, clôture, cadre de porte de garage. Un filet de sciure au sol vaut mieux qu’un long discours. Ses ailées s’envolent surtout en mai et juin, parfois jusqu’en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : dans un pavillon de Bobigny, commencez par le bois qui touche la terre ou reçoit la pluie.' },
      },
      {
        nom: 'La brune : fourmi des gazons (Tetramorium)',
        texte: 'Petite, brun foncé, elle s’active dans les pelouses, sous les dalles et entre les pavés. On la remarque aux petits tas de sable qu’elle laisse sur une terrasse ou une allée. Au dehors, elle ne justifie pas un traitement. Dans un rez-de-jardin, elle peut franchir le rail d’une baie : le soin se limite alors à ce passage.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : une habituée des pelouses et des allées dallées, à laisser dehors tant qu’elle y reste.' },
      },
    ],
  },
  local: {
    titre: 'Du village maraîcher aux tours : pourquoi une ville récente a, elle aussi, des fourmis',
    paras: [
      'Au XIXe siècle, Bobigny était un pays de **maraîchers**. De grands murs portaient des cultures en espalier, des réserves d’eau attendaient près des maisons. En 1870, le siège de Paris a ruiné le village : quatre maisons seulement tenaient encore debout. Presque tout ce que vous voyez aujourd’hui a donc été bâti après. On pourrait croire qu’une ville aussi jeune échappe aux fourmis des vieux murs.',
      'Il n’en est rien, pour une raison simple : la fourmi noire vit dans la terre, et la terre n’a pas changé d’âge. Une dalle de terrasse coulée il y a dix ans lui convient autant qu’un muret d’autrefois. L’Insee date de 1946 à 1990 **60,9 %** des résidences principales de la commune. Dans un bâtiment de cette génération, nous regardons les joints de façade, les seuils refaits et les passages de tuyaux que l’on a percés au fil des rénovations.',
      'Le relief, lui, ne joue presque aucun rôle. Bobigny occupe une plaine, sur la rive nord du canal. Pas de cave à flanc de coteau ni de jardin en surplomb, mais des sols plats où l’eau de pluie peut stagner contre une porte. Après une averse, observez le bas de votre abri ou de votre portail : un bois qui reste sombre plusieurs jours n’est pas sec, et c’est ce que recherche la charpentière.',
      'Reste le vert. Le **parc départemental de la Bergère** longe le canal, les mails et les squares relient les quartiers. L’université du Kentucky rappelle que, dehors, les fourmis aèrent le sol et recyclent les débris. Nous n’avons donc aucune raison d’y toucher. Le traitement commence là où la fourmi devient gênante : au bord d’un évier, dans une réserve, sous un bois creusé. Pour voir ce qui se passe sous une pelouse, de l’œuf à la jeune reine, lisez [la vie d’une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Bobigny (93000) : comment nous préparons et menons la visite',
    etapes: [
      { t: 'Un appel qui sert à trier', x: 'Pavillon, tour, bureau ? Une seule pièce ou plusieurs logements ? Avec une photo envoyée sur WhatsApp, ces réponses suffisent à chiffrer l’intervention. En appartement, le tarif débute à **120 € TTC**. Pour un pavillon, un jardin, un immeuble ou un local professionnel, vous recevez un devis gratuit ([détail des tarifs](/tarifs/fourmis)).' },
      { t: 'Des accès réglés à l’avance', x: 'Dans une résidence, un traitement échoue plus facilement à cause d’une porte fermée que d’un mauvais produit. Nous listons avec le gardien ou le gestionnaire les logements à visiter et les locaux techniques à ouvrir. Dans un pavillon, il suffit de dégager le tour de la maison et le dessous de l’évier. Dans une entreprise, nous demandons un plan, les horaires et un contact sur place.' },
      { t: 'Un appât que la colonie va chercher', x: 'Une fois l’espèce confirmée et la piste suivie, le technicien, titulaire du **Certibiocide**, dépose un **gel appât professionnel** adapté. Les ouvrières le ramènent au nid et la reine en reçoit sa part, ce qui conduit à l’élimination de la colonie. Un nid à portée, dans la terre ou dans du bois, est traité directement.' },
      { t: 'Un bilan que chacun peut lire', x: 'Le reflux se constate en général sous **48 h**. Les entrées repérées sont colmatées ou décrites dans vos documents. Nous revenons contrôler et renouveler l’appât si besoin. Vous gardez une attestation, à remettre au bailleur ou au syndic, et les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Bobigny (93000) : cinq cas types, un par décor de la ville',
    cas: [
      { t: 'Cas type en pavillon : la buanderie du fond', x: 'Une pièce ajoutée derrière la maison, un sol à peine plus haut que la pelouse. Des fourmis noires y suivent le pied du mur jusqu’aux croquettes. Le raccord entre l’extension et la façade d’origine s’est ouvert. L’appât est posé de part et d’autre, puis le raccord reçoit un joint souple.' },
      { t: 'Cas type en tour : quatre cuisines superposées', x: 'La même fourmi jaune apparaît du deuxième au cinquième étage, toujours autour de l’évier. Les cuisines partagent la même colonne. Nous proposons au bailleur un rendez-vous commun pour les quatre logements, avec un seul type d’appât, plutôt que quatre visites dispersées dans le mois.' },
      { t: 'Cas type dans le neuf : le balcon aux grands bacs', x: 'Des ouvrières montent d’un bac planté l’été précédent et passent sous la baie du séjour. L’immeuble n’est pas en cause. Le bac est traité comme un petit jardin, le rail est nettoyé après la fin du traitement, et l’on vérifie le joint de la porte-fenêtre.' },
      { t: 'Cas type en atelier : le coin café', x: 'Une file relie un distributeur de boissons à une plinthe. Le personnel nettoie chaque soir, sans effet. En déplaçant le meuble, on découvre un passage de câble resté ouvert. Le gel est mis à cet endroit, hors de vue, et le trou est refermé lors du contrôle.' },
      { t: 'Cas type au jardin : le chalet et sa sciure', x: 'Un abri posé à même la terre depuis des années. Le plancher sonne creux, de la sciure tombe entre deux lames, de grosses fourmis circulent en fin de journée. Les galeries sont traitées ; le plancher pourri est ensuite remplacé et surélevé pour rester sec.' },
    ],
  },
  quiPaie: {
    titre: 'HLM, copropriété ou pavillon à Bobigny : qui commande et qui paie le traitement des fourmis ?',
    paras: [
      'À Bobigny, **74,2 %** des ménages sont locataires. Le bailleur, public ou privé, doit remettre un logement décent, sans espèces nuisibles ni parasites : c’est l’article 6 de la loi du 6 juillet 1989. En HLM, passez par le canal prévu (gardien, agence, espace en ligne) et gardez une trace **écrite**. Une photo datée et le numéro de votre logement permettent de recouper votre demande avec celles de vos voisins.',
      'N’engagez pas de dépense avant d’avoir une réponse écrite, surtout si plusieurs appartements sont touchés : un traitement isolé donnerait peu de résultat contre la fourmi pharaon. Si l’échange n’avance pas, l’ADIL vous renseigne sans frais. Dans les parties communes, la commande revient au syndic ou au bailleur, et la désinsectisation peut entrer dans les charges récupérables.',
      'Les propriétaires, eux, représentent **23,8 %** des ménages. En pavillon, vous décidez et vous payez. En copropriété, distinguez votre logement, à votre charge, et les gaines ou jardins communs, qui relèvent de tous. Un doute sur la frontière ? Notre article [bailleur, locataire, syndic : qui paie la désinsectisation](/blog/nuisibles-location-copropriete-qui-paie) passe les situations en revue.',
    ],
  },
  faq: [
    { q: 'Je vis dans une tour du Chemin-Vert : les fourmis peuvent-elles venir de la dalle ?', a: 'C’est possible au premier niveau, si une jardinière ou un joint abrite une colonie. Plus haut, cherchez plutôt une fourmi vivant dans l’immeuble. Regardez sa couleur : brun-noir et environ 4 mm, elle vient d’une terre proche ; minuscule et jaune, elle fait penser à la pharaon.' },
    { q: 'Quel est le tarif d’une intervention contre les fourmis à Bobigny ?', a: 'Dès **120 € TTC** pour un appartement. Un pavillon, un jardin, une résidence ou un entrepôt sont chiffrés sur devis gratuit. Consultez [nos tarifs contre les fourmis](/tarifs/fourmis) pour savoir quels éléments entrent dans le calcul.' },
    { q: 'Mon bailleur HLM me demande de vider la cuisine : est-ce utile contre les fourmis ?', a: 'Pour un traitement au gel, dégager les plinthes, le dessous de l’évier et l’arrière des petits appareils suffit en général. Les placards occupés par les fourmis doivent aussi être ouverts. Demandez à l’intervenant ce qu’il attend, car chaque méthode a ses consignes.' },
    { q: 'Pourquoi faut-il traiter plusieurs appartements en même temps ?', a: 'Parce qu’une colonie de fourmi pharaon peut occuper plusieurs logements à la fois. Traiter une seule cuisine laisse des ouvrières actives à côté. Une journée commune, avec le même appât partout, donne de bien meilleures chances d’atteindre l’ensemble.' },
    { q: 'Un voisin refuse d’ouvrir sa porte : le traitement est-il perdu ?', a: 'Pas forcément, mais il devient plus long. Nous traitons les logements ouverts et nous indiquons au gestionnaire celui qui manque. C’est à lui de reprendre contact. Mieux vaut expliquer au voisin qu’il s’agit d’un gel posé dans des fentes, et non d’une pulvérisation dans tout le logement.' },
    { q: 'Ma maison du nord de Bobigny a une extension : est-ce un point faible ?', a: 'Oui, la jonction entre deux constructions mérite un contrôle. Elles ne bougent pas toujours ensemble, et le joint peut s’ouvrir. Si la file entre à cet endroit, nous traitons d’abord, puis vous faites refaire le raccord avec un matériau souple. Profitez-en pour contrôler la descente de gouttière, qui passe parfois au même endroit.' },
    { q: 'Le canal de l’Ourcq apporte-t-il des fourmis charpentières ?', a: 'Non, l’eau du canal n’y est pour rien. La charpentière s’intéresse à un bois humide, où qu’il se trouve. Une clôture détrempée loin du canal l’attirera davantage qu’un chalet bien sec à deux rues de l’eau. Vérifiez donc l’état du bois avant de regarder la carte.' },
    { q: 'Traitez-vous les entrepôts des Vignes ?', a: 'Oui, comme tout local professionnel. Nous ciblons les endroits où l’on trouve de la nourriture ou de la terre, sans traiter des milliers de mètres carrés inutilement. Un devis est établi d’après un plan, quelques photos et vos horaires.' },
    { q: 'J’ai des fourmis au bureau, près de la préfecture : qui dois-je prévenir ?', a: 'Votre service général ou le gestionnaire de l’immeuble. Donnez-lui l’étage, l’emplacement et une photo. En attendant, videz la corbeille le soir et rangez les biscuits. Nous pouvons intervenir hors des heures de travail.' },
    { q: 'Des fourmis dans un foyer ou une résidence avec cuisines partagées : comment faire ?', a: 'On traite la cuisine commune, puis les chambres qui la touchent, avec un appât placé hors de portée. Nous montrons les points posés à l’équipe du foyer, afin que le ménage n’enlève rien trop tôt. L’affichage d’une consigne simple aide tout le monde : fermer les boîtes, essuyer la table, ne pas laver les coins où l’appât est posé.' },
    { q: 'Est-il possible de vous appeler en urgence un dimanche à Bobigny ?', a: 'Oui, nous intervenons tous les jours. Appelez le **07 68 07 72 19** et indiquez le type de logement. Une cuisine professionnelle, une chambre de nourrisson ou une nuée d’ailées dans une pièce sont des motifs valables pour appeler sans délai.' },
    { q: 'Ma maison date des années 1920 : le plancher bois est-il menacé ?', a: 'Seulement s’il est humide ou déjà abîmé. Un plancher sec n’intéresse guère la charpentière. Contrôlez les abords d’une douche, d’un évier ou d’un mur qui prend l’eau. En l’absence de sciure et de grosses fourmis, rien n’indique une attaque. Une photo du dessous, prise depuis la cave ou le vide sanitaire, complète utilement ce contrôle.' },
    { q: 'Les fourmis transportent-elles vraiment l’appât jusqu’à la reine ?', a: 'Oui, c’est ainsi que la colonie se nourrit : les ouvrières rapportent les aliments et les partagent. Le gel suit ce circuit. Il ne tue donc pas sur-le-champ, et c’est voulu : une ouvrière doit avoir le temps de rentrer.' },
    { q: 'Je vois plus de fourmis autour du gel : dois-je en remettre ?', a: 'Non, et surtout ne l’enlevez pas. Un attroupement signifie que l’appât plaît. Laissez les ouvrières faire leurs allers-retours. Si elles l’ont entièrement consommé et reviennent, prévenez-nous : un contrôle dira s’il faut compléter.' },
    { q: 'Le ménage à l’eau de Javel empêche-t-il les fourmis de revenir ?', a: 'Un plan de travail propre réduit ce qui les attire, mais n’atteint pas leur nid. Lavez normalement le reste de la cuisine et épargnez la zone où l’appât est posé. Après la disparition des fourmis, un nettoyage complet redevient utile.' },
    { q: 'Mon chien peut-il rester à la maison pendant la visite ?', a: 'Oui, dans une autre pièce le temps de la pose. L’appât est ensuite placé dans une fente ou un boîtier hors de sa portée. Rangez sa gamelle entre les repas : les croquettes concurrencent le gel et retardent le résultat.' },
    { q: 'Fourmi ailée ou autre insecte volant : comment trancher ?', a: 'Enfermez-en un dans un sachet transparent et photographiez-le de profil. Comparez avec notre page [identifier un nuisible](/identifier-nuisible) ou envoyez-nous l’image. Précisez s’il est sorti d’un mur, d’un bois ou s’il est entré par la fenêtre.' },
    { q: 'La garantie est-elle valable pour toute la résidence ?', a: 'Elle vaut un an pour les zones traitées, telles que l’attestation les indique. Si trois logements ont été traités, ce sont ces trois-là. Un quatrième, touché plus tard, demande un nouveau diagnostic, que le gestionnaire peut organiser.' },
    { q: 'Allez-vous à Drancy, à Bondy ou à Pantin pour des fourmis ?', a: 'Oui, dans ces trois communes limitrophes, de même qu’à Noisy-le-Sec, Romainville et La Courneuve. Pantin dispose de sa propre page : [fourmis à Pantin](/fourmis/pantin). Pour les autres, un appel ou une photo suffit.' },
    { q: 'Quels renseignements donner pour une résidence entière à Bobigny ?', a: 'Le nombre de logements touchés, leur position dans l’immeuble, une photo de la fourmi et le nom de la personne qui détient les clés. Avec ces éléments, nous préparons un devis gratuit et un ordre de passage. Contact : **07 68 07 72 19** ou WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_BOB,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Bobigny (93000) : le mémo en sept lignes',
      points: [
        '**Au nord, en pavillon** : cherchez du côté du jardin, des bordures et des seuils.',
        '**Au centre, en tour** : demandez aux voisins, puis écrivez au bailleur.',
        '**Au sud, en entreprise** : regardez d’abord le coin repas.',
        '**Le traitement** : un gel appât professionnel, partagé par la colonie jusqu’à la reine.',
        '**Le prix** : dès 120 € TTC l’appartement, devis gratuit dans les autres cas.',
        '**Le délai** : premiers effets visibles en général sous 48 h.',
        '**La suite** : contrôle si besoin, attestation et garantie d’un an sur les zones traitées.',
      ],
    },
    barometre: 'Nous n’avons pas compté les fourmis de Bobigny, et personne ne l’a fait. Les nombres cités ici décrivent soit les logements (Insee), soit la biologie des espèces (encyclopédies, universités). Les liens sont en fin de page, et notre [dossier sur les fourmis](/fourmis) présente les autres espèces de la région.',
    interventionNote: 'Gestionnaire ou particulier, vous trouverez le protocole complet sur la page [désinsectisation des fourmis](/services/fourmis), du diagnostic au contrôle.',
    methodes: {
      titre: 'Un logement ou cinquante : adapter le traitement anti-fourmis à l’échelle de Bobigny',
      intro: 'La même colonie n’appelle pas la même réponse dans une maison isolée et dans une cage d’escalier. Voici les échelles auxquelles nous travaillons, de la plus petite à la plus grande.',
      items: [
        { t: 'À l’échelle d’une fente', x: 'Une seule piste, une seule entrée : quelques points de gel, un contrôle si besoin, puis un joint. C’est le cas le plus simple, typique d’un rez-de-chaussée ou d’une petite cuisine.' },
        { t: 'À l’échelle d’une maison', x: 'On ajoute le tour extérieur : terrasse, abri, bordures. Le nid accessible reçoit un traitement ciblé, le jardin reste en paix.' },
        { t: 'À l’échelle d’une colonne', x: 'Cuisines ou salles d’eau superposées, fourmis jaunes : l’appât est placé à chaque niveau atteint, près des arrivées d’eau, avec l’accord de tous les occupants.' },
        { t: 'À l’échelle d’un site professionnel', x: 'Les zones de repas et les réserves sont traitées, les surfaces de travail laissées libres. L’emplacement de chaque point est montré au responsable du site.' },
        { t: 'Ce qui échoue à toutes les échelles', x: 'Le diffuseur automatique, qui n’atteint pas les insectes cachés d’après l’université du Kentucky, et la bombe, dont l’effet s’arrête aux ouvrières visibles selon l’université de Californie.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Bobigny : sur quoi juger une société de désinsectisation, et ce que fait la nôtre',
      items: [
        { t: 'Identifie-t-elle l’espèce ?', x: 'Nous la nommons sur l’attestation, après examen de la fourmi sur place.' },
        { t: 'Annonce-t-elle un prix ?', x: 'Le devis est gratuit et vous parvient avant l’intervention.' },
        { t: 'Est-elle certifiée ?', x: 'Nos techniciens ont le **Certibiocide**, nécessaire pour employer les produits professionnels.' },
        { t: 'Vise-t-elle la reine ?', x: 'Le gel appât est fait pour cela ; une pulvérisation de surface, non.' },
        { t: 'Sait-elle parler à un bailleur ?', x: 'L’attestation nomme l’espèce et les zones traitées : des éléments clairs à lui transmettre.' },
        { t: 'Est-elle joignable ?', x: 'Sept jours sur sept, par téléphone ou par WhatsApp, y compris en soirée.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement à Bobigny : aider, sans gêner, la recherche des fourmis',
      faire: [
        'Demander aux **voisins** de la même colonne s’ils en voient.',
        'Dégager le dessous de l’**évier** et l’arrière du réfrigérateur s’il se déplace.',
        'Prévenir le **gardien** si un local doit être ouvert.',
        'Filmer la file **dix secondes** avec un objet pour l’échelle.',
        'Sortir la **poubelle** de cuisine chaque soir.',
      ],
      eviter: [
        'Traiter soi-même la **gaine technique** du palier.',
        'Mélanger **plusieurs produits** du commerce.',
        'Jeter un **bac de balcon** habité dans le local à déchets.',
        'Coller du **ruban adhésif** sur le trou d’entrée.',
        'Décaler le rendez-vous parce que l’on en voit **moins** ce matin.',
      ],
      note: 'Des fourmis surtout présentes dans les placards et l’évier ? Parcourez nos conseils pour [chasser les fourmis de la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) en attendant la visite.',
    },
    tarifsIntro: 'Pour un pavillon balbynien, nous regardons l’étendue du jardin, les annexes et le nombre d’entrées. Pour une résidence, ce sont le nombre de logements et la facilité d’accès. Dans les deux cas, le devis est gratuit et précède la visite.',
    garantie: {
      titre: 'Garantie d’un an sur les fourmis à Bobigny : mode d’emploi pour un logement ou un immeuble',
      paras: [
        'Dès la fin de la visite, l’attestation fixe le périmètre : telle cuisine, telle gaine, tel seuil. Si les fourmis reviennent dans ces **zones traitées** pendant un an, vous nous contactez et nous revenons. Le gestionnaire d’une résidence peut regrouper les signalements et nous les transmettre en une seule fois.',
        'Une colonie qui s’éteint laisse parfois quelques ouvrières perdues pendant plusieurs jours : attendez un peu avant de conclure à un échec. Pour préserver le résultat, gardez les seuils en bon état et évitez de pulvériser un insecticide près des anciens points de gel.',
      ],
    },
    pros: {
      titre: 'Administrations, commerces, entrepôts, hôtels : les fourmis sur les lieux de travail à Bobigny',
      intro: 'Une ville préfecture vit au rythme de ses bureaux et de ses zones d’activité. Le traitement s’organise autour des horaires, avec une personne désignée sur place pour ouvrir les locaux.',
      items: [
        { t: 'Bureaux et accueil du public', x: 'Passage avant l’ouverture ou après la fermeture. Les points de gel sont discrets et signalés au service d’entretien.' },
        { t: 'Alimentation et restauration', x: 'Réserves, plonge et arrière-comptoir sont contrôlés. Le document remis s’inscrit dans vos obligations au titre du règlement (CE) 852/2004.' },
        { t: 'Entrepôts et ateliers', x: 'Coin repas, vestiaires et quais : on cible la file, sans immobiliser le site.' },
        { t: 'Hôtels, foyers et Ehpad', x: 'L’appât est tenu hors de portée des résidents, et l’équipe sait où il se trouve.' },
      ],
    },
    prevention: {
      titre: 'Empêcher les fourmis de revenir à Bobigny : une bonne habitude par type de logement',
      items: [
        { t: 'En pavillon', x: 'Au début du printemps, faites le tour des murs et reprenez les joints ouverts. Tenez le paillage et les massifs à distance de la façade.' },
        { t: 'En tour', x: 'Signalez un tour de tuyau béant sous l’évier : le reboucher profite à deux logements.' },
        { t: 'En résidence récente', x: 'Contrôlez le joint de la baie et le dessous des bacs de balcon avant l’été.' },
        { t: 'En maison ancienne', x: 'Aérez, réparez les fuites, remplacez le bois mou : la charpentière n’aura rien à creuser.' },
        { t: 'Au travail', x: 'Un seul endroit pour manger, nettoyé chaque jour, limite les pistes à un seul point.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Bobigny (93000) : qui appeler, et que dire au téléphone ?',
      paras: [
        'Appelez le **07 68 07 72 19**, tous les jours, soirs et week-ends compris. Donnez l’adresse, l’étage, la pièce et la couleur de la fourmi. Dites si une activité alimentaire est en jeu ou si un jeune enfant dort dans la pièce. Ces cinq informations nous permettent de vous orienter sans attendre.',
        'Vous êtes gardien ou gestionnaire ? Une **urgence** dans un immeuble se traite mieux avec une liste de logements qu’avec un seul appel affolé. Prenez dix minutes pour la dresser : l’**exterminateur** arrive alors avec assez de matériel pour tous, et chaque occupant sait quand ouvrir sa porte.',
      ],
    },
    mairieNote: 'À Bobigny, un nid de fourmis dans un parc ou sur un mail relève du gestionnaire de l’espace public. Pour un immeuble mal entretenu, la mairie peut être alertée une fois que le bailleur ou le syndic a reçu votre courrier et n’a pas donné suite.',
  },
}

export default fiche
