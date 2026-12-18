import {test} from 'node:test';
import assert from 'node:assert/strict';
import {groupBy} from './06-group-by.mjs';
test('groups by category while preserving order',()=>{assert.deepEqual([...groupBy(['apple','banana','apricot'],x=>x[0])],[['a',['apple','apricot']],['b',['banana']]]);});
test('supports empty arrays and object keys',()=>{assert.equal(groupBy([],x=>x).size,0);const key={};assert.deepEqual(groupBy([1,2],()=>key).get(key),[1,2]);});
