import test from 'node:test';
import assert from 'node:assert/strict';
import { pathTo } from '../packages/fabport/src/common.js';

test('shortest witness order is stable and cycles terminate', () => {
  const edges = new Map([
    ['a', ['b', 'c']],
    ['b', ['a', 'd']],
    ['c', ['d']],
  ]);
  assert.deepEqual(pathTo('a', new Set(['d']), edges), ['a', 'b', 'd']);
  assert.deepEqual(pathTo('a', new Set(['a']), edges), ['a']);
  assert.equal(pathTo('a', new Set(['unreachable']), edges), null);
});
