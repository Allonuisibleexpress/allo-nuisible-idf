import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Prix des nuisibles 2027 en Île-de-France : dès 89 €',
  description: 'Tarifs 2027 : nid de guêpes dès 89 €, cafards, rats, fourmis dès 120 €, punaises de lit dès 290 €, comparés au prix moyen du marché en Île-de-France.',
  path: '/tarifs',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
