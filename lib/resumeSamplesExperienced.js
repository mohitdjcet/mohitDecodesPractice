function makeExpSample({
  id,
  roleTag,
  yoe,
  recommendedTemplate,
  recommendedAccent,
  personal,
  experience,
  projects,
  skills,
  education,
  achievements,
}) {
  return {
    id,
    category: "experienced",
    isFree: false,
    roleTag,
    yoe,
    recommendedTemplate,
    recommendedAccent,
    resume: {
      personal,
      experience,
      projects,
      skills,
      education,
      achievements,
    },
  };
}

export const EXPERIENCED_RESUME_SAMPLES = [
  makeExpSample({
    id: "exp-01",
    roleTag: "Senior Full-Stack + GenAI",
    yoe: "5 YOE",
    recommendedTemplate: "novo-tech",
    recommendedAccent: "teal",
    personal: {
      fullName: "Vikramaditya Rao",
      headline: "Senior Full-Stack Engineer · Next.js, TypeScript, Node.js & GenAI",
      email: "vikram.rao@example.com",
      phone: "+91 98451 10001",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/vikram-rao-sde",
      github: "github.com/vikram-fs",
      website: "vikramrao.dev",
      summary:
        "Senior Full-Stack Engineer with 5+ years delivering multi-tenant Next.js SaaS platforms and streaming RAG assistants. Scaled edge APIs handling 18K RPM at 99.98% uptime and mentored 6 engineers.",
    },
    experience: [
      {
        id: "e01-1",
        company: "Razorpay Billing Cloud",
        role: "Senior Software Engineer",
        location: "Bengaluru",
        period: "Mar 2024 – Present",
        tech: "Next.js 16 · TypeScript · Node.js · PostgreSQL · pgvector",
        bullets:
          "Architected streaming AI invoice dispute assistant resolving 44% of merchant tickets autonomously with citation checks.\nOptimized dashboard SSR + Cloudflare edge caching reducing p95 TTFB from 480ms to 85ms.\nLed TypeScript strict migration across 140K LOC cutting runtime null-deref Sentry errors by 63%.",
      },
      {
        id: "e01-2",
        company: "Postman Workspace Team",
        role: "Software Engineer II",
        location: "Bengaluru",
        period: "Jul 2021 – Feb 2024",
        tech: "React · Node.js · Redis · WebSockets",
        bullets:
          "Built collaborative workspace diff viewer supporting 100K+ team API collections without UI lag.\nEngineered Redis Pub/Sub presence sync serving 55K concurrent editing sessions reliably.",
      },
    ],
    projects: [
      {
        id: "ep01-1",
        title: "OpenSpec Diff Studio",
        liveUrl: "openspec.dev",
        repoUrl: "github.com/vikram-fs/openspec",
        period: "2026",
        tech: "Next.js · Tree-sitter · Workers",
        bullets:
          "Open-source OpenAPI breaking-change visualizer earning 1.4K+ GitHub stars.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Python, SQL",
      frameworks: "React 19, Next.js 16, Node.js, Fastify, Tailwind CSS, Vercel AI SDK",
      databases: "PostgreSQL + pgvector, Redis, ClickHouse, Supabase",
      tools: "Docker, Playwright, Cloudflare Workers, GitHub Actions, OpenTelemetry",
    },
    education: [
      {
        id: "ee01-1",
        degree: "B.Tech Computer Science",
        school: "NIT Surathkal (NITK)",
        location: "Mangaluru",
        period: "2017 – 2021",
        score: "CGPA: 8.9 / 10",
      },
    ],
    achievements: [
      {
        id: "ea01-1",
        title: "Star Performer Award · FY2025",
        date: "2025",
        detail: "Recognized for halving merchant onboarding setup time across checkout SDKs.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-02",
    roleTag: "Distributed Systems SDE-2 (Go)",
    yoe: "4 YOE",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "slate",
    personal: {
      fullName: "Nikhilesh Kulkarni",
      headline: "Backend Distributed Systems Engineer · Go, Kafka, gRPC & Postgres",
      email: "nikhilesh.go@example.com",
      phone: "+91 98201 10002",
      location: "Pune, India",
      linkedin: "linkedin.com/in/nikhilesh-go",
      github: "github.com/nikhilesh-sys",
      website: "nikhilesh.systems",
      summary:
        "Backend engineer with 4 years building high-throughput Go microservices, Kafka event pipelines, and fault-tolerant payment ledgers processing 25M+ daily events cleanly.",
    },
    experience: [
      {
        id: "e02-1",
        company: "PhonePe Switch Ledger",
        role: "Software Engineer II",
        location: "Pune · Hybrid",
        period: "Apr 2024 – Present",
        tech: "Go · Kafka · CockroachDB · gRPC · Prometheus",
        bullets:
          "Engineered idempotent outbox-pattern ledger workers sustaining 4,500 TPS with zero duplicate settlements.\nEliminated goroutine leak spikes during Kafka consumer rebalances cutting pod OOM restarts by 92%.\nBuilt automated chaos injection drill verifying multi-AZ failover under 8 seconds.",
      },
      {
        id: "e02-2",
        company: "Druva Cloud Backup",
        role: "Software Engineer I",
        location: "Pune",
        period: "Jul 2022 – Mar 2024",
        tech: "Go · AWS S3 · PostgreSQL · Docker",
        bullets:
          "Parallelized incremental S3 chunk deduplication cutting enterprise backup window duration by 37%.\nInstrumented OpenTelemetry trace context propagation across 9 backend gRPC services.",
      },
    ],
    projects: [
      {
        id: "ep02-1",
        title: "RaftKV — Consensus Toy Key-Value Engine",
        liveUrl: "github.com/nikhilesh-sys/raftkv",
        repoUrl: "github.com/nikhilesh-sys/raftkv",
        period: "2025",
        tech: "Go · gRPC · WAL Snapshots",
        bullets:
          "Implemented leader election, log compaction, and Jepsen-style partition chaos tests.",
      },
    ],
    skills: {
      languages: "Go (Golang), SQL, Python, C++",
      frameworks: "gRPC, Protobuf, Apache Kafka, Temporal",
      databases: "PostgreSQL, CockroachDB, Redis Cluster, ClickHouse",
      tools: "Kubernetes, Prometheus, Grafana, Terraform, Linux perf",
    },
    education: [
      {
        id: "ee02-1",
        degree: "B.E. Computer Engineering",
        school: "PICT Pune",
        location: "Pune",
        period: "2018 – 2022",
        score: "CGPA: 9.1 / 10",
      },
    ],
    achievements: [
      {
        id: "ea02-1",
        title: "CNCF CKA Certified Kubernetes Administrator",
        date: "2025",
        detail: "Managed stateful Kafka/Postgres workloads cleanly across multi-zone clusters.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-03",
    roleTag: "Staff Frontend Architect",
    yoe: "8 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "navy",
    personal: {
      fullName: "Meenakshi Iyer",
      headline: "Staff Frontend Engineer · Design Systems, Micro-Frontends & WebPerf",
      email: "meenakshi.ui@example.com",
      phone: "+91 98401 10003",
      location: "Chennai, India",
      linkedin: "linkedin.com/in/meenakshi-iyer-ui",
      github: "github.com/meenakshi-web",
      website: "meenakshiiyer.dev",
      summary:
        "Staff Frontend Architect with 8+ years leading Core Web Vitals turnarounds, enterprise React 19 design systems, and Module Federation platforms for 15M+ monthly shoppers.",
    },
    experience: [
      {
        id: "e03-1",
        company: "Swiggy Instamart Consumer Web",
        role: "Staff Frontend Engineer",
        location: "Bengaluru",
        period: "Jan 2023 – Present",
        tech: "React 19 · Next.js · TypeScript · Module Federation",
        bullets:
          "Led company-wide Core Web Vitals sprint lifting INP p75 from 290ms to 88ms and boosting checkout conversion +4.2%.\nArchitected zero-runtime-overhead OKLCH Design System shared across 14 autonomous frontend squads.\nReduced CI visual regression runtime by 60% using sharded Playwright component harnesses.",
      },
      {
        id: "e03-2",
        company: "Freshworks UI Platform",
        role: "Senior Frontend Engineer",
        location: "Chennai",
        period: "May 2019 – Dec 2022",
        tech: "React · Ember-to-React Migration · Storybook",
        bullets:
          "Migrated flagship CRM table grid safely via Strangler pattern serving 60K+ business orgs.\nMentored 12 engineers via weekly frontend architecture reviews and WCAG 2.2 accessibility audits.",
      },
    ],
    projects: [
      {
        id: "ep03-1",
        title: "VitalSurgeon Open CWV Reporter",
        liveUrl: "github.com/meenakshi-web/vitalsurgeon",
        repoUrl: "github.com/meenakshi-web/vitalsurgeon",
        period: "2026",
        tech: "Web Vitals API · Next.js · Preact",
        bullets:
          "Lightweight 1.8 KB RUM attribution library pinpointing hydration blocking scripts.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, CSS3/OKLCH, HTML5",
      frameworks: "React 19, Next.js, Vite, Tailwind CSS, Radix UI, Storybook",
      databases: "Edge KV, IndexedDB, GraphQL Cache (Relay/TanStack Query)",
      tools: "Playwright, Lighthouse CI, Webpack/Turbopack, Chrome Performance Profiler",
    },
    education: [
      {
        id: "ee03-1",
        degree: "B.E. Computer Science",
        school: "SSN College of Engineering",
        location: "Chennai",
        period: "2014 – 2018",
        score: "First Class with Distinction",
      },
    ],
    achievements: [
      {
        id: "ea03-1",
        title: "Speaker · ReactIndia Conference",
        date: "2025",
        detail: "Delivered talk on Taming INP & Long Tasks on Budget Android Devices.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-04",
    roleTag: "Applied AI & Agents Lead",
    yoe: "4.5 YOE",
    recommendedTemplate: "novo-tech",
    recommendedAccent: "violet",
    personal: {
      fullName: "Arpit Saxena",
      headline: "Senior AI / LLM Engineer · LangGraph Agents, Evals & MCP Servers",
      email: "arpit.ai@example.com",
      phone: "+91 98112 10004",
      location: "Gurugram, India",
      linkedin: "linkedin.com/in/arpit-saxena-ai",
      github: "github.com/arpit-agents",
      website: "arpitsaxena.ai",
      summary:
        "AI Systems Engineer with 4.5 years taking agentic RAG workflows from notebook prototypes to reliable production SaaS with strict faithfulness evals and sub-second streaming.",
    },
    experience: [
      {
        id: "e04-1",
        company: "Yellow.ai Autonomous Agents",
        role: "Senior AI Engineer",
        location: "Bengaluru",
        period: "Jun 2024 – Present",
        tech: "Python · LangGraph · Qdrant · MCP · Gemini/Claude",
        bullets:
          "Built multi-agent enterprise refund workflow with deterministic guardrails raising containment rate to 79%.\nSlashed LLM token spend by 52% by routing simple classification steps to distilled Flash-Lite models.\nDesigned 300-case CI eval harness catching prompt regressions before production deploys.",
      },
      {
        id: "e04-2",
        company: "Haptik NLP Platform",
        role: "Machine Learning Engineer",
        location: "Mumbai",
        period: "Aug 2021 – May 2024",
        tech: "PyTorch · FastAPI · Triton Inference · ElasticSearch",
        bullets:
          "Deployed multilingual Hinglish/Tamil voice ASR + intent router serving 40M+ monthly messages cleanly.\nIntegrated semantic caching hitting 31% cache-hit savings across high-frequency FAQs.",
      },
    ],
    projects: [
      {
        id: "ep04-1",
        title: "EvalBench — Multi-Model Prompt Regression Matrix",
        liveUrl: "evalbench.dev",
        repoUrl: "github.com/arpit-agents/evalbench",
        period: "2026",
        tech: "TypeScript · Next.js · OpenTelemetry",
        bullets:
          "Parallelized prompt comparison across Claude, Gemini, and GPT with Pareto latency/cost charts.",
      },
    ],
    skills: {
      languages: "Python, TypeScript, SQL",
      frameworks: "LangGraph, PydanticAI, FastAPI, Model Context Protocol (MCP), Next.js",
      databases: "PostgreSQL + pgvector, Qdrant, Redis Semantic Cache",
      tools: "LangSmith, Braintrust, vLLM, Docker, Triton",
    },
    education: [
      {
        id: "ee04-1",
        degree: "M.Tech Data Science & AI",
        school: "IIT Roorkee",
        location: "Roorkee",
        period: "2019 – 2021",
        score: "CGPA: 9.0 / 10",
      },
    ],
    achievements: [
      {
        id: "ea04-1",
        title: "Published Co-Author · EMNLP Industry Track",
        date: "2024",
        detail: "Paper on Cost-Aware Routing in Hinglish Customer Support Agents.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-05",
    roleTag: "Senior Java Microservices",
    yoe: "6 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "slate",
    personal: {
      fullName: "Rajeshwar Pandey",
      headline: "Lead Java Engineer · Java 21, Spring Boot 3, Kafka & AWS",
      email: "rajeshwar.j@example.com",
      phone: "+91 98205 10005",
      location: "Noida, India",
      linkedin: "linkedin.com/in/rajeshwar-java",
      github: "github.com/rajeshwar-jvm",
      website: "rajeshwarpandey.dev",
      summary:
        "Senior Java Architect with 6+ years engineering mission-critical insurance & payment settlement backends cleanly using Java 21 Virtual Threads, Spring Boot, and Apache Kafka.",
    },
    experience: [
      {
        id: "e05-1",
        company: "Paytm Lending Core",
        role: "Technical Lead – Java",
        location: "Noida",
        period: "Feb 2023 – Present",
        tech: "Java 21 · Spring Boot 3 · Kafka · MySQL · Redis",
        bullets:
          "Adopted Java 21 Virtual Threads in loan underwriting orchestrator doubling pod throughput at 40% lower RAM.\nDesigned Saga orchestrator handling partner bank timeouts cleanly with zero stranded disbursements.\nConducted 80+ LLD/HLD hiring interviews and standardized contract testing via WireMock.",
      },
      {
        id: "e05-2",
        company: "Airtel Digital Core",
        role: "Senior Software Engineer",
        location: "Gurugram",
        period: "Jun 2020 – Jan 2023",
        tech: "Java 17 · Spring Cloud · Cassandra · Elasticsearch",
        bullets:
          "Scaled telecom recharge catalog search under IPL flash bursts cleanly to 22K QPS via Redis Cluster.\nEliminated deadlock incidents on reconciliation batches using optimistic versioning.",
      },
    ],
    projects: [
      {
        id: "ep05-1",
        title: "Spring Virtual-Thread Rate Limiter Starter",
        liveUrl: "github.com/rajeshwar-jvm/vt-ratelimit",
        repoUrl: "github.com/rajeshwar-jvm/vt-ratelimit",
        period: "2025",
        tech: "Java 21 · Redis Lua · Bucket4j",
        bullets:
          "Zero-dependency annotation-based distributed token bucket filter published to Maven Central.",
      },
    ],
    skills: {
      languages: "Java 21, SQL, Kotlin (Basics)",
      frameworks: "Spring Boot 3, Spring Cloud, Hibernate/JPA, Apache Kafka, Resilience4j",
      databases: "PostgreSQL, MySQL, Redis, Elasticsearch",
      tools: "Docker, Kubernetes, Maven, JMeter, SonarQube, New Relic",
    },
    education: [
      {
        id: "ee05-1",
        degree: "B.Tech Computer Science",
        school: "HBTU Kanpur",
        location: "Kanpur",
        period: "2016 – 2020",
        score: "CGPA: 8.6 / 10",
      },
    ],
    achievements: [
      {
        id: "ea05-1",
        title: "Paytm Engineering Excellence Award",
        date: "2025",
        detail: "Delivered 99.995% availability across Q4 festive EMI peak.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-06",
    roleTag: "Engineering Manager (FinTech)",
    yoe: "10+ YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "navy",
    personal: {
      fullName: "Mohit Sharma",
      headline: "Engineering Manager · High-Scale Web/FinTech, AI Adoption & Squads",
      email: "mohit.em@example.com",
      phone: "+91 98110 10006",
      location: "Noida, India",
      linkedin: "linkedin.com/in/mohit-em-lead",
      github: "github.com/mohit-arch",
      website: "mohitsharma.tech",
      summary:
        "Hands-on Engineering Manager with 10+ years scaling consumer payment platforms and leading 24+ engineers across 3 squads. Drove 99.99% uptime, 35% faster sprint delivery via AI workflows, and strong mentorship culture.",
    },
    experience: [
      {
        id: "e06-1",
        company: "Paytm Consumer Commerce",
        role: "Engineering Manager",
        location: "Noida · Hybrid",
        period: "Apr 2022 – Present",
        tech: "Next.js · React · Node.js · Java · AI Workflows",
        bullets:
          "Managed 3 cross-functional squads (24 engineers) powering high-traffic ticketing & merchant checkout flows.\nIntroduced AI PR-review automation and Cursor engineering playbooks boosting deployment frequency by 38%.\nPartnered with Product & InfoSec to cut critical severity incident MTTR from 52 mins to 14 mins.",
      },
      {
        id: "e06-2",
        company: "HCLTech Engineering Services",
        role: "Technical Lead / Corporate Trainer",
        location: "Noida",
        period: "Jul 2016 – Mar 2022",
        tech: "Angular · React · Node.js · Micro-Frontends",
        bullets:
          "Led banking digital modernization for Fortune 500 European clients across 15+ production releases.\nTrained 400+ campus & lateral engineers on full-stack JS, system design, and production quality.",
      },
    ],
    projects: [
      {
        id: "ep06-1",
        title: "Full-Stack + GenAI Cohort Platform",
        liveUrl: "practice.mohitdecodes.in",
        repoUrl: "github.com/mohit-arch/cohort-lab",
        period: "2026",
        tech: "Next.js 16 · Cloudflare Workers · Supabase",
        bullets:
          "Built 5,100+ interactive developer challenge hub and browser sandbox scaling below $5/mo infra.",
      },
    ],
    skills: {
      languages: "JavaScript, TypeScript, Java, SQL",
      frameworks: "React, Next.js, Node.js, Spring Boot, AI Agent Tooling",
      databases: "PostgreSQL, Redis, MongoDB, Supabase",
      tools: "Engineering Strategy, OKRs, HLD/LLD Reviews, Datadog, Cloudflare",
    },
    education: [
      {
        id: "ee06-1",
        degree: "B.Tech Computer Science & Engineering",
        school: "UPTU / AKTU Lucknow",
        location: "Lucknow",
        period: "2012 – 2016",
        score: "First Class Honours",
      },
    ],
    achievements: [
      {
        id: "ea06-1",
        title: "Mentored 1,500+ Engineers Into Product Companies",
        date: "2026",
        detail: "Guided students and working devs across MERN, Next.js, DSA, and System Design.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-07",
    roleTag: "Technical Lead & Trainer",
    yoe: "12 YOE",
    recommendedTemplate: "novo-tech",
    recommendedAccent: "teal",
    personal: {
      fullName: "Sandeep Deshpande",
      headline: "Principal Architect & Corporate Tech Trainer · Enterprise JS & Cloud",
      email: "sandeep.lead@example.com",
      phone: "+91 98221 10007",
      location: "Pune, India",
      linkedin: "linkedin.com/in/sandeep-architect",
      github: "github.com/sandeep-tech",
      website: "sandeepdeshpande.in",
      summary:
        "12-year Technical Lead & Enterprise Trainer specializing in Angular/React migrations, Node.js edge architectures, and upskilling global Fortune 500 engineering cohorts cleanly.",
    },
    experience: [
      {
        id: "e07-1",
        company: "Enterprise Cloud Advisory",
        role: "Principal Frontend Architect & Corporate Trainer",
        location: "Pune · Remote",
        period: "Aug 2021 – Present",
        tech: "Next.js · Angular 19 · Node.js · Azure/AWS",
        bullets:
          "Architected micro-frontend governance framework saving ₹1.8 Cr/year in redundant vendor tooling.\nDelivered 45+ hands-on corporate bootcamps across India/APAC boosting internal team velocity by 30%.",
      },
      {
        id: "e07-2",
        company: "Persistent Systems",
        role: "Technical Lead",
        location: "Pune",
        period: "Jun 2014 – Jul 2021",
        tech: "TypeScript · Java · Docker · SQL",
        bullets:
          "Designed multi-region healthcare scheduling SaaS compliant with HIPAA audit encryption standards.",
      },
    ],
    projects: [
      {
        id: "ep07-1",
        title: "ModShift Legacy-to-React Pattern Catalog",
        liveUrl: "github.com/sandeep-tech/modshift",
        repoUrl: "github.com/sandeep-tech/modshift",
        period: "2025",
        tech: "TypeScript · Babel AST · Vitest",
        bullets:
          "Published open-source characterization test templates adopted by 12 enterprise migration squads.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Java, SQL",
      frameworks: "React, Next.js, Angular, Node.js, RxJS",
      databases: "PostgreSQL, MongoDB, CosmosDB",
      tools: "Nx Monorepo, Docker, Azure DevOps, Architecture Workshops",
    },
    education: [
      {
        id: "ee07-1",
        degree: "M.E. Computer Engineering",
        school: "Pune University (SPPU)",
        location: "Pune",
        period: "2012 – 2014",
        score: "Distinction",
      },
    ],
    achievements: [
      {
        id: "ea07-1",
        title: "4.92 / 5.0 Corporate Training CSAT Across 600+ Engineers",
        date: "2025",
        detail: "Recognized top mentor for live architecture refactoring sessions.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-08",
    roleTag: "Next.js & Edge Computing",
    yoe: "4 YOE",
    recommendedTemplate: "modern-indigo",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Kriti Agarwal",
      headline: "Senior Next.js & Edge Platform Engineer · Cloudflare Workers & D1",
      email: "kriti.edge@example.com",
      phone: "+91 98181 10008",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/kriti-edge",
      github: "github.com/kriti-workers",
      website: "kritiagarwal.dev",
      summary:
        "Full-Stack Edge Engineer building sub-50ms Next.js App Router sites, Cloudflare Durable Objects stateful coordinators, and zero-cold-start WebAssembly runtimes.",
    },
    experience: [
      {
        id: "e08-1",
        company: "ScaleFast Edge SaaS",
        role: "Senior Edge Engineer",
        location: "Remote",
        period: "May 2024 – Present",
        tech: "Next.js 16 · Cloudflare Workers · D1 · R2 · Durable Objects",
        bullets:
          "Eliminated AWS NAT/ECS baseline burn cutting infrastructure cost from $2,100/mo to $45/mo on Workers + R2.\nBuilt signed R2 private PDF streaming handler preventing link-sharing leaks cleanly.",
      },
      {
        id: "e08-2",
        company: "Smallcase Consumer Web",
        role: "Software Engineer",
        location: "Bengaluru",
        period: "Jul 2022 – Apr 2024",
        tech: "Next.js · TypeScript · Tailwind · ISR",
        bullets:
          "Scaled SEO programmatic stock-basket pages to 120K+ organic monthly visits via incremental caching.",
      },
    ],
    projects: [
      {
        id: "ep08-1",
        title: "ChaosMock Edge OpenAPI Emulator",
        liveUrl: "chaosmock.workers.dev",
        repoUrl: "github.com/kriti-workers/chaosmock",
        period: "2026",
        tech: "Cloudflare Workers · KV · OpenAPI",
        bullets:
          "Zero-latency programmable fault proxy simulating 429 bursts and mobile jitter cleanly.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, SQL, Rust (WASM Basics)",
      frameworks: "Next.js 16, Hono, React 19, Tailwind CSS",
      databases: "Cloudflare D1, KV, R2, Supabase Postgres",
      tools: "Wrangler CLI, Cloudflare Pages, Lighthouse, GitHub Actions",
    },
    education: [
      {
        id: "ee08-1",
        degree: "B.Tech IT",
        school: "IIIT Allahabad",
        location: "Prayagraj",
        period: "2018 – 2022",
        score: "CGPA: 8.8 / 10",
      },
    ],
    achievements: [
      {
        id: "ea08-1",
        title: "Cloudflare Developer Challenge Top Pick",
        date: "2025",
        detail: "Recognized for stateful multiplayer whiteboard using Durable Objects.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-09",
    roleTag: "Python FastAPI & MLOps",
    yoe: "5 YOE",
    recommendedTemplate: "minimal-academic",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Gaurav Mishra",
      headline: "Senior Python & MLOps Engineer · FastAPI, Ray, vLLM & Airflow",
      email: "gaurav.mlops@example.com",
      phone: "+91 98391 10009",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/gaurav-mlops",
      github: "github.com/gaurav-ray",
      website: "gauravmishra.ml",
      summary:
        "Senior MLOps Engineer with 5 years scaling GPU inference clusters (vLLM/Triton), reproducible Airflow/Dagster feature pipelines, and resilient FastAPI prediction APIs.",
    },
    experience: [
      {
        id: "e09-1",
        company: "Meesho Data Platform",
        role: "Senior MLOps Engineer",
        location: "Bengaluru",
        period: "Feb 2023 – Present",
        tech: "Python · FastAPI · vLLM · Kubernetes · Feast",
        bullets:
          "Consolidated fragmented PyTorch containers onto PagedAttention vLLM cluster saving 48% A10G GPU spend.\nAutomated shadow-model canary rollouts tracking prediction drift before 100% traffic cutover.",
      },
      {
        id: "e09-2",
        company: "Fractal Analytics",
        role: "Data & ML Engineer",
        location: "Mumbai",
        period: "Jul 2021 – Jan 2023",
        tech: "Python · Airflow · Docker · Snowflake",
        bullets:
          "Engineered daily demand-forecasting DAGs processing 20M retail SKUs cleanly under 45 minutes.",
      },
    ],
    projects: [
      {
        id: "ep09-1",
        title: "GPUWatch Autoscale Operator",
        liveUrl: "github.com/gaurav-ray/gpuwatch",
        repoUrl: "github.com/gaurav-ray/gpuwatch",
        period: "2025",
        tech: "Python · Prometheus · KEDA",
        bullets:
          "KEDA scaler tuning inference replicas by active KV-cache utilization instead of naive CPU metrics.",
      },
    ],
    skills: {
      languages: "Python, SQL, Bash, Go (Basics)",
      frameworks: "FastAPI, vLLM, Triton, Dagster, Airflow, Pytest",
      databases: "PostgreSQL, Redis, Snowflake, Parquet / S3",
      tools: "Kubernetes, Helm, Prometheus, MLflow, Docker",
    },
    education: [
      {
        id: "ee09-1",
        degree: "B.Tech Computer Science",
        school: "IIT BHU",
        location: "Varanasi",
        period: "2017 – 2021",
        score: "CGPA: 8.6 / 10",
      },
    ],
    achievements: [
      {
        id: "ea09-1",
        title: "AWS Certified Machine Learning – Specialty",
        date: "2024",
        detail: "Optimized SageMaker endpoints & spot GPU batch inference.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-10",
    roleTag: "Senior DevOps & K8s SRE",
    yoe: "6 YOE",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "slate",
    personal: {
      fullName: "Tarun Bhatia",
      headline: "Senior Site Reliability Engineer · Kubernetes, Terraform & Observability",
      email: "tarun.sre@example.com",
      phone: "+91 98105 10010",
      location: "Gurugram, India",
      linkedin: "linkedin.com/in/tarun-k8s-sre",
      github: "github.com/tarun-sre",
      website: "tarunbhatia.ops",
      summary:
        "Senior SRE with 6 years operating 400+ node EKS/GKE production clusters, ArgoCD GitOps delivery, and error-budget observability slicing incident MTTR by 65%.",
    },
    experience: [
      {
        id: "e10-1",
        company: "Zomato Core Infrastructure",
        role: "Senior SRE",
        location: "Gurugram",
        period: "Jan 2023 – Present",
        tech: "Kubernetes · Karpenter · Terraform · ArgoCD · OpenTelemetry",
        bullets:
          "Migrated EKS autoscaling to Spot-aware Karpenter saving $28K/month during peak dinner surges.\nImplemented progressive Argo Rollouts with automated Prometheus error-budget rollbacks.",
      },
      {
        id: "e10-2",
        company: "Gojek Platform Ops",
        role: "DevOps Engineer",
        location: "Bengaluru",
        period: "Jun 2020 – Dec 2022",
        tech: "GCP GKE · Ansible · Grafana Loki · Vault",
        bullets:
          "Automated dynamic HashiCorp Vault DB credential rotation across 70+ payment microservices.",
      },
    ],
    projects: [
      {
        id: "ep10-1",
        title: "KubeMedic Diagnostic CLI",
        liveUrl: "github.com/tarun-sre/kubemedic",
        repoUrl: "github.com/tarun-sre/kubemedic",
        period: "2026",
        tech: "Go · client-go · YAML",
        bullets:
          "Correlates pod OOM events, probe races, and pending PVCs into one readable terminal check.",
      },
    ],
    skills: {
      languages: "Go, Bash, HCL (Terraform), Python, YAML",
      frameworks: "Kubernetes (EKS/GKE), ArgoCD, Helm, Karpenter, Istio",
      databases: "Prometheus, Thanos, Grafana Loki, etcd",
      tools: "Terraform, Vault, PagerDuty, AWS, GitHub Actions",
    },
    education: [
      {
        id: "ee10-1",
        degree: "B.Tech Electronics & Comm.",
        school: "DTU Delhi",
        location: "New Delhi",
        period: "2016 – 2020",
        score: "CGPA: 8.5 / 10",
      },
    ],
    achievements: [
      {
        id: "ea10-1",
        title: "CKA + CKS (Kubernetes Security Specialist)",
        date: "2025",
        detail: "Hardened runtime eBPF Cilium network policies across multi-tenant clusters.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-11",
    roleTag: "Cloud Architect & FinOps",
    yoe: "9 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "navy",
    personal: {
      fullName: "Nandini Rao",
      headline: "Cloud Infrastructure Architect · Multi-Cloud AWS/GCP & FinOps",
      email: "nandini.arch@example.com",
      phone: "+91 98452 10011",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/nandini-cloud",
      github: "github.com/nandini-iac",
      website: "nandinirao.cloud",
      summary:
        "Cloud Architect with 9 years designing SOC2-compliant landing zones, disaster-recovery multi-region networks, and FinOps governance cutting annual SaaS cloud spend by $420K+.",
    },
    experience: [
      {
        id: "e11-1",
        company: "Licious Tech Platform",
        role: "Lead Cloud Architect",
        location: "Bengaluru",
        period: "May 2021 – Present",
        tech: "AWS · Terraform · Cloudflare Enterprise · RDS Aurora",
        bullets:
          "Architected multi-region disaster recovery achieving RPO <5 mins and RTO <15 mins across core order DBs.\nLed FinOps initiative eliminating zombie NAT gateways & rightsizing Graviton3 fleets saving 34% bill.",
      },
      {
        id: "e11-2",
        company: "Thoughtworks India",
        role: "Infrastructure Consultant",
        location: "Pune",
        period: "Jul 2017 – Apr 2021",
        tech: "GCP · AWS · Kubernetes · Vault",
        bullets:
          "Built compliant fintech cloud landing zones passing RBI & PCI-DSS audits cleanly on first pass.",
      },
    ],
    projects: [
      {
        id: "ep11-1",
        title: "CloudTrim Terraform Audit Modules",
        liveUrl: "github.com/nandini-iac/cloudtrim",
        repoUrl: "github.com/nandini-iac/cloudtrim",
        period: "2026",
        tech: "Terraform · DuckDB · Python",
        bullets:
          "Automated CUR CSV anomaly detector surfacing untagged staging environments cleanly.",
      },
    ],
    skills: {
      languages: "HCL, Python, Bash, SQL",
      frameworks: "Terraform / OpenTofu, AWS CDK, Kubernetes, Cloudflare Zero Trust",
      databases: "AWS Aurora Postgres, DynamoDB, Redshift",
      tools: "AWS Organizations, IAM Identity Center, FinOps CUR, GuardDuty",
    },
    education: [
      {
        id: "ee11-1",
        degree: "B.E. Computer Science",
        school: "BMS College of Engineering",
        location: "Bengaluru",
        period: "2013 – 2017",
        score: "First Class",
      },
    ],
    achievements: [
      {
        id: "ea11-1",
        title: "AWS Certified Solutions Architect – Professional",
        date: "2024",
        detail: "Designed hybrid Direct Connect & transit gateway networks.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-12",
    roleTag: "Principal Data Engineer",
    yoe: "7 YOE",
    recommendedTemplate: "sidebar-two-col",
    recommendedAccent: "teal",
    personal: {
      fullName: "Karanveer Singh",
      headline: "Lead Data Engineer · Spark, Databricks, Iceberg, dbt & Kafka",
      email: "karan.data@example.com",
      phone: "+91 98761 10012",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/karanveer-data",
      github: "github.com/karan-lakehouse",
      website: "karanveerdata.dev",
      summary:
        "Data Platform Lead with 7 years architecting Lakehouse batch & streaming pipelines (Iceberg, Spark, dbt) processing 12TB+ daily telemetry at transparent cost.",
    },
    experience: [
      {
        id: "e12-1",
        company: "CRED Data Lakehouse",
        role: "Lead Data Engineer",
        location: "Bengaluru",
        period: "Aug 2022 – Present",
        tech: "Apache Spark · Apache Iceberg · dbt · Kafka · Trino",
        bullets:
          "Migrated legacy Hive warehouse to open Iceberg tables cutting Trino BI query latency by 4.5x.\nBuilt Great Expectations + dbt CI gates catching upstream schema breaks before breaking CEO dashboards.",
      },
      {
        id: "e12-2",
        company: "MakeMyTrip Data Core",
        role: "Senior Data Engineer",
        location: "Gurugram",
        period: "Jun 2019 – Jul 2022",
        tech: "PySpark · Airflow · Redshift · Flink",
        bullets:
          "Built near-real-time Flink clickstream attribution pipeline powering personalized hotel pricing models.",
      },
    ],
    projects: [
      {
        id: "ep12-1",
        title: "LakeGuard Partition Compact Tool",
        liveUrl: "github.com/karan-lakehouse/lakeguard",
        repoUrl: "github.com/karan-lakehouse/lakeguard",
        period: "2025",
        tech: "PySpark · Apache Iceberg · Python",
        bullets:
          "Automated small-file compaction scheduler slicing S3 GET request fees by 41%.",
      },
    ],
    skills: {
      languages: "Python, SQL, Scala, Bash",
      frameworks: "Apache Spark, PySpark, Apache Iceberg, dbt, Airflow, Flink",
      databases: "Trino, Snowflake, ClickHouse, BigQuery, S3 Parquet",
      tools: "Databricks, Kafka Connect, Great Expectations, Terraform",
    },
    education: [
      {
        id: "ee12-1",
        degree: "B.Tech Computer Engineering",
        school: "Thapar Institute (TIET)",
        location: "Patiala",
        period: "2015 – 2019",
        score: "CGPA: 8.7 / 10",
      },
    ],
    achievements: [
      {
        id: "ea12-1",
        title: "Databricks Certified Data Engineer Professional",
        date: "2024",
        detail: "Optimized Delta/Iceberg Z-order clustering across petabyte stores.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-13",
    roleTag: "Senior CV & Edge ML Engineer",
    yoe: "5 YOE",
    recommendedTemplate: "minimal-academic",
    recommendedAccent: "violet",
    personal: {
      fullName: "Shruti Deshmukh",
      headline: "Senior ML Engineer · Computer Vision, ONNX, WebGPU & Vision LLMs",
      email: "shruti.cv@example.com",
      phone: "+91 98235 10013",
      location: "Pune, India",
      linkedin: "linkedin.com/in/shruti-vision-ai",
      github: "github.com/shruti-cv",
      website: "shrutideshmukh.ai",
      summary:
        "Computer Vision & Edge AI Engineer with 5 years deploying document OCR, warehouse barcode verification, and quantized ONNX/WebGPU models at real-time FPS.",
    },
    experience: [
      {
        id: "e13-1",
        company: "Delhivery Vision Labs",
        role: "Senior Machine Learning Engineer",
        location: "Gurugram · Hybrid",
        period: "Mar 2023 – Present",
        tech: "PyTorch · TensorRT · ONNX · FastAPI · OpenCV",
        bullets:
          "Built automated parcel dimensioning + damage CV model running 45 FPS on Jetson Orin at 96.4% precision.\nHybridized lightweight YOLO OCR with multimodal VLM fallback saving 70% cloud API cost.",
      },
      {
        id: "e13-2",
        company: "HyperVerge Identity AI",
        role: "Computer Vision Engineer",
        location: "Bengaluru",
        period: "Jul 2021 – Feb 2023",
        tech: "PyTorch · TFLite · C++ · Python",
        bullets:
          "Improved KYC document glare & blur rejection models boosting auto-KYC STP conversion by 11%.",
      },
    ],
    projects: [
      {
        id: "ep13-1",
        title: "LocalPixel Browser WebGPU Studio",
        liveUrl: "localpixel.vercel.app",
        repoUrl: "github.com/shruti-cv/localpixel",
        period: "2026",
        tech: "Transformers.js · WebGPU · ONNX Runtime Web",
        bullets:
          "Zero-server-cost background removal executing cleanly on laptop GPUs in browser workers.",
      },
    ],
    skills: {
      languages: "Python, C++, TypeScript",
      frameworks: "PyTorch, OpenCV, ONNX Runtime, TensorRT, Transformers.js",
      databases: "PostgreSQL, Vector Store, Label Studio",
      tools: "CUDA, Docker, Weights & Biases, WebGPU",
    },
    education: [
      {
        id: "ee13-1",
        degree: "M.Tech Signal & Vision Processing",
        school: "IIT Bombay",
        location: "Mumbai",
        period: "2019 – 2021",
        score: "CGPA: 9.2 / 10",
      },
    ],
    achievements: [
      {
        id: "ea13-1",
        title: "Granted Patent · Low-Light Parcel Label Dewarping",
        date: "2025",
        detail: "Reduced unreadable conveyor scan failures across 35 regional sort hubs.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-14",
    roleTag: "Senior Android Architect",
    yoe: "6 YOE",
    recommendedTemplate: "teal-header",
    recommendedAccent: "teal",
    personal: {
      fullName: "Deepak Kulkarni",
      headline: "Senior Android Architect · Kotlin Multiplatform, Compose & Offline Sync",
      email: "deepak.droid@example.com",
      phone: "+91 98455 10014",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/deepak-android",
      github: "github.com/deepak-kmp",
      website: "deepakandroid.dev",
      summary:
        "Senior Android Engineer with 6+ years shipping 50M+ download consumer apps cleanly at 99.96% crash-free sessions using Kotlin Compose, KMP, and Macrobenchmarks.",
    },
    experience: [
      {
        id: "e14-1",
        company: "PhonePe Consumer App",
        role: "Senior Android Engineer",
        location: "Bengaluru",
        period: "Feb 2022 – Present",
        tech: "Kotlin · Jetpack Compose · Coroutines · KMP · Macrobenchmark",
        bullets:
          "Maintained 99.96% crash-free sessions across 40M+ monthly Android devices including 2GB RAM handsets.\nImplemented Jetpack Startup + Baseline Profiles slicing cold app launch duration by 32%.\nUnified UPI validation domain models into Kotlin Multiplatform shared cleanly with iOS.",
      },
      {
        id: "e14-2",
        company: "BookMyShow Mobile",
        role: "Android Engineer II",
        location: "Mumbai",
        period: "Jun 2020 – Jan 2022",
        tech: "Kotlin · ExoPlayer · Room · Hilt",
        bullets:
          "Delivered offline QR ticket wallet vault working instantaneously inside low-signal multiplex basements.",
      },
    ],
    projects: [
      {
        id: "ep14-1",
        title: "Compose Janky-Frame Detector Plugin",
        liveUrl: "github.com/deepak-kmp/compose-jank",
        repoUrl: "github.com/deepak-kmp/compose-jank",
        period: "2025",
        tech: "Kotlin · JankStats · Gradle Plugin",
        bullets:
          "Surfaces unstable recomposition hotspots straight inside debug builds.",
      },
    ],
    skills: {
      languages: "Kotlin, Java, SQL",
      frameworks: "Jetpack Compose, KMP, Coroutines, Flow, Hilt, Room, WorkManager",
      databases: "SQLDelight, Room, Proto DataStore",
      tools: "Android Studio Profiler, Perfetto, Firebase Crashlytics, Play Console",
    },
    education: [
      {
        id: "ee14-1",
        degree: "B.Tech Computer Science",
        school: "VNIT Nagpur",
        location: "Nagpur",
        period: "2016 – 2020",
        score: "CGPA: 8.8 / 10",
      },
    ],
    achievements: [
      {
        id: "ea14-1",
        title: "Google Associate Android Developer Certified",
        date: "2023",
        detail: "Led modularization dropping Gradle incremental build times from 3m to 28s.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-15",
    roleTag: "Senior iOS Engineer (SwiftUI)",
    yoe: "5 YOE",
    recommendedTemplate: "minimal-academic",
    recommendedAccent: "slate",
    personal: {
      fullName: "Rhea Kapoor",
      headline: "Senior iOS Engineer · Swift 6, SwiftUI, CoreData & Metal/AVFoundation",
      email: "rhea.ios@example.com",
      phone: "+91 98207 10015",
      location: "Mumbai, India",
      linkedin: "linkedin.com/in/rhea-kapoor-ios",
      github: "github.com/rhea-swift",
      website: "rheak.dev",
      summary:
        "Senior iOS Engineer with 5 years crafting fluid 120Hz SwiftUI fintech & media applications backed by Swift Concurrency, Keychain security, and modular SPM architecture.",
    },
    experience: [
      {
        id: "e15-1",
        company: "CRED iOS Core",
        role: "Senior iOS Engineer",
        location: "Bengaluru · Hybrid",
        period: "Apr 2023 – Present",
        tech: "Swift 6 · SwiftUI · Combine · UIKit Interop · Instruments",
        bullets:
          "Eliminated main-thread actor stalls via Swift Concurrency migration raising 120Hz scroll smoothness to 99%.\nPackaged 14 design-system views into internal Swift Package Manager modules cutting clean builds 40%.",
      },
      {
        id: "e15-2",
        company: "JioSaavn Audio Lab",
        role: "iOS Developer",
        location: "Mumbai",
        period: "Jul 2021 – Mar 2023",
        tech: "Swift · AVFoundation · CoreData · CarPlay",
        bullets:
          "Built gapless HLS audio pre-fetcher + CarPlay dashboard integration serving 8M+ iOS listeners.",
      },
    ],
    projects: [
      {
        id: "ep15-1",
        title: "PulseFocus — iOS Live Activity & Widget Kit Timer",
        liveUrl: "apps.apple.com/demo",
        repoUrl: "github.com/rhea-swift/pulsefocus",
        period: "2026",
        tech: "SwiftUI · WidgetKit · ActivityKit",
        bullets:
          "Featured minimalist Dynamic Island focus timer holding 4.8 stars with 18K App Store downloads.",
      },
    ],
    skills: {
      languages: "Swift 6, Objective-C (Interop), Metal Shading Basics",
      frameworks: "SwiftUI, UIKit, Combine, async/await, CoreData / SwiftData, XCTest",
      databases: "SwiftData, Keychain, SQLite",
      tools: "Xcode Instruments, Fastlane, TestFlight, Tuist, SPM",
    },
    education: [
      {
        id: "ee15-1",
        degree: "B.Tech Computer Engineering",
        school: "DJSCE Mumbai",
        location: "Mumbai",
        period: "2017 – 2021",
        score: "CGPA: 9.0 / 10",
      },
    ],
    achievements: [
      {
        id: "ea15-1",
        title: "WWDC Swift Student Challenge Mentor",
        date: "2025",
        detail: "Guided 10 student devs on VoiceOver accessibility and SwiftUI fluid animations.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-16",
    roleTag: "React Native Mobile Lead",
    yoe: "6 YOE",
    recommendedTemplate: "modern-indigo",
    recommendedAccent: "crimson",
    personal: {
      fullName: "Kunal Malhotra",
      headline: "Lead React Native Engineer · New Architecture (Fabric/JSI) & OTA",
      email: "kunal.rn@example.com",
      phone: "+91 98108 10016",
      location: "New Delhi, India",
      linkedin: "linkedin.com/in/kunal-react-native",
      github: "github.com/kunal-rn",
      website: "kunalmalhotra.app",
      summary:
        "Mobile Tech Lead with 6 years shipping cross-platform React Native commerce & fintech apps on Fabric/TurboModules with Reanimated 3 at smooth 60fps.",
    },
    experience: [
      {
        id: "e16-1",
        company: "Lenskart Omni Mobile",
        role: "Tech Lead – React Native",
        location: "Gurugram",
        period: "Jan 2023 – Present",
        tech: "React Native · TypeScript · Reanimated 3 · JSI · Native Bridges",
        bullets:
          "Upgraded flagship commerce app to React Native New Architecture (Fabric/JSI) cutting TTI by 38%.\nImplemented staged OTA bundle rollouts safely catching startup regressions within 5% canary traffic.",
      },
      {
        id: "e16-2",
        company: "Urban Company Partner App",
        role: "Senior Mobile Engineer",
        location: "Gurugram",
        period: "Jun 2020 – Dec 2022",
        tech: "React Native · Redux · Offline SQLite · Native Geolocation",
        bullets:
          "Built battery-efficient background GPS & offline job checklist for 45K+ service professionals.",
      },
    ],
    projects: [
      {
        id: "ep16-1",
        title: "MMKV Encrypted Offline Queue",
        liveUrl: "github.com/kunal-rn/mmkv-queue",
        repoUrl: "github.com/kunal-rn/mmkv-queue",
        period: "2025",
        tech: "TypeScript · React Native MMKV · JSI",
        bullets:
          "Zero-bridge synchronous offline mutation queue automatically replaying when cellular returns.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Kotlin, Swift",
      frameworks: "React Native (Fabric/TurboModules), Expo EAS, Reanimated 3, Skia",
      databases: "MMKV, WatermelonDB, SQLite",
      tools: "Flipper/DevTools, Fastlane, Sentry Mobile, Maestro E2E",
    },
    education: [
      {
        id: "ee16-1",
        degree: "B.Tech IT",
        school: "MAIT Delhi",
        location: "New Delhi",
        period: "2016 – 2020",
        score: "84%",
      },
    ],
    achievements: [
      {
        id: "ea16-1",
        title: "Open-Source Maintainer · 900+ GitHub Stars",
        date: "2025",
        detail: "Built lightweight native UPI intent bridge supporting GooglePay, PhonePe, Paytm.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-17",
    roleTag: "Lead SDET & QA Architect",
    yoe: "6 YOE",
    recommendedTemplate: "sidebar-two-col",
    recommendedAccent: "slate",
    personal: {
      fullName: "Neha Kulkarni",
      headline: "Lead QA & Test Architect · Playwright, AI Self-Healing QA & Load",
      email: "neha.sdet@example.com",
      phone: "+91 98233 10017",
      location: "Pune, India",
      linkedin: "linkedin.com/in/neha-test-arch",
      github: "github.com/neha-sdet",
      website: "nehakulkarni.qa",
      summary:
        "Quality Engineering Lead with 6 years building deterministic E2E test pyramids, k6 load testing suites, and zero-flake release gates for high-velocity SaaS teams.",
    },
    experience: [
      {
        id: "e17-1",
        company: "BrowserStack Automate",
        role: "Staff SDET",
        location: "Mumbai · Hybrid",
        period: "Mar 2023 – Present",
        tech: "Playwright · TypeScript · k6 · Docker Grid · Pact Contracts",
        bullets:
          "Architected 16-shard Playwright CI pipeline running 800 E2E scenarios in under 6 minutes per PR.\nIntroduced AI accessibility-tree locator healer cutting weekly flaky test triage effort by 72%.",
      },
      {
        id: "e17-2",
        company: "Chargebee Billing QA",
        role: "Senior SDET",
        location: "Chennai",
        period: "Jul 2020 – Feb 2023",
        tech: "Java · REST Assured · PostgreSQL · k6",
        bullets:
          "Built automated tax-proration chaos test suite verifying penny-exact ledger accuracy across 40 currencies.",
      },
    ],
    projects: [
      {
        id: "ep17-1",
        title: "FlowProbe AI Test Spec Generator",
        liveUrl: "github.com/neha-sdet/flowprobe",
        repoUrl: "github.com/neha-sdet/flowprobe",
        period: "2026",
        tech: "Playwright · Accessibility Tree · LLM",
        bullets:
          "Synthesizes resilient `getByRole` Playwright assertions cleanly from plain-English test plans.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Java, Python, SQL",
      frameworks: "Playwright, Vitest, Pact Contract Testing, k6 Load, Appium",
      databases: "PostgreSQL, Redis",
      tools: "GitHub Actions, Allure, Datadog Synthetics, Docker",
    },
    education: [
      {
        id: "ee17-1",
        degree: "B.E. Computer Engineering",
        school: "MIT Pune",
        location: "Pune",
        period: "2016 – 2020",
        score: "CGPA: 8.75 / 10",
      },
    ],
    achievements: [
      {
        id: "ea17-1",
        title: "Reduced Production Escape Defect Rate by 81%",
        date: "2025",
        detail: "Replaced slow manual regression cycles with automated contract + E2E gating.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-18",
    roleTag: "AppSec & Zero-Trust Lead",
    yoe: "7 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "crimson",
    personal: {
      fullName: "Raghavendra Joshi",
      headline: "Lead Security Engineer · AppSec, Zero-Trust IAM & AI Red-Teaming",
      email: "raghav.sec@example.com",
      phone: "+91 98456 10018",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/raghav-appsec",
      github: "github.com/raghav-sec",
      website: "raghavsec.io",
      summary:
        "Application & Cloud Security Lead with 7 years hardening multi-tenant SaaS backends, automating Semgrep SAST pipelines, and red-teaming LLM prompt injection & SSRF boundaries.",
    },
    experience: [
      {
        id: "e18-1",
        company: "juspay Security Core",
        role: "Lead Security Engineer",
        location: "Bengaluru",
        period: "Apr 2022 – Present",
        tech: "Semgrep · OAuth 2.1 · AWS IAM · Kubernetes · LLM Guardrails",
        bullets:
          "Led zero-trust mTLS & least-privilege IAM overhaul slashing production blast radius by 78%.\nBuilt LLM red-team test suite guarding AI copilot endpoints against indirect prompt injection & PII leaks.",
      },
      {
        id: "e18-2",
        company: "PayU Risk & AppSec",
        role: "Senior Security Engineer",
        location: "Gurugram",
        period: "Jul 2019 – Mar 2022",
        tech: "Burp Enterprise · Python · Postgres RLS · WAF",
        bullets:
          "Automated secret rotation & Cloudflare WAF rule deployments across 120+ payment endpoints.",
      },
    ],
    projects: [
      {
        id: "ep18-1",
        title: "PolicyTrim IAM Analyzer",
        liveUrl: "github.com/raghav-sec/policytrim",
        repoUrl: "github.com/raghav-sec/policytrim",
        period: "2026",
        tech: "TypeScript · CloudTrail · JSON AST",
        bullets:
          "Intersects granted IAM wildcards with 90-day audit usage to auto-draft minimal least-privilege policies.",
      },
    ],
    skills: {
      languages: "Python, Go, TypeScript, SQL",
      frameworks: "Semgrep, OPA Gatekeeper, OAuth 2.1 / OIDC, mTLS, OWASP ASVS",
      databases: "PostgreSQL RLS, HashiCorp Vault, CloudTrail",
      tools: "Burp Suite Pro, Cloudflare WAF, Trivy, Falco, SOC2 Compliance",
    },
    education: [
      {
        id: "ee18-1",
        degree: "B.Tech CS & Information Security",
        school: "VIT Vellore",
        location: "Vellore",
        period: "2015 – 2019",
        score: "CGPA: 9.0 / 10",
      },
    ],
    achievements: [
      {
        id: "ea18-1",
        title: "OSCP & AWS Security – Specialty Certified",
        date: "2024",
        detail: "Guided engineering org cleanly through zero-finding PCI-DSS & SOC2 Type II audits.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-19",
    roleTag: "Founding Full-Stack Engineer",
    yoe: "4 YOE",
    recommendedTemplate: "novo-functional",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Ishaan Parekh",
      headline: "Founding Product Engineer · 0-to-1 Next.js, Supabase, Stripe/Razorpay",
      email: "ishaan.founder@example.com",
      phone: "+91 98251 10019",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/ishaan-founding-eng",
      github: "github.com/ishaan-0to1",
      website: "ishaanparekh.com",
      summary:
        "Founding Engineer who took 2 B2B SaaS products from initial Figma wireframe to $30K+ MRR—owning full-stack Next.js, billing webhooks, SEO growth, and customer calls.",
    },
    experience: [
      {
        id: "e19-1",
        company: "Stealth AI Workflow SaaS (YC Backed)",
        role: "Founding Engineer (#1 Hire)",
        location: "Bengaluru · Hybrid",
        period: "Jan 2024 – Present",
        tech: "Next.js · Supabase · Stripe & Razorpay · PostHog · Vercel",
        bullets:
          "Shipped MVP v1 in 19 days reaching 600 paying global teams within 8 months cleanly as solo technical builder.\nBuilt programmatic SEO landing pages + interactive playground lifting organic signups 4.2x.",
      },
      {
        id: "e19-2",
        company: "Trellis Growth Labs",
        role: "Full-Stack Product Engineer",
        location: "Remote",
        period: "Aug 2022 – Dec 2023",
        tech: "React · Node.js · PostgreSQL · Tailwind",
        bullets:
          "Engineered self-serve onboarding copilot boosting Day-7 activation rate from 24% to 46%.",
      },
    ],
    projects: [
      {
        id: "ep19-1",
        title: "RetainFlow Founder Winback Dashboard",
        liveUrl: "retainflow.vercel.app",
        repoUrl: "github.com/ishaan-0to1/retainflow",
        period: "2026",
        tech: "Next.js · Supabase · Stripe Webhooks",
        bullets:
          "Spots silent SaaS onboarding drop-offs early and drafts grounded founder help emails.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, SQL, Python",
      frameworks: "Next.js, React 19, Tailwind CSS, Node.js, Hono",
      databases: "Supabase Postgres, Redis, Cloudflare R2",
      tools: "Razorpay/Stripe Billing, PostHog, Google Search Console, Resend",
    },
    education: [
      {
        id: "ee19-1",
        degree: "B.Tech Computer Science",
        school: "IIIT Bangalore",
        location: "Bengaluru",
        period: "2018 – 2022",
        score: "CGPA: 8.7 / 10",
      },
    ],
    achievements: [
      {
        id: "ea19-1",
        title: "Product Hunt #2 Product of the Day",
        date: "2025",
        detail: "Scaled 12,000+ launch-day visitors cleanly with zero serverless downtime.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-20",
    roleTag: "Senior GraphQL & API Platform",
    yoe: "5 YOE",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "violet",
    personal: {
      fullName: "Devika Menon",
      headline: "Senior API Platform Engineer · GraphQL Federation, Node & DataLoader",
      email: "devika.api@example.com",
      phone: "+91 98471 10020",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/devika-graphql",
      github: "github.com/devika-api",
      website: "devikamenon.dev",
      summary:
        "API Platform Engineer with 5 years designing federated GraphQL subgraphs, DataLoader N+1 guardrails, and developer portals serving 1.2B monthly gateway requests.",
    },
    experience: [
      {
        id: "e20-1",
        company: "Myntra API Gateway",
        role: "Senior Software Engineer",
        location: "Bengaluru",
        period: "Mar 2023 – Present",
        tech: "Apollo Federation v2 · TypeScript · Node.js · Redis",
        bullets:
          "Eliminated cascading resolver N+1 queries via batched DataLoaders slicing downstream DB load by 68%.\nBuilt automated GraphQL schema breaking-change linter blocking accidental mobile client crashes.",
      },
      {
        id: "e20-2",
        company: "Hasura Cloud Solutions",
        role: "Backend Engineer",
        location: "Remote",
        period: "Jul 2021 – Feb 2023",
        tech: "PostgreSQL · GraphQL · TypeScript · Docker",
        bullets:
          "Optimized dynamic SQL compiler plans supporting fine-grained row-level permission predicates cleanly.",
      },
    ],
    projects: [
      {
        id: "ep20-1",
        title: "ResolverGuard Trace Profiler",
        liveUrl: "github.com/devika-api/resolverguard",
        repoUrl: "github.com/devika-api/resolverguard",
        period: "2026",
        tech: "TypeScript · OpenTelemetry · GraphQL Yoga",
        bullets:
          "Flags duplicated SQL families in nested GraphQL spans and outputs typed DataLoader patches.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, SQL, Go",
      frameworks: "Apollo Federation, GraphQL Yoga, DataLoader, Fastify, tRPC",
      databases: "PostgreSQL, Redis, ElasticSearch",
      tools: "OpenAPI, OpenTelemetry, Grafana, Kubernetes",
    },
    education: [
      {
        id: "ee20-1",
        degree: "B.Tech Computer Science",
        school: "NIT Calicut",
        location: "Kozhikode",
        period: "2017 – 2021",
        score: "CGPA: 8.95 / 10",
      },
    ],
    achievements: [
      {
        id: "ea20-1",
        title: "GraphQL Conf Lightning Speaker",
        date: "2025",
        detail: "Presented defense strategies against malicious deep nested query DoS.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-21",
    roleTag: "Database Reliability (PostgreSQL)",
    yoe: "6 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "slate",
    personal: {
      fullName: "Prashant Tiwari",
      headline: "Database Reliability Engineer · PostgreSQL Internals, Sharding & Redis",
      email: "prashant.db@example.com",
      phone: "+91 98115 10021",
      location: "Noida, India",
      linkedin: "linkedin.com/in/prashant-dbre",
      github: "github.com/prashant-pg",
      website: "prashantpg.dev",
      summary:
        "PostgreSQL & Redis Database Reliability Engineer with 6 years executing zero-downtime 10TB+ migrations, PgBouncer pooling architectures, and MVCC vacuum tuning.",
    },
    experience: [
      {
        id: "e21-1",
        company: "Pine Labs Data Infra",
        role: "Senior Database Reliability Engineer",
        location: "Noida",
        period: "May 2022 – Present",
        tech: "PostgreSQL 16 · Citus · PgBouncer · Patroni · Redis",
        bullets:
          "Executed zero-downtime PostgreSQL 12 -> 16 logical-replication upgrade across 12TB transaction cluster.\nPrevented wraparound bloat emergencies by tuning autovacuum cost limits across high-churn ledger tables.\nEnforced Expand-Contract DDL safety CI gates eliminating ACCESS EXCLUSIVE migration outages.",
      },
      {
        id: "e21-2",
        company: "Naukri InfoEdge",
        role: "Database Engineer",
        location: "Noida",
        period: "Jun 2020 – Apr 2022",
        tech: "MySQL · PostgreSQL · ProxySQL · Prometheus",
        bullets:
          "Implemented read/write replica splitting cutting primary DB CPU utilization from 88% to 39%.",
      },
    ],
    projects: [
      {
        id: "ep21-1",
        title: "MigrateSafe DDL Lock Simulator",
        liveUrl: "github.com/prashant-pg/migratesafe",
        repoUrl: "github.com/prashant-pg/migratesafe",
        period: "2026",
        tech: "PostgreSQL AST · TypeScript · HypoPG",
        bullets:
          "Splits blocking ALTER TABLE scripts automatically into safe 3-step Expand-Backfill-Contract PRs.",
      },
    ],
    skills: {
      languages: "SQL (PL/pgSQL), Python, Bash",
      frameworks: "Patroni HA, PgBouncer, Citus Sharding, Debezium CDC",
      databases: "PostgreSQL 16, Redis Cluster, MySQL 8, DuckDB",
      tools: "pg_stat_statements, HypoPG, Prometheus, Terraform",
    },
    education: [
      {
        id: "ee21-1",
        degree: "B.Tech IT",
        school: "KNIT Sultanpur",
        location: "Sultanpur",
        period: "2016 – 2020",
        score: "CGPA: 8.5 / 10",
      },
    ],
    achievements: [
      {
        id: "ea21-1",
        title: "Zero Unplanned Database Outages Across 36 Months",
        date: "2026",
        detail: "Maintained 99.999% HA across multi-AZ Patroni clusters.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-22",
    roleTag: "Applied Voice & Speech AI",
    yoe: "3.5 YOE",
    recommendedTemplate: "sidebar-two-col",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Anirudh Balaji",
      headline: "Applied Voice AI Engineer · WebRTC, Silero VAD, Whisper & Sub-300ms TTS",
      email: "anirudh.voice@example.com",
      phone: "+91 98404 10022",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/anirudh-voice-ai",
      github: "github.com/anirudh-audio",
      website: "anirudhvoice.ai",
      summary:
        "Multimodal Audio/Voice AI Engineer specializing in low-latency (<450ms turn-to-turn) conversational voice agents, Hinglish STT calibration, and interruption handling.",
    },
    experience: [
      {
        id: "e22-1",
        company: "BhashaBot Voice Systems",
        role: "Senior Voice AI Engineer",
        location: "Bengaluru",
        period: "Feb 2024 – Present",
        tech: "LiveKit WebRTC · Silero VAD · Deepgram/Whisper · Cartesia TTS",
        bullets:
          "Cut end-to-end voice agent response turn latency from 1.8s down to 420ms via sentence-chunk TTS streaming.\nImplemented graceful barge-in audio cancellation allowing callers to interrupt AI naturally.",
      },
      {
        id: "e22-2",
        company: "Uniphore Speech Lab",
        role: "ML Engineer",
        location: "Chennai",
        period: "Sep 2022 – Jan 2024",
        tech: "PyTorch · Kaldi/Whisper · FastAPI",
        bullets:
          "Reduced Word Error Rate (WER) on noisy regional customer support calls by 19% cleanly.",
      },
    ],
    projects: [
      {
        id: "ep22-1",
        title: "BhashaCode Hinglish Voice CS Mentor",
        liveUrl: "bhashacode.vercel.app",
        repoUrl: "github.com/anirudh-audio/bhashacode",
        period: "2026",
        tech: "Next.js · Silero WASM VAD · SSE · Excalidraw",
        bullets:
          "Pairs bilingual Hinglish technical speech tutoring with live dry-run recursion diagrams.",
      },
    ],
    skills: {
      languages: "Python, TypeScript, C++ (Audio DSP Basics)",
      frameworks: "LiveKit, WebRTC, Silero VAD, Whisper, FastAPI, Next.js",
      databases: "Redis Streams, PostgreSQL",
      tools: "FFmpeg, Web Audio API, TensorRT, Docker",
    },
    education: [
      {
        id: "ee22-1",
        degree: "B.Tech Electronics & Comm.",
        school: "NIT Trichy",
        location: "Tiruchirappalli",
        period: "2018 – 2022",
        score: "CGPA: 8.9 / 10",
      },
    ],
    achievements: [
      {
        id: "ea22-1",
        title: "Scaled 25,000+ Daily Voice Interviews Smoothly",
        date: "2025",
        detail: "Designed automatic fallback across TTS providers avoiding outage drops.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-23",
    roleTag: "Senior Angular & RxJS Lead",
    yoe: "7 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Pallavi Deshmukh",
      headline: "Senior Angular Tech Lead · Angular 19 Signals, RxJS, NgRx & Nx",
      email: "pallavi.ng@example.com",
      phone: "+91 98238 10023",
      location: "Pune, India",
      linkedin: "linkedin.com/in/pallavi-angular",
      github: "github.com/pallavi-ng",
      website: "pallaving.dev",
      summary:
        "Enterprise Frontend Lead with 7 years architecting banking & telecom portals using Angular 19 Signals, RxJS reactive streams, NgRx SignalStore, and Nx monorepos.",
    },
    experience: [
      {
        id: "e23-1",
        company: "Barclays Global Tech India",
        role: "Assistant Vice President / Angular Lead",
        location: "Pune",
        period: "May 2022 – Present",
        tech: "Angular 19 · Signals · RxJS · NgRx · Nx Monorepo",
        bullets:
          "Led zoneless Angular Signals modernization across 8 wealth-portal modules lifting Lighthouse perf +28 pts.\nEliminated memory leaks across high-frequency FX ticker grids using `takeUntilDestroyed` patterns.",
      },
      {
        id: "e23-2",
        company: "Cognizant FinTech",
        role: "Senior Angular Developer",
        location: "Pune",
        period: "Jul 2019 – Apr 2022",
        tech: "Angular · TypeScript · Jasmine/Karma · Jest",
        bullets:
          "Delivered WCAG AA compliant corporate treasury approvals portal serving 12K+ commercial bankers.",
      },
    ],
    projects: [
      {
        id: "ep23-1",
        title: "RxJS Operator Visual Lab",
        liveUrl: "rxjs-lab.vercel.app",
        repoUrl: "github.com/pallavi-ng/rxjs-lab",
        period: "2025",
        tech: "Angular 19 · Signals · Marble Visualizer",
        bullets:
          "Interactive marble playground contrasting `switchMap`, `exhaustMap`, and `concatMap` race conditions.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, HTML5, SCSS",
      frameworks: "Angular 19, Signals, RxJS, NgRx SignalStore, Nx, Tailwind CSS",
      databases: "REST / GraphQL, IndexedDB",
      tools: "Jest, Playwright, Storybook, SonarQube, Git",
    },
    education: [
      {
        id: "ee23-1",
        degree: "B.E. Information Technology",
        school: "Cummins College of Engineering",
        location: "Pune",
        period: "2015 – 2019",
        score: "CGPA: 9.0 / 10",
      },
    ],
    achievements: [
      {
        id: "ea23-1",
        title: "Enterprise Frontend Guild Lead (45 Developers)",
        date: "2025",
        detail: "Established shared Angular SignalStore recipes & unit testing standards.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-24",
    roleTag: "Senior Django & Celery Lead",
    yoe: "4.5 YOE",
    recommendedTemplate: "modern-indigo",
    recommendedAccent: "teal",
    personal: {
      fullName: "Nitin Kulkarni",
      headline: "Senior Python / Django Engineer · DRF, Celery, Postgres & Multi-Tenant SaaS",
      email: "nitin.django@example.com",
      phone: "+91 98229 10024",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/nitin-django-py",
      github: "github.com/nitin-drf",
      website: "nitinkulkarni.dev",
      summary:
        "Senior Django Developer with 4.5 years scaling multi-tenant B2B ERP/EdTech platforms, tuning heavy ORM aggregations, and isolating Celery task queues cleanly.",
    },
    experience: [
      {
        id: "e24-1",
        company: "Keka HR Engineering",
        role: "Senior Python / Django Engineer",
        location: "Hyderabad · Remote",
        period: "Jun 2023 – Present",
        tech: "Django 5 · DRF · Celery · PostgreSQL · Redis",
        bullets:
          "Redesigned monthly payroll batch engine with Celery Canvas chord workflows slicing runtimes from 4h to 22m.\nCut p95 API latency 58% by removing ORM N+1 hotspots and caching org RBAC policies in Redis.",
      },
      {
        id: "e24-2",
        company: "SquadStack Tech",
        role: "Software Engineer",
        location: "Noida",
        period: "Aug 2021 – May 2023",
        tech: "Python · Django · PostgreSQL · AWS SQS",
        bullets:
          "Built automated caller payout reconciliation ledger processing 80K+ daily tele-agent tasks.",
      },
    ],
    projects: [
      {
        id: "ep24-1",
        title: "Django N+1 Query Guard Middleware",
        liveUrl: "github.com/nitin-drf/nplus1-guard",
        repoUrl: "github.com/nitin-drf/nplus1-guard",
        period: "2025",
        tech: "Python · Django ORM · Pytest",
        bullets:
          "Fails CI Pytest endpoints automatically if repeated identical SQL fingerprints exceed threshold.",
      },
    ],
    skills: {
      languages: "Python 3.12, SQL, JavaScript",
      frameworks: "Django 5, Django REST Framework, Celery, FastAPI, HTMX",
      databases: "PostgreSQL, Redis, Elasticsearch",
      tools: "Docker, Pytest, Sentry, AWS RDS, Git",
    },
    education: [
      {
        id: "ee24-1",
        degree: "B.Tech Computer Science",
        school: "IIITDM Jabalpur",
        location: "Jabalpur",
        period: "2017 – 2021",
        score: "CGPA: 8.6 / 10",
      },
    ],
    achievements: [
      {
        id: "ea24-1",
        title: "Django 5 Contributors Summit Speaker",
        date: "2024",
        detail: "Shared production patterns on safe zero-downtime Postgres migrations in Django.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-25",
    roleTag: "Headless Commerce Tech Lead",
    yoe: "5 YOE",
    recommendedTemplate: "teal-header",
    recommendedAccent: "crimson",
    personal: {
      fullName: "Sahil Malhotra",
      headline: "Tech Lead – Headless Commerce · Next.js, Shopify Hydrogen & Bundling AI",
      email: "sahil.comm@example.com",
      phone: "+91 98118 10025",
      location: "Gurugram, India",
      linkedin: "linkedin.com/in/sahil-commerce",
      github: "github.com/sahil-shop",
      website: "sahilcommerce.dev",
      summary:
        "E-Commerce Tech Lead with 5 years scaling headless D2C storefronts handling flash-sale drops, Razorpay checkout flows, and margin-aware upsell engines.",
    },
    experience: [
      {
        id: "e25-1",
        company: "Boat Lifestyle Digital",
        role: "Tech Lead – Storefront",
        location: "Gurugram",
        period: "Feb 2023 – Present",
        tech: "Next.js · Shopify Storefront API · Edge Cache · Razorpay",
        bullets:
          "Handled 90K concurrent flash-sale shoppers with zero inventory oversell via Redis atomic stock locks.\nBuilt dynamic CartIQ semantic accessory upsell drawer increasing net AOV by 14.5%.",
      },
      {
        id: "e25-2",
        company: "Mamaearth Web Engineering",
        role: "Senior Frontend Engineer",
        location: "Gurugram",
        period: "Jul 2021 – Jan 2023",
        tech: "React · Next.js · Tailwind · Google Tag Manager",
        bullets:
          "Rebuilt mobile PDP image zoom + COD-to-UPI pre-payment nudge lifting prepaid share by 9%.",
      },
    ],
    projects: [
      {
        id: "ep25-1",
        title: "CartIQ Margin-Floor Recommender",
        liveUrl: "cartiq-demo.vercel.app",
        repoUrl: "github.com/sahil-shop/cartiq",
        period: "2026",
        tech: "Next.js · pgvector · TypeScript",
        bullets:
          "Balances vector SKU compatibility with merchant gross-margin floor guardrails cleanly.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Liquid, SQL",
      frameworks: "Next.js, React 19, Shopify Functions, Tailwind CSS, Remix",
      databases: "PostgreSQL, Redis, Shopify Storefront GraphQL",
      tools: "Cloudflare CDN, Razorpay Magic Checkout, GA4, Playwright",
    },
    education: [
      {
        id: "ee25-1",
        degree: "B.Tech CS",
        school: "JIIT Noida",
        location: "Noida",
        period: "2017 – 2021",
        score: "CGPA: 8.5 / 10",
      },
    ],
    achievements: [
      {
        id: "ea25-1",
        title: "Delivered ₹4.2 Cr+ Incremental Revenue via Checkout Speedup",
        date: "2025",
        detail: "Lifted mobile checkout completion rate +6.8% through optimistic cart transitions.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-26",
    roleTag: "Technical Product Manager (AI)",
    yoe: "6 YOE",
    recommendedTemplate: "novo-functional",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Aditi Sinha",
      headline: "Senior Technical Product Manager · Developer Tools, APIs & GenAI",
      email: "aditi.tpm@example.com",
      phone: "+91 98109 10026",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/aditi-sinha-pm",
      github: "github.com/aditi-pm",
      website: "aditisinha.pm",
      summary:
        "Ex-SWE turned Technical Product Manager with 6 years building self-serve developer platforms, SDK onboarding funnels, and B2B AI copilot features driving 3x net retention.",
    },
    experience: [
      {
        id: "e26-1",
        company: "Setu API Platform",
        role: "Senior Product Manager",
        location: "Bengaluru",
        period: "Jan 2023 – Present",
        tech: "OpenAPI · SQL/PostHog · Next.js Sandbox · FinTech APIs",
        bullets:
          "Architected self-serve UPI/AA API sandbox cutting merchant Time-to-First-Call from 11 days to 35 minutes.\nDelivered pricing tier redesign & AI doc assistant growing API developer conversion by 34%.",
      },
      {
        id: "e26-2",
        company: "Flipkart Internal Tools",
        role: "Software Engineer -> APM",
        location: "Bengaluru",
        period: "Jul 2020 – Dec 2022",
        tech: "React · Node.js · SQL · Amplitude",
        bullets:
          "Built merchant inventory bulk-upload tools saving 200 hrs/wk prior to transitioning into product leadership.",
      },
    ],
    projects: [
      {
        id: "ep26-1",
        title: "CompetitorPulse Semantic Changelog Watcher",
        liveUrl: "github.com/aditi-pm/competitorpulse",
        repoUrl: "github.com/aditi-pm/competitorpulse",
        period: "2026",
        tech: "Playwright · Next.js · Structured AI Diff",
        bullets:
          "Automated zero-noise SaaS pricing tier tracking for 25+ B2B product marketing teams.",
      },
    ],
    skills: {
      languages: "SQL, JavaScript, Python (Analytics)",
      frameworks: "API Product Strategy, Pricing/PLG Funnels, LLM Eval Metrics",
      databases: "PostHog, Mixpanel, PostgreSQL",
      tools: "Figma, Linear, Jira, Notion PRDs, Swagger/OpenAPI",
    },
    education: [
      {
        id: "ee26-1",
        degree: "B.Tech Computer Science",
        school: "NIT Warangal",
        location: "Warangal",
        period: "2016 – 2020",
        score: "CGPA: 8.85 / 10",
      },
    ],
    achievements: [
      {
        id: "ea26-1",
        title: "Built 0->1 Developer Portal Adopted by 4,200+ Startups",
        date: "2025",
        detail: "Cut technical integration support tickets by 41% via interactive OpenAPI docs.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-27",
    roleTag: "Developer Advocate & Solutions",
    yoe: "5 YOE",
    recommendedTemplate: "novo-functional",
    recommendedAccent: "teal",
    personal: {
      fullName: "Kshitij Verma",
      headline: "Senior Developer Advocate & Solutions Architect · Cloud & AI SDKs",
      email: "kshitij.devrel@example.com",
      phone: "+91 98117 10027",
      location: "New Delhi, India",
      linkedin: "linkedin.com/in/kshitij-devrel",
      github: "github.com/kshitij-dx",
      website: "kshitijverma.dev",
      summary:
        "Developer Advocate & Solutions Architect with 5 years scaling OSS SDK adoption via crisp starter repos, technical YouTube tutorials, and hands-on enterprise POCs.",
    },
    experience: [
      {
        id: "e27-1",
        company: "Appwrite DevRel",
        role: "Senior Developer Advocate",
        location: "Remote · India",
        period: "Mar 2023 – Present",
        tech: "Next.js · TypeScript · Python · Docker · Community",
        bullets:
          "Authored 28 production starter templates & live YouTube workshops driving 45K+ monthly SDK activations.\nTranslated developer friction across Discord into 18 SDK DX PRs cutting setup errors cleanly.",
      },
      {
        id: "e27-2",
        company: "Twilio Solutions India",
        role: "Solutions Engineer",
        location: "Bengaluru",
        period: "Aug 2021 – Feb 2023",
        tech: "Node.js · WebRTC · WhatsApp APIs · REST",
        bullets:
          "Delivered custom WhatsApp & Voice AI proof-of-concepts closing ₹2.4 Cr+ annual enterprise ARR.",
      },
    ],
    projects: [
      {
        id: "ep27-1",
        title: "SpecForge Interactive 3-Column Docs Kit",
        liveUrl: "specforge.dev",
        repoUrl: "github.com/kshitij-dx/specforge",
        period: "2026",
        tech: "Next.js · CodeMirror · OpenAPI",
        bullets:
          "Open-source Swagger-to-tutorial generator used by 6 indie DevTools launches.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Python, Go (Basics)",
      frameworks: "Next.js, Node.js, FastAPI, Docker, MCP SDK",
      databases: "PostgreSQL, Supabase, MongoDB",
      tools: "YouTube Technical Production, Obsidian Docs, Postman, Git",
    },
    education: [
      {
        id: "ee27-1",
        degree: "B.Tech CS",
        school: "IGU / Guru Gobind Singh Indraprastha Univ",
        location: "New Delhi",
        period: "2017 – 2021",
        score: "CGPA: 8.7 / 10",
      },
    ],
    achievements: [
      {
        id: "ea27-1",
        title: "85,000+ Developer Readers & Workshop Attendees Reached",
        date: "2025",
        detail: "Delivered keynotes across JSConf India, PyCon, and DevFest chapters.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-28",
    roleTag: "WebGL / Three.js Graphics Dev",
    yoe: "4 YOE",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "violet",
    personal: {
      fullName: "Rohan Sood",
      headline: "Creative Graphics Engineer · Three.js, React Three Fiber & GLSL",
      email: "rohan.3d@example.com",
      phone: "+91 98186 10028",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/rohan-webgl",
      github: "github.com/rohan-r3f",
      website: "rohansood.graphics",
      summary:
        "Frontend Graphics Engineer with 4 years building smooth 60fps Three.js / WebGL product configurators, custom GLSL shaders, and spatial AI canvas experiences.",
    },
    experience: [
      {
        id: "e28-1",
        company: "Livspace 3D Studio",
        role: "Senior Graphics Engineer",
        location: "Bengaluru",
        period: "Apr 2023 – Present",
        tech: "Three.js · React Three Fiber · GLSL · WebGL2 · Draco",
        bullets:
          "Compressed modular furniture GLB pipelines via KTX2 textures + Draco cutting scene load time by 64%.\nImplemented instanced room rendering sustaining 60fps cleanly across mid-tier laptops and mobile.",
      },
      {
        id: "e28-2",
        company: "Vossle WebAR",
        role: "Frontend / WebGL Developer",
        location: "Noida",
        period: "Jul 2022 – Mar 2023",
        tech: "Three.js · WebXR · TypeScript",
        bullets:
          "Shipped zero-app WebAR product viewers lifting D2C merchant time-on-page by 2.4x.",
      },
    ],
    projects: [
      {
        id: "ep28-1",
        title: "StudioMesh Natural-Language 3D Configurator",
        liveUrl: "studiomesh.vercel.app",
        repoUrl: "github.com/rohan-r3f/studiomesh",
        period: "2026",
        tech: "React Three Fiber · Drei · Structured LLM JSON",
        bullets:
          "Translates buyer material vibe prompts cleanly onto stocked PBR shaders and live BOM quotes.",
      },
    ],
    skills: {
      languages: "TypeScript, GLSL, WGSL (WebGPU), JavaScript",
      frameworks: "Three.js, React Three Fiber, Drei, Zustand, Next.js",
      databases: "R2 / S3 CDN GLB Assets, PostgreSQL",
      tools: "Blender, glTF-Transform, Spector.js, Chrome GPU Profiler",
    },
    education: [
      {
        id: "ee28-1",
        degree: "B.Tech CS & Game Design",
        school: "UPES Dehradun",
        location: "Dehradun",
        period: "2018 – 2022",
        score: "CGPA: 8.8 / 10",
      },
    ],
    achievements: [
      {
        id: "ea28-1",
        title: "Awwwards Honorable Mention · Interactive 3D Showcase",
        date: "2025",
        detail: "Recognized for crisp custom glass-refraction WebGL hero achieving 95 Lighthouse score.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-29",
    roleTag: "Rust Systems & Telemetry Dev",
    yoe: "5 YOE",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "slate",
    personal: {
      fullName: "Vikas Deshmukh",
      headline: "Senior Systems Engineer · Rust, Tokio, WebAssembly & High-Perf I/O",
      email: "vikas.rust@example.com",
      phone: "+91 98239 10029",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/vikas-rust",
      github: "github.com/vikas-rs",
      website: "vikasdeshmukh.rs",
      summary:
        "Systems Engineer with 5 years building lock-free Rust log ingestion agents, Tokio async proxy relays, and WebAssembly browser sandboxes at ultra-low memory footprints.",
    },
    experience: [
      {
        id: "e29-1",
        company: "SigNoz Observability Core",
        role: "Senior Rust Systems Engineer",
        location: "Bengaluru · Remote",
        period: "Jan 2023 – Present",
        tech: "Rust · Tokio · Arrow/Parquet · ClickHouse · eBPF",
        bullets:
          "Rewrote log batching collector sidecar in Rust slicing edge RAM overhead from 420 MB to 28 MB.\nDelivered zero-copy Arrow serialization lifting ingestion throughput cleanly to 180K spans/sec/node.",
      },
      {
        id: "e29-2",
        company: "Nutanix Core Storage",
        role: "Systems Software Engineer",
        location: "Bengaluru",
        period: "Jul 2021 – Dec 2022",
        tech: "C++ · Rust · Linux I/O · gRPC",
        bullets:
          "Hardened distributed snapshot checksum verification eliminating silent bit-rot edge failures.",
      },
    ],
    projects: [
      {
        id: "ep29-1",
        title: "WasmGate — 20KB Edge Rate-Limiter",
        liveUrl: "github.com/vikas-rs/wasmgate",
        repoUrl: "github.com/vikas-rs/wasmgate",
        period: "2026",
        tech: "Rust · wasm32-unknown-unknown · Cloudflare Workers",
        bullets:
          "Compiled sliding-window token bucket filter cleanly to 20 KB Wasm binary.",
      },
    ],
    skills: {
      languages: "Rust, C++, Python, TypeScript (WASM)",
      frameworks: "Tokio, Axum, Tonic (gRPC), Apache Arrow, wasm-bindgen",
      databases: "ClickHouse, RocksDB, SQLite",
      tools: "Cargo, Flamegraph, Linux perf, Valgrind, Docker",
    },
    education: [
      {
        id: "ee29-1",
        degree: "B.Tech Computer Science",
        school: "IIT Madras",
        location: "Chennai",
        period: "2017 – 2021",
        score: "CGPA: 9.0 / 10",
      },
    ],
    achievements: [
      {
        id: "ea29-1",
        title: "Contributor · OpenTelemetry Rust Collector",
        date: "2025",
        detail: "Merged PRs optimizing async batch compression latency by 23%.",
      },
    ],
  }),
  makeExpSample({
    id: "exp-30",
    roleTag: "Payments & FinTech Integrations",
    yoe: "6 YOE",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "navy",
    personal: {
      fullName: "Arjun Krishnan",
      headline: "Senior FinTech Engineer · UPI, Razorpay, Stripe & Ledger Systems",
      email: "arjun.fintech@example.com",
      phone: "+91 98409 10030",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/arjun-payments",
      github: "github.com/arjun-upi",
      website: "arjunkrishnan.pay",
      summary:
        "FinTech Backend & Checkout Engineer with 6 years building multi-PG failover routing (Razorpay/Stripe/Cashfree), NPCI UPI deep-links, and penny-accurate reconciliation ledgers.",
    },
    experience: [
      {
        id: "e30-1",
        company: "CRED Payments Platform",
        role: "Senior Software Engineer – Payments",
        location: "Bengaluru",
        period: "Mar 2022 – Present",
        tech: "Java · Node.js · PostgreSQL · Redis · UPI Intent · Webhooks",
        bullets:
          "Architected smart PG failover router switching issuers dynamically on timeout boosting UPI success rate +3.4%.\nImplemented idempotent webhook reconciliation catching missing callback orders within 90 seconds.\nBuilt RBI-compliant card-tokenization vault migration handling 8M+ saved payment instruments.",
      },
      {
        id: "e30-2",
        company: "Paytm Merchant Checkout",
        role: "Software Engineer",
        location: "Noida",
        period: "Jul 2020 – Feb 2022",
        tech: "Node.js · React · MySQL · HMAC Cryptography",
        bullets:
          "Delivered multi-currency INR + USD international checkout flows and instant GST digital receipts.",
      },
    ],
    projects: [
      {
        id: "ep30-1",
        title: "PayShield Mule-Ring Risk Sandbox",
        liveUrl: "github.com/arjun-upi/payshield",
        repoUrl: "github.com/arjun-upi/payshield",
        period: "2026",
        tech: "Next.js · Redis Streams · FastAPI · Anomaly AI",
        bullets:
          "Detects suspicious beneficiary cluster bursts under 40ms with AI case analyst memos.",
      },
    ],
    skills: {
      languages: "TypeScript, Java, SQL, Python",
      frameworks: "Node.js, Spring Boot, Next.js, Razorpay / Stripe / NPCI Flows",
      databases: "PostgreSQL ACID Ledgers, Redis, MySQL",
      tools: "HMAC SHA-256, Postman, Datadog, Prometheus, Git",
    },
    education: [
      {
        id: "ee30-1",
        degree: "B.Tech CS",
        school: "SSN / Anna University",
        location: "Chennai",
        period: "2016 – 2020",
        score: "CGPA: 8.8 / 10",
      },
    ],
    achievements: [
      {
        id: "ea30-1",
        title: "Zero Settlement Drift Across ₹1,200 Cr+ Monthly TPV",
        date: "2025",
        detail: "Recognized for double-entry ledger invariant verifier & automated recon bots.",
      },
    ],
  }),
];
