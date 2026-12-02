// UI wiring for Break-Even Analysis. Nothing is saved or sent anywhere.
import { $, money, num, pct, readForm, onInput, kpis, table, ready } from './ui.js';
import { lineChart } from './chart.js';
import { breakEven, cvpSeries } from './calc.js';

const form = $('#inputs');

// Infinite break-even (price at or below variable cost) shows as text, never as a number.
const units = (x) => (Number.isFinite(x) ? num(x) : 'Never');
const dollars = (x) => (Number.isFinite(x) ? money(x) : 'Never');

/** Round up to one significant step, so the chart axis ends on a clean number. */
function niceCeil(x) {
  const m = 10 ** Math.floor(Math.log10(x));
  return Math.ceil(x / m) * m;
}

function render() {
  const f = readForm(form);
  const r = breakEven(f);

  kpis($('#kpis'), [
    { label: 'Break-even units', value: units(r.beUnits), tone: 'main' },
    { label: 'Break-even revenue', value: dollars(r.beRevenue) },
    { label: 'Units for target profit', value: units(r.targetUnits) },
    { label: 'Profit at expected units', value: money(r.profit), tone: r.profit >= 0 ? 'good' : 'bad' },
  ]);

  const side = r.marginUnits >= 0 ? 'above' : 'below';
  $('#verdict').textContent = r.warning
    || `You break even at ${num(r.beUnits)} units. Your expected ${num(f.units)} units sit ${num(Math.abs(r.marginUnits))} ${side} that point, `
      + `a margin of safety of ${pct(r.marginPct)}.`;

  table($('#table'), ['Scenario', 'Units', 'Revenue'], [
    ['Break-even', units(r.beUnits), dollars(r.beRevenue)],
    [`Target profit of ${money(f.target, 0)}`, units(r.targetUnits), dollars(r.targetRevenue)],
    ['Expected volume', num(f.units), money(f.units * f.price)],
  ], { num: [1, 2] });

  const peak = [r.beUnits, r.targetUnits, f.units, 1].filter(Number.isFinite);
  const top = niceCeil(Math.max(...peak) * 1.25);
  const cvp = cvpSeries(f, top, 10);
  lineChart($('#chart'), {
    labels: cvp.units.map((u) => num(u)),
    series: [
      { name: 'Revenue', data: cvp.revenue },
      { name: 'Total cost', data: cvp.cost },
      { name: 'Break-even revenue', data: cvp.units.map(() => r.beRevenue), dash: true },
    ],
    y: (v) => money(v, 0),
  });
}

onInput(form, render);
render();
ready();
