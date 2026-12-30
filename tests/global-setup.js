import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const STARTUP_TIMEOUT_MS = 30_000;

export default async function setup({ provide }) {
  // O `next start` não lê o .env.development, então as credenciais do banco
  // são carregadas aqui, para o servidor e para os testes.
  process.loadEnvFile(".env.development");
  execFileSync("docker", ["compose", "up", "-d", "--wait"], {
    stdio: "inherit",
  });

  // O Vitest define NODE_ENV=test, mas o build e o servidor são de produção.
  const env = { ...process.env, NODE_ENV: "production" };
  execFileSync(process.execPath, [nextBin, "build"], { stdio: "inherit", env });

  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;
  const server = spawn(
    process.execPath,
    [nextBin, "start", "--port", String(port)],
    { stdio: ["ignore", "ignore", "inherit"], env },
  );
  const exited = once(server, "exit");

  // Garante o desligamento mesmo se o Vitest encerrar sem chamar o teardown.
  const killServer = () => server.kill("SIGKILL");
  process.once("exit", killServer);

  async function teardown() {
    server.kill("SIGTERM");
    const forceKill = setTimeout(killServer, 5_000);
    await exited;
    clearTimeout(forceKill);
    process.off("exit", killServer);
  }

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    await teardown();
    throw error;
  }

  provide("baseUrl", baseUrl);
  return teardown;
}

async function getFreePort() {
  const probe = createServer().listen(0);
  await once(probe, "listening");
  const { port } = probe.address();
  probe.close();
  await once(probe, "close");
  return port;
}

async function waitForServer(url, server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto");
    }
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(5_000) });
      await response.body?.cancel();
      return;
    } catch {
      await sleep(200);
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS}ms`);
}
