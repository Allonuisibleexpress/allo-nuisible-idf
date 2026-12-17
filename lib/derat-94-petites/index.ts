// 17/12/2026 : pages dératisation des 7 petites communes du Val-de-Marne qui n'en avaient pas encore
// (La Queue-en-Brie, Mandres-les-Roses, Marolles-en-Brie, Noiseau, Ormesson-sur-Marne, Périgny, Villecresnes).
// Un fichier par ville (<slug>.ts) exporte `base` (entrée de VILLES_DERATISATION sans la FAQ commune) et `refonte`
// (entrée de REFONTE_DERATISATION). Branché dans lib/villes-deratisation.ts et lib/refonte-deratisation.ts.
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat } from '@/lib/refonte-deratisation'
import * as laQueueEnBrie from './la-queue-en-brie'
import * as mandresLesRoses from './mandres-les-roses'
import * as marollesEnBrie from './marolles-en-brie'
import * as noiseau from './noiseau'
import * as ormessonSurMarne from './ormesson-sur-marne'
import * as perigny from './perigny'
import * as villecresnes from './villecresnes'

const VILLES: { base: VilleDeratisation; refonte: RefonteDerat }[] = [laQueueEnBrie, mandresLesRoses, marollesEnBrie, noiseau, ormessonSurMarne, perigny, villecresnes]

export const BASES_PETITES_94: VilleDeratisation[] = VILLES.map((v) => v.base)
export const REFONTES_PETITES_94: Record<string, RefonteDerat> = Object.fromEntries(VILLES.map((v) => [v.base.slug, v.refonte]))
