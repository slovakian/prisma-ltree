#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import endContract from "../snapshots/86b1b683a86b0fe747efbaf28f1e413944bb2daaa62105e0778bf606d56d91fa/contract.json" with { type: "json" };
import startContract from "../snapshots/c517971de99eccbbcd645f8496a938236a436c8dca0b4d33bd3021985f9dc15a/contract.json" with { type: "json" };

export default class M extends Migration {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [];
  }
}

void MigrationCLI.run(import.meta.url, M);
