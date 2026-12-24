// Plan de site des images (07/12/2026, demande de l'utilisateur : « je veux que Google Images reprenne ma photo »).
// Pour chaque article du blog : ses vraies photos de chantier et l'image de sa vidéo. Google n'y lit que l'adresse
// de l'image ; la légende et le texte alternatif sont dans la page et dans ses données structurées (ImageObject).
import { ARTICLES } from '@/app/blog/articles'
import { CHANTIER_RAT_PARIS_16, PHOTOS_CHANTIERS } from '@/lib/photos-chantiers'
import { posterVideo } from '@/components/MediasChantier'

const SITE = 'https://allonuisibleidf.fr'
export const dynamic = 'force-static'

export function GET() {
  const urls = ARTICLES.map((a) => {
    const images = new Set<string>()
    for (const k of a.photos ?? []) if (PHOTOS_CHANTIERS[k]) images.add(PHOTOS_CHANTIERS[k].src)
    for (const v of a.videos ?? []) { const p = posterVideo(v); if (p) images.add(p) }
    if (a.ogImage) images.add(a.ogImage)
    if (images.size === 0) return ''
    return `  <url>\n    <loc>${SITE}/blog/${a.slug}</loc>\n${Array.from(images).map((i) => `    <image:image><image:loc>${SITE}${encodeURI(i)}</image:loc></image:image>`).join('\n')}\n  </url>`
  }).filter(Boolean)
  // Chantier montré sur une page ville (24/12/2026)
  urls.push(`  <url>\n    <loc>${SITE}/deratisation/${CHANTIER_RAT_PARIS_16.ville}</loc>\n${CHANTIER_RAT_PARIS_16.photos.map((k) => `    <image:image><image:loc>${SITE}${PHOTOS_CHANTIERS[k].src}</image:loc></image:image>`).join('\n')}\n  </url>`)
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
