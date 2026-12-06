# ATLAS CLOUD — Firebase bootstrap

## Target
- Existing Google Cloud project: `atlas-cloud-47e13`
- Firebase pricing plan: Spark (no billing account)
- Initial authentication: Email/Password
- Database: Cloud Firestore, Standard edition
- Initial access model: one private workspace per authenticated UID

## Current state
- This repository contains the initial Firebase CLI configuration:
  - `firebase.json`
  - `.firebaserc`
  - `firestore.rules`
  - `firestore.indexes.json`
- These files are committed to the working branch. They do not activate Firebase, create a database, or deploy rules by themselves.
- The prior infrastructure audit reported that Firestore was not yet created and billing was not linked. Recheck the live project before provisioning.

## Cost guardrails
- Keep the project on Firebase Spark.
- Do not link a Cloud Billing account. Linking billing changes the project to Blaze.
- Use Email/Password first. Do not enable Phone/SMS authentication; SMS requires Blaze.
- Firestore free quota for one database: 1 GiB stored data, 50,000 document reads/day, 20,000 writes/day, 20,000 deletes/day, 10 GiB outbound transfer/month.
- Avoid paid-only features such as TTL deletes, PITR, backups, restore, and clone operations.

## Important irreversible choices
1. Adding Firebase to an existing Google Cloud project cannot be fully undone. Firebase enables APIs, creates service accounts, and provisions a Firebase-related browser API key.
2. Firestore database location cannot be changed after provisioning.
3. Do not create a new GCP project. Use only `atlas-cloud-47e13`.
4. Do not enable Google Analytics, Firebase AI assistance, Phone Auth, Cloud Functions, Cloud Run, or billing as part of this bootstrap.

## Console procedure

### A. Add Firebase to the existing project
1. Open https://console.firebase.google.com/ and sign in with the Google account that owns the target project.
2. Choose the option to create/add a project, then select **Add Firebase to Google Cloud project**.
3. Search for and select the exact project ID `atlas-cloud-47e13`.
4. Review the project identity carefully. Do not select similarly named projects.
5. If prompted, accept Firebase Terms.
6. Leave Google Analytics and Gemini/Firebase AI assistance disabled for this initial setup.
7. Stop at the final confirmation if the irreversible effect has not been explicitly acknowledged by the project owner.

### B. Enable Authentication
1. Open Build → Authentication → Get started.
2. Open Sign-in method.
3. Enable Email/Password only.
4. Leave Phone, SMS, and other providers disabled for the first pass.
5. Do not create test users with real passwords in shared screenshots or source files.

### C. Create Firestore
1. Open Build → Firestore Database → Create database.
2. Select Standard edition / Native mode.
3. Select **Production mode**, not Test mode.
4. Before confirming, inspect the displayed database location and any preselected default-resource location.
5. Location is permanent. Do not confirm until the chosen location is reviewed and accepted.
6. Do not create extra databases; only the first database receives the free quota.

### D. Apply rules and verify
1. Publish the contents of `firestore.rules` in the Firestore Rules editor, or deploy using Firebase CLI from a trusted environment.
2. Confirm that unauthenticated reads/writes are denied.
3. Confirm that a signed-in user can access only `users/{theirUid}` and `workspaces/{theirUid}/...`.
4. Confirm that browser clients can create/edit/delete only task drafts; they cannot write executions, approvals, audit events, model/provider configuration, or usage records.
5. Test rules before adding real user data.

### E. Register the web app
1. Register a Web app in Firebase Project settings.
2. Add the GitHub Pages domain to Authentication → Settings → Authorized domains if required.
3. Treat Firebase web config as public client configuration, not as a secret.
4. Do not place service-account JSON, private keys, API tokens, or provider secrets in the frontend or repository.

## Initial Firestore structure

```text
users/{uid}
workspaces/{uid}
workspaces/{uid}/tasks/{taskId}
workspaces/{uid}/memories/{memoryId}
workspaces/{uid}/agents/{agentId}
workspaces/{uid}/models/{modelId}
workspaces/{uid}/providers/{providerId}
workspaces/{uid}/executions/{executionId}
workspaces/{uid}/approvals/{approvalId}
workspaces/{uid}/auditEvents/{eventId}
workspaces/{uid}/usageDaily/{yyyyMMdd}
workspaces/{uid}/settings/{settingId}
```

The initial rules intentionally use a single-owner model: `workspaceId == Firebase Auth UID`. Multi-user memberships and role-based access will be introduced in a later migration with dedicated tests.

## References
- Add Firebase to an existing Google Cloud project: https://firebase.google.com/docs/projects/use-firebase-with-existing-cloud-project
- Firebase Spark/Blaze plans: https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- Firestore quotas: https://firebase.google.com/docs/firestore/quotas
- Firestore locations: https://firebase.google.com/docs/firestore/locations
- Firestore setup: https://firebase.google.com/docs/firestore/quickstart
- Web Authentication setup: https://firebase.google.com/docs/auth/web/start
