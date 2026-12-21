import type { PostgresContract } from "@prisma/orm-target-postgres/target/types";
import { UNBOUND_DOMAIN_NAMESPACE_ID } from "@prisma/orm-framework/contract/types";
import { UNBOUND_NAMESPACE_ID } from "@prisma/orm-framework/components/ir";
import type { AnyExpression, LoweredStatement } from "@prisma/orm-family-sql/relational-core/ast";
import { ColumnRef } from "@prisma/orm-family-sql/relational-core/ast";
import { PostgresContractSerializer } from "@prisma/orm-target-postgres/target/runtime";

/**
 * A minimal Postgres contract declaring a `node(id int4, path ltree)` table so
 * the renderer's codec lookup resolves `pg/ltree@1` to data type `ltree/ltree`.
 * Shared by the ltree PGlite integration tests.
 */
export function createLtreeContract(): PostgresContract {
  // 0.15+: hydrate through the postgres target serializer so unbound namespaces
  // become PostgresSchema concretions (generic SqlContractSerializer no longer does).
  return new PostgresContractSerializer().deserializeContract({
    target: "postgres",
    targetFamily: "sql",
    profileHash: "test-profile",
    roots: {},
    formatVersion: 1,
    requiredCapabilities: [],
    extensions: {},
    meta: {},
    storage: {
      storageHash: "test-core",
      namespaces: {
        [UNBOUND_NAMESPACE_ID]: {
          id: UNBOUND_NAMESPACE_ID,
          kind: "postgres-unbound-schema",
          entries: {
            table: {
              node: {
                columns: {
                  id: { codecId: "pg/int4@1", dataType: "pg/int4", nullable: false },
                  path: { codecId: "pg/ltree@1", dataType: "ltree/ltree", nullable: false },
                  paths: {
                    codecId: "pg/ltree-array@1",
                    dataType: "ltree/ltree-array",
                    nullable: false,
                  },
                },
                uniques: [],
                indexes: [],
                foreignKeys: [],
              },
            },
          },
        },
      },
    },
    domain: { namespaces: { [UNBOUND_DOMAIN_NAMESPACE_ID]: { models: {} } } },
  }) as PostgresContract;
}

/** Wrap a `node.<col>` column as a codec-bound `self` expression for op impls. */
export function ltreeColumn(col: string): AnyExpression {
  return {
    codec: { codecId: "pg/ltree@1" },
    returnType: { codecId: "pg/ltree@1", nullable: false },
    buildAst: () => ColumnRef.of("node", col),
  } as unknown as AnyExpression;
}

/** Wrap a `node.<col>` `ltree[]` column as the array-receiver `self` (ADR-003). */
export function ltreeArrayColumn(col: string): AnyExpression {
  return {
    codec: { codecId: "pg/ltree-array@1" },
    returnType: { codecId: "pg/ltree-array@1", nullable: false },
    buildAst: () => ColumnRef.of("node", col),
  } as unknown as AnyExpression;
}

/** Resolve a lowered statement's params (all literals in these tests) to wire values. */
export function paramValues(stmt: LoweredStatement): unknown[] {
  return stmt.params.map((p) => {
    if (p.kind === "literal") return p.value;
    throw new Error(`unexpected bind param: ${p.name}`);
  });
}
