# ORBIT — Personal AI Command Center

ORBIT is a planned, controlled, cross-platform personal AI command center. The goal is one shared workspace accessible from iPhone, Android, desktop PC, and laptop.

> **Status: early documentation stage.** The repository contains project documentation. The application, backend, database, synchronization, and AI integrations are not implemented yet. Planned capabilities must not be presented as working features.

## Start here

Read the **[ORBIT Master Specification](./ORBIT_MASTER_SPEC.md)** before proposing or making changes. It defines the owner's rules, requirements, architecture direction, development sequence, and current status.

## Non-negotiable project rules

1. **Owner approval first.** Do not change code, data, settings, external services, or publish anything without clear authorization for that specific action.
2. **Inspect before acting.** Check the current repository, branches, files, and relevant history before proposing changes.
3. **Protect working functionality.** Prefer small, isolated changes. No full rewrites without approval.
4. **Use reviewable changes.** Work on a separate branch and use pull requests. Do not merge into `main` without the owner's explicit approval.
5. **Keep secrets out of Git.** Never commit API keys, passwords, access tokens, private keys, personal data, or production credentials.
6. **Free-first.** Prefer free options initially. Explain limits, pricing, and alternatives before introducing paid services.
7. **Evidence over claims.** Clearly distinguish planned, implemented, tested, unverified, and failed work.

A public repository does not grant contributors permission to make changes or merge code without the owner's approval.

## Cross-platform requirement

ORBIT must become one responsive web application / PWA that supports:
- iPhone and Android browsers;
- desktop and laptop browsers;
- a shared account, task history, and settings;
- cross-device synchronization;
- cloud operation that does not depend on the user's home PC being switched on.

Cross-device access and synchronization are core requirements.

## Proposed architecture direction

- **Frontend:** responsive web application / PWA.
- **Backend:** Cloudflare Workers — proposed, not yet validated.
- **Database:** Cloudflare D1 — proposed, not yet validated.
- **Source control:** GitHub.
- **AI:** replaceable model/provider integration, after evaluating free options, limits, and costs.

This is a proposal, not an implemented architecture. Re-check current pricing, limits, security, and technical fit before selecting services. Do not add duplicate services without a clear reason and owner approval.

## Planned capabilities

These are goals, not available features yet:
- **COMMAND** — receive tasks and coordinate workflows.
- **SCOUT** — research websites, sources, prices, and suppliers.
- **ANALYST** — analyze files, compare information, and calculate results.
- **BUILDER** — prepare code, documents, and data files.
- **AUDITOR** — verify evidence, results, and errors.
- **MEMORY** — retain approved task history, decisions, and context.

Initially, these may be modes within one application rather than separate autonomous agents.

## How contributors should start

1. Read [ORBIT_MASTER_SPEC.md](./ORBIT_MASTER_SPEC.md) in full.
2. Inspect the current repository and open issues.
3. Propose the change, affected files, risks, and possible costs.
4. Wait for the owner's approval before making changes.
5. Use a separate branch and submit a pull request for review.

## Development status

| Area | Status |
|---|---|
| Master specification | Documented |
| Public GitHub repository | Created |
| README | Documented |
| Responsive application / PWA | Not implemented |
| Backend and database | Not implemented |
| Cross-device synchronization | Not implemented |
| AI integration | Not implemented |
| Agent modules | Planned |

## License

No open-source license has been selected. Do not assume the project is licensed for reuse, redistribution, or modification. The owner must choose and add a license before granting those permissions.

---

**Project owner:** `tangar19901990`  
**Repository:** [orbit-control-center](https://github.com/tangar19901990/orbit-control-center)
