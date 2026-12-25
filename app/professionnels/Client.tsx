// Rendu serveur depuis le 25/12/2026 (aucune partie interactive) ; cartes des secteurs reliées à lib/pros/.
import FaqBloc from '@/components/FaqBloc'
import {
  Phone, CheckCircle, ArrowRight, ShieldCheck, FileText, Star,
  Building2, Building, HardHat,
} from '@/components/icones'
import SectionsTexte from '@/components/SectionsTexte'
import { SECTEURS_PRO } from '@/lib/pros'
import { BLOCS_PROS, SOURCES_PROS } from '@/lib/pros-accueil'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const PHONE = '07 68 07 72 19'
const PHONE_HREF = 'tel:+33768077219'
const ACCENT = '#E8441A'
const WA = 'https://wa.me/33768077219'

// Secteurs avec leur page ; chantiers et collectivités à part
const sectors = [
  ...SECTEURS_PRO.map((s) => ({ icon: Building2, name: s.nom, text: s.resume, href: `/professionnels/${s.slug}` })),
  { icon: Building, name: 'Mairies et collectivités', text: 'Squares, écoles, logements signalés : interventions pour les communes et les bailleurs publics.', href: '/mairies-collectivites' },
  { icon: HardHat, name: 'Chantiers', text: 'Dératisation avant démolition ou terrassement, puis surveillance pendant les travaux. Devis gratuit.', href: '/services/deratisation' },
]

const advantages = [
  { icon: FileText, title: 'Attestation d’intervention', text: 'Remise après chaque passage : date, lieu et objet de l’intervention, à présenter lors d’un contrôle d’hygiène de la DDPP.' },
  { icon: ShieldCheck, title: 'Certibiocide & RC Pro', text: 'Techniciens titulaires du Certibiocide, obligatoire pour les biocides professionnels. Assurance responsabilité civile professionnelle.' },
  { icon: Star, title: 'Rapport de suivi détaillé', text: 'Rapport complet après chaque passage : zones traitées, produits utilisés, consommations relevées, recommandations préventives.' },
]

const contracts = [
  {
    label: 'Ponctuel',
    price: 'Sur devis',
    description: 'Intervention unique sur signalement ou obligation réglementaire',
    features: ['Intervention rapide', 'Attestation fournie', 'Rapport d\'intervention', 'Garantie 1 an'],
  },
  {
    label: 'Trimestriel',
    price: 'Sur devis',
    description: '4 visites par an, idéal pour restaurants et commerces alimentaires',
    features: ['4 passages/an', 'Relevés de postes', 'Rapport trimestriel', 'Registre de suivi', 'Attestations incluses'],
    highlight: true,
  },
  {
    label: 'Mensuel',
    price: 'Sur devis',
    description: '12 visites par an, pour les établissements à fort risque',
    features: ['12 passages/an', 'Relevés mensuels', 'Rapport mensuel', 'Accès prioritaire urgences', 'Registre complet fourni'],
  },
]

export default function ProfessionnelsPage({ signature }: { signature?: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>

        {/* HERO */}
        <section className="relative pt-8 md:pt-12 pb-20 px-4 overflow-hidden" style={{ background: '#080808' }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(232,68,26,0.15) 0%, transparent 65%)',
          }} />
          <div className="relative max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6" style={{ background: 'rgba(232,68,26,0.12)', border: '1px solid rgba(232,68,26,0.25)' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-black tracking-widest uppercase" style={{ color: '#F0562A' }}>HACCP · ERP · Certibiocide · Contrats maintenance</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-5 tracking-tight">
              Solutions professionnelles<br /><span style={{ color: '#F0562A' }}>conformes & certifiées</span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              Restaurants, hôtels, syndics, crèches, EHPAD : interventions certifiées avec attestations, contrats de maintenance et registres de suivi.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 font-black text-white px-7 py-4 rounded-2xl text-sm" style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.4)' }}>
                <Phone className="w-4 h-4" />Devis professionnel : {PHONE}
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-bold text-white px-7 py-4 rounded-2xl text-sm" style={{ background: '#0E7A3E' }}>
                WhatsApp pro
              </a>
            </div>
            <p className="text-white/60 text-xs">Intervention possible le soir et le week-end · Aucune majoration</p>
          </div>
        </section>

        {/* TRUST BAR */}
        <div style={{ background: ACCENT }}>
          <div className="max-w-5xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {['Certibiocide', 'Suivi HACCP', 'RC Pro', 'Attestations', 'Registres de suivi', 'Contrats annuels'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white text-sm font-bold">
                <CheckCircle className="w-4 h-4 flex-shrink-0 opacity-90" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* SECTEURS */}
        <section className="py-16 md:py-24 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="k-sur" style={{ color: '#F0562A' }}>Nos secteurs</p>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white">Nous intervenons dans tous les secteurs</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sectors.map(({ icon: Icon, name, text, href }) => (
                <a key={name} href={href} className="group block rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-105"
                    style={{ background: 'rgba(232,68,26,0.1)', border: '1px solid rgba(232,68,26,0.2)', color: '#F0562A' }}>
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <p className="font-black text-white text-sm mb-2">{name}</p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8125rem', lineHeight: 1.65 }}>{text}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* AVANTAGES PRO */}
        <section className="py-16 md:py-24 px-4" style={{ background: '#111' }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="k-sur" style={{ color: '#F0562A' }}>Notre engagement</p>
              <h2 className="text-2xl md:text-3xl font-black text-white">Ce que vous obtenez à chaque intervention</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {advantages.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl p-7 relative" style={{ background: 'rgba(232,68,26,0.05)', border: '1px solid rgba(232,68,26,0.2)' }}>
                  <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(232,68,26,0.6),transparent)' }} />
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(232,68,26,0.12)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#F0562A' }} />
                  </div>
                  <p className="font-black text-white mb-2.5">{title}</p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.7 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTRATS */}
        <section className="py-16 md:py-24 px-4" style={{ background: '#080808' }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="k-sur" style={{ color: '#F0562A' }}>Contrats de maintenance</p>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Protégez votre établissement toute l&apos;année</h2>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9375rem' }}>Tous les contrats comprennent attestations, rapports et registres de suivi</p>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {contracts.map((c) => (
                <div key={c.label}
                  className="rounded-2xl p-7 relative flex flex-col transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: c.highlight ? 'rgba(232,68,26,0.08)' : 'rgba(255,255,255,0.04)',
                    border: c.highlight ? '1px solid rgba(232,68,26,0.35)' : '1px solid rgba(255,255,255,0.08)',
                  }}>
                  {c.highlight && (
                    <>
                      <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg,transparent,${ACCENT},transparent)` }} />
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-black text-white uppercase tracking-wider" style={{ background: ACCENT }}>
                        Pour l’alimentaire
                      </div>
                    </>
                  )}
                  <p className="font-black text-white text-sm mb-1 uppercase tracking-wider">{c.label}</p>
                  <p className="text-3xl font-black mb-1" style={{ color: c.highlight ? ACCENT : '#fff' }}>{c.price}</p>
                  <p className="text-white/60 text-xs mb-5 leading-relaxed">{c.description}</p>
                  <ul className="space-y-2.5 flex-1 mb-6">
                    {c.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#F0562A' }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href={PHONE_HREF} className="block text-center font-black py-3.5 rounded-xl text-sm transition-all hover:opacity-90"
                    style={{ background: c.highlight ? ACCENT : 'rgba(255,255,255,0.08)', color: '#fff', border: c.highlight ? 'none' : '1px solid rgba(255,255,255,0.15)' }}>
                    Demander un devis
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionsTexte blocs={BLOCS_PROS} />

        {/* CTA */}
        <section className="relative py-20 px-4 overflow-hidden" style={{ background: ACCENT }}>
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="relative max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">
              Parlons de vos besoins{' '}<br />professionnels
            </h2>
            <p className="text-white/75 mb-10">Devis gratuit · Intervention rapide · Attestation · Île-de-France</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 bg-white font-black px-9 py-4 rounded-2xl hover:scale-105 transition-all text-sm" style={{ color: '#B8330D' }}>
                <Phone className="w-4 h-4" />{PHONE}
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-bold px-9 py-4 rounded-2xl border-2 border-white/80 text-white hover:bg-white/10 transition-all text-sm">
                WhatsApp <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
        <FaqBloc page="/professionnels" titre="Professionnels : vos questions" items={[
          { q: 'Fournissez-vous une attestation d’intervention ?', a: 'Oui, une attestation est remise aux professionnels après chaque intervention, utile pour vos contrôles d’hygiène.' },
          { q: 'Proposez-vous des contrats annuels ?', a: 'Oui, pour les restaurants, commerces, copropriétés et bailleurs : passages réguliers, suivi des dispositifs et interventions d’urgence. Le tarif est établi sur devis.' },
          { q: 'Pouvez-vous intervenir en dehors des heures d’ouverture ?', a: 'Oui, nous adaptons les horaires à votre activité, tôt le matin, en soirée ou le week-end.' },
          { q: 'Travaillez-vous avec les syndics de copropriété ?', a: 'Oui : parties communes, caves, locaux poubelles et coordination des traitements entre les logements.' },
          { q: 'Vos techniciens sont-ils certifiés ?', a: 'Oui, tous sont titulaires du Certibiocide.' },
          { q: 'Intervenez-vous dans les restaurants et commerces alimentaires ?', a: 'Oui : cafards, rats et souris, avec des passages réguliers, une attestation après chaque intervention et un traitement discret en dehors des heures d’ouverture.' },
          { q: 'Pouvez-vous traiter un hôtel ou une location meublée contre les punaises de lit ?', a: 'Oui, chambre par chambre, avec inspection des chambres voisines. La cryogénie permet de traiter sans produit et de remettre la chambre en service rapidement. Deux passages inclus.' },
          { q: 'L’attestation est-elle acceptée lors d’un contrôle de la DDPP ?', a: 'Elle sert de justificatif : elle prouve la date et l’objet de l’intervention. L’inspecteur regarde aussi l’état réel des locaux, la suite donnée aux recommandations et la régularité du suivi.' },
          { q: 'Un seul contrat peut-il couvrir plusieurs adresses ?', a: 'Oui. Vous gardez un seul interlocuteur, et chaque site reçoit son plan, son rapport et son attestation. Le devis précise la fréquence retenue pour chaque adresse, car un entrepôt et une agence n’ont pas les mêmes besoins.' },
          { q: 'Faut-il fermer l’établissement pendant le traitement ?', a: 'Pas toujours. Un gel appât ou des pièges se posent sans fermer. Une pulvérisation demande de quitter la zone le temps indiqué par l’étiquette du produit : elle se fait donc le soir ou un jour de fermeture.' },
          { q: 'Le prix d’un contrat est-il affiché ?', a: 'Non, il est établi sur devis gratuit, selon la surface, le nombre de points à contrôler, le nuisible et la fréquence des passages. Aucun supplément n’est demandé pour la nuit, le week-end ou un jour férié.' },
          { q: 'Proposez-vous une dératisation sans raticide pour une école ou une crèche ?', a: 'Oui : pièges sans poison et colmatage des accès, avec suivi des captures. Le prix est établi sur devis gratuit.' },
        ]} />
        <section className="py-12 px-4 bg-[#0d0d0d]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-lg font-black text-white mb-3 text-center">Sources officielles</h2>
            <ul className="space-y-2 text-center">{SOURCES_PROS.map((s) => <li key={s.url}><a href={s.url} rel="noopener" className="k-lu">{s.label}</a></li>)}</ul>
          </div>
        </section>
              {signature}
            </main>
      <Footer />
    </>
  )
}
