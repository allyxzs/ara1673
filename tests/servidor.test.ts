import { test } from "node:test";
import assert from "node:assert";
import { servidor } from "../src/servidor.ts";
test("health and demo", async () => {
  const srv = servidor(); await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
  assert.equal(h.ok, true); assert.equal(h.agente, "ara1673");
  const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
  assert.equal(d.summary.count, 6);
  srv.close();
});
