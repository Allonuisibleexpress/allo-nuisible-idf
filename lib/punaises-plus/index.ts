// Généré par maquettes/outils/punaises-plus/index.py
import type { PunPlus } from './type'
import v_creteil from './creteil'
import v_dep_essonne from './dep-essonne'
import v_dep_seine_et_marne from './dep-seine-et-marne'
import v_dep_seine_saint_denis from './dep-seine-saint-denis'
import v_dep_val_d_oise from './dep-val-d-oise'
import v_dep_val_de_marne from './dep-val-de-marne'
import v_dep_yvelines from './dep-yvelines'
import v_meaux from './meaux'
import v_saint_maur_des_fosses from './saint-maur-des-fosses'
import v_vincennes from './vincennes'

const PLUS: Record<string, PunPlus> = {
  'creteil': v_creteil,
  'dep-essonne': v_dep_essonne,
  'dep-seine-et-marne': v_dep_seine_et_marne,
  'dep-seine-saint-denis': v_dep_seine_saint_denis,
  'dep-val-d-oise': v_dep_val_d_oise,
  'dep-val-de-marne': v_dep_val_de_marne,
  'dep-yvelines': v_dep_yvelines,
  'meaux': v_meaux,
  'saint-maur-des-fosses': v_saint_maur_des_fosses,
  'vincennes': v_vincennes,
}
export const punPlus = (slug: string): PunPlus | undefined => PLUS[slug]
