import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("The Silk Road Wire")
    .items([
      S.documentTypeListItem("dispatch").title("Dispatches"),
      S.divider(),
      S.documentTypeListItem("region").title("Regional Desks"),
      S.documentTypeListItem("topic").title("Topics"),
    ]);
