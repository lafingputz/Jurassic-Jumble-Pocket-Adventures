import {getLevel,levelTotals} from './levels.js';
import {world,selectedNode,levelHref} from './map-logic.js';
import mapArt from './fernleaf-map.svg';
export function startOverworld(version){
  const root=document.querySelector('#overworld');
  root.querySelector('#map-version').textContent='v'+version;
  root.querySelector('#world-title').textContent='World '+world.id+' · '+world.name;
  root.querySelector('#map-art').src=mapArt;
  const board=root.querySelector('#map-board'),play=root.querySelector('#play-level');
  const buttons=new Map();
  function select(node){
    const level=getLevel(node.levelId),totals=levelTotals(level);
    for(const [id,b] of buttons){const active=id===level.id;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));}
    root.querySelector('#map-level-id').textContent='LEVEL '+level.id;
    root.querySelector('#map-level-name').textContent=level.name;
    root.querySelector('#map-amber').textContent='◆ '+totals.amber+' amber';
    root.querySelector('#map-eggs').textContent='🥚 '+totals.eggs+' eggs';
    root.querySelector('#map-friends').textContent='🦕 '+totals.friends+' '+(totals.friends===1?'friend':'friends');
    play.href=levelHref(level.id);
    root.querySelector('#map-message').textContent='Choose a trail, then start your adventure!';
  }
  for(const node of world.nodes){
    const level=getLevel(node.levelId);
    const button=document.createElement('button');
    button.type='button';button.className='map-node';
    button.style.left=node.x+'%';button.style.top=node.y+'%';
    button.setAttribute('aria-label',level.id+' '+level.name);
    button.setAttribute('aria-pressed','false');
    const number=document.createElement('span');number.className='node-number';number.textContent=level.id;
    const name=document.createElement('span');name.className='node-name';name.textContent=level.name;
    button.append(number,name);button.addEventListener('click',()=>select(node));
    board.append(button);buttons.set(node.levelId,button);
  }
  select(selectedNode(location.search));
}
