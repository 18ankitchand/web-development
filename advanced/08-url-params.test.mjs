import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildSearchUrl} from './07-url-params.mjs';
test('encodes values and preserves unrelated parameters',()=>{const url=new URL(buildSearchUrl('https://example.com/?page=2',{q:'web & design',active:false}));assert.equal(url.searchParams.get('q'),'web & design');assert.equal(url.searchParams.get('active'),'false');assert.equal(url.searchParams.get('page'),'2');});
test('removes blank filters',()=>{assert.equal(buildSearchUrl('https://example.com/?q=old',{q:''}),'https://example.com/');});
