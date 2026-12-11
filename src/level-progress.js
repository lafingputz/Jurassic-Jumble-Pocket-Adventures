import {defaultLevel} from './levels.js';
export const checkpointSpecs=defaultLevel.checkpoints;
export const exitSpec=defaultLevel.exit;
export function newProgress(){return {checkpoint:-1,exitArmed:true,completed:false};}
export function checkpointAt(p,state,level=defaultLevel){
  if(!p.grounded)return -1;
  return level.checkpoints.findIndex((c,i)=>i>state.checkpoint&&Math.abs(p.x-c.x)<.85&&Math.abs(p.y-c.y)<.12);
}
export function spawnAtCheckpoint(state,level=defaultLevel){
  return level.checkpoints[state.checkpoint]||level.spawn;
}
export function exitAt(p,level=defaultLevel){
  return p.grounded&&Math.abs(p.x-level.exit.x)<.65&&Math.abs(p.y-level.exit.y)<.15;
}
export function completionSummary(objectives,amber,total){
  return {eggs:objectives.eggs,friends:objectives.friends,amber,total,complete:objectives.complete,perfect:objectives.complete&&amber===total};
}
// Trigger once per visit. The player can revisit the exit after exploring.
export function updateExit(state,p,objectives,level=defaultLevel){
  if(!exitAt(p,level)){if(Math.abs(p.x-level.exit.x)>1.1)state.exitArmed=true;return null;}
  if(!state.exitArmed&&(!objectives.complete||state.completed))return null;
  state.exitArmed=false;
  if(!objectives.complete)return 'locked';
  state.completed=true;return 'complete';
}
