import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Punaise de colza : l\'invasion estivale en Île-de-France',
  description: 'Punaises de colza sur vos murs et fenêtres ? Pourquoi elles arrivent en été, combien de temps dure l\'invasion et que faire en attendant.',
  path: '/blog/punaise-colza-invasion-idf-2026',
})

const FIL = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://allonuisibleidf.fr' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://allonuisibleidf.fr/blog' },
    { '@type': 'ListItem', position: 3, name: 'Punaise de colza', item: 'https://allonuisibleidf.fr/blog/punaise-colza-invasion-idf-2026' },
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FIL) }} />
      {children}
    </>
  )
}
