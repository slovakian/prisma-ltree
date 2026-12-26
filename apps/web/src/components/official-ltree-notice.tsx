import { cn } from "@/lib/utils";

export const OFFICIAL_LTREE_LISTING_URL = "https://www.prisma.io/extensions/postgres-ltree";
export const OFFICIAL_LTREE_README_URL =
  "https://github.com/prisma/orm/blob/main/packages/3-extensions/ltree/README.md";

export function OfficialLtreeNotice({ className }: { className?: string }) {
  return (
    <aside
      role="note"
      className={cn(
        "border border-border bg-muted/40 px-4 py-3 text-sm leading-relaxed text-foreground",
        className,
      )}
    >
      <p className="font-medium">Prisma now ships official ltree support</p>
      <p className="mt-2 text-muted-foreground">
        Use{" "}
        <a
          href={OFFICIAL_LTREE_LISTING_URL}
          className="text-foreground underline underline-offset-4"
          rel="noreferrer noopener"
        >
          Prisma&apos;s official PostgreSQL ltree pack
        </a>{" "}
        in <code>@prisma/orm-postgres-contrib</code> on Prisma ORM 8.0.1 and later. The{" "}
        <a
          href={OFFICIAL_LTREE_README_URL}
          className="text-foreground underline underline-offset-4"
          rel="noreferrer noopener"
        >
          official ltree README
        </a>{" "}
        documents that pack.
      </p>
      <p className="mt-2 text-muted-foreground">
        Official support covers a scalar <code>ltree</code> column, <code>ltree.Ltree</code>,{" "}
        <code>isAncestorOf</code>, <code>isDescendantOf</code>, <code>matchesLquery</code>,{" "}
        <code>matchesLtxtquery</code>, <code>nlevel</code>, <code>subpath</code>,{" "}
        <code>subltree</code>, <code>lca</code>, and GiST indexes. This repository still documents
        extra APIs the official pack does not cover: <code>matchesLqueryArray</code>,{" "}
        <code>indexOf</code>, <code>concat</code>, <code>concatText</code>, <code>prependText</code>
        , <code>toText</code>, <code>toLtree</code>, <code>ltree[]</code> columns and operators, and{" "}
        <code>using</code> descendant and ancestor helpers.
      </p>
      <p className="mt-2 text-muted-foreground">Jason plans to archive this repository soon.</p>
    </aside>
  );
}
