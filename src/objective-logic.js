import {defaultLevel} from './levels.js';
export const eggSpecs=defaultLevel.eggs;
export const friendSpecs=defaultLevel.friends;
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
