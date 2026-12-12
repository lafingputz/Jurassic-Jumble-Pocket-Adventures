import {test} from 'node:test';
import assert from 'node:assert/strict';
import {levels,defaultLevel,getLevel,levelTotals,rewardLane} from '../src/levels.js';
import {newPlayer,step} from '../src/physics.js';
import {newProgress,checkpointAt,spawnAtCheckpoint,updateExit} from '../src/level-progress.js';
const second=getLevel('1-2');
test('valid IDs select independent definitions; unknown ID falls back',()=>{assert.equal(getLevel('1-1'),defaultLevel);assert.notEqual(second,defaultLevel);assert.equal(getLevel('invalid'),defaultLevel);});
test('level totals are calculated from definitions',()=>{assert.deepEqual(levelTotals(defaultLevel),{amber:36,eggs:3,friends:2});assert.deepEqual(levelTotals(second),{amber:21,eggs:2,friends:1});});
test('spawn, collision bounds and fall reset use selected level',()=>{const p=newPlayer(second);assert.equal(p.x,-4);for(let i=0;i<300;i++)step(p,-1,false,1/120,false,second);assert.equal(p.x,-7);assert.equal(p.y,0);p.y=-9;assert.equal(step(p,0,false,1/120,false,second),true);assert.equal(p.x,-4);});
test('level-specific checkpoint and exit positions',()=>{const s=newProgress();assert.deepEqual(spawnAtCheckpoint(s,second),second.spawn);assert.equal(checkpointAt({x:21.5,y:0,grounded:true},s,second),0);assert.equal(checkpointAt({x:30.8,y:0,grounded:true},s,second),-1);s.checkpoint=0;assert.deepEqual(spawnAtCheckpoint(s,second),second.checkpoints[0]);assert.equal(updateExit(s,{x:37,y:0,grounded:true},{complete:true},second),'complete');});
test('reward lanes reflect each course',()=>{assert.equal(rewardLane(defaultLevel,25).maxX,26.7);assert.equal(rewardLane(second,10).maxX,17.7);assert.equal(rewardLane(second,29).minX,21.3);});
test('all placed items and spawn markers are supported by platforms',()=>{for(const l of levels){for(const p of [l.spawn,l.exit,...l.checkpoints,...l.eggs,...l.friends,...l.breakables,...l.enemies,...l.gems.map(([x,y])=>({x,y}))])assert.ok(l.platforms.some(b=>Math.abs(b.x-p.x)<=b.w/2&&b.top===p.y),l.id+': '+JSON.stringify(p));}});

test('checkpoint flags are clear of overhead platforms',()=>{for(const l of levels){for(const c of l.checkpoints){const left=c.x-.31,right=c.x+.59;assert.ok(!l.platforms.some(p=>p.top>c.y&&p.top-.42<c.y+1.88&&p.x+p.w/2>left&&p.x-p.w/2<right),l.id+' checkpoint '+c.x);}}});

// Cage extents include the outer corner posts (x +/- .7075) and roof (y 1.4275), rounded up for clearance.
test('rescue cages have full ground support and clear overhead platforms',()=>{for(const l of levels){for(const c of l.friends){const left=c.x-.75,right=c.x+.75;assert.ok(l.platforms.some(p=>p.top===c.y&&p.x-p.w/2<=left&&p.x+p.w/2>=right),l.id+' unsupported cage '+c.x);assert.ok(!l.platforms.some(p=>p.top>c.y&&p.top-.42<c.y+1.5&&p.x+p.w/2>left&&p.x-p.w/2<right),l.id+' overlapping cage '+c.x);}}});

// Cage half-width .75 plus exit gate half-width 1.0, including caps.
test('rescue cages do not intersect exit gates',()=>{for(const l of levels)for(const c of l.friends)assert.ok(Math.abs(c.x-l.exit.x)>=1.75||c.y+1.5<=l.exit.y||c.y>=l.exit.y+2.54,l.id+' cage at '+c.x+' overlaps exit '+l.exit.x);});
test('Canopy Heights extended clearing supports the gate and allows reaching the new exit',()=>{const l=getLevel('1-5');assert.equal(l.exit.x,99);assert.equal(l.friends.at(-1).x,95);assert.ok(l.platforms.some(b=>b.top===0&&b.x-b.w/2<=98&&b.x+b.w/2>=100));const p={...newPlayer(l),x:95};for(let i=0;i<240;i++)assert.equal(step(p,1,false,1/120,false,l),false);assert.equal(p.x,99);assert.equal(p.y,0);assert.equal(p.grounded,true);const s=newProgress();assert.equal(updateExit(s,p,{complete:false},l),'locked');assert.equal(updateExit(s,p,{complete:true},l),'complete');assert.deepEqual(levelTotals(l),{amber:61,eggs:4,friends:4});});
