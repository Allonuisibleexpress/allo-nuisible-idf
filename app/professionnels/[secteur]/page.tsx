import { notFound } from 'next/navigation'
import PagePro from '@/components/PagePro'
import { SECTEURS_PRO, secteurPro } from '@/lib/pros'
import { pageMetadata } from '@/lib/seo'

export const dynamicParams = false
export function generateStaticParams() {
  return SECTEURS_PRO.map((s) => ({ secteur: s.slug }))
}
export function generateMetadata({ params }: { params: { secteur: string } }) {
  const f = secteurPro(params.secteur)
  return f ? pageMetadata({ title: f.seoTitle, description: f.description, path: `/professionnels/${f.slug}` }) : {}
}
export default function Page({ params }: { params: { secteur: string } }) {
  const f = secteurPro(params.secteur)
  if (!f) notFound()
  const proches = f.voisins.map(secteurPro).filter((x): x is NonNullable<typeof x> => !!x && x.slug !== f.slug)
  const autres = SECTEURS_PRO.filter((x) => x.slug !== f.slug && !proches.includes(x))
  return <PagePro f={f} voisins={[...proches, ...autres].slice(0, 6)} />
}
