import {defaultLevel,countRewards} from './levels.js';
export const BITE_IMPACT=.14, BITE_DURATION=.44;
export const objectSpecs=defaultLevel.breakables;
export const rewardTotal=countRewards(objectSpecs);
export function nearestTarget(objects,p){
  let best=null,dist=Infinity;
  for(const o of objects){
    const forward=(o.x-p.x)*p.facing;
    if(o.hp<=0||forward<=.05||forward>2.05||Math.abs(o.y-p.y)>.45)continue;
    if(forward<dist){best=o;dist=forward;}
  }
  return best;
}
export function createBite(onImpact){
  let time=null;
  return {get time(){return time;},reset(){time=null;},update(p,pressed,dt){
    if(!p.grounded){time=null;return;}
    if(time===null){if(pressed)time=0;else return;}
    const old=time;time+=dt;
    if(old<BITE_IMPACT&&time>=BITE_IMPACT)onImpact(p);
    if(time>=BITE_DURATION)time=null;
  }};
}
