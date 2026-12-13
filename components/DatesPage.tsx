// Dates visibles (balises <time>) et données structurées WebPage de chaque page (13/12/2026) :
// date de publication, date de mise à jour, auteur (le gérant) et éditeur.
import { datesPage, dateFr } from '@/lib/dates-pages'
import { GERANT, GERANT_NOM } from '@/lib/seo'

const SITE = 'https://allonuisibleidf.fr'

export function DatesTexte({ chemin, maj, majuscule = true }: { chemin: string; maj?: string; majuscule?: boolean }) {
  const d = datesPage(chemin, maj)
  if (!d.pub) return null
  return (
    <>
      {majuscule ? 'Publié' : 'publié'} le <time dateTime={d.pub}>{dateFr(d.pub)}</time>
      {d.maj !== d.pub && (
        <>
          , mis à jour le <time dateTime={d.maj}>{dateFr(d.maj)}</time>
        </>
      )}
    </>
  )
}

export function pageLd(chemin: string, nom?: string, maj?: string, id?: string) {
  const d = datesPage(chemin, maj)
  const url = SITE + (chemin === '/' ? '' : chemin)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': id ?? `${url}#page`,
    url,
    ...(nom ? { name: nom } : {}),
    inLanguage: 'fr-FR',
    datePublished: d.pub,
    dateModified: d.maj,
    author: GERANT,
    publisher: { '@type': 'LocalBusiness', '@id': `${SITE}/#entreprise`, name: 'Allo Nuisible IDF', url: SITE, logo: `${SITE}/logo-transparent.png` },
  }
}

export function PageLd({ chemin, nom, maj, id }: { chemin: string; nom?: string; maj?: string; id?: string }) {
  if (!datesPage(chemin, maj).pub) return null
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd(chemin, nom, maj, id)) }} />
}

// Signature en bas de page : auteur + dates, avec les données structurées
// id : même identifiant que le nœud WebPage déjà déclaré par la page, pour que les deux soient fusionnés
export function SignaturePage({ chemin, nom, maj, ld = true, id }: { chemin: string; nom?: string; maj?: string; ld?: boolean; id?: string }) {
  return (
    <>
      {ld && <PageLd chemin={chemin} nom={nom} maj={maj} id={id} />}
      <p className="text-center text-sm text-white/60 px-4 py-6">
        Rédigé par <a href="/auteur/houssem-hattab" className="underline hover:text-white" rel="author">{GERANT_NOM}</a>, gérant
        d’Allo Nuisible IDF. <DatesTexte chemin={chemin} maj={maj} />.
      </p>
    </>
  )
}
