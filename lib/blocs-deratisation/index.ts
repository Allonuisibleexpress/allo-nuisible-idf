// Fichier créé par maquettes/outils/derat-blocs/index.py : ne pas modifier à la main.
import type { BlocsDerat } from './types'
import b_alfortville from './alfortville.json'
import b_arcueil from './arcueil.json'
import b_cachan from './cachan.json'
import b_champigny_sur_marne from './champigny-sur-marne.json'
import b_charenton_le_pont from './charenton-le-pont.json'
import b_chevilly_larue from './chevilly-larue.json'
import b_choisy_le_roi from './choisy-le-roi.json'
import b_creteil from './creteil.json'
import b_fontenay_sous_bois from './fontenay-sous-bois.json'
import b_fresnes from './fresnes.json'
import b_gentilly from './gentilly.json'
import b_ivry_sur_seine from './ivry-sur-seine.json'
import b_joinville_le_pont from './joinville-le-pont.json'
import b_l_hay_les_roses from './l-hay-les-roses.json'
import b_le_kremlin_bicetre from './le-kremlin-bicetre.json'
import b_le_perreux_sur_marne from './le-perreux-sur-marne.json'
import b_maisons_alfort from './maisons-alfort.json'
import b_nogent_sur_marne from './nogent-sur-marne.json'
import b_orly from './orly.json'
import b_rungis from './rungis.json'
import b_saint_mande from './saint-mande.json'
import b_saint_maur_des_fosses from './saint-maur-des-fosses.json'
import b_saint_maurice from './saint-maurice.json'
import b_thiais from './thiais.json'
import b_villejuif from './villejuif.json'
import b_villeneuve_le_roi from './villeneuve-le-roi.json'
import b_vincennes from './vincennes.json'
import b_vitry_sur_seine from './vitry-sur-seine.json'

export const BLOCS_DERATISATION = {
  'alfortville': b_alfortville,
  'arcueil': b_arcueil,
  'cachan': b_cachan,
  'champigny-sur-marne': b_champigny_sur_marne,
  'charenton-le-pont': b_charenton_le_pont,
  'chevilly-larue': b_chevilly_larue,
  'choisy-le-roi': b_choisy_le_roi,
  'creteil': b_creteil,
  'fontenay-sous-bois': b_fontenay_sous_bois,
  'fresnes': b_fresnes,
  'gentilly': b_gentilly,
  'ivry-sur-seine': b_ivry_sur_seine,
  'joinville-le-pont': b_joinville_le_pont,
  'l-hay-les-roses': b_l_hay_les_roses,
  'le-kremlin-bicetre': b_le_kremlin_bicetre,
  'le-perreux-sur-marne': b_le_perreux_sur_marne,
  'maisons-alfort': b_maisons_alfort,
  'nogent-sur-marne': b_nogent_sur_marne,
  'orly': b_orly,
  'rungis': b_rungis,
  'saint-mande': b_saint_mande,
  'saint-maur-des-fosses': b_saint_maur_des_fosses,
  'saint-maurice': b_saint_maurice,
  'thiais': b_thiais,
  'villejuif': b_villejuif,
  'villeneuve-le-roi': b_villeneuve_le_roi,
  'vincennes': b_vincennes,
  'vitry-sur-seine': b_vitry_sur_seine,
} as unknown as Record<string, BlocsDerat>

export const blocsDerat = (slug: string): BlocsDerat | undefined => BLOCS_DERATISATION[slug]
