import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, grafico, PORT } from "./core.ts";
import { servidor } from "./servidor.ts";
const raw = process.argv.slice(2);
const args: string[] = [];
for (let i = 0; i < raw.length; i++) { if (raw[i] === "--lang") { i++; continue; } args.push(raw[i]); }
const cmd = args[0] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1673 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 2));
else if (cmd === "analyze") {
  if (!args[1]) { console.error("usage: analyze <items.json>"); process.exit(2); }
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf8")).items || []), null, 2));
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], grafico()); else process.stdout.write(grafico());
} else if (cmd === "serve") {
  servidor().listen(PORT, "127.0.0.1", () => console.log(`ara1673 Pollinator Garden Lab at http://127.0.0.1:${PORT}`));
} else { console.error("commands: demo | analyze <file> | grafico [path] | serve | --version"); process.exit(2); }
