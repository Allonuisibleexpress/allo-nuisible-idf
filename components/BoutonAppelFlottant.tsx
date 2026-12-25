'use client'
// Bouton « Appelez maintenant » qui apparaît après un peu de défilement et disparaît en bas de page.
// Séparé du modèle des pages services le 25/12/2026 : le reste de la page est fixe et ne charge plus de JavaScript.
import { useEffect, useState } from 'react'
import { Phone } from '@/components/icones'

export default function BoutonAppelFlottant() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const basDePage = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 140
        setVisible(window.scrollY > 400 && !basDePage)
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a
      href="tel:+33768077219"
      aria-label="Appeler maintenant"
      tabIndex={visible ? undefined : -1}
      style={{
        position: 'fixed', bottom: '1.5rem', left: '50%',
        transform: visible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(24px)',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.55s cubic-bezier(0.4,0,0.2,1), transform 0.55s cubic-bezier(0.4,0,0.2,1)',
        zIndex: 55, display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
        background: '#E8441A', color: '#fff', fontWeight: 800, fontSize: '0.875rem',
        padding: '0.9rem 2rem', borderRadius: '9999px', whiteSpace: 'nowrap',
        boxShadow: '0 8px 32px rgba(232,68,26,0.45), 0 2px 8px rgba(0,0,0,0.3)',
        textDecoration: 'none',
      }}
    >
      <Phone style={{ width: '1rem', height: '1rem', flexShrink: 0 }} />
      Appelez maintenant
    </a>
  )
}
