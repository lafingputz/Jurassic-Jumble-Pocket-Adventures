import {rockerDirection} from './rocker.js';
export function createInput(){
  const keys=new Set(), pointers=new Map(), buttons=[...document.querySelectorAll('[data-action]')];
  const rocker=document.querySelector('#movement-rocker');
  const mapping={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyW:'jump',KeyF:'attack',KeyX:'attack'};
  let jumpQueued=false,attackQueued=false,rockerPointer=null,rockerAxis=0,enabled=true;
  const held=a=>[...keys].some(k=>mapping[k]===a)||[...pointers.values()].includes(a)||(a==='left'&&rockerAxis===-1)||(a==='right'&&rockerAxis===1);
  const axis=()=>Number(held('right'))-Number(held('left'));
  function sync(){
    for(const b of buttons)b.classList.toggle('active',held(b.dataset.action));
    rocker.dataset.direction=String(axis());
    rocker.dataset.engaged=String(rockerPointer!==null);
  }
  function updateRocker(e){
    const rect=rocker.getBoundingClientRect();
    rockerAxis=rockerDirection(e.clientX,rect.left,rect.width);sync();
  }
  rocker.addEventListener('pointerdown',e=>{
    if(!enabled||rockerPointer!==null||e.button!==0)return;
    e.preventDefault();rockerPointer=e.pointerId;rocker.setPointerCapture(e.pointerId);updateRocker(e);
  });
  rocker.addEventListener('pointermove',e=>{
    if(e.pointerId!==rockerPointer)return;
    e.preventDefault();updateRocker(e);
  });
  function releaseRocker(e){
    if(e.pointerId!==rockerPointer)return;
    rockerPointer=null;rockerAxis=0;sync();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])rocker.addEventListener(type,releaseRocker);
  window.addEventListener('keydown',e=>{const a=mapping[e.code];if(!enabled||!a||e.target?.closest?.('button,a,input,select,textarea'))return;e.preventDefault();if(!held(a)&&!e.repeat){if(a==='jump')jumpQueued=true;if(a==='attack')attackQueued=true;}keys.add(e.code);sync();});
  window.addEventListener('keyup',e=>{if(mapping[e.code]){if(enabled&&!e.target?.closest?.('button,a,input,select,textarea'))e.preventDefault();keys.delete(e.code);sync();}});
  for(const b of buttons){
    b.addEventListener('pointerdown',e=>{if(!enabled)return;e.preventDefault();const a=b.dataset.action;if(!held(a)){if(a==='jump')jumpQueued=true;if(a==='attack')attackQueued=true;}pointers.set(e.pointerId,a);b.setPointerCapture(e.pointerId);sync();});
    for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{pointers.delete(e.pointerId);sync();});
  }
  function clear(){
    const id=rockerPointer;rockerPointer=null;rockerAxis=0;
    if(id!==null&&rocker.hasPointerCapture(id))rocker.releasePointerCapture(id);
    for(const [pid] of pointers)for(const b of buttons)if(b.hasPointerCapture(pid))b.releasePointerCapture(pid);
    keys.clear();pointers.clear();jumpQueued=false;attackQueued=false;sync();
  }
  window.addEventListener('blur',clear);document.addEventListener('visibilitychange',clear);
  window.addEventListener('resize',()=>{if(rockerPointer!==null)clear();});
  sync();
  return {axis,setEnabled(value){enabled=value;clear();},takeJump(){const j=jumpQueued;jumpQueued=false;return j;},takeAttack(){const a=attackQueued;attackQueued=false;return a;},clear};
}
