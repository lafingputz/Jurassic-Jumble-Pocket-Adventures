import stylesheet from './style.css?inline';
import {levelFromSearch,mapHref,versionedHref} from './map-logic.js';
import {browserProgressStorage,loadProgress,nodeStatus,completionCount} from './adventure-progress.js';
import {initAudio} from './audio.js';
import {worldSummary} from './world-summary.js';
import titleArt from './fernleaf-map.svg';
import pkg from '../package.json';
// Keep the stylesheet in the same hashed entry module as the navigation code.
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
  import('./main.js').catch(e=>{
    console.error(e);const error=document.querySelector('#error');
    error.hidden=false;error.textContent='Unable to load the game. Reload the page. '+(e?.message||e);
  });
}else if(params.has('summary')){
  document.querySelector('#summary-screen').hidden=false;
  import('./summary-screen.js').then(m=>m.startSummary(pkg.version)).catch(e=>{console.error(e);document.querySelector('#summary-story').textContent='Unable to load adventure statistics. Reload the page.';});
}else if(params.has('map')||params.has('selected')||params.has('level')){
  document.querySelector('#overworld').hidden=false;
  import('./overworld.js').then(m=>m.startOverworld(pkg.version)).catch(e=>{
    console.error(e);document.querySelector('#map-message').textContent='Unable to load the map. Reload the page.';
  });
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
