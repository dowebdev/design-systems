// AI(MCP) 사용 안내에 쓰는 공통 값. MCP 는 우리기획 디자인 시스템 전체 공통 창구 하나이고,
// 직원은 스타일 이름 없이 부르며 MCP 가 스타일 목록을 보여 주어 고르게 한다 (#15).
import fs from 'node:fs';
import path from 'node:path';

export const MCP_URL = 'https://design.doweb.kr/mcp/';
export const MCP_NAME = 'woori-design';
export const AI_SAY = '우리기획 디자인 시스템으로 이 화면 만들어 줘';
export const REGISTER = [
  { tool: 'Claude Code', cmd: `claude mcp add --transport http ${MCP_NAME} ${MCP_URL}` },
  { tool: 'Codex', cmd: `codex mcp add ${MCP_NAME} --url ${MCP_URL}` },
];

export interface McpPackage {
  version: string;
  components: unknown[];
}

/** public/ds/<slug>/manifest.json 이 있으면 AI(MCP)로 고를 수 있는 스타일 (npm run ds:package · sync:ds 가 만든다) */
export function mcpPackage(slug: string): McpPackage | null {
  const file = path.join(process.cwd(), 'public', 'ds', slug, 'manifest.json');
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, 'utf8')) as McpPackage) : null;
}
