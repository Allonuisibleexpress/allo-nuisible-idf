import { notFound } from 'next/navigation'
import VilleServicePage, { metaVille } from '@/components/VilleServicePage'
import { VILLES_PIGEONS, CONFIG_PIGEONS, getVillePigeons } from '@/lib/villes-pigeons'
import { refontePigeons } from '@/lib/refonte-pigeons'

// Pages « Dépigeonnage à [ville] » (26/12/2026) : une page par ville rédigée dans lib/refonte-pigeons-villes.
export const dynamicParams = false

export function generateStaticParams() {
  return VILLES_PIGEONS.map((v) => ({ ville: v.slug }))
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  const v = getVillePigeons(params.ville)
  return v ? metaVille(v, CONFIG_PIGEONS) : {}
}

export default function DepigeonnageVillePage({ params }: { params: { ville: string } }) {
  const v = getVillePigeons(params.ville)
  if (!v) notFound()
  return <VilleServicePage v={v} villes={VILLES_PIGEONS} c={CONFIG_PIGEONS} r={refontePigeons(v.slug)} />
}
