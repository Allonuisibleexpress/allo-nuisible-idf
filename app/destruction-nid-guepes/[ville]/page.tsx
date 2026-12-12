import { notFound } from 'next/navigation'
import VilleServicePage, { metaVille } from '@/components/VilleServicePage'
import { VILLES_GUEPES, CONFIG_GUEPES, getVilleGuepes } from '@/lib/villes-guepes'
import { refonteGuepes } from '@/lib/refonte-guepes'

// 12/12/2026 : pages « Destruction de nid de guêpes à [ville] » (lib/villes-guepes.ts), modèle complet écrit à la main par ville (lib/refonte-guepes.ts)
export const dynamicParams = false

export function generateStaticParams() {
  return VILLES_GUEPES.map((v) => ({ ville: v.slug }))
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  const v = getVilleGuepes(params.ville)
  if (!v) return {}
  return metaVille(v, CONFIG_GUEPES)
}

export default function GuepesVillePage({ params }: { params: { ville: string } }) {
  const v = getVilleGuepes(params.ville)
  if (!v) notFound()
  return <VilleServicePage v={v} villes={VILLES_GUEPES} c={CONFIG_GUEPES} r={refonteGuepes(v.slug)} />
}
