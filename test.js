'use strict';

const assert = require('node:assert/strict');
const { mintReef, parseStepCount } = require('./index.js');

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

// The regex end anchor also matches before a final line terminator.
for (const ending of ['\n', '\r', '\r\n', '\u2028', '\u2029']) {
  assert.throws(() => mintReef('#2a9d8f' + ending), TypeError);
}

for (const steps of [0, 1, 17, 2.5, NaN, Infinity, '3', null]) {
  assert.throws(() => mintReef(undefined, steps), RangeError);
}

assert.equal(parseStepCount(), 5);
for (let steps = 2; steps <= 16; steps++) {
  assert.equal(parseStepCount(String(steps)), steps);
}
assert.equal(parseStepCount('03'), 3);
assert.deepEqual(mintReef('#000000', parseStepCount('3')), [
  '#000000', '#808080', '#ffffff'
]);

for (const count of [
  '', ' ', ' 3', '3 ', '3\n', '3\r', '3\r\n', '3\u2028', '3\u2029',
  '0x3', '0b11', '3e0', '3.0', '+3', '-3', '2.5',
  '0', '1', '17', 'NaN', 'Infinity', '9'.repeat(400), 3, null
]) {
  assert.throws(() => parseStepCount(count), {
    name: 'RangeError',
    message: 'Steps must be an integer from 2 to 16.'
  });
}

console.log('All tests passed.');
