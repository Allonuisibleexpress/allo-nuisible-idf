// Pages « prix par nuisible » (/tarifs/[nuisible], 20/11/2026). Contenu dans lib/prix-nuisibles/.
// Seuls les prix de /tarifs sont affichés (« dès X € » ou « sur devis »). Voir lib/prix-nuisibles/types.ts.
import { SignaturePage } from '@/components/DatesPage'
import { OBJET_PRIX } from '@/lib/prix-liens'
import { notFound } from 'next/navigation'
import UrgenceNuisible, { type FamilleUrgence } from '@/components/UrgenceNuisible'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqBloc from '@/components/FaqBloc'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import { Phone, Check, X as Croix, ArrowRight, MapPin, BookOpen, ShieldCheck, Clock, FileText } from '@/components/icones'
import { pageMetadata, SITE_URL, GERANT } from '@/lib/seo'
import { PAGES_PRIX, getPagePrix } from '@/lib/prix-nuisibles'
import { marche2027, statMarche, RELEVE_PRIX_DATE, RELEVE_PRIX_NB, MOYENNE_MIN } from '@/lib/prix-marche-2027'
import { villesFamille, type FamilleVille } from '@/lib/services-ville'
import { COMMUNES_94 } from '@/lib/communes94'

export const dynamicParams = false
export function generateStaticParams() { return PAGES_PRIX.map((p) => ({ nuisible: p.slug })) }
export function generateMetadata({ params }: { params: { nuisible: string } }) {
  const p = getPagePrix(params.nuisible)
  if (!p) return {}
  return pageMetadata({ title: p.titreSeo, description: p.description, path: `/tarifs/${p.slug}` })
}

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const O = '#F0562A'
// **gras** et [lien](/adresse)
function riche(t: string) {
  return t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((s, i) => {
    if (s.startsWith('**')) return <strong key={i} className="text-white">{s.slice(2, -2)}</strong>
    const l = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (l) return <a key={i} href={l[2]} className="underline underline-offset-2" style={{ color: O }}>{l[1]}</a>
    return s
  })
}
import { DEPS_MITES } from '@/lib/refonte-mites-dep/liste'
const DEPS = [['val-de-marne', 'Val-de-Marne'], ['paris', 'Paris'], ['hauts-de-seine', 'Hauts-de-Seine'], ['seine-saint-denis', 'Seine-Saint-Denis'], ['essonne', 'Essonne'], ['yvelines', 'Yvelines'], ['seine-et-marne', 'Seine-et-Marne'], ['val-d-oise', 'Val-d’Oise']]

export default function PagePrixNuisible({ params }: { params: { nuisible: string } }) {
  const p = getPagePrix(params.nuisible)
  if (!p) notFound()
  const marche = marche2027(p.slug)
  const stat = marche ? statMarche(marche) : null
  // 15/12/2026 : question « prix moyen 2027 » en tête de FAQ (données structurées FAQPage via FaqBloc).
  const objet = OBJET_PRIX[p.slug]
  const minus = (t: string) => (/^[A-Z][0-9]/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1))
  const faq2027 = marche && stat && objet
    ? (stat.moyenne != null
      ? { q: `Quel est le prix moyen d’${objet} en 2027 ?`, a: `En Île-de-France, le prix de départ moyen d’${objet} est de ${stat.moyenne} € TTC : c’est la moyenne des prix publiés par ${stat.nb} entreprises${marche.compare ? ` (${marche.compare})` : ''}, relevés le ${RELEVE_PRIX_DATE}, de ${stat.min} à ${stat.max} €. Chez Allo Nuisible IDF, le prix 2027 démarre à ${marche.notre} € TTC (${minus(marche.inclus)}).` }
      : { q: `Combien coûte ${objet} en 2027 ?`, a: `Chez Allo Nuisible IDF, ${objet} coûte dès ${marche.notre} € TTC en 2027 (${minus(marche.inclus)}). Trop peu d’entreprises publient un prix comparable pour calculer un prix moyen fiable en Île-de-France.` })
    : null
  const villes = p.famille ? villesFamille(p.famille as FamilleVille, 30) : []
  const autres = PAGES_PRIX.filter((x) => x.slug !== p.slug)
  const url = `${SITE_URL}/tarifs/${p.slug}`
  const prixNum = parseFloat(p.prixDes)
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#page`, url, name: p.titreSeo, inLanguage: 'fr-FR', ...(p.slug === 'punaises-de-lit' ? { abstract: p.enBref.map((e) => `${e.q} ${e.r}`).join(' ') } : {}), author: { '@id': GERANT['@id'] }, about: { '@id': `${url}#service` } },
    { '@type': 'Service', '@id': `${url}#service`, name: p.h1, provider: { '@id': `${SITE_URL}/#entreprise` }, areaServed: { '@type': 'AdministrativeArea', name: 'Île-de-France' },
      offers: { '@type': 'Offer', priceCurrency: 'EUR', price: prixNum, priceSpecification: { '@type': 'PriceSpecification', minPrice: prixNum, priceCurrency: 'EUR', valueAddedTaxIncluded: true }, availability: 'https://schema.org/InStock', priceValidUntil: '2027-12-31' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL }, { '@type': 'ListItem', position: 2, name: 'Tarifs', item: `${SITE_URL}/tarifs` }, { '@type': 'ListItem', position: 3, name: `Prix ${p.nom}`, item: url }] },
  ] }
  const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="text-2xl md:text-3xl font-black text-white mb-5 text-center">{children}</h2>
  const Para = ({ t }: { t: string }) => <p className="text-white/75 leading-relaxed mb-4">{riche(t)}</p>

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main style={{ background: '#080808' }}>
        {/* Haut de page */}
        <section className="pt-8 md:pt-12 pb-10 px-4 text-center">
          <nav aria-label="Fil d’Ariane" className="text-xs text-white/60 mb-5"><a href="/" className="hover:text-white">Accueil</a> › <a href="/tarifs" className="hover:text-white">Tarifs</a> › <span className="text-white/80">Prix {p.nom}</span></nav>
          <p className="mb-4"><span className="inline-block rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-widest" style={{ color: O, background: 'rgba(232,68,26,0.12)', border: '1px solid rgba(232,68,26,0.3)' }}>Tarifs 2027</span></p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-5 max-w-4xl mx-auto">{p.h1}</h1>
          <p className="mb-5"><span className="text-white/70 font-bold mr-2">À partir de</span><span className="font-black text-5xl md:text-6xl align-middle" style={{ color: O }}>{p.prixDes}</span><span className="text-white/80 font-bold ml-2">TTC en 2027</span></p>
          {stat?.moyenne != null && (
            <p className="text-white/75 text-sm max-w-2xl mx-auto mb-6 leading-relaxed">
              Prix moyen du marché en Île-de-France : <strong className="text-white">{stat.moyenne} €</strong> (prix de départ publiés par {stat.nb} entreprises, de {stat.min} à {stat.max} €, relevés le {RELEVE_PRIX_DATE}). <a href="#prix-2027-marche" className="underline underline-offset-2" style={{ color: O }}>Voir la comparaison</a>
            </p>
          )}
          <ul className="flex flex-wrap justify-center gap-2 mb-7 text-sm">
            {[`Devis gratuit avant intervention`, 'Aucune majoration nuit, week-end et jours fériés', `Garantie ${p.garantie}`, 'Techniciens Certibiocide'].map((b) => (
              <li key={b} className="rounded-full px-3.5 py-1.5 text-white/85 cs-carte" >{b}</li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#devis" className="inline-flex items-center gap-2 font-black text-white px-6 py-3.5 rounded-xl text-sm" style={{ background: '#B8330D' }}>Mon devis gratuit <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
            <a href="tel:+33768077219" className="inline-flex items-center gap-2 font-bold text-white px-6 py-3.5 rounded-xl text-sm cs-carte" ><Phone className="w-4 h-4" aria-hidden="true" />07 68 07 72 19</a>
            <BoutonWhatsApp sujet={`prix ${p.nom}`} />
          </div>
        </section>

        {/* En bref */}
        <section className="px-4 pb-10" aria-labelledby="en-bref-prix">
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
            <h2 id="en-bref-prix" className="text-xs font-bold uppercase tracking-widest mb-4 text-center" style={{ color: O }}>En bref</h2>
            <dl className="space-y-3">
              {p.enBref.map(({ q, r }) => (<div key={q}><dt className="font-black text-white">{q}</dt><dd className="text-white/80 leading-relaxed">{r}</dd></div>))}
            </dl>
          </div>
        </section>

        {/* Prix 2027 face au marché (15/12/2026, lib/prix-marche-2027.ts) */}
        {marche && stat && (
          <section id="prix-2027-marche" className="px-4 pb-12 scroll-mt-24" aria-labelledby="titre-prix-2027">
            <div className="max-w-4xl mx-auto">
              <h2 id="titre-prix-2027" className="text-2xl md:text-3xl font-black text-white mb-6 text-center">Prix {p.nom} en <span style={{ color: O }}>2027</span> : notre tarif face au prix moyen</h2>
              <div className={`grid gap-3 mb-6 text-center ${stat.moyenne != null ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                <div className="rounded-2xl p-5" style={{ background: 'rgba(232,68,26,0.08)', border: '1px solid rgba(232,68,26,0.3)' }}>
                  <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">Notre prix 2027</p>
                  <p><span className="text-white/60 text-sm font-semibold">dès </span><span className="font-black text-4xl" style={{ color: O }}>{marche.notre} €</span></p>
                  <p className="text-white/60 text-xs mt-1">TTC</p>
                </div>
                <div className="rounded-2xl p-5 cs-carte" >
                  <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">Prix moyen du marché</p>
                  {stat.moyenne != null
                    ? (<><p className="font-black text-4xl text-white">{stat.moyenne} €</p><p className="text-white/60 text-xs mt-1">TTC, prix de départ</p></>)
                    : (<p className="font-bold text-white text-base leading-snug mt-2">Pas assez de prix publiés pour une moyenne fiable</p>)}
                </div>
                {stat.moyenne != null && (
                  <div className="rounded-2xl p-5 cs-carte" >
                    <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">Prix de départ publiés</p>
                    <p className="font-black text-2xl text-white">{stat.min} à {stat.max} €</p>
                    <p className="text-white/60 text-xs mt-1">{stat.nb} entreprises d’Île-de-France</p>
                  </div>
                )}
              </div>
              <div className="rounded-2xl p-5 md:p-6 mb-4 cs-carte" >
                <h3 className="font-black text-white mb-2">Pourquoi ce prix ?</h3>
                <p className="text-white/75 leading-relaxed mb-3">{marche.pourquoi}</p>
                <p className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: O }}>Compris dans notre prix de départ</p>
                <p className="text-white/85 text-sm font-bold">{marche.inclus}.</p>
              </div>
              <p className="text-white/60 text-xs leading-relaxed text-center max-w-3xl mx-auto">
                Méthode : le {RELEVE_PRIX_DATE}, nous avons relevé les prix TTC « à partir de » publiés sur leurs pages de tarifs par {RELEVE_PRIX_NB} autres entreprises de lutte contre les nuisibles d’Île-de-France, pour un particulier{marche.compare ? ` (${marche.compare})` : ''}. Le prix moyen est la moyenne de ces prix de départ, arrondie à l’euro, donnée seulement quand au moins {MOYENNE_MIN} entreprises publient un prix comparable. Prix hors taxes et prix au mètre exclus. <a href="/tarifs#prix-moyen-2027" className="underline underline-offset-2" style={{ color: O }}>Comparer les prix 2027 de tous les nuisibles</a>
              </p>
            </div>
          </section>
        )}

        {/* Introduction */}
        <section className="px-4 pb-12">
          <div className="max-w-3xl mx-auto">{p.intro.map((t) => <Para key={t.slice(0, 30)} t={t} />)}</div>
        </section>

        {/* Grille */}
        <section className="px-4 py-14" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto">
            <H2>{OBJET_PRIX[p.slug] ? `Combien coûte ${OBJET_PRIX[p.slug]} en Île-de-France ?` : `Grille de prix : ${p.nom}`}</H2>
            <div className="overflow-x-auto rounded-2xl cs-carte" >
              <table className="w-full text-sm text-left">
                <caption className="sr-only">Prix d’un traitement : {p.nom}, selon la situation</caption>
                <thead><tr className="text-white" style={{ background: 'rgba(232,68,26,0.12)' }}><th scope="col" className="px-4 py-3 font-black">Situation</th><th scope="col" className="px-4 py-3 font-black">Prix TTC</th><th scope="col" className="px-4 py-3 font-black">Ce qui est compris</th></tr></thead>
                <tbody>
                  {p.grille.map((g) => (
                    <tr key={g.situation} className="border-t border-white/10 text-white/80"><th scope="row" className="px-4 py-3 font-bold text-white">{g.situation}</th><td className="px-4 py-3 font-black whitespace-nowrap" style={{ color: O }}>{g.prix}</td><td className="px-4 py-3">{g.inclus}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-white/60 text-sm mt-4 text-center">Prix TTC, identiques de jour comme de nuit, en semaine comme le week-end et les jours fériés. Le prix exact est confirmé dans le devis gratuit, avant l’intervention.</p>
          </div>
        </section>

        {/* Inclus / non inclus */}
        <section className="px-4 py-14">
          <div className="max-w-5xl mx-auto">
            <H2>Ce que comprend le prix, et ce qu’il ne comprend pas</H2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 cs-carte" ><h3 className="font-black text-white mb-3">Compris dans le prix</h3><ul className="grid gap-2">{p.inclus.map((t) => <li key={t} className="flex gap-2 text-white/80 text-sm leading-relaxed"><Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#3DDC84' }} aria-hidden="true" /><span>{riche(t)}</span></li>)}</ul></div>
              <div className="rounded-2xl p-5 cs-carte" ><h3 className="font-black text-white mb-3">Pas compris, ou sur devis</h3><ul className="grid gap-2">{p.nonInclus.map((t) => <li key={t} className="flex gap-2 text-white/80 text-sm leading-relaxed"><Croix className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: O }} aria-hidden="true" /><span>{riche(t)}</span></li>)}</ul></div>
            </div>
          </div>
        </section>

        {/* Facteurs */}
        <section className="px-4 py-14" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto">
            <H2>Ce qui fait varier le prix : {p.nom}</H2>
            <div className="grid gap-4">
              {p.facteurs.map((f) => <div key={f.t} className="rounded-2xl p-5 cs-carte" ><h3 className="font-black text-white mb-2">{f.t}</h3><p className="text-white/75 text-sm leading-relaxed">{riche(f.x)}</p></div>)}
            </div>
          </div>
        </section>

        {/* Méthodes */}
        <section className="px-4 py-14">
          <div className="max-w-4xl mx-auto">
            <H2>{p.methodes.titre}</H2>
            <div className="max-w-3xl mx-auto"><Para t={p.methodes.intro} /></div>
            <div className="overflow-x-auto rounded-2xl mb-6 cs-carte" >
              <table className="w-full text-sm text-left">
                <caption className="sr-only">Méthodes et prix</caption>
                <thead><tr className="text-white" style={{ background: 'rgba(232,68,26,0.12)' }}><th scope="col" className="px-4 py-3 font-black">Méthode</th><th scope="col" className="px-4 py-3 font-black">Quand la choisir</th><th scope="col" className="px-4 py-3 font-black">Prix</th></tr></thead>
                <tbody>{p.methodes.lignes.map((l) => <tr key={l.methode} className="border-t border-white/10 text-white/80"><th scope="row" className="px-4 py-3 font-bold text-white">{l.methode}</th><td className="px-4 py-3">{l.quand}</td><td className="px-4 py-3 whitespace-nowrap">{l.prix}</td></tr>)}</tbody>
              </table>
            </div>
            <div className="max-w-3xl mx-auto">{p.methodes.apres.map((t) => <Para key={t.slice(0, 30)} t={t} />)}</div>
          </div>
        </section>

        {/* Exemples */}
        <section className="px-4 py-14" style={{ background: '#0d0d0d' }}>
          <div className="max-w-5xl mx-auto">
            <H2>Exemples de situations et de prix</H2>
            <div className="grid md:grid-cols-2 gap-4">
              {p.exemples.map((e) => <div key={e.t} className="rounded-2xl p-5 cs-carte" ><h3 className="font-black text-white mb-2">{e.t}</h3><p className="text-white/75 text-sm leading-relaxed">{riche(e.x)}</p></div>)}
            </div>
          </div>
        </section>

        {/* Soi-même */}
        <section className="px-4 py-14">
          <div className="max-w-3xl mx-auto">
            <H2>Faire soi-même ou appeler un professionnel ?</H2>
            {p.soiMeme.map((t) => <Para key={t.slice(0, 30)} t={t} />)}
          </div>
        </section>

        {/* Économiser */}
        <section className="px-4 py-14" style={{ background: '#0d0d0d' }}>
          <div className="max-w-4xl mx-auto">
            <H2>Comment payer moins cher, sans rater le traitement</H2>
            <div className="grid md:grid-cols-2 gap-4">
              {p.economiser.map((e) => <div key={e.t} className="rounded-2xl p-5 cs-carte" ><h3 className="font-black text-white mb-2">{e.t}</h3><p className="text-white/75 text-sm leading-relaxed">{riche(e.x)}</p></div>)}
            </div>
          </div>
        </section>

        {/* Qui paie */}
        <section className="px-4 py-14">
          <div className="max-w-3xl mx-auto">
            <H2>Qui paie : locataire, propriétaire, copropriété ?</H2>
            {p.quiPaie.map((t) => <Para key={t.slice(0, 30)} t={t} />)}
          </div>
        </section>

        {/* Déroulé */}
        <section className="px-4 py-14" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto">
            <H2>Du devis à la garantie : ce que vous payez, étape par étape</H2>
            <ol className="grid gap-3">
              {p.deroule.map((d, i) => <li key={d.t} className="rounded-2xl p-5 flex gap-4 cs-carte" ><span className="w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center font-black text-white" style={{ background: '#B8330D' }}>{i + 1}</span><div><h3 className="font-black text-white mb-1">{d.t}</h3><p className="text-white/75 text-sm leading-relaxed">{riche(d.x)}</p></div></li>)}
            </ol>
          </div>
        </section>

        {/* Sections longues propres au nuisible */}
        {(p.complements ?? []).map((c, i) => (
          <section key={c.titre} className="px-4 py-14" style={{ background: i % 2 ? '#0d0d0d' : '#080808' }}>
            <div className="max-w-3xl mx-auto"><H2>{c.titre}</H2>{c.paras.map((t) => <Para key={t.slice(0, 30)} t={t} />)}
              {c.img && (
                <figure className="my-6 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img.src} alt={c.img.alt} loading="lazy" className="mx-auto rounded-2xl w-auto max-w-full" style={{ maxHeight: 460 }} />
                  <figcaption className="text-white/60 text-sm mt-3">{riche(c.img.legende)}</figcaption>
                </figure>
              )}
              {c.table && (
                <div className="overflow-x-auto rounded-2xl my-6 cs-carte" tabIndex={0} role="region" aria-label={c.titre}>
                  <table className="w-full text-sm text-left">
                    <thead><tr className="text-white" style={{ background: 'rgba(232,68,26,0.12)' }}>{c.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-black">{h}</th>)}</tr></thead>
                    <tbody>{c.table.rows.map((r) => <tr key={r[0]} className="border-t border-white/10 text-white/80">{r.map((x, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 font-bold text-white">{riche(x)}</th> : <td key={j} className="px-4 py-3">{riche(x)}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
              {(c.apres ?? []).map((t) => <Para key={t.slice(0, 30)} t={t} />)}
            </div>
          </section>
        ))}

        {/* Pièges */}
        <section className="px-4 py-14">
          <div className="max-w-3xl mx-auto">
            <H2>Les pièges à éviter sur le prix</H2>
            {p.pieges.map((t) => <Para key={t.slice(0, 30)} t={t} />)}
            <Para t={`Avant de signer, vérifiez toujours le nom de l’entreprise, son adresse et son numéro SIRET, et demandez un devis écrit. Pour reconnaître les pratiques abusives, lisez notre article sur [les arnaques à la dératisation et aux nuisibles](/blog/arnaques-deratisation-nuisibles).`} />
          </div>
        </section>

        {/* 28/11/2026 : urgence, traitement, société, exterminateur (mots-clés demandés) ; dératisation : déjà couverte */}
        {(({ 'punaises-de-lit': 'punaises', cafards: 'cafards', puces: 'puces', mites: 'mites', fourmis: 'fourmis', acariens: 'acariens', anthrenes: 'anthrenes', 'chenilles-processionnaires': 'chenilles', 'guepes-frelons': 'frelons' }) as Record<string, FamilleUrgence>)[p.slug] && (
          <UrgenceNuisible famille={(({ 'punaises-de-lit': 'punaises', cafards: 'cafards', puces: 'puces', mites: 'mites', fourmis: 'fourmis', acariens: 'acariens', anthrenes: 'anthrenes', 'chenilles-processionnaires': 'chenilles', 'guepes-frelons': 'frelons' }) as Record<string, FamilleUrgence>)[p.slug]} slug={`tarifs-${p.slug}`} a="en Île-de-France" variante={2} />
        )}
        {/* Nos engagements prix */}
        <section className="px-4 py-14" style={{ background: '#0d0d0d' }}>
          <div className="max-w-5xl mx-auto">
            <H2>Nos engagements sur le prix</H2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { i: FileText, t: 'Prix annoncé avant', x: 'Par téléphone ou sur photo, puis confirmé dans le devis gratuit. Vous décidez ensuite.' },
                { i: Clock, t: 'Aucune majoration', x: 'Même prix la nuit, le week-end et les jours fériés. Un nuisible n’attend pas le lundi.' },
                { i: ShieldCheck, t: `Garantie ${p.garantie}`, x: 'Si le problème revient pendant la garantie, nous revenons sans supplément.' },
                { i: MapPin, t: 'Une entreprise locale', x: 'Basée à Saint-Maurice (94), pas une plateforme qui revend votre demande.' },
              ].map(({ i: I, t, x }) => <li key={t} className="rounded-2xl p-5 cs-carte" ><I className="w-5 h-5 mb-2" style={{ color: O }} aria-hidden="true" /><h3 className="font-black text-white mb-1">{t}</h3><p className="k-p7">{x}</p></li>)}
            </ul>
          </div>
        </section>

        {/* Prix par ville */}
        {villes.length === 0 && !p.depBase && (
          <section className="px-4 py-14">
            <div className="max-w-5xl mx-auto text-center">
              <H2>Prix {p.nom} dans votre ville</H2>
              <p className="text-white/65 mb-6">Le prix est le même dans toute l’Île-de-France. Nos pages par département et par commune présentent nos interventions près de chez vous.</p>
              <ul className="flex flex-wrap justify-center gap-2 mb-5">
                {[...DEPS, ['val-d-oise', 'Val-d’Oise']].map(([s, n]) => <li key={s}><a href={`/zones/${s}`} className="inline-block text-sm font-bold text-white/85 hover:text-white rounded-full px-4 py-2 cs-carte" >{n}</a></li>)}
              </ul>
              <ul className="flex flex-wrap justify-center gap-1.5">
                {COMMUNES_94.map((c) => <li key={c.slug}><a href={`/zones/val-de-marne/${c.slug}`} className="inline-flex items-center gap-1 text-xs text-white/75 hover:text-white rounded-full px-3 py-1.5" style={{ border: '1px solid rgba(255,255,255,0.14)' }}><MapPin className="w-3 h-3" style={{ color: O }} aria-hidden="true" />{c.nom}</a></li>)}
              </ul>
            </div>
          </section>
        )}
        {(villes.length > 0 || p.depBase) && (
          <section className="px-4 py-14">
            <div className="max-w-5xl mx-auto text-center">
              <H2>Prix {p.nom} dans votre ville</H2>
              <p className="text-white/65 mb-6">Le prix est le même dans toute l’Île-de-France. Chaque page ville détaille le contexte local et nos interventions sur place.</p>
              {p.depBase && (
                <ul className="flex flex-wrap justify-center gap-2 mb-5">
                  {DEPS.filter(([s]) => p.depBase !== '/mites' || DEPS_MITES.some((x) => x === s)).map(([s, n]) => <li key={s}><a href={`${p.depBase}/${s}`} className="inline-block text-sm font-bold text-white/85 hover:text-white rounded-full px-4 py-2 cs-carte" >{n}</a></li>)}
                </ul>
              )}
              <ul className="flex flex-wrap justify-center gap-1.5">
                {villes.map((v) => <li key={v.href}><a href={v.href} className="inline-flex items-center gap-1 text-xs text-white/75 hover:text-white rounded-full px-3 py-1.5" style={{ border: '1px solid rgba(255,255,255,0.14)' }}><MapPin className="w-3 h-3" style={{ color: O }} aria-hidden="true" />{v.nom}</a></li>)}
              </ul>
            </div>
          </section>
        )}

        <FaqBloc titre={`Questions sur le prix : ${p.nom}`} items={faq2027 ? [faq2027, ...p.faq] : p.faq} page={`/tarifs/${p.slug}`} fond="#0d0d0d" />

        {p.sources && (
          <section className="px-4 pt-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-black text-white text-lg mb-3">Sources</h2>
              <ul className="grid gap-1.5 text-sm">{p.sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-white/75 hover:text-white">{x.label}</a></li>)}</ul>
            </div>
          </section>
        )}

        {/* Guides et autres prix */}
        <section className="px-4 py-14">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-5 cs-carte" >
              <h2 className="font-black text-white text-lg mb-3">Pour aller plus loin</h2>
              <ul className="grid gap-2 text-sm">
                <li><a href={p.service} className="inline-flex items-center gap-1.5 underline underline-offset-2 text-white/85 hover:text-white"><ArrowRight className="w-3.5 h-3.5" style={{ color: O }} aria-hidden="true" />{p.slug === 'punaises-de-lit' ? 'Traitement des punaises de lit : notre service, nos méthodes et l’intervention' : `Notre service : ${p.nom}`}</a></li>
                {p.guides.map((g) => <li key={g.href}><a href={g.href} className="inline-flex items-center gap-1.5 underline underline-offset-2 text-white/85 hover:text-white"><BookOpen className="w-3.5 h-3.5" style={{ color: O }} aria-hidden="true" />{g.label}</a></li>)}
              </ul>
            </div>
            <div className="rounded-2xl p-5 cs-carte" >
              <h2 className="font-black text-white text-lg mb-3">Les prix des autres nuisibles</h2>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                {autres.map((a) => <li key={a.slug}><a href={`/tarifs/${a.slug}`} className="underline underline-offset-2 text-white/85 hover:text-white">Prix {a.nom} 2027 : dès {a.prixDes}</a></li>)}
                <li><a href="/tarifs" className="underline underline-offset-2 font-bold" style={{ color: O }}>Tous nos tarifs 2027</a></li>
              </ul>
            </div>
          </div>
          <p className="text-center text-white/60 text-sm mt-8">Page rédigée par <a href="/auteur/houssem-hattab" className="underline">Houssem Hattab</a>, gérant d’Allo Nuisible IDF. Tarifs 2027, mis à jour le 15 décembre 2026.</p>
        </section>
        <SignaturePage chemin={`/tarifs/${params.nuisible}`} />
      </main>
      <Footer />
    </>
  )
}
