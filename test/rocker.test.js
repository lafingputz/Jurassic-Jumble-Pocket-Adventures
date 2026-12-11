import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rockerDirection} from '../src/rocker.js';
test('left and right sides are digital',()=>{assert.equal(rockerDirection(10,0,100),-1);assert.equal(rockerDirection(90,0,100),1);});
test('center dead zone includes boundaries',()=>{for(const x of [44,50,56])assert.equal(rockerDirection(x,0,100),0);});
test('drag beyond edges preserves direction',()=>{assert.equal(rockerDirection(-20,0,100),-1);assert.equal(rockerDirection(120,0,100),1);});
test('uses current element coordinates and dimensions',()=>{assert.equal(rockerDirection(150,100,100),0);assert.equal(rockerDirection(110,100,100),-1);assert.equal(rockerDirection(190,100,100),1);});
test('invalid geometry is neutral',()=>{assert.equal(rockerDirection(0,0,0),0);assert.equal(rockerDirection(NaN,0,100),0);});
