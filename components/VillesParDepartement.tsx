// Accueil : nos départements, nuisible par nuisible.
// Historique : 29/11/2026, la page d'accueil reliait chaque page ville dératisation, punaises de lit, guêpes et frelons
// (684 liens dans ce seul bloc, 807 liens sur l'accueil). 18/12/2026, demande de l'utilisateur après l'audit comparatif
// (« règle le problème qui dilue ma force, j'ai trop de liens ») : le bloc ne garde que les pages département, 5 nuisibles
// × 8 départements = 40 liens. Chaque page département relie toutes ses villes : aucune page ville ne perd son chemin
// depuis l'accueil (accueil → département → ville), mais la force de l'accueil se répartit sur 40 pages au lieu de 684.
const DEPS: { slug: string; nom: string; court: string }[] = [
  { slug: 'paris', nom: 'Paris (75)', court: 'Paris' },
  { slug: 'hauts-de-seine', nom: 'Hauts-de-Seine (92)', court: '92' },
  { slug: 'val-de-marne', nom: 'Val-de-Marne (94)', court: '94' },
  { slug: 'seine-saint-denis', nom: 'Seine-Saint-Denis (93)', court: '93' },
  { slug: 'essonne', nom: 'Essonne (91)', court: '91' },
  { slug: 'yvelines', nom: 'Yvelines (78)', court: '78' },
  { slug: 'seine-et-marne', nom: 'Seine-et-Marne (77)', court: '77' },
  { slug: 'val-d-oise', nom: 'Val-d’Oise (95)', court: '95' },
]
const SERVICES: { base: string; nom: string }[] = [
  { base: 'deratisation', nom: 'Dératisation' },
  { base: 'punaises-de-lit', nom: 'Punaises de lit' },
  { base: 'destruction-nid-guepes', nom: 'Nid de guêpes' },
  { base: 'destruction-nid-frelon', nom: 'Nid de frelons' },
  { base: 'cafards', nom: 'Cafards' },
]

export default function VillesParDepartement() {
  return (
    <section className="py-16 md:py-20 px-4" style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: '#F0562A' }}>Toute l’Île-de-France</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
            Dératisation, punaises de lit, guêpes et frelons : <span style={{ color: '#F0562A' }}>toutes nos villes</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">Choisissez votre département et le nuisible : chaque page liste toutes les villes où nous intervenons, avec le traitement adapté.</p>
        </div>
        <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <table className="w-full text-sm text-left min-w-[720px]">
            <caption className="sr-only">Nos pages par département et par nuisible en Île-de-France</caption>
            <thead style={{ background: 'rgba(232,68,26,0.08)' }}>
              <tr className="text-white">
                <th scope="col" className="px-4 py-3 font-black">Département</th>
                {SERVICES.map((s) => <th key={s.base} scope="col" className="px-4 py-3 font-black">{s.nom}</th>)}
              </tr>
            </thead>
            <tbody>
              {DEPS.map((d) => (
                <tr key={d.slug} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <th scope="row" className="px-4 py-3 text-white font-bold whitespace-nowrap">{d.nom}</th>
                  {SERVICES.map((s) => (
                    <td key={s.base} className="px-4 py-3">
                      <a href={`/${s.base}/${d.slug}`} className="ln-puce inline-block whitespace-nowrap">{s.nom} {d.court}</a>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
