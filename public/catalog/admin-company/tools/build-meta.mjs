#!/usr/bin/env node
// 관리자 디자인(Company) — 생성 파일 두 개를 다시 만든다.
//   _ds_manifest.json        견본 카드 목록 (preview/*.html · ui_kits/**/index.html 의 @dsCard 주석) → 사이트가 읽는다
//   _adherence.oxlintrc.json 요소 속성 검사 규칙 (components/company-ui.js 의 __props)
// 실행: node tools/build-meta.mjs   (요소·견본을 바꾼 뒤 매번)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rel = (p) => path.relative(root, p).split(path.sep).join("/");

// ─── 견본 카드 목록 ─────────────────────────────────
const GROUP_ORDER = ["Colors", "Type", "Spacing", "Brand", "Components", "UI Kit — Adminlte"];
const files = [
  ...readdirSync(path.join(root, "preview")).filter((f) => f.endsWith(".html")).map((f) => path.join(root, "preview", f)),
  ...readdirSync(path.join(root, "ui_kits"), { withFileTypes: true }).filter((d) => d.isDirectory())
    .map((d) => path.join(root, "ui_kits", d.name, "index.html")).filter(existsSync),
];
const cards = [];
for (const file of files) {
  const m = readFileSync(file, "utf8").match(/<!--\s*@dsCard\s+([\s\S]*?)-->/);
  if (!m) { console.error(`✗ @dsCard 주석 없음: ${rel(file)}`); process.exit(1); }
  const attrs = Object.fromEntries([...m[1].matchAll(/(\w+)="((?:\\"|[^"])*)"/g)].map(([, k, v]) => [k, v.replace(/\\"/g, '"')]));
  cards.push({ path: rel(file), group: attrs.group, name: attrs.name, subtitle: attrs.subtitle, viewport: attrs.viewport });
}
cards.sort((a, b) => (GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group)) || a.path.localeCompare(b.path));
writeFileSync(path.join(root, "_ds_manifest.json"), JSON.stringify({ cards }, null, 2) + "\n");

// ─── 속성 검사 규칙 ─────────────────────────────────
const require = createRequire(import.meta.url);
const fakeReact = { createElement: () => null, Fragment: "Fragment", useState: (v) => [v, () => {}] };
const Module = require("node:module");
const load = Module._load;
Module._load = (req, ...a) => (req === "react" ? fakeReact : load(req, ...a));
const ui = require(path.join(root, "components", "company-ui.js"));
Module._load = load;

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const restricted = [
  { selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]", message: "색 코드를 직접 쓰지 않는다 — colors_and_type.css 토큰을 var() 로 쓴다." },
  { selector: "Literal[value=/\\b\\d+px\\b/]", message: "px 값을 직접 쓰지 않는다 — 요소 속성(gap·pad·size)이나 토큰을 쓴다." },
  { selector: "JSXAttribute[name.name='style']", message: "style 을 쓰지 않는다 — 요소 속성으로 모양을 고른다(components/README.md)." },
];
for (const [name, props] of Object.entries(ui.__props)) {
  const keys = [...Object.keys(props), "key", "ref"];
  restricted.push({
    selector: `JSXOpeningElement[name.name='${name}'] > JSXAttribute > JSXIdentifier[name!=/^(?:${keys.map(esc).join("|")})$/]`,
    message: `<${name}> 에 없는 속성이다. 쓸 수 있는 속성: ${Object.keys(props).join(", ")}.`,
  });
  for (const [prop, allowed] of Object.entries(props)) {
    if (!Array.isArray(allowed) || allowed.some((v) => typeof v !== "string")) continue;
    restricted.push({
      selector: `JSXOpeningElement[name.name='${name}'] > JSXAttribute[name.name='${prop}'] > Literal[value!=/^(?:${allowed.map(esc).join("|")})$/]`,
      message: `<${name}> ${prop} 는 ${allowed.map((v) => `'${v}'`).join(" | ")} 중 하나.`,
    });
  }
}
const lint = {
  $comment: "생성됨 — tools/build-meta.mjs. 원본은 components/company-ui.js 의 __props",
  plugins: ["react", "import"],
  rules: {
    "react/forbid-elements": ["warn", { forbid: [
      { element: "button", message: "Button·InspectionButton 을 쓴다" },
      { element: "input", message: "Input·Checkbox·Radio·SearchInput 을 쓴다" },
      { element: "select", message: "Select 를 쓴다" },
      { element: "textarea", message: "Textarea 를 쓴다" },
      { element: "table", message: "Table·Descriptions 를 쓴다" },
    ] }],
    "no-restricted-syntax": ["warn", ...restricted],
  },
};
writeFileSync(path.join(root, "_adherence.oxlintrc.json"), JSON.stringify(lint, null, 2) + "\n");
console.log(`✓ _ds_manifest.json 카드 ${cards.length}장 · _adherence.oxlintrc.json 규칙 ${restricted.length}개 (요소 ${Object.keys(ui.__props).length}개)`);
