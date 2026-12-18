import { createServer } from "node:http";
import { analyze, demo, PORT } from "./core.ts";
import { pagina } from "./pagina.ts";
export function servidor() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/api/health") { res.setHeader("content-type", "application/json"); res.end(JSON.stringify({ ok: true, agente: "ara1673", porta: PORT })); return; }
    if (url === "/api/demo") { res.setHeader("content-type", "application/json"); res.end(JSON.stringify(demo())); return; }
    if (url === "/api/analyze" && req.method === "POST") {
      let body = ""; req.on("data", (c) => body += c);
      req.on("end", () => { try { res.setHeader("content-type", "application/json"); res.end(JSON.stringify(analyze(JSON.parse(body).items || []))); }
        catch (e) { res.statusCode = 400; res.end(String(e)); } });
      return;
    }
    res.setHeader("content-type", "text/html; charset=utf-8"); res.end(pagina);
  });
}
