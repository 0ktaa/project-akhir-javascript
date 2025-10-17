import { test } from 'node:test';
import assert from 'node:assert/strict';
import sum from './index.js';

// ✅ Kasus normal: dua bilangan positif
test('menjumlahkan dua bilangan positif', () => {
  assert.strictEqual(sum(5, 10), 15);
});

// ✅ Kasus salah satu input bukan number
test('mengembalikan 0 jika salah satu input bukan number', () => {
  assert.strictEqual(sum('5', 10), 0);
  assert.strictEqual(sum(5, '10'), 0);
  assert.strictEqual(sum('a', 'b'), 0);
});

// ✅ Kasus salah satu bilangan negatif
test('mengembalikan 0 jika salah satu bilangan negatif', () => {
  assert.strictEqual(sum(-5, 10), 0);
  assert.strictEqual(sum(5, -10), 0);
  assert.strictEqual(sum(-5, -10), 0);
});

// ✅ Kasus angka 0
test('menjumlahkan dengan angka 0', () => {
  assert.strictEqual(sum(0, 10), 10);
  assert.strictEqual(sum(10, 0), 10);
});

// ✅ Kasus kedua bilangan 0
test('menjumlahkan dua angka nol', () => {
  assert.strictEqual(sum(0, 0), 0);
});
