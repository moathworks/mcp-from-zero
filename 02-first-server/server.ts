import { readFile, writeFile } from "node:fs/promises";
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

// The list lives next to this file, wherever the app starts the server from.
const FILE = new URL("tasks.json", import.meta.url);
type Task = { id: number; title: string; done: boolean };

// No file yet means an empty list.
const loadTasks = (): Promise<Task[]> =>
  readFile(FILE, "utf8").then(JSON.parse, () => []);

function createServer() {
  const server = new McpServer({ name: "tasks", version: "1.0.0" });

  server.registerTool(
    "list_tasks",
    { description: "List the tasks on the user's to-do list, with their numbers." },
    async () => {
      const tasks = await loadTasks();
      const lines = tasks.map((t) => `${t.id}. [${t.done ? "x" : " "}] ${t.title}`);
      const text = lines.join("\n") || "The list is empty.";
      return { content: [{ type: "text", text }] };
    },
  );

  server.registerTool(
    "add_task",
    {
      description: "Add one new task to the user's to-do list.",
      inputSchema: z.object({
        title: z.string().min(1).describe("The task, in a few words"),
      }),
    },
    async ({ title }) => {
      const tasks = await loadTasks();
      const task = { id: tasks.length + 1, title, done: false };
      await writeFile(FILE, JSON.stringify([...tasks, task], null, 2));
      console.error(`Added task ${task.id}`); // stderr: stdout is the protocol
      return { content: [{ type: "text", text: `Added task ${task.id}: ${title}` }] };
    },
  );

  return server;
}

void serveStdio(createServer);
