# Architecture — ZellijFinOps

## Data flow
Billing export → normalize → summarize → report.

```mermaid
flowchart LR
 A[Local input] --> B[Validation / domain engine]
 B --> C[React analytical workspace]
 B --> D[Node CLI]
 C --> E[Local report]
 D --> E
```

Vite static build. No backend requests, tracking or cloud credentials in the website. Input is session memory; theme/language only persist. CLI runs on the user machine.

## Decisions and limits
One currency per import, credits supported, 50,000 rows and 10 MB limit. Forecast is the simple average of latest two or three observed months; partial months and gaps are not adjusted. No estimated savings claimed. Low utilization is only flagged when every imported line for a resource includes a measurement below 10%; verify telemetry period before making changes. No provider API, live billing, PostgreSQL, or automatic optimization.

## CI/CD
```mermaid
flowchart LR
 A[Commit / PR] --> B[npm ci]
 B --> C[Unit tests]
 C --> D[Vite build]
 D --> E[Chromium browser smoke]
 E --> F[Static artifact]
 F --> G[Studio Pages deployment]
```
