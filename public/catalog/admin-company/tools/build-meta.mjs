#!/usr/bin/env node
// 관리자 디자인(Company) — 생성 파일을 다시 만든다.
//   _ds_manifest.json          견본 카드 목록 (preview/*.html · ui_kits/**/index.html 의 @dsCard 주석) → 사이트가 읽는다
//   components/company-ui.js   견본용 묶음 (원본 components/company-ui.mjs → window.CompanyUI)
//   components/company-ui.d.mts .mjs 용 타입 (원본 components/company-ui.d.ts)
//   _adherence.oxlintrc.json   요소 속성 검사 규칙 (company-ui.mjs 의 __props)
// 실행: node tools/build-meta.mjs   (요소·견본을 바꾼 뒤 매번)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import vm from "node:vm";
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

// ─── 견본용 묶음 company-ui.js (원본 company-ui.mjs 에서 생성) ─────
// 앱은 ES 모듈 원본(.mjs)을 import 하고, 빌드 없는 HTML 견본은 React 18 UMD 다음에 이 파일을 불러 window.CompanyUI 로 쓴다.
const src = readFileSync(path.join(root, "components", "company-ui.mjs"), "utf8").replace(/\r\n/g, "\n");
const exportBlock = src.match(/^export \{([\s\S]*?)\};$/m);
if (!/^import \* as React from "react";$/m.test(src) || !exportBlock || !/^export const __props = PROPS;$/m.test(src)) {
  console.error("✗ company-ui.mjs 형식이 다르다 - 'import * as React from \"react\";', 'export { … };', 'export const __props = PROPS;' 가 있어야 한다");
  process.exit(1);
}
const names = exportBlock[1].split(",").map((s) => s.trim()).filter(Boolean);
const body = src
  .replace(/^"use client";\n/m, "")
  .replace(/^\/\* 관리자 디자인\(Company\) — React 요소 원본[\s\S]*?\*\/\n/m, "")
  .replace(/^import \* as React from "react";\n/m, "")
  .replace(exportBlock[0] + "\n", "")
  .replace(/^\/\*\* 요소별 속성 목록[^\n]*\n/m, "")
  .replace(/^export const __props = PROPS;\n?/m, "");
const bundle = `/* 생성됨 - 원본은 company-ui.mjs. 여기를 고치지 말고 원본을 고친 뒤 node tools/build-meta.mjs
 * 견본·시안용 묶음: React 18 UMD 다음에 <script src="company-ui.js"> → window.CompanyUI */
(function (React) {
"use strict";
${body.trim()}

window.CompanyUI = { ${names.join(", ")}, __props: PROPS };
})(window.React);
`;
writeFileSync(path.join(root, "components", "company-ui.js"), bundle);

// 타입 - .mjs 는 company-ui.d.mts 를 읽는다. 원본은 company-ui.d.ts
writeFileSync(path.join(root, "components", "company-ui.d.mts"),
  "// 생성됨 - 원본은 company-ui.d.ts (node tools/build-meta.mjs)\n" + readFileSync(path.join(root, "components", "company-ui.d.ts"), "utf8"));

// ─── 속성 검사 규칙 ─────────────────────────────────
// 방금 만든 묶음을 가짜 React 로 실행해 __props 를 읽는다
const fakeReact = { createElement: () => null, Fragment: "Fragment", useState: (v) => [v, () => {}] };
const sandbox = { window: { React: fakeReact } };
vm.runInNewContext(bundle, sandbox);
const ui = sandbox.window.CompanyUI;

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
