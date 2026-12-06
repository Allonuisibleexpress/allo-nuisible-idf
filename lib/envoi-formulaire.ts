// Envoi des demandes de rappel par e-mail (06/12/2026, demande de l'utilisateur : « je n'ai pas de formulaire de contact,
// je dois manquer énormément de clients »).
// Adresse de réception confirmée par l'utilisateur : contact@allonuisibleidf.fr (messagerie Hostinger, déjà publique).
// Deux services, essayés l'un après l'autre pour qu'une panne de l'un ne fasse perdre aucune demande :
// 1. Web3Forms (clé d'accès ci-dessous, publique par conception : elle ne sert qu'à envoyer vers l'adresse du compte) ;
// 2. FormSubmit (sans compte ; au premier envoi il envoie un e-mail d'activation à l'adresse, lien à cliquer une fois).
// Si les deux échouent, les formulaires proposent la même demande déjà écrite sur WhatsApp ou par SMS (lienSecours).
export const FORM_DESTINATION = 'contact@allonuisibleidf.fr'
export const WEB3FORMS_KEY = '951f7ec7-06dd-4751-9607-2abd5b97dba1' // clé publique du formulaire « Demandes de rappel Allo Nuisible IDF » (compte Web3Forms de l'utilisateur, créé le 06/12/2026)
const FORMSUBMIT = `https://formsubmit.co/ajax/${FORM_DESTINATION}`
const WEB3FORMS = 'https://api.web3forms.com/submit'

export type Demande = {
  origine: string // « Panneau de rappel », « Formulaire de demande », « Formulaire de contact »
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

// Envoi JSON avec 10 secondes d'attente au plus ; vrai si le service répond « success »
async function poster(url: string, corps: Record<string, string>): Promise<boolean> {
  const stop = new AbortController()
  const minuterie = setTimeout(() => stop.abort(), 10000)
  try {
    const r = await fetch(url, {
      signal: stop.signal,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(corps),
    })
    if (!r.ok) return false
    const j = await r.json().catch(() => ({}))
    return String(j.success) === 'true'
  } catch {
    return false
  } finally {
    clearTimeout(minuterie)
  }
}

export async function envoyerDemande(d: Demande): Promise<boolean> {
  if (d.piege) return true // robot : on fait semblant que tout va bien
  const sujet = `Demande de rappel : ${d.nuisible || 'nuisible'}${d.ville ? `, ${d.ville}` : ''} (${d.nom})`
  const champs: Record<string, string> = {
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
  if (WEB3FORMS_KEY && (await poster(WEB3FORMS, { access_key: WEB3FORMS_KEY, subject: sujet, from_name: 'Site allonuisibleidf.fr', ...champs }))) return true
  return poster(FORMSUBMIT, { _subject: sujet, _template: 'table', _captcha: 'false', ...champs })
}

export const telValide = (t: string) => t.replace(/\D/g, '').length >= 10

// Secours si l'envoi par e-mail échoue (services en panne) : la même demande, déjà écrite, sur WhatsApp ou par SMS.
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
