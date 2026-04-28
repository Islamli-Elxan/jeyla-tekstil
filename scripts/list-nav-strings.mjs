import fs from "fs";

const c = fs.readFileSync("lib/tacNavigation.generated.ts", "utf8");
const texts = [...new Set([...c.matchAll(/"text": "([^"]+)"/g)].map((m) => m[1]))];
const menus = [...new Set([...c.matchAll(/"menuName": "([^"]+)"/g)].map((m) => m[1]))];
fs.writeFileSync("scripts/nav-strings-unique.json", JSON.stringify({ texts, menus }, null, 2));
console.log("texts", texts.length, "menus", menus.length);
