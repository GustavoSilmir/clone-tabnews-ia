import pg from "pg";
import { afterEach, describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");
const clients = [];

async function connectToDatabase() {
  const client = new pg.Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
  await client.connect();
  clients.push(client);
  return client;
}

async function getStatus() {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  return { response, body: await response.json() };
}

afterEach(async () => {
  await Promise.all(clients.splice(0).map((client) => client.end()));
});

describe("GET /api/v1/status", () => {
  test("retorna a data e a hora atuais", async () => {
    const before = Date.now();
    const { response, body } = await getStatus();
    const after = Date.now();

    expect(response.status).toBe(200);
    const updatedAt = new Date(body.updated_at);
    expect(updatedAt.toISOString()).toBe(body.updated_at);
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(after);
  });

  test("retorna a versão e o máximo de conexões do banco", async () => {
    const client = await connectToDatabase();
    const version = await client.query("SHOW server_version");
    const maxConnections = await client.query("SHOW max_connections");

    const { body } = await getStatus();
    const { database } = body.dependencies;

    expect(database.version).toMatch(/^\d+\.\d+$/);
    expect(version.rows[0].server_version.split(" ")[0]).toBe(database.version);
    expect(database.max_connections).toBe(
      Number(maxConnections.rows[0].max_connections),
    );
  });

  test("responde sem erro", async () => {
    await getStatus();
  });

  test("conta as conexões abertas no banco", async () => {
    // Mantida aberta para a contagem não depender do teste anterior.
    const client = await connectToDatabase();
    await getStatus();

    await Promise.all([connectToDatabase(), connectToDatabase()]);
    const { body } = await getStatus();
    const { rows } = await client.query(
      "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database()",
    );

    // As três deste teste e pelo menos uma do servidor.
    expect(rows[0].total).toBeGreaterThanOrEqual(4);
    expect(body.dependencies.database.opened_connections).toBe(rows[0].total);
  });
});
