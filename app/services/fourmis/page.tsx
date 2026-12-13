import UrgenceNuisible from '@/components/UrgenceNuisible'
import { SignaturePage } from '@/components/DatesPage'
import { PartenaireUrgencesFourmis } from '@/components/EncadrePartenaire'
import ServiceFourmisClient from '@/components/ServiceFourmisClient'
import { TarifsVille } from '@/components/VilleBlocs'
import { PROFILS } from '@/lib/profils-ville'
import { OBJET_PRIX, questionPrix } from '@/lib/prix-liens'
import { secteurService } from '@/lib/secteurs'

// 03/12/2026 : bloc prix avec le sous-titre posé comme la question Google (« Quel prix pour … en Île-de-France ? »)
const P = PROFILS.fourmis
export default function Page() {
  return <ServiceFourmisClient secteur={secteurService('/services/fourmis')} apres={<>
    <TarifsVille titre={questionPrix(OBJET_PRIX.fourmis, 'en Île-de-France')} prix={P.prix} objet={OBJET_PRIX.fourmis} lieu="en Île-de-France" intro={P.tarifsIntro} lignes={P.tarifs} note="Prix TTC. Garantie 1 an sur nos traitements, devis gratuit." />
    <UrgenceNuisible famille="fourmis" slug="service-fourmis" a="en Île-de-France" variante={0} />
    <PartenaireUrgencesFourmis />
    <SignaturePage chemin="/services/fourmis" nom="Traitement des fourmis en Île-de-France" />
  </>} />
}
