// Généré par maquettes/outils/punaises-plus/index.py
import type { PunPlus } from './type'
import v_champigny_sur_marne from './champigny-sur-marne'
import v_creteil from './creteil'
import v_dep_essonne from './dep-essonne'
import v_dep_seine_et_marne from './dep-seine-et-marne'
import v_dep_seine_saint_denis from './dep-seine-saint-denis'
import v_dep_val_d_oise from './dep-val-d-oise'
import v_dep_val_de_marne from './dep-val-de-marne'
import v_dep_yvelines from './dep-yvelines'
import v_fontenay_sous_bois from './fontenay-sous-bois'
import v_ivry_sur_seine from './ivry-sur-seine'
import v_maisons_alfort from './maisons-alfort'
import v_meaux from './meaux'
import v_saint_maur_des_fosses from './saint-maur-des-fosses'
import v_vincennes from './vincennes'
import v_vitry_sur_seine from './vitry-sur-seine'

const PLUS: Record<string, PunPlus> = {
  'champigny-sur-marne': v_champigny_sur_marne,
  'creteil': v_creteil,
  'dep-essonne': v_dep_essonne,
  'dep-seine-et-marne': v_dep_seine_et_marne,
  'dep-seine-saint-denis': v_dep_seine_saint_denis,
  'dep-val-d-oise': v_dep_val_d_oise,
  'dep-val-de-marne': v_dep_val_de_marne,
  'dep-yvelines': v_dep_yvelines,
  'fontenay-sous-bois': v_fontenay_sous_bois,
  'ivry-sur-seine': v_ivry_sur_seine,
  'maisons-alfort': v_maisons_alfort,
  'meaux': v_meaux,
  'saint-maur-des-fosses': v_saint_maur_des_fosses,
  'vincennes': v_vincennes,
  'vitry-sur-seine': v_vitry_sur_seine,
}
export const punPlus = (slug: string): PunPlus | undefined => PLUS[slug]
