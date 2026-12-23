import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '92024',
  signes: {
    titre: 'Punaises de lit à Clichy : six signes à chercher dans un studio, un deux-pièces ou un immeuble rénové',
    intro: 'Un appartement clichois a parfois plusieurs vies derrière lui : un plancher d’origine, une cloison refaite, un lino posé l’an dernier. Les punaises aiment ces raccords. Voici à quoi ressemblent leurs traces, et dans quel raccord regarder.',
    items: [
      'Rousse, plate, longue de 5 à 7 mm, avec des pattes bien visibles. Près de la **Mairie de Clichy**, dans un immeuble aux cloisons refaites, éclairez la jonction entre la plaque de plâtre et le vieux parquet.',
      'Elles naissent presque incolores et se nourrissent dès leur première sortie. Sur un matelas posé à même le sol, examinez le dessous, côté mur, avant le dessus.',
      'Une grappe tient sur l’ongle du pouce. Le velcro d’une housse, l’envers d’une étiquette, le bord d’un lino qui rebique : cherchez ce qui accroche et ce qui abrite.',
      'Un doigt humide les étale, une miette de charbon roule. Ce petit essai départage la tache de punaise et la poussière tombée d’un conduit.',
      'Vous vous grattez le soir, au bureau, sans savoir depuis quand ? Notez l’heure d’apparition. Des marques découvertes au lever pointent vers la nuit précédente ou les quelques nuits d’avant.',
      'Dans une petite chambre, il est rarement loin : dossier du lit, chaise qui sert de penderie, dessous du canapé. Signalez-le avant de déplacer quoi que ce soit sur le palier.',
    ],
  },
  chiffres: {
    titre: 'Clichy, petits logements et grande mobilité : dix chiffres pour affronter les punaises de lit avec méthode',
    intro: 'Plus d’un logement sur deux compte une ou deux pièces, sept ménages sur dix sont locataires. Le recensement décrit une ville où l’on arrive, où l’on s’installe à l’étroit et où l’on repart. Voici ce que nous en tirons.',
    lignes: [
      { i: 'Deux-pièces', v: '10 267, soit 33,4 %', x: 'Le logement clichois type. Le couloir y est absent ou minuscule : du lit au canapé, il n’y a qu’une porte.' },
      { i: 'Une pièce', v: '5 844, soit 19,0 %', x: 'Près d’un logement sur cinq, où l’on dort, cuisine et range au même endroit. Le traitement y démarre dès 290 € TTC.' },
      { i: 'Locataires', v: '21 312 ménages, soit 69,3 %', x: 'Gardez le nom et l’adresse exacte du bailleur sous la main : c’est lui que l’on doit saisir en premier.' },
      { i: 'Hommes seuls', v: '7 333 ménages en 2023, 5 540 en 2012', x: 'Une forte progression. Premier logement, mutation, séparation : on meuble vite, parfois avec ce que l’on trouve.' },
      { i: 'Installés depuis moins de deux ans', v: '4 633 ménages, soit 15,1 %', x: 'Un signalement dès les premières semaines se défend mieux qu’un courrier envoyé après un an.' },
      { i: 'Constructions de 1919 à 1945', v: '5 548 résidences principales, soit 18,6 %', x: 'Des immeubles aux belles façades et aux entrailles compliquées, remaniées plusieurs fois.' },
      { i: 'Logements vacants', v: '1 464, contre 2 253 en 2017', x: 'Le nombre a baissé : des appartements longtemps fermés ont retrouvé des occupants. Un contrôle d’entrée s’impose.' },
      { i: 'Habitants de 25 à 39 ans', v: '18 215, soit 28,3 %', x: 'La tranche d’âge la plus représentée. Voyages courts et colocations font circuler les sacs et les couettes.' },
      { i: 'Hébergements collectifs', v: '3 établissements, 1 102 places', x: 'Deux résidences de tourisme et une structure de type auberge ou centre sportif : des lits qui changent de dormeur chaque semaine.' },
      { i: 'Hôtels', v: '14 établissements, 1 122 chambres', x: 'Neuf sont en catégorie 3 étoiles. Pour l’exploitant, la vigilance se joue au départ du client.' },
    ],
    note: 'Recensement Insee de 2023 et tableau des hébergements au 1er janvier 2026. Le nombre de studios ou de locataires n’est pas une mesure d’infestation ; il aide à choisir une organisation. Le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) traite, lui, des foyers touchés.',
  },
  logements: {
    titre: 'Traitement des punaises de lit à Clichy : ce que nous faisons selon votre porte d’entrée',
    intro: 'Pas de recette unique. Un studio de l’entrée de ville et un trois-pièces familial n’ont ni les mêmes cachettes ni les mêmes contraintes.',
    lignes: [
      { l: 'Studio de l’entrée de ville', risque: 'Canapé-lit, penderie ouverte, coin cuisine à un mètre', methode: '**Cryogénie** sur les textiles et les assises, vapeur au bas des murs', preparer: 'Vider l’évier et la table, y poser les objets du chevet' },
      { l: 'Deux-pièces ancien vers Moreuil-Gambetta', risque: 'Parquet sous lino, plinthes doublées, papier décollé', methode: '**Vapeur sèche** sur les bords, insecticide dans les vides profonds', preparer: 'Ne pas arracher le papier ni soulever le lino' },
      { l: 'Appartement familial en HLM', risque: 'Lits rapprochés, canapé, gaine de la salle d’eau', methode: 'Protocole **mixte**, logements proches vus avec le bailleur', preparer: 'Numéroter les lits de 1 à 5 sur un papier' },
      { l: 'Résidence récente des Berges de Seine', risque: 'Lit coffre, canapé convertible, dressing', methode: 'Froid sur la structure et les tissus, contrôle des prises', preparer: 'Laisser les meubles montés et les portes ouvertes' },
      { l: 'Colocation dans un trois-pièces', risque: 'Chambres fermées à clé, matelas laissés par un ancien', methode: 'Toutes les chambres dans la même visite', preparer: 'Réunir les clés, vérifier que chacun a donné son accord' },
      { l: 'Dortoir ou chambre à plusieurs lits', risque: 'Lits superposés en métal, casiers, consigne à bagages', methode: 'Neige carbonique lit par lit, suivi numéroté', preparer: 'Fermer la chambre et garder la liste des séjours' },
    ],
    fin: 'Le premier prix est de 290 € TTC pour un studio ou un T1, les deux passages étant compris. Les autres logements sont chiffrés gratuitement, à partir de vos photos. Si c’est votre bailleur qui paie, transmettez-lui le devis avec la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Clichy, petits espaces, petits moyens : le guide pour tenir tête aux punaises de lit',
    intro: 'Meubler un premier appartement, partager un loyer, dormir par trente degrés sous les toits : la vie clichoise a ses urgences. Ces conseils ne demandent ni grande maison ni gros budget.',
    blocs: [
      {
        t: 'Cinquante euros en poche : ce qu’il faut acheter, ce qu’il faut laisser en rayon',
        paras: [
          'Quand on se découvre infesté, on court au magasin. Deux aérosols, un fumigène, une poudre, un spray à la lavande. L’addition grimpe, le placard se remplit, les insectes changent de pièce. L’enquête relayée par l’Anses parle de 866 € dépensés en moyenne par an dans un foyer touché, en grande partie pour des solutions qui n’ont pas marché. **La dépense la plus chère est celle que l’on répète.**',
          'Avec une petite somme, privilégiez ce qui sert à coup sûr. Des sacs solides à fermer, un rouleau de large ruban adhésif, un drap clair, des jetons de machine à 60 °C. Voilà la liste entière. Une housse intégrale peut s’ajouter plus tard, quand le technicien l’aura conseillée. Tout le reste attend.',
          'Et surtout, vérifiez qui doit payer. Dans une ville où sept ménages sur dix louent leur logement, le traitement revient en principe au bailleur. N’engagez pas vos économies avant de lui avoir écrit, avec un devis joint. Vous êtes propriétaire et le budget est serré ? Dites-le-nous à l’appel. Traiter une chambre dès les premiers indices coûte moins qu’un appartement entier au bout de trois mois, et notre page sur [les insecticides](/blog/insecticide-punaises-de-lit) explique pourquoi les bombes déçoivent.',
        ],
      },
      {
        t: 'Premier salaire, premier appartement : commencer par le bon lit',
        paras: [
          'Les clés sont là, le compte est vide, le matelas de la chambre d’ado est resté chez les parents. On dort par terre deux nuits, puis quelqu’un propose un lit « presque neuf ». Avant de dire oui, faites un calcul simple. Un lit neuf d’entrée de gamme vous engage une fois. Un lit d’occasion mal choisi vous engage dans une histoire dont vous ne connaissez pas la fin.',
          'Gardez donc l’occasion pour ce qui ne touche pas au sommeil : table, chaises en bois, étagères en métal, vaisselle. Pour le couchage, **achetez moins, mais neuf** : un matelas simple sur des lattes, un oreiller, deux parures claires. Le cadre viendra plus tard. Le matelas ne reste pas à même le sol ; quelques centimètres de vide permettent de voir dessous et d’aérer.',
          'Résistez aussi au canapé gratuit du voisin de palier qui déménage dimanche. Demandez-vous pourquoi il ne l’emporte pas. S’il vous tente vraiment, inspectez-le chez lui, retourné, pendant un quart d’heure, et non dans votre entrée après l’avoir monté à trois. Les cadeaux encombrants ont ceci de particulier qu’on n’ose plus s’en séparer. Vous trouverez d’autres points à vérifier dans [comment attrape-t-on des punaises de lit](/blog/comment-attrape-t-on-des-punaises-de-lit). Votre premier achat important sera ainsi celui que vous n’aurez pas à remplacer au bout de trois mois.',
        ],
      },
      {
        t: 'Le colocataire est parti, son matelas est resté',
        paras: [
          'Il a rendu sa clé un vendredi soir, laissé un lit, une couette en boule et trois cartons. La chambre doit être relouée le premier du mois. Personne ne se sent responsable de ces affaires, chacun trouve qu’elles « peuvent servir ». C’est ainsi qu’un matelas traverse quatre occupants sans que nul ne l’ait jamais ouvert.',
          'Prenez une décision dans les trois jours. Un message écrit au colocataire, avec une date limite. Passé ce délai, les textiles sont ensachés et sortent, **la chambre est inspectée vide**, plinthes, prises et placard. Cette inspection vaut pour le suivant comme pour vous, dont le lit se trouve peut-être de l’autre côté de la cloison.',
          'Le nouvel arrivant devrait recevoir une pièce nue, propre, avec l’autorisation d’apporter son propre couchage. S’il vous demande si tout va bien, répondez avec précision : « nous avons regardé tel jour, voici les photos ». Et si vous avez trouvé quelque chose, repoussez son installation. L’accueillir en espérant qu’il ne verra rien vous exposerait à une dispute, et lui à une mauvaise surprise. Un exterminateur peut traiter la chambre vide avec le reste de l’appartement, à condition que les autres colocataires ouvrent la leur. Le traitement des punaises de lit d’une colocation dépend de cette règle : aucune porte fermée le matin de la visite.',
        ],
      },
      {
        t: 'Canicule sous les toits : le matelas qui voyage dans l’appartement',
        paras: [
          'Quand le dernier étage reste brûlant à minuit, on cherche l’air. Le matelas part dans le salon, puis devant la fenêtre, puis sur le carrelage de l’entrée. Au bout d’une semaine, on a dormi dans toutes les pièces. En temps normal, c’est sans conséquence. Avec une infestation commençante, vous venez de **faire visiter l’appartement** à ceux que vous vouliez garder dans un coin.',
          'Avant de déménager votre lit pour l’été, contrôlez-le. Cinq minutes, coutures et dessous, suffisent. S’il est sain, installez-vous où vous voulez et choisissez un seul endroit de remplacement. S’il ne l’est pas, rafraîchissez plutôt la chambre : volets clos dès le matin, linge humide devant la fenêtre ouverte la nuit, ventilateur au sol.',
          'Ne misez pas sur la chaleur pour faire le travail. L’air d’une chambre étouffante reste loin de ce qu’un insecte abrité dans une fente ne supporterait plus, et entre 21 et 27 °C, il ne faut qu’un mois environ pour passer de l’œuf à l’adulte. L’été accélère donc le problème. Vous partez en août ? Placez l’un des deux passages avant votre départ. Vous restez ? Nos rendez-vous du soir évitent les heures les plus pénibles, sans supplément. Dans tous les cas, gardez le même drap clair d’un endroit à l’autre : il continuera de vous renseigner.',
        ],
      },
      {
        t: 'Huit appartements, aucun gardien : le carnet de l’immeuble',
        paras: [
          'Prenons une petite copropriété du centre, sans loge ni conseil syndical très actif. Le syndic passe peu, les locataires ne connaissent pas les propriétaires. Dans ce cadre, une infestation se propage en silence, non par malveillance, mais parce que **personne ne détient l’information complète**. L’un sait pour le deuxième gauche, l’autre pour le troisième droite, et nul ne fait le lien.',
          'Un simple cahier, tenu par un volontaire, change tout. On y inscrit la date, l’étage, ce qui a été vu, l’entreprise venue et le jour du second passage. Pas de commentaire, pas de reproche. Il se transmet quand le volontaire déménage. Le syndic y puise ses informations, et le technicien gagne une heure de questions en arrivant.',
          'Ce carnet sert aussi à demander des travaux. Une gaine ouverte au deuxième, une porte palière sans joint, un placard commun rempli de vieux matelas : notés trois fois, ces détails finissent à l’ordre du jour. Quand plusieurs logements sont concernés, demandez pour le traitement des punaises de lit un devis unique, qui distingue chaque lot. Les propriétaires bailleurs verront ce qui les concerne, les occupants sauront quand ouvrir. La même logique vaut dans le parc social, où la démarche est décrite dans notre article [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social). Et si personne ne se propose, commencez vous-même par une feuille scotchée à l’intérieur du local à compteurs : un titre, trois colonnes, un stylo attaché.',
        ],
      },
      {
        t: 'Lino, papier peint, faux plafond : lire les couches d’un logement rénové',
        paras: [
          'Une rénovation efface rarement tout ce qui existait. À Clichy, où des centaines d’immeubles ont été repris depuis 1986, un sol neuf peut recouvrir un parquet, une plaque de plâtre doubler un mur, un caisson masquer un conduit. Chaque couche crée une frontière, et chaque frontière un interstice. L’appartement paraît neuf ; il est surtout **mieux emballé**.',
          'Cherchez les bords plutôt que les surfaces. Le lino se soulève dans un angle du placard, le papier bâille au-dessus de la plinthe, un cache blanc entoure un tuyau. Éclairez, photographiez, ne tirez pas. En arrachant une bande de papier peint, vous feriez tomber des œufs sur le lit et vous offririez au propriétaire un argument contre vous.',
          'Signalez au technicien les travaux dont vous avez connaissance : année, pièce, corps de métier. Il saura si un vide existe et s’il est assez proche du lit pour compter. Le traitement des punaises de lit suit alors deux voies : chaleur ou froid sur ce qui est accessible, produit professionnel, posé par un technicien Certibiocide, dans l’épaisseur que rien d’autre n’atteint. Après le second passage, faites recoller et rejointoyer. Un mètre de baguette bien posée protège davantage qu’une troisième bombe. Le principe de la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) est expliqué pas à pas dans notre article.',
        ],
      },
      {
        t: 'Dormir à huit dans un dortoir : voyageur prudent, voisin tranquille',
        paras: [
          'Vous recevez un cousin qui a fait le tour de l’Europe en auberge, ou vous rentrez vous-même d’un tel voyage. Les dortoirs voient passer des centaines de sacs par mois. Les établissements sérieux contrôlent leurs lits ; le voyageur, lui, garde la main sur ses affaires. Le sac à dos ne va jamais sur la couchette, il s’accroche à une barre métallique ou dort dans un casier.',
          'Au moment d’étendre le drap, jetez un œil aux quatre angles du matelas et à la jonction de l’échelle. Trois secondes avec une lampe. **Un doute se signale à la réception**, sans mise en scène : on vous donnera un autre lit et le personnel pourra vérifier. Changer de dortoir sans rien dire ne protège ni vous ni le suivant.',
          'Le retour à Clichy se prépare dans le train. Tout le textile dans un sac, noué, prêt pour une machine à 60 °C. Le sac à dos se vide dans la baignoire, se secoue, s’éclaire, sangles comprises. Votre cousin fait pareil avant de déplier le canapé, et vous lui offrez une serviette propre pour qu’il ne le prenne pas mal. Surveillez ensuite ce canapé pendant un mois. L’hospitalité n’y perd rien, elle gagne juste une lessive. Les bons réflexes à adopter dans une chambre partagée valent aussi à l’[hôtel](/blog/punaises-de-lit-hotel-que-faire), avec un peu plus de place pour poser son sac.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit dans une colocation de Clichy : comment tenir le calendrier à trois',
    intro: 'Imaginons un trois-pièces, trois adultes, trois emplois du temps. L’un d’eux trouve un insecte sous sa housse de couette. Le plus dur ne sera pas le traitement, mais l’organisation.',
    etapes: [
      { t: 'L’annonce', x: 'Un message au groupe, une photo, aucune accusation. Le soir, chacun ouvre son lit pendant que les autres tiennent la lampe.' },
      { t: 'La demande', x: 'Un seul interlocuteur nous écrit au nom des trois. Il envoie aussi le devis au propriétaire, avec le bail en pièce jointe.' },
      { t: 'Le partage des tâches', x: 'Un colocataire gère le linge, un autre les sacs, le troisième les clés. Le séjour est rangé ensemble, une heure avant la visite.' },
      { t: 'Le premier rendez-vous', x: 'Trois chambres et un canapé inspectés dans la même matinée. Deux lits sont traités par le froid, une plinthe par la vapeur, un matelas abandonné est emballé pour sortir.' },
      { t: 'Le second rendez-vous', x: 'Fixé dès le départ, dix à quinze jours plus tard. Personne n’a découché entre-temps ni prêté sa chambre.' },
      { t: 'La suite', x: 'Chacun reçoit une copie de l’attestation. Si l’un déménage pendant l’année de garantie, il transmet notre numéro à son remplaçant.' },
    ],
  },
  choisir: {
    titre: 'Clichy : à quelle entreprise faire appel contre les punaises de lit quand on compte chaque euro ?',
    intro: 'Le moins cher n’est pas forcément le bon calcul, le plus cher non plus. Ces six repères vous aident à savoir ce que vous payez, ou ce que votre bailleur paiera.',
    criteres: [
      { t: 'Le coût total', x: 'Un tarif d’appel sans second passage ne veut rien dire. Comparez uniquement des montants qui comprennent les deux visites et le déplacement.' },
      { t: 'La gratuité du devis', x: 'Vous devez pouvoir demander un chiffrage, le montrer et réfléchir, sans verser d’acompte ni signer quoi que ce soit.' },
      { t: 'Le document pour le bailleur', x: 'Une société de désinsectisation habituée aux locataires rédige un devis clair, avec adresse, pièces et motif, prêt à être transmis.' },
      { t: 'Le technicien reconnu', x: 'L’usage d’un insecticide professionnel impose le **Certibiocide**. Lisez le nom et la validité avant que le pulvérisateur ne sorte de la mallette.' },
      { t: 'La sobriété du conseil', x: 'On vous pousse à tout jeter ou à tout racheter ? Prenez un second avis. Un lit se traite, dans bien des cas, sans être remplacé.' },
      { t: 'La protection dans la durée', x: 'Demandez ce qui se passe si une punaise revient dans la pièce traitée. Chez nous, la garantie d’un an répond à cette question par écrit.' },
    ],
  },
  faq: [
    { q: 'Mon ancien colocataire a laissé un lit infesté : qui s’en occupe ?', a: 'Les occupants actuels doivent d’abord prévenir le propriétaire, car le logement loué doit rester exempt de nuisibles. N’installez personne dans la chambre. Écrivez à l’ancien colocataire pour garder une trace, sans en attendre de miracle. Le traitement concernera toutes les chambres, et le lit sera traité sur place ou emballé avant d’être jeté.' },
    { q: 'Une forte chaleur estivale peut-elle tuer les punaises de lit à Clichy ?', a: 'Non. Même étouffante, une chambre n’atteint pas une température suffisante au cœur des fentes et des matelas. La chaleur modérée accélère au contraire leur développement. La vapeur sèche, elle, agit parce qu’elle est appliquée directement sur la cachette. En été, surveillez votre literie plus régulièrement et évitez de déplacer le matelas.' },
    { q: 'Puis-je demander un traitement sans avoir de quoi payer d’avance ?', a: 'Le devis ne coûte rien et ne vous engage pas. Si vous êtes locataire, envoyez-le à votre bailleur, à qui revient en principe la dépense. Appelez aussi le 0806 706 806 pour connaître vos recours. Si vous êtes propriétaire, exposez-nous votre situation : nous commencerons par délimiter les pièces réellement touchées.' },
    { q: 'Les punaises de lit peuvent-elles se cacher sous un lino ?', a: 'Oui, surtout sur les bords et près du lit, là où le revêtement se décolle. Ne le soulevez pas entièrement vous-même. Le technicien ouvre un angle, vérifie l’envers et traite l’espace entre le sol et la plinthe. Une fois l’intervention terminée, faites recoller le bord et poser une baguette ajustée.' },
    { q: 'Je rentre d’une auberge de jeunesse : combien de temps surveiller mon lit ?', a: 'Un mois environ, à raison d’un contrôle par semaine. C’est le temps que met un œuf pour donner un adulte dans une pièce tempérée. Lavez vos vêtements à 60 °C dès l’arrivée et inspectez le sac à dos. Si rien n’apparaît au bout de ces quatre ou cinq vérifications, l’alerte est levée.' },
    { q: 'Comment obtenir une intervention en urgence dans une petite copropriété de Clichy ?', a: 'Appelez-nous pour votre logement sans attendre la décision collective, puis avertissez le syndic par écrit. Donnez l’étage, la date des premières traces et le nom des voisins déjà concernés s’ils sont d’accord. Nous intervenons sept jours sur sept, au même tarif. Notre compte rendu aidera le syndic à organiser la suite.' },
  ],
}
export default plus
