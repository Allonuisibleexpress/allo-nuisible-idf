import { notFound } from 'next/navigation'
import VilleServicePage, { metaVille } from '@/components/VilleServicePage'
import { VILLES_MITES, CONFIG_MITES, getVilleMites } from '@/lib/villes-mites'
import { refonteMites } from '@/lib/refonte-mites'

// Pages « Mites à [ville] » (25/12/2026) : une page par ville rédigée dans lib/refonte-mites-villes.
export const dynamicParams = false

export function generateStaticParams() {
  return VILLES_MITES.map((v) => ({ ville: v.slug }))
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  const v = getVilleMites(params.ville)
  return v ? metaVille(v, CONFIG_MITES) : {}
}

export default function MitesVillePage({ params }: { params: { ville: string } }) {
  const v = getVilleMites(params.ville)
  if (!v) notFound()
  return <VilleServicePage v={v} villes={VILLES_MITES} c={CONFIG_MITES} r={refonteMites(v.slug)} />
}
