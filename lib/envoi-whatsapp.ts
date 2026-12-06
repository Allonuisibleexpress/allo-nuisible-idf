// Anciens formulaires du site (fenêtre « Devis gratuit », pages fourmis et guêpes/frelons).
// 06/12/2026 : la demande part d'abord par e-mail (lib/envoi-formulaire.ts) ; WhatsApp ne s'ouvre qu'en secours si l'envoi échoue.
import { NUMERO_WA } from '@/components/LienWhatsApp'
import { envoyerDemande } from '@/lib/envoi-formulaire'

export function envoyerSurWhatsApp(fd: FormData) {
  const v = (k: string) => String(fd.get(k) ?? '').trim()
  const ouvrirWhatsApp = () => {
    const lignes = [
      'Bonjour, je souhaite un devis gratuit.',
      v('nuisible') && `Nuisible : ${v('nuisible')}`,
      v('ville') && `Ville : ${v('ville')}`,
      v('nom') && `Nom : ${v('nom')}`,
      v('telephone') && `Téléphone : ${v('telephone')}`,
      v('email') && `E-mail : ${v('email')}`,
      (v('message') || v('situation')) && `Situation : ${v('message') || v('situation')}`,
    ].filter(Boolean)
    const url = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(lignes.join('\n'))}`
    window.location.href = url
  }
  if (!v('telephone')) { ouvrirWhatsApp(); return }
  envoyerDemande({
    origine: 'Formulaire devis', nom: [v('prenom'), v('nom')].filter(Boolean).join(' ') || 'Non précisé', telephone: v('telephone'), email: v('email'),
    ville: v('ville'), nuisible: v('nuisible'), message: v('message') || v('situation'), page: window.location.pathname,
  }).then((ok) => { if (!ok) ouvrirWhatsApp() })
}
