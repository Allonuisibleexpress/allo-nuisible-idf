// Complément d'une page service (25/12/2026) : lib/service-complement/<slug>.ts, affiché avant les prix par components/ServicePageTemplate.tsx.
import type { BlocPro } from '@/lib/pros/types'
import type { SourceOfficielle } from '@/components/ChiffresSources'
export interface ComplementService { blocs: BlocPro[]; faq: { q: string; a: string }[]; sources: SourceOfficielle[] }
