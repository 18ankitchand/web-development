import {test} from 'node:test';
import assert from 'node:assert/strict';
import {debounce} from './05-debounce.mjs';
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
test('keeps latest call',async()=>{const seen=[];const f=debounce(x=>seen.push(x),5);f(1);f(2);await wait(30);assert.deepEqual(seen,[2]);});
test('cancel prevents execution',async()=>{let called=false;const f=debounce(()=>called=true,5);f();f.cancel();await wait(30);assert.equal(called,false);});
