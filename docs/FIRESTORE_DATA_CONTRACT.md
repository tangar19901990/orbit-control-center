# ATLAS CLOUD — Firestore Data Contract (v1)

**Status:** proposed contract; not connected to Firebase  
**Branch:** `atlas/migration-v2`  
**Related files:** `FIREBASE_SETUP.md`, `firestore.rules.candidate`

This document defines the first data contract for the ATLAS frontend and Firestore rules. It is a proposal for implementation, not evidence that Firebase is active.

## 1. Identity and ownership

- Firebase Authentication UID is the canonical user identifier.
- Initial release uses one private workspace per user.
- Workspace document ID must equal the owner's Auth UID: `workspaces/{uid}`.
- Every workspace subcollection is private to that owner.
- Multi-user workspaces, invitations, and roles are out of scope for v1.

## 2. Common timestamp rules

- `createdAt`: required Firestore Timestamp; set once at document creation and immutable afterwards.
- `updatedAt`: required Firestore Timestamp; update on every successful edit.
- Frontend should use Firestore server timestamps for both fields on create and for `updatedAt` on update.
- Never store ISO date strings in these Firestore timestamp fields.
- The UI may format timestamps for display, but should not change the stored type.

## 3. Document contracts

### `users/{uid}`

| Field | Type | Required | Client write |
|---|---|---:|---|
| `uid` | string, equal to Auth UID | yes | create; immutable |
| `email` | string or null | no | own profile |
| `displayName` | string or null, max 100 | no | own profile |
| `photoURL` | string or null, max 2048 | no | own profile |
| `createdAt` | Timestamp | yes | create only |
| `updatedAt` | Timestamp | yes | own profile |

No password, refresh token, provider secret, or service-account material belongs in this document.

### `workspaces/{uid}`

| Field | Type | Required | Client write |
|---|---|---:|---|
| `ownerUid` | string, equal to Auth UID | yes | create; immutable |
| `name` | string, 1–100 chars | yes | owner may edit |
| `plan` | backend-managed value | no | never from browser |
| `createdAt` | Timestamp | yes | create only |
| `updatedAt` | Timestamp | yes | owner may update |

The browser must not assign a plan, subscription, quota, billing status, or entitlement. Those values are reserved for a trusted backend.

### `workspaces/{uid}/tasks/{taskId}`

| Field | Type | Required | Client write |
|---|---|---:|---|
| `title` | string, 1–200 chars | yes | draft only |
| `description` | string or null, max 5000 | no | draft only |
| `status` | literal `draft` | yes | create/edit draft only |
| `createdBy` | string, equal to Auth UID | yes | create; immutable |
| `createdAt` | Timestamp | yes | create only |
| `updatedAt` | Timestamp | yes | draft only |

The browser can save a task as a draft. It cannot start execution, mark a task completed, assign an agent, or write execution results. Those transitions belong to the backend after it exists.

### `workspaces/{uid}/memories/{memoryId}`

| Field | Type | Required | Client write |
|---|---|---:|---|
| `title` | string, 1–200 chars | yes | owner |
| `content` | string, 1–10000 chars | yes | owner |
| `category` | string or null, max 80 | no | owner |
| `createdAt` | Timestamp | yes | create only |
| `updatedAt` | Timestamp | yes | owner |

Do not store passwords, API keys, access tokens, private keys, or other secrets in memory documents.

## 4. Backend-owned collections

The following collections are readable by the workspace owner but are not writable by browser clients:

- `agents/{agentId}`
- `models/{modelId}`
- `providers/{providerId}`
- `executions/{executionId}`
- `approvals/{approvalId}`
- `auditEvents/{eventId}`
- `usageDaily/{yyyyMMdd}`
- `settings/{settingId}`

The backend will later write these using a trusted server identity. Provider credentials must be stored in a secret store, never in Firestore documents exposed to the client.

## 5. Current frontend gap

Inspection of `assets/js/app.js` found no Firebase SDK initialization, Authentication calls, Firestore reads/writes, or document serialization. The current task form writes only to browser `localStorage` under `atlas-local-drafts-v1`.

Therefore:
- No existing Firestore payload shape can yet be verified against this contract.
- Firebase web app configuration has not been added to the frontend.
- Auth and Firestore integration are not implemented.
- This contract must be treated as the implementation target until real client code exists and is tested.

## 6. Acceptance criteria before Firebase integration

1. Add Firebase SDK initialization through a separate configuration module; do not put service-account credentials in frontend code.
2. Implement Email/Password Auth only for the first release.
3. On first sign-in, create the user's profile and private workspace using the exact field names and Firestore Timestamp types above.
4. Make profile/workspace creation idempotent; do not overwrite existing `createdAt`.
5. Replace local-only task persistence only after Auth and Firestore access tests pass; clearly distinguish local drafts from cloud-synced drafts in the UI.
6. Add emulator tests for owner isolation, invalid fields, immutable fields, draft-only task writes, and backend-only collections.
7. Verify mobile and desktop behavior, including offline/error states.
8. Keep Firebase Spark and the $0 budget guardrail. No billing or paid services without explicit approval.

## 7. Open decisions before implementation

- Confirm the exact display-name fallback and whether `email` may be absent for future sign-in providers.
- Confirm whether the first version needs memory writes from the browser or only backend-managed memory.
- Confirm whether the UI needs to display a backend-managed `plan` field before subscriptions exist.

No cloud resources were created or changed while preparing this contract.
