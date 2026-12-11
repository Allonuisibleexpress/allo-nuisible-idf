// Maillage renforcé vers les pages punaises de lit du 94 (11/12/2026, demande de l'utilisateur : « fais le même travail [que
// pour le 92], surtout dans le 94 »). Créteil (préfecture) d'abord, puis les villes aisées du bois de Vincennes et des bords
// de Marne, puis les grandes villes les plus peuplées. Maisons-Alfort, Alfortville, Joinville et Saint-Maurice reçoivent déjà
// plus de 300 liens (voisines de notre base) : elles restent dans la rotation générale.
export const CRETEIL = 'creteil'
export const BORDS_MARNE_94 = ['saint-maur-des-fosses', 'vincennes', 'saint-mande', 'nogent-sur-marne', 'le-perreux-sur-marne', 'charenton-le-pont', 'fontenay-sous-bois']
export const GRANDES_94 = ['vitry-sur-seine', 'champigny-sur-marne', 'ivry-sur-seine', 'villejuif', 'choisy-le-roi', 'villeneuve-saint-georges', 'villiers-sur-marne', 'thiais', 'orly']
export const PHARES_94 = [CRETEIL, ...BORDS_MARNE_94, ...GRANDES_94]
