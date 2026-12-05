import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails
} from "@firebase/rules-unit-testing";
import { doc, setDoc, getDoc, updateDoc, deleteDoc, Timestamp } from "firebase/firestore";
import { before, after, beforeEach, test } from "node:test";

const here = path.dirname(fileURLToPath(import.meta.url));
const rules = fs.readFileSync(path.resolve(here, "../../firestore.rules.candidate"), "utf8");
const projectId = "demo-atlas-cloud-tests";
let env;

const stamp = () => Timestamp.fromDate(new Date("2026-01-01T00:00:00.000Z"));
const profile = (uid) => ({
  uid, email: `${uid}@example.test`, displayName: "ATLAS Tester",
  photoURL: null, createdAt: stamp(), updatedAt: stamp()
});
const workspace = (uid) => ({
  ownerUid: uid, name: "My workspace", createdAt: stamp(), updatedAt: stamp()
});
const task = (uid) => ({
  title: "Draft task", description: "Local test", status: "draft",
  createdBy: uid, createdAt: stamp(), updatedAt: stamp()
});
const memory = () => ({
  title: "Test memory", content: "Only emulator data", category: "test",
  createdAt: stamp(), updatedAt: stamp()
});

before(async () => {
  env = await initializeTestEnvironment({
    projectId,
    firestore: {
      host: "127.0.0.1",
      port: Number(process.env.FIRESTORE_EMULATOR_PORT || 8080),
      rules
    }
  });
});

after(async () => {
  await env?.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
});

test("anonymous users cannot read or write user profiles", async () => {
  const db = env.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(db, "users/alice")));
  await assertFails(setDoc(doc(db, "users/alice"), profile("alice")));
});

test("a user can create and read only their own profile", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertSucceeds(setDoc(doc(db, "users/alice"), profile("alice")));
  await assertSucceeds(getDoc(doc(db, "users/alice")));
  await assertFails(getDoc(doc(db, "users/bob")));
});

test("profile UID and createdAt are immutable", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertSucceeds(setDoc(doc(db, "users/alice"), profile("alice")));
  await assertFails(updateDoc(doc(db, "users/alice"), { uid: "bob" }));
  await assertFails(updateDoc(doc(db, "users/alice"), { createdAt: Timestamp.now() }));
});

test("workspace owner can create workspace but cannot set a client-side plan", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertSucceeds(setDoc(doc(db, "workspaces/alice"), workspace("alice")));
  await assertFails(setDoc(doc(db, "workspaces/alice"), { ...workspace("alice"), plan: "pro" }));
  await assertFails(setDoc(doc(db, "workspaces/bob"), workspace("bob")));
});

test("workspace owner cannot change owner or backend-managed plan", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), "workspaces/alice"), {
      ...workspace("alice"), plan: "free"
    });
  });
  await assertFails(updateDoc(doc(db, "workspaces/alice"), { ownerUid: "bob" }));
  await assertFails(updateDoc(doc(db, "workspaces/alice"), { plan: "pro" }));
  await assertSucceeds(updateDoc(doc(db, "workspaces/alice"), {
    name: "Renamed workspace", updatedAt: Timestamp.now(), plan: "free"
  }));
});

test("workspace tasks are draft-only and cannot change creator or creation time", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertSucceeds(setDoc(doc(db, "workspaces/alice/tasks/task-1"), task("alice")));
  await assertFails(updateDoc(doc(db, "workspaces/alice/tasks/task-1"), { status: "running" }));
  await assertFails(updateDoc(doc(db, "workspaces/alice/tasks/task-1"), { createdBy: "bob" }));
  await assertFails(updateDoc(doc(db, "workspaces/alice/tasks/task-1"), { createdAt: Timestamp.now() }));
  await assertSucceeds(deleteDoc(doc(db, "workspaces/alice/tasks/task-1")));
});

test("memory records validate fields and remain private to the workspace owner", async () => {
  const alice = env.authenticatedContext("alice").firestore();
  const bob = env.authenticatedContext("bob").firestore();
  await assertSucceeds(setDoc(doc(alice, "workspaces/alice/memories/m1"), memory()));
  await assertFails(getDoc(doc(bob, "workspaces/alice/memories/m1")));
  await assertFails(setDoc(doc(alice, "workspaces/alice/memories/bad"), {
    ...memory(), content: "x".repeat(10001)
  }));
});

test("backend-owned collections and unknown paths reject client writes", async () => {
  const db = env.authenticatedContext("alice").firestore();
  await assertFails(setDoc(doc(db, "workspaces/alice/agents/agent-1"), { name: "client" }));
  await assertFails(setDoc(doc(db, "workspaces/alice/unknown/item-1"), { value: true }));
  await assertFails(deleteDoc(doc(db, "workspaces/alice")));
});
