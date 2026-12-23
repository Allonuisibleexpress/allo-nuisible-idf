// Généré par maquettes/outils/punaises-plus/index.py
import type { PunPlus } from './type'
import v_alfortville from './alfortville'
import v_asnieres_sur_seine from './asnieres-sur-seine'
import v_boulogne_billancourt from './boulogne-billancourt'
import v_champigny_sur_marne from './champigny-sur-marne'
import v_charenton_le_pont from './charenton-le-pont'
import v_choisy_le_roi from './choisy-le-roi'
import v_clichy from './clichy'
import v_colombes from './colombes'
import v_courbevoie from './courbevoie'
import v_creteil from './creteil'
import v_dep_essonne from './dep-essonne'
import v_dep_seine_et_marne from './dep-seine-et-marne'
import v_dep_seine_saint_denis from './dep-seine-saint-denis'
import v_dep_val_d_oise from './dep-val-d-oise'
import v_dep_val_de_marne from './dep-val-de-marne'
import v_dep_yvelines from './dep-yvelines'
import v_fontenay_sous_bois from './fontenay-sous-bois'
import v_issy_les_moulineaux from './issy-les-moulineaux'
import v_ivry_sur_seine from './ivry-sur-seine'
import v_joinville_le_pont from './joinville-le-pont'
import v_le_perreux_sur_marne from './le-perreux-sur-marne'
import v_levallois_perret from './levallois-perret'
import v_maisons_alfort from './maisons-alfort'
import v_meaux from './meaux'
import v_nanterre from './nanterre'
import v_nogent_sur_marne from './nogent-sur-marne'
import v_paris_10 from './paris-10'
import v_paris_11 from './paris-11'
import v_paris_12 from './paris-12'
import v_paris_13 from './paris-13'
import v_paris_14 from './paris-14'
import v_paris_15 from './paris-15'
import v_paris_18 from './paris-18'
import v_paris_19 from './paris-19'
import v_paris_20 from './paris-20'
import v_rueil_malmaison from './rueil-malmaison'
import v_saint_mande from './saint-mande'
import v_saint_maur_des_fosses from './saint-maur-des-fosses'
import v_saint_maurice from './saint-maurice'
import v_villejuif from './villejuif'
import v_vincennes from './vincennes'
import v_vitry_sur_seine from './vitry-sur-seine'

const PLUS: Record<string, PunPlus> = {
  'alfortville': v_alfortville,
  'asnieres-sur-seine': v_asnieres_sur_seine,
  'boulogne-billancourt': v_boulogne_billancourt,
  'champigny-sur-marne': v_champigny_sur_marne,
  'charenton-le-pont': v_charenton_le_pont,
  'choisy-le-roi': v_choisy_le_roi,
  'clichy': v_clichy,
  'colombes': v_colombes,
  'courbevoie': v_courbevoie,
  'creteil': v_creteil,
  'dep-essonne': v_dep_essonne,
  'dep-seine-et-marne': v_dep_seine_et_marne,
  'dep-seine-saint-denis': v_dep_seine_saint_denis,
  'dep-val-d-oise': v_dep_val_d_oise,
  'dep-val-de-marne': v_dep_val_de_marne,
  'dep-yvelines': v_dep_yvelines,
  'fontenay-sous-bois': v_fontenay_sous_bois,
  'issy-les-moulineaux': v_issy_les_moulineaux,
  'ivry-sur-seine': v_ivry_sur_seine,
  'joinville-le-pont': v_joinville_le_pont,
  'le-perreux-sur-marne': v_le_perreux_sur_marne,
  'levallois-perret': v_levallois_perret,
  'maisons-alfort': v_maisons_alfort,
  'meaux': v_meaux,
  'nanterre': v_nanterre,
  'nogent-sur-marne': v_nogent_sur_marne,
  'paris-10': v_paris_10,
  'paris-11': v_paris_11,
  'paris-12': v_paris_12,
  'paris-13': v_paris_13,
  'paris-14': v_paris_14,
  'paris-15': v_paris_15,
  'paris-18': v_paris_18,
  'paris-19': v_paris_19,
  'paris-20': v_paris_20,
  'rueil-malmaison': v_rueil_malmaison,
  'saint-mande': v_saint_mande,
  'saint-maur-des-fosses': v_saint_maur_des_fosses,
  'saint-maurice': v_saint_maurice,
  'villejuif': v_villejuif,
  'vincennes': v_vincennes,
  'vitry-sur-seine': v_vitry_sur_seine,
}
export const punPlus = (slug: string): PunPlus | undefined => PLUS[slug]
