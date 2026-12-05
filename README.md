# ATLAS CLOUD — Personal AI Command Center

ATLAS CLOUD is the continuation of the ORBIT project in this repository. The target is a controlled personal cloud system managed from iPhone or desktop through a responsive web app / PWA.

> **Implementation status: migration and documentation alignment.** The repository contains an early ORBIT PWA shell and a local-only SCOUT prototype. Cloud API, Firebase Authentication, Firestore, Cloud Run workers, Model Router, and production AI agents are not yet confirmed as implemented. Do not present planned capabilities as working features.

## Start here

1. Read **[ATLAS_MASTER_PLAN.md](./ATLAS_MASTER_PLAN.md)** — current approved target architecture, MVP scope, phases, acceptance gates, budget, and migration status.
2. Read **[ORBIT_MASTER_SPEC.md](./ORBIT_MASTER_SPEC.md)** for historical owner rules and original requirements. Where its proposed Cloudflare Workers / D1 architecture conflicts with ATLAS v2.0, use ATLAS_MASTER_PLAN.md for future implementation decisions.
3. Review the current branch and task evidence before changing anything.

## Approved target architecture

- **Frontend:** responsive web app / PWA; reuse the existing ORBIT shell after review.
- **Authentication:** Firebase Authentication.
- **Backend/API:** Python + FastAPI on Google Cloud Run.
- **Database:** Firestore.
- **Workers:** short-lived Cloud Run worker / jobs.
- **Browser:** Playwright + Chromium, on-demand.
- **AI:** Model Router; Gemini API is the initial candidate subject to quota, availability, privacy, and pricing checks.
- **Secrets:** Google Secret Manager.
- **Source control:** GitHub; isolated branches and reviewed pull requests.

Cloudflare Workers and D1 are not the target architecture for ATLAS CLOUD v2.0. Do not create duplicate infrastructure.

## Budget and safety

- Monthly hard cap: **$20**; target working range: **$8–15**.
- No paid resources or paid AI calls without explicit owner approval.
- Paid calls must be blocked by an application-level cost ledger and hard cap; billing alerts alone are not a hard cap.
- Never commit API keys, passwords, access tokens, private keys, or personal data.
- Require explicit approval for purchases, payments, external messages, publishing, deletion, access changes, and production deployment.
- Do not merge into `main` without the owner's explicit approval.

## Existing ORBIT work

The `dev/pwa-shell` branch contains an early PWA shell (`index.html`, `scout.html`, CSS/JS assets, manifest, service worker, and backups). SCOUT currently stores offers in browser localStorage only; it is not cloud-synchronized and is not connected to Firestore.

The `main` branch is preserved. ATLAS migration work is performed in `atlas/migration-v2`, based on `dev/pwa-shell`. Do not delete ORBIT history or backups.

## Development rules

1. Inspect before acting.
2. Make small, reviewable changes in a separate branch.
3. Back up before risky changes.
4. Test and document every completed feature.
5. Distinguish planned, implemented, tested, not verified, and failed work.
6. Report changed files, tests, commit/PR, risks, costs, blockers, and one next step.
7. Keep instructions short and usable from iPhone.

## Current status

| Area | Status |
|---|---|
| ORBIT repository and history | Existing |
| PWA shell | Prototype on `dev/pwa-shell`; requires review |
| SCOUT | Local-only prototype; no cloud sync |
| ATLAS v2.0 master plan | Added on `atlas/migration-v2` |
| Firebase Auth / Firestore | Not implemented / not verified |
| Cloud Run API and workers | Not implemented / not verified |
| Model Router and AI agents | Not implemented / not verified |
| Browser Agent | Not implemented / not verified |
| Backup / restore for cloud data | Not implemented |

## License

No open-source license has been selected. Do not assume the project is licensed for reuse or redistribution.

**Owner:** `tangar19901990`  
**Repository:** https://github.com/tangar19901990/orbit-control-center
