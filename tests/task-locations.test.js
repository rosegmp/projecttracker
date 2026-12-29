import test from 'node:test';
import assert from 'node:assert/strict';
import { taskLocationOptions } from '../src/utils/taskLocations.js';

test('recover locations after reload only from tasks in the selected project', () => {
  const tasks = [
    { projectId: 'p', location: '  Guest   Room ', done: true },
    { projectId: 'p', location: 'guest room' },
    { projectId: 'p', location: ' ' },
    { projectId: 'other', location: 'Garage' },
  ];
  assert.deepEqual(taskLocationOptions({ id: 'p' }, tasks), ['Guest Room']);
  assert.deepEqual(taskLocationOptions(undefined, tasks), []);
  assert.deepEqual(taskLocationOptions({ id: 'p', locations: ['Attic', 'Guest room'] }, tasks), ['Attic', 'Guest room']);
});
