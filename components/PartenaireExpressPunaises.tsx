// 12/12/2026 : encadré « Notre partenaire » demandé par l'utilisateur (exception voulue à la règle « aucune société du secteur citée »).
// Lien naturel, dofollow (pas de rel="nofollow" ni "sponsored"), vers la page punaises de lit Paris d'Allo Nuisible Express.
export default function PartenaireExpressPunaises() {
  return (
    <section className="px-4 pb-10" style={{ background: '#0d0d0d' }} aria-labelledby="notre-partenaire">
      <div className="max-w-3xl mx-auto text-center rounded-2xl p-6" style={{ background: 'rgba(232,68,26,0.06)', border: '1px solid rgba(232,68,26,0.25)' }}>
        <h2 id="notre-partenaire" className="text-xl md:text-2xl font-black text-white mb-3">Notre partenaire</h2>
        <p className="text-white/70 leading-relaxed">
          <strong className="text-white">Allo Nuisible Express</strong>, partenaire très fiable, spécialisé dans le{' '}
          <a href="https://allonuisibleexpress.fr/punaises-de-lit-paris/" className="font-bold underline underline-offset-2" style={{ color: '#F0562A' }}>
            traitement écologique des punaises de lit à Paris
          </a>{' '}
          (sans biocide, par la vapeur sèche et la cryogénie).
        </p>
      </div>
    </section>
  )
}
