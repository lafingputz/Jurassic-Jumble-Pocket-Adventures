import {levels} from './levels.js';
export const world={id:'1',name:'Fernleaf Valley',nodes:[
  {levelId:'1-1',x:24,y:68},
  {levelId:'1-2',x:68,y:40,requires:'1-1'},
  {levelId:'1-3',x:78,y:78,requires:'1-2'}
]};
export function levelFromSearch(search){
  const id=new URLSearchParams(search).get('level');
  return levels.find(l=>l.id===id)||null;
}
export function levelHref(id){
  if(!levels.some(l=>l.id===id))throw new Error('Unknown level: '+id);
  return '?level='+encodeURIComponent(id);
}
export function selectedNode(search){
  const id=new URLSearchParams(search).get('selected');
  return world.nodes.find(n=>n.levelId===id)||world.nodes[0];
}
export function mapHref(pathname,id){
  return pathname+(world.nodes.some(n=>n.levelId===id)?'?selected='+encodeURIComponent(id):'');
}
