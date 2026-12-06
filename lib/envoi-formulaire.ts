// Envoi des demandes de rappel par e-mail (06/12/2026, demande de l'utilisateur : « je n'ai pas de formulaire de contact,
// je dois manquer énormément de clients »). Service choisi par l'utilisateur : FormSubmit (gratuit, sans compte).
// Au premier envoi, FormSubmit envoie un e-mail d'activation à l'adresse ci-dessous : il faut cliquer sur le lien.
// Ensuite, on peut remplacer l'adresse par l'alias aléatoire fourni par FormSubmit (adresse masquée dans le site).
// Adresse confirmée par l'utilisateur le 06/12/2026 : celle déjà affichée dans le pied de page (messagerie Hostinger).
export const FORM_DESTINATION = 'contact@allonuisibleidf.fr'
const ENDPOINT = `https://formsubmit.co/ajax/${FORM_DESTINATION}`

export type Demande = {
  origine: string // « Panneau de rappel », « Formulaire de demande », « Page contact »
  nom: string
  telephone: string
  ville?: string
  email?: string
  nuisible?: string
  creneau?: string
  message?: string
  page?: string
  piege?: string // champ caché anti-robots, doit rester vide
}

export async function envoyerDemande(d: Demande): Promise<boolean> {
  if (d.piege) return true // robot : on fait semblant que tout va bien
  const corps = {
    _subject: `Demande de rappel : ${d.nuisible || 'nuisible'}${d.ville ? `, ${d.ville}` : ''} (${d.nom})`,
    _template: 'table',
    _captcha: 'false',
    Origine: d.origine,
    Nom: d.nom,
    Téléphone: d.telephone,
    Ville: d.ville || '',
    'E-mail': d.email || '',
    Nuisible: d.nuisible || '',
    'Quand rappeler': d.creneau || '',
    Message: d.message || '',
    'Page du site': d.page ? `https://allonuisibleidf.fr${d.page}` : '',
  }
  try {
    // Pas plus de 12 secondes d'attente : au-delà, on propose le secours WhatsApp / SMS
    const stop = new AbortController()
    const minuterie = setTimeout(() => stop.abort(), 12000)
    const r = await fetch(ENDPOINT, {
      signal: stop.signal,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(corps),
    })
    clearTimeout(minuterie)
    if (!r.ok) return false
    const j = await r.json().catch(() => ({}))
    return String(j.success) === 'true'
  } catch {
    return false
  }
}

export const telValide = (t: string) => t.replace(/\D/g, '').length >= 10

// Secours si l'envoi par e-mail échoue (service en panne) : la même demande, déjà écrite, sur WhatsApp ou par SMS.
export function lienSecours(d: Demande, par: 'wa' | 'sms'): string {
  const t = encodeURIComponent([
    'Bonjour, je souhaite être rappelé.',
    `Nom : ${d.nom}`,
    `Téléphone : ${d.telephone}`,
    d.ville ? `Ville : ${d.ville}` : '',
    d.nuisible ? `Nuisible : ${d.nuisible}` : '',
    d.creneau ? `Quand : ${d.creneau}` : '',
    d.message ? `Détails : ${d.message}` : '',
  ].filter(Boolean).join('\n'))
  return par === 'wa' ? `https://wa.me/33768077219?text=${t}` : `sms:+33768077219?&body=${t}`
}
