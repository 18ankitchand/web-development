import {test} from 'node:test';
import assert from 'node:assert/strict';
import {paginate} from './06-pagination.mjs';
test('first and final pages',()=>{assert.deepEqual(paginate([1,2,3],1,2),{items:[1,2],totalPages:2});assert.deepEqual(paginate([1,2,3],2,2),{items:[3],totalPages:2});});
test('empty and out-of-range pages',()=>{assert.deepEqual(paginate([],1,2),{items:[],totalPages:0});assert.deepEqual(paginate([1],2,2).items,[]);});
test('invalid arguments',()=>{assert.throws(()=>paginate([],0,2),RangeError);assert.throws(()=>paginate([],1,0),RangeError);});
