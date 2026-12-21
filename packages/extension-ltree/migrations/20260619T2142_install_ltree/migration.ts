#!/usr/bin/env -S node
import { Migration, MigrationCLI } from "@prisma/orm-target-postgres/target/migration";

export default class M extends Migration {
  override describe() {
    return {
      from: null,
      to: "6d319f19c4556e959c3d88de382b5fd98c1bc93d21b12b68b413b2938d5691fb",
    };
  }

  override get operations() {
    return [
      this.installExtension({
        id: "ltree.install-ltree-extension",
        extensionName: "ltree",
        invariantId: "ltree:install-ltree-v1",
      }),
    ];
  }
}

void MigrationCLI.run(import.meta.url, M);
