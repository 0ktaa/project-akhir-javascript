import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from './index.js';

test('menjumlahkan dua angka positif', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('menjumlahkan angka negatif', () => {
  assert.strictEqual(sum(-2, -3), -5);
});

test('menjumlahkan angka positif dan negatif', () => {
  assert.strictEqual(sum(10, -5), 5);
});

test('hasil penjumlahan dengan nol', () => {
  assert.strictEqual(sum(0, 7), 7);
});
