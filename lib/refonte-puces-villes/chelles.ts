// Puces à Chelles, refonte du 24/12/2026. Angle : emménagement et état des lieux, qui est responsable de quoi (bailleur, occupant, syndic).
// Faits sur la ville : geo.api.gouv.fr (77108 : 54 620 habitants, 16,00 km²), Insee RP 2023 (statut, ancienneté d’emménagement, types de
// logements, vacance, périodes d’achèvement, hôtels) et article Wikipédia (quartiers, gare et place Gasnier-Guy, villa Max de 1889, cité des
// Cheminots de 1926, grand ensemble de la Grande Prairie, Coudreaux, Monts-Chalats, îles de la Marne, communes limitrophes).
// Droit : seulement l’article 6 de la loi du 6 juillet 1989, la décence (service-public.fr) et les charges récupérables ; le reste est
// formulé en conseils de preuve et renvoyé à l’ADIL ou au conciliateur. Limitrophe avec page puces : Champs-sur-Marne.
// Écartés : délais légaux de rectification de l’état des lieux, travaux du métro, établissements de santé, emplacement du sentier photographié,
// personnes, projets de logements étudiants, état des parcs.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77108', 'Chelles')
const WIKI_VILLE = wiki('Chelles', 'quartiers, gare de Chelles-Gournay, villa Max, cité des Cheminots, Grande Prairie, Coudreaux, montagne de Chelles, canal et Marne, communes limitrophes')
const INSEE_CHELLES = { label: 'Insee, dossier complet, Chelles (77108) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77108' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Les clés sur la table, les cartons dans l’entrée, et déjà des boutons rouges au-dessus des chaussettes. À qui la faute ? À Chelles, nous traitons les puces, et nous vous aidons aussi à répondre à cette question : d’où elles viennent, quelles preuves garder, à qui écrire. Une infestation bien documentée se règle plus vite qu’une infestation disputée.',
  societe: {
    titre: 'Société de désinsectisation à Chelles (77500) : des puces à l’emménagement, que faire et à qui s’adresser',
    paras: [
      'Un logement propre peut contenir des puces. L’état des lieux relève une prise cassée, une tache sur le mur, un volet dur ; il ne dit rien de ce qui dort au fond d’une moquette. C’est normal : les cocons ressemblent à de la poussière, et les adultes peuvent rester enfermés tant que personne n’habite les lieux. La mauvaise surprise arrive après la signature. Elle met alors face à face un nouvel occupant, un propriétaire et le souvenir d’un ancien chat.',
      'Chelles compte **54 620 habitants** et **22 842 ménages** (Insee). Parmi ces derniers, **2 173** s’étaient installés depuis moins de deux ans en 2023. Tous ont découvert, clés en main, des sols dont ils ne savaient rien. Côté statut, la ville se partage : 55,7 % de ménages propriétaires, 42,5 % de locataires. Notre **société de désinsectisation** travaille donc aussi bien pour celui qui habite que pour celui qui loue.',
      'Les techniciens, titulaires du **Certibiocide**, partent de Saint-Maurice, en semaine, en soirée ou le week-end. Avant de parler de puces, nous écartons les confusions. Des piqûres alignées sur les épaules évoquent les [punaises de lit à Chelles](/punaises-de-lit/chelles). Des crottes en grains de riz près de l’évier signalent des [souris à Chelles](/souris/chelles), qui peuvent d’ailleurs amener leurs propres puces.',
    ],
  },
  chiffres: [
    { valeur: '2 173 ménages', texte: 'vivaient dans leur logement chellois depuis moins de deux ans (Insee, 2023), soit 9,5 % du total. Le nombre décrit des arrivées récentes, pas des infestations.', source: INSEE_CHELLES },
    { valeur: '42,5 %', texte: 'des ménages de Chelles sont locataires (Insee, 2023). Pour eux, l’origine des puces compte presque davantage que leur nombre.', source: INSEE_CHELLES },
    { valeur: '12 mois', texte: 'au maximum : la durée pendant laquelle une puce formée peut rester dans son cocon au frais. Bien plus qu’il n’en faut entre deux locations.', source: UC_IPM_PUCES },
    { valeur: '50 %', texte: 'd’une population de puces se trouve à l’état d’œuf, invisible lors d’une visite, et donc absent de tout état des lieux.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Chelles : cinq façons d’emménager, cinq vérifications',
    intro: 'Petit immeuble près des trains, vieille maison, grand ensemble, pavillon des Coudreaux ou lotissement plus récent : on ne visite pas ces logements avec les mêmes questions. Voici celles que nous poserions avant de poser le premier carton, secteur par secteur.',
    zones: [
      {
        nom: 'Résistance et Maréchal-Foch : l’appartement libéré la veille',
        texte: 'De part et d’autre de la gare, l’avenue de la Résistance aligne mairie, marché et commerces, tandis que l’avenue du Maréchal-Foch mêle petits immeubles et pavillons (Wikipédia). Les visites s’y enchaînent. À demander sans gêne : l’occupant précédent avait-il un animal, et depuis quand le logement est-il vide ? Ajoutez la réponse à votre dossier. Deux semaines ou deux mois sans occupant n’apportent aucune garantie contre les puces.',
        photo: photoVille('chelles', 'hdv-cour.jpg', 'La façade claire de l’hôtel de ville de Chelles et la plate-bande fleurie de sa cour', 'La cour de l’**hôtel de ville**, dans le quartier de la Résistance : avant d’y élire domicile, demandez si l’ancien occupant avait un chat.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Chelles_Seine_Marne_12.jpg'),
      },
      {
        nom: 'Vieux Chelles et Gambetta : le charme et ses interstices',
        texte: 'Gambetta est le plus ancien quartier de la ville, et le vieux Chelles se glisse entre des constructions modernes. Près de la gare, la villa Max rappelle le goût de 1889 pour la brique et les balcons de bois. Acheter ou louer une maison de cet âge, c’est parfois accepter un plancher qui bouge. Soulevez un tapis, passez une carte entre deux lames : si elle ressort chargée de poussière, les larves disposeraient là d’un abri tout trouvé.',
        photo: photoVille('chelles', 'villa-max-facade.jpg', 'La villa Max à Chelles, maison de brique et de pierre au toit pentu, avec ses balcons de bois', 'La **villa Max**, bâtie en 1889 : dans une maison ancienne, les fentes du plancher méritent un regard avant la remise des clés.', 'Wayne77', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villa_Max_Chelles-05.JPG'),
      },
      {
        nom: 'Grande Prairie et canal : distinguer le logement de l’immeuble',
        texte: 'Entre l’avenue du Général-de-Gaulle et le canal, le quartier comprend un grand ensemble à l’ouest et de l’habitat individuel au centre. Dans un immeuble, une question domine : le problème vient-il de votre porte ou du palier ? Vos voisins sont-ils piqués ? Un chat errant dort-il près des caves, s’il y en a ? La réponse désigne l’interlocuteur. Pour un foyer isolé, le logement ; pour plusieurs, le gestionnaire.',
        photo: photoVille('chelles', 'pont-canal.jpg', 'Un pont à arche métallique au-dessus du canal de Chelles, vu depuis le chemin de halage', 'Un pont sur le **canal de Chelles** : dans les immeubles, savoir si un voisin est piqué aussi change la personne à prévenir.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Pont_sur_canal_Chelles.jpg'),
      },
      {
        nom: 'Les Coudreaux et les Abbesses : le pavillon, dehors compris',
        texte: 'Au nord, les **Coudreaux** se sont construits à partir des années 1900, au temps des lotissements à la campagne ; les Abbesses forment un autre quartier de pavillons, à l’ouest de l’avenue de la Résistance. Ici, l’état des lieux devrait sortir de la maison. Niche laissée au fond, vieux tapis dans l’abri, coussins sous l’appentis : tout ce que l’ancien occupant abandonne vous revient avec ses éventuels passagers. Faites-le retirer avant d’emménager, ou notez-le.',
        photo: photoVille('chelles', 'sentier-champs.jpg', 'Sentier de terre étroit entre un talus de ronces et la clôture en bois et métal d’un jardin, à Chelles', 'Un **sentier chellois** entre ronces et clôture : les chats empruntent ces passages, et le fond du jardin fait partie de la visite.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Sur_Champs_-_Chelles_(FR77)_-_2025-02-22_-_1.jpg'),
      },
      {
        nom: 'Monts-Chalats et colline du fort : les pavillons des années 1980',
        texte: 'Autour de la montagne de Chelles, qui culmine à 104 mètres, les pavillons datent surtout des années 1980. Une construction plus récente ne protège pas des puces : une moquette d’escalier, un garage aménagé ou une sous-pente suffisent à les loger. Si vous reprenez la maison avec son propre revêtement, regardez les marches une par une. Et pour les promenades sur la colline, un chien brossé au retour rapporte moins de surprises.',
        photo: photoVille('chelles', 'chemin-sommet-3.jpg', 'Allée goudronnée bordée d’herbe et de fourrés sans feuilles, sur la montagne de Chelles', 'L’allée qui monte sur la **montagne de Chelles** : entre les fourrés, l’ombre convient mieux aux jeunes puces que l’herbe rase au soleil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Sommet_Montagne_-_Chelles_(FR77)_-_2025-02-22_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Chelles : quatre pièces à conviction à photographier',
    intro: 'Un propriétaire à convaincre demande autre chose qu’un récit. Un insecte sur du ruban adhésif, une photo nette avec la date, un gros plan de plinthe : voilà des éléments que chacun peut examiner. Encore faut-il reconnaître ce que l’on regarde.',
    items: [
      {
        nom: 'La preuve directe : une puce adulte',
        texte: 'Collez l’insecte sur un morceau d’adhésif transparent et photographiez-le près d’une pièce de monnaie. Vous devez voir un corps brun, étroit, aplati **de côté**, long de 1 à 3 mm, sans ailes, avec de fortes pattes arrière. Sur les chiens et les chats, l’espèce est à plus de 90 % la **puce du chat**. La trouver ne dit pas qui l’a apportée ; cela écarte au moins le moustique et la punaise.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : collée sur un adhésif et datée, elle vaut mieux qu’un long courrier au bailleur.' },
      },
      {
        nom: 'La preuve que cela vit ici : une larve',
        texte: 'Pâle, mince, longue de quelques millimètres, sans pattes : elle ne se promène pas sur un animal, elle grandit au sol. En découvrir une dans un placard ou sous une bande de moquette montre que l’infestation se développe **dans le logement**. Les larves forment environ 35 % du total. Fragiles à l’air sec, elles échappent pourtant bien à l’aspirateur, qui n’en retire qu’un quart dans le meilleur des cas.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : si vous en voyez une à l’emménagement, le cycle se déroulait déjà dans les murs avant vous.' },
      },
      {
        nom: 'La preuve qui explique le vide : un cocon',
        texte: 'De petites boules grises, collées dans l’angle d’une plinthe ou derrière un meuble de cuisine laissé sur place. On les balaie sans y penser. Or c’est ce stade qui relie l’ancien occupant au nouveau : l’adulte attend à l’intérieur, au frais, que la vie reprenne autour de lui. Une photo prise avant le premier ménage peut donc se révéler précieuse si l’on discute plus tard de l’origine. Posez une règle ou une pièce de monnaie à côté pour donner l’échelle, puis laissez le tout en place jusqu’au contrôle.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** le long d’une plinthe : à photographier le jour des clés, avant de passer le balai.' },
      },
      {
        nom: 'L’indice à manier avec prudence : les boutons',
        texte: 'De petits reliefs rouges, serrés, au niveau des chevilles : ils font penser aux puces, sans suffire à les prouver. Chaque peau réagit à sa manière, et deux personnes du même foyer peuvent ne pas être marquées pareil. Datez les clichés, notez la pièce. Le médecin ou le pharmacien vous conseillera pour les démangeaisons ; pour identifier l’insecte, tournez-vous vers la page [quel est ce nuisible ?](/identifier-nuisible).',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : une alerte utile, à compléter par la capture de l’insecte avant d’écrire au propriétaire.' },
      },
    ],
  },
  local: {
    titre: 'Emménager à Chelles sans hériter des puces d’un autre',
    paras: [
      'Commençons par la visite. Personne n’ose demander si le logement a déjà eu des puces, et c’est dommage. La question peut se poser simplement : « Y avait-il un chien ou un chat ? » Ensuite, observez. Des griffures sur une porte, une écuelle oubliée, une trappe à chat ou des poils sous un radiateur racontent une présence. Dans un parc où l’on dénombrait **1 384 logements vacants** en 2023 (Insee), certains ont pu rester fermés plusieurs mois. L’absence d’occupant n’efface pas la trace d’un animal.',
      'Vient le jour de l’état des lieux. Prévoyez des chaussettes claires, montantes, et faites quelques tours dans chaque pièce, y compris sur les moquettes et devant les placards. Prenez des photos des angles, des plinthes, du dessous d’un meuble resté là. Si quelque chose saute, faites-le écrire sur le document, avec la pièce. Si rien ne saute, gardez vos images : elles datent l’état du sol avant vos meubles, vos textiles et votre propre chat.',
      'Puis les premières nuits. L’université du Kentucky décrit le phénomène : dans un lieu inoccupé, les adultes peuvent différer leur sortie jusqu’à ce que quelqu’un s’installe. Des piqûres dans les jours qui suivent, sans animal ni meuble d’occasion, donnent un indice fort en faveur d’une infestation ancienne. Prévenez le bailleur tout de suite, par un écrit qui laisse une trace. Demandez à l’ADIL dans quel délai une remarque peut encore compléter l’état des lieux.',
      'Reste le départ, auquel on pense moins. Quitter un logement chellois avec son chien sans avoir vérifié les sols, c’est exposer le suivant et s’exposer à une discussion. Un contrôle avant de rendre les clés, un nettoyage complet, un traitement si des puces sont présentes : la remise se fait alors sereinement. Pensez enfin à ce que vous emportez : un panier infesté, chargé avec le reste, inaugure la nouvelle adresse avec les mêmes passagers.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Chelles (77500) : du constat à l’attestation',
    etapes: [
      { t: 'Clarifier qui commande', x: 'Locataire, propriétaire, agence ou syndic : nous demandons qui fait la demande et à quel nom établir le devis. Puis viennent les questions utiles : date d’entrée, animal, objets d’occasion, voisins piqués. Pour un appartement, le traitement débute à **120 € TTC**. Les maisons et les parties communes font l’objet d’un devis gratuit, expliqué sur la page [prix d’un traitement des puces](/tarifs/puces).' },
      { t: 'Établir le constat', x: 'Avant de sortir le matériel, le technicien examine les sols, les fentes, les placards, les escaliers et, s’il y en a, la cave ou le garage. Il cherche des adultes, des larves, des cocons, mais aussi des traces de souris. Vous savez alors ce qui a été vu et où. Sans indice de puce, nous vous le disons : un traitement inutile n’aide personne.' },
      { t: 'Traiter le logement, vide ou meublé', x: 'Dans un logement vide, tout le sol est accessible, y compris les emplacements des futurs meubles : c’est la situation idéale. Occupé, il se traite pièce après pièce. L’**insecticide professionnel** agit sur les adultes, le **régulateur de croissance** bloque la relève, la **vapeur sèche** s’occupe des textiles. L’animal, s’il y en a un, est soigné par son vétérinaire.' },
      { t: 'Remettre le document et les consignes', x: 'Vous recevez une attestation d’intervention pour le bailleur, l’agence ou la copropriété. Côté consignes : aspirer tous les jours ou un jour sur deux, vider l’appareil dehors, ne pas lessiver les sols traités. Quelques puces tardives restent possibles deux semaines. Notre garantie d’un an prend le relais si le problème se maintient.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Chelles (77500) : cinq situations types autour d’un changement de logement',
    cas: [
      { t: 'La locataire sans animal', x: 'Exemple type : un studio reloué en trois semaines, une première nuit agitée. La locataire a photographié les plinthes le jour de l’entrée. Elle capture une puce, écrit au propriétaire, joint les images. Le devis part au nom de celui qui accepte de commander, et le studio se traite avant l’arrivée du canapé.' },
      { t: 'Le propriétaire entre deux baux', x: 'Imaginons un trois-pièces rendu par une famille qui avait deux chats. Rien ne bouge à la visite. Le propriétaire préfère demander un contrôle pendant que l’appartement est vide : les sols sont dégagés, personne à reloger, et le locataire suivant reçoit un logement vérifié avec une attestation.' },
      { t: 'L’acheteur d’un pavillon des Coudreaux', x: 'Situation type : l’acte est signé, la niche est restée au fond du jardin, le chien du vendeur dormait dans la véranda. Les puces apparaissent pendant les travaux. L’urgence est de traiter avant de poser le nouveau sol. Pour la question d’un éventuel recours, l’interlocuteur est le notaire, pas l’exterminateur.' },
      { t: 'Les colocataires et le chat du troisième', x: 'Trois noms sur le bail, un seul animal. Les puces, elles, ont visité les trois chambres. Techniquement, on ne peut pas traiter la seule chambre du propriétaire du chat. Mieux vaut que les colocataires se mettent d’accord entre eux sur le partage du coût, par écrit, avant le rendez-vous.' },
      { t: 'La famille qui part', x: 'Cas type d’un départ dans un mois. Le chien se gratte, les cartons s’empilent sur la moquette. Deux adresses sont en jeu. On traite l’ancienne, on lave et on emballe les textiles, le vétérinaire voit le chien : le déménagement ne transporte alors que des meubles.' },
    ],
  },
  quiPaie: {
    titre: 'Puces en location à Chelles : la part du bailleur, celle de l’occupant, celle du syndic',
    paras: [
      '**Le bailleur** doit remettre un logement décent. L’article 6 de la loi du 6 juillet 1989 le précise : exempt d’infestation d’espèces nuisibles et de parasites. La fiche officielle sur le logement décent va dans le même sens. Quand les puces étaient manifestement là avant l’entrée (sols photographiés, aucun animal, piqûres immédiates), c’est vers lui que l’on se tourne d’abord. Un propriétaire de bonne foi peut l’ignorer : il découvre lui aussi le problème.',
      '**L’occupant** répond en principe de ce qu’il introduit. Un chien adopté en cours de bail, un canapé récupéré, un chat jamais protégé : si l’origine est là, la dépense lui revient d’ordinaire. **Le syndic**, lui, agit pour les parties communes, par exemple si des chats errants ou des rongeurs occupent un local. La fiche officielle des charges range la désinsectisation de ces espaces parmi les dépenses récupérables auprès des locataires.',
      'Et quand personne n’est d’accord ? Gardez la chronologie, évitez les accusations, proposez une date de visite. L’ADIL informe gratuitement locataires et propriétaires ; un conciliateur de justice peut aider à trouver un accord. Ne cessez pas de régler votre loyer sans avis juridique. Et ne laissez pas le débat retarder le traitement : une femelle pond environ 25 œufs par jour pendant que les courriers circulent. Notre article [nuisibles en location, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) détaille d’autres cas.',
    ],
  },
  faq: [
    { q: 'J’ai des puces deux jours après mon emménagement à Chelles : viennent-elles de l’ancien locataire ?', a: 'C’est l’explication la plus solide si vous n’avez ni animal ni meuble récupéré. Des adultes ont pu patienter dans leurs cocons pendant l’inoccupation. Photographiez, capturez un insecte, écrivez au bailleur. Le contrôle du logement dira si des larves et des cocons s’y trouvent.' },
    { q: 'L’état des lieux est signé sans mention de puces : ai-je perdu mes droits ?', a: 'Pas forcément : un document muet ne prouve pas que le logement était sain, puisque les cocons ne se remarquent guère. Vos photos datées, votre courrier rapide et notre constat pèsent dans la discussion. L’ADIL vous dira comment compléter l’état des lieux.' },
    { q: 'Que doit contenir mon courrier au propriétaire ?', a: 'La date d’entrée, celle des premières piqûres, les pièces touchées, l’absence ou la présence d’un animal, les photos, et une demande claire : faire contrôler et traiter. Restez factuel, gardez une copie, proposez des créneaux d’accès.' },
    { q: 'Je loue un appartement à Chelles : dois-je le faire traiter après le départ d’un locataire avec chat ?', a: 'Un contrôle est une bonne précaution, un traitement s’impose si des puces ou des larves sont trouvées. Le logement vide facilite tout. Vous disposez ensuite d’une attestation à présenter au nouvel occupant.' },
    { q: 'Combien coûte l’élimination des puces à Chelles ?', a: 'Comptez **dès 120 € TTC** pour un appartement. Le devis d’une maison ou d’un immeuble est gratuit et dépend de la surface, des sols et du nombre de pièces concernées. Tout figure sur la page [tarif du traitement des puces](/tarifs/puces).' },
    { q: 'Maison à la Haute-Borne ou aux Arcades : traitez-vous aussi le garage ?', a: 'Oui, lorsque l’animal y dort ou que des rongeurs y passent. Un garage où l’on ne fait que stationner n’a pas toujours besoin d’être traité. L’inspection tranche, et la surface retenue figure au devis.' },
    { q: 'Dans la cité des Cheminots, bâtie en 1926, qu’est-ce qui attire l’attention d’un technicien ?', a: 'Dans une maison de cette génération, nous regardons les planchers, les escaliers de bois et les sous-sols quand il y en a. L’âge n’amène pas les puces ; il leur offre parfois plus de fentes. Une rénovation avec sol neuf et joints fermés change la donne.' },
    { q: 'Des chats vont et viennent dans mon jardin des Abbesses : puis-je agir ?', a: 'Vous pouvez leur ôter le confort : fermer l’abri, retirer coussins et tapis extérieurs, dégager le dessous de la terrasse, éviter de laisser des croquettes dehors. Parlez au voisin si l’un d’eux lui appartient. La maison se traite seulement si les puces y sont entrées.' },
    { q: 'Les îles et les bords de Marne abritent-ils des puces ?', a: 'De petits mammifères sauvages vivent dans ce type de milieu et peuvent porter des puces, d’après le NPIC. Cela ne fait pas de la promenade un piège. Gardez votre chien sur les chemins, brossez-le au retour et suivez les conseils du vétérinaire pour sa protection.' },
    { q: 'Mon logement social à la Grande Prairie est concerné : par quoi commencer ?', a: 'Prévenez votre bailleur par écrit et demandez aux voisins de palier s’ils sont piqués. Si vous êtes seul touché, on cherchera chez vous ; si plusieurs foyers le sont, il faudra regarder les espaces partagés. Nous pouvons adresser un devis à l’organisme.' },
    { q: 'Le ménage de fin de bail suffit-il à éliminer les puces ?', a: 'Il aide, sans régler le fond. L’aspirateur emporte près de 90 % des œufs d’une moquette, mais laisse une grande partie des larves et des cocons. Un sol impeccable à l’œil peut donc redevenir actif dès que des occupants s’installent.' },
    { q: 'Vaut-il mieux traiter avant ou après avoir posé les meubles ?', a: 'Avant, si vous avez le choix. Le produit atteint alors chaque plinthe et chaque angle. Si les meubles sont déjà là, dégagez les bords des pièces et videz le bas des placards ; le technicien déplacera son travail autour de vous.' },
    { q: 'Je veux adopter un chat dans un appartement où il y a eu des puces : quand est-ce raisonnable ?', a: 'Attendez que plus aucune puce ne se montre après le traitement ; quelques émergences restent possibles pendant environ deux semaines. Voyez le vétérinaire avant l’arrivée de l’animal, puis prévoyez un couchage lavable à 60 °C.' },
    { q: 'Un collier ou une poudre achetés en rayon peuvent-ils éviter un traitement du logement ?', a: 'Non. Environ 95 % des puces se trouvent dans l’habitat, sous forme d’œufs, de larves et de cocons. Aucun accessoire porté par le chat n’assainit une moquette. Pour l’animal, le vétérinaire choisit ; pour les sols, il faut un traitement professionnel.' },
    { q: 'Et si je ferme la pièce infestée pendant quelques mois ?', a: 'Mauvais calcul. Dans une chambre fraîche et close, une puce prête à sortir peut tenir jusqu’à un an dans son cocon. Vous la retrouveriez au moment de rouvrir. Mieux vaut traiter, aspirer et continuer à circuler dans la pièce, pour que les derniers adultes sortent et rencontrent le produit.' },
    { q: 'Les enfants peuvent-ils jouer par terre après le passage ?', a: 'Oui, une fois les surfaces sèches et l’heure de retour indiquée par le technicien dépassée. En attendant, ils restent dehors avec les animaux. Rangez jouets et doudous dans un sac fermé avant notre arrivée, plutôt que de les laisser au sol.' },
    { q: 'Les puces peuvent-elles rendre mon enfant malade ?', a: 'Elles provoquent surtout des démangeaisons. Plus rarement, un enfant peut attraper le ténia **Dipylidium caninum** en avalant une puce porteuse. Au moindre doute ou en cas de forte réaction cutanée, demandez l’avis d’un médecin.' },
    { q: 'Et de l’autre côté de la Marne, ou vers Brou et Vaires ?', a: 'Nous y allons aussi. [Champs-sur-Marne](/puces/champs-sur-marne), au sud, a sa propre page. Brou-sur-Chantereine, Vaires-sur-Marne, Courtry, Le Pin, Gagny ou Montfermeil touchent également Chelles et sont desservies sur demande. L’ensemble du département figure sur [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'Je dois rendre les clés samedi et j’ai vu une puce : est-ce une urgence ?', a: 'Oui, dites-le ainsi au téléphone. Nous travaillons aussi le soir et le week-end. Envoyez des photos et la surface sur WhatsApp, prévenez la personne qui fera l’état des lieux de sortie, et libérez les sols autant que possible.' },
    { q: 'Une agence peut-elle commander l’intervention à la place du propriétaire ?', a: 'Si elle en a reçu le mandat, oui. Nous avons seulement besoin de savoir à qui adresser le devis, qui ouvre la porte et à qui remettre l’attestation. Un accord écrit entre les parties évite les malentendus.' },
  ],
  faqComplete: true,
  sources: [
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    INSEE_CHELLES,
    GEO,
    WIKI_VILLE,
    KENTUCKY_602,
    UC_IPM_PUCES,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    NPIC_PUCES,
    WIKI_DIPY,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces à Chelles (77500) : l’aide-mémoire du nouvel occupant',
      points: [
        '**Avant de signer**, demandez si un chien ou un chat a vécu là.',
        '**Le jour des clés**, photographiez plinthes, angles et fonds de placards.',
        '**Dès la première piqûre**, capturez l’insecte et prévenez le bailleur par écrit.',
        '**Qui paie ?** En principe le propriétaire si les puces étaient là avant vous, l’occupant s’il les a apportées, le syndic pour les espaces communs.',
        '**Le traitement** vise le logement ; l’animal relève du vétérinaire.',
        '**Le prix** : à partir de 120 € TTC pour un appartement ([détail des tarifs](/tarifs/puces)).',
        '**Le document** : une attestation remise après l’intervention, et un an de garantie.',
      ],
    },
    barometre: 'Les données sur les ménages chellois viennent de l’Insee ; elles décrivent des logements et des déménagements, jamais des cas de puces. Celles sur l’insecte proviennent de sources publiques, regroupées en fin de page et reprises dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce).',
    interventionNote: 'Vous hésitez sur l’origine ? Notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) passe les pistes en revue. La page [désinsectisation des puces](/services/puces) décrit, elle, le traitement lui-même.',
    methodes: {
      titre: 'Traitement anti-puces à Chelles : ce qui se fait dans un logement vide, ce qui se fait dans un logement habité',
      intro: 'Les produits sont les mêmes. L’organisation, non. Selon que l’appartement sonne creux ou déborde de cartons, voici comment nous répartissons les moyens.',
      items: [
        { t: 'Logement vide : les sols en entier', x: 'Insecticide et régulateur de croissance couvrent les revêtements, les seuils et le pied des murs, sans zone masquée par un lit ou une armoire.' },
        { t: 'Logement vide : les restes de l’ancien occupant', x: 'Moquette usée, rideau, vieux tapis : nous vous signalons ce qu’il vaut mieux retirer avant de traiter, avec l’accord du propriétaire.' },
        { t: 'Logement habité : la vapeur sèche', x: 'Canapé, matelas de l’animal, tapis épais : la chaleur agit au cœur des fibres, sans détremper vos affaires.' },
        { t: 'Logement habité : le linge à part', x: 'Ce qui touche le sol passe à 60 °C et reste dans des sacs fermés jusqu’à la fin de l’intervention.' },
        { t: 'Dans les deux cas : l’aspiration', x: 'Avant, elle retire des œufs et de la poussière. Après, elle ramasse les derniers adultes sortis de leurs cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler Allo Nuisible IDF pour des puces à Chelles ?',
      items: [
        { t: 'Parce que l’origine compte', x: 'Nous cherchons d’où viennent les puces, pas seulement où elles sautent. C’est ce qui évite de recommencer.' },
        { t: 'Parce que vous aurez un écrit', x: 'L’attestation indique l’intervention réalisée. Elle sert au bailleur, à l’agence comme au syndic.' },
        { t: 'Parce que le prix précède la visite', x: 'Photos, surface, type de sol : le devis gratuit arrive avant le technicien.' },
        { t: 'Parce que le métier est encadré', x: 'Nos intervenants détiennent le Certibiocide et vous expliquent les précautions à respecter.' },
        { t: 'Parce que les voisins n’ont pas à savoir', x: 'Un véhicule banalisé peut être demandé lors de la prise de rendez-vous.' },
        { t: 'Parce que nous revenons si besoin', x: 'Une garantie d’un an accompagne le traitement ; elle s’active si les puces persistent.' },
      ],
    },
    attente: {
      titre: 'Emménagement à Chelles et puces : les bons réflexes avant le technicien',
      faire: [
        '**Dater** chaque photo et chaque message.',
        'Garder les cartons **fermés**, en hauteur si possible.',
        'Aspirer les **pièces vides** en premier, sac jeté dehors.',
        'Demander aux **voisins** s’ils sont piqués, sans accuser.',
        'Prévenir le **vétérinaire** si vous avez un animal, et lui donner la date du traitement.',
      ],
      eviter: [
        'Jeter le **seul insecte** capturé.',
        'Poser un **tapis neuf** sur un sol suspect.',
        'Vaporiser un produit avant le **constat** : la preuve disparaît et les cocons restent.',
        'Signer un accord de partage des frais **sans l’avoir relu**.',
        'Laver les sols à grande eau **la veille**.',
      ],
      note: 'Vous arrivez d’un long voyage dans un logement resté fermé ? Le mécanisme est le même que pour un emménagement : [puces dans un logement vide](/blog/puces-retour-de-vacances-logement-vide).',
    },
    tarifsIntro: 'À Chelles, un logement vide et un logement meublé de même surface ne demandent pas le même travail. Le devis en tient compte, ainsi que du type de sol et des annexes. Il est gratuit et peut être établi au nom du locataire, du propriétaire ou du gestionnaire.',
    garantie: {
      titre: 'Puces à Chelles : ce que couvre la garantie, et ce qu’il faut faire de votre côté',
      paras: [
        'De notre côté : si des puces se manifestent toujours une fois passé le délai de quatre semaines cité par l’université du Kentucky, nous reprenons l’enquête, puis nous revenons traiter si besoin. L’intervention est garantie **un an**.',
        'De votre côté : l’aspiration régulière, le lavage du couchage, la visite chez le vétérinaire et l’accès à toutes les pièces. Ces gestes ne sont pas des formalités. Une chambre restée fermée ou un chat sans protection peuvent, à eux seuls, relancer une population.',
      ],
    },
    pros: {
      titre: 'Bailleurs, agences et syndics de Chelles : organiser la chasse aux puces entre deux occupants',
      intro: 'Une relocation supporte mal l’improvisation. Nous proposons des interventions qui s’insèrent entre la sortie et l’entrée, avec un interlocuteur identifié et un devis à la bonne adresse.',
      items: [
        { t: 'Bailleurs privés', x: 'Contrôle du logement rendu, traitement si des indices sont trouvés, attestation pour le prochain bail.' },
        { t: 'Bailleurs sociaux', x: 'Traitement d’un appartement ou de plusieurs, lecture des indices dans les parties communes, devis par opération.' },
        { t: 'Hébergements', x: 'L’Insee compte trois hôtels et une résidence de tourisme à Chelles : une chambre concernée s’isole, se traite, puis se contrôle avant de rouvrir.' },
        { t: 'Bureaux et foyers', x: 'Moquettes, fauteuils partagés, salles de repos : passage en dehors des heures de présence, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Ne plus jamais transporter de puces d’un logement chellois à l’autre',
      items: [
        { t: 'Trier avant le camion', x: 'Un vieux tapis ou un panier usé coûte moins à remplacer qu’à déménager avec des œufs.' },
        { t: 'Laver avant d’emballer', x: 'Plaids, housses et coussins passent à 60 °C, puis directement dans un sac fermé.' },
        { t: 'Protéger l’animal à temps', x: 'Le vétérinaire peut vérifier la protection du chien ou du chat avant le jour du départ.' },
        { t: 'Inspecter l’extérieur', x: 'Niche, abri, bâche, coussins de jardin : ce que laisse l’ancien occupant se jette ou se nettoie.' },
        { t: 'Garder ses photos', x: 'Celles de l’entrée comme celles de la sortie : elles serviront peut-être, et elles ne prennent aucune place.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Chelles (77500) : clés à rendre, bébé piqué, camion réservé',
      paras: [
        'Un déménagement ne se décale pas facilement. Si des puces surgissent à quelques jours de la remise des clés, ou si un nourrisson en souffre dès l’arrivée, parlez d’**urgence** en appelant. Nos créneaux couvrent la semaine entière, soirées, samedis et dimanches inclus.',
        'Pour gagner du temps, rassemblez quatre éléments : une photo de l’insecte, la surface, le type de sol, le nom de la personne qui commande. Envoyez-les sur WhatsApp ou dictez-les au **07 68 07 72 19**. L’**exterminateur de puces** peut alors chiffrer et préparer son matériel avant de prendre la route.',
      ],
    },
    mairieNote: 'À Chelles, un désaccord sur des puces se traite entre l’occupant, le bailleur et, pour les espaces communs, le syndic. La mairie peut être alertée lorsqu’un logement présente une situation d’insalubrité que les courriers n’ont pas réglée.',
  },
}

export default fiche
