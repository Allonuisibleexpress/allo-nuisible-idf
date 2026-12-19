// Fourmis à Rungis (94150) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94065) et dossier maquettes/outils/derat-blocs/dossiers/rungis.txt (extrait Wikipédia).
// Voisines retenues (extrait Wikipédia, « Communes limitrophes ») : Chevilly-Larue (nord), Thiais (nord-est, RN 7), Fresnes (ouest,
// voie des laitières). Wissous et Paray-Vieille-Poste (Essonne) sont citées sans lien : pas de page fourmis.
// Photos : quatre jamais utilisées sur les pages souris, puces et cafards de Rungis ; la plaine de Montjean (une seule photo pour ce
// secteur) est reprise de la page puces faute d’autre image du sud de la commune.
// Écartés par prudence : nombre d’entreprises, d’emplois et d’hectares de la zone d’activités (absents de l’extrait Wikipédia),
// noms de sociétés (gestionnaire de la zone, sièges sociaux, usine de la Colline Cacao, plateforme logistique), personnages,
// lieu exact de la chapelle Saint-Grégoire et de la grange Sainte-Geneviève (non situés par le dossier), lien entre la grange et
// l’abbaye Sainte-Geneviève (non établi), superficie de la Colline Cacao (valeur absente de l’extrait).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94065', 'Rungis')
const WIKI_VILLE = wiki('Rungis', 'source et aqueducs, Montjean, parc des maisons et propriétaires en 2018, desserte, voisines, climat, Colline Cacao, écoles, pôle d’Orly')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Rungis, c’est un vieux village de pierre posé à côté d’un marché de produits frais connu bien au-delà de la France. Entre les pavillons et leurs jardins, les immeubles des années 1960, les hôtels proches d’Orly et la plaine de Montjean en chantier, les fourmis ne viennent jamais du même endroit. Nous commençons par savoir laquelle vous rend visite, puis nous lui confions un appât que ses ouvrières se chargent de livrer au nid.',
  societe: {
    titre: 'Société de désinsectisation à Rungis (94150) : des fourmis entre village ancien, pavillons et pôle d’Orly',
    paras: [
      'La commune recense **5 611** Rungissois sur un territoire de **4,20 km²**, soit **1 337 habitants au km²** (geo.api.gouv.fr). Paris n’est qu’à 7 km au nord, l’aéroport d’Orly à 2 km, et l’A6, l’A86 et la RN 7 s’y rejoignent, d’après Wikipédia. Le nom de Rungis reste attaché au **marché d’intérêt national**, consacré aux produits frais d’après Wikipédia.',
      'Jardins de maisons, pelouses de parcs, terre remuée des chantiers du sud, mais aussi bâtiments chauffés sans interruption (cuisines professionnelles, hôtels, immeubles) : les fourmis ont ici le choix du décor. Celles qui traversent votre plan de travail ne sont que des coursières ; notre **société de désinsectisation** remonte leur file jusqu’à la reine qui pond.',
      'Depuis notre base de **Saint-Maurice**, l’A86 nous amène à Rungis chaque jour, y compris le soir, le samedi et le dimanche. Le même technicien peut s’occuper chez vous d’[anthrènes](/anthrenes/rungis), de [punaises de lit](/punaises-de-lit/rungis), d’[acariens](/acariens/rungis) ou d’un [nid de frelons](/destruction-nid-frelon/rungis) ; pour les rats, voyez notre page [dératisation à Rungis](/deratisation/rungis).',
    ],
  },
  chiffres: [
    { valeur: '41,7 %', texte: 'des logements de Rungis sont des maisons individuelles, selon les chiffres de 2018 repris par Wikipédia. Autour d’elles, terrasses, pelouses et potagers donnent aux fourmis de plein air des places où nicher à deux pas d’une porte de cuisine.', source: WIKI_VILLE },
    { valeur: '1 337 hab/km²', texte: 'd’après geo.api.gouv.fr : une densité faible pour la petite couronne, parce que le marché, les zones d’activités et la plaine du sud occupent une grande part du territoire.', source: GEO },
    { valeur: '65,3 %', texte: 'des Rungissois possèdent le logement qu’ils occupent, quand la moyenne départementale tourne autour de 45 % (Wikipédia, 2018). La décision et la facture d’un traitement reviennent donc, dans bien des foyers, au propriétaire lui-même.', source: WIKI_VILLE },
    { valeur: '5 à 10 jours', texte: 'c’est l’écart que l’université de Californie donne entre la pose d’un appât et une chute marquée du nombre de fourmis ; la colonie peut mettre des semaines à s’éteindre tout à fait.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Rungis : du regard Louis-XIII à la plaine de Montjean, cinq lieux de la commune',
    intro: 'Rungis mêle un centre ancien, des pavillons bâtis surtout dans les années 1990, des immeubles des années 1960 et 1970, des parcs et une plaine longtemps cultivée. Cinq images prises sur la commune servent ici de point de départ pour parler des fourmis qu’on risque d’y croiser.',
    zones: [
      {
        nom: 'Le regard Louis-XIII, témoin de la source de Rungis',
        texte: 'Le village possède une **source**, rappelle Wikipédia : les aqueducs d’Arcueil puis de Cachan l’ont menée jusqu’à Paris, après l’aqueduc de Lutèce et l’**aqueduc Médicis** mis en service en 1623. Le **regard Louis-XIII**, petit édifice de pierre coiffé de dalles et d’un lanternon, en est un vestige. Autour de ces maçonneries, la terre tassée et les joints de pierre conviennent aux petites fourmis des pavés. Elles ne causent aucun tort à l’ouvrage ; elles deviennent un sujet quand un muret de pierre sèche collé à une maison leur ouvre le chemin d’une cuisine.',
        photo: photoVille('rungis', 'regard-louis-xiii.jpg', 'Petit édifice de pierre à toit de dalles et lanternon ajouré, regard Louis-XIII à Rungis', 'Le **regard Louis-XIII** : entre les pierres et sous les dalles, des fourmis peuvent nicher sans gêner personne, aussi longtemps que la colonie reste dehors.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Regard_Louis_XIII_-_Rungis_(FR94)_-_2022-05-30_-_1.jpg'),
      },
      {
        nom: 'Allées sablées et pelouses du parc de l’hôtel de ville',
        texte: 'Allées claires, bancs, pelouses, arbres au feuillage pourpre et jets d’eau : le **parc de l’hôtel de ville** figure parmi les lieux que Wikipédia retient pour la commune. Sous une pelouse ou en bordure d’allée, une colonie de fourmis noires peut prospérer des années durant. Nous n’intervenons jamais dans un parc public. Si vous habitez à côté et que des ouvrières se glissent sous votre porte, c’est votre seuil qui reçoit le traitement, puis un joint neuf.',
        photo: photoVille('rungis', 'parc-hotel-ville.jpg', 'Allée sablée, bancs, pelouse, jets d’eau et grands arbres pourpres, parc de l’hôtel de ville à Rungis', 'Le **parc de l’hôtel de ville** : sous les pelouses, les fourmis remuent la terre ; chez vous, seule compte la faille par laquelle elles entrent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_H%C3%B4tel_Ville_Rungis_1.jpg'),
      },
      {
        nom: 'La grange Sainte-Geneviève : moellons et contreforts',
        texte: 'Pignon en **moellons**, contrefort de pierre, grille d’aération sous le toit, façade voisine habillée de lierre : la **grange Sainte-Geneviève** montre ce que le bâti rural de Rungis a laissé. Ce type de construction intéresse les fourmis à deux titres. Les joints creusés et le pied des murs leur offrent des abris ; les charpentes et les planchers anciens, s’ils ont pris l’eau, peuvent attirer la fourmi charpentière, qui ne colonise qu’une pièce de bois mouillée ou déjà gâtée.',
        photo: photoVille('rungis', 'grange-sainte-genevieve.jpg', 'Pignon de moellons, contrefort de pierre et grille d’aération de la grange Sainte-Geneviève à Rungis', 'La **grange Sainte-Geneviève** : dans une bâtisse de pierre, ce sont les bois mouillés et les joints ouverts que guettent les fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grange_Sainte_Genevi%C3%A8ve_-_Rungis_(FR94)_-_2022-06-03_-_1.jpg'),
      },
      {
        nom: 'La chapelle Saint-Grégoire et son clocher de bois',
        texte: 'Sur sa tour enduite, la **chapelle Saint-Grégoire** porte un clocher ajouré en bois, entouré de haies et de conifères bas. Du clocher à l’abri de jardin, le bois exposé aux intempéries est le point à surveiller : s’il reste sain et sec, la charpentière passe son chemin : elle ne mange pas le bois, elle évide une pièce déjà ramollie par l’humidité pour y loger sa colonie. De la poussière de bois amassée sous une poutre, une pergola ou un poteau de clôture : voilà l’indice à nous signaler.',
        photo: photoVille('rungis', 'saint-gregoire.jpg', 'La chapelle Saint-Grégoire de Rungis et son clocher de bois ajouré', 'La **chapelle Saint-Grégoire** : un bois sain n’attire pas la charpentière ; c’est une pièce mouillée ou abîmée qu’elle recherche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Gr%C3%A9goire_Rungis_1.jpg'),
      },
      {
        nom: 'Plaine de Montjean : une rigole antique face aux immeubles neufs',
        texte: 'Côté Wissous, la **plaine de Montjean** concentre l’enjeu d’aménagement de la commune, écrit Wikipédia, et la ville y a annoncé début 2016 la création d’un quartier. Quand des logements neufs poussent au bord d’anciens champs, terre retournée, gazon jeune et dallages tout frais forment un terrain que les fourmis colonisent vite.',
        photo: photoVille('rungis', 'plaine-de-montjean.jpg', 'Rigole gallo-romaine en herbe au premier plan et immeubles neufs au fond, plaine de Montjean à Rungis', 'La **plaine de Montjean** : au bord des anciens champs, les logements neufs ont intérêt à soigner leurs seuils dès la première saison.', 'Like tears in rain', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rigole_gallo-romaine_dans_la_plaine_de_Montjean_(3),_Rungis.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Rungis : reconnaître sa fourmi parmi quatre espèces avant le traitement',
    intro: 'Le bon appât dépend de l’espèce. Posez une fourmi sur une feuille blanche, photographiez-la près d’une pièce de monnaie, et notez où passe la file : avec ces trois informations, nous savons s’il faut chercher un nid dans la terre, dans des murs chauffés ou dans du bois humide.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Longue de **3 à 5 mm**, noire ou brun sombre, elle forme des sociétés dont la population oscille entre **5 000 et 15 000** têtes selon la saison. Une reine tient environ vingt ans, et un individu élevé en laboratoire a atteint **28 ans et 8 mois** : aussi longtemps qu’elle pond, les pertes se comblent. Le nid se creuse dans le sol, sous une pierre, une dalle ou un pot. Dans une commune où quatre logements sur dix sont des maisons, c’est l’espèce qu’on s’attend à voir arriver par un jardin ou une terrasse.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Rungis, celle qui peut longer une terrasse de pavillon jusqu’à la porte de la cuisine.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Il faut de bons yeux pour la repérer : **1,5 à 2,5 mm**, couleur paille claire. Elle ignore les jardins et passe l’année entière dans des **bâtiments chauffés**, immeubles, hôpitaux, résidences, où cloisons creuses et gaines lui servent de logis. Les immeubles collectifs construits à Rungis dans les années 1960 et 1970, les hôtels ou les cuisines d’entreprise sont des lieux où sa présence se vérifie sur photo, jamais où elle se suppose.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : des fourmis jaune pâle dans un immeuble ou un hôtel chauffé de Rungis ne viennent sans doute pas de la pelouse.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Impossible de la confondre : l’ouvrière mesure de **7 à 15 mm**, la reine avoisine **19 mm**. Elle installe ses galeries dans un **bois humide ou dégradé**, jamais dans une pièce saine. L’essaimage a lieu principalement en **mai-juin**, avec quelques sorties d’ailés jusqu’en août. Au village, cherchez-la dans une vieille poutre, un linteau mouillé ou un abri mal ventilé.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : sous un toit ancien du village, elle trahit un bois que l’humidité a fragilisé.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Couleur brun sombre, gabarit réduit : cette fourmi loge sous le gazon, au revers des **dalles**, dans les joints des **pavés**, et rejette des grains de sable en petits monticules. Elle ne pose de problème que lorsqu’une fente au bas d’une baie vitrée ou d’un seuil la conduit dans la maison.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les dallages neufs comme sous les pavés anciens de Rungis, elle ne gêne qu’en entrant.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Rungis : marché, hôtels, pavillons et parcs, ce qui change d’un lieu à l’autre',
    paras: [
      'Le **marché d’intérêt national** est né du transfert des anciennes halles centrales de Paris, décidé dans les années 1960, rappelle Wikipédia. La commune abrite aussi des parcelles du centre de production horticole de la Ville de Paris, une série d’hôtels héritée de la proximité d’Orly et une vaste zone d’activités ; en 2024, elle compte parmi les dix-sept communes du pôle d’Orly. Grossiste, restaurant d’entreprise ou cuisine d’hôtel : chacun est tenu, par le règlement (CE) 852/2004, de tenir les nuisibles à distance. Face aux fourmis, l’identification passe d’abord : une espèce de bâtiment chauffé exige un autre traitement qu’une fourmi des espaces verts.',
      'En 2018, Wikipédia compte **41,7 % de maisons** et 57,9 % d’appartements ; **65,3 %** des habitants possèdent les murs qu’ils habitent. Les années 1960 et 1970 ont apporté des immeubles collectifs et une forte hausse de la population, les années 1990 des pavillons. Deux vagues, deux scénarios : dans un pavillon, une colonne de fourmis noires partie du jardin, qui se règle maison par maison ; dans un immeuble, des fourmis qui circulent par les gaines et imposent un traitement de plusieurs logements à la fois.',
      'Météo-France range la commune dans le climat **océanique altéré** : hivers froids, pluies maigres, en particulier au printemps. Au jardin, l’activité des fourmilières s’endort avec le gel et repart dès les journées tièdes ; à l’intérieur d’un bâtiment chauffé, rien ne s’arrête. Au printemps et en été, les nuées d’ailés marquent l’essaimage, ce moment où reines et mâles quittent la colonie pour en fonder d’autres. Pour comprendre ce cycle, voyez [la vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
      'Wikipédia cite parmi les lieux remarquables le parc de la Couture et le **parc de la Colline Cacao**, qui occupe le site d’une ancienne carrière d’argile ; des coques de cacao qu’une usine y aurait déversées dans les années 1930 lui auraient donné son nom, et le **ru de Rungis** y prend sa source. Ses pelouses vallonnées accueillent des fourmis de plein air qui ne justifient aucun traitement si elles restent dehors. Côté maison, l’université de Californie conseille d’écarter du pied des murs la végétation et le paillage, qui servent de passerelle aux ouvrières.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Rungis (94150) : comment se déroule notre visite',
    etapes: [
      { t: 'D’abord, une image', x: 'Un cliché de la fourmi posée près d’une pièce de monnaie, un autre de sa colonne : adressez-les-nous par WhatsApp ou décrivez-les au **07 68 07 72 19**. Sur cette base, nous reconnaissons en général l’espèce et annonçons le coût. Un appartement se traite à partir de **120 € TTC** ; pavillon avec terrain, hôtel, restaurant ou bureaux font l’objet d’un devis offert ([nos tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Sur place, la chasse à la faille', x: 'Notre technicien piste les ouvrières à rebours : où se faufilent-elles ? Rail de baie coulissante, plinthe décollée, tuyau qui traverse le mur sous l’évier, boîtier électrique, rebord de fenêtre. Au jardin, il soulève pots et pavés et inspecte le pied de façade jusqu’au nid.' },
      { t: 'Un appât en livraison', x: 'Le **gel appât professionnel**, sélectionné pour l’espèce reconnue, est posé goutte à goutte le long du trajet. Les ouvrières s’en chargent, l’emportent dans la fourmilière et le distribuent jusqu’à la reine : voilà comment on obtient l’élimination de la colonie. Un nid à portée, en pleine terre ou dans une boiserie, reçoit en outre un traitement direct. Ce travail est confié à des techniciens titulaires du **Certibiocide**.' },
      { t: 'Refermer, vérifier, garantir', x: 'Quand l’appât a été emporté, les accès repérés sont colmatés ou vous sont montrés. Le recul se voit en général sous **48 h**, mais l’extinction complète du nid se compte parfois en semaines. Un contrôle est prévu, avec un second passage si besoin, et la prestation reste garantie **un an**. Sur demande, une attestation est rédigée pour votre propriétaire, votre syndic ou un inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Rungis (94150) : cinq situations que nous savons régler',
    cas: [
      { t: 'Des fourmis noires qui montent de la terrasse d’un pavillon', x: 'La file sort d’un joint de dallage, longe le mur et passe sous la baie vitrée du séjour. Quelques points de gel jalonnent son parcours jusqu’au rail de la baie ; le joint du bas de porte est refait, et la jardinière plaquée contre la façade gagne à être reculée.' },
      { t: 'Des fourmis jaune pâle dans un appartement d’immeuble collectif', x: 'Elles apparaissent dans la salle de bains et reviennent après chaque pulvérisation. Le profil évoque la pharaon : traitement au gel seulement. Si d’autres foyers de l’immeuble sont touchés, le syndic ou le bailleur doit faire traiter tous les logements concernés sur la même période.' },
      { t: 'Une piste en cuisine professionnelle, restaurant ou hôtel', x: 'Des ouvrières derrière un plan de travail ou dans une réserve. Nous venons hors service, avec un véhicule sans marquage sur demande, plaçons les appâts loin des denrées et remettons un document à présenter aux inspecteurs (règlement (CE) 852/2004).' },
      { t: 'Poussière de bois sous un linteau, dans le village', x: 'Copeaux au sol, fourmis noires de plus d’un centimètre : une charpentière occupe une pièce gorgée d’eau. Ses galeries sont traitées, puis nous remontons à l’origine de l’humidité (gouttière, fuite, mur qui suinte), sans quoi une nouvelle colonie s’y installerait.' },
      { t: 'Des fourmis dans une maison neuve près de la plaine de Montjean', x: 'Première saison dans le logement, et une file entre déjà par le seuil ou un passage de gaine. Gel sur la piste, repérage des jours laissés par le chantier, puis calfeutrement une fois l’appât rapporté au nid.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Rungis : propriétaire, syndic, bailleur ou locataire, qui règle la facture ?',
    paras: [
      'Avec 65,3 % de propriétaires occupants, Rungis règle vite la question dans bien des foyers. Le propriétaire d’un pavillon commande et paie seul l’intervention, maison et jardin compris. Notre attestation précise quelle fourmi, quelles pièces, quels passages refermés.',
      'La loi du 6 juillet 1989 (article 6), commentée par service-public.fr, exige qu’un logement loué soit **décent**, et donc exempt de nuisibles et de parasites. Une colonie déjà là à l’entrée dans les lieux, ou entretenue par un défaut du bâti (menuiserie pourrie, joint ouvert), relève alors du bailleur. Une invasion apparue plus tard dans votre seule cuisine reste en général à votre charge. Écrivez au bailleur en joignant photos et dates.',
      'En immeuble, plusieurs appartements touchés ou des fourmis issues des parties communes font basculer la commande vers le **syndic** ou le **bailleur** ; la désinsectisation de ces espaces entre ensuite dans les charges que le bailleur peut récupérer. Pour le détail, lisez [notre article sur le partage des frais entre bailleur, locataire et syndic](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour chasser des fourmis d’un appartement rungissois ?', a: 'Comptez **120 € TTC** au minimum en appartement. Maison et terrain, boutique, hôtel, résidence entière : le devis est offert et établi sur photos, avant que nous nous déplacions ([détail des tarifs](/tarifs/fourmis)).' },
    { q: 'Mon pavillon de Rungis a un grand jardin : dois-je faire traiter les fourmilières de la pelouse ?', a: 'Non, aussi longtemps qu’elles restent dans l’herbe : selon l’université du Kentucky, ces colonies remuent la terre et décomposent les déchets végétaux. Nous intervenons quand une file gagne la cuisine, la véranda ou le cellier ; le gel est alors posé sur son passage et le seuil est refermé.' },
    { q: 'J’habite une maison ancienne en pierre dans le vieux village : par où entrent les fourmis ?', a: 'Par les joints de moellons creusés, les seuils usés, les appuis de fenêtre et les passages de canalisations. Dans ce bâti, nous vérifions aussi les bois anciens : une poutre ou un plancher qui a pris l’eau peut abriter une charpentière, laquelle dédaigne tout bois resté sec.' },
    { q: 'Nouveaux arrivants à Montjean, nous voyons déjà des fourmis : pourquoi ?', a: 'Autour d’un chantier, la terre a été remuée, le gazon est jeune et les colonies cherchent de nouvelles places. Pour la colonie, une photo nous suffit pour choisir le gel, puis nous fermons les entrées repérées.' },
    { q: 'Je tiens un restaurant dans la zone d’activités de Rungis : intervenez-vous en dehors du service ?', a: 'Oui : tôt le matin, une fois le rideau baissé ou le jour de fermeture, en véhicule banalisé si besoin. Les appâts restent loin des denrées, et vous recevez une attestation : tout exploitant alimentaire doit prévenir les nuisibles au titre du règlement (CE) 852/2004.' },
    { q: 'Des clients signalent des petites fourmis jaunes dans un hôtel proche d’Orly : que faire ?', a: 'Ne pulvérisez rien. Des fourmis minuscules et jaune pâle dans un bâtiment chauffé font penser à la pharaon, qui vit dans les cloisons et les gaines et passe d’une chambre à l’autre. Envoyez-nous une photo : le traitement se fait au gel, chambre par chambre, hors des heures de présence des clients.' },
    { q: 'Je vis dans un immeuble des années 1960 à Rungis : pourquoi mes voisins ont-ils aussi des fourmis ?', a: 'Une colonie logée dans un bâtiment chauffé voyage par les gaines et les vides techniques, sans se soucier des portes palières. Alertez le syndic ou le bailleur : un traitement limité à votre appartement déplace le problème, une action commune atteint le nid.' },
    { q: 'Les espaces verts de la Colline Cacao envoient-ils des fourmis dans les maisons proches ?', a: 'Elles n’entrent chez vous qu’en trouvant un passage : seuil fendu, soupirail, massif collé au mur. Le parc appartient à la collectivité ; notre action porte sur votre façade et sur la brèche empruntée par la file.' },
    { q: 'Des fourmis dans l’école de mon enfant à Rungis : comment se passe l’intervention ?', a: 'La commune gère deux maternelles et deux élémentaires (Wikipédia) ; c’est elle, ou le gestionnaire du bâtiment, qui commande. Nous choisissons un moment sans élèves (congés scolaires, mercredi), écartons tout aérosol, glissons le gel dans des fentes hors d’atteinte et laissons un compte rendu écrit.' },
    { q: 'Ma pergola en bois perd de la sciure et de grosses fourmis noires y circulent : que faire ?', a: 'Ces deux indices désignent une charpentière logée dans un bois mouillé ou abîmé. Envoyez-nous une photo de la fourmi près d’une règle : nous assurons le traitement des galeries et vous indiquons la pièce à changer ou à mettre au sec.' },
    { q: 'Pourquoi l’insecticide en bombe ne règle-t-il rien ?', a: 'Le jet n’abat que les fourmis atteintes, et le nid, caché, reste intact (université de Californie). Les diffuseurs fumigènes ne pénètrent pas davantage jusqu’aux insectes à l’abri (université du Kentucky). Et le résidu laissé au sol rend ensuite les ouvrières méfiantes envers notre gel.' },
    { q: 'Au bout de combien de temps voit-on l’effet du gel ?', a: 'Un recul apparaît en général dans les **48 h**. L’université de Californie évoque une baisse franche entre le cinquième et le dixième jour, et plusieurs semaines pour en finir avec la colonie.' },
    { q: 'Quelles précautions prendre pendant que l’appât agit ?', a: 'Laisser les gouttes en place, ne pas laver la piste, ne rien pulvériser. Mettre sucre, miel, gâteaux et croquettes sous clé dans des boîtes fermées : rien ne doit concurrencer le gel.' },
    { q: 'J’ai un chat et un jeune enfant : le gel pose-t-il un problème ?', a: 'Les quantités sont minimes et placées hors de portée : fentes, dessous d’appareils, arrière de meubles. Prévenez-nous au moment du rendez-vous, nous adaptons les emplacements et vous les montrons avant de partir.' },
    { q: 'Comment savoir si j’ai des fourmis ou de jeunes cafards dans la cuisine ?', a: 'La fourmi a une taille fine, des antennes coudées et avance en file. Le jeune cafard est plus trapu, d’un seul bloc, et fuit vers un recoin dès qu’on allume. Si c’est une blatte, voyez [notre page cafards de Rungis](/cafards/rungis).' },
    { q: 'Les fourmis réapparaissent trois mois plus tard : êtes-vous couverts ?', a: 'Oui, la garantie court sur **un an**. Si l’espèce traitée revient là où nous sommes passés, une nouvelle visite permet de comprendre d’où elle arrive et de prolonger le traitement. Prévenez-nous sans rien pulvériser.' },
    { q: 'Un dimanche soir, une urgence fourmis à Rungis : venez-vous ?', a: 'Oui, nous travaillons sept jours sur sept, en soirée aussi. Une cuisine professionnelle avant un contrôle, une chambre de bébé envahie ou un hôtel avec des plaintes de clients passent en priorité. Un message WhatsApp avec photo, ou un coup de fil au **07 68 07 72 19**, et nous vous rappelons.' },
    { q: 'Faut-il boucher tout de suite le trou par lequel elles arrivent ?', a: 'Non, pas avant que l’appât ait été emporté : privée de son passage, la colonie en ouvrirait un autre, plus difficile à trouver. Une fois la piste remontée, nous calfeutrons seuils, fenêtres et traversées de tuyaux et de câbles, comme le recommande l’université du Kentucky.' },
    { q: 'Intervenez-vous dans les communes autour de Rungis ?', a: 'Oui, dans les trois communes val-de-marnaises qui bordent Rungis : [Thiais](/fourmis/thiais), séparée par la RN 7, [Chevilly-Larue](/fourmis/chevilly-larue), sur la frange nord, et [Fresnes](/fourmis/fresnes), dont la voie des laitières marque la frontière. Les voisines essonniennes, Wissous (derrière le bois de Montjean) et Paray-Vieille-Poste, n’ont pas encore de page fourmis chez nous.' },
    { q: 'Par quel moyen recevoir un prix pour des fourmis à Rungis ?', a: 'Une photo de la fourmi et de son chemin sur WhatsApp, ou un appel au **07 68 07 72 19**. Vous recevez l’espèce probable, une idée de l’ampleur et un tarif écrit, sans frais ni obligation d’accepter.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des fourmis à Rungis (94150) : sept repères avant d’agir',
      points: [
        '**Budget** : un appartement à partir de 120 € TTC, le reste (pavillon, hôtel, restaurant, résidence) sur devis offert ([tarifs](/tarifs/fourmis)).',
        '**Savoir qui l’on combat** : fourmi de jardin, pharaon d’immeuble chauffé, charpentière de bois mouillé ou petite fourmi des dallages.',
        '**Suivre la file** jusqu’à son entrée avant toute pose de produit.',
        '**Viser la reine** grâce à un gel que les ouvrières rapportent au nid : c’est la clé de l’élimination de la colonie.',
        '**Ni aérosol ni fumigène** avant notre passage : le nid n’en souffre pas, et l’appât perd de son attrait.',
        '**Un an de garantie**, avec un document écrit si vous le demandez.',
        '**Sept jours sur sept**, y compris tard le soir, au départ de Saint-Maurice.',
      ],
    },
    barometre: 'Mesures des ouvrières, âge record d’une reine, rythme d’action d’un appât : chaque donnée de cette page renvoie à une source universitaire ou encyclopédique listée plus bas. Pour savoir pourquoi des fourmis s’invitent près de l’évier, lisez [fourmis dans la cuisine : s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    interventionNote: 'Un doute sur l’insecte ? Passez par notre [outil d’identification des nuisibles](/identifier-nuisible), consultez [les fiches des espèces de fourmis](/fourmis) ou voyez notre méthode complète sur la page [traitement contre les fourmis](/services/fourmis).',
    methodes: {
      titre: 'Comment nous traitons les fourmis à Rungis',
      intro: 'Colonne de fourmis noires sortie d’un jardin, pharaon nichée derrière les cloisons d’un immeuble, charpentière dans un linteau humide du village : à chaque espèce sa réponse.',
      items: [
        { t: 'Un gel qui plaît à la colonie', x: 'Une fourmilière réclame tantôt du sucre, tantôt des protéines, suivant l’espèce et le moment de l’année. Le gel retenu répond à cette faim ; posé en gouttelettes, il passe de bouche en bouche jusqu’à la reine.' },
        { t: 'Frapper le nid s’il est à portée', x: 'Sous une dalle de terrasse, dans un bac à fleurs ou dans une boiserie, le nid reçoit un traitement ciblé de notre technicien **Certibiocide** en plus du gel. Chez la charpentière, le produit va droit dans les couloirs qu’elle a creusés.' },
        { t: 'Le calfeutrement des entrées', x: 'Seuils, bas de baies vitrées, passages de tuyaux et de câbles : une fois la file remontée, chaque accès est refermé, selon la méthode décrite par l’université du Kentucky.' },
        { t: 'Le bois sec et la façade dégagée', x: 'Nous signalons gouttières percées, fuites et massifs collés aux murs : sans bois humide ni passerelle végétale, les fourmis ont moins de raisons d’entrer, souligne l’université de Californie.' },
        { t: 'Ce que nous refusons de faire', x: 'Arroser les pistes d’insecticide alors que l’appât travaille, ou lancer un diffuseur fumigène : l’effet paraît immédiat, mais la colonie survit et se disperse.' },
      ],
    },
    pourquoi: {
      titre: 'Rungis : pourquoi confier vos fourmis à notre société de désinsectisation, en six arguments',
      items: [
        { t: 'Le tarif annoncé d’avance', x: 'Un appartement à partir de 120 € TTC ; pour tout autre lieu, un devis écrit et gratuit sur photo.' },
        { t: 'L’espèce identifiée', x: 'Un gel mal choisi est ignoré : nous commençons toujours par savoir à quelle fourmi nous avons affaire.' },
        { t: 'La colonie entière visée', x: 'Notre objectif est la reine et son nid, pas seulement les ouvrières que vous voyez passer.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels autorisés, utilisés en très petites quantités, là où ni un enfant ni un animal ne peut les atteindre.' },
        { t: 'Des conseils adaptés au bâti', x: 'Maison de pierre, pavillon récent, immeuble collectif : nous vous indiquons quoi reprendre pour fermer la route aux fourmis.' },
        { t: 'Une équipe disponible chaque jour', x: 'Depuis Saint-Maurice, nous revenons contrôler à Rungis, du village à la plaine de Montjean.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Rungis : bons réflexes et faux pas',
      faire: [
        'Enfermer **sucre, confiture, biscuits et céréales** dans des bocaux qui ferment bien.',
        'Ramasser la gamelle de **croquettes** une fois que l’animal a mangé.',
        'Observer le **parcours** des ouvrières et le point où elles s’engouffrent.',
        'Prendre une **photo** de près d’une fourmi à côté d’une pièce.',
        'Noter si vous voyez des **ailés** ou de la **sciure**.',
      ],
      eviter: [
        'Asperger la colonne avec un **aérosol** du commerce.',
        'Laisser un **fumigène** se vider dans la pièce.',
        'Récurer le passage au **vinaigre** ou à la Javel la veille de notre venue.',
        'Disperser plusieurs **appâts du commerce** dans la cuisine.',
        'Colmater le **trou** d’arrivée avant que notre technicien ne l’ait repéré.',
      ],
      note: 'Des ailés sortent d’une plinthe au printemps ? Notre dossier sur [les fourmis volantes à l’intérieur](/blog/fourmis-volantes-maison) vous aide à savoir si la colonie vit chez vous.',
    },
    tarifsIntro: 'À Rungis, le montant varie selon la fourmi en cause, le nombre de pièces et ce qu’il faut inclure : jardin, terrasse, local professionnel ou parties communes. Vos photos suffisent pour chiffrer, sans visite préalable.',
    garantie: {
      titre: 'Des fourmis reviennent à Rungis ? Ce que couvre notre garantie d’un an',
      paras: [
        'Quand des fourmis reparaissent, l’explication est en général simple : une autre colonie arrivée par un nouvel accès (jardinière, logement voisin, gaine), une poutre que l’eau n’a pas quittée pour la charpentière, ou un spray qui a décimé les porteuses avant leur retour au nid.',
        'Pendant **un an**, si la même espèce revient dans les pièces traitées, nous repassons pour constater et compléter le traitement. Si les fourmis arrivent des parties communes ou de chez un voisin, le rapport que nous vous laissons appuie votre demande auprès du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Restaurants, hôtels, bureaux et écoles de Rungis : organiser la lutte contre les fourmis',
      intro: 'Sur une commune où l’activité économique occupe une large part du territoire, les fourmis concernent aussi les professionnels. Nous adaptons l’intervention au lieu et laissons une trace écrite à chaque passage.',
      items: [
        { t: 'Commerces et cuisines', x: 'Intervention en dehors des heures de service, gel posé loin de toute denrée, et une attestation à présenter lors des inspections liées au règlement (CE) 852/2004.' },
        { t: 'Hôtels', x: 'Traitement chambre par chambre en l’absence des clients, gel adapté à la pharaon si elle est identifiée, véhicule banalisé sur demande.' },
        { t: 'Bureaux et sièges', x: 'Locaux chauffés toute l’année, coins café et cuisines d’équipe : identification de l’espèce et pose discrète en dehors des heures de travail.' },
        { t: 'Écoles et équipements', x: 'Passage pendant les congés ou un mercredi, appât glissé hors d’atteinte des élèves, rapport remis au gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des fourmis à Rungis : fermer la porte pour de bon',
      items: [
        { t: 'Joints et seuils', x: 'Refaites les joints fendus des seuils et des carrelages, et rebouchez l’espace autour des canalisations.' },
        { t: 'Pied de façade dégagé', x: 'Éloignez du mur paillage, pots, tas de bois et plantes grimpantes, qui servent de ponts.' },
        { t: 'Bois protégé de l’eau', x: 'Réparez gouttières et fuites, ventilez abris et caves, changez toute planche pourrie : la charpentière ne s’en prend qu’au bois humide ou dégradé.' },
        { t: 'Cuisine sans miettes', x: 'Essuyez les traces sucrées, couvrez les fruits, sortez la poubelle chaque soir.' },
        { t: 'Vigilance au printemps', x: 'Dès les premiers beaux jours, regardez seuils, baies vitrées et appuis de fenêtre.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Rungis (94150) : quand la société de désinsectisation doit venir vite',
      paras: [
        'Une cuisine de restaurant colonisée juste avant une inspection, des clients d’hôtel qui se plaignent, des dizaines d’ailés qui sortent d’une plinthe : ces **urgences** passent devant le reste du planning, y compris un soir ou un dimanche.',
        'Un message WhatsApp avec photo ou un appel au **07 68 07 72 19**, et nous revenons vers vous avec un tarif et une heure de passage. Notre **exterminateur** quitte Saint-Maurice équipé pour chacune des quatre fourmis présentées plus haut.',
      ],
    },
    mairieNote: 'À Rungis, une colonie logée dans les couloirs, caves ou gaines d’une résidence concerne en premier lieu le syndic ou le bailleur, qu’il faut saisir par écrit. Faute de suite donnée, et si l’hygiène de la résidence s’en ressent, la mairie peut être alertée.',
  },
}

export default fiche
