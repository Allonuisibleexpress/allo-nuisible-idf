// Envoi des demandes de rappel par e-mail (06/12/2026, demande de l'utilisateur : « je n'ai pas de formulaire de contact,
// je dois manquer énormément de clients »). Service choisi par l'utilisateur : FormSubmit (gratuit, sans compte).
// Au premier envoi, FormSubmit envoie un e-mail d'activation à l'adresse ci-dessous : il faut cliquer sur le lien.
// Ensuite, on peut remplacer l'adresse par l'alias aléatoire fourni par FormSubmit (adresse masquée dans le site).
export const FORM_DESTINATION = 'allonuisible2@gmail.com'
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
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(corps),
    })
    if (!r.ok) return false
    const j = await r.json().catch(() => ({}))
    return String(j.success) === 'true'
  } catch {
    return false
  }
}

export const telValide = (t: string) => t.replace(/\D/g, '').length >= 10
