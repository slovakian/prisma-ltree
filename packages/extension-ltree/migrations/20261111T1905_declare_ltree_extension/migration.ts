#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import endContract from "../snapshots/c517971de99eccbbcd645f8496a938236a436c8dca0b4d33bd3021985f9dc15a/contract.json" with { type: "json" };
import startContract from "../snapshots/6d319f19c4556e959c3d88de382b5fd98c1bc93d21b12b68b413b2938d5691fb/contract.json" with { type: "json" };

export default class M extends Migration {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.createExtension({ schema: "public", extension: "ltree" })];
  }
}

void MigrationCLI.run(import.meta.url, M);
