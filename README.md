# ATLAS CLOUD — Personal AI Command Center

ATLAS CLOUD is a personal cloud control center operated from iPhone or desktop through a responsive web app / PWA.

> **Current implementation status:** the repository contains only the initial frontend shell. Firebase Authentication, Firestore, Cloud Run API/workers, Model Router, cloud memory, and production AI agents are not yet implemented or verified. Planned capabilities must never be presented as working features.

## Start here

1. Read [ATLAS_MASTER_PLAN.md](./ATLAS_MASTER_PLAN.md) for the approved architecture, MVP scope, phases, acceptance criteria, and current status.
2. Inspect the current branch and evidence before every change.
3. Work in isolated branches and verify each change before continuing.

## Target architecture

- **Frontend:** responsive web app / PWA.
- **Authentication:** Firebase Authentication.
- **Backend/API:** Python + FastAPI on Google Cloud Run.
- **Database:** Firestore.
- **Workers:** short-lived Cloud Run jobs.
- **Browser:** Playwright + Chromium, on-demand.
- **AI:** provider-neutral Model Router; select providers only after checking free quotas, limits, privacy, and pricing.
- **Secrets:** Google Secret Manager.
- **Source control:** GitHub with protected review workflow.

This is the target design, not a statement that these services are already deployed. Do not create duplicate infrastructure.

## Budget and safety

- **Initial budget: $0/month.**
- No billing account, paid cloud resource, paid AI API call, subscription, or purchase may be enabled without separate explicit owner approval.
- Prefer free tiers and local/mock adapters while the project is being built.
- If a paid option becomes necessary, first show its exact price, free limits, risks, and a $0 alternative.
- Never commit API keys, passwords, access tokens, private keys, or personal data.
- Purchases, payments, external messages, publishing, deletion, access changes, and production deployment require explicit approval.
- Do not merge into `main` without the owner's explicit approval.

## Development rules

1. Inspect before acting.
2. Preserve useful working code; remove unrelated modules and legacy branding.
3. Back up before risky changes.
4. Make small, reviewable commits.
5. Test and document every completed feature.
6. Distinguish planned, implemented, tested, not verified, and failed work.
7. Report changed files, tests, commit/PR, risks, costs, blockers, and one next step.
8. Keep instructions short and usable from iPhone.

## Current status

| Area | Status |
|---|---|
| ATLAS project documentation | Present |
| Responsive frontend shell | Reusable starting point; requires ATLAS adaptation and testing |
| Firebase Authentication | Not implemented / not verified |
| Firestore | Not created |
| Cloud Run API and workers | Not implemented |
| Model Router and AI agents | Not implemented |
| Cloud browser | Not implemented |
| Cloud memory and task history | Not implemented |
| Backup / restore for cloud data | Not implemented |

## License

No open-source license has been selected. Do not assume the project is licensed for reuse or redistribution.

**Owner:** `tangar19901990`
**Repository:** https://github.com/tangar19901990/orbit-control-center
