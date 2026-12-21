#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import endContract from "../snapshots/c517971de99eccbbcd645f8496a938236a436c8dca0b4d33bd3021985f9dc15a/contract.json" with { type: "json" };

export default class M extends Migration {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: "public" }),
      this.createExtension({ schema: "public", extension: "ltree" }),
    ];
  }
}

void MigrationCLI.run(import.meta.url, M);
