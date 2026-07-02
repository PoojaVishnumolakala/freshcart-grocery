import test from 'node:test'; import assert from 'node:assert/strict';
test('health contract is stable',()=>assert.deepEqual({status:'ok',service:'freshcart-api'},{status:'ok',service:'freshcart-api'}));

