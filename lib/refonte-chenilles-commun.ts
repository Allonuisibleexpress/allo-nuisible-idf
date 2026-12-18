// Sources, aides et photos communes aux pages « Chenilles processionnaires à [ville] » refondues (18/12/2026, demande de
// l'utilisateur : texte trop commun entre les pages chenilles). Même modèle que les pages cafards refondues (type RefontePun).
// Une ville = un fichier lib/refonte-chenilles-villes/<slug>.ts. Faits autorisés : maquettes/outils/refonte-familles/faits-chenilles.md.
// Chaque chiffre ci-dessous a été lu sur la page citée le 18/12/2026. Légifrance bloque la lecture automatique : le décret
// n° 2022-686 et les articles du code de la santé publique ne sont cités que d'après les pages officielles ci-dessous.
// Le Bacillus thuringiensis (produit phytosanitaire, Certiphyto) n'est PAS proposé par l'entreprise : à citer seulement
// comme méthode existante, jamais comme une prestation.
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export { W, geo, wiki, photoVille, LOI_89_CAF as LOI_89, CHARGES_F947 } from '@/lib/refonte-cafards-commun'
import { W } from '@/lib/refonte-cafards-commun'

// ── Sources communes ──
// Processionnaire du pin : papillon de 35 à 40 mm d'envergure ; chenille de quelques millimètres à 40 mm (stades 4 et 5),
// brun noirâtre avec des taches rougeâtres ; vol des papillons entre juin et septembre selon le climat ; œufs en paquets de
// 150 à 220 ; éclosion 30 à 45 jours après la ponte ; cinq mues ; nid d'hiver construit dès les premiers froids de novembre ;
// descente en procession et enfouissement au printemps (mars-avril) ; poils urticants au 3e stade, un mois et demi après
// l'éclosion ; nid dangereux même vide ; chien : atteinte de la langue pouvant aller jusqu'à la nécrose, ne pas frotter ;
// échenillage après une nuit fraîche ; collerette autour du tronc reliée à un sac de terre ; pièges à phéromones contre les
// papillons mâles ; mésanges charbonnières (chenilles des stades L4-L5), un nichoir tous les 30 m dans une expérience belge ;
// gîtes à chauves-souris ; Bacillus thuringiensis var. kurstaki contre les jeunes chenilles ; progression vers le nord depuis
// les années soixante, notamment en Île-de-France en 2010 ; dispersion jusqu'à 5 à 6 km ; classée nuisible à la santé humaine
// en avril 2022 ; 18 mai : journée des chenilles processionnaires ; hôtes : pins noir d'Autriche, laricio, sylvestre,
// maritime, d'Alep, parasol, cèdre de l'Himalaya.
export const WIKI_PIN: Source = { label: 'Wikipédia, Processionnaire du pin (Thaumetopoea pityocampa)', url: 'https://fr.wikipedia.org/wiki/Processionnaire_du_pin' }
// Processionnaire du chêne : chenille de 25 à 35 mm au dernier stade, gris argenté ; poils microscopiques d'environ
// 200 microns en touffes urticantes ; nid collectif de centaines de chenilles ; se nourrit exclusivement de chênes ; plaques
// sur les grosses branches charpentières et le tronc ; œufs pondus en juillet, éclosion au printemps suivant ; nymphose dans
// le nid en juin, papillon le mois suivant (vol en juillet-août au nord de l'aire) ; poils portés par l'air sur plusieurs
// dizaines à centaines de mètres ; pullulations pendant 4 ou 5 années de suite ; retrait manuel avec masque, tenue de
// protection et lunettes étanches ; Bacillus thuringiensis var. kurstaki.
export const WIKI_CHENE: Source = { label: 'Wikipédia, Processionnaire du chêne (Thaumetopoea processionea)', url: 'https://fr.wikipedia.org/wiki/Processionnaire_du_ch%C3%AAne' }
// ARS Île-de-France (page du 10/11/2026) : pin noir, sylvestre, maritime, parfois cèdre ; nids de soie blanche au bout des
// branches exposées au soleil ; chêne : nids plaqués contre le tronc ou les grosses branches ; période urticante de janvier à
// mai (pin) et d'avril à juillet (chêne) ; poils du 3e au 5e stade, présents dans les cocons, les nids et les sites
// d'enfouissement, irritants plusieurs années, nids vides compris ; peau, yeux, voies respiratoires ; animaux : langue,
// muqueuses, nécrose ; 15 ou 112 en cas d'urgence vitale, centre antipoison ou médecin sinon ; douche et vêtements changés ;
// vétérinaire en urgence ; espèces indigènes : l'objectif est de réduire le risque, pas d'éliminer l'espèce ; espace public :
// agents communaux formés ; propriété privée : entreprise spécialisée ; le maire applique la réglementation (article
// R. 1338-8 du code de la santé publique) ; référents possibles (commune, EPCI, EPT) ; signalement sur chenille-risque.info.
export const ARS_IDF: Source = { label: 'Agence régionale de santé Île-de-France, processionnaires du pin et du chêne : pourquoi ces chenilles sont dangereuses', url: 'https://www.iledefrance.ars.sante.fr/processionnaires-du-pin-et-du-chene-pourquoi-les-chenilles-urticantes-sont-elles-dangereuses-pour' }
// Dépliant ARS Île-de-France : chenille de quelques mm à 40 mm (pin) ou 50 mm (chêne) ; pin brunâtre à taches rougeâtres,
// chêne jaunâtre avec une ligne foncée sur le dos ; activité d'avril à juillet sur les chênes, de janvier à mai sur les pins ;
// soies invisibles à l'œil nu, qui persistent dans les cocons et les nids ; chiens, chats, chevaux ; centre antipoison
// 01 40 05 48 48 ; animal : gants et vétérinaire, centres antipoison vétérinaires 04 78 87 10 40 et 02 40 68 77 40
// (7 jours sur 7, de 8 h 30 à minuit) ; « de janvier à juillet, restons vigilants ».
export const ARS_IDF_DEPLIANT: Source = { label: 'Agence régionale de santé Île-de-France, dépliant « Chenilles processionnaires du chêne et du pin » (2025)', url: 'https://www.iledefrance.ars.sante.fr/media/158125/download' }
// Santé.fr, page de l'ARS Centre-Val de Loire (03/06/2026) : 40 mm au plus (pin), 50 mm (chêne) ; 5 stades ; soies dès le
// 3e stade, pouvoir urticant pouvant durer plusieurs années (pin) ; peau : réaction dans les 8 heures ; yeux : 1 à 4 heures ;
// ingestion : hypersalivation, vomissements ; effets possibles sans contact direct (vent) ; décret n° 2022-686 du 25 avril 2022 ;
// code de la santé publique, articles L. 1338-1 à L. 1338-5 et D. 1338-1 à R. 1338-10 ; article R. 1338-4 : le préfet fixe
// par arrêté les mesures de prévention ou de lutte ; loi du 26 janvier 2016, article 57 ; 15, 112 ou 114 ; douche, cheveux
// compris, vêtements lavés ; signalement : signalement-chenilles-processionnaires.atlasante.fr ou application « Signalement
// chenilles » ; recours à des professionnels certifiés fortement recommandé.
export const SANTE_FR: Source = { label: 'Santé.fr (ARS Centre-Val de Loire), chenilles processionnaires : gare aux poils urticants', url: 'https://www.sante.fr/chenilles-processionnaires-gare-aux-poils-urticants-1' }
// ARS Auvergne-Rhône-Alpes (26/06/2026) : des centaines de milliers de poils par chenille ; pouvoir urticant jusqu'à plusieurs
// mois après le départ des chenilles ; ponte de juin à septembre, éclosion 5 à 6 semaines après ; chenilles du pin au sol
// entre février et avril pour s'enterrer ; celles du chêne ne descendent pas au sol ; peau : éruption en une à douze heures,
// symptômes jusqu'à 10 à 18 jours ; yeux : 1 à 4 heures ; ne pas balayer, tondre ni déplacer une procession ; vêtements lavés
// au-dessus de 60 °C ; ruban adhésif pour retirer les poils de la peau ; pièges à phéromones autour des arbres en août ; lutte
// mécanique (pièges sur les troncs), nichoirs à mésanges, Bacillus thuringiensis avant les processions ; observatoire national
// depuis juin 2021.
export const ARS_ARA: Source = { label: 'Agence régionale de santé Auvergne-Rhône-Alpes, chenilles processionnaires : risques et protection', url: 'https://www.auvergne-rhone-alpes.ars.sante.fr/chenilles-processionnaires-chene-ou-pin-risques-et-comment-se-proteger' }
// Ministère de l'Agriculture, Département de la santé des forêts (mai 2011) : papillons de fin juin à mi-août ; femelles
// capables de parcourir quelques kilomètres ; préférence pour les pins noirs, puis maritime, sylvestre, d'Alep, enfin cèdres ;
// processionnaires concentrées sur les lisières et les arbres isolés ; développement larvaire de 4 à 8 mois en 5 stades ;
// poils dès le 3e stade, portés par le vent ; éclosion de fin juillet à fin septembre, colonies de 200 individus en moyenne ;
// nid définitif dès les premiers froids, exposé au soleil ; procession à la fin du 5e stade, en mars-avril en général,
// enfouissement à quelques centimètres ; repos prolongé d'un an possible ; une défoliation même totale ne tue pas l'arbre ;
// pics de 1 à 3 ans séparés de 5 à 8 ans ; lutte mécanique : détruire les nids dès qu'ils sont visibles, avant les
// processions, sur des arbres petits ou accessibles, en se protégeant ; la lutte n'empêche pas une nouvelle pullulation.
export const DSF_PIN: Source = { label: 'Ministère de l’Agriculture, Département de la santé des forêts : la processionnaire du pin (fiche, mai 2011)', url: 'https://agriculture.gouv.fr/sites/minagri/files/documents/pdf/processionnaire_du_pin_V2011.pdf' }
// Ville de Paris (18/04/2025) : décret n° 2022-686 (avril 2022) ; chenilles de 2 à 4 cm ; pin : pins sylvestres et noirs,
// parfois cèdres de l'Atlas ; chêne : chênes à feuilles caduques ; à Paris, processionnaire du pin dans les bois de Boulogne et
// de Vincennes, les cimetières extra-muros et tous les arrondissements à des degrés variables ; processionnaire du chêne
// seulement dans les deux bois ; processions du pin de la fin de l'hiver jusqu'à fin avril ou début mai ; chêne : processions
// entre mai et mi-juillet, rares au sol, risque par le vent et les nids ; chaque hiver : échenillage et pièges à gouttière
// sur les troncs ; pin planté seulement si l'exposition du public est faible ; nichoirs à mésanges (Pré Catelan, Bagatelle),
// une mésange peut manger jusqu'à 500 chenilles par jour ; nids du chêne détruits en fin de printemps ou début d'été.
export const PARIS_CHENILLES: Source = { label: 'Ville de Paris, attention aux chenilles processionnaires dans les jardins et les bois', url: 'https://www.paris.fr/pages/attention-aux-chenilles-processionnaires-dans-les-jardins-et-les-bois-26442' }
// Sénat, réponse du ministère de la Santé publiée le 11/05/2023 : le décret n° 2022-686 du 25 avril 2022 ajoute les deux
// espèces à la liste des espèces nuisibles à la santé humaine (article D. 1338-1) ; le préfet fixe les modalités par arrêté ;
// prévention : surveillance, signalement, information, colliers d'interception autour des pins, nichoirs à mésanges ;
// destruction imposable en cas d'impact sanitaire manifeste (cour d'école, parc municipal) ; fermeture temporaire possible de
// lieux fortement infestés.
export const SENAT_DECRET: Source = { label: 'Sénat, question écrite n° 01554 et réponse du ministère de la Santé (JO Sénat, 11/05/2023)', url: 'https://www.senat.fr/questions/base/2022/qSEQ220701554.html' }
// Arrêté préfectoral des Yvelines SIDPC n° 2026-044 du 29 mai 2026 (vise le décret n° 2022-686 et les articles L. 1338-1 à 5
// et D. 1338-1 à 10 du code de la santé publique) : prolifération exceptionnelle de processionnaires du chêne dans le massif
// de Rambouillet ; une partie de la forêt fermée au public jusqu'au 1er juin 2026 inclus (Rambouillet, Vieille-Église-en-
// Yvelines, Sonchamp, Clairefontaine-en-Yvelines, La Celle-les-Bordes, Le Perray-en-Yvelines, Les Bréviaires) ; consignes :
// ne pas toucher chenilles, nids ou cocons même morts, chiens en laisse ; signes chez l'animal : salivation, gonflement,
// difficultés respiratoires, atteinte de la langue ou des yeux.
export const PREF78_RAMBOUILLET: Source = { label: 'Préfecture des Yvelines, arrêté SIDPC n° 2026-044 du 29 mai 2026 (forêt de Rambouillet, processionnaire du chêne)', url: 'https://rambouillet.fr/app/uploads/1/2026/02/ARRETE-PREFECTORAL-SIDPC-n%C2%B02026-044_chenilles_260530_072511.pdf' }
// Arrêté municipal de Fresnes (94) n° 2026-206 du 30 juin 2026 : propriétaires, copropriétaires, syndics, bailleurs,
// gestionnaires, exploitants et occupants tenus d'une surveillance régulière ; en cas d'infestation à risque, au propriétaire
// ou au responsable de faire procéder à un traitement adapté par une entreprise spécialisée ; mise en demeure possible par
// le maire. Exemple de texte local du Val-de-Marne : à citer sur la page de Fresnes ou comme exemple nommé.
export const FRESNES_ARRETE: Source = { label: 'Ville de Fresnes, arrêté n° 2026-206 du 30 juin 2026 relatif aux chenilles processionnaires', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-206-arrete-relatif-a-la-prevention-des-risques-lies-a-la-presence-de-chenilles-processionnaires-sur-le-territoire-de-la-commune-de-fresnes.pdf' }
// IGN, BD Forêt V2 : surfaces de forêt de pins par commune déjà affichées sur le site (DONNEES_LOCALES[slug].pinsHa,
// classement maquettes/villes-pins-ile-de-france.csv, couche LANDCOVER.FORESTINVENTORY.V2:formation_vegetale).
export const IGN_BDFORET: Source = { label: 'IGN, BD Forêt V2 (formations végétales) : surface de forêt de pins par commune', url: 'https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-FORET' }

// ── Photos (Wikimedia Commons, déjà publiées sur le site, crédits vérifiés le 18/12/2026) : { ...PH_PROCESSION, legende: '…' } ──
export const PH_PROCESSION: PhotoVille = { src: '/identifier/thaumetopoea.jpg', alt: 'Procession de chenilles processionnaires du pin en file indienne sur le sol', legende: '', credit: 'Tuscia', licence: 'CC BY-SA 4.0', page: W + 'Thaumetopoea_Pityocampa_-_Procession.jpg' }
export const PH_NID_PIN: PhotoVille = { src: '/blog/nid-processionnaire-pin-branche.jpg', alt: 'Nid d’hiver de processionnaires du pin, boule de soie blanche au bout d’une branche de pin', legende: '', credit: 'Tylwyth Eldar', licence: 'CC BY-SA 4.0', page: W + 'Processionnaire_du_pin_et_nid_01.jpg' }
export const PH_CHENE_NID: PhotoVille = { src: '/blog/processionnaire-chene-chenilles-sur-nid.jpg', alt: 'Chenilles de processionnaire du chêne regroupées sur leur nid de soie plaqué contre l’écorce', legende: '', credit: 'G.Hagedorn', licence: 'CC BY-SA 3.0', page: W + 'Thaumetopoea_processionea_in_und_auf_Nest_DSC08400_G._Hagedorn.jpg' }
export const PH_CHENE_TRONC: PhotoVille = { src: '/blog/processionnaire-chene-procession-tronc.jpg', alt: 'Procession de chenilles processionnaires du chêne en rangs serrés sur l’écorce d’un tronc', legende: '', credit: 'Luc hoogenstein', licence: 'CC BY-SA 4.0', page: W + 'Thaumetopoea_processionea,_Eikenprocessierups,_Oak_Processionary_03.jpg' }
