// A certificate for the path with vertices 1 through 23. No packages required.
import assert from 'node:assert/strict';

const order = 23;
const sources = [3, 11, 17, 21, 23];
const vertices = Array.from({ length: order }, (_, i) => i + 1);

function burnPath(n, schedule) {
  let burnt = new Set();
  for (const source of schedule) {
    assert.ok(source >= 1 && source <= n && !burnt.has(source));
    const next = new Set([source, ...burnt]);
    for (const v of burnt) {
      if (v > 1) next.add(v - 1);
      if (v < n) next.add(v + 1);
    }
    burnt = next;
  }
  return burnt;
}

assert.equal(burnPath(order, sources).size, order);
const fourRoundCapacity = [3, 2, 1, 0].reduce((sum, r) => sum + 2 * r + 1, 0);
assert.ok(fourRoundCapacity < order);

// A cover of size 12 and an independent set of size 12 certify optimality.
const independent = vertices.filter(v => v % 2 === 1);
const cover = independent.map(v => v === order ? [v] : [v, v + 1]);
assert.deepEqual(cover.flat(), vertices);
for (const clique of cover) assert.ok(clique.at(-1) - clique[0] <= 1);
for (let i = 1; i < independent.length; i++) {
  assert.ok(independent[i] - independent[i - 1] > 1);
}
assert.equal(independent.length, cover.length);
const bound = 3 * sources.length - 4;
assert.ok(cover.length > bound);
console.log(`P23: burning number = ${sources.length}, clique cover = ${cover.length}, conjectured upper bound = ${bound}.`);

// Check the finite transition region with the exact path formulas.
const failures = [];
for (let n = 2; n <= 36; n++) {
  if (Math.ceil(n / 2) > 3 * Math.ceil(Math.sqrt(n)) - 4) failures.push(n);
}
assert.deepEqual(failures, [23, 24, 25, 29, 30, 31, 32, 33, 34, 35, 36]);
console.log(`Counterexamples through 36 vertices: ${failures.join(', ')}.`);
