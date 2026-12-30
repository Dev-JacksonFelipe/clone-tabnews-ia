import { expect, inject, test } from "vitest";
import { query } from "../../../infra/database";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna a data atual e o status do banco", async () => {
  const startedAt = Date.now();
  const response = await fetch(`${baseUrl}/api/v1/status`);
  const finishedAt = Date.now();

  expect(response.status).toBe(200);

  const body = await response.json();

  const updatedAt = new Date(body.updated_at);
  expect(updatedAt.toISOString()).toBe(body.updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(startedAt);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(finishedAt);

  const { database } = body.dependencies;
  const { rows } = await query("SHOW max_connections");
  expect(database.version).toBe("19.0");
  expect(database.max_connections).toBe(Number(rows[0].max_connections));
  expect(database.opened_connections).toBeGreaterThanOrEqual(1);
  expect(database.opened_connections).toBeLessThanOrEqual(
    database.max_connections,
  );
});

test("GET /api/v1/status responde (sem expect, de propósito)", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
