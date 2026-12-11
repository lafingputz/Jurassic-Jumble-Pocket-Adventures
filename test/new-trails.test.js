import {test} from 'node:test';
import assert from 'node:assert/strict';
import {getLevel,levelTotals,rewardLane} from '../src/levels.js';
import {world,newPaths} from '../src/map-logic.js';
import {newPlayer,step} from '../src/physics.js';
import {cleanProgress,nodeStatus,recordCompletion,completionCount} from '../src/adventure-progress.js';
const expected={"1-4":{"amber":48,"eggs":3,"friends":3},"1-5":{"amber":61,"eggs":4,"friends":4}};
const crossings={"1-4":[[17,20.5,0.8,24],[43,46.5,0.8,50]],"1-5":[[19,22.5,1,26],[45,48.5,0.9,52],[71,74.5,1.05,78]]};
const climbs={"1-4":[[4,1.2,8.5,2.35],[29,1.4,33.5,2.55],[55,1.35,59.5,2.5]],"1-5":[[4,1.4,8.5,2.65],[31,1.4,35.5,2.65],[57,1.4,61.5,2.65],[83,1.4,87.5,2.65]]};
test('new trails and world map have correct totals and routes',()=>{assert.equal(world.nodes.length,5);assert.deepEqual(newPaths.map(p=>p.to),['1-4','1-5']);for(const id of Object.keys(expected))assert.deepEqual(levelTotals(getLevel(id)),expected[id]);});
test('previously completed worlds retain records and unlock the fourth trail',()=>{let p=cleanProgress({records:{'1-1':{completed:true,bestAmber:36},'1-2':{completed:true,bestAmber:21},'1-3':{completed:true,bestAmber:62}}});assert.equal(completionCount(p),3);assert.equal(nodeStatus(p,'1-4'),'available');assert.equal(nodeStatus(p,'1-5'),'locked');assert.equal(p.records['1-3'].bestAmber,62);p=recordCompletion(p,'1-4',{...expected['1-4'],complete:true});assert.equal(nodeStatus(p,'1-5'),'available');p=recordCompletion(p,'1-5',{...expected['1-5'],complete:true});assert.equal(completionCount(p),5);});
test('new checkpoint positions and reward lanes remain safe',()=>{for(const id of Object.keys(expected)){const l=getLevel(id);for(const c of l.checkpoints)assert.ok(!l.enemies.some(e=>c.x>=e.minX-1&&c.x<=e.maxX+1));for(const a of l.rewardLanes)assert.ok(l.platforms.some(b=>b.top===0&&a.minX>=b.x-b.w/2&&a.maxX<=b.x+b.w/2));for(const o of [...l.breakables,...l.enemies])assert.notEqual(rewardLane(l,o.x),l.bounds);}});
function jumpTo(l,from,target){const p={...newPlayer(l),...from};for(let i=0;i<180;i++){const dx=target.x-p.x,axis=Math.abs(dx)>.5?Math.sign(dx):0;assert.equal(step(p,axis,i===0,1/120,false,l),false);if(p.grounded){assert.ok(Math.abs(p.x-target.x)<1);assert.ok(Math.abs(p.y-target.y)<.001);return;}}assert.fail('no landing');}
test('all new crossings are physically reachable',()=>{for(const [id,list] of Object.entries(crossings)){const l=getLevel(id);for(const [a,x,y,b] of list){jumpTo(l,{x:a,y:0},{x,y});jumpTo(l,{x,y},{x:b,y:0});}}});
test('all new elevated eggs have reachable adjacent platforms',()=>{for(const [id,list] of Object.entries(climbs)){const l=getLevel(id);for(const [x,y,u,z] of list){jumpTo(l,{x,y:0},{x,y});jumpTo(l,{x:x+1.4,y},{x:u-.5,y:z});}}});
