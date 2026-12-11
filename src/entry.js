import './style.css';
import {levelFromSearch} from './map-logic.js';
import pkg from '../package.json';
const level=levelFromSearch(location.search);
if(level){
  document.querySelector('#game').hidden=false;
  import('./main.js').catch(e=>{
    console.error(e);const error=document.querySelector('#error');
    error.hidden=false;error.textContent='Unable to load the game. Reload the page. '+(e?.message||e);
  });
}else{
  document.querySelector('#overworld').hidden=false;
  import('./overworld.js').then(m=>m.startOverworld(pkg.version)).catch(e=>{
    console.error(e);document.querySelector('#map-message').textContent='Unable to load the map. Reload the page.';
  });
}
