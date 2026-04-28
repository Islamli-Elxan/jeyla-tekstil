import fs from "fs";

const { page_content: pc } = JSON.parse(fs.readFileSync("scripts/tac-header-full.json", "utf8"));
const inner = pc.rows[1].cells[0].rows[0].cells[1].rows[1].cells[0].rows[0].cells[0];

const searchData =
  pc.rows[1].cells[0].rows[0].cells[1].rows[0].cells[0].dataI18n?.["tr-TR"];

const scrollCell = pc.rows[0].cells[0].rows[0].cells.find(
  (c) => c.plugin?.id === "inveon/plugin/scrolling-text-bar"
);
const scrollTexts = scrollCell?.dataI18n?.["tr-TR"]?.texts;
const scrollDuration = scrollCell?.dataI18n?.["tr-TR"]?.duration ?? 4500;

function walkSimpleTexts(rows, out) {
  if (!rows) return;
  for (const row of rows) {
    for (const cell of row.cells || []) {
      const p = cell.plugin?.id;
      const d = cell.dataI18n?.["tr-TR"];
      if (p === "inveon/plugin/simple-text" && d?.text) {
        out.push({
          text: d.text,
          href: d.link ? `/${d.link}` : "#",
          color: d.color || "#151D2A",
          variant: d.typographyVariant || "",
        });
      }
      if (cell.rows?.length) walkSimpleTexts(cell.rows, out);
    }
  }
}

function parseColumnBox(box) {
  const items = [];
  walkSimpleTexts(box.rows, items);
  return items;
}

const menus = [];
for (let i = 0; i < inner.rows.length; i++) {
  const root = inner.rows[i].cells[0];
  const top = root.dataI18n?.["tr-TR"];
  const columns = [];
  if (root.rows?.[0]?.cells?.[0]?.plugin?.id === "inveon/plugin/container") {
    const cont = root.rows[0].cells[0];
    const row0 = cont.rows?.[0];
    for (const box of row0?.cells || []) {
      if (box.plugin?.id === "inveon/plugin/box") {
        columns.push({ items: parseColumnBox(box) });
      }
    }
  }
  menus.push({
    menuName: top?.menuName || "",
    mainLink: top?.mainLink ? `/${top.mainLink}` : "/",
    color: top?.color || "",
    paddingX: top?.paddingX,
    paddingY: top?.paddingY,
    typographyVariant: top?.typographyVariant,
    columns,
  });
}

const bundle = {
  search: {
    placeholder: searchData?.placeholderText || "",
    inputHeight: searchData?.inputHeight || "40px",
    inputWidth: searchData?.inputWidth || "528px",
    borderRadius: searchData?.borderRadius || "16px",
    inputBgColor: searchData?.inputBgColor || "#F5F5F5",
    iconSvg: searchData?.searchIconSvg || "",
  },
  scrollTexts: scrollTexts?.map((t) => t.content) || [],
  scrollDuration: scrollDuration,
  menus,
};

const ts = `/* eslint-disable max-len */
/** TAC referansı — For Jeyla.md / tac-header-full.json avtomatik yaradıldı. Linklər "/" ilə başlayır. */
export const TAC_SEARCH = ${JSON.stringify(bundle.search, null, 2)} as const;

export const TAC_SCROLL_TEXTS = ${JSON.stringify(bundle.scrollTexts)} as const;

export const TAC_SCROLL_MS = ${JSON.stringify(bundle.scrollDuration)} as const;

export type TacNavLink = { text: string; href: string; color: string; variant: string };

export type TacMenuColumn = { items: TacNavLink[] };

export type TacMenu = {
  menuName: string;
  mainLink: string;
  color: string;
  paddingX?: number;
  paddingY?: number;
  typographyVariant?: string;
  columns: TacMenuColumn[];
};

export const TAC_NAV_MENUS: TacMenu[] = ${JSON.stringify(bundle.menus, null, 2)};
`;

fs.writeFileSync("lib/tacNavigation.generated.ts", ts);
console.log("wrote lib/tacNavigation.generated.ts", fs.statSync("lib/tacNavigation.generated.ts").size);
menus.forEach((m, i) => console.log(i, m.menuName, "cols", m.columns.length));
