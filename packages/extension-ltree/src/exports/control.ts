import type { Contract } from "@prisma/orm-framework/contract/types";
import type {
  CodecControlHooks,
  SqlControlExtensionDescriptor,
} from "@prisma/orm-family-sql/family/control";
import { contractSpaceFromJson } from "@prisma/orm-toolchain/migration-tools/spaces";
import type { SqlStorage } from "@prisma/orm-family-sql/contract/types";
import baselineMetadata from "../../migrations/20260619T2142_install_ltree/migration.json" with { type: "json" };
import baselineOps from "../../migrations/20260619T2142_install_ltree/ops.json" with { type: "json" };
import createMetadata from "../../migrations/20261111T1904_create_ltree_extension/migration.json" with { type: "json" };
import createOps from "../../migrations/20261111T1904_create_ltree_extension/ops.json" with { type: "json" };
import declareMetadata from "../../migrations/20261111T1905_declare_ltree_extension/migration.json" with { type: "json" };
import declareOps from "../../migrations/20261111T1905_declare_ltree_extension/ops.json" with { type: "json" };
import searchPathMetadata from "../../migrations/20261111T1908_find_ltree_on_search_path/migration.json" with { type: "json" };
import searchPathOps from "../../migrations/20261111T1908_find_ltree_on_search_path/ops.json" with { type: "json" };
import searchPathInstallMetadata from "../../migrations/20261111T1908_install_ltree_on_search_path/migration.json" with { type: "json" };
import searchPathInstallOps from "../../migrations/20261111T1908_install_ltree_on_search_path/ops.json" with { type: "json" };
import headRef from "../../migrations/refs/head.json" with { type: "json" };
import baselineEndContract from "../../migrations/snapshots/6d319f19c4556e959c3d88de382b5fd98c1bc93d21b12b68b413b2938d5691fb/contract.json" with { type: "json" };
import publicEndContract from "../../migrations/snapshots/c517971de99eccbbcd645f8496a938236a436c8dca0b4d33bd3021985f9dc15a/contract.json" with { type: "json" };
import headEndContract from "../../migrations/snapshots/86b1b683a86b0fe747efbaf28f1e413944bb2daaa62105e0778bf606d56d91fa/contract.json" with { type: "json" };
import contractJson from "../contract.json" with { type: "json" };
import { LTREE_ARRAY_CODEC_ID, LTREE_CODEC_ID } from "../core/constants";
import {
  LTREE_BASELINE_MIGRATION_NAME,
  LTREE_CREATE_EXTENSION_MIGRATION_NAME,
  LTREE_DECLARE_EXTENSION_MIGRATION_NAME,
  LTREE_SEARCH_PATH_INSTALL_MIGRATION_NAME,
  LTREE_SEARCH_PATH_MIGRATION_NAME,
  LTREE_SPACE_ID,
} from "../core/contract-space-constants";
import { ltreePackMeta, ltreeQueryOperations } from "../core/descriptor-meta";

const ltreeControlPlaneHooks: CodecControlHooks = {
  resolveIdentityValue: () => null,
};

const ltreeContractSpace = contractSpaceFromJson<Contract<SqlStorage>>({
  spaceId: LTREE_SPACE_ID,
  contractJson,
  migrations: [
    {
      dirName: LTREE_BASELINE_MIGRATION_NAME,
      metadata: baselineMetadata,
      ops: baselineOps,
      endContractJson: baselineEndContract,
    },
    {
      dirName: LTREE_DECLARE_EXTENSION_MIGRATION_NAME,
      metadata: declareMetadata,
      ops: declareOps,
      endContractJson: publicEndContract,
    },
    {
      dirName: LTREE_CREATE_EXTENSION_MIGRATION_NAME,
      metadata: createMetadata,
      ops: createOps,
      endContractJson: publicEndContract,
    },
    {
      dirName: LTREE_SEARCH_PATH_MIGRATION_NAME,
      metadata: searchPathMetadata,
      ops: searchPathOps,
      endContractJson: headEndContract,
    },
    {
      dirName: LTREE_SEARCH_PATH_INSTALL_MIGRATION_NAME,
      metadata: searchPathInstallMetadata,
      ops: searchPathInstallOps,
      endContractJson: headEndContract,
    },
  ],
  headRef,
});

const ltreeExtensionDescriptor: SqlControlExtensionDescriptor<"postgres"> = {
  ...ltreePackMeta,
  id: LTREE_SPACE_ID,
  contractSpace: ltreeContractSpace,
  types: {
    ...ltreePackMeta.types,
    codecTypes: {
      ...ltreePackMeta.types.codecTypes,
      controlPlaneHooks: {
        [LTREE_CODEC_ID]: ltreeControlPlaneHooks,
        [LTREE_ARRAY_CODEC_ID]: ltreeControlPlaneHooks,
      },
    },
  },
  queryOperations: () => ltreeQueryOperations(),
  create: () => ({
    familyId: "sql" as const,
    targetId: "postgres" as const,
  }),
};

export { ltreeExtensionDescriptor };
export default ltreeExtensionDescriptor;
