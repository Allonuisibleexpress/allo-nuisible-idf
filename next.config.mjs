import { fileURLToPath } from 'node:url'
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Bannières de licence lucide-react raccourcies (fichiers JS signalés « non minimisés » par Semrush, 06/12/2026)
  webpack(config) {
    config.module.rules.push({
      test: /lucide-react[\\/]dist[\\/].*\.js$/,
      use: [{ loader: fileURLToPath(new URL('./lib/build/licence-courte-loader.cjs', import.meta.url)) }],
    })
    return config
  },
  images: {
    unoptimized: true,
  },
  // Une seule adresse officielle : www.allonuisibleidf.fr redirige vers allonuisibleidf.fr (redirection permanente)
  // Réglages de sécurité envoyés avec chaque page (13/11/2026)
  async headers() {
    return [
      { source: '/icones.svg', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          // Politique de sécurité du contenu (06/12/2026, demande de l'utilisateur). Le site ne charge rien de l'extérieur :
          // scripts, styles, images, polices, vidéos et sons viennent tous du site. Seule exception : l'envoi des formulaires
          // de rappel vers FormSubmit et Web3Forms (lib/envoi-formulaire.ts). 'unsafe-inline' est nécessaire à Next.js (scripts et styles
          // en ligne des pages statiques). Si on ajoute un jour une vidéo YouTube intégrée ou un outil de mesure, il faudra
          // l'autoriser ici (frame-src, script-src, connect-src).
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob:",
              "media-src 'self' blob:",
              "font-src 'self' data:",
              "connect-src 'self' https://formsubmit.co https://api.web3forms.com",
              "form-action 'self' https://formsubmit.co https://api.web3forms.com",
              "frame-src 'self'",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "manifest-src 'self'",
              "worker-src 'self' blob:",
              'upgrade-insecure-requests',
            ].join('; '),
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.allonuisibleidf.fr' }],
        destination: 'https://allonuisibleidf.fr/:path*',
        permanent: true,
      },
      // Page « Rongeurs » fusionnée avec « Dératisation » (même requête, une seule page)
      { source: '/services/rongeurs', destination: '/services/deratisation', permanent: true },
      // Page « Punaises de lit : traitement écologique » fusionnée avec la page cryogénie (13/11/2026, même requête)
      { source: '/services/punaises-de-lit-ecologique', destination: '/services/cryogenie-punaises-de-lit', permanent: true },
      // Adresses « parent » des pages ville (22/11/2026) : renvoyaient une erreur 404 (vues par Google pour /souris et /cafards)
      { source: '/deratisation', destination: '/services/deratisation', permanent: true },
      { source: '/souris', destination: '/services/souris', permanent: true },
      { source: '/punaises-de-lit', destination: '/services/punaises-de-lit', permanent: true },
      { source: '/cafards', destination: '/services/cafards-blattes', permanent: true },
      { source: '/puces', destination: '/services/puces', permanent: true },
      { source: '/acariens', destination: '/services/acariens', permanent: true },
      { source: '/anthrenes', destination: '/services/anthrenes', permanent: true },
      { source: '/chenilles-processionnaires', destination: '/services/chenilles-processionnaires', permanent: true },
      { source: '/destruction-nid-frelon', destination: '/services/guepes-frelons', permanent: true },
      { source: '/destruction-nid-guepes', destination: '/services/guepes-frelons', permanent: true },
      // Bilan Nuisibles renommé « Baromètre des nuisibles » (22/11/2026, choix de l'utilisateur)
      { source: '/bilan-nuisibles-ile-de-france-2026', destination: '/barometre-des-nuisibles-punaises-de-lit-deratisation-2026', permanent: true },
    ]
  },
}
export default nextConfig
