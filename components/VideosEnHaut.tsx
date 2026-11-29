// Section « nos chantiers en vidéo » placée tout en haut des pages, juste sous « En bref » (19/11/2026, demande de
// l'utilisateur, sur le modèle d'Express). Cartes encadrées avec une petite description ; données VideoObject.
import VideoCarte from '@/components/VideoCarte'
import { posterVideo, type VideoChantier } from '@/components/MediasChantier'
import { ficheVideo } from '@/lib/videos-fiches'
import { VIDEOS_DATES } from '@/lib/videos-dates'
import { lienYoutube, YOUTUBE_VIDEOS, CHAINE_YOUTUBE } from '@/lib/youtube'

const SITE = 'https://allonuisibleidf.fr'

export default function VideosEnHaut({ videos, titre = 'Nos interventions en vidéo', intro, fond = '#080808', lien, sansFond = false, pageActuelle, grand = false, mentions, natif = false, enteteH2 = false }: {
  videos: (VideoChantier | { src: string; legende?: string; poster?: string })[]
  titre?: string
  intro?: string
  fond?: string
  lien?: { href: string; label: string }
  sansFond?: boolean
  pageActuelle?: string // pas de lien vers la page où l'on se trouve déjà
  grand?: boolean // vidéo plus grande (articles du blog)
  mentions?: Record<string, string> // chantier d'une ville voisine : « Chantier réalisé à X, à Y km de Z »
  natif?: boolean // lecteur vidéo présent dès le chargement (récit filmé, vidéo sujet principal)
  enteteH2?: boolean // 30/11/2026 : en-tête en H2 quand les vidéos suivent directement le H1 (articles du blog)
}) {
  if (!videos.length) return null
  const n = videos.length
  const grille = n === 1 ? (grand ? 'max-w-[460px]' : 'max-w-[360px]') : n === 2 ? 'max-w-[720px] sm:grid-cols-2' : 'max-w-5xl sm:grid-cols-2 lg:grid-cols-3'
  const schema = {
    '@context': 'https://schema.org',
    '@graph': videos.map((v) => {
      const f = ficheVideo(v.src, (v as VideoChantier).legende)
      const p = posterVideo(v as VideoChantier)
      return {
        '@type': 'VideoObject', name: `${f.titre}, ${f.lieu}`, description: f.description || f.titre,
        thumbnailUrl: p ? [`${SITE}${p}`] : undefined, contentUrl: `${SITE}${v.src}`,
        ...(VIDEOS_DATES[v.src] ? { uploadDate: `${VIDEOS_DATES[v.src]}T09:00:00+01:00` } : {}),
        ...(f.duree ? { duration: `PT${f.duree}S` } : {}),
        ...(YOUTUBE_VIDEOS[v.src] ? { embedUrl: `https://www.youtube.com/embed/${YOUTUBE_VIDEOS[v.src]}` } : {}),
        inLanguage: 'fr-FR', publisher: { '@id': `${SITE}/#entreprise` },
      }
    }),
  }
  const contenu = (
    <div className="max-w-5xl mx-auto text-center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* 30/11/2026 : sans titre, l'en-tête devient un H2 pour que les titres des vidéos (H3) ne suivent pas directement le H1 */}
      {!enteteH2
        ? <p className="text-xs font-black uppercase tracking-[.15em] mb-2" style={{ color: '#F0562A' }}>Vraies interventions, filmées par nos techniciens</p>
        : <h2 className="text-xs font-black uppercase tracking-[.15em] mb-2" style={{ color: '#F0562A' }}>Vraies interventions, filmées par nos techniciens</h2>}
      {titre && <h2 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">{titre}</h2>}
      {intro && <p className="text-white/65 max-w-2xl mx-auto mb-2 leading-relaxed">{intro}</p>}
      <div className={`grid gap-5 mx-auto mt-7 ${grille}`}>
        {videos.map((v, i) => (
          <VideoCarte key={v.src} src={v.src} poster={posterVideo(v as VideoChantier)} fiche={ficheVideo(v.src, (v as VideoChantier).legende)} youtube={lienYoutube(v.src) ?? undefined} pageActuelle={pageActuelle} grand={grand && n === 1} mention={mentions?.[v.src]} natif={natif && i === 0} /* lecteur direct pour la vidéo principale seulement : page plus rapide */ />
        ))}
      </div>
      <p className="mt-6 text-sm">
        {lien && !videos.every((v) => ficheVideo(v.src).lien) && <a href={lien.href} className="font-bold underline underline-offset-4 mr-4" style={{ color: '#F0562A' }}>{lien.label}</a>}
        <a href={CHAINE_YOUTUBE} target="_blank" rel="noopener" className="font-bold underline underline-offset-4 text-white/70 hover:text-white">Toutes nos interventions sur YouTube</a>
      </p>
    </div>
  )
  if (sansFond) return <div id="videos-chantier" className="scroll-mt-24 my-10">{contenu}</div>
  return <section id="videos-chantier" className="px-4 py-12 md:py-14 scroll-mt-24" style={{ background: fond }}>{contenu}</section>
}
