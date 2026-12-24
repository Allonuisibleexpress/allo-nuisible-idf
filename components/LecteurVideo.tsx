'use client'
// Lecteur vidéo avec un gros bouton lecture au centre de l'image (07/12/2026, demande de l'utilisateur : le petit bouton
// du lecteur du navigateur, en bas à gauche, était pénible à viser). Avant le premier clic, toute l'image est cliquable ;
// ensuite la barre de contrôle du navigateur apparaît (pause, avance, plein écran) et le gros bouton revient à chaque pause.
// À utiliser pour TOUTE vidéo du site, dans un conteneur en position relative.
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Play } from '@/components/icones'

export default function LecteurVideo({ src, poster, titre, muet = false, auto = false, className, style }: {
  src: string
  poster?: string
  titre?: string
  muet?: boolean
  auto?: boolean // lecture dès l'affichage (la personne vient de cliquer sur une image d'aperçu)
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [joue, setJoue] = useState(auto)
  const [demarre, setDemarre] = useState(auto)

  // Si le navigateur refuse la lecture automatique, le gros bouton réapparaît
  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => { if (ref.current?.paused) setJoue(false) }, 900)
    return () => clearTimeout(t)
  }, [auto])

  const lire = () => {
    setDemarre(true)
    ref.current?.play().catch(() => setJoue(false))
  }
  const rond: CSSProperties = {
    width: demarre ? '100%' : 'min(76px, 36%)', aspectRatio: '1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(255,255,255,0.94)', boxShadow: '0 0 0 7px rgba(255,255,255,0.2), 0 10px 30px rgba(0,0,0,0.55)',
  }
  return (
    <>
      <video ref={ref} src={src} poster={poster} controls={demarre} autoPlay={auto} muted={muet} playsInline preload={auto ? undefined : 'none'} aria-label={titre}
        onPlay={() => { setJoue(true); setDemarre(true) }} onPause={() => setJoue(false)} onEnded={() => setJoue(false)}
        className={className} style={style} />
      {!joue && (
        <button type="button" onClick={lire} className="group"
          style={demarre
            ? { position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 'min(76px, 36%)', padding: 0, border: 0, background: 'transparent', cursor: 'pointer' }
            : { position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, border: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.12), rgba(0,0,0,0.28))', cursor: 'pointer' }}>
          <span className="sr-only">Lire la vidéo{titre ? ` : ${titre}` : ''}</span>
          <span aria-hidden="true" className="transition-transform group-hover:scale-110" style={rond}>
            <Play style={{ width: '44%', height: '44%', marginLeft: '7%', color: '#F0562A', fill: '#E8441A' }} aria-hidden="true" />
          </span>
        </button>
      )}
    </>
  )
}
