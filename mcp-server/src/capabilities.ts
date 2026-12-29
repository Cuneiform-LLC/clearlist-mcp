import type { ServerCapabilities } from '@modelcontextprotocol/server'

/**
 * What both servers (npm/stdio and hosted /api/mcp) tell a client they can do.
 *
 * listChanged is false because the tools and resources never change while a server
 * runs, so no change notice is ever sent. Left out, the toolkit would promise them.
 *
 * `io.modelcontextprotocol/ui` says our tools come with cards (MCP Apps). It is how the
 * 2026-07-28 version expects a server to announce that; older clients ignore it.
 */
export const SERVER_CAPABILITIES = {
  tools: { listChanged: false },
  resources: { listChanged: false },
  extensions: { 'io.modelcontextprotocol/ui': {} },
} satisfies ServerCapabilities
