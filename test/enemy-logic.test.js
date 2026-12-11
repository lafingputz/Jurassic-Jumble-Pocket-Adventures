import {test} from 'node:test';
import assert from 'node:assert/strict';
import {enemySpecs,enemyRewardTotal,moveEnemy,contactEnemy,newHealth,tickHealth,takeDamage} from '../src/enemy-logic.js';
test('two enemies yield six gems',()=>{assert.equal(enemySpecs.length,2);assert.equal(enemyRewardTotal,6);});
test('patrol turns at boundary',()=>{const e={...enemySpecs[0],x:19.19,facing:1};moveEnemy(e,{x:-5,y:0},.1);assert.equal(e.x,e.maxX);assert.equal(e.facing,-1);});
test('enemy approaches nearby player but stays in patrol bounds',()=>{const e={...enemySpecs[0]};moveEnemy(e,{x:16,y:0},.1);assert.ok(e.x<17);assert.equal(e.facing,-1);for(let i=0;i<100;i++)moveEnemy(e,{x:14,y:0},.1);assert.ok(e.x>=e.minX&&e.x<=e.maxX);});
test('jump clears enemy and defeated enemy is harmless',()=>{const e=enemySpecs[0];assert.equal(contactEnemy(e,{x:e.x,y:0}),true);assert.equal(contactEnemy(e,{x:e.x,y:1}),false);assert.equal(contactEnemy({...e,hp:0},{x:e.x,y:0}),false);});
test('one heart lost, knockback away and immunity',()=>{const h=newHealth(),p={x:0,facing:1,grounded:true};assert.equal(takeDamage(h,p,{x:1}),true);assert.equal(h.hearts,2);assert.ok(p.vx<0&&p.vy>0);assert.equal(takeDamage(h,p,{x:1}),false);tickHealth(h,1.21);assert.equal(takeDamage(h,p,{x:1}),true);assert.equal(h.hearts,1);});
