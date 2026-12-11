export const audioKey='jj-pocket-adventures:audio:v1';
export function cleanAudio(raw){return {music:raw?.music!==false,sfx:raw?.sfx!==false};}
export function loadAudio(storage){try{return cleanAudio(JSON.parse(storage.getItem(audioKey)||'null'));}catch{return cleanAudio(null);}}
export function saveAudio(storage,settings){try{storage.setItem(audioKey,JSON.stringify(cleanAudio(settings)));return true;}catch{return false;}}
