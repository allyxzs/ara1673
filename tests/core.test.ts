import { test } from "node:test";
import assert from "node:assert";
import { analyze, DEMO, grafico, helper, level } from "../src/core.ts";
test("demo analyze", () => { const s = analyze(DEMO); assert.equal(s.count, 6); assert.ok(s.total > 0); assert.ok(s.top); });
test("empty", () => assert.equal(analyze([]).count, 0));
test("helper", () => assert.ok(Math.abs(helper(10, 5) - 26.0) < 0.001));
test("level", () => { assert.equal(level(1e9), "high"); });
test("grafico deterministic", () => { assert.equal(grafico(), grafico()); assert.ok(grafico().includes("<svg")); });
