import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";

const user = "KARTHIKEYAN124",
  base = "users/" + user;
async function api(path) {
  for (let i = 0; ; i++)
    try {
      return JSON.parse(
        (
          await promisify(execFile)("gh", ["api", path], {
            maxBuffer: 20000000,
          })
        ).stdout,
      );
    } catch {
      if (i === 3) throw Error("Failed " + path);
      await new Promise((r) => setTimeout(r, 1500 * 2 ** i));
    }
}
async function pages(path) {
  let result = [];
  for (let page = 1; page <= 10; page++) {
    let data = await api(
      path + (path.includes("?") ? "&" : "?") + "per_page=100&page=" + page,
    );
    if (data.incomplete_results) throw Error("Incomplete search");
    let list = data.items ?? data;
    result.push(...list);
    if (list.length < 100) return result;
  }
  throw Error("Pagination limit");
}
const profile = await api(base);
const list = (await pages(base + "/repos?type=owner")).filter(
  (r) => r.visibility === "public" && !r.private,
);
if (list.length !== profile.public_repos) throw Error("Inventory mismatch");
const repos = [];
for (let i = 0; i < list.length; i += 3)
  await Promise.all(
    list.slice(i, i + 3).map(async (r) => {
      const path = "repos/" + user + "/" + r.name;
      const [langs, releases] = await Promise.all([
        api(path + "/languages"),
        pages(path + "/releases"),
      ]);
      repos.push({
        name: r.name,
        archived: r.archived,
        stars: r.stargazers_count,
        forks: r.forks_count,
        fork: r.fork,
        date: r.pushed_at,

        langs: langs,
        releases: releases.filter((x) => !x.draft).length,
      });
    }),
  );
const activity = [];
for (const filter of [
  "author:" + user,
  "reviewed-by:" + user + " -author:" + user + " is:pr",
]) {
  for (const x of await pages(
    "search/issues?q=" +
      encodeURIComponent(filter + " is:public") +
      "&sort=updated",
  )) {
    if (
      !/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(pull|issues)\/\d+$/.test(
        x.html_url,
      )
    )
      continue;
    activity.push({
      url: x.html_url,

      date: x.updated_at,
      type: filter.startsWith("reviewed")
        ? "Reviewed PR"
        : x.pull_request
          ? x.pull_request.merged_at
            ? "Merged PR"
            : "PR"
          : "Issue",
      state: x.state,
    });
  }
}
const days = [];
const now = new Date();
for (const year of [now.getUTCFullYear() - 1, now.getUTCFullYear()]) {
  const html = await (
    await fetch(
      "https://github.com/users/" +
        user +
        "/contributions?from=" +
        year +
        "-01-01&to=" +
        year +
        "-12-31",
    )
  ).text();
  for (const [, date, level] of html.matchAll(
    /data-date="([\d-]+)"[^>]+data-level="(\d)"/g,
  ))
    if (date <= now.toISOString().slice(0, 10))
      days.push({ date, level: +level });
}
if (days.length < 365 || new Set(days.map((d) => d.date)).size !== days.length)
  throw Error("Calendar unavailable");
const data = {
  synced: now.toISOString(),
  followers: profile.followers,
  repos: repos.sort(
    (a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name),
  ),
  activity,
  days: days.sort((a, b) => a.date.localeCompare(b.date)),
};
import { validate } from "./validate.mjs";
validate(data);
const old = JSON.parse(fs.readFileSync("snapshot.json"));
function comparable(x) {
  return JSON.stringify({
    ...x,
    synced: null,
    repos: x.repos
      .map((r) => (r.name === user ? { ...r, date: null } : r))
      .sort((a, b) => a.name.localeCompare(b.name)),
  });
}
if (comparable(old) !== comparable(data))
  fs.writeFileSync("snapshot.json", JSON.stringify(data));
console.log(repos.length, activity.length, days.length);
