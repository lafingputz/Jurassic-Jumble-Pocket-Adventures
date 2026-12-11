import {test} from 'node:test';
import assert from 'node:assert/strict';
import {eggSpecs,friendSpecs,eggInReach,objectiveProgress,freeFriend} from '../src/objective-logic.js';
test('three eggs and two friends',()=>{assert.equal(eggSpecs.length,3);assert.equal(friendSpecs.length,2);});
test('egg pickup requires proximity at its elevation',()=>{const e={x:5,y:1.55,collected:false};assert.equal(eggInReach(e,{x:5,y:0}),false);assert.equal(eggInReach(e,{x:5,y:1.55}),true);assert.equal(eggInReach(e,{x:6,y:1.55}),false);assert.equal(eggInReach({...e,collected:true},{x:5,y:1.55}),false);});
test('rescue only occurs once',()=>{const f={hp:1};assert.equal(freeFriend(f),true);assert.equal(f.hp,0);assert.equal(freeFriend(f),false);});
test('completion requires both objectives, not amber',()=>{const eggs=eggSpecs.map(e=>({...e,collected:true})),friends=friendSpecs.map(f=>({...f,hp:0}));assert.equal(objectiveProgress(eggs,friends).complete,true);friends[0].hp=1;assert.equal(objectiveProgress(eggs,friends).complete,false);friends[0].hp=0;eggs[1].collected=false;assert.equal(objectiveProgress(eggs,friends).complete,false);});
