import { notFound } from 'next/navigation'
import VilleServicePage, { metaVille } from '@/components/VilleServicePage'
import DepartementServicePage, { metaDep } from '@/components/DepartementServicePage'
import { DEPS_GUEPES, estDep } from '@/lib/departements-services'
import { VILLES_GUEPES, CONFIG_GUEPES, getVilleGuepes } from '@/lib/villes-guepes'
import { refonteGuepes } from '@/lib/refonte-guepes'
import { refonteGuepesDep } from '@/lib/refonte-guepes-departements'

// 12/12/2026 : pages « Destruction de nid de guêpes à [ville] » (lib/villes-guepes.ts), modèle complet écrit à la main par ville (lib/refonte-guepes.ts)
// 13/12/2026 : pages département (/destruction-nid-guepes/val-de-marne), seulement si le département a sa page écrite (lib/refonte-guepes-departements.ts)
export const dynamicParams = false

const depGuepes = (s: string) => estDep(s) && DEPS_GUEPES.includes(s) && !!refonteGuepesDep(s)

export function generateStaticParams() {
  return [...VILLES_GUEPES.map((v) => ({ ville: v.slug })), ...DEPS_GUEPES.filter((d) => refonteGuepesDep(d)).map((d) => ({ ville: d }))]
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  if (estDep(params.ville) && depGuepes(params.ville)) return metaDep('guepes', params.ville)
  const v = getVilleGuepes(params.ville)
  if (!v) return {}
  return metaVille(v, CONFIG_GUEPES)
}

export default function GuepesVillePage({ params }: { params: { ville: string } }) {
  if (estDep(params.ville) && depGuepes(params.ville)) return <DepartementServicePage s="guepes" d={params.ville} />
  const v = getVilleGuepes(params.ville)
  if (!v) notFound()
  return <VilleServicePage v={v} villes={VILLES_GUEPES} c={CONFIG_GUEPES} r={refonteGuepes(v.slug)} />
}
