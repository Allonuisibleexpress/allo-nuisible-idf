// 19/12/2026 : bouton « Ajouter à vos sources préférées Google » en bas des articles du blog.
// Le lien ouvre la page Google « Sources préférées » avec le domaine déjà renseigné.
export const LIEN_SOURCE_PREFEREE = 'https://www.google.com/preferences/source?q=allonuisibleidf.fr'

function LogoGoogle() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

// Version compacte, sous la ligne auteur en haut de l'article.
export function SourcePrefereeGoogleHaut() {
  return (
    <div style={{ marginTop: '16px' }}>
      <a
        href={LIEN_SOURCE_PREFEREE}
        target="_blank"
        rel="noopener"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fff', color: '#1f1f1f', fontWeight: 700, fontSize: '13px', padding: '8px 16px', borderRadius: '99px', textDecoration: 'none' }}
      >
        <LogoGoogle />
        Ajouter à mes sources Google
        <span className="sr-only"> (s'ouvre dans un nouvel onglet)</span>
      </a>
    </div>
  )
}

export default function SourcePrefereeGoogle() {
  return (
    <section style={{ marginTop: '32px', textAlign: 'center', padding: '24px', borderRadius: '16px', background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.1)' }}>
      <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>Suivez nos conseils dans Google</h2>
      <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', marginBottom: '16px', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
        Ajoutez Allo Nuisible IDF à vos sources préférées : nos articles apparaîtront plus souvent dans le bloc « À la une » de vos recherches.
      </p>
      <a
        href={LIEN_SOURCE_PREFEREE}
        target="_blank"
        rel="noopener"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#fff', color: '#1f1f1f', fontWeight: 700, fontSize: '14px', padding: '12px 22px', borderRadius: '99px', textDecoration: 'none' }}
      >
        <LogoGoogle />
        Ajouter à mes sources Google
        <span className="sr-only"> (s'ouvre dans un nouvel onglet)</span>
      </a>
    </section>
  )
}
