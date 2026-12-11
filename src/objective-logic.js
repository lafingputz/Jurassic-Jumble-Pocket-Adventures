export const eggSpecs=[{x:5,y:1.55},{x:10,y:2.7},{x:38,y:1.6}];
export const friendSpecs=[{x:11,y:0,color:0x78bfe0},{x:44,y:0,color:0xe7a24b}];
export function eggInReach(e,p){
  return !e.collected&&Math.abs(p.x-e.x)<.78&&Math.abs(p.y-e.y)<.70;
}
export function objectiveProgress(eggs,friends){
  const eggCount=eggs.filter(e=>e.collected).length;
  const friendCount=friends.filter(f=>f.hp===0).length;
  return {eggs:eggCount,friends:friendCount,complete:eggCount===eggs.length&&friendCount===friends.length};
}
export function freeFriend(friend){
  if(friend.hp!==1)return false;
  friend.hp=0;friend.celebration=0;return true;
}
