// Lien de redirection affiché sous une réponse de FAQ (19/11/2026). Voir lib/faq-liens.ts.
// 20/11/2026 : suivi d'un lien WhatsApp sous chaque réponse, sur tout le site.
// 18/12/2026 (accord de l'utilisateur) : le lien WhatsApp n'est plus répété sous les 20 réponses, seulement sous la dernière
// (prop wa), pour réduire le texte identique d'une page à l'autre. Les liens « → … » restent sous chaque réponse.
import { lienFaq, type CtxFaq } from '@/lib/faq-liens'
import { LienWhatsApp } from '@/components/LienWhatsApp'

export default function FaqLien({ q, a, ctx, wa = false }: { q: string; a: string; ctx?: CtxFaq; wa?: boolean }) {
  const l = lienFaq(q, a, ctx)
  return (
    <>
      {l && (
        <a href={l.href} className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold underline underline-offset-4 decoration-[#F0562A]/40 hover:decoration-[#F0562A]" style={{ color: '#F0562A' }}>
          → {l.label}
        </a>
      )}
      {wa && <span className="block"><LienWhatsApp texte="Votre cas est différent ? Envoyez une photo sur WhatsApp" /></span>}
    </>
  )
}
