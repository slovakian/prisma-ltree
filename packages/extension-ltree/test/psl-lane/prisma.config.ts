import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig, postgres15, postgresDriver } from "@prisma/orm-postgres/config";
import ltree from "prisma-ltree/control";

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./contract.prisma",
      requiredCapabilities: [...postgres15, ...postgresDriver],
    },
    extensions: [ltree],
  }),
});
