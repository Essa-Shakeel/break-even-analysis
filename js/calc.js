// Break-even and cost-volume-profit math. Pure functions, no DOM: unit-tested in Node.

const nonNeg = (x) => Math.max(0, Number(x) || 0);

/**
 * Break-even, target and margin-of-safety figures for one product or service.
 * contribution margin (cm) = price - variable cost per unit
 * break-even units = fixed costs / cm; target units = (fixed + target profit) / cm
 * Infinity units with a warning when cm is zero or negative, because no volume breaks even.
 */
export function breakEven({ fixed = 0, price = 0, variable = 0, target = 0, units = 0 } = {}) {
  const f = nonNeg(fixed), p = nonNeg(price), v = nonNeg(variable), t = nonNeg(target), u = nonNeg(units);
  const cm = p - v;
  const ok = cm > 0;
  const beUnits = ok ? f / cm : Infinity;
  const targetUnits = ok ? (f + t) / cm : Infinity;
  const marginUnits = ok ? u - beUnits : 0;
  return {
    cm,
    ratio: p > 0 ? cm / p : 0,
    beUnits,
    beRevenue: ok ? beUnits * p : Infinity,
    targetUnits,
    targetRevenue: ok ? targetUnits * p : Infinity,
    marginUnits,
    marginPct: ok && u > 0 ? marginUnits / u : 0,
    profit: cm * u - f,
    warning: ok ? '' : 'Price must be above variable cost per unit, or no volume ever breaks even.',
  };
}

/** Revenue and total cost at evenly spaced volumes from 0 to `top` units, for the CVP chart. */
export function cvpSeries({ fixed = 0, price = 0, variable = 0 } = {}, top = 1, steps = 10) {
  const f = nonNeg(fixed), p = nonNeg(price), v = nonNeg(variable);
  const units = Array.from({ length: steps + 1 }, (_, k) => (Math.max(1, top) * k) / steps);
  return { units, revenue: units.map((x) => p * x), cost: units.map((x) => f + v * x) };
}
