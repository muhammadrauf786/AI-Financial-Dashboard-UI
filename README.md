# AI Financial Dashboard UI: SaaS Metrics Sketch

Financial dashboard UI sketch for Next.js: metric cards, a Recharts revenue area chart with range buttons, Zustand range state, and a floating chat widget meant to change the chart range by function calling.

Full write-up: https://muhammadrauf.com/ai-financial-dashboard-ui-recharts-function-calling/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the application, the model, and any billing or finance service were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the page, chat widget, metric card, chart, and chat route contain escaped template literals. The shadcn and Tremor libraries named in the requirements document are not present. Treat this as layout sketch material to copy into a real application.

The chart data is a random walk generated at module load, different on every reload, with an upward drift built into the step size. It is labelled real-time metrics and MRR growth, but the values are daily points with no subscription, invoice, refund, trial, discount, tax, currency, tenant, or data source behind them. Sample data is not labelled anywhere in the interface.

The four metric cards, total revenue, active subscribers, MRR, and churn rate, are hardcoded values with hardcoded trends against an undefined last period. They do not respond to the selected range and cannot be reconciled with the chart. Churn falling is coloured red because the card assumes down is always bad. No metric has a written definition or formula.

Without a model key the chat route ignores the prompt and always emits a fixed one month function call, unlabelled, and the widget hides the raw call behind an updating message. With a key, structured tool invocations are never handled: the response callback is empty, and when the message finishes the widget regex searches assistant prose for a range value. Ordinary prose mentioning a range can move the chart. There is no confirmation, undo, or announcement of what changed.

Range handling is broken in quiet ways. Year to date exists in the enum but not in the buttons, and the chart treats year to date, one year, and all as the identical full series. Downsampling drops the final point on longer ranges, so the header number is an earlier sampled value, not the latest. Dates have no year. The tooltip has no currency formatting. There is no comparison period, custom range, data table, export, annotation, empty state, or error state.

Accessibility and assembly faults: chat toggle, close, and send buttons have no labels, the input has no label, messages are not announced, no Escape, focus management, loading, or error state, fixed panel width can overflow narrow phones, range buttons expose no pressed state, and the chart has no text alternative.

The chat route is open with no authentication, rate limit, message cap, or timeout. Client supplied message roles ride along. The model name is old and hardcoded, the older functions interface is used, and the client is constructed at module load before the mock branch.

## What exists

- Metric card row and revenue area chart layout
- Range buttons with Zustand state
- Floating chat widget shape
- Chat route shape with fixed mock and model modes

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Financial-Dashboard-UI.git
cd AI-Financial-Dashboard-UI
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and connect real billing data with written metric definitions before showing numbers to anyone.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start, tests.
2. Label sample data everywhere, seed the generator, mark mock chart changes as demo actions.
3. Connect a real source: billing provider or database, authenticated tenant, currency, timezone, last updated time.
4. Define metrics in writing: MRR, churn, active subscribers, total revenue, trend period, refunds, trials, proration. Compute cards and chart from the same query.
5. Calendar aware ranges: month, quarter, year to date, one year, all, custom, comparison period, range in the URL.
6. Keep the final point when sampling, format currency everywhere, show full dates with years.
7. Real tool calling: structured invocations, schema validated arguments, visible confirmation, undo, no chart movement from prose.
8. Protect the route: authentication, rate limits, caps, timeouts, safe errors, server owned system prompt.
9. Data table, CSV export, annotations, empty and error states, card and chart reconciliation.
10. Labelled controls, pressed state, focus management, Escape, live announcements, loading and error states, chart text summary.
11. Test mock labelling, range boundaries, sampling endpoints, malformed tool calls, prose ranges, keyboard use, narrow screens.

## Testing

Needed coverage: sample labelling, metric formulas against fixture billing data, range boundaries including year to date, downsampling endpoints, tool call validation, prose that mentions ranges, chat failure states, keyboard only use, and screen reader announcements.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Random chart data, different every reload, sample data unlabelled
- Hardcoded metric cards, disconnected from range and chart, no definitions
- Mock chat always selects one month for every prompt
- Tool calling parsed by regex from prose, structured invocations unhandled
- Year to date, one year, and all ranges identical in the chart
- Downsampling drops the latest point, header number is stale
- No billing source, tenant, currency, export, table, or reconciliation
- Weak chat and chart accessibility, silent failures
- Open route, no auth, rate limit, message cap, or timeout

## Contributing

See CONTRIBUTING.md. Synthetic financial data only in issues and tests, never real company numbers.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
