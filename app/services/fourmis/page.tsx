import UrgenceNuisible from '@/components/UrgenceNuisible'
import ServiceFourmisClient from '@/components/ServiceFourmisClient'
import { secteurService } from '@/lib/secteurs'

export default function Page() {
  return <ServiceFourmisClient secteur={secteurService('/services/fourmis')} apres={<UrgenceNuisible famille="fourmis" slug="service-fourmis" a="en Île-de-France" variante={0} />} />
}
