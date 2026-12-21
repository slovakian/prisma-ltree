import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";
import { typescriptContract } from "@prisma/orm-family-sql/contract-ts/config-types";
import { contract } from "./src/contract";

export default definePrismaConfig({
  orm: ormConfig({
    contract: typescriptContract(contract, "src/contract.json"),
    migrations: {
      dir: "migrations",
    },
  }),
});
