import { test } from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
import { pagina } from "../src/pagina.ts";
test("trilingual page", () => {
  for (const n of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1673-lang"]) assert.ok(pagina.includes(n), n);
  const m = pagina.match(/const I18N=(\{.*?\});let lang/s); assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
});
test("readmes linked", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(f, "utf8");
    assert.ok(t.includes("README.pt-BR.md") && t.includes("README.es.md"), f);
  }
});
