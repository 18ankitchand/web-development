import {test} from 'node:test';
import assert from 'node:assert/strict';
import {slugify} from './08-slug.mjs';
test('normalizes words and punctuation',()=>{assert.equal(slugify(' Hello, Web! '),'hello-web');assert.equal(slugify('!!!'),'');});
test('preserves international letters',()=>{assert.equal(slugify('Café au lait'),'café-au-lait');});
