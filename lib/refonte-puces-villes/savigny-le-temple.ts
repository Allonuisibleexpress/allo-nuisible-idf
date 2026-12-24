// Puces à Savigny-le-Temple, refonte du 24/12/2026. Angle : l’extérieur (niche, abri, terrasse, haie), ce qu’il faut faire et ne pas faire au jardin.
// Faits sur la ville : geo.api.gouv.fr (77445 : 31 148 habitants, 12,02 km²), Insee RP 2023 (types de logements, pièces, périodes d’achèvement,
// statut, HLM, moins de 15 ans) et article Wikipédia (quartiers, moitié sud rurale, ru de Balory, forêt de Rougeau, occupation des sols en 2018).
// Les nombres de maisons ne sont jamais présentés comme des nombres de jardins. Le traitement décrit porte sur le logement ; dehors, le texte parle
// d’inspection, de tri et de nettoyage. Écartés : statut de sécurité de deux quartiers, liste des communes limitrophes (absente de l’extrait), sauf Réau.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77445', 'Savigny-le-Temple')
const WIKI_VILLE = wiki('Savigny-le-Temple', 'quartiers, partie sud rurale, ru de Balory, forêt de Rougeau, occupation des sols, gare')
const INSEE_SAVIGNY = { label: 'Insee, dossier complet, Savigny-le-Temple (77445) : logements, ménages et population, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77445' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Faut-il arroser la pelouse d’insecticide, brûler la vieille niche, raser la haie ? Rien de tout cela. Au jardin, les puces n’occupent que quelques coins bien précis, à l’ombre, au frais, là où un animal s’allonge. À Savigny-le-Temple, entre champs, ru et lotissements, nous vous aidons à trouver ces coins, à les rendre inhabitables et à traiter la maison, car c’est à l’intérieur que l’infestation se développe.',
  societe: {
    titre: 'Société de désinsectisation à Savigny-le-Temple (77176) : des puces au jardin, un traitement dans la maison',
    paras: [
      'Le jardin fait un coupable idéal. On y voit passer des chats, on y devine un hérisson, le chien s’y roule : l’explication paraît toute trouvée. Elle est à moitié juste. Une puce peut effectivement arriver par la terrasse, mais environ 95 % de la population d’un foyer infesté vit dans l’habitat. Traiter le gazon en oubliant le salon revient à éponger la pelouse pendant que le robinet coule dans la cuisine.',
      'Savigny-le-Temple compte **5 701 maisons**, soit **50,9 %** de ses logements, et **5 389 appartements** (Insee, 2023). Au sud de la route départementale 346, la commune garde un visage rural ; au nord, elle est en grande partie bâtie. Notre **société de désinsectisation** y rencontre donc deux sortes de dehors : celui que l’on possède, avec sa niche et son abri, et celui que l’on partage, au pied d’une résidence.',
      'Les techniciens, tous titulaires du **Certibiocide**, viennent de Saint-Maurice, y compris le soir, le samedi et le dimanche. Ils inspectent dehors aussi bien que dedans. Et s’ils y trouvent autre chose, ils vous le disent : un nid de rongeurs sous l’abri relève des [souris à Savigny-le-Temple](/souris/savigny-le-temple), des colonnes d’insectes entre les dalles relèvent des [fourmis à Savigny-le-Temple](/fourmis/savigny-le-temple).',
    ],
  },
  chiffres: [
    { valeur: '5 701', texte: 'maisons à Savigny-le-Temple en 2023 (Insee). Le recensement compte les logements, pas les niches ni les terrasses : à chacun de faire l’inventaire de son extérieur.', source: INSEE_SAVIGNY },
    { valeur: '13,2 %', texte: 'du territoire communal était couvert de forêts en 2018, et 20,8 % de terres arables (Wikipédia). La faune sauvage n’est jamais bien loin des clôtures.', source: WIKI_VILLE },
    { valeur: '1 à 3 mm', texte: 'de long, pas d’ailes, un corps plat : une puce ne survole pas la haie, elle la traverse sur le dos d’un animal.', source: NPIC_PUCES },
    { valeur: '5 %', texte: 'à peu près de la population se trouve sur l’animal ; le reste attend dans l’habitat, à commencer par l’endroit où il dort.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Savigny-le-Temple : cinq extérieurs, du pavillon du Bourg au bord du ru de Balory',
    intro: 'Un jardinet clos, une haie en bord de champ, une terrasse de rez-de-chaussée, une ancienne ferme, un chemin le long de l’eau : aucun de ces dehors ne pose le même problème. Pour chacun, un geste utile et un geste à oublier.',
    zones: [
      {
        nom: 'Le Bourg : le petit jardin et la niche au nord',
        texte: 'Vus d’en haut, les toits de tuiles du Bourg se touchent presque. Dans un jardin de poche, la niche finit contre le mur le plus sombre, parce qu’elle y gêne moins. C’est aussi l’endroit que les jeunes puces supportent le mieux. **Le bon geste** : la déplacer vers un emplacement clair, sur des cales, et changer sa couverture chaque semaine. **Le geste inutile** : pulvériser tout le gazon autour en la laissant à l’ombre.',
        photo: photoVille('savigny-le-temple', 'toits-bourg.jpg', 'Des maisons serrées aux toits de tuiles brunes et une grue au loin, sous un ciel de fin de journée à Savigny-le-Temple', 'Les **toits du Bourg** au soleil couchant : dans un petit jardin, tout se joue sur l’emplacement de la niche.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:BOURGSLT.jpg'),
      },
      {
        nom: 'Plessis-le-Roi : la haie qui touche la prairie',
        texte: 'Vus des prés, les toits de Plessis-le-Roi dépassent à peine de la végétation. Une haie fait office de frontière, et de couloir : chats, rongeurs, petits mammifères y circulent à couvert. **Le bon geste** : relever un peu la base, ratisser les feuilles, retirer planches et bâches qui s’y accumulent. **Le geste inutile** : l’arracher. Elle abrite toute une vie utile, et les puces trouveraient un autre coin d’ombre.',
        photo: photoVille('savigny-le-temple', 'plessis-roi.jpg', 'Une ligne de toits rouges et d’arbres au bout d’une prairie d’herbes hautes, à Plessis-le-Roi, Savigny-le-Temple', '**Plessis-le-Roi** depuis les hautes herbes : là où le jardin rejoint la prairie, c’est le pied de la haie qu’il faut tenir propre.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Plessis_le_roiSLT.jpg'),
      },
      {
        nom: 'Les résidences : balcon, pergola et rez-de-jardin',
        texte: 'Côté immeubles, l’extérieur se résume à quelques mètres carrés, avec un salon en résine et des coussins qui dorment dehors. Un chat y trouve une couchette de luxe. **Le bon geste** : ranger les coussins dans un coffre fermé et battre le tapis d’extérieur en bas, pas au-dessus du voisin. **Le geste inutile** : traiter les plates-bandes communes de sa propre initiative. Elles relèvent du gestionnaire.',
        photo: photoVille('savigny-le-temple', 'residence-blanche.jpg', 'Une résidence blanche à balcons fleuris, avec des arbres et une pelouse au pied, le long d’une avenue de Savigny-le-Temple', 'Une **résidence à balcons fleuris** : en étage, les coussins laissés dehors sont le premier objet à contrôler.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:AVENUEJULESVALLES.jpg'),
      },
      {
        nom: 'Le Petit-Plessis : grands abris et vieilles dépendances',
        texte: 'Murs bas, peupliers, prés : le hameau rappelle la Savigny d’avant la ville nouvelle. L’Insee ne compte que 139 résidences principales antérieures à 1919 dans toute la commune. Autour de bâtiments de ce genre, on garde de la place, donc des réserves : sacs, paille, couvertures de déménagement. **Le bon geste** : tout sortir une fois l’an et jeter sans regret. **Le geste inutile** : poser un diffuseur dans un appentis ouvert aux courants d’air.',
        photo: photoVille('savigny-le-temple', 'petit-plessis-2.jpg', 'De hauts peupliers derrière des maisons basses aux toits de tuiles, au bord d’un pré, au Petit-Plessis à Savigny-le-Temple', 'Le **Petit-Plessis** et ses peupliers : une vieille dépendance se vide et se balaie avant de se traiter.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:PETITPLESSIS_2.jpg'),
      },
      {
        nom: 'Le ru de Balory et la forêt de Rougeau : dehors, mais pas chez vous',
        texte: 'On y emmène le chien, on longe l’eau, on coupe par les bois à l’ouest. La faune y porte ses propres parasites, et nul ne va traiter une forêt. **Le bon geste** : un animal protégé en accord avec le vétérinaire, un coup de peigne avant de remonter en voiture ou de franchir le portail. **Le geste inutile** : renoncer à la promenade, ou laver le chien à chaque sortie avec un produit pris au hasard.',
        photo: photoVille('savigny-le-temple', 'balory-3.jpg', 'Le ru de Balory entre une berge d’herbe rase et un arbre penché couvert de broussailles, à Savigny-le-Temple', 'Le **ru de Balory** : la berge fauchée est peu accueillante pour les puces, la broussaille d’en face l’est davantage.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sltrubalory.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces dehors et dedans : quatre observations à faire à Savigny-le-Temple',
    intro: 'Dans l’herbe, tout saute : criquets, cicadelles, petites araignées. Avant d’accuser les puces, apprenez à distinguer ce que vous avez réellement sous les yeux, et surtout où vous l’avez trouvé.',
    items: [
      {
        nom: 'L’adulte sur le chien qui rentre',
        texte: 'Il est brun sombre, étroit comme une lentille vue par la tranche, et mesure au plus trois millimètres. Un insecte vert, ou qui déplie des ailes, n’en est pas un. Posez le chien sur un drap blanc devant la porte et passez le peigne : ce qui tombe se voit tout de suite. Sur les chiens comme sur les chats, plus de neuf puces sur dix appartiennent à l’espèce dite **du chat**.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** : au jardin, on la confond avec d’autres insectes sauteurs ; ses flancs aplatis la trahissent.' },
      },
      {
        nom: 'La larve au fond de la niche',
        texte: 'Dehors, elle ne survit que dans un milieu qui la protège du soleil et de la sécheresse : fond de niche, litière de feuilles, terre fraîche sous un plancher. Blanchâtre et sans pattes, elle ressemble à un petit ver. Videz la niche sur une bâche claire et observez. Si vous en voyez, l’animal a un second foyer hors de la maison, et il faut mener les deux nettoyages ensemble.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dehors, c’est sous une vieille couverture ou un tas de feuilles qu’elle a sa chance, pas en plein soleil.' },
      },
      {
        nom: 'Le cocon dans les coins de l’abri',
        texte: 'Il se fixe dans une rainure de bois, un angle de dalle, un pli de bâche. Poussiéreux, il se confond avec les toiles d’araignée. Au frais d’un cabanon, l’adulte enfermé peut attendre longtemps, jusqu’à un an d’après l’université de Californie. D’où cette mésaventure de printemps : on rouvre l’abri après l’hiver, on s’assoit, et les chevilles picotent dans l’heure.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : dans un abri, cherchez le même cordon grisâtre au bas des parois.' },
      },
      {
        nom: 'Les boutons après une soirée sur la terrasse',
        texte: 'Pieds nus sous la table, un soir d’été : au réveil, des boutons rouges encerclent la cheville. Moustiques et aoûtats laissent aussi des traces après ces soirées-là, et l’on se trompe facilement. Demandez-vous si les piqûres apparaissent également quand vous restez à l’intérieur. Un médecin ou un pharmacien conseillera pour la peau ; [l’identification du nuisible](/identifier-nuisible), elle, passe par l’insecte.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : après une soirée dehors, vérifiez si elles se répètent aussi dans la maison.' },
      },
    ],
  },
  local: {
    titre: 'Traiter son jardin contre les puces à Savigny-le-Temple : à faire, à ne pas faire',
    paras: [
      '**La niche.** C’est elle qu’il faut examiner en premier, avant l’herbe, avant la haie. Un animal y passe des heures au même endroit, les œufs y tombent, l’ombre les protège. À faire : sortir la litière dans un sac fermé, brosser les angles, laver, laisser sécher en plein soleil, puis remettre une couverture que la machine accepte à 60 °C. À éviter : repeindre par-dessus, remplir d’insecticide un espace clos où le chien va dormir, offrir la vieille niche au voisin.',
      '**L’abri et le garage ouvert.** Un cabanon n’a pas de puces par vocation ; il en a quand un chat, un hérisson ou des souris s’y installent. À faire : surélever ce que l’on garde, jeter les tapis « qui peuvent servir », chercher des crottes de rongeurs, puis boucher le passage sous la porte. À éviter : enfermer un animal en rebouchant sans vérifier. S’il y a un nid occupé, laissez-le tranquille et demandez conseil. Pour des rats, la page [dératisation à Savigny-le-Temple](/deratisation/savigny-le-temple) prend la suite.',
      '**La terrasse.** Le dessus, balayé et sec, n’intéresse guère les puces. Le dessous d’un plancher en bois, frais et tapissé de débris, davantage. À faire : obturer les côtés avec un grillage fin, une fois certain qu’aucun animal ne s’y trouve, aspirer entre les lames, rentrer les coussins la nuit. Le rail et le seuil de la porte-fenêtre méritent le même soin : c’est le point de passage entre les deux mondes. À éviter : arroser les lames chaque soir pour « noyer » les œufs, car l’humidité profite aux larves.',
      '**La haie et la pelouse.** Le NPIC le rappelle, le soleil dessèche les jeunes puces : une herbe courte et bien exposée leur est hostile. Il ne sert donc à rien de la couvrir d’insecticide, qui toucherait au passage bien d’autres insectes. À faire : tondre régulièrement, ramasser les feuilles, aérer le pied des arbustes, éclaircir le coin où le chien creuse son trou d’ombre. À éviter : nourrir les chats de passage au bord du massif, ce serait leur réserver la table. Avec ces quatre endroits en ordre, le jardin cesse d’alimenter la maison, et le traitement intérieur peut tenir.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Savigny-le-Temple (77176) : du portail au canapé, en quatre temps',
    etapes: [
      { t: 'Un tour du propriétaire en photos', x: 'Envoyez-nous la niche, l’abri, la terrasse, le salon et, si vous l’avez, l’insecte. Dites où dort l’animal, dehors, dedans ou les deux. Le devis gratuit précise ce qui est à traiter. En appartement, le tarif commence à **120 € TTC** ; une maison est chiffrée sur devis, selon sa surface.' },
      { t: 'L’inspection commence dehors', x: 'Le technicien suit le chemin de l’animal : couchage extérieur, passage sous la haie, seuil, tapis d’entrée, puis pièces à vivre. Cette logique évite de traiter un salon que la niche viendrait réinfester. L’absence d’indice compte aussi : elle évite un traitement inutile.' },
      { t: 'Le cœur du traitement est dans la maison', x: 'Insecticide professionnel et régulateur de croissance sur les sols et les textiles, vapeur sèche sur les tissus qui la supportent, aucune personne ni aucun animal sur place pendant l’application. Dehors, nous vous indiquons ce qu’il faut vider, laver, fermer ou jeter, coin par coin.' },
      { t: 'Le retour au jardin', x: 'Attendez que les surfaces soient sèches pour rentrer. Aspirez l’intérieur tous les jours ou un jour sur deux ; dehors, tenez la niche et la terrasse propres. Quelques puces peuvent encore apparaître pendant une quinzaine de jours. Un second passage est programmé si besoin, et l’attestation vous est remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Savigny-le-Temple (77176) : cinq jardins types, cinq erreurs évitées',
    cas: [
      { t: 'La pelouse traitée trois fois', x: 'Cas type : un père de famille asperge le gazon à chaque piqûre, sans résultat. Le chien dort dans la buanderie, sur un coussin jamais lavé. L’erreur évitée : un quatrième bidon. On traite l’intérieur, on lave le coussin, le vétérinaire voit le chien, et l’herbe se contente d’une tonte.' },
      { t: 'La niche donnée par un collègue', x: 'Exemple imaginé : belle, solide, elle avait servi à deux chiens avant d’être posée sous le cerisier. Le nouveau locataire se gratte au bout de quinze jours. L’erreur évitée : traiter la maison en laissant la niche dehors. Elle est vidée, brossée, séchée au soleil, ou remplacée si le bois est trop fendu.' },
      { t: 'La famille de chats sous la terrasse', x: 'Situation type en rez-de-jardin. Une chatte a mis bas sous les lames, et les puces franchissent la baie vitrée. L’erreur évitée : boucher l’accès avec les petits à l’intérieur. On contacte la mairie ou une association de protection animale, on ferme ensuite, et l’on traite le séjour.' },
      { t: 'Le cabanon rouvert au printemps', x: 'Supposons un abri fermé depuis octobre, avec un vieux fauteuil. En avril, on y range les vélos et les mollets démangent. L’erreur évitée : rapporter le fauteuil au salon. Il part en déchetterie sous emballage, le sol de l’abri est aspiré, et l’**exterminateur** contrôle la maison par précaution.' },
      { t: 'Le locataire du rez-de-chaussée', x: 'Imaginons un appartement avec petite terrasse, sans animal, au bord d’une haie commune. L’erreur évitée : traiter soi-même un massif qui n’est pas à soi. On signale les chats errants au gestionnaire, on rentre les coussins, on traite l’appartement si l’inspection y trouve des puces.' },
    ],
  },
  quiPaie: {
    titre: 'Niche, jardin privé, haie commune : qui paie quoi contre les puces à Savigny-le-Temple ?',
    paras: [
      'Suivez la clôture, elle éclaire la discussion. À l’intérieur d’une maison que vous possédez, tout est à votre charge, la niche comme le salon ; c’est le cas des **59,8 %** de ménages propriétaires de la commune (Insee, 2023). Le devis sert alors surtout à décider des priorités : la maison en premier, les annexes si l’inspection le justifie.',
      'Dans une location, le jardin suit en général le logement, et son entretien courant revient à celui qui l’occupe. Mais une infestation présente à votre arrivée, y compris dans un abri laissé plein, se discute avec le bailleur : l’article 6 de la loi du 6 juillet 1989 exige un logement sans espèces nuisibles ni parasites. Photographiez l’extérieur à l’entrée, on y pense rarement. Si c’est votre chien qui a rapporté les puces, la dépense vous incombe en principe.',
      'Au pied d’un immeuble, haies, pelouses et locaux communs relèvent du syndic ou du bailleur social. À Savigny, 2 630 ménages vivent dans un logement HLM loué vide. Un courrier groupé, avec des photos, a plus de poids que dix appels isolés. La désinsectisation des parties communes peut ensuite figurer dans les charges récupérables. En cas de blocage, l’ADIL vous renseigne sans frais, et notre article [qui paie les nuisibles en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie) rassemble les repères utiles.',
    ],
  },
  faq: [
    { q: 'Faut-il traiter toute la pelouse contre les puces à Savigny-le-Temple ?', a: 'Non. Une herbe rase et ensoleillée dessèche les jeunes puces ; elles se maintiennent surtout à l’ombre et au frais. Occupez-vous de la niche, du dessous de la terrasse et du pied de la haie, puis de la maison, où se trouve l’essentiel de la population.' },
    { q: 'Comment désinfester une niche en bois ?', a: 'Videz-la, jetez la litière en sac fermé, brossez les joints, lavez et laissez sécher complètement au soleil. Une niche très fendue ou imprégnée mérite d’être remplacée. N’y vaporisez rien sans l’accord du vétérinaire, puisque l’animal y respire et s’y lèche.' },
    { q: 'Traitez-vous le jardin en même temps que la maison ?', a: 'L’inspection inclut l’extérieur ; le traitement, lui, se concentre sur le logement. Pour les coins de jardin, le nettoyage, le séchage et la fermeture des accès donnent l’essentiel du résultat. Si une annexe couverte héberge l’animal, signalez-la au moment du devis.' },
    { q: 'Mon chien vit dehors et ne rentre jamais : puis-je avoir des puces dans la maison ?', a: 'Oui. Vous le caressez, vous vous asseyez près de sa niche, les enfants jouent avec lui, sa couverture passe par la buanderie. Il suffit de quelques trajets. Vérifiez l’entrée et les pièces du bas, et demandez au vétérinaire de revoir sa protection.' },
    { q: 'Un hérisson dans le jardin peut-il infester la maison ?', a: 'Le passage direct est peu probable tant qu’il reste dehors. Les animaux sauvages peuvent porter des puces, mais elles ont besoin d’un relais pour entrer, le plus évident étant le chien qui va le renifler. Laissez le hérisson tranquille, éloignez l’animal de son abri.' },
    { q: 'Quelle période de l’année est la plus favorable aux puces dehors ?', a: 'Celle où il fait doux et humide ; la sécheresse et le plein soleil leur sont défavorables. Dans la maison, en revanche, le chauffage efface les saisons. Un jardin gelé en janvier ne dit donc rien de ce qui se passe sous le canapé.' },
    { q: 'Le tas de bois et le compost attirent-ils les puces ?', a: 'Pas directement, ils attirent plutôt des rongeurs, qui peuvent en porter. Rangez les bûches sur des palettes, loin de la porte, et couvrez le compost. Si vous voyez des crottes ou des galeries, le problème de rongeurs se traite en parallèle.' },
    { q: 'Puis-je boucher le dessous de la terrasse pour empêcher les chats d’y dormir ?', a: 'Oui, après avoir vérifié qu’aucun animal n’y est, surtout au printemps quand il peut y avoir des petits. Un grillage solide et fin fait l’affaire. Nettoyez l’espace avant de fermer : sous la terrasse, des cocons oubliés garderaient leurs occupantes.' },
    { q: 'Les coussins de mon salon de jardin peuvent-ils contenir des puces ?', a: 'Ils peuvent contenir des œufs et des larves si un chat y dort. Lavez les housses à 60 °C lorsque l’étiquette le permet, aspirez les mousses et rangez le tout dans un coffre fermé. Un coussin qui sent l’animal après lavage se remplace sans regret.' },
    { q: 'Combien faut-il prévoir pour une maison avec jardin ?', a: 'Un devis gratuit vous donnera le montant exact, car le prix suit la surface intérieure, les niveaux et les annexes concernées. Le repère connu est celui de l’appartement, **dès 120 € TTC**. La page [prix du traitement anti-puces](/tarifs/puces) explique comment il se calcule.' },
    { q: 'La terre de diatomée répandue au jardin est-elle une bonne idée ?', a: 'Non, ne comptez pas dessus pour régler une infestation. Mouillée, elle perd son effet, et sèche, sa poussière irrite les voies respiratoires, les vôtres comme celles du chien. Elle n’agit pas non plus sur ce qui se prépare dans la maison.' },
    { q: 'Mon appartement donne sur une pelouse à la Grange du Bois : d’où viennent les puces ?', a: 'Rarement de la pelouse elle-même. Cherchez un animal qui passe par votre balcon ou votre terrasse, un visiteur accompagné, un meuble récupéré, un ancien occupant. Si plusieurs voisins du rez-de-chaussée sont touchés, écrivez ensemble au gestionnaire.' },
    { q: 'Que dire à un voisin dont le chat dort chez moi ?', a: 'Expliquez-lui simplement la situation et proposez-lui de vérifier la protection de son animal avec son vétérinaire. De votre côté, retirez ce qui rend l’endroit confortable. Une accusation n’avance à rien : les puces ont pu suivre plusieurs chemins.' },
    { q: 'Les enfants peuvent-ils jouer dehors pendant le traitement de la maison ?', a: 'Oui, c’est même une solution pratique quand le temps le permet, avec un adulte et sans entrer. Ils rejoindront leur chambre une fois les sols secs, sur indication du technicien. Lavez auparavant les jouets en tissu qui ont traîné dans la niche ou la cabane.' },
    { q: 'La cabane des enfants a accueilli un chat : que faire ?', a: 'Videz-la, lavez les textiles à 60 °C, aspirez le plancher et laissez-la ouverte plusieurs journées sèches. Fermez-la ensuite la nuit. Si vous y êtes piqué malgré ce nettoyage, montrez-la au technicien lors de sa visite.' },
    { q: 'Mon potager est à côté de la niche : quelles précautions prendre ?', a: 'N’appliquez aucun insecticide à proximité des légumes. Pour les puces, il n’y a rien à traiter entre les salades : déplacez le couchage du chien, paillez moins épais dans le coin où il se couche, et concentrez l’effort sur l’animal et le logement.' },
    { q: 'Les puces du jardin sont-elles dangereuses pour mon chat ?', a: 'Elles le démangent et peuvent lui transmettre le ténia **Dipylidium caninum** s’il en avale une en se léchant. Le vétérinaire sait traiter ces deux aspects. Plus rarement, un jeune enfant peut être concerné par ce ver ; votre médecin vous répondra.' },
    { q: 'Et si les puces ne reviennent qu’après chaque balade en forêt de Rougeau ?', a: 'Parlez-en d’abord au vétérinaire : la protection de votre chien n’est peut-être plus à jour. Faites aussi contrôler la maison, car la coïncidence est trompeuse. Des adultes sortis de cocons sous le tapis peuvent très bien sauter sur lui à son retour.' },
    { q: 'Quelles autres villes du secteur desservez-vous ?', a: 'Toutes celles des environs, de Réau, qui touche la commune, aux autres villes de Sénart. À quelques kilomètres, sans en faire des voisines directes, [Combs-la-Ville](/puces/combs-la-ville) et [Melun](/puces/melun) ont leur propre page. La liste départementale se trouve sur [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'Un barbecue samedi, des puces sur la terrasse aujourd’hui : est-ce une urgence ?', a: 'Oui si elles sautent sur les jambes à chaque passage, car elles ont alors un foyer tout proche. Rentrez les coussins en sac, déplacez la table au soleil, gardez l’animal à distance, et appelez-nous. Le contrôle dira si la maison est touchée elle aussi.' },
  ],
  faqComplete: true,
  sources: [
    NPIC_PUCES,
    WIKI_FELIS,
    UC_IPM_PUCES,
    WIKI_CATFLEA,
    WIKI_FLEA,
    KENTUCKY_602,
    WIKI_DIPY,
    INSEE_SAVIGNY,
    GEO,
    WIKI_VILLE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces au jardin et à la maison à Savigny-le-Temple (77176) : sept choses à retenir',
      points: [
        '**Le soleil est votre allié** : une pelouse courte et exposée ne convient pas aux jeunes puces.',
        '**L’ombre est à surveiller** : niche, dessous de terrasse, abri, pied de haie.',
        '**La maison reste prioritaire** : œufs, larves et cocons s’y trouvent en grande partie.',
        '**L’animal voit le vétérinaire**, même s’il dort dehors.',
        '**Aucun bidon sur le gazon** : c’est inutile contre les puces et mauvais pour le reste.',
        '**Le tarif** : dès 120 € TTC pour un appartement, devis gratuit pour une maison ([tous les prix](/tarifs/puces)).',
        '**La garantie** : un an sur l’intervention, avec un nouveau traitement si besoin.',
      ],
    },
    barometre: 'Surfaces de forêt et de culture, nombre de maisons : ces valeurs décrivent la commune, elles ne localisent aucune puce. Pour savoir pourquoi l’ombre et l’humidité comptent à ce point dans la vie de l’insecte, parcourez [les étapes du cycle de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Ni chien ni chat, mais un jardin et des piqûres ? L’article [puces sans animal, d’où viennent-elles](/blog/puces-maison-sans-animal) examine la piste des visiteurs. Le détail de la prestation intérieure est donné sur [traitement des puces par un professionnel](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Savigny-le-Temple : à chaque espace son outil',
      intro: 'On ne traite pas un canapé comme un cabanon. Plus on s’éloigne du salon, plus le balai et le soleil remplacent le produit.',
      items: [
        { t: 'Au salon et dans les chambres', x: 'Insecticide professionnel associé à un régulateur de croissance, appliqué sur les sols, les bords et les textiles retenus. C’est ici que se gagne la partie.' },
        { t: 'Sur le canapé et le panier intérieur', x: 'La vapeur sèche chauffe les fibres sans les inonder. Housses et plaids suivent le chemin de la machine à laver.' },
        { t: 'À l’entrée et sur le seuil', x: 'Paillasson secoué au loin ou remplacé, rail de la baie aspiré, joint nettoyé : la zone de passage se contrôle comme une pièce.' },
        { t: 'Dans le garage et l’abri', x: 'On vide, on balaie, on aspire, on supprime les couchages improvisés. Un traitement s’envisage seulement si des indices de puces y sont relevés.' },
        { t: 'Au jardin', x: 'Tonte, ramassage des feuilles, litière de niche renouvelée, accès fermés. Pas d’épandage : le bon sens du jardinier suffit dans cette zone.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous confier vos puces à Savigny-le-Temple, dedans comme dehors ?',
      items: [
        { t: 'Nous regardons derrière la baie vitrée', x: 'Un traitement réussi au salon tient mieux quand quelqu’un a pensé à soulever le toit de la niche.' },
        { t: 'Nous savons ne pas traiter', x: 'Une haie saine ou une pelouse au soleil n’ont rien à recevoir. Vous le dire fait partie du travail.' },
        { t: 'Nous parlons chiffres avant de venir', x: 'Quelques photos, une surface, et vous recevez le devis gratuit du traitement.' },
        { t: 'Nous connaissons les rongeurs aussi', x: 'Si l’abri loge des souris, la même entreprise peut s’en charger, sans que vous ayez à chercher un second interlocuteur.' },
        { t: 'Nous détenons le Certibiocide', x: 'Ce certificat encadre l’usage des produits, une question sensible lorsqu’un potager et un bac à sable sont à dix pas.' },
        { t: 'Nous garantissons un an', x: 'Le printemps suivant est couvert : si les puces se maintiennent, nous reprenons l’inspection et le traitement si besoin.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Savigny-le-Temple : le jardin en une demi-journée',
      faire: [
        '**Tondre** et laisser sécher l’herbe au soleil.',
        'Mettre la **litière de la niche** dans un sac noué.',
        'Rentrer les **textiles d’extérieur** pour les laver, sans les poser sur le canapé.',
        'Dégager l’**accès à l’abri** et au dessous de la terrasse.',
        'Peigner l’animal **dehors**, au-dessus d’un drap clair, puis appeler son vétérinaire.',
      ],
      eviter: [
        'Répandre un **insecticide sur la pelouse**, surtout près de l’eau ou du potager.',
        'Brûler une **vieille niche** ou des feuilles infestées.',
        'Reboucher un passage **sans chercher** qui l’emprunte.',
        'Ramener le **tapis de l’abri** à l’intérieur.',
        'Laisser des **croquettes** dehors la nuit.',
      ],
      note: 'La maison a été fermée tout l’été pendant que les chats profitaient de la terrasse ? Deux explications se croisent alors, et notre article sur [les puces au retour des vacances](/blog/puces-retour-de-vacances-logement-vide) aide à les démêler.',
    },
    tarifsIntro: 'À Savigny-le-Temple, 36,4 % des résidences principales ont cinq pièces ou davantage (Insee) : le devis d’une maison dépend d’abord de cette surface intérieure. Indiquez aussi où l’animal passe la nuit et quelles annexes il utilise. L’étude est gratuite et commence avec vos photos.',
    garantie: {
      titre: 'Garantie anti-puces à Savigny-le-Temple : une année entière, belle saison comprise',
      paras: [
        'Les premiers quinze jours, des adultes peuvent encore sortir des cocons restés dans la maison. Continuez d’aspirer et de circuler. Dehors, notez ce que vous observez : une puce sur la terrasse et une puce sur le tapis ne racontent pas la même histoire, et cette précision nous aide.',
        'Si l’infestation tient toujours au-delà de quatre semaines, repère donné par l’université du Kentucky, la **garantie d’un an** s’applique et nous revenons traiter si besoin. Avant cela, refaites le tour des quatre coins d’ombre. Une niche retournée à sa place d’origine, une nouvelle portée de chatons sous les lames ou un coussin oublié peuvent suffire à relancer la machine.',
      ],
    },
    pros: {
      titre: 'Résidences, bureaux et commerces de Savigny-le-Temple : gérer les puces qui viennent des abords',
      intro: 'Pour un gestionnaire, l’extérieur est à la fois une vitrine et une porte. Nous examinons les deux, puis nous proposons un traitement sur devis.',
      items: [
        { t: 'Syndics et bailleurs sociaux', x: 'Haies fournies, soupiraux, locaux à vélos : nous regardons si des chats ou des rongeurs s’y abritent, puis nous proposons un traitement des locaux touchés.' },
        { t: 'Entreprises de la zone d’activité', x: 'À l’est de la voie ferrée s’étend un secteur d’usines et de commerces. Vestiaires, bureaux moquettés et postes de garde se traitent quand l’activité s’arrête.' },
        { t: 'Restaurants et commerces', x: 'Une terrasse couverte où dort un chat mérite le même contrôle qu’une salle. Le passage se cale avant l’ouverture ou après le service.' },
        { t: 'Foyers et Ehpad', x: 'Un patio, un banc à l’ombre, un chat adopté par les résidents : l’équipe nous indique ses habitudes, nous en déduisons les endroits à inspecter.' },
      ],
    },
    prevention: {
      titre: 'Un jardin de Savigny-le-Temple sans puces : cinq gestes au fil de l’entretien',
      items: [
        { t: 'Au printemps, vider', x: 'Abri, coffre, cabane : tout dehors un matin sec, un coup de balai, et les vieux textiles à la déchetterie.' },
        { t: 'En été, éclaircir', x: 'Relevez les branches basses, tondez sous le salon de jardin, laissez entrer la lumière là où le chien fait sa sieste.' },
        { t: 'À l’automne, ramasser', x: 'Un tas de feuilles humides près de la porte offre un gîte à toute une petite faune. Installez-le au fond du terrain, loin des couchages.' },
        { t: 'En hiver, surveiller la maison', x: 'L’animal rentre davantage, les textiles aussi. C’est la saison du peigne et de l’aspirateur plutôt que du râteau.' },
        { t: 'Toute l’année, protéger', x: 'Le vétérinaire fixe le rythme. Un chien de jardin en a autant besoin qu’un chien de salon.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Savigny-le-Temple (77176) : quand la terrasse devient impraticable',
      paras: [
        'Trois pas dehors et les chaussettes se couvrent de points sombres ; ou bien les enfants reviennent piqués et la maison commence à suivre. C’est une **urgence** à traiter dans le bon ordre : fermez la baie, retirez les textiles extérieurs, tenez l’animal hors des chambres, appelez. Nous répondons chaque jour, week-end compris.',
        'Au **07 68 07 72 19** ou sur WhatsApp, commencez par nous dire où vous voyez les puces : dehors seulement, dedans seulement, ou des deux côtés. Cette seule réponse oriente l’inspection. Ajoutez une photo de la niche ou de la terrasse, la surface du logement, et l’**exterminateur de puces** préparera sa visite en conséquence.',
      ],
    },
    mairieNote: 'Des chats sans maître se sont installés près de chez vous à Savigny-le-Temple ? Signalez-les à la mairie, qui peut vous orienter. Le traitement des puces dans une maison, un jardin privé ou une résidence reste à la charge de l’occupant, du propriétaire ou du gestionnaire.',
  },
}

export default fiche
