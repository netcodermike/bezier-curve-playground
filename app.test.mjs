import assert from 'node:assert/strict';
import { construction } from './app.mjs';
const anchors = [[0, 0], [10, 20], [20, 0]];
assert.deepEqual(construction(anchors, .5), { left: [5, 10], right: [15, 10], point: [10, 10] });
assert.deepEqual(construction(anchors, 0).point, anchors[0]);
assert.deepEqual(construction(anchors, 1).point, anchors[2]);
