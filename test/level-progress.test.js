import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newProgress,checkpointAt,spawnAtCheckpoint,updateExit,completionSummary,checkpointSpecs} from '../src/level-progress.js';
const ground=x=>({x,y:0,grounded:true});
test('initial spawn and ordered checkpoints',()=>{const s=newProgress();assert.deepEqual(spawnAtCheckpoint(s),{x:-5,y:0});assert.equal(checkpointAt(ground(21.5),s),0);s.checkpoint=0;assert.equal(checkpointAt(ground(21.5),s),-1);assert.equal(checkpointAt(ground(30.8),s),1);s.checkpoint=1;assert.deepEqual(spawnAtCheckpoint(s),checkpointSpecs[1]);assert.equal(checkpointAt(ground(21.5),s),-1);});
test('airborne player cannot activate ground checkpoint',()=>{assert.equal(checkpointAt({x:21.5,y:1.6,grounded:false},newProgress()),-1);});
test('exit locked until objectives complete; rearms after leaving',()=>{const s=newProgress();assert.equal(updateExit(s,ground(46),{complete:false}),'locked');assert.equal(updateExit(s,ground(46),{complete:false}),null);assert.equal(updateExit(s,ground(43),{complete:true}),null);assert.equal(updateExit(s,ground(46),{complete:true}),'complete');assert.equal(s.completed,true);assert.equal(updateExit(s,ground(46),{complete:true}),null);});
test('amber is optional for completion but required for perfection',()=>{const o={eggs:3,friends:2,complete:true};assert.equal(completionSummary(o,12,36).complete,true);assert.equal(completionSummary(o,12,36).perfect,false);assert.equal(completionSummary(o,36,36).perfect,true);});
