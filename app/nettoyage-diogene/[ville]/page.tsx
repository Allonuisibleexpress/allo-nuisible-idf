import { notFound } from 'next/navigation'
import DiogeneVillePage from '@/components/DiogeneVillePage'
import { VILLES_DIOGENE, getVilleDiogene } from '@/lib/villes-diogene'
import { refonteDiogene } from '@/lib/refonte-diogene'
import { pageMetadata } from '@/lib/seo'

// Nettoyage syndrome de Diogène par ville (06/12/2026) : une page par ville dont le contenu est écrit (lib/refonte-diogene.ts)
export const dynamicParams = false

export function generateStaticParams() {
  return VILLES_DIOGENE.map((v) => ({ ville: v.slug }))
}

export function generateMetadata({ params }: { params: { ville: string } }) {
  const v = getVilleDiogene(params.ville)
  if (!v) return {}
  return pageMetadata({ title: v.title, description: v.description, path: `/nettoyage-diogene/${v.slug}` })
}

export default function DiogeneVille({ params }: { params: { ville: string } }) {
  const v = getVilleDiogene(params.ville)
  const r = v && refonteDiogene(v.slug)
  if (!v || !r?.blocs) notFound()
  return <DiogeneVillePage v={v} villes={VILLES_DIOGENE} r={r} />
}
