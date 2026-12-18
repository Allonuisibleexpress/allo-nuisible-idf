// 18/12/2026 : blocs « Chiffres clés vérifiés » et « Sources officielles » des pages service (audit 3 sites :
// le concurrent le plus sourcé citait 10 à 11 sources par page service, IDF 0 à 2). Chaque chiffre renvoie
// à sa source (organisme public, loi, université, Wikipédia) : aucune entreprise, aucun média, aucune personne.
// Composant sans état : utilisable dans un composant client comme dans une page serveur.

export type ChiffreCle = { valeur: string; texte: string; source: string; href: string }
export type SourceOfficielle = { org: string; titre: string; href: string; date?: string }
export type BlocChiffres = { titre: string; intro?: string; items: ChiffreCle[] }
export type BlocSources = { titre?: string; intro?: string; items: SourceOfficielle[] }

export function ChiffresCles({ bloc }: { bloc: BlocChiffres }) {
  return (
    <section id="chiffres" className="py-14 md:py-20 px-4 scroll-mt-20 bg-[#0b0b0b]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-4 leading-tight">{bloc.titre}</h2>
        {bloc.intro && <p className="text-white/65 mb-8 max-w-3xl mx-auto leading-relaxed">{bloc.intro}</p>}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {bloc.items.map((c) => (
            <li key={c.valeur + c.texte} className="cs-carte rounded-2xl p-5">
              <p className="text-3xl font-black text-[#F0562A] mb-1">{c.valeur}</p>
              <p className="text-white/80 text-sm leading-relaxed mb-2">{c.texte}</p>
              <p className="text-xs text-white/60">Source : <a href={c.href} rel="noopener" className="underline">{c.source}</a></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function SourcesOfficielles({ bloc }: { bloc: BlocSources }) {
  return (
    <section id="sources" className="py-12 md:py-16 px-4 scroll-mt-20 bg-[#0d0d0d]">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-black text-white mb-3 text-center">{bloc.titre ?? 'Nos sources officielles'}</h2>
        <p className="text-white/65 mb-6 text-center max-w-3xl mx-auto leading-relaxed">{bloc.intro ?? 'Les chiffres et les règles cités sur cette page viennent d’organismes publics, de textes officiels et de publications universitaires. Nous ne citons aucune entreprise.'}</p>
        <ol className="cs-carte rounded-2xl p-5 md:p-6 space-y-2 list-decimal list-inside text-sm text-white/75">
          {bloc.items.map((s) => (
            <li key={s.href}>
              <strong className="text-white">{s.org}</strong>, <a href={s.href} rel="noopener" className="underline text-[#F0562A]">{s.titre}</a>{s.date ? ` (${s.date})` : ''}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
