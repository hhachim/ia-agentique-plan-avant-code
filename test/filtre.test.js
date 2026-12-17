import assert from "node:assert/strict";
import { test } from "node:test";
import { filtrer } from "../src/filtre.js";

const TICKETS = [{ id: 1, priorite: "haute" }, { id: 2, priorite: "basse" }];

test("filtrer ne garde que la priorité demandée", () => {
  assert.deepEqual(filtrer(TICKETS, "haute").map((ticket) => ticket.id), [1]);
});

test("filtrer refuse une priorité inconnue", () => {
  assert.throws(() => filtrer(TICKETS, "urgente"), /la priorité doit être/);
});
