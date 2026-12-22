import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeCell } from './grade.js';

const cell = { health: 90, temperature: 25, voltage: 3.6, swollen: false };
const grade = (change) => gradeCell({ ...cell, ...change }).grade;

test('health boundaries', () => {
  assert.equal(grade({ health: 80 }), 'A');
  assert.equal(grade({ health: 79 }), 'B');
  assert.equal(grade({ health: 70 }), 'B');
  assert.equal(grade({ health: 69 }), 'C');
});

test('an unsafe cell is never reused, however healthy', () => {
  assert.equal(grade({ swollen: true }), 'C');
  assert.equal(grade({ temperature: 46 }), 'C');
  assert.equal(grade({ voltage: 2.4 }), 'C');
  assert.equal(grade({ temperature: 45, voltage: 2.5 }), 'A');
});
