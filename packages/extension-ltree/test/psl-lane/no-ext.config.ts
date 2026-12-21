import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig, postgres15, postgresDriver } from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./contract.prisma",
      requiredCapabilities: [...postgres15, ...postgresDriver],
    },
  }),
});
