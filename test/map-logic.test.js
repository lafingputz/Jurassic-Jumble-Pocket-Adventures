import {test} from 'node:test';
import assert from 'node:assert/strict';
import {levels} from '../src/levels.js';
import {world,levelFromSearch,levelHref,selectedNode,mapHref,versionedHref} from '../src/map-logic.js';
test('map is default for missing or unknown level',()=>{assert.equal(levelFromSearch(''),null);assert.equal(levelFromSearch('?level=invalid'),null);assert.equal(levelFromSearch('?selected=1-2'),null);});
test('each map node points to an existing unique course',()=>{assert.equal(new Set(world.nodes.map(n=>n.levelId)).size,world.nodes.length);for(const n of world.nodes){assert.ok(levels.some(l=>l.id===n.levelId));assert.ok(n.x>0&&n.x<100&&n.y>0&&n.y<100);}});
test('level URLs round trip to the right course',()=>{for(const l of levels)assert.equal(levelFromSearch(levelHref(l.id)),l);assert.throws(()=>levelHref('unknown'));});
test('map returns to selected course while preserving repository subpath',()=>{const path='/Jurassic-Jumble-Pocket-Adventures/';assert.equal(mapHref(path,'1-2'),path+'?selected=1-2');assert.equal(selectedNode('?selected=1-2').levelId,'1-2');assert.equal(selectedNode('?selected=unknown').levelId,'1-1');assert.equal(mapHref(path,'unknown'),path);});

test('versioned navigation preserves all route parameters and repository path',()=>{const v='1.0.1',path='/Jurassic-Jumble-Pocket-Adventures/';assert.equal(versionedHref('?map=1',v),'?map=1&v=1.0.1');assert.equal(versionedHref(mapHref(path,'1-3'),v),path+'?selected=1-3&v=1.0.1');assert.equal(levelFromSearch(versionedHref(levelHref('1-5'),v)).id,'1-5');assert.equal(versionedHref('?summary=1&v=0.9.2',v),'?summary=1&v=1.0.1');assert.equal(versionedHref(path+'#top',v),path+'?v=1.0.1#top');});
