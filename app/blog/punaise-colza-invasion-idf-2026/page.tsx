// Enrobage serveur (13/12/2026) : la page elle-même est un composant client (Client.tsx) ;
// la signature datée (auteur, publication, mise à jour) est calculée ici, côté serveur.
import Client from './Client'
import { SignaturePage } from '@/components/DatesPage'

export default function Page() {
  return <Client signature={<SignaturePage chemin="/blog/punaise-colza-invasion-idf-2026" />} />
}
