import {test} from 'node:test';
import assert from 'node:assert/strict';
import {levels} from '../src/levels.js';
import {world,levelFromSearch,levelHref,selectedNode,mapHref} from '../src/map-logic.js';
test('map is default for missing or unknown level',()=>{assert.equal(levelFromSearch(''),null);assert.equal(levelFromSearch('?level=invalid'),null);assert.equal(levelFromSearch('?selected=1-2'),null);});
test('each map node points to an existing unique course',()=>{assert.equal(new Set(world.nodes.map(n=>n.levelId)).size,world.nodes.length);for(const n of world.nodes){assert.ok(levels.some(l=>l.id===n.levelId));assert.ok(n.x>0&&n.x<100&&n.y>0&&n.y<100);}});
test('level URLs round trip to the right course',()=>{for(const l of levels)assert.equal(levelFromSearch(levelHref(l.id)),l);assert.throws(()=>levelHref('unknown'));});
test('map returns to selected course while preserving repository subpath',()=>{const path='/Jurassic-Jumble-Pocket-Adventures/';assert.equal(mapHref(path,'1-2'),path+'?selected=1-2');assert.equal(selectedNode('?selected=1-2').levelId,'1-2');assert.equal(selectedNode('?selected=unknown').levelId,'1-1');assert.equal(mapHref(path,'unknown'),path);});
