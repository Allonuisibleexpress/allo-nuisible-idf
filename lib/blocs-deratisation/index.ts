// Fichier créé par maquettes/outils/derat-blocs/index.py : ne pas modifier à la main.
import type { BlocsDerat } from './types'
import b_ablon_sur_seine from './ablon-sur-seine.json'
import b_acheres from './acheres.json'
import b_alfortville from './alfortville.json'
import b_antony from './antony.json'
import b_arcueil from './arcueil.json'
import b_argenteuil from './argenteuil.json'
import b_asnieres_sur_seine from './asnieres-sur-seine.json'
import b_athis_mons from './athis-mons.json'
import b_aubervilliers from './aubervilliers.json'
import b_aulnay_sous_bois from './aulnay-sous-bois.json'
import b_avon from './avon.json'
import b_bagneux from './bagneux.json'
import b_bagnolet from './bagnolet.json'
import b_bezons from './bezons.json'
import b_bobigny from './bobigny.json'
import b_bois_d_arcy from './bois-d-arcy.json'
import b_boissy_saint_leger from './boissy-saint-leger.json'
import b_bondy from './bondy.json'
import b_bonneuil_sur_marne from './bonneuil-sur-marne.json'
import b_boulogne_billancourt from './boulogne-billancourt.json'
import b_bourg_la_reine from './bourg-la-reine.json'
import b_brie_comte_robert from './brie-comte-robert.json'
import b_bry_sur_marne from './bry-sur-marne.json'
import b_bussy_saint_georges from './bussy-saint-georges.json'
import b_cachan from './cachan.json'
import b_carrieres_sous_poissy from './carrieres-sous-poissy.json'
import b_cergy from './cergy.json'
import b_champigny_sur_marne from './champigny-sur-marne.json'
import b_champs_sur_marne from './champs-sur-marne.json'
import b_charenton_le_pont from './charenton-le-pont.json'
import b_chatenay_malabry from './chatenay-malabry.json'
import b_chatillon from './chatillon.json'
import b_chatou from './chatou.json'
import b_chelles from './chelles.json'
import b_chennevieres_sur_marne from './chennevieres-sur-marne.json'
import b_chevilly_larue from './chevilly-larue.json'
import b_choisy_le_roi from './choisy-le-roi.json'
import b_clamart from './clamart.json'
import b_claye_souilly from './claye-souilly.json'
import b_clichy from './clichy.json'
import b_clichy_sous_bois from './clichy-sous-bois.json'
import b_colombes from './colombes.json'
import b_combs_la_ville from './combs-la-ville.json'
import b_conflans_sainte_honorine from './conflans-sainte-honorine.json'
import b_corbeil_essonnes from './corbeil-essonnes.json'
import b_cormeilles_en_parisis from './cormeilles-en-parisis.json'
import b_coubron from './coubron.json'
import b_coulommiers from './coulommiers.json'
import b_courbevoie from './courbevoie.json'
import b_creteil from './creteil.json'
import b_dammarie_les_lys from './dammarie-les-lys.json'
import b_deuil_la_barre from './deuil-la-barre.json'
import b_domont from './domont.json'
import b_drancy from './drancy.json'
import b_dugny from './dugny.json'
import b_eaubonne from './eaubonne.json'
import b_elancourt from './elancourt.json'
import b_epinay_sur_seine from './epinay-sur-seine.json'
import b_eragny_sur_oise from './eragny-sur-oise.json'
import b_ermont from './ermont.json'
import b_essonne from './essonne.json'
import b_evry_courcouronnes from './evry-courcouronnes.json'
import b_fontainebleau from './fontainebleau.json'
import b_fontenay_aux_roses from './fontenay-aux-roses.json'
import b_fontenay_sous_bois from './fontenay-sous-bois.json'
import b_franconville from './franconville.json'
import b_fresnes from './fresnes.json'
import b_gagny from './gagny.json'
import b_garges_les_gonesse from './garges-les-gonesse.json'
import b_gennevilliers from './gennevilliers.json'
import b_gentilly from './gentilly.json'
import b_gif_sur_yvette from './gif-sur-yvette.json'
import b_gonesse from './gonesse.json'
import b_gournay_sur_marne from './gournay-sur-marne.json'
import b_goussainville from './goussainville.json'
import b_guyancourt from './guyancourt.json'
import b_hauts_de_seine from './hauts-de-seine.json'
import b_herblay_sur_seine from './herblay-sur-seine.json'
import b_houilles from './houilles.json'
import b_issy_les_moulineaux from './issy-les-moulineaux.json'
import b_ivry_sur_seine from './ivry-sur-seine.json'
import b_joinville_le_pont from './joinville-le-pont.json'
import b_jouy_le_moutier from './jouy-le-moutier.json'
import b_l_hay_les_roses from './l-hay-les-roses.json'
import b_l_ile_saint_denis from './l-ile-saint-denis.json'
import b_la_celle_saint_cloud from './la-celle-saint-cloud.json'
import b_la_courneuve from './la-courneuve.json'
import b_la_defense from './la-defense.json'
import b_la_garenne_colombes from './la-garenne-colombes.json'
import b_la_queue_en_brie from './la-queue-en-brie.json'
import b_lagny_sur_marne from './lagny-sur-marne.json'
import b_le_blanc_mesnil from './le-blanc-mesnil.json'
import b_le_bourget from './le-bourget.json'
import b_le_chesnay_rocquencourt from './le-chesnay-rocquencourt.json'
import b_le_kremlin_bicetre from './le-kremlin-bicetre.json'
import b_le_mee_sur_seine from './le-mee-sur-seine.json'
import b_le_perreux_sur_marne from './le-perreux-sur-marne.json'
import b_le_plessis_trevise from './le-plessis-trevise.json'
import b_le_pre_saint_gervais from './le-pre-saint-gervais.json'
import b_le_raincy from './le-raincy.json'
import b_le_vesinet from './le-vesinet.json'
import b_les_clayes_sous_bois from './les-clayes-sous-bois.json'
import b_les_lilas from './les-lilas.json'
import b_les_mureaux from './les-mureaux.json'
import b_les_pavillons_sous_bois from './les-pavillons-sous-bois.json'
import b_levallois_perret from './levallois-perret.json'
import b_lieusaint from './lieusaint.json'
import b_limay from './limay.json'
import b_limeil_brevannes from './limeil-brevannes.json'
import b_livry_gargan from './livry-gargan.json'
import b_lognes from './lognes.json'
import b_maisons_alfort from './maisons-alfort.json'
import b_maisons_laffitte from './maisons-laffitte.json'
import b_malakoff from './malakoff.json'
import b_mandres_les_roses from './mandres-les-roses.json'
import b_mantes_la_jolie from './mantes-la-jolie.json'
import b_mantes_la_ville from './mantes-la-ville.json'
import b_marly_le_roi from './marly-le-roi.json'
import b_marolles_en_brie from './marolles-en-brie.json'
import b_massy from './massy.json'
import b_maurepas from './maurepas.json'
import b_meaux from './meaux.json'
import b_melun from './melun.json'
import b_meudon from './meudon.json'
import b_mitry_mory from './mitry-mory.json'
import b_moissy_cramayel from './moissy-cramayel.json'
import b_montereau_fault_yonne from './montereau-fault-yonne.json'
import b_montevrain from './montevrain.json'
import b_montfermeil from './montfermeil.json'
import b_montigny_le_bretonneux from './montigny-le-bretonneux.json'
import b_montigny_les_cormeilles from './montigny-les-cormeilles.json'
import b_montmagny from './montmagny.json'
import b_montmorency from './montmorency.json'
import b_montreuil from './montreuil.json'
import b_montrouge from './montrouge.json'
import b_nanterre from './nanterre.json'
import b_nemours from './nemours.json'
import b_neuilly_plaisance from './neuilly-plaisance.json'
import b_neuilly_sur_marne from './neuilly-sur-marne.json'
import b_neuilly_sur_seine from './neuilly-sur-seine.json'
import b_nogent_sur_marne from './nogent-sur-marne.json'
import b_noiseau from './noiseau.json'
import b_noisiel from './noisiel.json'
import b_noisy_le_grand from './noisy-le-grand.json'
import b_noisy_le_sec from './noisy-le-sec.json'
import b_orly from './orly.json'
import b_ormesson_sur_marne from './ormesson-sur-marne.json'
import b_osny from './osny.json'
import b_ozoir_la_ferriere from './ozoir-la-ferriere.json'
import b_palaiseau from './palaiseau.json'
import b_pantin from './pantin.json'
import b_paray_vieille_poste from './paray-vieille-poste.json'
import b_paris from './paris.json'
import b_paris_1 from './paris-1.json'
import b_paris_10 from './paris-10.json'
import b_paris_11 from './paris-11.json'
import b_paris_12 from './paris-12.json'
import b_paris_13 from './paris-13.json'
import b_paris_14 from './paris-14.json'
import b_paris_15 from './paris-15.json'
import b_paris_16 from './paris-16.json'
import b_paris_17 from './paris-17.json'
import b_paris_18 from './paris-18.json'
import b_paris_19 from './paris-19.json'
import b_paris_2 from './paris-2.json'
import b_paris_20 from './paris-20.json'
import b_paris_3 from './paris-3.json'
import b_paris_4 from './paris-4.json'
import b_paris_5 from './paris-5.json'
import b_paris_6 from './paris-6.json'
import b_paris_7 from './paris-7.json'
import b_paris_8 from './paris-8.json'
import b_paris_9 from './paris-9.json'
import b_perigny from './perigny.json'
import b_plaisir from './plaisir.json'
import b_poissy from './poissy.json'
import b_pontault_combault from './pontault-combault.json'
import b_pontoise from './pontoise.json'
import b_puteaux from './puteaux.json'
import b_rambouillet from './rambouillet.json'
import b_ris_orangis from './ris-orangis.json'
import b_roissy_en_brie from './roissy-en-brie.json'
import b_romainville from './romainville.json'
import b_rosny_sous_bois from './rosny-sous-bois.json'
import b_rueil_malmaison from './rueil-malmaison.json'
import b_rungis from './rungis.json'
import b_saint_brice_sous_foret from './saint-brice-sous-foret.json'
import b_saint_cyr_l_ecole from './saint-cyr-l-ecole.json'
import b_saint_denis from './saint-denis.json'
import b_saint_fargeau_ponthierry from './saint-fargeau-ponthierry.json'
import b_saint_germain_en_laye from './saint-germain-en-laye.json'
import b_saint_gratien from './saint-gratien.json'
import b_saint_leu_la_foret from './saint-leu-la-foret.json'
import b_saint_mande from './saint-mande.json'
import b_saint_maur_des_fosses from './saint-maur-des-fosses.json'
import b_saint_maurice from './saint-maurice.json'
import b_saint_ouen_l_aumone from './saint-ouen-l-aumone.json'
import b_saint_ouen_sur_seine from './saint-ouen-sur-seine.json'
import b_sainte_genevieve_des_bois from './sainte-genevieve-des-bois.json'
import b_sannois from './sannois.json'
import b_santeny from './santeny.json'
import b_sarcelles from './sarcelles.json'
import b_sartrouville from './sartrouville.json'
import b_savigny_le_temple from './savigny-le-temple.json'
import b_savigny_sur_orge from './savigny-sur-orge.json'
import b_sceaux from './sceaux.json'
import b_seine_et_marne from './seine-et-marne.json'
import b_seine_saint_denis from './seine-saint-denis.json'
import b_sevran from './sevran.json'
import b_soisy_sous_montmorency from './soisy-sous-montmorency.json'
import b_stains from './stains.json'
import b_sucy_en_brie from './sucy-en-brie.json'
import b_suresnes from './suresnes.json'
import b_taverny from './taverny.json'
import b_thiais from './thiais.json'
import b_torcy from './torcy.json'
import b_trappes from './trappes.json'
import b_tremblay_en_france from './tremblay-en-france.json'
import b_vaires_sur_marne from './vaires-sur-marne.json'
import b_val_d_oise from './val-d-oise.json'
import b_val_de_marne from './val-de-marne.json'
import b_valenton from './valenton.json'
import b_vanves from './vanves.json'
import b_vaujours from './vaujours.json'
import b_vaureal from './vaureal.json'
import b_velizy_villacoublay from './velizy-villacoublay.json'
import b_verneuil_sur_seine from './verneuil-sur-seine.json'
import b_versailles from './versailles.json'
import b_vigneux_sur_seine from './vigneux-sur-seine.json'
import b_villecresnes from './villecresnes.json'
import b_villejuif from './villejuif.json'
import b_villemomble from './villemomble.json'
import b_villeneuve_le_roi from './villeneuve-le-roi.json'
import b_villeneuve_saint_georges from './villeneuve-saint-georges.json'
import b_villeparisis from './villeparisis.json'
import b_villepinte from './villepinte.json'
import b_villetaneuse from './villetaneuse.json'
import b_villiers_le_bel from './villiers-le-bel.json'
import b_villiers_sur_marne from './villiers-sur-marne.json'
import b_vincennes from './vincennes.json'
import b_viroflay from './viroflay.json'
import b_viry_chatillon from './viry-chatillon.json'
import b_vitry_sur_seine from './vitry-sur-seine.json'
import b_wissous from './wissous.json'
import b_yvelines from './yvelines.json'

export const BLOCS_DERATISATION = {
  'ablon-sur-seine': b_ablon_sur_seine,
  'acheres': b_acheres,
  'alfortville': b_alfortville,
  'antony': b_antony,
  'arcueil': b_arcueil,
  'argenteuil': b_argenteuil,
  'asnieres-sur-seine': b_asnieres_sur_seine,
  'athis-mons': b_athis_mons,
  'aubervilliers': b_aubervilliers,
  'aulnay-sous-bois': b_aulnay_sous_bois,
  'avon': b_avon,
  'bagneux': b_bagneux,
  'bagnolet': b_bagnolet,
  'bezons': b_bezons,
  'bobigny': b_bobigny,
  'bois-d-arcy': b_bois_d_arcy,
  'boissy-saint-leger': b_boissy_saint_leger,
  'bondy': b_bondy,
  'bonneuil-sur-marne': b_bonneuil_sur_marne,
  'boulogne-billancourt': b_boulogne_billancourt,
  'bourg-la-reine': b_bourg_la_reine,
  'brie-comte-robert': b_brie_comte_robert,
  'bry-sur-marne': b_bry_sur_marne,
  'bussy-saint-georges': b_bussy_saint_georges,
  'cachan': b_cachan,
  'carrieres-sous-poissy': b_carrieres_sous_poissy,
  'cergy': b_cergy,
  'champigny-sur-marne': b_champigny_sur_marne,
  'champs-sur-marne': b_champs_sur_marne,
  'charenton-le-pont': b_charenton_le_pont,
  'chatenay-malabry': b_chatenay_malabry,
  'chatillon': b_chatillon,
  'chatou': b_chatou,
  'chelles': b_chelles,
  'chennevieres-sur-marne': b_chennevieres_sur_marne,
  'chevilly-larue': b_chevilly_larue,
  'choisy-le-roi': b_choisy_le_roi,
  'clamart': b_clamart,
  'claye-souilly': b_claye_souilly,
  'clichy': b_clichy,
  'clichy-sous-bois': b_clichy_sous_bois,
  'colombes': b_colombes,
  'combs-la-ville': b_combs_la_ville,
  'conflans-sainte-honorine': b_conflans_sainte_honorine,
  'corbeil-essonnes': b_corbeil_essonnes,
  'cormeilles-en-parisis': b_cormeilles_en_parisis,
  'coubron': b_coubron,
  'coulommiers': b_coulommiers,
  'courbevoie': b_courbevoie,
  'creteil': b_creteil,
  'dammarie-les-lys': b_dammarie_les_lys,
  'deuil-la-barre': b_deuil_la_barre,
  'domont': b_domont,
  'drancy': b_drancy,
  'dugny': b_dugny,
  'eaubonne': b_eaubonne,
  'elancourt': b_elancourt,
  'epinay-sur-seine': b_epinay_sur_seine,
  'eragny-sur-oise': b_eragny_sur_oise,
  'ermont': b_ermont,
  'essonne': b_essonne,
  'evry-courcouronnes': b_evry_courcouronnes,
  'fontainebleau': b_fontainebleau,
  'fontenay-aux-roses': b_fontenay_aux_roses,
  'fontenay-sous-bois': b_fontenay_sous_bois,
  'franconville': b_franconville,
  'fresnes': b_fresnes,
  'gagny': b_gagny,
  'garges-les-gonesse': b_garges_les_gonesse,
  'gennevilliers': b_gennevilliers,
  'gentilly': b_gentilly,
  'gif-sur-yvette': b_gif_sur_yvette,
  'gonesse': b_gonesse,
  'gournay-sur-marne': b_gournay_sur_marne,
  'goussainville': b_goussainville,
  'guyancourt': b_guyancourt,
  'hauts-de-seine': b_hauts_de_seine,
  'herblay-sur-seine': b_herblay_sur_seine,
  'houilles': b_houilles,
  'issy-les-moulineaux': b_issy_les_moulineaux,
  'ivry-sur-seine': b_ivry_sur_seine,
  'joinville-le-pont': b_joinville_le_pont,
  'jouy-le-moutier': b_jouy_le_moutier,
  'l-hay-les-roses': b_l_hay_les_roses,
  'l-ile-saint-denis': b_l_ile_saint_denis,
  'la-celle-saint-cloud': b_la_celle_saint_cloud,
  'la-courneuve': b_la_courneuve,
  'la-defense': b_la_defense,
  'la-garenne-colombes': b_la_garenne_colombes,
  'la-queue-en-brie': b_la_queue_en_brie,
  'lagny-sur-marne': b_lagny_sur_marne,
  'le-blanc-mesnil': b_le_blanc_mesnil,
  'le-bourget': b_le_bourget,
  'le-chesnay-rocquencourt': b_le_chesnay_rocquencourt,
  'le-kremlin-bicetre': b_le_kremlin_bicetre,
  'le-mee-sur-seine': b_le_mee_sur_seine,
  'le-perreux-sur-marne': b_le_perreux_sur_marne,
  'le-plessis-trevise': b_le_plessis_trevise,
  'le-pre-saint-gervais': b_le_pre_saint_gervais,
  'le-raincy': b_le_raincy,
  'le-vesinet': b_le_vesinet,
  'les-clayes-sous-bois': b_les_clayes_sous_bois,
  'les-lilas': b_les_lilas,
  'les-mureaux': b_les_mureaux,
  'les-pavillons-sous-bois': b_les_pavillons_sous_bois,
  'levallois-perret': b_levallois_perret,
  'lieusaint': b_lieusaint,
  'limay': b_limay,
  'limeil-brevannes': b_limeil_brevannes,
  'livry-gargan': b_livry_gargan,
  'lognes': b_lognes,
  'maisons-alfort': b_maisons_alfort,
  'maisons-laffitte': b_maisons_laffitte,
  'malakoff': b_malakoff,
  'mandres-les-roses': b_mandres_les_roses,
  'mantes-la-jolie': b_mantes_la_jolie,
  'mantes-la-ville': b_mantes_la_ville,
  'marly-le-roi': b_marly_le_roi,
  'marolles-en-brie': b_marolles_en_brie,
  'massy': b_massy,
  'maurepas': b_maurepas,
  'meaux': b_meaux,
  'melun': b_melun,
  'meudon': b_meudon,
  'mitry-mory': b_mitry_mory,
  'moissy-cramayel': b_moissy_cramayel,
  'montereau-fault-yonne': b_montereau_fault_yonne,
  'montevrain': b_montevrain,
  'montfermeil': b_montfermeil,
  'montigny-le-bretonneux': b_montigny_le_bretonneux,
  'montigny-les-cormeilles': b_montigny_les_cormeilles,
  'montmagny': b_montmagny,
  'montmorency': b_montmorency,
  'montreuil': b_montreuil,
  'montrouge': b_montrouge,
  'nanterre': b_nanterre,
  'nemours': b_nemours,
  'neuilly-plaisance': b_neuilly_plaisance,
  'neuilly-sur-marne': b_neuilly_sur_marne,
  'neuilly-sur-seine': b_neuilly_sur_seine,
  'nogent-sur-marne': b_nogent_sur_marne,
  'noiseau': b_noiseau,
  'noisiel': b_noisiel,
  'noisy-le-grand': b_noisy_le_grand,
  'noisy-le-sec': b_noisy_le_sec,
  'orly': b_orly,
  'ormesson-sur-marne': b_ormesson_sur_marne,
  'osny': b_osny,
  'ozoir-la-ferriere': b_ozoir_la_ferriere,
  'palaiseau': b_palaiseau,
  'pantin': b_pantin,
  'paray-vieille-poste': b_paray_vieille_poste,
  'paris': b_paris,
  'paris-1': b_paris_1,
  'paris-10': b_paris_10,
  'paris-11': b_paris_11,
  'paris-12': b_paris_12,
  'paris-13': b_paris_13,
  'paris-14': b_paris_14,
  'paris-15': b_paris_15,
  'paris-16': b_paris_16,
  'paris-17': b_paris_17,
  'paris-18': b_paris_18,
  'paris-19': b_paris_19,
  'paris-2': b_paris_2,
  'paris-20': b_paris_20,
  'paris-3': b_paris_3,
  'paris-4': b_paris_4,
  'paris-5': b_paris_5,
  'paris-6': b_paris_6,
  'paris-7': b_paris_7,
  'paris-8': b_paris_8,
  'paris-9': b_paris_9,
  'perigny': b_perigny,
  'plaisir': b_plaisir,
  'poissy': b_poissy,
  'pontault-combault': b_pontault_combault,
  'pontoise': b_pontoise,
  'puteaux': b_puteaux,
  'rambouillet': b_rambouillet,
  'ris-orangis': b_ris_orangis,
  'roissy-en-brie': b_roissy_en_brie,
  'romainville': b_romainville,
  'rosny-sous-bois': b_rosny_sous_bois,
  'rueil-malmaison': b_rueil_malmaison,
  'rungis': b_rungis,
  'saint-brice-sous-foret': b_saint_brice_sous_foret,
  'saint-cyr-l-ecole': b_saint_cyr_l_ecole,
  'saint-denis': b_saint_denis,
  'saint-fargeau-ponthierry': b_saint_fargeau_ponthierry,
  'saint-germain-en-laye': b_saint_germain_en_laye,
  'saint-gratien': b_saint_gratien,
  'saint-leu-la-foret': b_saint_leu_la_foret,
  'saint-mande': b_saint_mande,
  'saint-maur-des-fosses': b_saint_maur_des_fosses,
  'saint-maurice': b_saint_maurice,
  'saint-ouen-l-aumone': b_saint_ouen_l_aumone,
  'saint-ouen-sur-seine': b_saint_ouen_sur_seine,
  'sainte-genevieve-des-bois': b_sainte_genevieve_des_bois,
  'sannois': b_sannois,
  'santeny': b_santeny,
  'sarcelles': b_sarcelles,
  'sartrouville': b_sartrouville,
  'savigny-le-temple': b_savigny_le_temple,
  'savigny-sur-orge': b_savigny_sur_orge,
  'sceaux': b_sceaux,
  'seine-et-marne': b_seine_et_marne,
  'seine-saint-denis': b_seine_saint_denis,
  'sevran': b_sevran,
  'soisy-sous-montmorency': b_soisy_sous_montmorency,
  'stains': b_stains,
  'sucy-en-brie': b_sucy_en_brie,
  'suresnes': b_suresnes,
  'taverny': b_taverny,
  'thiais': b_thiais,
  'torcy': b_torcy,
  'trappes': b_trappes,
  'tremblay-en-france': b_tremblay_en_france,
  'vaires-sur-marne': b_vaires_sur_marne,
  'val-d-oise': b_val_d_oise,
  'val-de-marne': b_val_de_marne,
  'valenton': b_valenton,
  'vanves': b_vanves,
  'vaujours': b_vaujours,
  'vaureal': b_vaureal,
  'velizy-villacoublay': b_velizy_villacoublay,
  'verneuil-sur-seine': b_verneuil_sur_seine,
  'versailles': b_versailles,
  'vigneux-sur-seine': b_vigneux_sur_seine,
  'villecresnes': b_villecresnes,
  'villejuif': b_villejuif,
  'villemomble': b_villemomble,
  'villeneuve-le-roi': b_villeneuve_le_roi,
  'villeneuve-saint-georges': b_villeneuve_saint_georges,
  'villeparisis': b_villeparisis,
  'villepinte': b_villepinte,
  'villetaneuse': b_villetaneuse,
  'villiers-le-bel': b_villiers_le_bel,
  'villiers-sur-marne': b_villiers_sur_marne,
  'vincennes': b_vincennes,
  'viroflay': b_viroflay,
  'viry-chatillon': b_viry_chatillon,
  'vitry-sur-seine': b_vitry_sur_seine,
  'wissous': b_wissous,
  'yvelines': b_yvelines,
} as unknown as Record<string, BlocsDerat>

export const blocsDerat = (slug: string): BlocsDerat | undefined => BLOCS_DERATISATION[slug]
