import {worldSummary} from './world-summary.js';
import {browserProgressStorage,loadProgress,progressKey} from './adventure-progress.js';
import {sound} from './audio.js';
export function startSummary(version){
  const root=document.querySelector('#summary-screen'),storage=browserProgressStorage();
  const q=s=>root.querySelector(s);
  q('#summary-version').textContent='v'+version;
  let played=false;
  function render(){
    const s=worldSummary(loadProgress(storage));
    root.dataset.achievement=s.champion?'champion':s.complete?'complete':'progress';
    q('#summary-emblem').textContent=s.champion?'★':s.complete?'🏆':'🦕';
    q('#summary-heading').textContent=s.champion?'Golden Amber Champion!':s.complete?'Fernleaf Valley Complete!':'Fernleaf Valley Adventure';
    q('#summary-story').textContent=s.champion?'Every egg recovered, every friend safe and every amber gem found. The valley celebrates its little hero!':s.complete?'The stolen eggs are home and the rescued dinosaurs are reunited. Peace returns to Fernleaf Valley. Your adventure lives on in every trail you revisit.':'Recover the stolen eggs and reunite the dinosaur friends. Every finished trail brings the valley closer to safety.';
    q('#summary-next').textContent=s.champion?'100% of World 1 achieved. Thank you for playing!':s.complete?'Replay any trail to find its remaining amber and become the Golden Amber Champion.':'Complete all five trails to celebrate your adventure.';
    for(const k of ['amber','eggs','friends']){
      q('#summary-'+k).textContent=s.collected[k]+' / '+s.totals[k];
      const bar=q('#summary-'+k+'-bar');bar.max=s.totals[k];bar.value=s.collected[k];
    }
    q('#summary-levels').textContent=s.completed+' / '+s.levelCount;
    q('#summary-perfect').textContent=s.perfect+' / '+s.levelCount;
    const list=q('#summary-courses');list.replaceChildren();
    for(const c of s.courses){
      const item=document.createElement('li'),label=document.createElement('span'),score=document.createElement('span');
      label.textContent=(c.perfect?'★ ':c.status==='completed'?'✓ ':c.status==='locked'?'🔒 ':'○ ')+c.id+' '+c.name;
      score.textContent=c.status==='completed'?'◆ '+c.amber+'/'+c.total.amber:c.status==='locked'?'Locked':'Available';
      item.append(label,score);list.append(item);
    }
    q('#summary-save').textContent=storage?.mode==='local'?'Based on your best saved completed runs.':storage?.mode==='session'?'Based on completed runs saved in this tab.':'Browser storage unavailable.';
  }
  root.addEventListener('click',e=>{if(!played&&!e.target.closest('a,button')){played=true;if(root.dataset.achievement!=='progress')sound('world');}});
  window.addEventListener('storage',e=>{if(storage?.mode==='local'&&(!e.key||e.key===progressKey))render();});
  render();
}
