// Fichier fabriqué par maquettes/outils/contenu-25-12/index.mjs : ne pas modifier à la main.
import type { FichePro } from './types'
import p0 from './restaurants'
import p1 from './hotels'
import p2 from './commerces-alimentaires'
import p3 from './coproprietes'
import p4 from './ehpad'
import p5 from './ecoles'
import p6 from './creches'
import p7 from './bureaux'
import p8 from './entrepots'
import p9 from './pharmacies'
import p10 from './musees'
import p11 from './universites'
import p12 from './piscines'
import p13 from './banques'

export const SECTEURS_PRO: FichePro[] = [p0, p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13]
export const secteurPro = (slug: string) => SECTEURS_PRO.find((s) => s.slug === slug)
