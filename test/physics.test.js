import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newPlayer,step} from '../src/physics.js';
const dt=1/120;
test('player rests on ground',()=>{const p=newPlayer();for(let i=0;i<120;i++)step(p,0,false,dt);assert.equal(p.y,0);assert.equal(p.grounded,true);});
test('jump rises and lands',()=>{const p=newPlayer();step(p,0,true,dt);assert.ok(p.y>0);for(let i=0;i<120;i++)step(p,0,false,dt);assert.equal(p.y,0);assert.equal(p.grounded,true);});
test('movement follows direction and stops',()=>{const p=newPlayer();for(let i=0;i<60;i++)step(p,1,false,dt);assert.ok(p.x>-3);for(let i=0;i<60;i++)step(p,0,false,dt);assert.equal(p.vx,0);});
test('fall below level respawns',()=>{const p=newPlayer();p.y=-9;step(p,0,false,dt);assert.equal(p.x,-5);assert.equal(p.y,0);});
