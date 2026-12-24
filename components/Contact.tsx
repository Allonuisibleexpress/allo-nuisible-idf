'use client'

import { envoyerDemande, lienSecours } from '@/lib/envoi-formulaire'
import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, Clock, MapPin, Send, CheckCircle2 } from '@/components/icones'

const nuisibleTypes = [
  'Punaises de lit',
  'Cafards & blattes',
  'Rongeurs',
  'Fourmis',
  'Guêpes & frelons',
  'Pigeons',
  'Dératisation',
  'Désinsectisation',
  'Désinfection',
  'Autre',
]

const contactInfo = [
  {
    icon: Phone,
    label: 'Téléphone',
    value: '07 68 07 72 19',
    sub: 'Appel gratuit, 7j/7 et 24h/24',
    href: 'tel:+33768077219',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@allonuisibleidf.fr',
    sub: 'Réponse sous 2h',
    href: 'mailto:contact@allonuisibleidf.fr',
  },
  {
    icon: Clock,
    label: 'Horaires',
    value: '7j/7, 24h/24',
    sub: 'Urgences incluses, sans majoration',
  },
  {
    icon: MapPin,
    label: 'Zone d\'intervention',
    value: 'Île-de-France',
    sub: 'Déplacement gratuit sur devis',
  },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    telephone: '',
    email: '',
    nuisible: '',
    ville: '',
    message: '',
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el) => el.classList.add('visible'))
          }
        })
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // 06/12/2026 : ce formulaire simulait l'envoi (rien ne partait). Il envoie maintenant la demande par e-mail.
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.telephone.replace(/\D/g, '').length < 10) { setErreur('Indiquez un numéro de téléphone à 10 chiffres pour que nous puissions vous rappeler.'); return }
    setErreur('')
    setEnvoi(true)
    const ok = await envoyerDemande({
      origine: 'Formulaire de contact', nom: `${formData.prenom} ${formData.nom}`.trim(), telephone: formData.telephone, email: formData.email,
      ville: formData.ville, nuisible: formData.nuisible, message: formData.message, page: window.location.pathname,
    })
    setEnvoi(false)
    if (ok) setSubmitted(true)
    else setErreur('Votre demande est prête. Dernière étape : envoyez-la en un geste, elle est déjà écrite.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" ref={sectionRef} className="bg-[#f8f8f8] py-20 lg:py-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 animate-on-scroll">
          <p className="text-[#F0562A] font-semibold text-sm uppercase tracking-widest mb-3">Contactez-nous</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1a1a1a] leading-tight">
            Prendre rendez-vous
          </h2>
          <p className="text-gray-400 text-base mt-4 max-w-xl mx-auto">
            Décrivez votre problème, notre équipe vous rappelle sous 30 minutes.
          </p>
          <div className="w-16 h-1 bg-[#E8441A] mx-auto mt-5 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
          {/* Form */}
          <div className="lg:col-span-3 animate-on-scroll">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-7 lg:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-black text-[#1a1a1a]">Demande envoyée !</h3>
                  <p className="text-gray-400 max-w-sm">
                    Merci pour votre message. Un technicien vous rappelle rapidement. En cas d’urgence, appelez le 07 68 07 72 19.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 bg-[#E8441A] text-white font-semibold px-6 py-2.5 rounded-full hover:bg-[#d03a15] transition-colors"
                  >
                    Nouvelle demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="devis-prenom" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Prénom *</label>
                      <input
                        type="text"
                        id="devis-prenom"
                        autoComplete="given-name"
                        name="prenom"
                        required
                        value={formData.prenom}
                        onChange={handleChange}
                        placeholder="Jean"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-nom" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Nom *</label>
                      <input
                        type="text"
                        id="devis-nom"
                        autoComplete="family-name"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleChange}
                        placeholder="Dupont"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Contact row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="devis-telephone" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Téléphone *</label>
                      <input
                        type="tel"
                        id="devis-telephone"
                        autoComplete="tel"
                        name="telephone"
                        required
                        value={formData.telephone}
                        onChange={handleChange}
                        placeholder="06 12 34 56 78"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="devis-email" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Email</label>
                      <input
                        type="email"
                        id="devis-email"
                        autoComplete="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jean@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Nuisible + Ville */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="devis-nuisible" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Type de nuisible *</label>
                      <select
                        id="devis-nuisible"
                        name="nuisible"
                        required
                        value={formData.nuisible}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white appearance-none cursor-pointer"
                      >
                        <option value="">Sélectionner...</option>
                        {nuisibleTypes.map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="devis-ville" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Ville *</label>
                      <input
                        type="text"
                        id="devis-ville"
                        autoComplete="address-level2"
                        name="ville"
                        required
                        value={formData.ville}
                        onChange={handleChange}
                        placeholder="Paris, Versailles, Créteil…"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="devis-message" className="block text-sm font-semibold text-[#1a1a1a] mb-1.5">Message</label>
                    <textarea
                      id="devis-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre situation (depuis quand, étendue, type de logement…)"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#E8441A] focus:ring-2 focus:ring-[#E8441A]/20 outline-none transition-all duration-200 text-sm bg-gray-50 focus:bg-white resize-none"
                    />
                  </div>

                  {erreur && <p role="alert" className="text-sm font-bold rounded-lg px-3 py-2 text-[#B8330D] bg-[#E8441A]/10">{erreur}</p>}
                  {erreur.startsWith('Votre demande est prête') && (
                    <div className="grid grid-cols-2 gap-3">
                      {(['wa', 'sms'] as const).map((par) => (
                        <a key={par} href={lienSecours({ origine: 'Formulaire de contact', nom: `${formData.prenom} ${formData.nom}`.trim(), telephone: formData.telephone, ville: formData.ville, nuisible: formData.nuisible, message: formData.message }, par)}
                          target={par === 'wa' ? '_blank' : undefined} rel="noopener noreferrer" className="text-center font-bold text-white py-3 rounded-xl" style={{ background: par === 'wa' ? '#157A40' : '#B8330D' }}>
                          {par === 'wa' ? 'Envoyer sur WhatsApp' : 'Envoyer par SMS'}
                        </a>
                      ))}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={envoi}
                    className="group w-full bg-[#E8441A] hover:bg-[#d03a15] text-white font-bold py-4 rounded-xl uppercase tracking-wider transition-all duration-200 hover:shadow-xl hover:shadow-[#E8441A]/30 hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    {envoi ? 'Envoi…' : 'Envoyer ma demande'}
                  </button>

                  <p className="text-gray-400 text-xs text-center">
                    * Champs obligatoires. Vos données restent confidentielles
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4 animate-on-scroll animate-on-scroll-delay-2">
            <h3 className="text-xl font-black text-[#1a1a1a] mb-6">Nos coordonnées</h3>

            {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
              <div
                key={label}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#E8441A]/30 hover:shadow-lg transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#E8441A]/10 group-hover:bg-[#E8441A] rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200">
                    <Icon className="w-5 h-5 text-[#F0562A] group-hover:text-white transition-colors duration-200" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="font-bold text-[#1a1a1a] hover:text-[#F0562A] transition-colors text-sm">
                        {value}
                      </a>
                    ) : (
                      <p className="font-bold text-[#1a1a1a] text-sm">{value}</p>
                    )}
                    {sub && <p className="text-gray-400 text-xs mt-0.5">{sub}</p>}
                  </div>
                </div>
              </div>
            ))}

            {/* Emergency banner */}
            <div className="bg-[#E8441A] rounded-2xl p-5 text-white">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="font-black text-sm uppercase tracking-wider">Urgence nuisible</span>
              </div>
              <p className="text-sm text-white/80 mb-3">
                Une infestation ne peut pas attendre ? Appelez-nous maintenant.
              </p>
              <a
                href="tel:+33768077219"
                className="inline-flex items-center gap-2 bg-white text-[#B8330D] font-black text-sm px-4 py-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Phone className="w-4 h-4" />
                07 68 07 72 19
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
