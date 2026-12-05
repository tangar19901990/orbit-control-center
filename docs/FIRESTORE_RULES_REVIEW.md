# ATLAS Firestore Rules — Candidate Review

**Status:** candidate prepared; not deployed  
**Branch:** `atlas/migration-v2`  
**Candidate file:** `firestore.rules.candidate`  
**Active rules file:** `firestore.rules` (unchanged)

## What this candidate changes

1. Keeps the one-private-workspace model: the workspace ID must match the authenticated Firebase UID.
2. Prevents browser clients from assigning or changing the workspace `plan` field. A trusted backend can manage it later.
3. Makes `createdAt` immutable on updates to user profiles, workspaces, tasks, and memories.
4. Validates required timestamps and field types.
5. Adds length limits for profile fields, workspace names, task titles/descriptions, and memory fields.
6. Keeps task writes in draft status only. Browser clients cannot promote tasks to running/completed states.
7. Keeps agents, models, providers, executions, approvals, audit events, usage records, and settings read-only to browser clients.
8. Retains default-deny rules for all unlisted paths.

## Important implementation assumptions

- The initial data model uses one workspace per user, with `workspaceId == Firebase Auth UID`.
- User profile and workspace documents must include `createdAt` and `updatedAt` as Firestore timestamps.
- Task documents must include `title`, `status`, `createdBy`, `createdAt`, and `updatedAt`; `description` is optional.
- Memory documents must include `title`, `content`, `createdAt`, and `updatedAt`; `category` is optional.
- The client does not write a `plan` field. If a backend later adds it, client updates must preserve its existing value.
- These assumptions must be checked against the eventual Firebase client implementation before deployment.

## Required emulator test matrix

| Area | Test | Expected result |
|---|---|---|
| Authentication | Unauthenticated read/write | Denied |
| User profile | User reads own profile | Allowed |
| User profile | User reads another user's profile | Denied |
| User profile | Create profile with matching UID and valid fields | Allowed |
| User profile | Create or update profile with another UID | Denied |
| User profile | Change `createdAt` after creation | Denied |
| Workspace | Owner reads own workspace | Allowed |
| Workspace | Different user reads workspace | Denied |
| Workspace | Create workspace with ID equal to own UID and no client-set plan | Allowed |
| Workspace | Create workspace with a client-supplied plan | Denied |
| Workspace | Change an existing backend-managed plan | Denied |
| Workspace | Change owner UID or `createdAt` | Denied |
| Tasks | Owner creates a valid draft | Allowed |
| Tasks | Create task with status other than `draft` | Denied |
| Tasks | Change draft to running/completed | Denied |
| Tasks | Change `createdBy` or `createdAt` | Denied |
| Tasks | Delete own draft | Allowed |
| Tasks | Delete non-draft task | Denied |
| Memories | Owner creates/updates valid memory | Allowed |
| Memories | Change `createdAt` or exceed field limits | Denied |
| Backend collections | Browser client writes agents/models/executions/approvals/audit/usage/settings | Denied |
| Unknown paths | Read or write an unlisted path | Denied |

## Validation still required

- Run Firebase Emulator Suite rules tests against this candidate.
- Confirm the actual frontend document shapes and timestamp handling.
- Review whether the one-workspace-per-user path model is still intended.
- Only after those checks, request explicit approval before copying the candidate over `firestore.rules` or deploying it.

## Safety / cost status

- No Firebase or Google Cloud resource was created, changed, or deployed by preparing this candidate.
- No billing was enabled and no paid service was used.
- The existing `firestore.rules` file remains unchanged.


## Data contract

The proposed frontend/Firestore field contract is documented separately in [FIRESTORE_DATA_CONTRACT.md](./FIRESTORE_DATA_CONTRACT.md). The current frontend has not yet implemented Firebase SDK, Auth, or Firestore operations, so no live client payload has been validated against the candidate rules.
