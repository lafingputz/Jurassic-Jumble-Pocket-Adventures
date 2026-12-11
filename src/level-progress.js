export const checkpointSpecs=[{x:21.5,y:0},{x:30.8,y:0}];
export const exitSpec={x:46,y:0};
export function newProgress(){return {checkpoint:-1,exitArmed:true,completed:false};}
export function checkpointAt(p,state){
  if(!p.grounded)return -1;
  return checkpointSpecs.findIndex((c,i)=>i>state.checkpoint&&Math.abs(p.x-c.x)<.85&&Math.abs(p.y-c.y)<.12);
}
export function spawnAtCheckpoint(state){
  return checkpointSpecs[state.checkpoint]||{x:-5,y:0};
}
export function exitAt(p){
  return p.grounded&&Math.abs(p.x-exitSpec.x)<.65&&Math.abs(p.y-exitSpec.y)<.15;
}
export function completionSummary(objectives,amber,total){
  return {eggs:objectives.eggs,friends:objectives.friends,amber,total,complete:objectives.complete,perfect:objectives.complete&&amber===total};
}
// Trigger once per visit. The player can revisit the exit after exploring.
export function updateExit(state,p,objectives){
  if(!exitAt(p)){if(Math.abs(p.x-exitSpec.x)>1.1)state.exitArmed=true;return null;}
  if(!state.exitArmed&&(!objectives.complete||state.completed))return null;
  state.exitArmed=false;
  if(!objectives.complete)return 'locked';
  state.completed=true;return 'complete';
}
