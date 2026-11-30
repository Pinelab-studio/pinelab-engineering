# Pinelab MCP

This server exposes only `pinelab_trello`. Standalone workflows, best practices, recipes, and plugin listings are not served by this MCP.

## Local setup

Requires Node.js 22+.

```sh
cd mcp
npm install
```

Create `.dev.vars` (Git-ignored):

```dotenv
API_KEYS=martijn:<random-key-at-least-32-characters>,ayoub:<another-random-key-at-least-32-characters>
TRELLO_API_KEY=<trello-api-key>
TRELLO_API_TOKEN=<trello-api-token>
TRELLO_BOARD_ID=<test-board-id>
```

Generate each MCP key with `openssl rand -hex 32`. `API_KEYS` is a comma-separated list of `username:key` entries; all configured users have read/write access. Keep the value private and do not commit it.

```sh
npm run dev:worker
```

Connect your MCP client using **Streamable HTTP**:

- URL: `http://localhost:8787/mcp`
- Header: `Authorization: Bearer <your-MCP_TOKEN>`

Normal startup requires the MCP token for all requests. Trello actions need Trello credentials and affect the real board—use a test board. `npm run dev:no-auth` starts a separate loopback-only server for evaluating Trello discovery without credentials. It ignores all credentials and denies live Trello actions.

## Trello operations

Only use `pinelab_trello` for explicitly requested Pinelab Trello work. Call it with `{}` first: the response contains Kanban `guidance` and `actions`, with each action's description, permission, and JSON input schema. Discovery makes no Trello requests and needs no Trello credentials.

Then call the same tool with an action and input, for example:

```json
{ "action": "list_cards", "input": { "list": "Todo" } }
```

Supported actions are `list_cards`, `get_card`, `get_board`, `create_card`, `update_card`, `add_comment`, and `export_finished_tasks`. Inputs are strictly validated and permissions are checked per action. The tool is annotated as potentially modifying data, so clients may request approval even for read actions.

After upgrading from a version that exposed documentation tools, refresh tool discovery in your MCP client.
