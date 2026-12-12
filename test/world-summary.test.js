import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cleanProgress,recordCompletion} from '../src/adventure-progress.js';
import {worldSummary,worldMilestone} from '../src/world-summary.js';
import {levels,levelTotals} from '../src/levels.js';
const fresh=()=>cleanProgress(null);
function finish(p,l,amber){return recordCompletion(p,l.id,{...levelTotals(l),complete:true,amber});}
function all(perfect=false){let p=fresh();for(const l of levels)p=finish(p,l,perfect?levelTotals(l).amber:0);return p;}
test('world statistics derive correct totals from level definitions',()=>{const s=worldSummary(fresh());assert.deepEqual(s.totals,{amber:228,eggs:16,friends:14});assert.deepEqual(s.collected,{amber:0,eggs:0,friends:0});assert.equal(s.levelCount,5);assert.equal(s.complete,false);assert.equal(s.champion,false);});
test('partial completed runs contribute only saved totals',()=>{const p=finish(fresh(),levels[0],12),s=worldSummary(p);assert.deepEqual(s.collected,{amber:12,eggs:3,friends:2});assert.equal(s.completed,1);assert.equal(s.perfect,0);assert.equal(s.courses[1].status,'available');assert.equal(s.courses[2].status,'locked');});
test('world completion does not require amber',()=>{const p=all(),s=worldSummary(p);assert.equal(s.complete,true);assert.equal(s.champion,false);assert.deepEqual(s.collected,{amber:0,eggs:16,friends:14});assert.equal(worldMilestone(fresh(),p),'complete');});
test('all perfect trails earn champion without changing saves',()=>{const p=all(true),s=worldSummary(cleanProgress(p));assert.equal(s.complete,true);assert.equal(s.champion,true);assert.equal(s.perfect,5);assert.deepEqual(s.collected,s.totals);assert.equal(worldMilestone(all(),p),'champion');assert.equal(worldMilestone(p,p),null);});
test('improving the last remaining amber record triggers champion once',()=>{let p=all(true);p={records:{...p.records,'1-5':{completed:true,bestAmber:60}}};const next=finish(p,levels[4],61);assert.equal(worldMilestone(p,next),'champion');assert.equal(worldMilestone(next,finish(next,levels[4],0)),null);assert.equal(worldSummary(fresh()).champion,false);});
