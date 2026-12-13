import assert from "node:assert/strict";
export function validate(d) {
  assert(
    Number.isFinite(Date.parse(d.synced)) && Number.isInteger(d.followers),
  );
  assert(d.repos.length && d.activity.length && d.days.length >= 365);
  assert.equal(new Set(d.repos.map((r) => r.name)).size, d.repos.length);
  for (const r of d.repos) {
    assert(/^[\w.-]+$/.test(r.name) && Number.isFinite(Date.parse(r.date)));
    assert(
      [r.stars, r.forks, r.releases, ...Object.values(r.langs)].every(
        (v) => Number.isSafeInteger(v) && v >= 0,
      ),
    );
  }
  for (const a of d.activity)
    assert(
      /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(pull|issues)\/\d+$/.test(
        a.url,
      ) && Number.isFinite(Date.parse(a.date)),
    );
  for (const day of d.days)
    assert(
      Number.isInteger(day.level) &&
        day.level >= 0 &&
        day.level <= 4 &&
        Number.isFinite(Date.parse(day.date)),
    );
}
