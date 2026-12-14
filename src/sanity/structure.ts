import type { StructureResolver } from "sanity/structure";

const PRIMARY_TYPES = ["journal", "post", "article"];

export const structure: StructureResolver = (S) => {
  const allItems = S.documentTypeListItems();

  const primaryItems = allItems
    .filter((item) => {
      const id = item.getId();
      return id && PRIMARY_TYPES.includes(id);
    })
    .map((item) =>
      item.getId() === "journal" ? item.title("Journal & Updates") : item
    );

  const remainingItems = allItems.filter((item) => {
    const id = item.getId();
    return id && !PRIMARY_TYPES.includes(id);
  });

  return S.list()
    .title("My Central Asia Archive")
    .items([
      ...primaryItems,
      ...(primaryItems.length > 0 && remainingItems.length > 0
        ? [S.divider()]
        : []),
      ...remainingItems,
    ]);
};