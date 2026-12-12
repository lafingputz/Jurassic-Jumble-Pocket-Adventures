import {getLevel,levelTotals} from './levels.js';
import {world} from './map-logic.js';
import {nodeStatus} from './adventure-progress.js';
export function worldSummary(progress){
  const courses=world.nodes.map(n=>{
    const level=getLevel(n.levelId),total=levelTotals(level),status=nodeStatus(progress,n.levelId);
    const completed=status==='completed',bestAmber=completed?progress.records[n.levelId].bestAmber:0;
    return {id:level.id,name:level.name,status,total,amber:bestAmber,eggs:completed?total.eggs:0,friends:completed?total.friends:0,perfect:completed&&bestAmber===total.amber};
  });
  const totals={amber:0,eggs:0,friends:0},collected={amber:0,eggs:0,friends:0};
  for(const c of courses)for(const k of Object.keys(totals)){totals[k]+=c.total[k];collected[k]+=c[k];}
  const completed=courses.filter(c=>c.status==='completed').length,perfect=courses.filter(c=>c.perfect).length;
  return {courses,totals,collected,completed,perfect,levelCount:courses.length,complete:completed===courses.length,champion:perfect===courses.length};
}
export function worldMilestone(before,after){
  const a=worldSummary(before),b=worldSummary(after);
  if(b.champion&&!a.champion)return 'champion';
  if(b.complete&&!a.complete)return 'complete';
  return null;
}
