# Break-Even Analysis

Units and revenue you need to break even or hit a profit target, with a CVP chart.

**Live demo: [essa-shakeel.github.io/break-even-analysis/](https://essa-shakeel.github.io/break-even-analysis/)**

[![Break-Even Analysis screenshot](assets/preview.png)](https://essa-shakeel.github.io/break-even-analysis/)

[![tests](https://github.com/Essa-Shakeel/break-even-analysis/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/break-even-analysis/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #68 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Business & Freelance.

## Features

- Break-even units and revenue from fixed costs and the contribution margin
- Units needed for a target monthly profit
- Margin of safety in units and as a share of expected volume
- Revenue and total cost chart with the break-even revenue marked
- Flags a price at or below variable cost instead of showing a meaningless number

## How it works

Contribution margin is `price - variable cost per unit`. Break-even units are `fixed costs / contribution margin`, and target units are `(fixed costs + target profit) / contribution margin`. Margin of safety is `expected units - break-even units`.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/break-even-analysis.git
cd break-even-analysis
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
