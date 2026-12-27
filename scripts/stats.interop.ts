import assert from "node:assert/strict";
import { QuakeStore } from "../src/ingest.ts";
import { summarize } from "../src/stats.ts";

const store = await QuakeStore.load(new URL("../tests/fixtures/quakes.csv", import.meta.url));
const quakes = store.all();

// returns plain JavaScript values.
{
  const s = summarize(quakes);
  assert.equal(s.count, 59);
  assert.deepEqual(Object.keys(s.mag!), ["min", "max", "mean", "quartiles"]);
  assert.ok(Array.isArray(s.histogram));
  assert.equal(JSON.parse(JSON.stringify(s)).mag.min, 2.5);
}

// counts regions.
{
  const s = summarize(quakes);
  const alaska = s.topRegions!.find(([region]) => region === "Alaska");
  assert.deepEqual(alaska, ["Alaska", quakes.filter((q) => q.region === "Alaska").length]);
}

// handles no events.
{
  assert.deepEqual(summarize([]), { count: 0 });
}
