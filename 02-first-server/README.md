# Your first MCP server: a to-do list

The code from **MCP from Zero, part 2: Build Your First MCP Server**. A local MCP server in TypeScript with two tools:

- `list_tasks` reads the to-do list.
- `add_task` adds a task to it.

The list is kept in `tasks.json`, next to `server.ts`. It is written on the first task you add.

It uses version 2 of the official TypeScript SDK (`@modelcontextprotocol/server`). Tutorials written for version 1 (`@modelcontextprotocol/sdk`) use different imports.

## Run it

You need an up-to-date Node.js LTS (22.18 or later runs `.ts` files directly, with no build step).

```bash
npm install
npm start
```

`npm start` waits silently for an MCP client on standard input and output. Stop it with Ctrl+C.

`tsconfig.json` and `@types/node` are only for your editor, so it understands the code without red underlines. Node ignores them.

## Test it in the MCP Inspector

```bash
npm run inspect
```

The Inspector opens in your browser. Click **Connect**, then open the **Tools** tab to list and call the tools. The Inspector itself needs a recent Node.js (`^22.23.4`, `^24.22.1` or `>=26.12.1`).

## Add it to Claude

**Claude Code** (use the full path to `server.ts`):

```bash
claude mcp add tasks -- node /full/path/to/server.ts
```

**Claude desktop app:** add an entry to `claude_desktop_config.json`, then restart Claude. On Windows, double the backslashes:

```json
{
  "mcpServers": {
    "tasks": {
      "command": "node",
      "args": ["D:\\demo\\tasks-server\\server.ts"]
    }
  }
}
```

## Rules worth keeping

- **Never write to standard output.** In a stdio server it is the protocol channel, and one `console.log` corrupts the JSON-RPC stream. Log with `console.error`.
- **Use full paths.** The app may start the server from another folder. That's why this server finds `tasks.json` from its own location (`import.meta.url`).

## Try this next

Add a third tool, `complete_task`, that takes a task number and marks the task as done.
