import { test } from 'node:test';
import assert from 'node:assert/strict';
import { breakEven, cvpSeries } from '../js/calc.js';

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);

test('fixed 10000, price 50, variable 30 breaks even at 500 units and 25000 revenue', () => {
  // cm = 50 - 30 = 20; units = 10000 / 20 = 500; revenue = 500 x 50 = 25000; ratio = 20 / 50 = 0.4
  const r = breakEven({ fixed: 10000, price: 50, variable: 30 });
  near(r.cm, 20);
  near(r.beUnits, 500);
  near(r.beRevenue, 25000);
  near(r.ratio, 0.4, 0.0001);
});

test('a 5000 profit target needs 750 units and 37500 revenue', () => {
  // (10000 + 5000) / 20 = 750; 750 x 50 = 37500
  const r = breakEven({ fixed: 10000, price: 50, variable: 30, target: 5000 });
  near(r.targetUnits, 750);
  near(r.targetRevenue, 37500);
});

test('650 expected units is 150 units of safety (23.08%) and 3000 profit', () => {
  // margin = 650 - 500 = 150; 150 / 650 = 0.230769; profit = 20 x 650 - 10000 = 3000
  const r = breakEven({ fixed: 10000, price: 50, variable: 30, units: 650 });
  near(r.marginUnits, 150);
  near(r.marginPct, 0.230769, 0.00001);
  near(r.profit, 3000);
});

test('meal-prep box: 4850 fixed, 12.50 price, 4.10 variable, 3000 target, 800 units', () => {
  // cm = 8.40; break-even = 4850 / 8.40 = 577.38 units; revenue = 4850 x 12.50 / 8.40 = 7217.26
  // target units = 7850 / 8.40 = 934.52; profit at 800 = 8.40 x 800 - 4850 = 1870
  const r = breakEven({ fixed: 4850, price: 12.5, variable: 4.1, target: 3000, units: 800 });
  near(r.beUnits, 577.38);
  near(r.beRevenue, 7217.26);
  near(r.targetUnits, 934.52);
  near(r.profit, 1870);
});

test('price at or below variable cost never breaks even and warns, without NaN', () => {
  // cm = 20 - 25 = -5; profit at 100 units = -5 x 100 - 1000 = -1500
  const r = breakEven({ fixed: 1000, price: 20, variable: 25, units: 100 });
  assert.equal(r.beUnits, Infinity);
  assert.ok(r.warning.length > 0);
  near(r.profit, -1500);
});

test('all-zero input returns finite numbers and a warning', () => {
  const r = breakEven();
  assert.equal(r.profit, 0);
  assert.equal(r.ratio, 0);
  assert.ok(r.warning.length > 0);
});

test('CVP chart: revenue and cost cross at 500 units when top is 1000', () => {
  // step 5 of 10 = 500 units: revenue 50 x 500 = 25000; cost 10000 + 30 x 500 = 25000
  const s = cvpSeries({ fixed: 10000, price: 50, variable: 30 }, 1000, 10);
  near(s.units[5], 500);
  near(s.revenue[5], 25000);
  near(s.cost[5], 25000);
  near(s.cost[0], 10000);
  near(s.revenue[10], 50000);
});
