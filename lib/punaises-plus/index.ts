// Généré par maquettes/outils/punaises-plus/index.py
import type { PunPlus } from './type'
import v_meaux from './meaux'

const PLUS: Record<string, PunPlus> = {
  'meaux': v_meaux,
}
export const punPlus = (slug: string): PunPlus | undefined => PLUS[slug]
