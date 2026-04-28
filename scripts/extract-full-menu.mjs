import fs from "fs";

const s = fs.readFileSync("For Jeyla.md", "utf8");
const marker = '<script id="__NEXT_DATA__" type="application/json">';
const i = s.indexOf(marker);
const start = i + marker.length;
const end = s.indexOf("</script>", start);
const data = JSON.parse(s.slice(start, end));

const headerBlock = data?.props?.header?.data?.[0]?.attributes;
if (!headerBlock) {
  console.log("keys", data?.props ? Object.keys(data.props) : "no props");
  process.exit(1);
}

const out = {
  page_name: headerBlock.page_name,
  page_content: headerBlock.page_content,
};
fs.writeFileSync("scripts/tac-header-full.json", JSON.stringify(out, null, 2));
console.log("wrote tac-header-full.json", fs.statSync("scripts/tac-header-full.json").size);

function walkMenus(node, path = "") {
  const menus = [];
  if (node == null) return menus;
  if (Array.isArray(node)) {
    for (let j = 0; j < node.length; j++) menus.push(...walkMenus(node[j], path + `[${j}]`));
    return menus;
  }
  if (typeof node === "object") {
    const pid = node.plugin?.id;
    if (pid === "inveon/plugin/menu-item-desktop") {
      menus.push({
        menuName: node.dataI18n?.["tr-TR"]?.menuName,
        link: node.dataI18n?.["tr-TR"]?.link,
        highlight: node.dataI18n?.["tr-TR"]?.highlight,
        rows: node.dataI18n?.["tr-TR"]?.rows,
      });
    }
    for (const k of Object.keys(node)) menus.push(...walkMenus(node[k], path + "." + k));
  }
  return menus;
}

const menus = walkMenus(headerBlock.page_content);
fs.writeFileSync("scripts/tac-menus-flat.json", JSON.stringify(menus, null, 2));
console.log("menu roots", menus.length);
