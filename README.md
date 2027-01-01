# DocTower: Loan Documentation Control & Quality Framework

A TypeScript and React demonstration of lending-operations control workflows, from document review through booking-readiness assessment. The aim is to show how structured evidence, risk-based prioritisation and human review can support better operational decisions.

**Status:** Early-stage, synthetic-data prototype originally generated from the Google AI Studio repository template. Not a production lending, legal or compliance system. No client or bank deployment is claimed.

## Workflow demonstrated

- Operations dashboard with illustrative performance indicators and lifecycle charts.
- Deal workspace for filtering mock cases by queue, risk and reference-date closing status.
- Deal Control Tower with document checks, clause-risk tagging, readiness categories, governance and break-management views.
- Simulated role selection and audit-history presentation. These are interface concepts, not enforced access control or an immutable audit trail.
- Experimental model-assisted comparison of example approved terms and draft terms, intended to surface possible inconsistencies for human review. Its output has not been independently validated.

## Architecture

| File or folder | Role |
| --- | --- |
| `App.tsx` | Dashboard navigation, workspace selection and simulated role settings |
| `components/` | Dashboard, deal workspace and deal control views |
| `constants.ts` | Hard-coded demonstration cases and mock control data |
| `types.ts` | TypeScript models for cases, document status, QA checks and readiness |
| `services/geminiService.ts` | Experimental model-assisted consistency comparison |
| `vite.config.ts`, `package.json` | Vite development/build configuration and dependencies |

The interface uses React, TypeScript, Vite, Recharts and Lucide icons. Mock records and React state support the demonstrated workflows; an operational database or bank integration is not established by this repository.

## Local demonstration (synthetic data only)

Node.js and npm are prerequisites. Review dependencies before installing. With no real credentials or customer data configured, the intended development commands are:

```sh
npm install
npm run dev
```

Keep the demo local. Explore the dashboard, mock deal queues, Control Tower tabs and simulated settings. **Do not configure a real API key, activate live AI analysis, upload customer information, or provide real loan documents.** The AI integration is experimental; an offline replacement is planned. A production deployment would require separate secure credential handling, data authorisation, validated controls and independent review. Do not deploy this prototype as-is.

The project defines `npm run build` for a Vite build, but a clean build and browser walkthrough have not yet been independently verified. No automated test command is presently defined in `package.json`. The closing-date illustration uses a fixed demonstration date.

## Planned improvements

1. Add a deterministic offline consistency-check fixture and explicit handling of analysis errors; use no model calls.
2. Add positive and negative tests for readiness and comparison-result validation.
3. Separate real security and audit requirements from the simulated UI; document validation and operational limitations.
4. Verify build and dependency setup, then consider a reviewed demo release.

## Contribution standards

Use synthetic examples only, describe changes and limitations accurately, and include reproducible test evidence where available. Do not commit secrets or customer records. Model suggestions require human review and must not be treated as legal advice, credit approval or regulatory assurance.

Original scaffolding: Google AI Studio repository template. No licence claim is made by this README.
