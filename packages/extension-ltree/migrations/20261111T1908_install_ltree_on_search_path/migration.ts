#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import endContract from "../snapshots/2f08f3d85c444fc37c64ae0b5191470d1f989efca24bfc824719f28eab04da80/contract.json" with { type: "json" };

export default class M extends Migration {
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.createSchema({ schema: "public" }), this.createExtension({ extension: "ltree" })];
  }
}

void MigrationCLI.run(import.meta.url, M);
