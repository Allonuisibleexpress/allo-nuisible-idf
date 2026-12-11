// Maillage renforcé vers les pages punaises de lit du 92 (11/12/2026, demande de l'utilisateur : « un maximum de liens vers mes
// pages punaises de lit dans le 92, surtout Boulogne-Billancourt, les villes les plus riches et les plus peuplées, et un bon
// maillage autour de La Défense »). Boulogne-Billancourt d'abord, puis le secteur de La Défense, puis les grandes villes.
export const BOULOGNE = 'boulogne-billancourt'
export const AUTOUR_DEFENSE = ['la-defense', 'courbevoie', 'puteaux', 'nanterre', 'la-garenne-colombes', 'suresnes', 'neuilly-sur-seine']
export const GRANDES_92 = ['levallois-perret', 'issy-les-moulineaux', 'rueil-malmaison', 'asnieres-sur-seine', 'colombes', 'clichy', 'antony', 'meudon', 'saint-cloud']
export const PHARES_92 = [BOULOGNE, ...AUTOUR_DEFENSE, ...GRANDES_92]
