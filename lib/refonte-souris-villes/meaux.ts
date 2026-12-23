import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Meaux, refonte du 23/12/2026. Angle : une ville d’appartements où l’on change de logement, un centre ancien ceint de remparts,
// une boucle de la Marne avec ses îles et ses péniches.
// Faits : Insee RP 2023 (77284) et article Wikipédia (quartiers, boucle de la Marne, canaux, marché couvert, port de plaisance,
// programme des quartiers anciens dégradés, ligne P). 38,1 % = (3 094 + 6 114) / 24 175 ménages installés depuis moins de cinq ans.
// Écartés : part de logements sociaux des années passées, hôpital, projets d’aménagement, liste des limitrophes (absente de l’article).
const GEO = geo('77284', 'Meaux')
const WIKI_VILLE = wiki('Meaux', 'boucle de la Marne, canaux de l’Ourcq, Cornillon et de Chalifert, quartiers, marché couvert, rénovation urbaine, enceinte, gare, occupation des sols')
const INSEE_MEA = { label: 'Insee, dossier complet, Meaux (77284) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77284' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un trou derrière l’évier, une porte de cave qui ne touche plus le sol, une cloison doublée dans un immeuble du centre : à Meaux, la souris voyage à l’intérieur des bâtiments bien plus que dans la rue. Nous remontons ce réseau discret, du logement à la cave, nous piégeons l’animal et nous coupons son passage.',
  societe: {
    titre: 'Société de dératisation à Meaux (77100) : une ville d’appartements, de caves et de rivière',
    paras: [
      'Première commune de Seine-et-Marne par sa population, Meaux rassemble **56 905 habitants** sur **15,37 km²** (Insee). On y vit surtout en étage : **80 %** des logements sont des appartements, soit 20 979 sur 26 235 en 2023. Pour une souris, un immeuble est un village vertical. Les colonnes d’eau lui servent d’escalier, les faux plafonds de couloir, et chaque cuisine de restaurant.',
      'La ville ne tient pourtant pas dans une seule image. Au pied de la cathédrale, les murs anciens ont pu être doublés, percés, redécoupés. À **Beauval** et à **Dunant**, les immeubles collectifs dominent. Aux **Hauts de Chantereine**, Wikipédia ne signale que des pavillons. Notre **société de dératisation** ne commence donc pas par le même geste partout : lampe et miroir dans une gaine ici, contrôle d’une porte de garage là.',
      'Le dératiseur envoyé chez vous est titulaire du **Certibiocide**. Il vient de Saint-Maurice, y compris le samedi, le dimanche et en soirée. Des trous dans une berge ou une bête au corps lourd relèvent plutôt de la [dératisation à Meaux](/deratisation/meaux). Vous venez d’emménager et vous découvrez aussi des insectes ? Lisez [punaises de lit à Meaux](/punaises-de-lit/meaux) ou [cafards à Meaux](/cafards/meaux) selon l’endroit où ils se montrent.',
    ],
  },
  chiffres: [
    { valeur: '38,1 %', texte: 'des ménages de Meaux habitent leur logement depuis moins de cinq ans (calcul d’après l’Insee, 2023). Un état des lieux est le bon moment pour ouvrir les meubles bas et repérer un trou de tuyau.', source: INSEE_MEA },
    { valeur: '1 309', texte: 'résidences principales datent d’avant 1919 (Insee, 2023), soit 5,5 % : peu en proportion, mais ce sont celles où pierre, plâtre et doublages laissent le plus de vides à explorer.', source: INSEE_MEA },
    { valeur: '18 à 21 jours', texte: 'de gestation, puis une maturité atteinte à cinq ou six semaines (université de Californie) : entre un premier bruit ignoré et une vraie colonie, il peut s’écouler une seule saison.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'environ, c’est la hauteur qu’une souris peut sauter, d’après l’université du Nebraska. Un sac posé sur une chaise basse ou une caisse n’est donc pas hors de portée.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Meaux : remparts, marché, îles, grands ensembles et pavillons',
    intro: 'La Marne dessine une courte boucle autour du quartier du Marché, le canal de l’Ourcq traverse la ville et le bâti change d’une rive à l’autre. Nous avons retenu cinq secteurs, parce qu’ils posent cinq problèmes différents à qui cherche une souris.',
    zones: [
      {
        nom: 'Le centre ancien, entre cathédrale et remparts',
        texte: 'Le cœur historique, autour de la cathédrale et de Saint-Nicolas, relève d’un **programme national de revitalisation des quartiers anciens dégradés** (Wikipédia). Dans un immeuble ancien, une cloison récente peut masquer un mur irrégulier, et l’espace qui les sépare devient un couloir. Nous écoutons peu et nous regardons davantage : emballage percé près d’une plinthe, plâtre effrité près d’un tuyau, crottes sur une marche de cave. Le rebouchage doit respecter le mur, avec un mortier adapté plutôt qu’une mousse posée à la hâte.',
        photo: photoVille('meaux', 'enceinte-medievale.jpg', 'Le haut mur de moellons de l’enceinte du XVe siècle à Meaux, surmonté d’une haie taillée', 'L’**enceinte du XVe siècle** et ses moellons : dans une cave construite en pierre, un joint creusé de quelques millimètres mérite le même examen.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29%2C_enceinte_du_XVe_si%C3%A8cle_entre_la_rue_Notre-Dame_et_la_tour_Natt%C3%A9e.jpg'),
      },
      {
        nom: 'Le quartier du Marché, dans la boucle de la Marne',
        texte: 'La rivière l’entoure presque entièrement et un **marché couvert** lui a donné son nom. Un quartier où l’on vend à manger produit des livraisons, des cartons et des poubelles à heures fixes. Pour une boutique alimentaire, nous contrôlons la porte par laquelle entrent les palettes. Pour l’appartement situé au-dessus, nous vérifions le tour des évacuations et le plancher sous la baignoire. Lorsque le commerce et le logement partagent une cave, le traitement gagne à être décidé à deux.',
        photo: photoVille('meaux', 'pont-marche-quais.jpg', 'Le pont du Marché de Meaux et ses arches de brique, avec les quais et les façades en arrière-plan', 'Le **pont du Marché** : l’eau n’arrête pas une souris arrivée dans un carton de livraison, c’est donc la réserve que nous inspectons.', 'Florian Grossir', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_du_March%C3%A9_%28Meaux%29.jpg'),
      },
      {
        nom: 'La Grande-Île et le Luxembourg',
        texte: 'Une médiathèque, un IUT, des quais, des maisons tournées vers la rivière : le secteur **Grande-Île-Luxembourg** mêle les usages. Au bord de l’eau, on soupçonne d’abord le rat. La souris y vit autrement, dans un double plafond, une remise ou le coffrage d’un compteur. L’humidité dégrade les joints et fait gonfler les bas de porte, qui finissent par ne plus fermer. Nous privilégions ici le mortier, le cuivre et l’inox, car la paille de fer rouille.',
        photo: photoVille('meaux', 'tour-coutances.jpg', 'Le vestige de la tour de Coutances au bord de la Marne à Meaux, devant des maisons blanches', 'La **tour de Coutances** et les maisons proches de l’eau : sur une façade exposée à l’humidité, les bas de porte sont à revoir régulièrement.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29%2C_tour_de_Coutances_ou_du_pot_de_chambre_XIIIe_s.%2C_pr%C3%A8s_du_pont_Foch_sur_l%27%C3%AEle.jpg'),
      },
      {
        nom: 'Beauval et Dunant, le long du canal de l’Ourcq',
        texte: '**Beauval** est le quartier le plus peuplé ; appartements et HLM y dominent, et de grandes tours ont été démolies au fil de la rénovation (Wikipédia). **Dunant**, tout proche, réunit aussi des appartements, avec des commerces à proximité. Dans un grand immeuble, traiter un seul logement peut déplacer le problème chez le voisin. Nous recommandons de contrôler les appartements du dessus, du dessous et d’à côté, puis la gaine qui les relie. Le locataire signale, le bailleur organise l’accès, l’occupant prépare sa cuisine.',
        photo: photoVille('meaux', 'canal-beauval.jpg', 'Le chemin de halage du canal de l’Ourcq au sud du quartier de Beauval à Meaux', 'Le **canal de l’Ourcq au sud de Beauval** : dans les immeubles, ce sont pourtant les gaines et les pieds de colonne qui retiennent notre attention.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_%C3%A0_Meaux_au_sud_du_quartier_de_Beauval.jpg'),
      },
      {
        nom: 'Les Hauts de Chantereine et les bords de plateau',
        texte: 'Changement de décor sur la route de Varreddes, à l’entrée de la ville : le quartier est composé de **pavillons**. La vue d’avion montre combien les cultures et les bois restent proches des toits. Une maison a cinq faces à surveiller, sol compris. Nous en faisons le tour en regardant la descente de gouttière, la grille du vide sanitaire, la chatière et la prise d’air de la chaudière. En **2023**, Meaux comptait **4 781 maisons** (Insee), un peu moins d’un logement sur cinq.',
        photo: photoVille('meaux', 'vue-aerienne.jpg', 'Vue aérienne de Meaux, de la boucle de la Marne et des quartiers qui l’entourent', '**Meaux vue du ciel** : le centre serré, les bois, les parcelles cultivées. À la lisière de la ville, une souris peut aussi arriver par le jardin.', 'Pymouss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Meaux_-_vue_a%C3%A9rienne_20170808.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris ou autre chose ? Le contrôle en quatre points dans un logement de Meaux',
    intro: 'Un craquement de parquet, une canalisation qui claque, un voisin matinal : dans un immeuble, le bruit trompe. Cherchez plutôt des preuves que l’on peut photographier, d’abord l’animal, puis ses traces, enfin le trou.',
    items: [
      {
        nom: 'Le corps : petit, avec une queue presque aussi longue',
        texte: 'Entre **7,5 et 10 cm** de queue pour une longueur totale de **13 à 18 cm** : voilà les mesures relevées par l’université de Californie. Sur la balance, Wikipédia indique **11 à 30 g**. Une bête aperçue au bord de la Marne et grosse comme le poing n’entre pas dans ces chiffres. Notre guide pour [distinguer le rat de la souris](/blog/rat-ou-souris-comment-reconnaitre) vous évitera d’acheter le mauvais piège.',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert, situation rare : dans un appartement de Meaux, elle suit plutôt l’ombre des plinthes.' },
      },
      {
        nom: 'Les crottes : un plan de circulation gratuit',
        texte: 'Des bâtonnets noirs de **3 à 6 mm**, déposés par dizaines. Relevez leur position sur un croquis du logement : sous l’évier, derrière le four, près du radiateur. En reliant les points, on obtient une ligne, et au bout de la ligne se trouve l’ouverture. Attention à la santé : la souris figure parmi les rongeurs réservoirs de la leptospirose (Santé publique France). Notre article aide à [identifier une crotte](/blog/crottes-de-rat-ou-de-souris-reconnaitre) sans la toucher.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et deux pièces pour l’échelle : au-delà d’un centimètre, l’hypothèse du rat doit être étudiée.' },
      },
      {
        nom: 'Le fond du placard, côté gaine',
        texte: 'Dans un appartement, le placard le plus parlant est celui qui touche la colonne technique. Tirez les paquets, éclairez l’angle du fond. Une **odeur musquée**, des miettes d’isolant ou un carton grignoté au même endroit signalent une halte régulière. Le nid, fait de papier, de tissu ou d’isolant effiloché, peut se trouver de l’autre côté de la cloison. Quand les bruits viennent du mur, voyez [ce que l’on peut faire sans tout casser](/blog/souris-dans-les-murs-cloisons).',
        photo: { ...PH_PLACARD, legende: 'Crottes au **pied d’une cloison de placard** : si la gaine de l’immeuble passe derrière, l’inspection doit se poursuivre de l’autre côté.' },
      },
      {
        nom: 'Le passage : un vide autour d’un tuyau',
        texte: 'Un plombier perce large, pose une rosace, et le jour reste derrière. Avec **6 mm** environ, une souris passe. Dévissez la rosace, regardez avec une lampe, sentez s’il y a un courant d’air. L’université du Nebraska recommande de fermer toute ouverture de cette taille avec du **treillis de cuivre**, de la **fibre d’inox** ou du **mortier**. Une feuille d’aluminium froissée ne remplace aucun de ces matériaux.',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** entre pierre et mur : derrière une rosace de tuyau, le vide peut être tout aussi étroit, et suffire.' },
      },
    ],
  },
  local: {
    titre: 'Ce que Meaux change à une histoire de souris : déménagements, murs doublés, eau partout',
    paras: [
      'Une ville où l’on **emménage régulièrement** offre des occasions aux rongeurs. En 2023, **3 094 ménages** occupaient leur logement depuis moins de deux ans, et **61,1 %** des ménages étaient locataires (Insee). Entre deux occupants, la cuisine reste vide, l’aération peut être coupée, personne ne vient. Le nouvel arrivant remplit les placards le premier soir, et l’on découvre au bout d’une semaine que le trou sous l’évier n’était pas vide. Une vérification avant de ranger les courses vaut mieux qu’une nuit de recherches.',
      'Meaux a aussi un **passé de ville close**. L’enceinte, les tours et le vieux chapitre rappellent des siècles de murs repris par morceaux. Dans un immeuble ancien, les cheminées condamnées, les planchers sur lambourdes et les anciennes caves peuvent former des cavités qu’aucun plan ne montre. Nous ne supposons rien : nous sondons, nous suivons les traces et nous limitons l’ouverture d’une paroi au strict nécessaire.',
      'L’eau est partout, avec **cinq cours d’eau** recensés, dont la Marne, le canal de l’Ourcq, le canal Cornillon et celui de Meaux à Chalifert (Wikipédia). Elle joue un rôle indirect. Une souris n’a pas besoin d’en boire, l’humidité de sa nourriture lui suffit. En revanche, une montée d’eau dans une cave peut chasser vers les étages les animaux qui s’y abritaient. Après un tel épisode, contrôlez le rez-de-chaussée sans attendre les premières crottes.',
      'Enfin, **1 793 logements** étaient vacants au recensement de 2023, et **39,7 %** des ménages ne comptaient qu’une personne. Quand on vit seul et que l’on rentre tard, on remarque moins vite une présence. Gardez un repère simple : passez l’éponge derrière la plaque de cuisson le dimanche, et regardez le mercredi si quelque chose est apparu. Ce contrôle de dix secondes détecte mieux une souris qu’une semaine à tendre l’oreille.',
    ],
  },
  intervention: {
    titre: 'Traitement des souris à Meaux (77100) : quatre temps, du premier message à la garantie',
    etapes: [
      { t: 'Temps 1 : comprendre à distance', x: 'Un message WhatsApp ou un appel au **07 68 07 72 19** permet de trier : rongeur ou non, pièce concernée, durée des signes. Le traitement d’un appartement commence **dès 120 € TTC**. Immeuble, maison et commerce font l’objet d’un devis gratuit, détaillé selon les critères de notre page [prix d’une dératisation](/tarifs/deratisation).' },
      { t: 'Temps 2 : inspecter la bonne colonne', x: 'Cuisine, salle de bains, gaine palière, cave : nous suivons le trajet des tuyaux, car celui de la souris lui ressemble. Dans le centre ancien, nous ajoutons cheminées et doublages. Dans une maison, l’inspection débute dehors, au ras du sol.' },
      { t: 'Temps 3 : capturer sans exposer les occupants', x: 'Pièges et plaques sont glissés contre les parois, là où passent les pattes et non les enfants. Si la présence est importante, un poste fermé à clé reçoit un appât professionnel. Avec un nouveau-né, un chat ou un furet, nous discutons d’abord d’une solution sans raticide.' },
      { t: 'Temps 4 : rendre le logement étanche', x: 'Tour de tuyau au mortier, grille fine sur une aération, seuil repris : la fermeture suit les captures. Selon votre devis, un second passage peut être prévu si besoin. Vous gardez une attestation et bénéficiez d’un **an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Meaux (77100) : cinq cas types, du studio à la péniche',
    cas: [
      { t: 'Cas type 1 : l’emménagement qui commence mal', x: 'Cartons encore fermés, crottes sous l’évier. Nous conseillons de prévenir le bailleur par écrit le jour de la découverte, avec les photos. Côté traitement, la cuisine est vidée une seule fois, équipée, puis rebouchée autour des arrivées d’eau avant que les placards soient remplis.' },
      { t: 'Cas type 2 : l’immeuble ancien aux cloisons creuses', x: 'La souris court dans le doublage du salon, sort près d’une prise et repart. Ouvrir tout le mur serait inutile. Les pièges sont placés aux deux sorties, l’électricité est contrôlée par un professionnel si une gaine est entamée, puis les accès sont fermés au mortier ou au treillis de cuivre.' },
      { t: 'Cas type 3 : la cage d’escalier d’un grand ensemble', x: 'Trois foyers superposés signalent des traces au même endroit. Le gestionnaire fait ouvrir la gaine palière et le local du bas. Nous équipons les logements concernés et les parties communes au cours du même traitement, pour éviter un va-et-vient entre étages.' },
      { t: 'Cas type 4 : la péniche habitée', x: 'Une amarre, une passerelle, une trappe laissée ouverte : un bateau-logement à quai n’est pas isolé de la berge. Nous examinons les cales accessibles, le dessous de l’évier et les coffres. Les pièges mécaniques sont préférés aux appâts dans ces volumes étroits, et les passages sont fermés avec de l’inox.' },
      { t: 'Cas type 5 : la réserve du restaurant', x: 'La trace est derrière le congélateur, le trou derrière l’étagère. L’intervention se déroule cuisine fermée, sans produit à proximité des plans de travail. Le gérant modifie le rangement, nous traitons et nous bouchons, puis l’attestation est jointe à ses documents d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un appartement à Meaux : la facture revient-elle au bailleur, au syndic ou à vous ?',
    paras: [
      'Dans une ville où six ménages sur dix louent leur logement, la question du payeur compte autant que celle du piège. La loi du 6 juillet 1989, à son article 6, demande au bailleur un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Le parc HLM loge à lui seul **30,2 %** des ménages (Insee, 2023). Que le propriétaire soit un particulier ou un organisme, la démarche est identique : un écrit daté, des photos, une demande précise.',
      'Un désaccord peut naître sur l’origine : défaut d’entretien, trou ancien, immeuble touché. Ne le tranchez pas seul. Rassemblez l’état des lieux, la date des premiers signes et le témoignage des voisins, puis demandez conseil à l’**ADIL**. Le **conciliateur de justice** peut ensuite aider à trouver un accord. Notre rôle est technique : dire où passe la souris et ce qu’il faut fermer.',
      'Dans les caves, gaines et locaux à déchets, c’est le syndic ou le bailleur qui commande le traitement. Service-public.fr classe la dératisation des parties communes parmi les charges récupérables. Le **propriétaire occupant** (37 % des ménages à Meaux) prend en charge son propre logement. Quelques situations sont expliquées dans [nuisibles : qui doit payer](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je viens d’emménager à Meaux et je trouve des crottes : que faire en premier ?', a: 'Photographiez-les avant tout nettoyage et écrivez à votre bailleur sans tarder, en précisant la date d’entrée dans les lieux. Joignez l’état des lieux si un trou y figure. Ensuite seulement, nettoyez à l’humide et rangez les denrées en boîtes. Nous pouvons vous dire sur photo s’il s’agit bien d’une souris.' },
    { q: 'Mon immeuble du centre a des murs très anciens : peut-on vraiment boucher tous les trous ?', a: 'Pas tous, mais on peut fermer ceux qui débouchent dans le logement. Une paroi ancienne contient des vides que l’on ne supprimera jamais. L’objectif est donc de rendre étanche la limite entre le mur et vos pièces : plinthes, prises, tuyaux, cheminée condamnée, seuil.' },
    { q: 'J’habite dans les étages d’un immeuble de Beauval : une souris peut-elle monter jusque-là ?', a: 'Oui, par l’intérieur : les gaines et les passages de tuyaux relient les étages. Elle peut aussi être transportée dans un carton. Dites-nous si les traces se trouvent côté cuisine ou côté entrée, cela oriente vers la colonne d’eau ou vers le palier.' },
    { q: 'Traitez-vous les péniches habitées sur la Marne ?', a: 'Oui, les péniches habitées font partie des logements que nous traitons. Indiquez le lieu d’amarrage, la longueur du bateau et les endroits accessibles sous le plancher. Nous privilégions les pièges mécaniques et le rebouchage, avec un devis gratuit établi selon la configuration.' },
    { q: 'La crue a mouillé ma cave : les souris vont-elles monter ?', a: 'Elles peuvent le faire si elles s’y abritaient. Surveillez le rez-de-chaussée et le bas de la porte de cave dans les jours suivants. Jetez les cartons détrempés et faites sécher avant de reboucher. Pour des animaux plus gros, la page [rats à Meaux](/deratisation/meaux) est plus adaptée.' },
    { q: 'Mon commerce se trouve dans le quartier du Marché : quelles preuves garder en cas de contrôle ?', a: 'Conservez les attestations d’intervention avec vos procédures d’hygiène. Le règlement (CE) 852/2004 impose aux exploitants du secteur alimentaire de prévoir une lutte contre les nuisibles. Notez aussi les dates où vous avez repéré une trace et les réparations faites sur les portes.' },
    { q: 'Mon fils loue un studio près de l’IUT : une seule souris justifie-t-elle un traitement ?', a: 'Oui, parce qu’une seule visible ne signifie pas une seule présente. Dans une petite surface, l’intervention est rapide à organiser : une cuisine, une salle d’eau, quelques mètres de plinthe. Le prix d’un appartement commence **dès 120 € TTC**, et le bailleur doit être averti.' },
    { q: 'Une tour a été démolie à côté de chez moi : est-ce que cela peut faire bouger des souris ?', a: 'C’est une possibilité, comme pour tout chantier qui détruit des abris. Le lien reste difficile à prouver pour un logement donné. Faites contrôler caves et bas de porte de votre immeuble, et prévenez le gestionnaire si plusieurs voisins constatent des signes à la même période.' },
    { q: 'Aux Hauts de Chantereine, la souris vient-elle des champs ou du voisin ?', a: 'Les deux scénarios existent, et la réponse se lit au sol. Des traces près de la porte de garage ou de la grille indiquent une arrivée de l’extérieur. Des traces contre un mur mitoyen invitent à parler au voisin. La saison aide aussi : le froid pousse les petits rongeurs vers la chaleur.' },
    { q: 'Je gère un hôtel à Meaux : comment intervenez-vous sans alerter les clients ?', a: 'Avec un véhicule banalisé sur demande et un horaire choisi avec la réception. La chambre signalée, les chambres voisines, l’office et les gaines sont contrôlés. Les pièges sont dissimulés dans des zones techniques. Vous disposez d’une attestation à l’issue du traitement.' },
    { q: 'Faut-il refuser la remise des clés si l’on voit des traces de souris ?', a: 'Ne décidez pas dans la précipitation : faites d’abord inscrire les traces sur l’état des lieux d’entrée, photos à l’appui. Demandez par écrit un traitement et une date. L’ADIL peut vous dire quels sont vos droits avant toute décision sur le bail.' },
    { q: 'Mon chat a rapporté une souris dans l’appartement : est-ce le début d’une infestation ?', a: 'Pas forcément, surtout s’il sort. Cherchez des crottes dans la cuisine pendant une semaine. S’il n’y en a pas, l’animal venait du dehors. S’il y en a, la souris vit chez vous. Pensez aussi aux [puces à Meaux](/puces/meaux) si le chat se gratte plus que d’habitude.' },
    { q: 'La souris passe sous ma porte palière : quelle solution simple ?', a: 'Un bas de porte à brosse dense ou un seuil métallique, ajusté sans laisser de vide aux angles. Un joint en mousse sera rongé. Demandez au syndic avant de modifier l’extérieur de la porte. En attendant, un piège contre le mur, juste à côté de l’entrée, est bien placé.' },
    { q: 'Puis-je relâcher la souris dans le parc du Pâtis ?', a: 'Ce n’est pas une bonne idée. Selon l’université de Californie, une souris déplacée peut revenir d’une distance allant jusqu’à environ 800 mètres. Elle peut aussi entrer dans un autre bâtiment. Surtout, relâcher un animal ne ferme pas le trou qui l’a laissé passer.' },
    { q: 'Quels aliments faut-il protéger pendant le traitement ?', a: 'Tout ce qui se grignote sans ouvrir une boîte de conserve : céréales, pâtes, biscuits, riz, chocolat, croquettes. Le verre et le métal conviennent. Ramassez aussi les miettes du grille-pain. Moins la souris trouve à manger, plus elle s’intéresse aux pièges.' },
    { q: 'Comment laver le sol d’une cave où des souris ont vécu ?', a: 'Ouvrez pour aérer trente minutes, portez des gants, puis imbibez les crottes d’un mélange d’une part d’eau de Javel pour neuf parts d’eau. Comptez cinq minutes de contact avant d’essuyer. Pas de balai à sec, rappellent les CDC américains. Voyez aussi [comment se protéger de la leptospirose](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Où faut-il poser un piège dans un petit appartement ?', a: 'Contre le mur, entre l’endroit où la souris mange et celui d’où elle sort. Derrière le réfrigérateur, sous l’évier et le long de la plinthe du couloir sont de bons départs. Deux pièges voisins valent mieux qu’un seul au centre ([nos emplacements conseillés](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Répondez-vous aux urgences un soir de semaine à Meaux ?', a: 'Oui, nous intervenons sept jours sur sept, en soirée aussi. Dites d’emblée ce qui rend le cas urgent : enfant en bas âge, fil rongé, établissement recevant du public. Le créneau dépend des tournées, et nous vous l’annonçons franchement au téléphone.' },
    { q: 'Couvrez-vous les communes proches de Meaux pour un problème de souris ?', a: 'Oui, tout le nord du département est desservi, dont Villenoy, Crégy-lès-Meaux, Nanteuil-lès-Meaux et Mareuil-lès-Meaux. Les pages par ville sont réunies sur [souris en Seine-et-Marne](/souris/seine-et-marne). Vers Paris, vous pouvez aussi lire notre page [souris à Villeparisis](/souris/villeparisis).' },
    { q: 'La garantie s’applique-t-elle si je déménage dans l’année ?', a: 'Elle est attachée au logement traité, pas à votre nouvelle adresse. Pendant **un an**, une réapparition dans les pièces concernées déclenche un retour de notre part. Remettez l’attestation au propriétaire ou à l’occupant suivant, elle indique que le lieu a été traité.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_MEA,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Meaux (77100) : ce qu’il faut retenir en une minute',
      points: [
        '**Tarif** : dès 120 € TTC pour un appartement, sur devis gratuit pour le reste ([détail](/tarifs/deratisation)).',
        '**Où elle circule** : gaines, faux plafonds et caves en immeuble ; garage et vide sanitaire en maison.',
        '**Quand vérifier** : à l’entrée dans les lieux, après un chantier ou une cave inondée.',
        '**Ce qu’elle laisse** : des crottes de 3 à 6 mm et des emballages percés.',
        '**Ce qui l’arrête** : cuivre, inox, mortier, grillage fin, jamais la mousse seule.',
        '**Qui prévenir en location** : le bailleur, par écrit et avec des photos.',
        '**Ce que vous obtenez** : un traitement, des accès fermés, une attestation, une garantie d’un an.',
      ],
    },
    barometre: 'Les nombres de logements, d’hôtels et de ménages cités pour Meaux proviennent du dossier complet de l’Insee (recensement de 2023 pour les logements) ; quartiers, canaux et rénovation urbaine sont décrits d’après Wikipédia. Aucun de ces chiffres ne mesure la présence de rongeurs. Notre démarche complète est exposée dans la page [traitement des souris](/services/souris).',
    interventionNote: 'Un appartement, une souris, des plaques contre le mur : le déroulé réel est raconté dans [notre intervention à Paris 11e](/blog/souris-plaque-engluee-paris-11). Vous louez votre bien quelques nuits à la fois ? Lisez aussi [la souris du logement Airbnb](/blog/souris-airbnb-saint-maur-des-fosses).',
    methodes: {
      titre: 'Se débarrasser des souris à Meaux : cinq dispositifs et leurs limites',
      intro: 'Chaque matériel a un point fort et un défaut. Les connaître évite les déceptions, surtout dans un immeuble où le problème dépasse la porte d’entrée.',
      items: [
        { t: 'Piège à ressort professionnel', x: 'Point fort : la prise se constate d’un coup d’œil. Limite : il faut le poser au bon endroit et le contrôler. Il convient à la cave, au cellier et au dessous d’évier.' },
        { t: 'Plaque engluée', x: 'Point fort : très plate, elle se glisse derrière un socle. Limite : l’humidité et la poussière la rendent inutile. Nous la retirons à la fin du traitement.' },
        { t: 'Piège connecté', x: 'Point fort : une alerte en cas de déclenchement. Limite : il ne remplace pas l’inspection. Bien adapté à un logement vide ou à une réserve fermée.' },
        { t: 'Appât en coffret verrouillé', x: 'Point fort : il agit sur plusieurs animaux. Limite : comptez plusieurs jours, et un usage réservé à un technicien Certibiocide. Aucun grain n’est laissé à nu.' },
        { t: 'Ekomille, sans raticide', x: 'Point fort : des captures multiples sans empoisonnement, décrites sur notre page [dératisation sans raticide](/services/deratisation-ecologique). Limite : son volume le réserve aux caves, locaux et jardins.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos souris de Meaux à Allo Nuisible IDF ?',
      items: [
        { t: 'Nous lisons l’immeuble', x: 'Une souris au troisième s’explique parfois au sous-sol. Nous cherchons la cause avant de compter les pièges.' },
        { t: 'Nous parlons à tous les interlocuteurs', x: 'Locataire, propriétaire, syndic ou gérant : chacun sait ce qu’il doit préparer.' },
        { t: 'Nous annonçons le prix d’abord', x: 'Un devis gratuit précède le travail, y compris pour une cave ou un commerce.' },
        { t: 'Nous sommes certifiés', x: 'Le Certibiocide atteste la formation de nos techniciens à l’usage des biocides professionnels.' },
        { t: 'Nous savons travailler sans raticide', x: 'Pièges, plaques, Ekomille et rebouchage peuvent composer l’ensemble du traitement.' },
        { t: 'Nous restons joignables après', x: 'La garantie dure un an et l’appel arrive au même numéro.' },
      ],
    },
    attente: {
      titre: 'Souris dans un logement à Meaux : cinq réflexes utiles, cinq erreurs à éviter',
      faire: [
        'Dessiner un **croquis des traces**, pièce par pièce, avec la date.',
        'Vider le **placard voisin de la gaine** et laisser sa porte ouverte.',
        'Mettre les **provisions en bocaux** ou au réfrigérateur.',
        'Demander aux **voisins du même côté** s’ils ont remarqué quelque chose.',
        'Débrancher un appareil dont le **cordon est mordillé**.',
      ],
      eviter: [
        'Nettoyer **avant d’avoir photographié**.',
        'Poser du **poison de grande surface** dans une gaine commune.',
        'Fermer un trou le **premier jour**, au risque d’enfermer l’animal à l’intérieur.',
        'Laisser des **cartons de déménagement** au sol.',
        'Attendre que **les bruits cessent** pour prévenir le bailleur.',
      ],
      note: 'Vous dormez mal parce que la souris est dans la pièce ? Isolez la cuisine avec une serviette roulée sous la porte et suivez [ces conseils pour la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'À Meaux, huit logements sur dix sont des appartements : leur traitement débute dès 120 € TTC. Le devis d’une maison, d’une péniche habitée, d’une cave commune ou d’un restaurant dépend des volumes à inspecter et des ouvertures à fermer. Il est gratuit.',
    garantie: {
      titre: 'Après le traitement à Meaux : une souris revient, que faites-vous ?',
      paras: [
        'Nous revenons. La garantie d’un an concerne les pièces ou locaux désignés sur votre devis. Le premier travail consiste à comprendre : même trajet, donc un rebouchage à reprendre, ou nouvelle route, donc une autre ouverture à trouver.',
        'En immeuble, la durée du résultat dépend aussi des parties communes. Si la gaine reste ouverte ou si la cave n’a pas été traitée, nous vous l’expliquerons clairement, afin que vous puissiez le demander au syndic ou au bailleur, attestation à l’appui.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants, bureaux et syndics de Meaux : un traitement adapté à votre activité',
      intro: 'Sous-préfecture, palais de justice, commerces piétons, zones d’activités : la ville travaille autant qu’elle habite. Une souris dans un local professionnel se traite en respectant le public, les stocks et les horaires.',
      items: [
        { t: 'Hôtels', x: 'La commune en compte quatre, pour 221 chambres (Insee). Nous intervenons par zones, afin que l’établissement continue de recevoir, et nous vérifions les locaux du petit-déjeuner.' },
        { t: 'Restaurants du centre et du Marché', x: 'Arrière-cuisine, cave de stockage, joint de porte et dessous de bar sont inspectés. Le traitement est posé à distance des denrées.' },
        { t: 'Bureaux et administrations', x: 'Faux planchers et salles de pause méritent un contrôle, car un distributeur de biscuits perd ses miettes. Nous passons en dehors des heures d’accueil.' },
        { t: 'Bailleurs, syndics et agences', x: 'Un logement vide peut être vérifié avant l’arrivée d’un occupant. Pour une cage d’escalier, nous proposons un traitement coordonné des logements, des gaines et des caves.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sans souris à Meaux : la liste de l’état des lieux',
      items: [
        { t: 'Sous l’évier', x: 'Éclairez le mur du fond. Si vous voyez du noir autour d’un tuyau, faites sceller le vide avant de ranger vos produits.' },
        { t: 'Derrière l’électroménager', x: 'Tirez four et lave-linge une fois l’an. On y trouve les miettes, et parfois la première crotte.' },
        { t: 'Au pied des portes', x: 'Porte palière, porte de cave, porte de cour : aucune lumière ne doit passer dans les angles.' },
        { t: 'Dans la cave', x: 'Caisses en plastique fermées, rien contre le mur du fond, aucun aliment. Une cave rangée se contrôle en deux minutes.' },
        { t: 'Autour des cheminées', x: 'Un ancien conduit fermé par une simple plaque peut laisser un jour. Vérifiez la trappe, puis le bas du manteau.' },
      ],
    },
    urgence: {
      titre: 'Souris à Meaux : urgence ou rendez-vous classique ?',
      paras: [
        'Trois questions permettent de trancher. L’animal est-il dans la pièce où dort une personne fragile ? A-t-il rongé un câble ? Empêche-t-il un commerce d’ouvrir ? Un seul oui suffit à parler d’**urgence**. Dans les autres cas, prenez vos photos, protégez les aliments et convenez d’un rendez-vous à l’heure qui vous arrange.',
        'Pour les deux situations, un même numéro : **07 68 07 72 19**, chaque jour de la semaine, avec WhatsApp pour les images. Donnez le quartier, l’étage et le moyen d’accéder à la cave. L’exterminateur sait alors s’il doit apporter une échelle, des grilles ou des coffrets d’appâtage.',
      ],
    },
    mairieNote: 'La mairie de Meaux est l’interlocuteur pour les rues, les parcs et les bâtiments communaux. Une souris dans un logement, une cave privée ou un commerce se traite à l’initiative du propriétaire, du bailleur, du syndic ou de l’exploitant.',
  },
}
export default fiche
