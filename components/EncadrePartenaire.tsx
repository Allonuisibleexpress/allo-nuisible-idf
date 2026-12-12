// 12/12/2026 : encadrés « Notre partenaire » demandés par l'utilisateur (seules exceptions voulues à la règle « aucune société du secteur citée »).
// Format court voulu par l'utilisateur : le nom de la société, une phrase, un lien naturel dofollow (pas de rel="nofollow" ni "sponsored").
import type { ReactNode } from 'react'

export default function EncadrePartenaire({ nom, debut, href, ancre, fin }: { nom: string; debut: string; href: string; ancre: string; fin?: ReactNode }) {
  return (
    <section className="px-4 pb-10" style={{ background: '#0d0d0d' }} aria-labelledby="notre-partenaire">
      <div className="max-w-3xl mx-auto text-center rounded-2xl p-6" style={{ background: 'rgba(232,68,26,0.06)', border: '1px solid rgba(232,68,26,0.25)' }}>
        <h2 id="notre-partenaire" className="text-xl md:text-2xl font-black text-white mb-3">Notre partenaire</h2>
        <p className="text-white/70 leading-relaxed">
          <strong className="text-white">{nom}</strong>, {debut}{' '}
          <a href={href} className="font-bold underline underline-offset-2" style={{ color: '#F0562A' }}>{ancre}</a>
          {fin ? <> {fin}</> : '.'}
        </p>
      </div>
    </section>
  )
}

// Page /punaises-de-lit/paris : « écologique » défini (sans biocide), comme sur la page cible.
export function PartenaireExpressPunaises() {
  return <EncadrePartenaire nom="Allo Nuisible Express" debut="partenaire très fiable, spécialisé dans le" href="https://allonuisibleexpress.fr/punaises-de-lit-paris/" ancre="traitement écologique des punaises de lit à Paris" fin="(sans biocide, par la vapeur sèche et la cryogénie)." />
}

// Page /services/fourmis
export function PartenaireUrgencesFourmis() {
  return <EncadrePartenaire nom="Urgences Nuisibles" debut="partenaire fiable, spécialisé dans le" href="https://urgencesnuisibles.fr/fourmis" ancre="traitement des fourmis à Paris et en Île-de-France" />
}
