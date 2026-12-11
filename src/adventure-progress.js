import {levels,levelTotals} from './levels.js';
import {world} from './map-logic.js';
export const progressKey='jj-pocket-adventures:session-progress:v1';
export function cleanProgress(raw){
  const records={};
  for(const node of world.nodes){
    const l=levels.find(l=>l.id===node.levelId);
    const rec=raw?.records?.[node.levelId];
    const total=levelTotals(l).amber;
    if(rec?.completed===true&&Number.isInteger(rec.bestAmber)&&rec.bestAmber>=0&&rec.bestAmber<=total){
      records[node.levelId]={completed:true,bestAmber:rec.bestAmber};
    }
  }
  return {records};
}
export function nodeStatus(progress,id){
  const node=world.nodes.find(n=>n.levelId===id);
  if(!node)return 'locked';
  if(node.requires&&!progress.records[node.requires]?.completed)return 'locked';
  return progress.records[id]?.completed?'completed':'available';
}
export function recordCompletion(progress,id,summary){
  const level=levels.find(l=>l.id===id);
  if(!level||nodeStatus(progress,id)==='locked')return progress;
  const totals=levelTotals(level);
  if(!summary?.complete||summary.eggs!==totals.eggs||summary.friends!==totals.friends||!Number.isInteger(summary.amber)||summary.amber<0||summary.amber>totals.amber)return progress;
  return {records:{...progress.records,[id]:{completed:true,bestAmber:Math.max(progress.records[id]?.bestAmber||0,summary.amber)}}};
}
export function loadProgress(storage){
  try{return cleanProgress(JSON.parse(storage.getItem(progressKey)||'null'));}
  catch{return cleanProgress(null);}
}
export function saveProgress(storage,progress){
  try{storage.setItem(progressKey,JSON.stringify(cleanProgress(progress)));return true;}
  catch{return false;}
}
export function browserProgressStorage(){try{return globalThis.sessionStorage;}catch{return null;}}
export function completionCount(progress){return world.nodes.filter(n=>nodeStatus(progress,n.levelId)==='completed').length;}
