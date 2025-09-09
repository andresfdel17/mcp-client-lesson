import dotenv from 'dotenv';
dotenv.config();

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

export const transport = new StdioClientTransport({
    command: "node",
    args: ["dist/Server.js"]
});

export const client = new Client(
    {
        name: "client-lesson",
        version: "1.0.0"
    }
);

// List prompts
const prompts = await client.listPrompts();

// List resources
const resources = await client.listResources();

// list tools
const tools = await client.listTools();

console.log(prompts);
console.log(resources);
console.log(tools);