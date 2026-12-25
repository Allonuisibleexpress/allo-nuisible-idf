// Page d'un secteur professionnel (25/12/2026) : rendu serveur, aucune partie interactive propre à la page.
import LiensSecteursPro from '@/components/LiensSecteursPro'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FaqBloc from '@/components/FaqBloc'
import SectionsTexte from '@/components/SectionsTexte'
import { ChiffresCles, SourcesOfficielles } from '@/components/ChiffresSources'
import { enrichi } from '@/components/ArticleService'
import { DatesTexte, pageLd } from '@/components/DatesPage'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import { Phone, Check, ArrowRight } from '@/components/icones'
import { ENTREPRISE } from '@/lib/entreprise'
import { SITE_URL, GERANT_NOM } from '@/lib/seo'
import type { FichePro } from '@/lib/pros/types'

const TEL = 'tel:+33768077219'
const NUMERO = '07 68 07 72 19'
export default function PagePro({ f, voisins }: { f: FichePro; voisins: FichePro[] }) {
  const chemin = `/professionnels/${f.slug}`
  const url = SITE_URL + chemin
  const nom = `${f.h1} ${f.h1Orange}`
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { ...pageLd(chemin, nom, f.maj), '@context': undefined },
      ENTREPRISE,
      { '@type': 'Service', '@id': `${url}#service`, name: nom, serviceType: 'Lutte contre les nuisibles pour professionnels', audience: { '@type': 'BusinessAudience', name: f.nom }, url, description: f.description, provider: { '@id': `${SITE_URL}/#entreprise` }, areaServed: { '@type': 'AdministrativeArea', name: 'Île-de-France' } },
      { '@type': 'BreadcrumbList', itemListElement: [['Accueil', SITE_URL], ['Professionnels', `${SITE_URL}/professionnels`], [f.nom, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    ],
  }
  const appel = (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a href={TEL} className="inline-flex items-center gap-2.5 font-black text-white px-7 py-4 rounded-2xl text-sm bg-[#D23C14] hover:brightness-110"><Phone className="w-4 h-4" />Devis gratuit : {NUMERO}</a>
      <BoutonWhatsApp />
    </div>
  )
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Navbar />
      <main className="pro">
        <section className="pt-8 md:pt-12 pb-14 px-4 text-center pro-haut">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Fil d'Ariane" className="text-xs text-white/60 mb-6"><a href="/" className="hover:text-white">Accueil</a> / <a href="/professionnels" className="hover:text-white">Professionnels</a> / <span className="text-white/80">{f.nom}</span></nav>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-5 tracking-tight">{f.h1.replace(/ :$/, '\u00a0:')} <span className="text-[#F0562A]">{f.h1Orange}</span></h1>
            <p className="text-xs text-white/60 mb-5">Rédigé par <a href="/auteur/houssem-hattab" rel="author" className="underline">{GERANT_NOM}</a>, gérant d’Allo Nuisible IDF. <DatesTexte chemin={chemin} maj={f.maj} /></p>
            <p className="text-lg text-white/75 max-w-2xl mx-auto mb-8 leading-relaxed">{enrichi(f.accroche)}</p>
            {appel}
            <p className="text-white/60 text-sm mt-5">Réponse en 5 min · 7j/7 · Aucune majoration nuit, week-end et jours fériés</p>
          </div>
        </section>
        <section className="px-4 pb-14 pro-haut2">
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7 pro-bref">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-3 text-center text-[#F0562A]">En bref</h2>
            <ul className="space-y-2">{f.enBref.map((t) => <li key={t} className="flex items-start gap-2.5 text-white/85 text-sm md:text-base leading-relaxed"><Check className="w-4 h-4 mt-1 flex-shrink-0 text-[#F0562A]" /><span>{enrichi(t)}</span></li>)}</ul>
          </div>
        </section>
        <ChiffresCles bloc={f.chiffres} />
        <SectionsTexte blocs={f.blocs} milieu={appel} />
        <FaqBloc page={chemin} titre={f.faqTitre} items={f.faq} />
        <section className="py-14 px-4 bg-[#0d0d0d]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6">Les autres établissements que nous protégeons</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-left">
              {voisins.map((v) => <a key={v.slug} href={`/professionnels/${v.slug}`} className="k-ml"><span><strong className="text-white block">{v.nom}</strong><span className="text-white/65 text-sm">{v.resume}</span></span><ArrowRight className="w-4 h-4 flex-shrink-0 text-[#F0562A]" /></a>)}
            </div>
            <p className="mt-6"><a href="/professionnels" className="font-bold underline underline-offset-4 text-[#F0562A]">Tous nos secteurs professionnels</a></p>
          </div>
        </section>
        <LiensSecteursPro sauf={f.slug} titre="Tous les secteurs, en un clic" />
        <SourcesOfficielles bloc={f.sources} />
        <section className="py-16 px-4 text-center bg-[#080808]">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight max-w-3xl mx-auto">{f.ctaTitre}</h2>
          <p className="text-white/70 mb-8">Devis gratuit · Attestation après chaque passage · Toute l’Île-de-France</p>
          {appel}
        </section>
      </main>
      <Footer />
    </>
  )
}
