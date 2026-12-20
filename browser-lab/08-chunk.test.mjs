import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chunk} from './07-chunk.mjs';
test('includes a partial final chunk',()=>assert.deepEqual(chunk([1,2,3,4,5],2),[[1,2],[3,4],[5]]));
test('handles empty arrays and oversized chunks',()=>{assert.deepEqual(chunk([],2),[]);assert.deepEqual(chunk([1],5),[[1]]);});
test('rejects invalid sizes',()=>{for(const size of [0,-1,1.5,NaN,Infinity])assert.throws(()=>chunk([1],size),RangeError);});
