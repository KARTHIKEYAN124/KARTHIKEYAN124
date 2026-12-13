import fs from "node:fs";
import { projects } from "./catalog.mjs";
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const each = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
export function draw(d, light) {
  const [bg, ink, muted, line, blue, purple, green] = light
    ? [
        "#f5f9ff",
        "#10213a",
        "#415775",
        "#ccdaeb",
        "#00679c",
        "#6742bf",
        "#007759",
      ]
    : [
        "#0b1220",
        "#f8fafc",
        "#acbdd5",
        "#26364f",
        "#59d5ff",
        "#b29aff",
        "#55e4b7",
      ];
  const t = (x, y, s, size = 20, color = ink, weight = 500, extra = "") =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" font-size="' +
    size +
    '" fill="' +
    color +
    '" font-weight="' +
    weight +
    '" ' +
    extra +
    ">" +
    esc(s) +
    "</text>";
  const path = (a, c = line, w = 2, extra = "") =>
    '<path d="' +
    a +
    '" fill="none" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" ' +
    extra +
    "/>";
  const dot = (x, y, c, r = 5) =>
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const pulse = (a) =>
    path(a, blue, 3, 'stroke-dasharray="14 256" class="pulse"');
  function svg(name, h, body, w = 960) {
    fs.writeFileSync(
      "assets/" + name + (light ? "-light" : "") + ".svg",
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Arial, sans-serif"><style>@keyframes flow{to{stroke-dashoffset:-270}}@keyframes reveal{0%,100%{opacity:.92}50%{opacity:1}}@media(prefers-reduced-motion:no-preference){.pulse{animation:flow 6s linear infinite}.glow{animation:reveal 4s ease-in-out infinite}}</style><defs><linearGradient id="wash" x2="1" y2=".3"><stop stop-color="${bg}"/><stop offset="1" stop-color="${light ? "#e8edff" : "#171c39"}"/></linearGradient><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${muted}" opacity=".28"/></pattern></defs><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="20" fill="url(#wash)" stroke="${line}"/>${body}</svg>`,
    );
  }
  const slogans = [
    "Building Intelligent Systems",
    "Engineering Scalable Backends",
    "Developing Agentic AI Applications",
    "Engineering Robotics Software",
    "Designing Secure Systems",
    "Automating Complex Workflows",
    "Contributing to Open Source",
  ];
  const network = each(5, (i) => {
    let y = 56 + i * 47,
      a =
        "M604 " +
        y +
        "h62l38 " +
        (i % 2 ? 25 : -25) +
        "h165l35 " +
        (i % 2 ? -23 : 23) +
        "h48";
    return path(a, line) + pulse(a) + dot(666, y, i % 2 ? blue : purple, 4);
  });
  const layers = each(4, (i) => {
    let y = 55 + i * 32,
      c = i % 2 ? purple : blue;
    return (
      '<g transform="translate(785 ' +
      y +
      ')"><path d="M0 0 L95 49 0 98 -95 49Z" fill="' +
      bg +
      '" stroke="' +
      c +
      '" stroke-width="2"/>' +
      each(5, (j) =>
        path(
          "M" + (-72 + j * 15) + " " + (49 + j * 8) + "l72 -37",
          c,
          1,
          'opacity=".5"',
        ),
      ) +
      dot(0, 98, c) +
      "</g>"
    );
  });
  svg(
    "hero",
    300,
    '<rect x="580" width="370" height="290" fill="url(#grid)"/>' +
      network +
      layers +
      t(
        40,
        47,
        "01   /   ENGINEERING PORTFOLIO",
        16,
        blue,
        700,
        'letter-spacing="3"',
      ) +
      t(38, 113, "KARTHIKEYAN", 55, ink, 800) +
      t(38, 169, "SATHYAMURTHI", 55, ink, 800) +
      t(
        41,
        214,
        "Software Engineer · Applied AI · Backend · Robotics",
        22,
        muted,
      ) +
      t(41, 264, "›_", 25, green, 700) +
      slogans
        .map(
          (s, i) =>
            '<g opacity="' +
            (i ? 0 : 1) +
            '">' +
            t(82, 264, s, 21, blue, 600) +
            '<animate attributeName="opacity" values="' +
            each(8, (j) => (j ? ";" : "") + (j % 7 === i ? 1 : 0)) +
            '" calcMode="discrete" dur="35s" repeatCount="indefinite"/></g>',
        )
        .join(""),
  );
  svg(
    "terminal",
    148,
    dot(30, 28, purple) +
      dot(48, 28, blue) +
      dot(66, 28, green) +
      t(
        89,
        34,
        "developer@potsdam   /   whoami",
        18,
        muted,
        500,
        'font-family="monospace"',
      ) +
      t(28, 78, "Java   /   Python   /   TypeScript   /   C++", 25, ink, 700) +
      t(28, 119, "Building ROS 2 integrations at BotShare.ai", 21, blue) +
      t(716, 77, "M.Sc. in progress", 21) +
      t(716, 118, "Open to work  ▍", 21, green, 600, 'class="glow"'),
  );
  function strip(name, stats) {
    const w = 960 / stats.length;
    svg(
      name,
      124,
      stats
        .map(
          ([n, s], i) =>
            (i ? path("M" + i * w + " 25v74") : "") +
            t(
              i * w + w / 2,
              58,
              n,
              34,
              [blue, purple, green, ink][i % 4],
              700,
              'text-anchor="middle" class="glow"',
            ) +
            t(i * w + w / 2, 93, s, 18, muted, 500, 'text-anchor="middle"'),
        )
        .join(""),
    );
  }
  let count = (k) => d.activity.filter((a) => a.type === k).length,
    robot = d.activity.filter((a) => a.url.includes("/openAMRobot/"));
  strip("stats", [
    [d.repos.length, "Public repos"],
    [count("PR") + count("Merged PR"), "Authored PRs"],
    [count("Merged PR"), "Merged PRs"],
    [count("Reviewed PR"), "PRs reviewed"],
    [count("Issue"), "Issues opened"],
  ]);
  strip("robotics", [
    [
      robot.filter((a) => a.type.endsWith("PR") && a.type !== "Reviewed PR")
        .length,
      "OpenAMRobot PRs",
    ],
    [robot.filter((a) => a.type === "Merged PR").length, "Merged"],
    [
      robot.filter((a) => a.type === "Reviewed PR").length,
      "Other PRs reviewed",
    ],
  ]);
  strip("results", [
    ["≈30%", "Processing gain"],
    ["10,000+", "Records analyzed"],
    ["29 / 32", "Audit verdicts"],
    ["8 / 8", "Synthetic tests"],
  ]);
  projects.forEach(([repo, name, tag, problem, stack, flow], i) => {
    const r = d.repos.find((a) => a.name === repo),
      c = [blue, purple, green][i % 3];
    svg(
      "project" + i,
      210,
      t(
        22,
        34,
        "0" + (i + 1) + "   /   " + tag.toUpperCase(),
        15,
        c,
        700,
        'letter-spacing="1"',
      ) +
        path("M400 40l18 -18m-14 0h14v14", c, 2) +
        t(21, 83, name, 32, ink, 700) +
        t(22, 118, problem, 20, ink) +
        t(22, 152, stack, 17, muted) +
        path("M22 168H416") +
        t(
          22,
          193,
          (r.archived ? "Archived" : "Public") +
            "   ·   Pushed " +
            r.date.slice(0, 10) +
            "   ·   " +
            r.stars +
            " stars",
          16,
          c,
        ),
      440,
    );
    const steps = flow.split("|"),
      w = 880 / (steps.length / 2);
    svg(
      "flow" + i,
      199,
      t(32, 38, name + "   /   Conceptual flow", 22, ink, 700) +
        steps
          .map((s, j) => {
            let x = 40 + (j % (steps.length / 2)) * w,
              y = j < steps.length / 2 ? 82 : 153;
            return (
              path("M" + x + " " + y + "h" + (w - 18)) +
              pulse("M" + x + " " + y + "h" + (w - 18)) +
              dot(x, y, j % 2 ? purple : blue) +
              t(x, y + 30, j + 1 + "  " + s, 20)
            );
          })
          .join(""),
    );
  });
  const days = d.days.slice(-364);
  svg(
    "calendar",
    264,
    t(
      30,
      38,
      days.filter((a) => a.level).length +
        " active days   /   " +
        days[0].date +
        " to " +
        days.at(-1).date,
      22,
      ink,
      650,
    ) +
      each(52, (i) => {
        let week = days.slice(i * 7, i * 7 + 7),
          h = week.reduce((s, a) => s + a.level, 0) * 2;
        return (
          '<rect x="' +
          (37 + i * 17) +
          '" y="' +
          (111 - h) +
          '" width="13" height="' +
          h +
          '" fill="' +
          purple +
          '" opacity=".8"/>' +
          week
            .map(
              (a, j) =>
                '<rect x="' +
                (37 + i * 17) +
                '" y="' +
                (120 + 17 * j) +
                '" width="14" height="14" rx="3" fill="' +
                [line, "#31749b", "#298ecd", "#26bdeb", green][a.level] +
                '"><title>' +
                a.date +
                " · " +
                a.level +
                "</title></rect>",
            )
            .join("")
        );
      }) +
      pulse("M36 249H919"),
  );
  const bytes = {};
  for (const r of d.repos)
    for (const [k, v] of Object.entries(r.langs))
      bytes[k] = (bytes[k] || 0) + v;
  const total = Object.values(bytes).reduce((a, b) => a + b);
  svg(
    "languages",
    300,
    Object.entries(bytes)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([k, v], i) => {
        let y = 36 + i * 45;
        return (
          t(26, y, k, 19) +
          path("M255 " + (y - 6) + "h560", line, 13) +
          path(
            "M255 " + (y - 6) + "h" + (560 * v) / total,
            i % 2 ? purple : blue,
            13,
          ) +
          t(842, y, ((100 * v) / total).toFixed(1) + "%", 19)
        );
      })
      .join(""),
  );
  svg(
    "graph",
    250,
    ["RAG", "Java", "ROS 2", "CI/CD"]
      .map((s, i) => {
        const x = i % 2 ? 692 : 34,
          y = i < 2 ? 62 : 181,
          a = "M480 125L" + (x + 112) + " " + y;
        return (
          path(a) +
          pulse(a) +
          '<rect x="' +
          x +
          '" y="' +
          (y - 37) +
          '" width="232" height="79" rx="14" fill="' +
          bg +
          '" stroke="' +
          line +
          '"/>' +
          t(x + 18, y - 5, s, 20, blue, 700) +
          t(
            x + 18,
            y + 23,
            ["Knowvera", "ThreadOpt AI", "OpenAMRobot", "AgentGuard"][i],
            19,
          )
        );
      })
      .join("") +
      '<rect x="361" y="92" width="238" height="66" rx="32" fill="' +
      bg +
      '" stroke="' +
      purple +
      '"/>' +
      t(404, 132, "Engineering", 26, ink, 700),
  );
  svg(
    "footer",
    74,
    path("M25 37H335M625 37H930") +
      pulse("M25 37H335M625 37H930") +
      t(368, 45, "BACK TO OVERVIEW  ↑", 20, blue, 700),
  );
}
