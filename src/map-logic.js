import {levels} from './levels.js';
export const world={id:'1',name:'Fernleaf Valley',nodes:[
  {levelId:'1-1',x:24,y:68},
  {levelId:'1-2',x:68,y:40,requires:'1-1'},
  {levelId:'1-3',x:78,y:78,requires:'1-2'},
  {levelId:'1-4',x:83,y:21,requires:'1-3'},
  {levelId:'1-5',x:39,y:30,requires:'1-4'}
]};
export const newPaths=[
  {to:'1-4',d:'M624 390 C708 354 724 258 696 194 Q678 145 664 105'},
  {to:'1-5',d:'M664 105 C580 65 470 95 420 112 S350 155 312 150'}
];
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

// Preserve route parameters and repository subpaths while separating cached releases.
export function versionedHref(href,version){
  const hashIndex=href.indexOf('#'),fragment=hashIndex<0?'':href.slice(hashIndex),route=hashIndex<0?href:href.slice(0,hashIndex);
  const i=route.indexOf('?'),path=i<0?route:route.slice(0,i),params=new URLSearchParams(i<0?'':route.slice(i+1));
  params.set('v',version);return path+'?'+params.toString()+fragment;
}
