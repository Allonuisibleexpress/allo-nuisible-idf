// Fichier créé par maquettes/outils/derat-blocs/index.py : ne pas modifier à la main.
import type { BlocsDerat } from './types'
import b_ablon_sur_seine from './ablon-sur-seine.json'
import b_alfortville from './alfortville.json'
import b_antony from './antony.json'
import b_arcueil from './arcueil.json'
import b_asnieres_sur_seine from './asnieres-sur-seine.json'
import b_bagneux from './bagneux.json'
import b_boissy_saint_leger from './boissy-saint-leger.json'
import b_bonneuil_sur_marne from './bonneuil-sur-marne.json'
import b_boulogne_billancourt from './boulogne-billancourt.json'
import b_bourg_la_reine from './bourg-la-reine.json'
import b_bry_sur_marne from './bry-sur-marne.json'
import b_cachan from './cachan.json'
import b_champigny_sur_marne from './champigny-sur-marne.json'
import b_charenton_le_pont from './charenton-le-pont.json'
import b_chatenay_malabry from './chatenay-malabry.json'
import b_chatillon from './chatillon.json'
import b_chennevieres_sur_marne from './chennevieres-sur-marne.json'
import b_chevilly_larue from './chevilly-larue.json'
import b_choisy_le_roi from './choisy-le-roi.json'
import b_clamart from './clamart.json'
import b_clichy from './clichy.json'
import b_colombes from './colombes.json'
import b_courbevoie from './courbevoie.json'
import b_creteil from './creteil.json'
import b_fontenay_aux_roses from './fontenay-aux-roses.json'
import b_fontenay_sous_bois from './fontenay-sous-bois.json'
import b_fresnes from './fresnes.json'
import b_gennevilliers from './gennevilliers.json'
import b_gentilly from './gentilly.json'
import b_issy_les_moulineaux from './issy-les-moulineaux.json'
import b_ivry_sur_seine from './ivry-sur-seine.json'
import b_joinville_le_pont from './joinville-le-pont.json'
import b_l_hay_les_roses from './l-hay-les-roses.json'
import b_la_defense from './la-defense.json'
import b_la_garenne_colombes from './la-garenne-colombes.json'
import b_le_kremlin_bicetre from './le-kremlin-bicetre.json'
import b_le_perreux_sur_marne from './le-perreux-sur-marne.json'
import b_le_plessis_trevise from './le-plessis-trevise.json'
import b_levallois_perret from './levallois-perret.json'
import b_limeil_brevannes from './limeil-brevannes.json'
import b_maisons_alfort from './maisons-alfort.json'
import b_malakoff from './malakoff.json'
import b_meudon from './meudon.json'
import b_montrouge from './montrouge.json'
import b_nanterre from './nanterre.json'
import b_neuilly_sur_seine from './neuilly-sur-seine.json'
import b_nogent_sur_marne from './nogent-sur-marne.json'
import b_orly from './orly.json'
import b_puteaux from './puteaux.json'
import b_rueil_malmaison from './rueil-malmaison.json'
import b_rungis from './rungis.json'
import b_saint_mande from './saint-mande.json'
import b_saint_maur_des_fosses from './saint-maur-des-fosses.json'
import b_saint_maurice from './saint-maurice.json'
import b_santeny from './santeny.json'
import b_sceaux from './sceaux.json'
import b_sucy_en_brie from './sucy-en-brie.json'
import b_suresnes from './suresnes.json'
import b_thiais from './thiais.json'
import b_valenton from './valenton.json'
import b_vanves from './vanves.json'
import b_villejuif from './villejuif.json'
import b_villeneuve_le_roi from './villeneuve-le-roi.json'
import b_villeneuve_saint_georges from './villeneuve-saint-georges.json'
import b_villiers_sur_marne from './villiers-sur-marne.json'
import b_vincennes from './vincennes.json'
import b_vitry_sur_seine from './vitry-sur-seine.json'

export const BLOCS_DERATISATION = {
  'ablon-sur-seine': b_ablon_sur_seine,
  'alfortville': b_alfortville,
  'antony': b_antony,
  'arcueil': b_arcueil,
  'asnieres-sur-seine': b_asnieres_sur_seine,
  'bagneux': b_bagneux,
  'boissy-saint-leger': b_boissy_saint_leger,
  'bonneuil-sur-marne': b_bonneuil_sur_marne,
  'boulogne-billancourt': b_boulogne_billancourt,
  'bourg-la-reine': b_bourg_la_reine,
  'bry-sur-marne': b_bry_sur_marne,
  'cachan': b_cachan,
  'champigny-sur-marne': b_champigny_sur_marne,
  'charenton-le-pont': b_charenton_le_pont,
  'chatenay-malabry': b_chatenay_malabry,
  'chatillon': b_chatillon,
  'chennevieres-sur-marne': b_chennevieres_sur_marne,
  'chevilly-larue': b_chevilly_larue,
  'choisy-le-roi': b_choisy_le_roi,
  'clamart': b_clamart,
  'clichy': b_clichy,
  'colombes': b_colombes,
  'courbevoie': b_courbevoie,
  'creteil': b_creteil,
  'fontenay-aux-roses': b_fontenay_aux_roses,
  'fontenay-sous-bois': b_fontenay_sous_bois,
  'fresnes': b_fresnes,
  'gennevilliers': b_gennevilliers,
  'gentilly': b_gentilly,
  'issy-les-moulineaux': b_issy_les_moulineaux,
  'ivry-sur-seine': b_ivry_sur_seine,
  'joinville-le-pont': b_joinville_le_pont,
  'l-hay-les-roses': b_l_hay_les_roses,
  'la-defense': b_la_defense,
  'la-garenne-colombes': b_la_garenne_colombes,
  'le-kremlin-bicetre': b_le_kremlin_bicetre,
  'le-perreux-sur-marne': b_le_perreux_sur_marne,
  'le-plessis-trevise': b_le_plessis_trevise,
  'levallois-perret': b_levallois_perret,
  'limeil-brevannes': b_limeil_brevannes,
  'maisons-alfort': b_maisons_alfort,
  'malakoff': b_malakoff,
  'meudon': b_meudon,
  'montrouge': b_montrouge,
  'nanterre': b_nanterre,
  'neuilly-sur-seine': b_neuilly_sur_seine,
  'nogent-sur-marne': b_nogent_sur_marne,
  'orly': b_orly,
  'puteaux': b_puteaux,
  'rueil-malmaison': b_rueil_malmaison,
  'rungis': b_rungis,
  'saint-mande': b_saint_mande,
  'saint-maur-des-fosses': b_saint_maur_des_fosses,
  'saint-maurice': b_saint_maurice,
  'santeny': b_santeny,
  'sceaux': b_sceaux,
  'sucy-en-brie': b_sucy_en_brie,
  'suresnes': b_suresnes,
  'thiais': b_thiais,
  'valenton': b_valenton,
  'vanves': b_vanves,
  'villejuif': b_villejuif,
  'villeneuve-le-roi': b_villeneuve_le_roi,
  'villeneuve-saint-georges': b_villeneuve_saint_georges,
  'villiers-sur-marne': b_villiers_sur_marne,
  'vincennes': b_vincennes,
  'vitry-sur-seine': b_vitry_sur_seine,
} as unknown as Record<string, BlocsDerat>

export const blocsDerat = (slug: string): BlocsDerat | undefined => BLOCS_DERATISATION[slug]
