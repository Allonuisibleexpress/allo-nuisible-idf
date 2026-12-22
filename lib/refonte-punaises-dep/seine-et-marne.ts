// Punaises de lit en Seine-et-Marne (23/12/2026) : texte écrit pour le département, chiffres Insee RP 2023
import type { RefontePun } from '@/lib/refonte-punaises'
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, inseeDep, photo } from './commun'

const INSEE = inseeDep('77', 'Seine-et-Marne')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un pavillon de Combs-la-Ville, une chambre d’étudiant à la Cité Descartes, un hôtel près des parcs de loisirs, un appartement de Surville à Montereau : en Seine-et-Marne, la punaise de lit trouve des décors très différents. Nous la cherchons pièce par pièce, puis nous la traitons au froid, à la vapeur sèche ou avec un insecticide professionnel, en deux passages et avec un an de garantie.',
  societe: {
    titre: 'Société de désinsectisation en Seine-et-Marne (77) : maisons, résidences et hôtels traités contre les punaises de lit',
    paras: [
      'La Seine-et-Marne couvre à elle seule la moitié de la superficie de l’Île-de-France. On y compte **597 056 résidences principales** (Insee, 2023) et, fait rare dans la région, la maison y domine : **55,2 %** des logements, contre 43,5 % d’appartements. Une infestation s’y joue donc dans l’escalier d’un pavillon aussi bien que dans la gaine d’un immeuble.',
      'Notre **société de désinsectisation** part de **Saint-Maurice**, dans le Val-de-Marne voisin. Nous rejoignons Chelles, Champs-sur-Marne ou Pontault-Combault par l’ouest, puis Meaux, Melun et Fontainebleau. Les rendez-vous se prennent sept jours sur sept, soir et week-end compris, sans supplément. Chaque technicien détient le **Certibiocide**.',
      'Pour le **traitement des punaises de lit**, nous avons trois outils. La neige carbonique, à environ −78 °C, saisit l’insecte dans les tissus et les prises. La vapeur sèche entre dans le bois et les coutures. L’insecticide professionnel protège les fissures d’un logement très atteint. Aucun n’est imposé d’avance : l’inspection décide, et vous en connaissez la raison.',
      'Un studio ou un T1 se traite **dès 290 € TTC, deux passages compris**. Une maison de cinq pièces demande un devis, gratuit, établi à partir de photos et du nombre de chambres. Si vous cherchez un autre service dans le département, voici nos pages [cafards](/cafards/seine-et-marne), [puces](/puces/seine-et-marne), [souris](/souris/seine-et-marne) et [rats](/deratisation/seine-et-marne).',
    ],
  },
  chiffres: [
    { valeur: '365 163', texte: 'maisons en Seine-et-Marne (Insee, 2023), soit 55,2 % des logements : plusieurs chambres, un palier, et une recherche qui doit monter à l’étage.', source: INSEE },
    { valeur: '64 024', texte: 'ménages arrivés dans leur logement depuis moins de deux ans : une literie déménagée, un canapé donné, et l’insecte peut suivre.', source: INSEE },
    { valeur: '15 304', texte: 'chambres dans les 130 hôtels du département au 1er janvier 2026, auxquelles s’ajoutent 13 881 lits en résidence de tourisme.', source: INSEE },
    { valeur: '11 %', texte: 'des ménages français ont connu les punaises de lit entre 2017 et 2022 (Anses) : le problème touche tous les milieux, en ville comme au village.', source: ANSES_AVIS },
  ],
  quartiers: {
    titre: 'Punaises de lit en Seine-et-Marne : huit secteurs, trente villes et ce qui change de l’un à l’autre',
    intro: 'De la Marne à la forêt de Fontainebleau, le même insecte ne se cache pas dans les mêmes logements. Trouvez votre secteur, puis ouvrez la page de votre commune : elle décrit ses quartiers et notre façon d’y travailler.',
    zones: [
      {
        nom: 'Le val Maubuée et la Cité Descartes',
        texte: 'La ville nouvelle a posé ses résidences autour des étangs et des gares du RER A. À [Champs-sur-Marne](/punaises-de-lit/champs-sur-marne), **16,2 %** des résidences principales n’ont qu’une pièce : c’est la trace des étudiants. [Torcy](/punaises-de-lit/torcy) loge trois ménages sur quatre en appartement, et [Lognes](/punaises-de-lit/lognes) se serre autour de ses plans d’eau. À [Noisiel](/punaises-de-lit/noisiel), les maisons de brique de la cité ouvrière demandent un autre geste : la vapeur, le long des plinthes et des marches.',
        photo: photo('champs-sur-marne', 'pyramides.jpg', 'Le rond-point des Pyramides à Champs-sur-Marne', 'Les **Pyramides**, à Champs-sur-Marne : des résidences où la recherche se poursuit derrière la cloison du voisin.', 'Thibault.taillandier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_des_Pyramides,_Champs-sur-Marne,_France.jpg'),
      },
      {
        nom: 'De Lagny au Val d’Europe',
        texte: 'Ici, le logement est récent et les visiteurs viennent de loin. [Montévrain](/punaises-de-lit/montevrain) a bâti un écoquartier entier au-dessus de la Marne ; [Bussy-Saint-Georges](/punaises-de-lit/bussy-saint-georges) est née d’un village de quelques centaines d’habitants. Un mur neuf n’arrête pas une punaise arrivée dans une valise. [Lagny-sur-Marne](/punaises-de-lit/lagny-sur-marne), ancienne ville de foire, garde au contraire des immeubles anciens aux parquets fendus. Dans les locations de passage, nous privilégions le froid, qui ne mouille ni ne tache la literie.',
        photo: photo('montevrain', 'gare-val-europe.jpg', 'La passerelle vitrée de la gare du Val d’Europe côté Montévrain', 'La **gare du Val d’Europe** : autour d’elle, des séjours courts et des bagages à ouvrir loin du lit.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Val_Europe_-_Mont%C3%A9vrain_(FR77)_-_2024-07-20_-_4.jpg'),
      },
      {
        nom: 'Chelles et le nord-ouest, vers Roissy',
        texte: 'À [Chelles](/punaises-de-lit/chelles), les villas du vieux centre côtoient les ensembles de la Grande Prairie. [Vaires-sur-Marne](/punaises-de-lit/vaires-sur-marne) partage ses rues entre pavillons et immeubles. Plus au nord, [Villeparisis](/punaises-de-lit/villeparisis) aligne les maisons du Boisparisis, et [Mitry-Mory](/punaises-de-lit/mitry-mory) touche les pistes de l’aéroport : **64,4 %** de maisons, trois quartiers séparés par les champs, et des habitants qui prennent l’avion ou travaillent à côté. La valise y mérite une place fixe, au garage ou dans l’entrée.',
        photo: photo('chelles', 'ancienne-mairie.jpg', 'L’ancienne mairie de Chelles, aujourd’hui musée Alfred-Bonno', 'L’**ancienne mairie de Chelles** : dans les maisons du vieux centre, planchers et plinthes se contrôlent à la lampe.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancienne_mairie_Chelles_Seine_Marne_7.jpg'),
      },
      {
        nom: 'Meaux, le canal de l’Ourcq et Coulommiers',
        texte: '[Meaux](/punaises-de-lit/meaux) est une ville d’appartements au milieu des champs : **80 %** du parc, avec les tours de Beauval et les immeubles de Dunant. En suivant le canal, on arrive à [Claye-Souilly](/punaises-de-lit/claye-souilly), où les grandes maisons reprennent le dessus. [Coulommiers](/punaises-de-lit/coulommiers), au bout de la ligne P, mêle les rues anciennes du Grand Morin et des logements loués. D’un côté on règle le problème palier par palier, de l’autre chambre après chambre.',
        photo: photo('coulommiers', 'theatre.jpg', 'La façade du théâtre municipal de Coulommiers', '**Coulommiers** : au centre, des logements anciens où la lame du parquet compte plus que le matelas.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Coulommiers_theatre.jpg'),
      },
      {
        nom: 'La Brie boisée du RER E',
        texte: 'Entre la forêt Notre-Dame et celle d’Armainvilliers, on vit en maison et on y reste. [Ozoir-la-Ferrière](/punaises-de-lit/ozoir-la-ferriere) compte **43,1 %** de logements de cinq pièces ou plus, [Roissy-en-Brie](/punaises-de-lit/roissy-en-brie) 38,1 %. [Pontault-Combault](/punaises-de-lit/pontault-combault) ajoute à ses seize quartiers trois hôtels et des résidences. À [Brie-Comte-Robert](/punaises-de-lit/brie-comte-robert), les constructions neuves entourent un centre médiéval. Le lit d’appoint oublié et la chambre des grands enfants y sont nos premiers arrêts.',
        photo: photo('ozoir-la-ferriere', 'gare.jpg', 'Le bâtiment de la gare d’Ozoir-la-Ferrière', '**Ozoir-la-Ferrière** : en pavillon, chaque pièce où quelqu’un a dormi reçoit sa visite.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_d%27Ozoir-la-F_01.jpg'),
      },
      {
        nom: 'Sénart, la ville nouvelle du RER D',
        texte: 'Quatre communes et un même paysage : lotissements en boucle, petites résidences, gares et centres commerciaux. [Savigny-le-Temple](/punaises-de-lit/savigny-le-temple) partage son parc entre maisons (50,9 %) et appartements (48,1 %). [Combs-la-Ville](/punaises-de-lit/combs-la-ville) fait jeu égal aussi ; [Lieusaint](/punaises-de-lit/lieusaint), autour de Carré Sénart, et [Moissy-Cramayel](/punaises-de-lit/moissy-cramayel), autour de son vieux bourg, penchent un peu vers l’immeuble. Les cloisons creuses des années 1970 à 1990 laissent passer les câbles : nous ouvrons les caches des prises, courant coupé.',
        photo: photo('lieusaint', 'canal.jpg', 'Le canal central de Carré Sénart bordé d’immeubles à Lieusaint', '**Carré Sénart** : dans un immeuble neuf, l’insecte arrive avec le mobilier, puis suit les passages de câbles.', 'Poudou99', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canaux_de_Carr%C3%A9_S%C3%A9nart_-_Canal_Sud_et_canal_central_Sud_-_IMG_0102.jpg'),
      },
      {
        nom: 'Melun et les bords de Seine',
        texte: 'La préfecture est une ville de passage : à [Melun](/punaises-de-lit/melun), **68,5 %** des ménages louent, et 16,1 % sont installés depuis moins de deux ans. En face, [Le Mée-sur-Seine](/punaises-de-lit/le-mee-sur-seine) et [Dammarie-les-Lys](/punaises-de-lit/dammarie-les-lys) ont leurs grands ensembles, Plein-Ciel et la Plaine du Lys. En descendant le fleuve, [Saint-Fargeau-Ponthierry](/punaises-de-lit/saint-fargeau-ponthierry) revient à la maison de ville en meulière. Les traitements groupés, préparés avec le bailleur, prennent ici tout leur sens.',
        photo: photo('melun', 'collegiale.jpg', 'La collégiale Notre-Dame de Melun sur l’île Saint-Étienne, vue depuis la Seine', '**Melun** : une ville de locataires, où l’état des lieux est le bon moment pour ouvrir l’œil.', 'Velvet', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Melun_collegiale_ND_de_melun.JPG'),
      },
      {
        nom: 'Fontainebleau et le sud du département',
        texte: '[Fontainebleau](/punaises-de-lit/fontainebleau) reçoit visiteurs, étudiants et militaires : les occupants y tournent. Sa voisine [Avon](/punaises-de-lit/avon) loge surtout en appartement, entre la forêt et la Seine. À [Nemours](/punaises-de-lit/nemours), les maisons de ville bordent le Loing. [Montereau-Fault-Yonne](/punaises-de-lit/montereau-fault-yonne) a sa ville basse et son plateau de Surville, avec **41,8 %** de logements HLM. La forêt, elle, n’y est pour rien : la punaise de lit ne vit que près des dormeurs.',
        photo: photo('nemours', 'fromonville.jpg', 'Les résidences du quai de Fromonville le long du Loing à Nemours', '**Nemours**, quai de Fromonville : un appartement resté vide s’inspecte avant l’arrivée des meubles.', 'Baidax', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:2025-05-10_13-11-44_-_Nemours_-_Loing.jpg'),
      },
    ],
  },
  local: {
    titre: 'Ce qui expose la Seine-et-Marne aux punaises de lit : dix réalités du département',
    paras: [
      '**De grandes maisons.** 222 295 résidences principales ont cinq pièces ou plus, soit **37,2 %** du total. Une surface confortable retarde l’alerte : quand le fils aîné se plaint, on lui prête la chambre du fond, et la colonie gagne un second point d’appui. Dans un pavillon, notre première question n’est pas « combien de mètres carrés ? » mais « qui a dormi où, depuis quand ? ».',
      '**Des propriétaires qui restent.** Six ménages sur dix possèdent leur logement (61,1 %) et y vivent depuis **18 ans** en moyenne. Tout ce temps remplit les placards, le dessous des lits et le grenier. Avant une visite, il ne sert à rien de vider la maison : indiquez-nous plutôt les pièces encombrées, et nous vous dirons lesquelles dégager.',
      '**Des locataires qui bougent.** Du côté de la location, l’ancienneté tombe à 8,5 ans en moyenne. Melun et Champs-sur-Marne tournent plus vite encore : 16,1 % et 15,6 % de ménages installés depuis moins de deux ans, contre 7,7 % à Roissy-en-Brie et à Mitry-Mory. Chaque changement de clés est une bonne occasion de regarder derrière la tête de lit.',
      '**Le tourisme des parcs.** Les 130 hôtels du département offrent 15 304 chambres, plus que le Val-d’Oise (11 386). Vingt résidences de tourisme y ajoutent 13 881 lits. Une chambre louée pour deux nuits voit passer des dizaines de valises en une saison : le personnel d’étage est le premier à pouvoir repérer un point noir sur une couture.',
      '**Des bagages venus du ciel.** Au nord, Mitry-Mory vit au pied des pistes de Roissy-Charles-de-Gaulle, et le RER B la relie à Paris. Le voyage figure parmi les facteurs de risque cités par l’Anses. Ce n’est pas l’avion qui pose problème, c’est la chambre occupée à l’arrivée, puis le sac vidé sur la couette au retour ([punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire)).',
      '**La vie étudiante.** L’université et les écoles de la Cité Descartes attirent à Champs-sur-Marne une population jeune ; Melun et Fontainebleau ont aussi leurs étudiants. Un studio loué meublé conserve son matelas d’une année à l’autre. À la rentrée, prenez cinq minutes avant de faire le lit : fermeture éclair du matelas, lattes, vis du cadre ([comment les reconnaître](/blog/comment-savoir-si-on-a-des-punaises-de-lit)).',
      '**Le logement social.** 95 523 ménages louent un HLM vide dans le département, soit 16 %. La moyenne cache de forts écarts : 41,8 % à Montereau, 36,8 % au Mée-sur-Seine, 32,6 % à Dammarie-les-Lys, mais 14,8 % à Ozoir-la-Ferrière. Là où un seul bailleur gère toute une cage d’escalier, un traitement coordonné devient possible et il change le résultat ([le cas des HLM](/blog/punaises-de-lit-hlm-logement-social)).',
      '**Des logements fermés.** L’Insee compte **43 086 logements vacants** et 21 438 résidences secondaires ou occasionnelles. Une maison de campagne rouverte au printemps, un appartement de Meaux resté sans locataire : le silence ne prouve pas que la place est libre, car une punaise adulte patiente plusieurs mois sans se nourrir. On inspecte avant de rouvrir les draps.',
      '**Un bâti de la seconde moitié du siècle.** Un tiers des résidences principales (**33,9 %**) date des années 1971 à 1990, contre 8,6 % seulement d’avant 1919. Dans ces logements, les cachettes ne sont pas des moulures : ce sont les plinthes clipsées, les doublages creux, les volets roulants et les escaliers ouverts. À Roissy-en-Brie et à Torcy, cette génération représente plus de la moitié du parc.',
      '**Les villages et leurs greniers.** Le département réunit 507 communes, et une armoire de famille y passe facilement d’une ferme à un premier appartement. Le bois massif se contrôle bien, à condition de le faire dehors, tiroirs retirés. Le matelas à ressorts gardé « au cas où » dans une grange, lui, ne mérite pas de seconde vie. Notre article raconte [par où l’insecte entre](/blog/comment-attrape-t-on-des-punaises-de-lit).',
    ],
  },
  intervention: {
    titre: 'Traitement des punaises de lit en Seine-et-Marne : les quatre temps de notre intervention',
    etapes: [
      { t: '1. On identifie', x: 'Vous envoyez une photo de l’insecte, d’une peau vide ou d’un drap taché. Nous vous disons si c’est bien une punaise de lit, et combien coûtera le traitement. Rien ne démarre sans votre accord écrit.' },
      { t: '2. On cartographie', x: 'Sur place, le technicien part du lit le plus touché et élargit : chevet, plinthes, prises, palier, chambre voisine, canapé. En maison, chaque étage est vu. En immeuble, il note les murs partagés.' },
      { t: '3. On traite', x: 'Neige carbonique sur les tissus et les mécanismes, vapeur sèche dans les fentes du bois, insecticide professionnel dans les fissures si l’ampleur le justifie. Vous voyez ce qui est fait, meuble par meuble.' },
      { t: '4. On revient', x: 'Un second passage a lieu **10 à 15 jours** après. Il atteint les larves nées entre-temps, car un œuf éclot en 7 à 15 jours. L’attestation est remise, la garantie d’un an court.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de punaises de lit en Seine-et-Marne (77) : six situations types et la réponse adaptée',
    cas: [
      { t: 'La maison où tout le monde a changé de chambre', x: 'Les parents dorment au salon, l’aînée chez sa sœur. Nous reconstituons les déplacements, puis nous traitons toutes les pièces habitées lors de la même séance. Chacun regagne ensuite son lit et y reste.' },
      { t: 'Le studio de la Cité Descartes', x: 'Lit d’une place, bureau, penderie sans porte : tout tient dans un seul passage de contrôle. C’est le tarif de départ, 290 € TTC, avec la seconde visite. Les livres et l’ordinateur supportent le froid sec, pas l’humidité.' },
      { t: 'La tour à Surville, Beauval ou Montaigu', x: 'Nous proposons au bailleur une liste simple : l’appartement signalé, les deux qui partagent ses murs, celui du dessus et celui du dessous. Le même matin, le même compte rendu.' },
      { t: 'La chambre d’hôtel ou la résidence des parcs', x: 'La chambre est retirée du planning, ses voisines sont ouvertes et contrôlées. Le froid permet de travailler sans odeur sur la moquette et la tête de lit. L’exploitation du reste de l’étage continue.' },
      { t: 'La maison de village louée le week-end', x: 'Poutres, lits en bois, couvertures de laine : la vapeur suit les assemblages et le froid s’occupe des textiles. Entre deux locations, nous vous indiquons quoi vérifier en changeant les draps ([locations de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree)).' },
      { t: 'La chambre d’un tout-petit', x: 'Barreaux, matelas, tour de lit et peluches sont traités sans insecticide. Dites l’âge de l’enfant au téléphone : le protocole est décidé avant notre arrivée ([punaises et bébé](/blog/punaises-de-lit-bebe)).' },
    ],
  },
  quiPaie: {
    titre: 'En Seine-et-Marne, qui règle le traitement des punaises de lit ?',
    paras: [
      '**Le propriétaire occupant**, dans six foyers sur dix. Il choisit la méthode et la date, et reçoit le devis à son nom. Si la maison est mitoyenne, un mot au voisin évite de découvrir trop tard que l’insecte a passé le mur.',
      '**Le bailleur privé**, quand le logement est loué. L’article 6 de la loi du 6 juillet 1989 lui demande de remettre un logement exempt de nuisibles et de parasites. Le locataire a intérêt à écrire dès les premières traces, avec des photos et la date de leur découverte.',
      '**Le bailleur social**, dans les 95 523 logements HLM loués vides du département. Adressez-lui votre demande par écrit, et dites-lui si un voisin se plaint aussi : c’est ce détail qui déclenche une visite sur plusieurs appartements plutôt que sur un seul.',
      '**L’exploitant**, dans un hôtel, un gîte ou une résidence. Il fait traiter la chambre et ses voisines, et conserve l’attestation dans son registre.',
      '**Et en cas de blocage ?** Le **numéro national d’information** sur les punaises de lit, rappelé dans nos sources en bas de page, explique quoi écrire et vers qui se tourner. Vous pouvez joindre à votre courrier le relevé que nous établissons lors de la visite. À lire aussi : [combien de temps faut-il pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
    ],
  },
  faqComplete: true,
  faq: [
    { q: 'Quel est le prix d’un traitement des punaises de lit en Seine-et-Marne ?', a: 'Comptez **290 € TTC au départ** pour un studio ou un T1, avec les deux visites. Pour un appartement plus grand ou un pavillon, nous chiffrons gratuitement sur photos ([ce qui fait varier le prix](/tarifs/punaises-de-lit)).' },
    { q: 'Vous déplacez-vous jusqu’à Montereau, Nemours ou Coulommiers ?', a: 'Oui, le sud et l’est du département sont desservis comme les villes proches de Paris. Le devis vous est envoyé avant la route et ne change pas parce que vous habitez plus loin.' },
    { q: 'Comment inspectez-vous un pavillon de cinq pièces ?', a: 'Nous commençons par le premier dormeur piqué. Nous contrôlons son lit, puis le palier, puis les autres couchages, y compris le clic-clac et le lit pliant. Les pièces où personne ne dort sont vues en dernier.' },
    { q: 'Je reviens d’un séjour dans un hôtel près des parcs avec des boutons : que faire ?', a: 'Laissez les bagages dans la salle de bains ou le garage. Lavez le linge à 60 °C, inspectez les coutures du sac, puis surveillez votre drap quelques nuits. Des boutons seuls ne suffisent pas pour conclure ([lire ses piqûres](/blog/piqures-de-punaises-de-lit)).' },
    { q: 'La forêt de Fontainebleau peut-elle amener des punaises de lit chez moi ?', a: 'Non. La punaise de lit ne vit ni dans les arbres ni dans l’herbe. L’insecte ramené d’une promenade est d’une autre famille, par exemple une [punaise des bois](/blog/punaises-des-bois-maison), qui ne pique pas les dormeurs.' },
    { q: 'Peut-on traiter une maison sans aucun insecticide ?', a: 'Oui, dans une grande partie des cas : la [cryogénie](/services/cryogenie-punaises-de-lit) et la vapeur sèche agissent sans biocide. Si la colonie est ancienne et a gagné les cloisons, nous vous expliquons ce qu’un produit apporterait, et vous tranchez.' },
    { q: 'Que se passe-t-il entre les deux visites ?', a: 'Vous dormez dans votre lit habituel et vous notez les nouvelles piqûres. Des larves peuvent éclore pendant ces 10 à 15 jours : c’est prévu, et c’est pour elles que nous revenons.' },
    { q: 'Mon logement date de 2015 : peut-il vraiment être infesté ?', a: 'Oui. L’âge du bâtiment ne protège pas, car l’insecte arrive dans un meuble, un sac ou un carton. Dans du récent, il s’installe dans le lit, derrière les plinthes et dans les boîtiers électriques.' },
    { q: 'Le chien ou le chat transporte-t-il les punaises de lit ?', a: 'Rarement : elles se nourrissent puis retournent se cacher, elles ne restent pas dans le pelage. Si votre animal se gratte et que vos chevilles sont piquées, pensez plutôt aux [puces](/puces/seine-et-marne).' },
    { q: 'Faut-il vider le grenier avant le traitement ?', a: 'Pas sans nous l’avoir demandé. Déplacer des cartons à travers la maison peut disperser l’insecte. Dites-nous si quelqu’un y a dormi ou si un matelas y est rangé : ce sont les deux cas où nous y montons.' },
    { q: 'Un matelas entreposé au garage tout l’hiver est-il débarrassé des punaises ?', a: 'Non. Pour les objets, on conseille **−20 °C pendant 72 heures au moins**, ce qu’un garage seine-et-marnais n’atteint pas au cœur d’un matelas. Gardez-le emballé et faites-le traiter ([faut-il le jeter ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)).' },
    { q: 'Je vends ma maison : dois-je faire traiter avant les visites ?', a: 'C’est préférable, et l’attestation rassurera l’acquéreur. Traitez avant les cartons : une literie infestée déplacée dans un camion porte le problème dans votre prochain logement.' },
    { q: 'Combien de punaises faut-il pour appeler ?', a: 'Une seule suffit. Une femelle pond 200 à 500 œufs au cours de sa vie, et il s’écoule environ un mois entre l’œuf et l’adulte quand il fait 21 à 27 °C. Plus la photo arrive tôt, moins il y a de pièces à traiter.' },
    { q: 'Les punaises de lit transmettent-elles des maladies ?', a: 'Aucune transmission de maladie n’est connue à ce jour, indique l’Anses. Elles gâchent en revanche le sommeil et provoquent des démangeaisons, parfois fortes. En cas de réaction importante, parlez-en à un médecin ou à un pharmacien.' },
    { q: 'Traitez-vous les gîtes et les chambres d’hôtes de la Brie ?', a: 'Oui. Nous intervenons entre deux séjours, chambre par chambre, et nous remettons une attestation datée. Vous pouvez aussi demander une visite de contrôle au début de la saison, sur devis.' },
    { q: 'Mon enfant est à l’internat ou en résidence étudiante : que vérifier le vendredi ?', a: 'Le sac, avant tout. Videz-le directement dans la machine, passez une lampe dans ses poches, puis rangez-le hors de la chambre. S’il parle de démangeaisons, contrôlez aussi son lit à la maison.' },
    { q: 'La détection canine est-elle utile dans une grande maison ?', a: 'Elle peut l’être quand il y a des piqûres sans aucune trace visible, ou pour vérifier plusieurs chambres. Elle se fait sur devis, avant de décider du traitement ([comment ça marche](/blog/detection-canine-punaises-de-lit)).' },
    { q: 'Faut-il prévenir ses voisins dans un lotissement ?', a: 'Si les maisons sont accolées, oui. Dans un pavillon isolé, pensez surtout aux personnes reçues chez vous ou chez qui vous avez dormi : ce sont elles qui ont pu recevoir l’insecte.' },
    { q: 'Puis-je répandre de la terre de diatomée en attendant ?', a: 'Mieux vaut s’abstenir. La poudre soulève de la poussière, gêne l’inspection et n’atteint pas les œufs cachés. Notre article fait le point sur [la terre de diatomée](/blog/terre-de-diatomee-punaises-de-lit).' },
    { q: 'Comment savoir si l’entreprise est compétente ?', a: 'Demandez le Certibiocide du technicien, un devis écrit, la méthode prévue pour votre logement et la durée de la garantie. Une réponse nette à ces quatre points en dit plus qu’une longue publicité.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Les pièces que nous avons traitées. Si une punaise y réapparaît dans les douze mois, nous revenons la chercher sans nouvelle facture, puis nous essayons de comprendre d’où elle vient.' },
  ],
  sources: [INSEE, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  blocs: {
    essentiel: {
      titre: 'Punaises de lit en Seine-et-Marne : ce qu’il faut retenir avant d’appeler',
      points: [
        '**Tarif de départ** : 290 € TTC, studio ou T1, les deux visites comprises.',
        '**Maison ou grand appartement** : devis gratuit sur photos WhatsApp ou au 07 68 07 72 19.',
        '**Rendez-vous** : 7 jours sur 7, soir et week-end au même prix.',
        '**Techniques** : neige carbonique, vapeur sèche, insecticide professionnel, seuls ou associés.',
        '**Suivi** : retour 10 à 15 jours après, attestation, garantie d’un an.',
        '**Secteur** : tout le 77, de Mitry-Mory à Nemours et de Chelles à Coulommiers.',
      ],
    },
    barometre: 'Envie de mesurer le phénomène au-delà du 77 ? Dépenses des ménages, part des foyers touchés, produits retirés du marché : consultez le [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur), chiffres publics à l’appui.',
    interventionNote: 'Curieux de voir le froid à l’œuvre ? Nos [vidéos d’intervention](/nos-interventions) montrent le geste, et la page [cryogénie](/services/cryogenie-punaises-de-lit) en explique le principe et les limites.',
    methodes: {
      titre: 'Froid, vapeur, produit : quel traitement des punaises de lit pour un logement seine-et-marnais ?',
      intro: 'Une chambre de pavillon, un meublé de tourisme et une tour des années 1970 ne posent pas les mêmes questions. Voici ce que chaque technique fait bien, et là où elle s’arrête.',
      items: [
        { t: 'La neige carbonique', x: 'Projetée à environ −78 °C, elle tue au contact et disparaît sans laisser d’eau. Idéale pour un canapé convertible, un sommier tapissier, une moquette de chambre d’hôtel. Limite : il faut atteindre la cachette, donc démonter.' },
        { t: 'La vapeur sèche', x: 'Elle excelle dans le bois : lit massif, escalier, lames de plancher d’une maison de bourg. Le technicien avance lentement, car c’est le temps passé sur la fente qui fait le résultat, pas la puissance du jet.' },
        { t: 'L’insecticide professionnel', x: 'Il reste actif après notre départ dans les fissures où l’insecte repassera. Nous le réservons aux colonies anciennes ou aux logements où l’on ne peut pas tout ouvrir. Il suppose de libérer les pièces pendant quelques heures.' },
        { t: 'Le mixte, pour les grandes surfaces', x: 'Dans une maison à trois chambres touchées, nous combinons : froid sur les couchages, vapeur sur les boiseries, produit derrière les plinthes seulement. Chaque pièce reçoit ce qui lui convient.' },
      ],
      note: 'Une grossesse, un asthme, un aquarium, un perroquet ? Signalez-le dès le premier message : la méthode sera choisie en conséquence.',
    },
    pourquoi: {
      titre: 'Entreprise contre les punaises de lit en Seine-et-Marne : quatre engagements que vous pouvez contrôler',
      items: [
        { t: 'Le même prix à Chelles et à Nemours', x: 'Votre commune ne change pas le tarif d’un studio. Pour le reste, le devis détaille les pièces et les visites avant que quiconque ne prenne la route.' },
        { t: 'Une méthode justifiée', x: 'Le technicien vous montre les traces, nomme les foyers et explique son choix. Si une pièce n’a pas besoin d’être traitée, il vous le dit aussi.' },
        { t: 'Un professionnel certifié', x: 'Le Certibiocide est exigé pour employer des insecticides réservés aux professionnels. Demandez à le voir, c’est normal.' },
        { t: 'Une discrétion réelle', x: 'Dans un village ou un lotissement, tout se remarque. Un véhicule sans marquage visible est possible sur demande.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement en Seine-et-Marne : les bons gestes, pièce par pièce',
      faire: [
        'Notez sur un plan rapide les lits où quelqu’un a été piqué, et depuis quand.',
        'Gardez l’insecte trouvé, collé sous un ruban adhésif transparent, pour l’identifier.',
        'Lavez draps et pyjamas à **60 °C** et rangez-les propres dans un sac noué.',
        'Tirez le lit à quelques centimètres du mur, la couette bien relevée.',
        'Passez l’aspirateur sur le sommier, puis sortez le sac fermé aussitôt.',
      ],
      eviter: [
        'Installer un matelas au garage, sur la terrasse ou chez un proche.',
        'Prêter la chambre d’amis à celui qui se fait piquer.',
        'Acheter trois aérosols et les utiliser l’un après l’autre.',
        'Démonter le lit et en répartir les morceaux dans plusieurs pièces.',
        'Partir en week-end avec un sac resté ouvert au pied du lit.',
      ],
      note: 'La liste complète, à cocher la veille, se trouve ici : [préparer son logement avant un traitement](/blog/preparer-logement-traitement-punaises-de-lit).',
    },
    tarifsIntro: 'Un studio à Champs, un T1 à Melun, une chambre louée à Fontainebleau : le point de départ est identique, second passage compris. Pour une maison, envoyez une photo de chaque lit.',
    garantie: {
      titre: 'Un an de garantie sur votre logement en Seine-et-Marne : le mode d’emploi',
      paras: [
        'La période commence quand le second passage est terminé. Pendant un an, une trace fraîche dans une pièce traitée suffit pour nous rappeler : photo, rendez-vous, nouvelle recherche, sans facture supplémentaire. L’attestation indique les pièces concernées, gardez-la avec les papiers de la maison.',
        'Elle ne remplace pas la vigilance. Un canapé ramené d’une brocante trois mois plus tard, ou un cousin hébergé avec un sac infesté, crée une histoire nouvelle. Nous venons quand même voir, et nous vous disons honnêtement s’il s’agit d’un retour ou d’une nouvelle arrivée ([pourquoi elles reviennent](/blog/punaises-de-lit-reviennent-apres-traitement)).',
      ],
    },
    pros: {
      titre: 'Hôtels, gîtes, bailleurs, internats : traiter les punaises de lit en Seine-et-Marne quand on accueille du public',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Une chambre bloquée, ses voisines contrôlées, un passage aux heures creuses. Nous montrons à l’équipe d’étage les trois endroits à regarder en refaisant un lit.' },
        { t: 'Gîtes et chambres d’hôtes', x: 'Mobilier ancien et couvertures épaisses se traitent sur place, au froid et à la vapeur. Vous recevez une attestation à montrer aux voyageurs.' },
        { t: 'Bailleurs et syndics', x: 'Visites regroupées par cage d’escalier, liste des portes restées fermées, compte rendu par appartement : de quoi savoir où l’on en est après chaque séance.' },
        { t: 'Internats, foyers, casernes', x: 'Lits métalliques, casiers, sacs de sport : nous commençons par les dortoirs signalés et adaptons l’horaire à la vie du lieu ([exemple dans un foyer pour enfants](/blog/cryogenie-punaises-de-lit-foyer-enfants)).' },
      ],
    },
    prevention: {
      titre: 'Garder sa maison seine-et-marnaise sans punaises de lit : six habitudes simples',
      liste: [
        '**La valise a sa place** : garage, cellier ou placard de l’entrée, jamais sous un lit.',
        '**La chambre d’amis se vérifie** : un coup de lampe après chaque invité, avant de refermer la porte.',
        '**Le meuble ancien attend dehors** : tiroirs sortis, dessous retourné, vis examinées.',
        '**Le linge de brocante passe à 60 °C** avant de rejoindre l’armoire.',
        '**Le lit reste visible** : pas de cartons dessous, une housse claire sur le matelas ([les housses](/blog/housse-anti-punaises-de-lit)).',
        '**On en parle** : un proche prévenu tôt évite que l’insecte fasse l’aller et le retour.',
      ],
    },
    urgence: {
      titre: 'Urgence punaises de lit en Seine-et-Marne : comment se passe votre premier appel ?',
      paras: [
        'Composez le **07 68 07 72 19** ou envoyez une image sur WhatsApp, y compris le dimanche. Quelques questions suffisent : maison ou appartement, nombre de lits, durée des piqûres, présence d’un bébé ou d’un animal. Vous repartez avec un prix ou un devis, et une proposition de date.',
        'Certaines situations ne supportent pas d’attendre : un nouveau-né qui rentre de la maternité, une personne alitée, des locataires qui arrivent samedi, un déménagement déjà réservé. Dites-le en premier, nous organisons la tournée autour. Et si la photo montre une [puce](/services/puces) ou un [anthrène](/services/anthrenes), nous vous éviterons un traitement inutile.',
      ],
    },
    mairieNote: '**Où se renseigner en Seine-et-Marne ?** Auprès du service public **stop-punaises.gouv.fr**, dont le numéro de téléphone figure dans nos sources. Chez votre bailleur ou son gardien si vous louez, du syndic si l’immeuble est concerné. Pour jeter un meuble infesté, emballez-le, indiquez-le dessus et demandez à votre commune comment le faire enlever.',
  },
}

export default fiche
