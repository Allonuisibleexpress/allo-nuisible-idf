import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '78383',
  signes: {
    titre: 'Punaises de lit à Maurepas : six miettes que l’insecte laisse après son repas',
    intro: 'Le nom de la ville viendrait d’une « mauvaise pâture », celle que trouvaient jadis les bêtes sur ce plateau. La punaise de lit, elle, mange bien partout où l’on dort. Voici ce qu’elle oublie sur la nappe.',
    items: [
      'La convive elle-même : brune, ovale, 5 à 7 mm, gonflée après son repas. Dans un pavillon des années 1970, regardez derrière la **tête de lit fixée au mur**, posée là depuis l’emménagement.',
      'Les petites, de 1,5 à 4,5 mm, muent cinq fois avant l’âge adulte. Leurs peaux vides, légères comme une pelure d’oignon, s’accumulent dans le galon du matelas.',
      'Des œufs d’un millimètre, disposés à l’abri. Sur un **canapé-lit de chambre d’appoint**, soulevez la sangle élastique et l’étiquette cousue : deux abris que l’on oublie.',
      'Des points noirs, traces de digestion. Ils se lisent sur les lattes claires, sur le papier peint derrière le chevet et, dans un immeuble des Friches, au bas de la cloison commune.',
      'Au petit matin, des marques sur les épaules ou les avant-bras, parfois alignées. Un seul repas en laisse peu ; c’est leur retour au fil des semaines qui compte.',
      'Une tablée entière, adultes, larves et peaux dans la même fente. Ne passez pas l’aspirateur avant d’avoir pris une photo nette, puis une seconde qui montre le meuble en entier.',
    ],
  },
  chiffres: {
    titre: 'Le logement maurepasien à la loupe, pour mieux chercher les punaises de lit',
    intro: 'Rien dans ces lignes ne compte des insectes. Elles décrivent en revanche une ville sortie des champs en vingt ans, de grandes maisons et des occupants fidèles, trois traits qui orientent une recherche.',
    lignes: [
      { i: 'Résidences principales bâties de 1971 à 1990', v: '5 203, soit 60,7 %', x: 'Six sur dix environ : la ville nouvelle a donné à ses chambres un air de famille, avec des plinthes et des placards comparables.' },
      { i: 'Ancienneté moyenne des propriétaires', v: '19,0 ans', x: 'Le temps de voir partir les enfants, puis de rouvrir leur chambre pour un petit-fils ou un ami de passage.' },
      { i: 'Logements de cinq pièces ou plus', v: '2 946, soit 32,5 %', x: 'Un ménage sur trois environ dispose de plusieurs lits de réserve. Chacun compte lors de l’inspection.' },
      { i: 'Maisons', v: '3 787, soit 39,0 %', x: 'Un garage, un palier, parfois un mur partagé : la colonie y suit les habitudes de sommeil plus que les tuyaux.' },
      { i: 'Appartements', v: '5 859, soit 60,4 %', x: 'Ils étaient 4 796 en 2017. La ville des pavillons est aussi une ville d’étages, donc de voisins à prévenir.' },
      { i: 'Locataires', v: '3 451, soit 38,1 % des ménages', x: 'Contre 2 409 en 2017. Avec eux arrivent plus d’états des lieux, plus de cartons, plus d’occasions de regarder.' },
      { i: 'Femmes vivant seules', v: '1 979, soit 21,9 % des ménages', x: 'Sans autre dormeur pour comparer, un avis extérieur sur photo aide à trancher dès les premiers boutons.' },
      { i: 'Habitants de 80 ans ou plus', v: '1 188, soit 5,8 %', x: 'Ils étaient 705 en 2012. Un matelas lourd ne se soulève pas seul : proposez votre aide en changeant les draps.' },
      { i: 'Hôtels au 1er janvier 2026', v: '3 hôtels, 233 chambres', x: 'De l’étape à une étoile au quatre étoiles, la tête de lit démontable reste le meilleur allié du contrôle.' },
    ],
    note: 'Origine des valeurs : recensement de la population 2023 et capacité d’hébergement au 1er janvier 2026, publiés par l’Insee. Une maison habitée depuis vingt ans peut rester indemne toute sa vie. Les ordres de grandeur nationaux figurent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, studio, chambre louée : la carte des traitements contre les punaises à Maurepas',
    intro: 'Six tables, six services différents. Choisissez la vôtre : vous saurez quels endroits l’insecte préfère, avec quoi nous intervenons et comment dresser la pièce avant notre arrivée.',
    lignes: [
      { l: 'Maison de cinq pièces, enfants partis', risque: 'Lits de réserve, placards pleins, tête de lit murale', methode: 'Inspection de chaque couchage, **froid** sur ceux qui sont atteints', preparer: 'Rouvrir les volets, enlever ce qui recouvre les lits inutilisés' },
      { l: 'Pavillon loué en colocation', risque: 'Une chambre par personne, canapé partagé', methode: 'Toutes les chambres le même jour, vapeur dans les couloirs', preparer: 'Fixer une heure où chacun peut ouvrir sa porte' },
      { l: 'Trois-pièces des Friches', risque: 'Murs courbes, meubles écartés des angles, palier', methode: 'Protocole **mixte** si la colonie a gagné les cloisons', preparer: 'Envoyer au bailleur les photos et la liste des pièces' },
      { l: 'Deux-pièces au centre piétonnier', risque: 'Lit et penderie côte à côte', methode: '**Cryogénie** du couchage et des vêtements suspendus, vapeur au sol', preparer: 'Laisser la penderie accessible, sans la vider' },
      { l: 'Maison ancienne du village', risque: 'Pierre, poutres basses, volets intérieurs', methode: '**Vapeur sèche** à petite vitesse dans les joints', preparer: 'Décrocher les cadres voisins du lit, les laisser dans la pièce' },
      { l: 'Chambre d’hôtel près de la nationale', risque: 'Porte-bagages, rideau lourd, cloison mitoyenne', methode: 'Neige carbonique, contrôle à gauche, à droite, dessus et dessous', preparer: 'Retirer la chambre de la vente, conserver le linge en sac' },
    ],
    fin: 'Le premier prix est de 290 € TTC, pour un studio ou un T1 et pour deux passages. Les maisons sont chiffrées sur devis, gratuitement. Nos éléments de calcul sont détaillés dans la [grille du traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Maurepas, ou l’art de servir un mauvais repas aux punaises de lit',
    intro: 'Une ville peut porter un nom prédestiné. Encore faut-il l’appliquer à la chambre : moins d’abris, moins de surprises, et une réaction rapide quand l’insecte s’invite à table.',
    blocs: [
      {
        t: 'Comprendre son appétit pour cesser de lui courir après',
        paras: [
          'La punaise de lit ne grignote pas vos draps et ne s’intéresse pas aux restes de cuisine. Elle se nourrit d’un dormeur, la nuit, puis retourne à son abri. Le reste du temps, elle ne bouge guère. Voilà pourquoi une maison étincelante peut être touchée, et pourquoi un placard en désordre au sous-sol n’attire personne.',
          'Cette routine explique aussi l’erreur la plus répandue : changer de lit. Le couple quitte la chambre, s’installe chez l’aîné, puis dans le salon. L’insecte, privé de convive, se déplace à son tour, ou patiente ; un adulte tient plusieurs mois sans manger. **Vous n’affamez pas la colonie, vous l’étalez.** Restez à votre place, avec des draps clairs changés à chaque lavage à 60 °C.',
          'Ce qui dérange réellement l’insecte est plus simple : un lit isolé, dont la couette ne traîne pas, sans boîte glissée dessous ni vêtement jeté au pied. Moins il y a de ponts entre le mur, le sol et le matelas, plus ses trajets deviennent visibles. Vous gagnez une vue dégagée sur ses allées et venues. À une température de 21 à 27 °C, un œuf devient adulte en un mois environ, donc quatre dimanches de contrôle couvrent un cycle entier. Notre article sur le [cycle de vie](/blog/cycle-de-vie-punaise-de-lit) reprend ces étapes en images.',
        ],
      },
      {
        t: 'Le retour au bercail : un enfant de vingt-cinq ans et son camion',
        paras: [
          'Il avait quitté la maison pour une colocation, il revient entre deux emplois. Avec lui arrivent un matelas, un fauteuil de bureau, six sacs et une lampe dont personne ne veut. Sa chambre l’attend, inchangée. Les parents, propriétaires depuis 19,0 ans en moyenne dans la commune, sont heureux ; ils ouvrent grand la porte et le palier se remplit.',
          'Demandez-lui franchement comment se passait la vie là-bas. Un colocataire avait-il des boutons ? Le logement a-t-il été traité ? Le logement partagé fait partie des facteurs de risque relevés par l’Anses, ce n’est donc pas une accusation. Selon la réponse, **le matelas ne monte pas** : l’ancien lit de la maison suffira quelques semaines.',
          'Pour le reste, le garage devient salle de tri. Le linge passe directement au lavage chaud. Le fauteuil est retourné, son assise éclairée par-dessous, ses roulettes démontées si un doute persiste. La lampe et les câbles se regardent en deux minutes ; la vieille couette, elle, passe à la machine ou reste dehors. Les livres et les papiers patientent dans des cartons fermés, étiquetés, ouverts un à un sur une table claire. Trois soirées suffisent. À la fin, il ne reste dans la chambre que ce qui a été vu, et votre grand enfant retrouve ses murs sans y apporter d’invités.',
        ],
      },
      {
        t: 'Matelas neuf : acheter après, et non pendant',
        paras: [
          'À la sortie sud, une vaste zone commerciale longe la nationale. Quand les démangeaisons s’installent, la tentation est immédiate : on file choisir un matelas, on se fait livrer samedi, on se débarrasse de l’autre. Deux semaines plus tard, le neuf porte les mêmes points noirs. La colonie vivait aussi dans le sommier, le chevet et la plinthe ; elle a simplement changé de nappe.',
          'Attendez. Le traitement des punaises de lit vise toute la zone de sommeil, pas un seul objet. Un matelas en bon état peut être traité sur place par le froid, et sa conservation dépend surtout de son usure. Si vous tenez à le remplacer, **programmez la livraison après le second passage** et la vérification de la chambre. Prévenez le livreur s’il doit reprendre l’ancien, afin que celui-ci soit emballé avant de franchir la porte.',
          'Au magasin, demandez comment les reprises voyagent par rapport aux produits neufs. Chez vous, gardez l’emballage fermé jusqu’à la pose, coupez-le dans la chambre et regardez les coutures avant de faire le lit. Notez la date de la pose. Prévoyez une housse intégrale à fermeture : elle ne tue rien, mais elle rend la surface lisse, claire et facile à relire. La question du remplacement est traitée plus en détail dans [faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas).',
        ],
      },
      {
        t: 'Colocataires dans un cinq-pièces : une maison, plusieurs vies nocturnes',
        paras: [
          'Une grande maison se partage bien. Trois ou quatre adultes, une chambre chacun, une cuisine commune et un canapé où tout le monde finit par s’endormir. Le problème, en cas de punaises, est moins l’insecte que le silence. Celui qui l’a trouvé craint de passer pour responsable ; les autres se grattent en secret.',
          'Fixez la règle le jour de la signature, au même titre que le ménage : **toute trace se dit dans la journée**, photo à l’appui, sur le groupe de la maison. Chacun contrôle alors sa propre chambre avant le soir. Relevez l’ordre d’arrivée des marques et la liste des nuits passées ailleurs. Vous éviterez les soupçons, et le technicien disposera d’une chronologie. Le canapé du salon entre dans la liste, avec le nom de ceux qui s’y endorment.',
          'Le jour de la visite, toutes les portes doivent pouvoir s’ouvrir, même celle du colocataire en déplacement. Une clé confiée et un message d’accord règlent la question. Un traitement des punaises de lit qui oublierait une chambre sur quatre serait à recommencer. Côté bail, prévenez le propriétaire dès le premier signe et gardez une trace écrite de vos échanges : la loi de 1989 lui demande un logement exempt de nuisibles. Pour l’organisation concrète du linge et des sacs, la liste [préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit) peut être affichée sur le réfrigérateur.',
        ],
      },
      {
        t: 'Le lit pliant qui fait le tour de la sente',
        paras: [
          'Entre pavillons mitoyens, on se prête une échelle, un barbecue, et le fameux lit d’appoint. Il part chez les voisins pour Noël, chez leur fille au printemps, revient plié dans sa housse avec un mot gentil. En un an, il a connu quatre chambres. Personne ne l’a jamais ouvert à la lumière du jour. Ce lit-là voyage davantage que ses propriétaires.',
          'Prêter reste une belle habitude, il suffit d’y ajouter un petit rituel. Au départ comme au retour, dépliez le lit dehors ou dans l’entrée. Regardez les coutures du matelas fin, les œillets de la toile, les charnières, l’élastique qui maintient l’ensemble. **La housse de rangement mérite son propre examen**, retournée comme une chaussette, puis lavée à 60 °C si la matière le supporte.',
          'Notez le nom de l’emprunteur et la date sur un ruban adhésif collé au cadre. Cela semble excessif, jusqu’au jour où une trace apparaît : en une minute, vous savez qui prévenir. Si le lit est atteint, ne le remisez pas au garage avec les vélos et ne le rendez pas non plus. Laissez-le dans la pièce où vous l’avez découvert, prévenez les foyers concernés et envoyez-nous une image. Un foyer repéré sur un seul couchage se traite plus simplement qu’une rangée de maisons.',
        ],
      },
      {
        t: 'Vêtements de seconde main, costumes, manteaux prêtés : la penderie en transit',
        paras: [
          'Une robe trouvée en friperie, un costume prêté pour un spectacle, un sac de manteaux donné par une cousine : le textile circule plus vite que les meubles. Il présente un avantage, il se lave. Le risque se concentre donc sur les quelques heures qui séparent le sac de la machine, surtout si ce sac attend sur le lit. Un coffre de voiture ou un crochet d’entrée conviennent mieux.',
          'Procédez à l’envers de l’habitude. Lancez d’abord le cycle à **60 °C** pour tout ce qui l’autorise, essayez ensuite. Pour une veste doublée ou une pièce délicate, contrôlez le col, les revers de poche, l’intérieur des épaulettes. Une petite pièce peut séjourner au congélateur, à −20 °C pendant 72 heures au moins, dans un sachet fermé dont vous aurez chassé l’air.',
          'Accrochez les nouveaux venus à part, sur un portant ou derrière une porte, et ne les mélangez à la penderie qu’après contrôle. Si votre enfant participe à une troupe ou à un groupe de musique, demandez à récupérer le costume dans une housse à son nom. Rien de tout cela n’exige de renoncer à la seconde main, qui a d’autres mérites. Il s’agit de donner à chaque vêtement un sas entre deux propriétaires, et l’article [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) vous dira quoi faire selon la matière.',
        ],
      },
      {
        t: 'Vivre seule et ne pas porter le doute seule',
        paras: [
          'Près de deux mille Maurepasiennes, 1 979 exactement, forment un ménage à elles seules. Quand une rougeur apparaît, il n’y a personne pour dire « moi aussi ». On pense à un aliment, à une lessive, à l’âge. On en parle tard, parfois après avoir jeté un lit entier pour rien. Or une seconde paire d’yeux, même inexpérimentée, voit ce que l’habitude efface.',
          'Choisissez une personne de confiance et demandez-lui un quart d’heure. À deux, un matelas se redresse facilement ; l’une tient la lampe, l’autre regarde. Commencez par le côté du mur, finissez par le dessous du sommier. Si aucune trace n’apparaît, notez la date et recommencez une semaine plus tard. **Une photo vaut mieux qu’un souvenir** : elle peut être montrée à un médecin, à un voisin ou à nous.',
          'Si l’insecte est confirmé, vous n’avez pas à tout porter. Dites-nous ce qui est lourd, ce qui vous fatigue, l’heure à laquelle vous préférez recevoir. Un traitement des punaises de lit se prépare sans héroïsme. Le linge et les sacs peuvent être répartis sur plusieurs jours, un à la fois. Prévenez aussi votre famille : non par gêne, mais pour que la visite du dimanche ne finisse pas en sieste sur le lit concerné. Après le second passage, gardez l’attestation près du carnet d’adresses, avec notre numéro.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit dans un pavillon de Maurepas : l’exemple type, servi en six plats',
    intro: 'Imaginons deux retraités dans une maison de cinq pièces. Leur fils est revenu vivre à l’étage il y a deux mois ; des marques sont apparues chez lui, puis dans la chambre d’en face.',
    etapes: [
      { t: 'L’entrée', x: 'Une photo du matelas du fils nous parvient sur WhatsApp. Nous rappelons, vérifions l’espèce et demandons quels meubles sont arrivés avec lui. Le numéro reste le même pour toute la suite : 07 68 07 72 19.' },
      { t: 'L’addition d’abord', x: 'Pour une maison, le devis gratuit précise les pièces à traiter et celles à contrôler. Il est accepté avant toute visite, donc sans surprise au dessert.' },
      { t: 'La mise en place', x: 'Le linge des deux chambres passe à 60 °C. Les lits de réserve sont découverts. Le fauteuil du fils reste où il est, pour être examiné.' },
      { t: 'Le premier service', x: 'Deux chambres présentent des traces, la troisième est saine. Le froid traite les matelas, la vapeur les plinthes et le palier ; un appoint d’insecticide n’est envisagé que pour une fissure profonde.' },
      { t: 'Le second service', x: 'Entre dix et quinze jours plus tard, on vise les larves sorties des œufs. La chambre saine est contrôlée une nouvelle fois.' },
      { t: 'Le café', x: 'Attestation remise, garantie d’un an ouverte. Les parents gardent des draps unis pendant un mois et le fils range enfin ses cartons.' },
    ],
  },
  choisir: {
    titre: 'Choisir son entreprise contre les punaises de lit à Maurepas : lire la carte avant de commander',
    intro: 'Vous êtes chez vous, vous décidez, même dans l’urgence. Une société de désinsectisation, la nôtre comme toute autre, doit accepter que vous lisiez chaque ligne avant de signer.',
    criteres: [
      { t: 'Une carte avec les prix', x: 'Le nôtre commence à **290 € TTC** pour un studio ou un T1. Une maison réclame un devis, remis avant le déplacement et sans frais.' },
      { t: 'Le détail des pièces', x: 'Le document distingue les pièces traitées des pièces inspectées. Dans une grande maison, cette nuance évite tout malentendu sur le travail prévu.' },
      { t: 'Le service en deux temps', x: 'Les deux passages compris doivent apparaître noir sur blanc, avec un écart de dix à quinze jours. Demandez la seconde date dès la première visite.' },
      { t: 'Le savoir-faire', x: 'Un exterminateur qui applique un insecticide professionnel est titulaire du **Certibiocide**. Lisez le nom et la validité, comme on vérifie une carte d’identité.' },
      { t: 'La recette', x: 'Froid, vapeur ou association des deux avec un appoint : faites-vous expliquer ce qui conviendra au lit de votre petite-fille et à la vieille commode.' },
      { t: 'La note finale', x: 'Une attestation nominative, une garantie d’un an, des conditions lisibles. Sans papier, il ne reste d’une bonne intervention qu’un souvenir.' },
    ],
  },
  faq: [
    { q: 'Mon enfant revient vivre à la maison : son matelas peut-il apporter des punaises de lit ?', a: 'Oui, si son ancien logement était infesté. Avant de le monter à l’étage, demandez s’il y a eu des piqûres ou un traitement là-bas, puis examinez les coutures sur une bâche, dans le garage. En cas de doute, utilisez plutôt un lit déjà présent chez vous. Lavez son linge à 60 °C et ouvrez ses cartons un par un.' },
    { q: 'Quand acheter un matelas neuf après des punaises de lit ?', a: 'Après le second passage, quand la chambre a été vérifiée. Un matelas livré trop tôt serait placé au milieu d’insectes encore présents dans le sommier ou les plinthes. Attendez aussi d’avoir l’avis du technicien : l’ancien peut être conservé après un traitement par le froid s’il n’est pas usé. Une housse intégrale protégera ensuite le nouveau.' },
    { q: 'Une friperie peut-elle vendre un vêtement porteur de punaises ?', a: 'C’est possible, comme pour tout textile ayant séjourné dans une chambre infestée. Le lavage à 60 °C règle la question pour les matières qui le supportent. Gardez le sac fermé jusqu’à la machine et ne posez pas vos trouvailles sur le lit. Pour une petite pièce fragile, un congélateur à −20 °C pendant 72 heures au moins constitue l’autre solution.' },
    { q: 'Un lit pliant prêté à un voisin doit-il être traité à son retour ?', a: 'Pas systématiquement : commencez par l’inspecter. Dépliez-le à la lumière, regardez la toile, les charnières et l’envers du matelas. S’il n’y a ni point noir, ni mue, ni insecte, lavez la housse et rangez-le. Si vous trouvez une trace, laissez-le dans la pièce où il se trouve, prévenez votre voisin et demandez un avis sur photo.' },
    { q: 'Les punaises de lit descendent-elles au garage d’un pavillon ?', a: 'Elles n’ont aucune raison d’y aller d’elles-mêmes, puisque personne n’y dort. En revanche, un matelas ou un fauteuil infesté que l’on y dépose peut les y conduire, et elles tiennent plusieurs mois sans repas. Ne transférez donc rien de la chambre vers le garage avant notre avis. Ce qui s’y trouve déjà pourra être examiné lors de la visite.' },
    { q: 'Dans une colocation, qui doit appeler l’entreprise ?', a: 'Prévenez d’abord le propriétaire, tenu de fournir un logement exempt de nuisibles. Il organise l’intervention ou vous demande de fixer le rendez-vous. Désignez un seul interlocuteur parmi les colocataires : il transmet les photos, la date des premières marques et les disponibilités de chacun. Toutes les chambres doivent être ouvertes le jour prévu, y compris celles où personne ne se plaint.' },
  ],
}
export default plus
