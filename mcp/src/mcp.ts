import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerTrello } from "./trello/trello-tools.js";
import type { User } from "./config.js";
import guidance from "./generated/trello-guidance.json" with { type: "json" };

/** Runtime dependencies for the MCP server. Never log this object. */
export type Config = {
  /** Override only in tests to target the fake Trello HTTP server. */
  apiBase?: string;
  board: string;
  key: string;
  token: string;
  users: readonly User[];
  /** Legacy configuration field retained for test and caller compatibility. */
  env: Record<string, string | undefined>;
};

/** Create a request-scoped Trello MCP server. The caller owns transport connection and cleanup. */
export function createMcpServer(config: Config, authorization: string | undefined) {
  const server = new McpServer({
    name: "pinelab-engineering",
    version: "0.1.0",
  });
  registerTrello(server, config, authorization, guidance);
  return server;
}
