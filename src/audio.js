import {loadAudio,saveAudio} from './audio-settings.js';
let storage=null;try{storage=globalThis.localStorage;}catch{}
let prefs=loadAudio(storage),ctx=null,musicBus=null,sfxBus=null,loop=null,index=0,paused=false;
const melody=[72,76,79,76,74,77,81,77,72,76,79,84,81,79,76,74];
const bass=[48,48,50,50,48,48,55,55];
const hz=n=>440*2**((n-69)/12);
function tone(bus,n,start,duration,volume,type='sine',end=n){
  if(!ctx||!bus||ctx.state!=='running')return;
  const osc=ctx.createOscillator(),gain=ctx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(hz(n),start);
  if(end!==n)osc.frequency.exponentialRampToValueAtTime(hz(end),start+duration);
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.012);
  gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
  osc.connect(gain);gain.connect(bus);osc.start(start);osc.stop(start+duration+.02);
  osc.onended=()=>{osc.disconnect();gain.disconnect();};
}
function updateBuses(){
  if(!ctx)return;
  musicBus.gain.setTargetAtTime(prefs.music&&!paused&&!document.hidden ? .35 : 0,ctx.currentTime,.035);
  sfxBus.gain.setTargetAtTime(prefs.sfx&&!document.hidden ? .65 : 0,ctx.currentTime,.025);
}
function stopMusic(){if(loop!==null){clearInterval(loop);loop=null;}}
function tick(){
  if(!ctx||ctx.state!=='running'||paused||document.hidden||!prefs.music)return;
  const t=ctx.currentTime+.025,i=index++;
  tone(musicBus,melody[i%melody.length],t,.29,.11,'triangle');
  if(i%2===0)tone(musicBus,bass[Math.floor(i/2)%bass.length],t,.42,.08);
}
function syncMusic(){updateBuses();if(!ctx||ctx.state!=='running'||paused||document.hidden||!prefs.music){stopMusic();return;}if(loop===null){tick();loop=setInterval(tick,350);}}
function unlock(){
  if(!prefs.music&&!prefs.sfx)return;
  try{
    if(!ctx){const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;if(!Audio)return;ctx=new Audio();musicBus=ctx.createGain();sfxBus=ctx.createGain();musicBus.connect(ctx.destination);sfxBus.connect(ctx.destination);musicBus.gain.value=0;sfxBus.gain.value=0;}
    if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().then(syncMusic).catch(()=>{});else syncMusic();
  }catch{}
}
export function sound(name){
  if(!prefs.sfx||!ctx||ctx.state!=='running'||document.hidden)return;
  const t=ctx.currentTime+.005;
  const patterns={jump:[[55,.14,.13,'triangle',76]],bite:[[45,.09,.16,'triangle',30]],amber:[[84,.11,.12,'sine',91]],egg:[[72,.13,.12,'triangle'],[79,.16,.12,'triangle']],friend:[[67,.12,.13,'triangle'],[72,.12,.13,'triangle'],[79,.19,.13,'triangle']],damage:[[51,.20,.14,'triangle',34]],checkpoint:[[72,.14,.12,'sine'],[76,.14,.12,'sine'],[81,.20,.12,'sine']],complete:[[72,.12,.12,'triangle'],[76,.12,.12,'triangle'],[79,.12,.12,'triangle'],[84,.28,.12,'triangle']],world:[[67,.16,.13,'triangle'],[72,.16,.13,'triangle'],[76,.16,.13,'triangle'],[79,.20,.13,'triangle'],[76,.16,.13,'triangle'],[79,.20,.13,'triangle'],[84,.42,.14,'triangle']]};
  let offset=0;for(const [n,d,vol,type,end] of patterns[name]||[]){tone(sfxBus,n,t+offset,d,vol,type,end??n);offset+=d*.72;}
}
export function pauseMusic(value){paused=value;syncMusic();}
function render(){for(const b of document.querySelectorAll('[data-audio]')){const key=b.dataset.audio;b.textContent=(key==='music'?'Music':'Sound')+': '+(prefs[key]?'On':'Off');b.setAttribute('aria-pressed',String(prefs[key]));}}
export function initAudio(){
  render();
  for(const b of document.querySelectorAll('[data-audio]'))b.addEventListener('click',()=>{const key=b.dataset.audio;prefs={...prefs,[key]:!prefs[key]};saveAudio(storage,prefs);render();unlock();syncMusic();});
  document.addEventListener('pointerdown',unlock,{passive:true});
  document.addEventListener('keydown',unlock);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)syncMusic();else{unlock();syncMusic();}});
  window.addEventListener('pagehide',stopMusic);
}
