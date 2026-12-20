import {test} from 'node:test';
import assert from 'node:assert/strict';
import {uniqueBy} from './09-deduplicate.mjs';
test('keeps first item for each key',()=>{const first={id:1,name:'A'},second={id:2,name:'B'};assert.deepEqual(uniqueBy([first,second,{id:1,name:'C'}],x=>x.id),[first,second]);});
test('handles empty input and falsy keys',()=>{assert.deepEqual(uniqueBy([],x=>x),[]);assert.deepEqual(uniqueBy([0,false,0,false],x=>x),[0,false]);});
