import UrgenceNuisible from '@/components/UrgenceNuisible'
import ServiceGuepesFrelonsClient from '@/components/ServiceGuepesFrelonsClient'
import { secteurService } from '@/lib/secteurs'

export default function Page() {
  return <ServiceGuepesFrelonsClient secteur={secteurService('/services/guepes-frelons')} apres={<UrgenceNuisible famille="frelons" slug="service-frelons" a="en Île-de-France" variante={0} />} />
}
