import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contourPath, elevation } from './contours.ts';

const hill = { x: 50, y: 50, radiusX: 30, radiusY: 30, height: 1 };
const size = { width: 100, height: 100 };

test('the land is highest at the top of a hill', () => {
  assert.equal(elevation([hill], 50, 50), 1);
  assert.ok(elevation([hill], 70, 50) < 1);
});

test('every point on a contour line is at the same height', () => {
  const path = contourPath([hill], size, 0.5, 2);
  const points = path.split(/[ML]/).filter(Boolean);

  assert.ok(points.length > 0);
  for (const point of points) {
    const [x, y] = point.split(' ').map(Number);
    assert.ok(Math.abs(elevation([hill], x, y) - 0.5) < 0.01);
  }
});

test('draws nothing above the highest point', () => {
  assert.equal(contourPath([hill], size, 2), '');
});
