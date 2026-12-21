/// <reference types="node" />
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createControlClient } from "@prisma/orm-toolchain/cli/control-api";
import { loadConfig } from "@prisma/orm-toolchain/config-loader";

/**
 * Load a fixture `prisma.config.ts` and emit its contract.
 *
 * rc.29 removed `executeContractEmit`. The control client's `emit` returns the
 * contract text and does not throw the source-load error the old helper threw,
 * so a failed emit is rethrown with the source diagnostics attached.
 */
export async function emitFixture(
  fixtureDir: string,
  configFile: string,
  tmpPrefix: string,
  tmpDirs: string[],
): Promise<Record<string, unknown>> {
  const out = await mkdtemp(join(tmpdir(), tmpPrefix));
  tmpDirs.push(out);
  const configPath = join(fixtureDir, configFile);
  const loaded = await loadConfig(configPath, { cwd: fixtureDir });
  if (!loaded.ok) {
    throw loaded.failure;
  }
  const config = loaded.value.config;
  const contract = config.contract;
  if (contract === undefined || contract.typesModule === undefined) {
    throw new Error(`Fixture ${configFile} has no contract source or types module`);
  }
  const client = createControlClient({
    family: config.family,
    target: config.target,
    adapter: config.adapter,
    ...(config.driver === undefined ? {} : { driver: config.driver }),
    ...(config.extensions === undefined ? {} : { extensions: config.extensions }),
  });
  try {
    const result = await client.emit({
      contractConfig: {
        source: contract.source,
        output: join(out, "contract.json"),
        typesModule: contract.typesModule,
      },
    });
    if (!result.ok) {
      const diagnostics = result.failure.diagnostics?.diagnostics ?? [];
      throw Object.assign(new Error(result.failure.summary), {
        code: result.failure.code,
        meta: { diagnostics },
      });
    }
    return JSON.parse(result.value.contractJson) as Record<string, unknown>;
  } finally {
    await client.close();
  }
}
