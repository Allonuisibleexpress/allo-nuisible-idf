import EnBrefService from '@/components/EnBrefService'
import UrgenceNuisible from '@/components/UrgenceNuisible'
import { SignaturePage } from '@/components/DatesPage'
import ListeVillesGuepes from '@/components/ListeVillesGuepes'
import ServiceGuepesFrelonsClient from '@/components/ServiceGuepesFrelonsClient'
import { TarifsVille } from '@/components/VilleBlocs'
import { PROFILS } from '@/lib/profils-ville'
import { OBJET_PRIX, questionPrix } from '@/lib/prix-liens'
import { secteurService } from '@/lib/secteurs'

// 03/12/2026 : bloc prix avec le sous-titre posé comme la question Google (« Quel prix pour … en Île-de-France ? »)
const P = PROFILS.frelons
const O = OBJET_PRIX['guepes-frelons']
export default function Page() {
  return <ServiceGuepesFrelonsClient secteur={secteurService('/services/guepes-frelons')} enBref={<EnBrefService cle="guepes-frelons" />} apres={<>
    <TarifsVille titre={questionPrix(O, 'en Île-de-France')} prix={P.prix} objet={O} lieu="en Île-de-France" intro={P.tarifsIntro} lignes={P.tarifs} note="Prix TTC. Garantie 3 mois sur la destruction des nids, devis gratuit." />
    <UrgenceNuisible famille="frelons" slug="service-frelons" a="en Île-de-France" variante={0} />
    <ListeVillesGuepes />
    <SignaturePage chemin="/services/guepes-frelons" nom="Destruction de nids de guêpes et de frelons en Île-de-France" />
  </>} />
}
