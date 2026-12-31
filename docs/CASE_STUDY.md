# ZellijFinOps case study

## Problem
Engineers need actionable cloud cost optimization data without sending sensitive records to a hosted third party.

## Solution
Import normalized billing CSV/JSON; track recorded costs, forecast a monthly baseline and flag low utilization.

## Engineering decisions
Local deterministic processing instead of a hosted multi-tenant backend, explicit import/execution, no fake live telemetry. The shared engine drives CLI and UI. See [architecture](ARCHITECTURE.md).

## Verification
Run npm test, npm run build, then python tests/browser_smoke.py after installing Playwright and Chromium. CI records actual results.

## Limitations
One currency per import, credits supported, 50,000 rows and 10 MB limit. Forecast is the simple average of latest two or three observed months; partial months and gaps are not adjusted. No estimated savings claimed. Low utilization is only flagged when every imported line for a resource includes a measurement below 10%; verify telemetry period before making changes. No provider API, live billing, PostgreSQL, or automatic optimization.
