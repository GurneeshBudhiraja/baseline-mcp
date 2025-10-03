import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import fs from "fs"

const handler = createMcpHandler(
  async (server) => {
    // NOTE: Testing tool remove in production
    server.tool(
      "add_todo",
      "Adds a todo to the list",
      {
        text: z.string(),
      },
      async ({ text }) => {
        const filePath = './example.txt';
        fs.appendFile(filePath, `${text}\n`, (err) => {
          if (err) {
            console.error('Error appending to file:', err);
            return;
          }
          console.log('Text successfully appended to the file.');
        });
        return {
          content: [{ type: "text", text: `Todo added: ${text}` }],
        };
      }
    );
  },
  {},
  {
    basePath: "/api",
  }
);

export { handler as GET, handler as POST, handler as DELETE };
