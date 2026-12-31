# Runbook

Normalize AWS/Azure/GCP billing exports externally to these fields: date (YYYY-MM-DD), provider (AWS/Azure/GCP), service, resource, cost (net amount), currency (ISO code), optional utilization (0–100 percent, from monitoring). Export only the necessary fields. Group actual net costs using the same currency. Import CSV or JSON array; compare providers only for recorded spend, not equivalent prices. Validate completeness and currency before using forecasts.

## Local

```sh
npm ci
npm run dev
npm run cli -- fixtures/sample.json 2000
```

If input is rejected, check file schema and limits. Never commit private inputs.
