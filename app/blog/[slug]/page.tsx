import type { Metadata } from 'next'
import { datesArticle, dateFr } from '@/lib/dates-pages'
import { OG_IMAGE } from '@/lib/seo'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ARTICLES, getArticle, type Block } from '../articles'
import NextImage from 'next/image'
import { PHOTOS_CHANTIERS } from '@/lib/photos-chantiers'
import MediasChantier, { Filigrane } from '@/components/MediasChantier'
import VignettesChantier from '@/components/VignettesChantier'
import VideosEnHaut from '@/components/VideosEnHaut'
import { titreVideo } from '@/lib/titres-video'
import { preload } from 'react-dom'
import { posterVideo } from '@/components/MediasChantier'
import FaqLien from '@/components/FaqLien'
import { ImageCycle } from '@/components/CyclePunaises'
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_CAFARDS } from '@/lib/villes-cafards'
import { VILLES_FOURMIS } from '@/lib/villes-fourmis'
import { VILLES_PUCES } from '@/lib/villes-puces'
import { VILLES_ACARIENS } from '@/lib/villes-acariens'
import { VILLES_CHENILLES } from '@/lib/villes-chenilles'
import { VILLES_FRELONS, frelonsIndexee } from '@/lib/villes-frelons'
import { VILLES_GUEPES } from '@/lib/villes-guepes'
import { plusProches } from '@/lib/centres-villes'
import { codePostal } from '@/lib/codes-postaux'
import { VILLES_DERATISATION } from '@/lib/villes-deratisation'
// « À lire aussi » (13/11/2026) : uniquement des articles du même sujet, les plus récents d'abord.
function articlesLies(slug: string, cat: string) {
  return ARTICLES.filter((x) => x.slug !== slug && x.category === cat).sort((x, y) => y.date.localeCompare(x.date)).slice(0, 6)
}

// Maillage blog → pages ville du même nuisible (12/11/2026) : 16 villes autour de notre base de Saint-Maurice
const VILLES_PAR_THEME: Record<string, { base: string; mot: string; villes: { slug: string; nom: string }[] }> = {
  'Punaises de lit': { base: '/punaises-de-lit', mot: 'Punaises de lit', villes: VILLES_PUNAISES },
  'Cafards': { base: '/cafards', mot: 'Cafards', villes: VILLES_CAFARDS },
  'Fourmis': { base: '/fourmis', mot: 'Fourmis', villes: VILLES_FOURMIS },
  'Puces': { base: '/puces', mot: 'Puces', villes: VILLES_PUCES },
  'Anthrènes': { base: '/anthrenes', mot: 'Anthrènes', villes: VILLES_ANTHRENES },
  'Mites': { base: '/mites', mot: 'Mites', villes: VILLES_MITES },
  'Pigeons': { base: '/depigeonnage', mot: 'Dépigeonnage', villes: VILLES_PIGEONS },
  'Acariens': { base: '/acariens', mot: 'Acariens', villes: VILLES_ACARIENS },
  'Chenilles processionnaires': { base: '/chenilles-processionnaires', mot: 'Chenilles', villes: VILLES_CHENILLES },
  'Guêpes et frelons': { base: '/destruction-nid-frelon', mot: 'Nid de frelons', villes: VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug)) },
  // 13/12/2026 : les articles guêpes renvoient vers les pages /destruction-nid-guepes/[ville] (47 communes du 94)
  'Nids de guêpes': { base: '/destruction-nid-guepes', mot: 'Nid de guêpes', villes: VILLES_GUEPES },
}
// 29/11/2026 (maillage dans tous les sens) : 6 villes autour de Saint-Maurice, puis 10 villes du 92, de Paris et de la grande
// couronne en rotation d'un article à l'autre, pour que chaque page ville reçoive des liens du blog, pas seulement le 94.
const depDe = (slug: string) => (slug.startsWith('paris-') ? '75' : codePostal(slug).slice(0, 2))
function hacherBlog(s: string) { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x }
function rotation<T extends { slug: string }>(liste: T[], cle: string, n: number): T[] {
  const l = [...liste].sort((a, b) => a.slug.localeCompare(b.slug))
  if (!l.length) return []
  const d = hacherBlog(cle) % l.length
  return [...l.slice(d), ...l.slice(0, d)].slice(0, n)
}
// 06/12/2026 : répartition complète. Chaque article d'un même groupe reçoit Saint-Maurice et ses voisines, puis une part
// des autres villes (indice de la ville modulo le nombre d'articles, deux parts par article) : chaque page ville du thème
// reçoit ainsi au moins deux liens du blog, sans que deux articles affichent la même liste.
function villesTournantes<T extends { slug: string }>(villes: T[], cle: string, groupe?: string[]): T[] {
  const base = villes.find((v) => v.slug === 'saint-maurice')
  const proches = plusProches(villes, 'saint-maurice', base ? 5 : 6)
  const pris = new Set([...(base ? [base.slug] : []), ...proches.map((v) => v.slug)])
  const reste = villes.filter((v) => !pris.has(v.slug)).sort((a, b) => a.slug.localeCompare(b.slug))
  const g = groupe && groupe.includes(cle) ? [...groupe].sort() : null
  if (!g || g.length < 2) {
    const du92 = rotation(reste.filter((v) => depDe(v.slug) === '92'), cle, 5)
    du92.forEach((v) => pris.add(v.slug))
    const autres = rotation(reste.filter((v) => !['92', '94'].includes(depDe(v.slug)) && !pris.has(v.slug)), cle + '-autres', 10 - du92.length)
    return [...(base ? [base] : []), ...proches, ...du92, ...autres]
  }
  const n = g.length
  const i = g.indexOf(cle)
  const j = (i + Math.floor(n / 2)) % n
  const part = reste.filter((_, k) => k % n === i || k % n === j)
  return [...(base ? [base] : []), ...proches, ...part]
}
// Groupes d'articles pour la répartition
const estRongeurs = (x: { slug: string; service: { href: string } }) => RONGEURS.test(x.slug) || x.service.href.includes('deratisation')
const parlePunaises = (x: { slug: string; service: { href: string } }) => /punaises?-de-lit|punaises-des-bois/.test(x.slug) || x.service.href.includes('punaises-de-lit') || x.service.href.includes('cryogenie')
const parleGuepes = (slug: string) => /guepe/.test(slug)
// 25/12/2026 : articles « quel insecte ? » très lus, sans thème de pages ville jusqu'ici
const THEMES_EN_PLUS: Record<string, string[]> = {
  'anthrenes-origine-traitement': ['Anthrènes'],
  'mites-vetements-origine-traitement-prevention': ['Mites', 'Anthrènes'],
  'mites-alimentaires-cuisine': ['Mites'],
  'mites-alimentaires-ou-mites-des-vetements-difference': ['Mites'],
  'insecte-marron-maison': ['Punaises de lit', 'Cafards'],
  'insecte-noir-maison': ['Cafards', 'Puces', 'Fourmis'],
  'araignee-violoniste-france': ['Cafards'],
  'moucherons-cuisine': ['Cafards'],
}
// Thèmes de pages ville affichés sous un article : un article guêpes montre les pages guêpes (et frelons s'il parle aussi des frelons)
function themesVilles(a: { slug: string; category: string; service: { href: string } }): string[] {
  const base = a.category === 'Guêpes et frelons' && parleGuepes(a.slug) ? ['Nids de guêpes', ...(/frelon/.test(a.slug) ? [a.category] : [])] : [a.category]
  return Array.from(new Set([...base, ...(THEMES_EN_PLUS[a.slug] ?? []), ...(a.category !== 'Punaises de lit' && parlePunaises(a) ? ['Punaises de lit'] : [])]))
}
function groupeTheme(cat: string): string[] {
  if (cat === 'Punaises de lit') return ARTICLES.filter((x) => x.category === cat || parlePunaises(x)).map((x) => x.slug)
  if (cat === 'Nids de guêpes') return ARTICLES.filter((x) => parleGuepes(x.slug)).map((x) => x.slug)
  if (cat === 'Guêpes et frelons') return ARTICLES.filter((x) => x.category === cat && (!parleGuepes(x.slug) || /frelon/.test(x.slug))).map((x) => x.slug)
  if (cat === 'Mites') return ARTICLES.filter((x) => x.slug.startsWith('mites-')).map((x) => x.slug)
  return ARTICLES.filter((x) => x.category === cat).map((x) => x.slug)
}
function villesTheme(cat: string, article: string) {
  const t = VILLES_PAR_THEME[cat]
  if (!t) return null
  const liste = villesTournantes(t.villes, article, groupeTheme(cat))
  // 11/12/2026 (demande de l'utilisateur) : chaque article punaises lie Boulogne-Billancourt et 3 villes phares du 92 en rotation
  if (cat !== 'Punaises de lit') return { ...t, liste: avecPhares(t.villes, article, groupeTheme(cat), liste) }
  const phares = PHARES_92.map((s) => t.villes.find((v) => v.slug === s)).filter((v): v is { slug: string; nom: string } => !!v)
  const boulogne = phares.filter((v) => v.slug === BOULOGNE)
  // 11/12/2026 : et Créteil + 2 villes phares du 94 en rotation
  const phares94 = PHARES_94.map((s) => t.villes.find((v) => v.slug === s)).filter((v): v is { slug: string; nom: string } => !!v)
  const fixes = [...boulogne, ...rotation(phares.filter((v) => v.slug !== BOULOGNE), article + '-phares', 3), ...phares94.filter((v) => v.slug === CRETEIL), ...rotation(phares94.filter((v) => v.slug !== CRETEIL), article + '-phares94', 2)]
  return { ...t, liste: avecPhares(t.villes, article, groupeTheme(cat), [...fixes, ...liste.filter((v) => !fixes.some((f) => f.slug === v.slug))]) }
}
import IdentifierRongeur from '@/components/blog/IdentifierRongeur'
import EchelleCrottes from '@/components/blog/EchelleCrottes'
import BruitsRongeurs from '@/components/blog/BruitsRongeurs'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import SourcePrefereeGoogle, { SourcePrefereeGoogleHaut } from '@/components/SourcePrefereeGoogle'
import { PHARES_92, BOULOGNE } from '@/lib/phares-92'
import { PHARES_94, CRETEIL } from '@/lib/phares-94'
import { PHARES_FIXES, GRANDES_VILLES, SECTEURS_AISES } from '@/lib/phares-blog'
import { VILLES_ANTHRENES } from '@/lib/villes-anthrenes'
import { VILLES_MITES } from '@/lib/villes-mites'
import { VILLES_PIGEONS } from '@/lib/villes-pigeons'

// Maillage blog → pages dératisation par ville (12/11/2026) : sur chaque article rongeurs,
// les départements et les villes où nos pages sont déjà vues par Google.
const RONGEURS = /(^|-)(rats?|souris|rongeurs?|lerot|deratisation|mulot|campagnol)(-|$)/
// 25/12/2026 : sous chaque article, Paris 15e, Paris 16e et Boulogne, puis 5 des plus grandes villes et 3 secteurs aisés en
// rotation (uniquement les villes qui ont une page pour ce nuisible).
function phares<T extends { slug: string }>(villes: T[], article: string, groupe: string[]): T[] {
  const trouver = (slugs: string[]) => slugs.map((s) => villes.find((v) => v.slug === s)).filter((v): v is T => !!v)
  const g = [...groupe].sort()
  const i = g.includes(article) ? g.indexOf(article) : hacherBlog(article)
  const tour = (l: T[], n: number) => Array.from({ length: Math.min(n, l.length) }, (_, k) => l[(i * n + k) % l.length])
  return [...trouver(PHARES_FIXES), ...tour(trouver(GRANDES_VILLES), 5), ...tour(trouver(SECTEURS_AISES), 3)]
}
function avecPhares<T extends { slug: string }>(villes: T[], article: string, groupe: string[], liste: T[]): T[] {
  const p = phares(villes, article, groupe)
  return [...p, ...liste.filter((v) => !p.some((x) => x.slug === v.slug))]
}
function villesDerat(article: string) {
  const groupe = ARTICLES.filter(estRongeurs).map((x) => x.slug)
  return avecPhares(VILLES_DERATISATION, article, groupe, villesTournantes(VILLES_DERATISATION, article, groupe))
}
const DERAT_DEPS: [string, string][] = [['paris', 'Paris'], ['val-de-marne', 'Val-de-Marne (94)'], ['hauts-de-seine', 'Hauts-de-Seine (92)'], ['seine-saint-denis', 'Seine-Saint-Denis (93)'], ['essonne', 'Essonne (91)'], ['yvelines', 'Yvelines (78)'], ['seine-et-marne', 'Seine-et-Marne (77)'], ['val-d-oise', 'Val-d’Oise (95)']]

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug)
  if (!a) return {}
  const url = `https://allonuisibleidf.fr/blog/${a.slug}`
  const seo = titreVideo(a.slug)?.seo ?? a.seoTitle
  // 07/12/2026 : la photo du chantier sert d'image de partage et d'aperçu (Google Images, Discover, réseaux sociaux)
  const photo = a.photos?.length ? PHOTOS_CHANTIERS[a.photos[0]] : undefined
  const imagePartage = a.ogImage ? { url: a.ogImage, width: 1600, height: 1000, alt: a.seoTitle } : photo ? { url: photo.src, alt: photo.alt } : OG_IMAGE
  return {
    title: seo,
    description: a.description,
    alternates: { canonical: url },
    openGraph: {
      title: seo,
      description: a.description,
      url,
      type: 'article',
      publishedTime: datesArticle(a.slug, a.date).pub,
      modifiedTime: datesArticle(a.slug, a.date).maj,
      locale: 'fr_FR',
      images: [imagePartage],
    },
    ...(a.ogImage || photo ? { twitter: { card: 'summary_large_image' as const, title: seo, description: a.description, images: [imagePartage] } } : {}),
  }
}

// Rendu inline : **gras** et [texte](/lien).
function inline(text: string, keyBase: string) {
  const nodes: React.ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    if (m[1] !== undefined) {
      nodes.push(<strong key={`${keyBase}-b${i}`} style={{ color: '#fff', fontWeight: 700 }}>{m[1]}</strong>)
    } else {
      nodes.push(
        <Link key={`${keyBase}-l${i}`} href={m[3]} style={{ color: '#F0562A', textDecoration: 'underline', textUnderlineOffset: '2px' }}>
          {m[2]}
        </Link>
      )
    }
    last = re.lastIndex
    i++
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

// 17/12/2026 : réponses de FAQ avec **gras** ou [lien](/page) : rendues par inline() à l'affichage,
// texte brut (sans la syntaxe) dans le JSON-LD FAQPage. Avant, la syntaxe s'affichait telle quelle.
function sansMarkdown(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\((.+?)\)/g, '$1')
}

const P = { fontSize: '16px', lineHeight: 1.75, color: 'rgba(255,255,255,0.78)', marginBottom: '18px' } as const

function renderBlock(b: Block, idx: number) {
  const k = `b${idx}`
  switch (b.t) {
    case 'p':
      return <p key={k} style={P}>{inline(b.x, k)}</p>
    case 'h2':
      return <h2 key={k} style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, color: '#fff', marginTop: '48px', marginBottom: '16px', lineHeight: 1.25 }}>{b.x}</h2>
    case 'h3':
      return <h3 key={k} style={{ fontSize: '20px', fontWeight: 700, color: '#fff', marginTop: '32px', marginBottom: '12px' }}>{b.x}</h3>
    case 'ul':
      return (
        <ul key={k} style={{ marginBottom: '18px', paddingLeft: '4px', listStyle: 'none' }}>
          {b.items.map((it, j) => (
            <li key={j} style={{ ...P, marginBottom: '10px', display: 'flex', gap: '12px' }}>
              <span style={{ color: '#F0562A', fontWeight: 900, flexShrink: 0 }}>•</span>
              <span>{inline(it, `${k}-${j}`)}</span>
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol key={k} style={{ marginBottom: '18px', paddingLeft: '4px', listStyle: 'none', counterReset: 'li' }}>
          {b.items.map((it, j) => (
            <li key={j} style={{ ...P, marginBottom: '12px', display: 'flex', gap: '14px' }}>
              <span style={{ color: '#F0562A', fontWeight: 800, flexShrink: 0, minWidth: '24px' }}>{j + 1}.</span>
              <span>{inline(it, `${k}-${j}`)}</span>
            </li>
          ))}
        </ol>
      )
    case 'callout': {
      const tones = {
        warn: { bg: 'rgba(232, 68, 26, 0.08)', bd: 'rgba(232, 68, 26, 0.3)', c: '#E8441A' },
        ok: { bg: 'rgba(34, 197, 94, 0.08)', bd: 'rgba(34, 197, 94, 0.3)', c: '#22c55e' },
        info: { bg: 'rgba(255,255,255,0.04)', bd: 'rgba(255,255,255,0.15)', c: 'rgba(255,255,255,0.9)' },
      }[b.tone]
      return (
        <div key={k} style={{ background: tones.bg, border: `1px solid ${tones.bd}`, borderRadius: '14px', padding: '20px 22px', marginBottom: '24px', marginTop: '8px' }}>
          <p style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: tones.c, marginBottom: '8px' }}>{b.title}</p>
          <p style={{ fontSize: '15px', lineHeight: 1.65, color: 'rgba(255,255,255,0.85)', margin: 0 }}>{inline(b.x, k)}</p>
        </div>
      )
    }
    case 'cycle':
      return <div key={k} style={{ margin: '12px 0 32px', width: 'min(1100px, calc(100vw - 32px))', position: 'relative', left: '50%', transform: 'translateX(-50%)' }}><ImageCycle /></div>
    case 'quiz':
      return <IdentifierRongeur key={k} />
    case 'crottes':
      return <EchelleCrottes key={k} />
    case 'bruits':
      return <BruitsRongeurs key={k} animaux={b.animaux} />
    case 'img':
      return (
        <figure key={k} style={{ margin: '8px auto 28px', maxWidth: '520px', textAlign: 'center' }}>
          <img src={b.src} alt={b.alt} loading="lazy" style={{ width: '100%', borderRadius: '14px', display: 'block' }} />
          <figcaption style={{ fontSize: '14px', lineHeight: 1.6, color: 'rgba(255,255,255,0.75)', marginTop: '10px' }}>{inline(b.legende, k)}</figcaption>
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginTop: '4px' }}>
            Photo : {b.credit}{b.page ? <>, <a href={b.page} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>{b.licence}</a></> : b.licence ? `, ${b.licence}` : ''}{b.page?.includes('wikimedia.org') && ', Wikimedia Commons'}
          </p>
        </figure>
      )
    case 'table':
      return (
        <div key={k} style={{ overflowX: 'auto', marginBottom: '28px', marginTop: '8px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.12)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', minWidth: '420px' }}>
            <thead>
              <tr>
                {b.head.map((h, j) => (
                  <th key={j} scope="col" style={{ textAlign: 'left', padding: '12px 14px', color: '#F0562A', fontWeight: 700, background: 'rgba(232, 68, 26, 0.08)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>{h || <span className="sr-only">Critère</span>}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j}>
                  {r.map((c, ci) => (
                    ci === 0
                      ? <th key={ci} scope="row" style={{ textAlign: 'left', padding: '12px 14px', color: 'rgba(255,255,255,0.78)', borderBottom: '1px solid rgba(255,255,255,0.07)', fontWeight: 600 }}>{inline(c, `${k}-${j}-${ci}`)}</th>
                      : <td key={ci} style={{ padding: '12px 14px', color: 'rgba(255,255,255,0.78)', borderBottom: '1px solid rgba(255,255,255,0.07)', fontWeight: 400 }}>{inline(c, `${k}-${j}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

// 22/12/2026 : contact au premier tiers des guides. Le téléphone n'apparaissait qu'à la toute fin de l'article.
// Pas sur les récits de chantier filmés, ni sur l'article violoniste (1re position sur « recluse méditerranéenne », à ne pas toucher).
function indexContact(a: { slug: string; blocks: Block[]; videos?: unknown[] }) {
  const n = a.blocks.length
  if (n < 12 || (a.videos && a.videos.length > 0) || a.slug === 'araignee-violoniste-france') return n
  for (let i = Math.floor(n * 0.3); i < n * 0.7; i++) if (a.blocks[i].t === 'h2') return i
  return n
}

function ContactMilieu({ service }: { service: { href: string; label: string } }) {
  return (
    <aside aria-label="Nous contacter" style={{ background: 'rgba(232, 68, 26, 0.08)', border: '1px solid rgba(232, 68, 26, 0.3)', borderRadius: '16px', padding: '24px', margin: '40px 0', textAlign: 'center' }}>
      <p style={{ fontSize: '18px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>Un doute sur ce que vous avez vu chez vous ?</p>
      <p style={{ fontSize: '15px', lineHeight: 1.6, color: 'rgba(255,255,255,0.78)', marginBottom: '18px' }}>Envoyez-nous une photo par WhatsApp ou appelez-nous : réponse sous 5 min, devis gratuit.</p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '14px' }}>
        <a href="tel:+33768077219" style={{ display: 'inline-block', background: '#E8441A', color: '#fff', fontWeight: 800, fontSize: '14px', padding: '14px 28px', borderRadius: '10px', textDecoration: 'none' }}>Appeler : 07 68 07 72 19</a>
        <BoutonWhatsApp />
      </div>
      <Link href={service.href} style={{ color: '#F0562A', fontSize: '14px', fontWeight: 700, textDecoration: 'underline' }}>{service.label}</Link>
    </aside>
  )
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug)
  if (!a) notFound()
  const coupe = indexContact(a)

  const url = `https://allonuisibleidf.fr/blog/${a.slug}`
  // Récit filmé : la vidéo est le sujet principal (titre « Vidéo : … » sur deux lignes, vidéo en grand tout en haut)
  const tv = a.videos && a.videos.length > 0 ? titreVideo(a.slug) : undefined
  const titre = tv ? tv.lignes.join(' ') : a.title
  // Image de la vidéo principale chargée en priorité (premier élément visible de la page)
  const posterPrincipal = tv ? posterVideo(a.videos![0]) : undefined
  if (posterPrincipal) preload(posterPrincipal, { as: 'image', fetchPriority: 'high' })
  const SITE = 'https://allonuisibleidf.fr'
  const photosArticle = (a.photos ?? []).map((k) => PHOTOS_CHANTIERS[k]).filter(Boolean)
  const imagesChantier = [...photosArticle.map((p) => SITE + p.src), ...(posterPrincipal && !photosArticle.some((p) => p.src.split('/').pop() === posterPrincipal.split('/').pop()) ? [SITE + posterPrincipal] : [])]
  // Un article sans photo de chantier déclare quand même une image (celle de partage), attendue par Google pour un article
  const imagesArticle = imagesChantier.length ? imagesChantier : [a.ogImage ? (a.ogImage.startsWith('http') ? a.ogImage : SITE + a.ogImage) : `${SITE}/opengraph-image`]
  // Titre déclaré à Google : 110 caractères au plus, sinon le titre court de la page
  const titreDeclare = titre.length <= 110 ? titre : (tv?.seo ?? a.seoTitle)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...photosArticle.map((p, i) => ({
        '@type': 'ImageObject',
        '@id': `${SITE}${p.src}#image`,
        url: SITE + p.src,
        contentUrl: SITE + p.src,
        name: p.legende,
        caption: p.alt,
        description: p.alt,
        inLanguage: 'fr-FR',
        representativeOfPage: i === 0,
        creditText: 'Allo Nuisible IDF',
        copyrightNotice: '© Allo Nuisible IDF',
        creator: { '@type': 'Organization', name: 'Allo Nuisible IDF', url: SITE },
      })),
      {
        '@type': 'Article',
        image: imagesArticle,
        headline: titreDeclare,
        description: a.description,
        datePublished: datesArticle(a.slug, a.date).pub,
        dateModified: datesArticle(a.slug, a.date).maj,
        inLanguage: 'fr-FR',
        author: { '@type': 'Person', name: 'Houssem Hattab', jobTitle: 'Gérant', url: 'https://allonuisibleidf.fr/auteur/houssem-hattab', worksFor: { '@type': 'Organization', name: 'Allo Nuisible IDF', url: 'https://allonuisibleidf.fr' } },
        publisher: { '@type': 'Organization', name: 'Allo Nuisible IDF' },
        mainEntityOfPage: url,
        abstract: sansMarkdown(a.tldr),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://allonuisibleidf.fr' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://allonuisibleidf.fr/blog' },
          { '@type': 'ListItem', position: 3, name: titre, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: a.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: sansMarkdown(f.a) },
        })),
      },
    ],
  }

  // Récits de chantier : mise en page centrée
  const recit = !!(a.videos || a.mediasEnHaut)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main style={{ background: '#0a0a0a', minHeight: '100vh' }}>

        {/* Hero */}
        <section style={{ paddingTop: '120px', paddingBottom: '40px', background: 'linear-gradient(135deg, #0a0a0a 0%, rgba(232, 68, 26, 0.05) 100%)', borderBottom: '1px solid rgba(232, 68, 26, 0.15)' }}>
          <div className="max-w-3xl mx-auto px-4 recit-centre">
            <div style={{ marginBottom: '20px' }}>
              <Link href="/blog" style={{ fontSize: '12px', fontWeight: 600, color: '#F0562A', textDecoration: 'none' }}>← Retour au blog</Link>
            </div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#F0562A', marginBottom: '12px' }}>{a.category}</p>
            <h1 style={{ fontSize: 'clamp(28px, 6vw, 46px)', fontWeight: 900, color: '#fff', lineHeight: 1.15, marginBottom: '16px' }}>{tv ? tv.lignes.map((l, i) => <span key={i} style={{ display: 'block', color: i === 0 ? '#fff' : '#F0562A' }}>{i > 0 ? ' ' : ''}{l}</span>) : a.title}</h1>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '13px', color: 'rgba(255,255,255,0.55)' }}>
              <span>Par <a href="/auteur/houssem-hattab" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'underline' }}>Houssem Hattab</a>, gérant, et nos techniciens certifiés Certibiocide</span>
              <span>·</span>
              <span>Publié le <time dateTime={datesArticle(a.slug, a.date).pub}>{dateFr(datesArticle(a.slug, a.date).pub)}</time>{datesArticle(a.slug, a.date).maj !== datesArticle(a.slug, a.date).pub && <>, mis à jour le <time dateTime={datesArticle(a.slug, a.date).maj}>{dateFr(datesArticle(a.slug, a.date).maj)}</time></>}</span>
              <span>·</span>
              <span>Lecture {a.readMin} min</span>
            </div>
            <SourcePrefereeGoogleHaut />
            {tv && (
              <div id="video" style={{ marginTop: '28px', scrollMarginTop: '90px' }}><VideosEnHaut videos={a.videos!} titre="" sansFond pageActuelle={`/blog/${a.slug}`} grand natif enteteH2 /></div>
            )}
            {(a.videos || a.mediasEnHaut) && !!a.photos?.length && (
              <div style={{ marginTop: '20px' }}>
                <VignettesChantier photos={a.photos} centre={recit} texte="Photos du chantier" />
              </div>
            )}
          </div>
        </section>

        <article className="max-w-3xl mx-auto px-4 recit-centre" style={{ paddingTop: '48px', paddingBottom: '80px' }}>


          {/* EN BREF */}
          <section style={{ background: 'rgba(232, 68, 26, 0.08)', border: '1px solid rgba(232, 68, 26, 0.25)', borderRadius: '16px', padding: '24px', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: '#F0562A', marginBottom: '12px' }}>En bref</h2>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.9)', margin: 0 }}>{inline(a.tldr, 'bref')}</p>
          </section>

          {/* Vidéos du chantier juste sous « En bref », puis les photos (19/11/2026) */}
          {a.videos && a.videos.length > 0 && !tv && (
            <div style={{ marginBottom: '40px' }}><VideosEnHaut videos={a.videos} titre="L’intervention en vidéo" sansFond pageActuelle={`/blog/${a.slug}`} grand /></div>
          )}
          {(a.videos || a.mediasEnHaut) && a.photos && a.photos.length > 0 && (
            <div id="chantier-en-images" style={{ marginBottom: '40px', scrollMarginTop: '90px' }}>
              <MediasChantier photos={a.photos} titre="Le chantier en photos" />
            </div>
          )}

          {a.blocks.slice(0, coupe).map(renderBlock)}
          {coupe < a.blocks.length && <ContactMilieu service={a.service} />}
          {a.blocks.slice(coupe).map((b, i) => renderBlock(b, i + coupe))}

          {/* Vraies photos de chantier (en haut de page quand il y a des vidéos) */}
          {a.photos && !a.videos && !a.mediasEnHaut && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginTop: '40px' }}>
              {a.photos.map((cle) => {
                const p = PHOTOS_CHANTIERS[cle]
                return (
                  <figure key={cle} style={{ margin: 0 }}>
                    <div style={{ position: 'relative', aspectRatio: '3/4', borderRadius: '12px', overflow: 'hidden', background: '#1a1a1a' }}>
                      <NextImage src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 360px" style={{ objectFit: 'cover' }} />
                      <Filigrane />
                    </div>
                    <figcaption style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', marginTop: '8px', lineHeight: 1.5 }}>{p.legende}</figcaption>
                  </figure>
                )
              })}
            </div>
          )}

          {/* Ce qu'on observe sur le terrain (uniquement si un vrai retour d'expérience est fourni) */}
          {a.terrain && (
          <div style={{ borderLeft: '3px solid #E8441A', background: 'rgba(255,255,255,0.03)', borderRadius: '0 12px 12px 0', padding: '22px 24px', marginTop: '48px', marginBottom: '8px' }}>
            <p style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: '#F0562A', marginBottom: '12px' }}>Ce qu'on observe sur le terrain</p>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'rgba(255,255,255,0.85)', fontStyle: 'italic', marginBottom: '12px' }}>« {a.terrain} »</p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', margin: 0 }}>Houssem Hattab, gérant d'Allo Nuisible IDF, et nos techniciens certifiés Certibiocide en Île-de-France</p>
          </div>
          )}

          {/* FAQ */}
          <h2 style={{ fontSize: 'clamp(22px, 4vw, 30px)', fontWeight: 800, color: '#fff', marginTop: '56px', marginBottom: '20px' }}>Questions fréquentes</h2>
          <div style={{ display: 'grid', gap: '14px' }}>
            {a.faq.map((f, j, liste) => (
              <div key={j} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '18px 20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{f.q}</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.65, color: 'rgba(255,255,255,0.72)', margin: 0 }}>{inline(f.a, `faq${j}`)}</p>
                <FaqLien wa={j === liste.length - 1} q={f.q} a={f.a} ctx={{ page: `/blog/${a.slug}` }} />
              </div>
            ))}
          </div>

          {/* Sources */}
          {a.sources.length > 0 && (
            <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <p style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'rgba(255,255,255,0.5)', marginBottom: '10px' }}>Sources</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {a.sources.map((s, j) => (
                  <li key={j} style={{ fontSize: '13px', marginBottom: '6px' }}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Dératisation par ville (articles rongeurs) */}
          {(RONGEURS.test(a.slug) || a.service.href.includes('deratisation')) && (
            <section style={{ marginTop: '48px', textAlign: 'center' }}>
              <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 26px)', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>Dératisation dans votre ville, dès 120 €</h2>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '18px' }}>Rats ou souris chez vous ? Choisissez votre ville ou votre département.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '12px' }}>
                {DERAT_DEPS.map(([s, n]) => (
                  <a key={s} href={`/deratisation/${s}`} style={{ fontSize: '13px', fontWeight: 700, color: '#fff', padding: '7px 14px', borderRadius: '99px', background: 'rgba(232,68,26,0.15)', border: '1px solid rgba(232,68,26,0.4)', textDecoration: 'none' }}>Dératisation {n}</a>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                {villesDerat(a.slug).map(({ slug: s, nom: n }) => (
                  <a key={s} href={`/deratisation/${s}`} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', padding: '6px 13px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.14)', textDecoration: 'none' }}>Dératisation {n}</a>
                ))}
              </div>
            </section>
          )}

          {/* Pages ville du même nuisible */}
          {themesVilles(a).map((cat) => {
            const t = villesTheme(cat, a.slug)
            if (!t) return null
            return (
              <section key={cat} style={{ marginTop: '48px', textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 26px)', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>{t.mot} : nos pages près de chez vous</h2>
                <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '16px' }}>Prix, méthode et délai d'intervention dans votre ville.</p>
                {cat === 'Punaises de lit' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '12px' }}>
                    {DERAT_DEPS.map(([d, n]) => (
                      <a key={d} href={`/punaises-de-lit/${d}`} style={{ fontSize: '13px', fontWeight: 700, color: '#fff', padding: '7px 14px', borderRadius: '99px', background: 'rgba(232,68,26,0.15)', border: '1px solid rgba(232,68,26,0.4)', textDecoration: 'none' }}>Punaises de lit {n}</a>
                    ))}
                  </div>
                )}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
                  {t.liste.map((v) => (
                    <a key={v.slug} href={`${t.base}/${v.slug}`} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', padding: '6px 13px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.14)', textDecoration: 'none' }}>{v.nom}</a>
                  ))}
                </div>
              </section>
            )
          })}

          {/* À lire aussi : articles du même thème (maillage blog, 12/11/2026) */}
          {(() => {
            const lies: { slug: string; seoTitle: string }[] = [...articlesLies(a.slug, a.category), ...(a.category === 'Insectes' ? [{ slug: 'punaise-colza-invasion-idf-2026', seoTitle: 'Punaise de colza : l\'invasion estivale en Île-de-France' }] : []),
              // 30/11/2026 : maillage des articles isolés (moustique tigre : 2 liens entrants, colza : 7)
              ...(['Insectes', 'Guêpes et frelons', 'Chenilles processionnaires', 'Moustiques'].includes(a.category) && a.slug !== 'moustique-tigre-ile-de-france-2026' ? [{ slug: 'moustique-tigre-ile-de-france-2026', seoTitle: 'Moustique tigre en Île-de-France : le bilan 2026' }] : []),
              ...(['Punaises de lit', 'Moustiques'].includes(a.category) ? [{ slug: 'punaise-colza-invasion-idf-2026', seoTitle: 'Punaise de colza ou punaise de lit : les différencier' }] : [])]
            if (!lies.length) return null
            return (
              <section style={{ marginTop: '48px' }}>
                <h2 style={{ fontSize: 'clamp(20px, 3.5vw, 26px)', fontWeight: 800, color: '#fff', marginBottom: '16px', textAlign: 'center' }}>À lire aussi</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px' }}>
                  {lies.map((x) => (
                    <a key={x.slug} href={`/blog/${x.slug}`} style={{ display: 'block', padding: '14px 16px', borderRadius: '12px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', textDecoration: 'none', fontSize: '14px', fontWeight: 700, lineHeight: 1.4 }}>
                      {x.seoTitle}
                      <span style={{ display: 'block', fontSize: '12px', fontWeight: 500, color: '#F0562A', marginTop: '6px' }}>Lire l'article →</span>
                    </a>
                  ))}
                </div>
              </section>
            )
          })()}

          {/* CTA */}
          <section style={{ background: 'rgba(232, 68, 26, 0.1)', border: '2px solid rgba(232, 68, 26, 0.3)', borderRadius: '18px', padding: '36px', marginTop: '56px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>{a.cta.title}</h2>
            <p style={{ fontSize: '15px', lineHeight: 1.6, color: 'rgba(255,255,255,0.78)', marginBottom: '10px', maxWidth: '540px', marginLeft: 'auto', marginRight: 'auto' }}>{a.cta.text}</p>
            <p style={{ fontSize: '14px', fontWeight: 700, color: '#22c55e', marginBottom: '24px' }}>Aucune majoration la nuit, le week-end ni les jours fériés. Véhicule discret (banalisé) sur demande.</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:+33768077219" style={{ display: 'inline-block', background: '#E8441A', color: '#fff', fontWeight: 800, fontSize: '14px', padding: '14px 28px', borderRadius: '10px', textDecoration: 'none' }}>Appeler : 07 68 07 72 19</a>
<BoutonWhatsApp />
              <Link href={a.service.href} style={{ display: 'inline-block', background: 'transparent', color: '#fff', fontWeight: 700, fontSize: '14px', padding: '14px 28px', borderRadius: '10px', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.25)' }}>{a.service.label}</Link>
            </div>
          </section>

          <SourcePrefereeGoogle />

        </article>
      </main>
      <Footer />
    </>
  )
}
