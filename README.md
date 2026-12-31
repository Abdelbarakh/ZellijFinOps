<p align="center"><img src="public/logo.svg" width="72" alt="ZellijFinOps logo"></p>
<h1 align="center">ZellijFinOps · Cloud Cost Optimization</h1>
<p align="center">Import normalized billing CSV/JSON; track recorded costs, forecast a monthly baseline and flag low utilization.</p>

[![Engineering quality](https://github.com/Abdelbarakh/ZellijFinOps/actions/workflows/ci.yml/badge.svg)](https://github.com/Abdelbarakh/ZellijFinOps/actions/workflows/ci.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE) [![React](https://img.shields.io/badge/React-Vite-149eca)](package.json)

[Open Web workspace](https://abdelbarakh.github.io/ZellijFinOps/) · [Zellij Studio](https://abdelbarakh.github.io/) · [Case study](docs/CASE_STUDY.md) · [Architecture](docs/ARCHITECTURE.md) · [Security](SECURITY.md) · [Runbook](docs/RUNBOOK.md)

## Quick start

| Web (desktop / mobile) | CLI (Windows / Linux / macOS) |
| --- | --- |
| [Open workspace](https://abdelbarakh.github.io/ZellijFinOps/) | Node.js 24, clone this repo and run the commands below |

```sh
npm ci
npm test
npm run build
npm run dev
npm run cli -- fixtures/sample.json 2000
```

No paid cloud account required. Empty state or explicitly labeled fictional sample; user-provided data is processed locally. Browser navigation is available in 11 languages (Arabic RTL); domain-specific labels and documentation currently English. No native APK or store package.

## Engineering architecture

```mermaid
flowchart LR
 A[Local input] --> B[Validation / domain engine]
 B --> C[React analytical workspace]
 B --> D[Node CLI]
 C --> E[Local report]
 D --> E
```

## Quality engineering & delivery

```mermaid
flowchart LR
 A[Commit / PR] --> B[npm ci]
 B --> C[Unit tests]
 C --> D[Vite build]
 D --> E[Chromium browser smoke]
 E --> F[Static artifact]
 F --> G[Studio Pages deployment]
```

Tests cover engine invariants, import/execution, report export, theme, locales and responsive browser layout. See Actions for actual run status. Studio deployment is a separate workflow.

## Screenshots

![Desktop dark](assets/dashboard-dark.png)

[Light](assets/dashboard-light.png) · [Mobile](assets/dashboard-mobile.png). All screenshots use fictional input or local sample execution, not actual cloud customer data.

## Boundaries

One currency per import, credits supported, 50,000 rows and 10 MB limit. Forecast is the simple average of latest two or three observed months; partial months and gaps are not adjusted. No estimated savings claimed. Low utilization is only flagged when every imported line for a resource includes a measurement below 10%; verify telemetry period before making changes. No provider API, live billing, PostgreSQL, or automatic optimization.

Apache-2.0. See [third-party notices](THIRD_PARTY_NOTICES.md).
