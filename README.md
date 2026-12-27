<a name="top"></a>
<a href="https://karthikeyan124.github.io/KARTHIKEYAN124/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/hero.svg"><img width="100%" src="assets/hero-light.svg" alt="Karthikeyan Sathyamurthi · Software Engineer · Applied AI, Backend and Robotics"></picture></a>

<table><tr><th width="20%"><a href="https://karthikeyan124.github.io/KARTHIKEYAN124/"><strong>Portfolio ↗</strong></a></th><th width="20%"><a href="https://www.linkedin.com/in/karthikeyan-s-40b769217/"><strong>LinkedIn ↗</strong></a></th><th width="20%"><a href="#selected-projects"><strong>Projects</strong></a></th><th width="20%"><a href="#experience"><strong>Experience</strong></a></th><th width="20%"><a href="#education--languages"><strong>Education</strong></a></th></tr></table>

I build Java and Python services and develop tools for testing AI agents. At BotShare.ai, I integrate ROS 2 software for OpenAMRobot and test whether its components work together across releases.

> **Potsdam, Germany** · Available for **working student roles (up to 20 h/week)** and **master’s thesis projects** with companies in Germany.

## Selected projects

<table>
<tr><td width="100%">

`01 / AI EVALUATION`

### [AgentGuard](https://github.com/KARTHIKEYAN124/AgentGuard)

**Can we ship the next agent version?** I built a CI/CD check that compares quality, latency and estimated cost across agent versions.

`Python`  `FastAPI`  `React`  `Docker`

<a href="https://agentguard-production-2392.up.railway.app/"><strong>Explore the demo ↗</strong></a> &nbsp; · &nbsp; <a href="https://github.com/KARTHIKEYAN124/AgentGuard"><strong>View code ↗</strong></a>

<details>
<summary><strong>See how a release gets blocked</strong></summary>

1. Run the current customer support agent against a fixed set of test cases and save the results.
2. Run the candidate on the same cases and compare its results with the baseline.
3. If a metric crosses its configured limit, the check fails. Inspect the execution traces to see where the versions diverged.

[Try the comparison from the command line](https://github.com/KARTHIKEYAN124/AgentGuard#ci-deployment-gate)

</details>

</td></tr>
</table>

<table>
<tr><td width="100%">

`02 / JAVA CONCURRENCY`

### [ThreadOpt AI](https://github.com/KARTHIKEYAN124/threadopt-ai)

**What happens when short tasks queue behind long ones?** I built a Java thread pool with a live dashboard to compare scheduling strategies.

`Java 21`  `Spring Boot`  `scikit-learn`  `TypeScript`

<a href="https://github.com/KARTHIKEYAN124/threadopt-ai#run-locally"><strong>Run locally ↗</strong></a> &nbsp; · &nbsp; <a href="https://github.com/KARTHIKEYAN124/threadopt-ai"><strong>View code ↗</strong></a>

<details>
<summary><strong>Try a scheduling experiment</strong></summary>

Run the same mixed workload with a fixed worker count and random seed. Switch from first-in, first-out to shortest-job-first scheduling. Compare throughput and 95th-percentile latency to see how the change affects the slowest tasks.

The queue increases the priority of waiting tasks over time so long jobs still get a turn.

[Reproduce the benchmarks](https://github.com/KARTHIKEYAN124/threadopt-ai#reproduce-benchmarks-and-train)

</details>

</td></tr>
</table>

<table>
<tr><td width="100%">

`03 / DOCUMENT AI`

### [Knowvera](https://github.com/KARTHIKEYAN124/KnowVera)

**Where did the answer come from?** I built a document workspace that lets readers check AI-generated answers against the original pages.

`Next.js`  `TypeScript`  `Supabase`  `pgvector`  `Gemini`

<a href="https://knowvera-seven.vercel.app/"><strong>Try the app ↗</strong></a> &nbsp; · &nbsp; <a href="https://github.com/KARTHIKEYAN124/KnowVera"><strong>View code ↗</strong></a>

<details>
<summary><strong>Follow a PDF from upload to citation</strong></summary>

1. The workspace stores the PDF privately and splits its text into passages that retain page references.
2. The system converts passages into embeddings and uses pgvector to find relevant text for a question.
3. Gemini generates an answer with citations so the reader can check the source. PostgreSQL row-level security restricts access to workspace data.

[Explore document workflows](https://github.com/KARTHIKEYAN124/KnowVera#implemented-workflows)

</details>

</td></tr>
</table>

## Experience

**BotShare.ai · Robotics Software Engineer Intern**  
September 2026 – present

- Integrate ROS 2 Jazzy packages and test compatibility across OpenAMRobot repositories.
- Automate build checks and document how to diagnose installation and release failures.
- Selected contributions include [release diagnostics](https://github.com/openAMRobot/openamrobot-release/pull/14), [upper-body software tests](https://github.com/openAMRobot/openamr-upperbody-sw/pull/167) and [release documentation](https://github.com/openAMRobot/openamrobot-release/pull/15).

**TechReza Ltd. · Programming Intern**  
December 2023 – March 2024

Built Java processing modules, designed and tested REST APIs with Spring Boot, and optimized MySQL queries.

**Internshala · Data Analyst Intern**  
September – October 2021

Cleaned and validated more than 10,000 records using Pandas and NumPy, then presented findings to stakeholders through dashboards.

## Education & languages

**M.Sc. Software Engineering** · University of Europe for Applied Sciences, Potsdam  
March 2026 – expected February 2028

English (fluent) · German (A1, currently learning)

[Back to top](#top) · [More projects](https://karthikeyan124.github.io/KARTHIKEYAN124/#work) · [Connect on LinkedIn](https://www.linkedin.com/in/karthikeyan-s-40b769217/)
