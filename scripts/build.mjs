import fs from "node:fs";
import { projects, library, stack, user, site, linkedin } from "./catalog.mjs";
import { validate } from "./validate.mjs";
import { draw } from "./art.mjs";
const d = JSON.parse(fs.readFileSync("snapshot.json"));
validate(d);
for (const theme of [true, false]) draw(d, theme);
const link = (text, url) => "[" + text + "](" + url + ")";
const repo = (n, title = n) => {
  if (!d.repos.some((r) => r.name === n)) throw Error(n);
  return link(title, user + "/" + n);
};
const pic = (name, alt, url) =>
  '<a href="' +
  url +
  '"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/' +
  name +
  '.svg"><img width="100%" src="assets/' +
  name +
  '-light.svg" alt="' +
  alt +
  '"></picture></a>';
const details = (title, body) =>
  "<details>\n<summary><strong>" +
  title +
  "</strong></summary>\n\n" +
  body +
  "\n\n</details>";
const join = (xs) => xs.join("\n\n");
const sum = (k) => d.repos.reduce((n, r) => n + r[k], 0);
const sections = [
  "About me",
  "Experience",
  "Featured projects",
  "AI engineering",
  "Robotics",
  "Technology stack",
  "GitHub analytics",
  "Open source",
  "Achievements",
  "Education",
  "Contact",
];
const anchor = (s) => "#" + s.toLowerCase().replaceAll(" ", "-");
const cards = projects.map(
  ([n, name, tag, problem, stack, flow, body, demo], i) =>
    '<td width="50%" valign="top">' +
    pic(
      "project" + i,
      name + " · " + tag + " · " + problem + " " + stack,
      user + "/" + n,
    ) +
    '<br><a href="' +
    user +
    "/" +
    n +
    '">' +
    name +
    ' ↗</a> · <a href="#architecture">Architecture</a>' +
    (demo ? ' · <a href="' + demo + '">Live demo</a>' : "") +
    "<details><summary>Project details</summary><p>" +
    stack +
    " · " +
    body +
    "</p></details></td>",
);
const roles = [
  ["AI engineering", 0, 1, 2],
  ["Backend engineering", 4, 1, 7],
  ["Robotics", "#robotics"],
  ["Cloud and DevOps", 6, 3],
  ["Full stack", 0, 2, 7],
  ["Machine learning", 4, "Gait-Silhouette-classification-using-CNNs"],
  ["Security and quality", 5, 6, 1],
];
const a = d.activity.filter((x) => x.type === "Merged PR").length,
  b = d.activity.filter((x) => x.type === "PR").length;
const open = "https://github.com/openAMRobot/";
const demos = projects
  .filter((p) => p[7])
  .map((p) => link(p[1], p[7]))
  .join(" · ");
const md = join([
  pic(
    "hero",
    "Karthikeyan Sathyamurthi · Software Engineer · Applied AI · Backend · Robotics",
    site,
  ),
  sections.map((s) => link(s, anchor(s))).join(" · "),
  link("Interactive portfolio", site) +
    " · " +
    link("Repositories", user + "?tab=repositories") +
    " · " +
    link("LinkedIn", linkedin) +
    " · [Live demos](#engineering-playground)",
  "## About me",
  "I build backend services and AI tools in **Java, Python and TypeScript**. At **BotShare.ai**, I integrate and test ROS 2 software while pursuing my M.Sc. in Software Engineering in Potsdam, Germany.",
  "Explore " +
    repo("KnowVera", "citation-based search") +
    ", " +
    repo("AgentGuard", "agent evaluation") +
    " or " +
    repo("threadopt-ai", "concurrent scheduling") +
    ". I’m open to working student roles, internships, thesis projects and research collaborations.",
  pic(
    "terminal",
    "Potsdam, Germany · Java, Python, TypeScript and C++ · Robotics intern and software engineering master’s student",
    "#experience",
  ),
  pic(
    "stats",
    d.repos.length +
      " public repositories, " +
      (a + b) +
      " authored pull requests, " +
      a +
      " merged, " +
      d.activity.filter((x) => x.type === "Reviewed PR").length +
      " reviewed, " +
      d.activity.filter((x) => x.type === "Issue").length +
      " issues",
    "#github-analytics",
  ),
  "## Featured projects",
  "<table>\n" +
    cards
      .map((c, i) => (i % 2 ? "" : "<tr>") + c + (i % 2 ? "</tr>" : ""))
      .join("\n") +
    "\n</table>",
  "## AI engineering",
  "**Choose a specialization** to jump directly to relevant work.",
  "| Focus | Selected work |\n| --- | --- |\n" +
    roles
      .map(
        ([role, ...ids]) =>
          "| " +
          role +
          " | " +
          ids
            .map((i) =>
              typeof i === "number"
                ? repo(projects[i][0], projects[i][1])
                : i.startsWith("#")
                  ? link("ROS 2 and OpenAMRobot", i)
                  : repo(i, "Gait classification"),
            )
            .join(" · ") +
          " |",
      )
      .join("\n"),
  "## Robotics",
  "At BotShare.ai I work on navigation, motion planning, perception and robot interfaces. I configure Jazzy workspaces, build packages with Colcon and check installation and release compatibility.",
  "### Open source",
  pic(
    "robotics",
    "OpenAMRobot public contribution breakdown · authored, merged and reviewed pull requests",
    "#recent-activity",
  ),
  "Public OpenAMRobot examples include " +
    link("release diagnostics", open + "openamrobot-release/pull/14") +
    ", " +
    link("test coverage", open + "openamr-upperbody-sw/pull/167") +
    " and " +
    link("release documentation", open + "openamrobot-release/pull/15") +
    ". Browse " +
    repo("openamrobot-interfaces", "shared ROS interfaces") +
    " and " +
    repo("openamrobot-release", "release manifests") +
    ".",
  "## Experience",
  "**Sep 2026 – present · BotShare.ai**<br>\nRobotics Software Engineer Intern · Remote, Germany<br>\nROS 2 integration, build automation, compatibility testing and troubleshooting documentation.",
  details(
    "Dec 2023 – Mar 2024 · TechReza Ltd · Programming Intern",
    "Bengaluru, India · Built Java processing modules, designed and tested Spring Boot REST APIs, and optimized MySQL queries in a five-person Agile team.",
  ),
  details(
    "Sep – Oct 2021 · Internshala · Data Analyst Intern",
    "Bengaluru, India · Cleaned and validated over 10,000 records, explored data with Pandas and NumPy, and shared dashboards and predictive models with stakeholders.",
  ),
  "## Technology stack",
  details(
    "Explore nine areas and related repositories",
    stack
      .map(([area, tools, n]) => "- **" + repo(n, area) + "** · " + tools)
      .join("\n"),
  ),
  pic(
    "graph",
    "RAG connects to Knowvera, Java to ThreadOpt AI, ROS 2 to OpenAMRobot and CI to AgentGuard",
    "#architecture",
  ),
  "## Architecture",
  "Conceptual flows based on project documentation and my CV. Select a diagram to inspect the repository.",
  ...projects.map(([n, name, , , , flow], i) =>
    details(
      name + " · " + flow.split("|")[0] + " → " + flow.split("|").at(-1),
      pic("flow" + i, flow.replaceAll("|", " → "), user + "/" + n),
    ),
  ),
  "## Achievements",
  pic(
    "results",
    "Reported outcomes · about 30% processing gain, 10,000+ records analyzed, 29/32 correct statuses, 8/8 synthetic tests",
    user + "/ghost-data-deletion-audit#measured-results",
  ),
  "My CV reports about 30% better processing efficiency at TechReza, 10,000+ records analyzed at Internshala and about 40% better deployment efficiency for my FastAPI project. The " +
    repo("ghost-data-deletion-audit", "Ghost Data") +
    " evaluation used 32 public examples and eight synthetic tests. The local run covered 518 requests across 94 files without paid API fees. These are development results.",
  "## GitHub analytics",
  "Snapshot updated " +
    d.synced.slice(0, 16).replace("T", " ") +
    " UTC · " +
    d.followers +
    " followers · " +
    sum("stars") +
    " stars · " +
    sum("forks") +
    " forks · " +
    sum("releases") +
    " releases across public repositories, including forks.",
  pic(
    "calendar",
    d.days.slice(-364).filter((x) => x.level).length +
      " active days across 52 weeks",
    user + "?tab=overview",
  ),
  "Each column covers seven consecutive days. The skyline sums GitHub intensity levels, which may include anonymized activity. Reviewed PRs count distinct other-authored threads.",
  details(
    "Language distribution · largest six by bytes",
    pic(
      "languages",
      "Language shares across public repositories",
      user + "?tab=repositories",
    ) +
      "\n\nGitHub language bytes include forks and notebooks. They measure code composition, not proficiency.",
  ),
  "### Recent activity",
  "Public threads by last update. Dates may reflect other participants’ activity.",
  [...d.activity]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map(
      (x) =>
        "- " +
        x.date.slice(0, 10) +
        " · " +
        x.type +
        " · " +
        link(x.url.split("/")[4] + " #" + x.url.split("/").at(-1), x.url),
    )
    .join("\n"),
  "Recent pushes · " +
    d.repos
      .filter((r) => r.name !== "KARTHIKEYAN124")
      .slice(0, 3)
      .map((r) => repo(r.name))
      .join(" · "),
  "## Project library",
  ...library.map(([n, title, body, tools]) =>
    details(title + " · " + tools, body + " " + repo(n, "View source →")),
  ),
  details(
    "Additional CV projects without verified public source",
    "Software defect prediction with SMOTE and five classifiers on GHPR · Experimental melanoma classification with approximately 90% reported accuracy · PHP and MySQL fleet management.",
  ),
  "## Education",
  "**M.Sc. Software Engineering** · University of Europe for Applied Sciences, Potsdam<br>\nMarch 2026 – expected February 2028 · English fluent · German A1, improving",
  details(
    "Certificates · CV-reported",
    "- IBM Data Science Foundations\n- Microsoft Power BI Fundamentals\n- Tableau Fundamentals\n- AWS S3 Fundamentals\n- Microsoft Azure Fundamentals\n\nCredential links are unavailable.",
  ),
  "## Engineering playground",
  demos +
    " · " +
    link("Portfolio projects", site + "#work") +
    " · [Architecture explorer](#architecture)",
  "## Contact",
  "I’m interested in distributed systems, secure AI evaluation and robotics platforms. " +
    link("Connect on LinkedIn", linkedin) +
    " · " +
    link("Visit my portfolio", site) +
    " · " +
    link("Browse GitHub", user),
  pic("footer", "Back to overview", "#about-me"),
]);
fs.writeFileSync("README.md", md + "\n");
