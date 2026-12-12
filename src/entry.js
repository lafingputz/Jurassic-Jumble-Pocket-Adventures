import stylesheet from './style.css?inline';
import {levelFromSearch,mapHref,versionedHref} from './map-logic.js';
import {browserProgressStorage,loadProgress,nodeStatus,completionCount} from './adventure-progress.js';
import {initAudio} from './audio.js';
import {worldSummary} from './world-summary.js';
import titleArt from './fernleaf-map.svg';
import pkg from '../package.json';
import {startGame} from './main.js';
import {startOverworld} from './overworld.js';
import {startSummary} from './summary-screen.js';
// All startup code and assets are embedded in the production HTML.
function boot(){
const style=document.createElement('style');style.id='game-styles';style.textContent=stylesheet;document.head.append(style);
for(const link of document.querySelectorAll('a[href^="?"]'))link.setAttribute('href',versionedHref(link.getAttribute('href'),pkg.version));
const params=new URLSearchParams(location.search),level=levelFromSearch(location.search);
const storage=browserProgressStorage(),progress=loadProgress(storage);
initAudio();
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
if(level&&nodeStatus(progress,level.id)==='locked'){
  location.replace(versionedHref(mapHref(location.pathname,level.id),pkg.version));
}else if(level){
  document.querySelector('#game').hidden=false;
  startGame();
}else if(params.has('summary')){
  document.querySelector('#summary-screen').hidden=false;
  startSummary(pkg.version);
}else if(params.has('map')||params.has('selected')||params.has('level')){
  document.querySelector('#overworld').hidden=false;
  startOverworld(pkg.version);
}else{
  const root=document.querySelector('#title-screen');root.hidden=false;
  root.style.backgroundImage='linear-gradient(#142b2455,#142b24d9),url("'+titleArt+'")';
  root.querySelector('#title-version').textContent='v'+pkg.version;
  const count=completionCount(progress),stats=worldSummary(progress);
  const titleAward=root.querySelector('#title-award');titleAward.hidden=!stats.complete;titleAward.textContent=stats.champion?'★ Golden Amber Champion':'🏆 Fernleaf Valley complete';
  root.querySelector('#start-adventure').textContent=count?'Continue adventure ▶':'Start adventure ▶';
  root.querySelector('#title-save-note').textContent=storage?.mode==='local'?'Adventure progress saves automatically on this browser.':storage?.mode==='session'?'Permanent storage unavailable; progress lasts for this tab.':'Browser storage unavailable; progress cannot be retained.';
  root.querySelector('#start-adventure').addEventListener('click',()=>location.assign(versionedHref('?map=1',pkg.version)));
}

window.__jjStartupReady?.();
}
try{boot();}catch(error){console.error(error);window.__jjStartupFailed?.(error?.message||String(error));}
