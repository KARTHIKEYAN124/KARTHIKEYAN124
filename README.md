# Karthikeyan Sathyamurthi

**Software Engineer · Backend Systems, Applied AI & Robotics**  
Potsdam, Germany · [Interactive portfolio](https://karthikeyan124.github.io/KARTHIKEYAN124/) · [LinkedIn](https://www.linkedin.com/in/karthikeyan-s-40b769217/)

I build Java and Python services and develop tools for testing AI agents. At BotShare.ai, I integrate ROS 2 software for OpenAMRobot and test whether its components work together across releases.

**Open to working student roles (up to 20 hours/week) and master’s thesis projects with companies in Germany.**

[AI evaluation](#agentguard) · [Java concurrency](#threadopt-ai) · [Document AI](#knowvera) · [Robotics experience](#experience) · [Education](#education--languages)

## Selected projects

### AgentGuard

**Can we ship the next agent version?** I built a CI/CD check that compares quality, latency and estimated cost across agent versions.

[Explore the demo](https://agentguard-production-2392.up.railway.app/) · [View code](https://github.com/KARTHIKEYAN124/AgentGuard) · Python, FastAPI, React, Docker

<details>
<summary><strong>See how a release gets blocked</strong></summary>

1. Run the current customer support agent against a fixed set of test cases and save the results.
2. Run the candidate on the same cases and compare its results with the baseline.
3. If a metric crosses its configured limit, the check fails. Inspect the execution traces to see where the versions diverged.

[Try the comparison from the command line](https://github.com/KARTHIKEYAN124/AgentGuard#ci-deployment-gate)

</details>

### ThreadOpt AI

**What happens when short tasks queue behind long ones?** I built a Java thread pool with a live dashboard to compare scheduling strategies.

[Run locally](https://github.com/KARTHIKEYAN124/threadopt-ai#run-locally) · [View code](https://github.com/KARTHIKEYAN124/threadopt-ai) · Java 21, Spring Boot, scikit-learn, TypeScript

<details>
<summary><strong>Try a scheduling experiment</strong></summary>

Run the same mixed workload with a fixed worker count and random seed. Switch from first-in, first-out to shortest-job-first scheduling. Compare throughput and 95th-percentile latency to see how the change affects the slowest tasks.

The queue increases the priority of waiting tasks over time so long jobs still get a turn.

[Reproduce the benchmarks](https://github.com/KARTHIKEYAN124/threadopt-ai#reproduce-benchmarks-and-train)

</details>

### Knowvera

**Where did the answer come from?** I built a document workspace that lets readers check AI-generated answers against the original pages.

[Try the app](https://knowvera-seven.vercel.app/) · [View code](https://github.com/KARTHIKEYAN124/KnowVera) · Next.js, TypeScript, Supabase, pgvector, Gemini

<details>
<summary><strong>Follow a PDF from upload to citation</strong></summary>

1. The workspace stores the PDF privately and splits its text into passages that retain page references.
2. The system converts passages into embeddings and uses pgvector to find relevant text for a question.
3. Gemini generates an answer with citations so the reader can check the source. PostgreSQL row-level security restricts access to workspace data.

[Explore document workflows](https://github.com/KARTHIKEYAN124/KnowVera#implemented-workflows)

</details>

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

[Back to top](#karthikeyan-sathyamurthi) · [More projects](https://karthikeyan124.github.io/KARTHIKEYAN124/#work) · [Connect on LinkedIn](https://www.linkedin.com/in/karthikeyan-s-40b769217/)
