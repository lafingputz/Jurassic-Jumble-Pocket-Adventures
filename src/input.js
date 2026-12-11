export function createInput(){
  const keys=new Set(), pointers=new Map(), buttons=[...document.querySelectorAll('[data-action]')];
  const mapping={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',KeyF:'attack',KeyX:'attack'};
  let jumpQueued=false,attackQueued=false;
  const held=a=>[...keys].some(k=>mapping[k]===a)||[...pointers.values()].includes(a);
  function sync(){for(const b of buttons)b.classList.toggle('active',held(b.dataset.action));}
  window.addEventListener('keydown',e=>{const a=mapping[e.code];if(!a)return;e.preventDefault();if(!held(a)&&!e.repeat){if(a==='jump')jumpQueued=true;if(a==='attack')attackQueued=true;}keys.add(e.code);sync();});
  window.addEventListener('keyup',e=>{if(mapping[e.code]){e.preventDefault();keys.delete(e.code);sync();}});
  for(const b of buttons){
    b.addEventListener('pointerdown',e=>{e.preventDefault();const a=b.dataset.action;if(!held(a)){if(a==='jump')jumpQueued=true;if(a==='attack')attackQueued=true;}pointers.set(e.pointerId,a);b.setPointerCapture(e.pointerId);sync();});
    for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{pointers.delete(e.pointerId);sync();});
  }
  function clear(){keys.clear();pointers.clear();jumpQueued=false;attackQueued=false;sync();}
  window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);
  return {axis:()=>Number(held('right'))-Number(held('left')),takeJump(){const j=jumpQueued;jumpQueued=false;return j;},takeAttack(){const a=attackQueued;attackQueued=false;return a;},clear};
}
