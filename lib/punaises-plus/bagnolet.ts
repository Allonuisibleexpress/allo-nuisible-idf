import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93006',
  signes: {
    titre: 'Punaises de lit à Bagnolet : les indices à photographier avant de déplacer un meuble',
    intro: 'Ne rangez rien, ne secouez rien. Dans un deux-pièces dense, le moindre coussin remué efface une piste. Prenez vos clichés dans l’état, avec un ticket de métro ou une pièce de monnaie pour l’échelle.',
    items: [
      'À côté d’une pièce d’un centime, elle paraît modeste : 5 à 7 mm, un brun qui vire au rouge après un repas. Dans une chambre mansardée, éclairez les **chevrons** au-dessus de l’oreiller.',
      'Entre l’œuf et l’adulte, tout se joue en un mois environ dans une pièce à 21 °C ou plus. Leurs peaux vides, légères, se déposent au pied d’une mezzanine.',
      'Prenez une lampe rasante : l’œuf projette une petite ombre, la poussière non. Dans un lit fait maison, les têtes de vis enfoncées trop loin forment de petits puits : éclairez-les un par un.',
      'Du brun au noir, rondes, un peu grasses. Un canapé partagé entre colocataires en porte sous l’assise, le long de la toile agrafée.',
      'Une réaction peut survenir plusieurs jours après la piqûre. Ne cherchez donc pas forcément le lit de la veille : remontez une semaine en arrière.',
      'Ce regroupement se loge là où deux matières se rencontrent : bois et plâtre, tissu et métal. Dans les logements anciens des **Coutures**, vérifiez le pied des cloisons ajoutées.',
    ],
  },
  chiffres: {
    titre: 'Bagnolet vue par l’Insee : dix nombres à garder en tête face aux punaises de lit',
    intro: 'La commune touche Paris et se remplit à vue d’œil : le nombre de studios a presque doublé en onze ans, celui des maisons recule. Tout cela pèse sur la façon de chercher un insecte de chambre.',
    lignes: [
      { i: 'Appartements', v: '17 422, soit 89,5 % des logements', x: 'Neuf logements sur dix. La recherche inclut par principe la cloison du voisin, même quand il dort bien.' },
      { i: 'Studios', v: '2 473, contre 1 370 en 2012', x: 'Un format en plein essor. Peu de meubles, tous proches du lit : la visite gagne en précision.' },
      { i: 'Deux-pièces', v: '4 394, soit 24,6 %', x: 'Une chambre et un séjour qui sert au travail, aux amis, au linge. Le canapé mérite le même soin que le lit.' },
      { i: 'Ménages d’une personne', v: '6 840, soit 38,6 %', x: 'La part la plus haute depuis 2012, où elle était de 33,6 %. Une personne seule repousse l’appel plus facilement : fixez-vous une date limite.' },
      { i: 'Locataires', v: '12 077 ménages, soit 67,7 %', x: 'Deux foyers sur trois ont un bailleur à prévenir, privé ou public.' },
      { i: 'Arrivés depuis 2 à 4 ans', v: '4 607 ménages, soit 25,8 %', x: 'Un quart de la ville a emménagé récemment, meubles neufs et anciens mélangés.' },
      { i: 'Habitants de 25 à 39 ans', v: '10 147, soit 23,6 %', x: 'L’âge des colocations, des canapés prêtés et des week-ends improvisés.' },
      { i: 'Maisons', v: '1 750, soit 9,0 %', x: 'Rares et serrées les unes contre les autres : un mur mitoyen se contrôle des deux côtés.' },
      { i: 'Bâti de 1971 à 1990', v: '4 926 résidences principales, soit 29,0 %', x: 'Tours et dalles, avec des plinthes en plastique creuses qu’une lampe ne traverse pas. Le froid s’y engouffre.' },
      { i: 'Emménagés depuis moins de 2 ans', v: '2 007 ménages, soit 11,2 %', x: 'Leur premier hiver sur place est la bonne période pour poser une housse et prendre des photos de référence.' },
    ],
    note: 'Sources : Insee, recensement de 2023 ; aucun hôtel n’apparaît dans son relevé du 1er janvier 2026. Ces données racontent l’habitat bagnoletais, sans rien dire des infestations. Celles-ci sont traitées, études à l’appui, dans notre [Baromètre 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Mezzanine, colocation, tour ou maison : traiter les punaises de lit à Bagnolet',
    intro: 'Sur deux kilomètres carrés et demi, les formats se succèdent sans transition. Le tableau vous évite les généralités.',
    lignes: [
      { l: 'Deux-pièces avec mezzanine maison', risque: 'Vis, planches brutes, échelle, plafond', methode: '**Vapeur sèche** sur le bois brut, froid sur le matelas', preparer: 'Descendre la literie sans l’essorer ni la traîner' },
      { l: 'Colocation de quatre chambres', risque: 'Salon commun, puis chambres une à une', methode: 'Neige carbonique dans chaque chambre, le même jour', preparer: 'Désigner un interlocuteur, vider le salon des manteaux' },
      { l: 'Appartement en tour au Centre Sud', risque: 'Plinthes creuses, gaine, chambre d’angle', methode: 'Protocole **mixte** et visite des logements accolés', preparer: 'Informer le bailleur, dégager la porte de gaine' },
      { l: 'Pavillon de la Dhuys', risque: 'Chambres mansardées, palier, placards bas', methode: 'Traitement par étage, en descendant', preparer: 'Vider les soupentes dans des sacs notés' },
      { l: 'Maison ancienne des Coutures', risque: 'Doublages, lambris, plancher irrégulier', methode: 'Vapeur lente, produit ciblé dans les fentes profondes', preparer: 'Signaler les cloisons ajoutées et les trappes' },
      { l: 'Studio sous-loué quelques semaines', risque: 'Couchage unique, bagages, serviettes', methode: '**Cryogénie** entre deux occupants', preparer: 'Suspendre la prochaine arrivée, conserver les draps' },
    ],
    fin: 'Le prix débute à **290 € TTC** pour une seule pièce à vivre. Une colocation ou une maison fait l’objet d’un devis gratuit : comptez les lits, envoyez les photos, nous calculons. Plus de détails sur la page [combien coûte un traitement](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre serrés sans punaises de lit : le guide pratique de Bagnolet',
    intro: 'À une station de Paris, on partage tout : le palier, le canapé, parfois l’appartement entier. Ce guide s’adresse à ceux qui vivent près des autres et veulent continuer.',
    blocs: [
      {
        t: 'Colocataires : une règle écrite vaut mieux qu’une dispute sur la vaisselle',
        paras: [
          'Quatre chambres, un salon, quatre cercles d’amis. Quand l’un des colocataires trouve une punaise, la première réunion tourne au tribunal. Coupez court : personne ne peut prouver qui l’a rapportée, et la réponse ne change rien au traitement. Consacrez plutôt dix minutes à décider qui appelle, qui lave, qui prévient le propriétaire, et notez ces trois prénoms sur la porte du réfrigérateur.',
          'Fermez les portes des chambres et cessez les soirées couchées dans le lit des autres pour regarder une série. **Chacun reste dans sa chambre**, y compris celui qui est piqué. Le salon devient zone neutre, sans plaid ni coussin jusqu’au premier passage. Les manteaux des invités vont sur un portant près de l’entrée.',
          'Le traitement des punaises de lit concerne tout l’appartement, même si une seule chambre présente des taches. Le devis se partage alors en parts égales ou selon l’accord que vous aurez trouvé, à moins que le bailleur ne le prenne en charge comme le prévoit la loi pour un logement loué. Écrivez-lui ensemble, d’une seule voix. Enfin, ajoutez une ligne à votre charte : tout meuble qui entre se regarde à deux, lampe allumée. Cette petite règle survivra aux départs et aux remplacements, bien après l’insecte.',
        ],
      },
      {
        t: 'La mezzanine bricolée, forteresse de bois à désarmer',
        paras: [
          'Pour gagner six mètres carrés, on a vissé des bastaings, posé des planches, glissé un matelas sous le plafond. Le résultat est charmant et plein de recoins : trous de vis, entailles, bois non poncé. L’air chaud monte, le dormeur aussi. Un insecte n’a pas besoin de mieux.',
          'Commencez par la lumière. Une lampe frontale libère les mains, indispensables quand on se tient sur une échelle. Suivez chaque assemblage, du côté du mur puis du côté du vide. **Une vis qui a pris du jeu mérite d’être resserrée** ; un trou inutile se bouche avec un mastic à bois, mais seulement une fois le logement déclaré sain. Boucher trop tôt revient à refermer une boîte occupée.',
          'Pour l’intervention, prévenez-nous de la hauteur sous plafond et de la solidité de l’ensemble : le technicien apportera ce qu’il faut pour travailler en hauteur en toute stabilité. La vapeur parcourt les planches, la neige carbonique s’occupe du matelas et des coussins. Après le second passage, une couche de vernis simplifie les contrôles, car un bois lisse et clair ne dissimule plus grand-chose. Et posez un matelas à housse zippée. Le choix du modèle est expliqué dans notre article sur la [housse anti-punaises](/blog/housse-anti-punaises-de-lit).',
        ],
      },
      {
        t: 'Vous avez rencontré quelqu’un : le dire, quand et comment',
        paras: [
          'Voici une question qui se pose à voix basse. On vient de découvrir des punaises, et l’on dort deux nuits par semaine chez une autre personne. Se taire paraît plus simple. Pourtant, apprendre la nouvelle par une piqûre abîme davantage la confiance qu’une phrase franche au bon moment.',
          'Dites-le par téléphone, avant la prochaine soirée, avec un plan. « J’ai trouvé des punaises, un technicien passe jeudi, je te conseille de regarder ton matelas. » L’inquiétude retombe vite quand une date existe. **Suspendez les nuits, pas la relation** : dînez dehors, voyez-vous en journée, portez des vêtements sortis de la machine.',
          'Le traitement des punaises de lit ne vous oblige pas à disparaître trois semaines ; il demande seulement que chacun dorme chez soi. Si l’autre logement se révèle atteint à son tour, les deux traitements se programment à quelques jours d’écart. Nous pouvons établir les deux devis en même temps, sans mentionner le lien dans les documents. Reprenez les visites nocturnes après le second passage, une fois les draps restés propres. Et gardez de l’humour : la punaise de lit n’indique ni négligence ni vie dissolue. Elle prouve seulement que vous avez un lit, et que quelqu’un y respire.',
        ],
      },
      {
        t: 'Cinéma, salle de sport, bibliothèque : le vrai risque des sorties',
        paras: [
          'Paris est à un ticket de métro, et la vie sociale va avec. Faut-il se méfier d’un fauteuil de cinéma ? Un lieu où personne ne dort offre peu à cet insecte, qui préfère les longs repas tranquilles. On peut l’y croiser par accident ; il ne s’y installe pas comme dans une chambre. Nous faisons le point [dans cet article](/blog/punaises-de-lit-cinema).',
          'Mettez votre énergie là où elle paie. Au vestiaire, gardez le sac fermé et suspendu au lieu de le laisser ouvert sur un banc. À la bibliothèque, feuilletez le livre sur place. Dans une soirée où les manteaux s’empilent **sur un lit**, posez le vôtre ailleurs, sur un dossier de chaise. Voilà le seul geste qui compte vraiment, et le plus rarement appliqué.',
          'Au retour, inutile de se déshabiller sur le palier. Rangez le manteau dans l’entrée, laissez les chaussures à la porte, et allez vous coucher. Une hygiène de sas prise au sérieux trois jours vaut moins qu’une habitude tranquille tenue toute l’année. Si vous trouvez un insecte sur votre écharpe, enfermez-le dans un sachet et envoyez-nous sa photo. Ce sera peut-être un coléoptère égaré ; dans le cas contraire, vous aurez gagné trois semaines sur la colonie.',
        ],
      },
      {
        t: 'Prêter ou sous-louer son logement pendant une absence',
        paras: [
          'Un mois à l’étranger, un ami d’ami cherche un toit, l’accord se conclut en deux messages. Si vous êtes locataire, demandez d’abord l’autorisation écrite de votre propriétaire. Ensuite, préparez la chambre comme si vous deviez la rendre : literie propre, photos datées du matelas et du sommier, inventaire court.',
          'Laissez **deux jeux de draps clairs** et une consigne lisible : signaler toute piqûre, ne rien vaporiser, ne pas déplacer le lit. L’invité saura quoi faire et n’improvisera pas avec une bombe achetée au coin de la rue. Rangez vos propres textiles dans des sacs fermés, hors de la chambre, et videz une moitié de penderie pour que ses affaires ne s’entassent pas sur le canapé.',
          'À votre retour, résistez à l’envie de vous effondrer sur le lit. Défaites-le, lavez, regardez. Comparez avec les images prises au départ. Un point nouveau, et vous savez que l’insecte est arrivé pendant votre absence, ce qui aide autant le technicien que la conversation avec l’occupant. Si une autre personne devait arriver derrière, reportez-la sans attendre notre avis. Pour ceux qui louent régulièrement, les règles et les contrôles sont décrits dans [punaises et location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).',
        ],
      },
      {
        t: 'Hiver ou été : la punaise n’a pas de saison, mais un rythme',
        paras: [
          'On l’imagine estivale, à cause des voyages. Dans un appartement chauffé à 21 °C, elle se reproduit pourtant toute l’année. La chaleur accélère seulement les choses : entre 21 et 27 °C, il faut environ un mois pour passer de l’œuf à l’adulte. Dans une chambre froide, le même parcours s’étire, sans s’interrompre.',
          'Concrètement, une piqûre de janvier ne doit pas être mise sur le compte d’un moustique rescapé. Inversement, baisser le radiateur ne tue rien. Une épaisse couverture de laine non plus ne la gêne pas, elle en longe le bord. Certains ouvrent la fenêtre par gel toute une nuit en espérant régler l’affaire : le mur reste tiède, la fente aussi, et c’est l’habitant qui attrape froid. **Il faut −20 °C pendant trois jours** pour de petits objets, au congélateur, pas moins.',
          'Quel moment choisir pour traiter ? Le plus proche. L’hiver, les fenêtres restent fermées et les couettes épaisses, prévoyez donc deux machines de plus. L’été, organisez les deux passages avant un départ, ou après, mais jamais à cheval sur vos vacances : la seconde visite doit tomber dix à quinze jours après la première. Le rythme de l’insecte est détaillé dans [combien de temps faut-il ?](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
      {
        t: 'Ce fauteuil sur le trottoir, à deux rues de Paris',
        paras: [
          'Une veille de ramassage, un trottoir de ville dense ressemble à un magasin sans caisse. On passe, on hésite, on revient avec un chariot. Récupérer évite du gâchis, et nous ne dirons pas le contraire. Mais un objet abandonné n’a pas d’histoire vérifiable, et c’est tout le problème.',
          'Appliquez la règle des matières. Le métal, le verre, le plastique et le bois verni s’acceptent après une inspection à la lampe. **Le tissu, la mousse, l’osier et le bois vermoulu restent dehors.** Un doute sur la catégorie ? Laissez-le. Vous n’avez pas de garage pour le mettre à l’écart, et une cage d’escalier n’est pas un entrepôt.',
          'Si l’objet est déjà monté, n’attendez pas de voir ce qui se passe. Couchez-le sur un drap blanc, éclairez les dessous, photographiez les agrafes. Une trace, et il est emballé dans un film avant de redescendre, avec la mention « punaises, ne pas prendre » écrite en grand. Ce mot évitera l’ennui à quelqu’un d’autre. Prenez aussi une photo de l’endroit exact où il était posé, au cas où il faudrait inspecter le sol. Surveillez ensuite votre lit pendant un mois. Un exterminateur préfère dix appels pour rien à un seul passé trop tard, et regarder une photo ne coûte rien.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'De l’alerte à la garantie : un traitement des punaises de lit à Bagnolet',
    intro: 'Imaginons une colocation de trois personnes aux Malassis : trois chambres, un canapé fatigué, et un premier bouton passé inaperçu pendant quinze jours.',
    etapes: [
      { t: 'Lundi, l’alerte', x: 'Une photo du canapé arrive sur WhatsApp. Nous répondons avec trois questions : combien de lits, depuis quand, et qui dort où ?' },
      { t: 'Le lendemain, les chiffres', x: 'Le devis gratuit couvre les trois chambres et le salon. Les colocataires le joignent au courrier adressé au propriétaire.' },
      { t: 'Avant la visite', x: 'Trois sacs par personne : à laver, propre, à congeler. Les livres restent sur leurs étagères, le canapé garde sa place.' },
      { t: 'Le jour J', x: 'Inspection du salon, puis des chambres. Neige carbonique sur les assises et les matelas ; dans les plinthes creuses, un produit appliqué par un technicien Certibiocide si l’état l’exige.' },
      { t: 'Le retour', x: 'Dix à quinze jours plus tard, compris dans le tarif. On vérifie les mêmes points, on cherche les larves tardives, on répond aux questions restées en suspens.' },
      { t: 'L’année de garantie', x: 'Un colocataire part, un autre arrive : l’attestation reste dans le dossier du bail et la garantie continue de courir sur les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Bagnolet : à quoi reconnaît-on un bon spécialiste des punaises de lit ?',
    intro: 'Les annonces se ressemblent toutes. Ces six points se contrôlent en un appel et trois messages.',
    criteres: [
      { t: 'Il connaît les petits espaces', x: 'Travailler dans quinze mètres carrés demande un ordre et du matériel compact. Demandez où vous pourrez poser vos affaires pendant la visite.' },
      { t: 'Il parle franchement d’argent', x: 'Prix de départ, devis, contenu : tout se dit au téléphone. Chez nous, **290 € TTC** pour un studio, sans supplément le soir ni le dimanche.' },
      { t: 'Il revient sans refacturer', x: 'Les deux passages forment un seul traitement. Toute société de désinsectisation doit pouvoir vous expliquer pourquoi le second conditionne la réussite du premier.' },
      { t: 'Il choisit la méthode après avoir vu', x: 'Froid, vapeur, insecticide ou combinaison : l’ordre dépend du mobilier et de l’ancienneté. La réponse ne peut pas précéder la question.' },
      { t: 'Il est en règle', x: 'Demandez son **Certibiocide** et le nom du produit s’il en utilise un. Les deux informations se donnent sans détour.' },
      { t: 'Il sait être discret', x: 'Véhicule sans marquage sur demande, attestation remise en main propre, garantie d’un an écrite. Vos voisins n’apprennent que ce que vous leur dites.' },
    ],
  },
  faq: [
    { q: 'En colocation à Bagnolet, qui paie le traitement des punaises de lit ?', a: 'Pour un logement loué, le propriétaire doit fournir un lieu exempt de nuisibles, selon la loi du 6 juillet 1989. Adressez-lui un courrier commun, signé de tous, avec les photos et le devis. S’il conteste, le 0806 706 806 vous informe gratuitement sur la marche à suivre. Entre colocataires, évitez de chercher un responsable : l’origine ne se prouve presque jamais.' },
    { q: 'Un lit en mezzanine est-il plus exposé aux punaises de lit ?', a: 'Pas davantage qu’un autre au départ, mais il est plus long à contrôler. Le bois brut, les vis et la proximité du plafond multiplient les cachettes. Inspectez chaque assemblage avec une lampe frontale et resserrez ce qui bouge. Le traitement associe la vapeur pour la structure et le froid pour le matelas, sans démontage dans bien des cas.' },
    { q: 'Peut-on attraper des punaises de lit à une soirée ?', a: 'Oui, surtout si votre manteau a passé des heures sur le lit de vos hôtes. Un simple moment assis dans un salon présente un risque plus faible. En rentrant, suspendez vos vêtements dans l’entrée et vérifiez les poches. Si vos amis vous annoncent une infestation, lavez ce que vous portiez à 60 °C et surveillez votre matelas.' },
    { q: 'Faut-il annuler un voyage quand un traitement est en cours ?', a: 'Pas forcément, mais les deux passages doivent se suivre à dix ou quinze jours. Donnez-nous vos dates : nous plaçons les visites avant ou après l’absence. Partez avec du linge sorti de la machine et une valise inspectée. Prévenez la personne qui vous héberge, elle appréciera de pouvoir vérifier son propre lit après votre départ.' },
    { q: 'Que faire d’un meuble infesté quand on n’a ni cave ni balcon ?', a: 'Le laisser dans la pièce et le faire traiter sur place. Le descendre exposerait l’escalier et les voisins, surtout dans un immeuble dense. S’il est réellement irrécupérable, le technicien vous indique comment l’emballer, et vous y inscrivez clairement la raison de l’abandon. Contactez ensuite les services de la ville pour connaître les modalités de ramassage des encombrants.' },
    { q: 'Les punaises de lit reviennent-elles plus vite quand il fait chaud ?', a: 'Elles se développent plus vite, oui. Entre 21 et 27 °C, un œuf donne un adulte en un mois environ ; quand la chambre est plus fraîche, le délai s’allonge. Cela ne crée pas de retour après un traitement complet. En été, soyez simplement plus réactif au premier signe et n’attendez pas la rentrée pour demander un avis, même s’il n’y a pas d’urgence apparente.' },
  ],
}
export default plus
