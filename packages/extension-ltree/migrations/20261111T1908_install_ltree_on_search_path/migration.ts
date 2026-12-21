#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import endContract from "../snapshots/86b1b683a86b0fe747efbaf28f1e413944bb2daaa62105e0778bf606d56d91fa/contract.json" with { type: "json" };

export default class M extends Migration {
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.createSchema({ schema: "public" }), this.createExtension({ extension: "ltree" })];
  }
}

void MigrationCLI.run(import.meta.url, M);
