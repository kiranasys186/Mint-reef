'use strict';

const assert = require('node:assert/strict');
const { mintReef } = require('./index.js');

assert.deepEqual(mintReef('#000000', 3), ['#000000', '#808080', '#ffffff']);
assert.deepEqual(mintReef('#2A9D8F', 2), ['#2a9d8f', '#ffffff']);
assert.deepEqual(mintReef('#ffffff', 2), ['#ffffff', '#ffffff']);
assert.deepEqual(mintReef(), [
  '#2a9d8f', '#5fb6ab', '#95cec7', '#cae7e3', '#ffffff'
]);
assert.equal(mintReef(undefined, 16).length, 16);

for (const base of ['mint', '#abc', '#ggffff', '#ffffff\n', '', null, 42]) {
  assert.throws(() => mintReef(base), TypeError);
}
for (const steps of [0, 1, 17, 2.5, NaN, Infinity, '3', null]) {
  assert.throws(() => mintReef(undefined, steps), RangeError);
}

console.log('All tests passed.');
