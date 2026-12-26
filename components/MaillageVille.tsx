// Maillage des pages nuisible + ville (12/11/2026) :
// 1. lien vers la page département du même nuisible (et vers la page zone du département) ;
// 2. 6 articles du blog sur le même nuisible, en rotation d'une ville à l'autre pour que chaque article reçoive des liens.
import { ARTICLES } from '@/app/blog/articles'
import { ArrowRight, BookOpen, MapPin } from '@/components/icones'
import { villesDuDepartement, villesPoleService, villesAutresDepartements } from '@/lib/villes-famille'
import LienEcologique from '@/components/LienEcologique'
import { parNom } from '@/lib/tri-villes'
import PunaisesPhares92 from '@/components/PunaisesPhares92'
import { PHARES_VILLES } from '@/lib/phares-villes'

const ACCENT = '#E8441A'
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

const DEPS: Record<string, { slug: string; dans: string }> = {
  '75': { slug: 'paris', dans: 'à Paris' },
  '94': { slug: 'val-de-marne', dans: 'dans le Val-de-Marne' },
  '92': { slug: 'hauts-de-seine', dans: 'dans les Hauts-de-Seine' },
  '91': { slug: 'essonne', dans: 'en Essonne' },
  '78': { slug: 'yvelines', dans: 'dans les Yvelines' },
  '77': { slug: 'seine-et-marne', dans: 'en Seine-et-Marne' },
  '93': { slug: 'seine-saint-denis', dans: 'en Seine-Saint-Denis' },
  '95': { slug: 'val-d-oise', dans: 'dans le Val-d’Oise' },
}
// Familles qui ont une page par département (lib/departements-services.ts)
const BASES_DEP = ['/deratisation', '/punaises-de-lit', '/destruction-nid-frelon', '/cafards', '/puces', '/souris']
const DEP_PAGES = ['75', '94', '92', '93', '91', '78', '77', '95']

// Articles du blog proposés sur une page ville : uniquement ceux qui parlent du même nuisible
export const THEME_BLOG: Record<string, string[]> = {
  '/deratisation': ['Rongeurs'], '/souris': ['Rongeurs'], '/punaises-de-lit': ['Punaises de lit'], '/cafards': ['Cafards'],
  '/fourmis': ['Fourmis'], '/puces': ['Puces'], '/mites': ['Insectes'], '/depigeonnage': ['Pigeons'], '/acariens': ['Acariens'], '/chenilles-processionnaires': ['Chenilles processionnaires'],
  '/destruction-nid-frelon': ['Guêpes et frelons'], '/destruction-nid-guepes': ['Guêpes et frelons'], '/anthrenes': ['Insectes'], '/nettoyage-diogene': ['Conseils'],
}

function h(s: string) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x }

export default function MaillageVille({ basePath, mot, code, slug, a, depLien = true , sobre = false }: {
  basePath: string; mot: string; code: string; slug: string; a: string; depLien?: boolean
; sobre?: boolean }) {
  const dep = DEPS[code]
  const pageDep = dep && depLien && BASES_DEP.includes(basePath) && DEP_PAGES.includes(code) ? `${basePath}/${dep.slug}` : null
  const theme = THEME_BLOG[basePath]
  // Mites : seulement les articles sur les mites, la rubrique « Insectes » est trop large (25/12/2026)
  const articles = ARTICLES.filter((x) => (theme ?? []).includes(x.category) && (basePath !== '/mites' || x.slug.startsWith('mites'))).sort((x, y) => x.slug.localeCompare(y.slug))
  const n = Math.min(6, articles.length)
  const d = articles.length ? h(slug) % articles.length : 0
  const choix = [...articles.slice(d), ...articles.slice(0, d)].slice(0, n)
  // Toutes les villes du même service dans le département, les plus proches d'abord (les 8 premières avec le mot-clé complet)
  // Ordre alphabétique (22/11/2026) ; les 8 plus proches gardent le mot-clé complet et l'épingle
  const parDistance = villesDuDepartement(basePath, slug, code)
  const plusProches = new Set(parDistance.slice(0, 8).map((v) => v.slug))
  const memeDep = parNom(parDistance)
  const pole = code !== '94' ? parNom(villesPoleService(basePath, slug).filter((v) => v.code !== code).slice(0, 5)) : []
  // Villes des autres départements (29/11/2026) : les plus proches, puis une rotation vers le 92 et la grande couronne
  const ailleurs = villesAutresDepartements(basePath, slug, code).filter((v) => !pole.some((p) => p.slug === v.slug))
  const kmTxt = (n: number) => (n < 100 ? ` · ${n.toFixed(1).replace('.', ',')} km` : '')
  if (!dep && !choix.length) return null
  return (
    <>
    {code === '92' && basePath !== '/punaises-de-lit' && <PunaisesPhares92 exclure={slug} fond="#0d0d0d" />}
    {code === '94' && basePath !== '/punaises-de-lit' && <PunaisesPhares92 dep="94" exclure={slug} fond="#0d0d0d" />}
    <section className="py-14 md:py-16 px-4" style={{ background: '#0a0a0a' }}>
      <div className="max-w-5xl mx-auto text-center">
        <LienEcologique basePath={basePath} slug={slug} a={a} />
        {dep && (
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-black text-white mb-4">{mot} {dep.dans}{basePath === '/deratisation' ? ` (${code})` : ''} : {code === '75' ? 'tous nos arrondissements' : 'toutes nos villes'}</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {pageDep && (
                <a href={pageDep} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: 'rgba(232,68,26,0.15)', border: '1px solid rgba(232,68,26,0.4)' }}>
                  {mot} {dep.dans}{basePath === '/deratisation' ? ` (${code})` : ''} <ArrowRight className="w-4 h-4" />
                </a>
              )}
              <a href={`/zones/${dep.slug}`} className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white/80" style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
                Tous nos services {dep.dans} <ArrowRight className="w-4 h-4" />
              </a>
              {PHARES_VILLES.filter((p) => p.code === code && p.base !== basePath && p.slug !== slug).map((p) => (
                <a key={p.base} href={`${p.base}/${p.slug}`} className="ln-pastille">{p.texte}</a>
              ))}
            </div>
            {memeDep.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-black text-white mb-2">{mot} {dep.dans} : nos {memeDep.length} autres villes</h3>
                <p className="text-white/60 text-sm mb-4">Par ordre alphabétique, avec la distance depuis {a.replace(/^(à|au|aux|en) /, '')}. Même protocole, même garantie, même délai d’intervention.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {memeDep.map((v) => (
                    <a key={v.slug} href={`${basePath}/${v.slug}`} className="ln-pastille">
                      {plusProches.has(v.slug) && <MapPin className="w-3 h-3" style={{ color: '#F0562A' }} />}
                      {plusProches.has(v.slug) && !sobre ? `${mot} ${v.nom}` : v.nom}
                      <span>{kmTxt(v.km)}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
              {[
                { href: '/tarifs', label: 'Nos tarifs' },
                { href: '/nos-interventions', label: 'Nos interventions en vidéo' },
                { href: '/services/traitements-sans-produit-chimique', label: 'Traitements sans produit chimique' },
                { href: '/identifier-nuisible', label: 'Identifier un nuisible' },
                { href: '/faq', label: 'Questions fréquentes' },
              ].map((l) => (
                <a key={l.href} href={l.href} className="k-lb">{l.label}</a>
              ))}
            </div>
            {ailleurs.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-black text-white mb-2">{mot} dans les départements voisins</h3>
                <p className="text-white/60 text-sm mb-4">Même équipe, même méthode et même garantie de l’autre côté de la limite départementale.</p>
                {BASES_DEP.includes(basePath) && (
                  <div className="flex flex-wrap justify-center gap-2 mb-3">
                    {Array.from(new Set(ailleurs.map((v) => v.code))).filter((c) => DEPS[c] && DEP_PAGES.includes(c)).map((c) => (
                      <a key={c} href={`${basePath}/${DEPS[c].slug}`} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-white" style={{ background: 'rgba(232,68,26,0.12)', border: '1px solid rgba(232,68,26,0.35)' }}>
                        {mot} {DEPS[c].dans} <ArrowRight className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap justify-center gap-2">
                  {ailleurs.map((v) => (
                    <a key={v.slug} href={`${basePath}/${v.slug}`} className="ln-pastille">
                      {sobre ? v.nom : `${mot} ${v.nom}`} <span>({v.code})</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
            {pole.length > 0 && (
              <div className="mt-8">
                <h3 className="text-lg font-black text-white mb-2">{mot} près de notre base de Saint-Maurice (94)</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {pole.map((v) => (
                    <a key={v.slug} href={`${basePath}/${v.slug}`} className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold hover:text-white transition-colors"
                      style={{ background: 'rgba(232,68,26,0.08)', border: '1px solid rgba(232,68,26,0.3)', color: '#f3c2b3' }}>
                      {v.nom}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {choix.length > 0 && (
          <>
            <h2 className="text-xl md:text-2xl font-black text-white mb-2">{mot} : nos articles pour aller plus loin</h2>
            <p className="text-white/60 text-sm mb-6">Conseils et retours de terrain de nos techniciens, utiles {a} comme partout en Île-de-France.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-left">
              {choix.map((x) => (
                <a key={x.slug} href={`/blog/${x.slug}`} className="group rounded-xl p-4 hover:bg-white/[0.06] cs-carte" >
                  <BookOpen className="w-4 h-4 mb-2" style={{ color: '#F0562A' }} />
                  <span className="block text-white font-bold text-sm leading-snug mb-1">{x.seoTitle}</span>
                  <span className="k-xb" style={{ color: '#F0562A' }}>Lire l’article <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" /></span>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
    </>
  )
}
