import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getLevel,levelTotals,rewardLane} from '../src/levels.js';
import {newPlayer,step} from '../src/physics.js';
import {cleanProgress,recordCompletion,nodeStatus,completionCount} from '../src/adventure-progress.js';
const l=getLevel('1-3');
test('ruins is a distinct authored course with correct collectible totals',()=>{assert.equal(l.id,'1-3');assert.deepEqual(levelTotals(l),{"amber":62,"eggs":4,"friends":4});assert.equal(l.checkpoints.length,3);assert.equal(l.zones.length,4);assert.equal(l.water.length,3);assert.ok(l.bounds.maxX-l.bounds.minX>2*(getLevel('1-1').bounds.maxX-getLevel('1-1').bounds.minX));});
test('old completion records stay intact and unlock the new trail',()=>{let p=cleanProgress({records:{'1-1':{completed:true,bestAmber:36},'1-2':{completed:true,bestAmber:21}}});assert.equal(completionCount(p),2);assert.equal(nodeStatus(p,'1-3'),'available');assert.equal(p.records['1-1'].bestAmber,36);assert.equal(p.records['1-2'].bestAmber,21);p=recordCompletion(p,'1-3',{complete:true,eggs:4,friends:4,amber:62});assert.equal(completionCount(p),3);assert.equal(p.records['1-3'].bestAmber,62);});
test('third level cannot be completed before the second',()=>{const p=cleanProgress({records:{'1-1':{completed:true,bestAmber:0}}});assert.equal(nodeStatus(p,'1-3'),'locked');assert.equal(recordCompletion(p,'1-3',{complete:true,eggs:4,friends:4,amber:0}),p);});
test('every new reward lane lies on solid ground and contains its rewards',()=>{for(const a of l.rewardLanes)assert.ok(l.platforms.some(b=>b.top===0&&a.minX>=b.x-b.w/2&&a.maxX<=b.x+b.w/2));for(const o of [...l.breakables,...l.enemies])assert.notEqual(rewardLane(l,o.x),l.bounds);});
function jumpTo(from,target){
  const p={...newPlayer(l),...from};
  for(let i=0;i<180;i++){
    const dx=target.x-p.x,axis=Math.abs(dx)>.5?Math.sign(dx):0;
    assert.equal(step(p,axis,i===0,1/120,false,l),false);
    if(p.grounded){assert.ok(Math.abs(p.x-target.x)<1,'x '+p.x+' target '+target.x);assert.ok(Math.abs(p.y-target.y)<.001,'y '+p.y+' target '+target.y);return;}
  }
  assert.fail('jump did not land');
}
test('all river gaps can be crossed using their stepping platforms',()=>{for(const [left,stepX,stepY,right] of [[21,24,.8,27],[50,53.5,1,57],[79,82.5,.8,86]]){jumpTo({x:left,y:0},{x:stepX,y:stepY});jumpTo({x:stepX,y:stepY},{x:right,y:0});}});
test('all elevated eggs can be reached via adjacent lower platforms',()=>{for(const [x,y,upperX,upperY] of [[5,1.3,9.5,2.45],[30,1.4,34.5,2.55],[60,1.4,64.5,2.6],[89,1.35,93.5,2.55]]){jumpTo({x,y:0},{x,y});jumpTo({x:x+1.5,y},{x:upperX-.5,y:upperY});}});
