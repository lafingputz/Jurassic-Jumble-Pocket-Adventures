import {getLevel,levelTotals} from './levels.js';
import {world,selectedNode,levelHref,newPaths,versionedHref} from './map-logic.js';
import {browserProgressStorage,loadProgress,saveProgress,cleanProgress,nodeStatus,completionCount} from './adventure-progress.js';
import mapArt from './fernleaf-map.svg';
import lockedArt from './fernleaf-map-locked.svg';
import allOpenArt from './fernleaf-map-all-open.svg';
import {worldSummary} from './world-summary.js';
export function startOverworld(version){
  const root=document.querySelector('#overworld');
  const storage=browserProgressStorage();
  let progress=loadProgress(storage),selected=selectedNode(location.search);
  root.querySelector('#map-version').textContent='v'+version;
  root.querySelector('#world-title').textContent='World '+world.id+' · '+world.name;
  const board=root.querySelector('#map-board'),play=root.querySelector('#play-level');
  const buttons=new Map(),note=root.querySelector('#map-note');
  const ns='http://www.w3.org/2000/svg',routeLayer=document.createElementNS(ns,'svg');
  routeLayer.setAttribute('viewBox','0 0 800 500');routeLayer.setAttribute('aria-hidden','true');routeLayer.classList.add('map-routes');board.append(routeLayer);
  const routes=newPaths.map(spec=>{const g=document.createElementNS(ns,'g');for(const cls of ['route-outline','route-line']){const p=document.createElementNS(ns,'path');p.setAttribute('d',spec.d);p.setAttribute('class',cls);g.append(p);}routeLayer.append(g);return {to:spec.to,g};});
  let storageOK=Boolean(storage);
  function refresh(){
    root.querySelector('#map-art').src=nodeStatus(progress,'1-2')==='locked'?lockedArt:nodeStatus(progress,'1-3')==='locked'?mapArt:allOpenArt;
    for(const {to,g} of routes)g.setAttribute('class',nodeStatus(progress,to)==='locked'?'route-locked':'route-open');
    const count=completionCount(progress),stats=worldSummary(progress);
    const award=root.querySelector('#map-award');award.hidden=!stats.complete;award.textContent=stats.champion?'★ Golden Amber Champion':'🏆 Fernleaf Valley complete';
    root.querySelector('#map-summary').textContent=stats.complete?'World results':'World progress';
    note.textContent=count+' / '+world.nodes.length+' levels complete. '+(storageOK?(storage.mode==='local'?'Saved on this browser.':'Saved in this tab only.'):'Storage unavailable; unlocks cannot be retained.');
    for(const [id,b] of buttons){
      const state=nodeStatus(progress,id),l=getLevel(id),rec=progress.records[id];
      b.dataset.state=state;
      const perfect=state==='completed'&&rec.bestAmber===levelTotals(l).amber;
      b.querySelector('.node-number').textContent=state==='locked'?'🔒':perfect?'★':state==='completed'?'✓':id;
      b.setAttribute('aria-label',id+' '+l.name+', '+(perfect?'100% complete':state));
    }
    select(selected);
  }
  function select(node){
    selected=node;
    const level=getLevel(node.levelId),totals=levelTotals(level),state=nodeStatus(progress,level.id);
    const rec=state==='completed'?progress.records[level.id]:null;
    for(const [id,b] of buttons){const active=id===level.id;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));}
    root.querySelector('#map-level-id').textContent='LEVEL '+level.id+' · '+(state==='locked'?'LOCKED':rec?.bestAmber===totals.amber?'100% COMPLETE':state.toUpperCase());
    root.querySelector('#map-level-name').textContent=level.name;
    root.querySelector('#map-amber').textContent='◆ '+(rec?rec.bestAmber+' / ':'')+totals.amber+' amber';
    root.querySelector('#map-eggs').textContent='🥚 '+(rec?totals.eggs+' / ':'')+totals.eggs+' eggs';
    root.querySelector('#map-friends').textContent='🦕 '+(rec?totals.friends+' / ':'')+totals.friends+' '+(totals.friends===1?'friend':'friends');
    play.disabled=state==='locked';
    play.textContent=state==='locked'?'Locked 🔒':rec?'Replay level ▶':'Play level ▶';
    root.querySelector('#map-message').textContent=state==='locked'?'Complete '+getLevel(node.requires).name+' to unlock this trail.':rec?'Best completed run. Replay to improve your amber total.':level.description|| (level.theme==='ruins'?'Explore four regions, cross rivers and rescue every friend.':'Recover every egg and rescue every friend!');
  }
  play.addEventListener('click',()=>{if(nodeStatus(progress,selected.levelId)!=='locked')location.assign(versionedHref(levelHref(selected.levelId),version));});
  for(const node of world.nodes){
    const level=getLevel(node.levelId);
    const button=document.createElement('button');
    button.type='button';button.className='map-node';
    button.style.left=node.x+'%';button.style.top=node.y+'%';
    button.setAttribute('aria-pressed','false');
    const number=document.createElement('span');number.className='node-number';
    const name=document.createElement('span');name.className='node-name';name.textContent=level.name;
    button.append(number,name);button.addEventListener('click',()=>select(node));
    board.append(button);buttons.set(node.levelId,button);
  }
  root.querySelector('#reset-adventure').addEventListener('click',()=>{
    if(!confirm('Reset saved adventure progress? All completion records and unlocks will be cleared.'))return;
    const empty=cleanProgress(null);
    if(!saveProgress(storage,empty)){storageOK=false;note.textContent='Unable to reset stored progress. Check browser storage settings.';return;}
    progress=empty;selected=world.nodes[0];storageOK=true;refresh();
  });
  window.addEventListener('storage',e=>{if(storage?.mode==='local'&&(!e.key||e.key==='jj-pocket-adventures:progress:v1')){progress=loadProgress(storage);refresh();}});
  refresh();
}
