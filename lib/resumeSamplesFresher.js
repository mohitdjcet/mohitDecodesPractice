function makeResumeSample({
  id,
  category,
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
    category,
    isFree: category === "free",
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

export const FRESHER_RESUME_SAMPLES = [
  makeResumeSample({
    id: "fresher-01",
    category: "fresher",
    roleTag: "Frontend React & Next.js",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "modern-indigo",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Riya Kulkarni",
      headline: "Frontend Software Engineer · React 19, Next.js & TypeScript",
      email: "riya.kulkarni@example.com",
      phone: "+91 98230 11223",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/riya-kulkarni-dev",
      github: "github.com/riya-ui",
      website: "riyakulkarni.dev",
      summary:
        "Computer Science graduate focused on accessible React 19 and Next.js interfaces. Built micro-frontend dashboards serving 12K+ monthly students and achieved 99 Lighthouse performance scores.",
    },
    experience: [
      {
        id: "exp-f01",
        company: "Razorpay FTX Fellowship",
        role: "Frontend Developer Intern",
        location: "Bengaluru · Hybrid",
        period: "Jan 2026 – Jun 2026",
        tech: "React 19 · TypeScript · Tailwind CSS",
        bullets:
          "Engineered modular invoice filter tables handling 10K+ client rows cleanly with virtual scrolling.\nCut initial JavaScript bundle size by 34% using dynamic imports and image optimization.",
      },
    ],
    projects: [
      {
        id: "proj-f01",
        title: "AI Study Sprint Planner & Pomodoro Workspace",
        liveUrl: "sprintplan.vercel.app",
        repoUrl: "github.com/riya-ui/sprint-planner",
        period: "2026",
        tech: "Next.js 16 · Supabase · Tailwind",
        bullets:
          "Shipped full-stack task scheduling with real-time streak tracking for 1,400+ beta learners.\nImplemented strict WCAG AA color contrast and keyboard shortcuts across all views.",
      },
    ],
    skills: {
      languages: "JavaScript (ES2024), TypeScript, HTML5, CSS3, SQL",
      frameworks: "React 19, Next.js 16, Redux Toolkit, Tailwind CSS, Framer Motion",
      databases: "Supabase, PostgreSQL, Firebase",
      tools: "Git, Playwright, Chrome DevTools, Figma, Vercel",
    },
    education: [
      {
        id: "edu-f01",
        degree: "B.Tech Computer Science & Engineering",
        school: "RV College of Engineering",
        location: "Bengaluru",
        period: "2022 – 2026",
        score: "CGPA: 9.0 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f01",
        title: "Top 1% Finalist · Flipkart GRiD Web Track",
        date: "2025",
        detail: "Designed zero-latency e-commerce accessibility checkout prototype.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-02",
    category: "fresher",
    roleTag: "Backend Node.js & Postgres",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "slate",
    personal: {
      fullName: "Karthik Nair",
      headline: "Backend Engineer · Node.js, Express, PostgreSQL & Redis",
      email: "karthik.nair@example.com",
      phone: "+91 98450 22334",
      location: "Kochi, India",
      linkedin: "linkedin.com/in/karthik-nair-be",
      github: "github.com/karthik-backend",
      website: "karthiknair.in",
      summary:
        "Backend-focused CS graduate skilled in scalable REST APIs, relational data modeling, and Redis queue workers. Designed idempotent webhook pipelines handling 500+ requests/sec in load tests.",
    },
    experience: [
      {
        id: "exp-f02",
        company: "Freshworks Campus Lab",
        role: "Backend Engineering Intern",
        location: "Chennai",
        period: "Feb 2026 – May 2026",
        tech: "Node.js · PostgreSQL · BullMQ · Redis",
        bullets:
          "Built rate-limited ticket ingestion microservice reducing webhook drops by 98% under traffic spikes.\nOptimized complex reporting joins with composite indexes cutting p95 query time from 640ms to 48ms.",
      },
    ],
    projects: [
      {
        id: "proj-f02",
        title: "Distributed URL Shortener & Click Analytics Engine",
        liveUrl: "sho.rt-demo.in",
        repoUrl: "github.com/karthik-backend/url-engine",
        period: "2026",
        tech: "Node.js · Redis Streams · Postgres",
        bullets:
          "Scaled redirect lookups below 12ms via Redis cache-aside strategy and base62 collision-free encoding.\nProcessed async geo/device click analytics batches cleanly via worker queues.",
      },
    ],
    skills: {
      languages: "JavaScript, TypeScript, SQL, Python, Bash",
      frameworks: "Node.js, Express, Fastify, Prisma ORM, BullMQ",
      databases: "PostgreSQL, Redis, MongoDB",
      tools: "Docker, Postman, GitHub Actions, Nginx, Linux",
    },
    education: [
      {
        id: "edu-f02",
        degree: "B.Tech Information Technology",
        school: "Cochin University (CUSAT)",
        location: "Kochi",
        period: "2022 – 2026",
        score: "CGPA: 8.9 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f02",
        title: "450+ DSA Problems Solved",
        date: "2026",
        detail: "Strong grasp of Graphs, Dynamic Programming, and DBMS internals.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-03",
    category: "fresher",
    roleTag: "Full-Stack MERN Grad",
    yoe: "Fresher · Cohort Grad",
    recommendedTemplate: "novo-tech",
    recommendedAccent: "teal",
    personal: {
      fullName: "Ananya Sengupta",
      headline: "Full-Stack MERN Developer · MongoDB, Express, React & Node.js",
      email: "ananya.s@example.com",
      phone: "+91 98310 33445",
      location: "Kolkata, India",
      linkedin: "linkedin.com/in/ananya-mern",
      github: "github.com/ananya-codes",
      website: "ananyasengupta.dev",
      summary:
        "Full-Stack MERN graduate with hands-on experience building JWT/RBAC dashboards, Razorpay checkout integrations, and real-time Socket.IO collaboration apps from scratch to cloud deployment.",
    },
    experience: [
      {
        id: "exp-f03",
        company: "EdTech Cohort Studio",
        role: "Full-Stack Intern",
        location: "Remote",
        period: "Dec 2025 – Apr 2026",
        tech: "MongoDB · Express · React · Node.js",
        bullets:
          "Built end-to-end course enrollment portal with Razorpay signature verification serving 800+ active students.\nAutomated attendance email reminders cutting manual coordinator workload by 70%.",
      },
    ],
    projects: [
      {
        id: "proj-f03",
        title: "Live Coding Doubt & Peer Mentorship Room",
        liveUrl: "devpair-live.vercel.app",
        repoUrl: "github.com/ananya-codes/devpair",
        period: "2026",
        tech: "MERN · Socket.IO · CodeMirror",
        bullets:
          "Implemented real-time synchronized code editor supporting 25 concurrent study rooms cleanly.\nAdded role-based Mentor/Student channels and upvote resolution tags.",
      },
    ],
    skills: {
      languages: "JavaScript, TypeScript, C++, HTML5, CSS3",
      frameworks: "React, Node.js, Express, Tailwind CSS, Socket.IO",
      databases: "MongoDB Atlas, Mongoose, Redis",
      tools: "Git, Razorpay Webhooks, Vercel, Render, Postman",
    },
    education: [
      {
        id: "edu-f03",
        degree: "B.Tech Computer Science",
        school: "Jadavpur University",
        location: "Kolkata",
        period: "2022 – 2026",
        score: "CGPA: 8.7 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f03",
        title: "Open Source Contributor · GirlScript Summer of Code",
        date: "2025",
        detail: "Merged 14 PRs fixing REST API validation bugs and accessibility issues.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-04",
    category: "fresher",
    roleTag: "GenAI & RAG Junior",
    yoe: "Fresher · AI Focus",
    recommendedTemplate: "novo-tech",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Devansh Tiwari",
      headline: "Junior AI Engineer · RAG Pipelines, LangChain & Streaming Next.js",
      email: "devansh.ai@example.com",
      phone: "+91 98111 44556",
      location: "Noida, India",
      linkedin: "linkedin.com/in/devansh-genai",
      github: "github.com/devansh-llm",
      website: "devanshtiwari.ai",
      summary:
        "AI Engineering fresher building grounded RAG assistants, hybrid vector search systems, and streaming SSE tool-calling interfaces with strong evaluation metrics.",
    },
    experience: [
      {
        id: "exp-f04",
        company: "Krutrim Applied AI Lab",
        role: "GenAI Engineering Intern",
        location: "Bengaluru · Remote",
        period: "Jan 2026 – May 2026",
        tech: "Python · FastAPI · pgvector · Gemini/OpenAI",
        bullets:
          "Built hybrid BM25 + vector retrieval pipeline boosting answer faithfulness from 68% to 92% on 200 golden docs.\nReduced average LLM streaming first-token latency (TTFT) by 40% via prompt prefix caching.",
      },
    ],
    projects: [
      {
        id: "proj-f04",
        title: "CiteFirst — Zero-Hallucination Docs Assistant",
        liveUrl: "citefirst-rag.vercel.app",
        repoUrl: "github.com/devansh-llm/citefirst",
        period: "2026",
        tech: "Next.js · Postgres pgvector · Zod",
        bullets:
          "Engineered AST markdown chunker anchoring every generated sentence directly to source paragraphs.\nAdded automated regression benchmark testing 50 tricky developer queries before deploy.",
      },
    ],
    skills: {
      languages: "Python, TypeScript, JavaScript, SQL",
      frameworks: "Next.js, FastAPI, LangGraph, Vercel AI SDK, Pydantic",
      databases: "PostgreSQL + pgvector, Qdrant, Supabase",
      tools: "Docker, Weights & Biases, Prompt Evals, Git",
    },
    education: [
      {
        id: "edu-f04",
        degree: "B.Tech AI & Data Science",
        school: "JIIT Noida",
        location: "Noida",
        period: "2022 – 2026",
        score: "CGPA: 9.2 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f04",
        title: "1st Runner-Up · BuildWithAI Hackathon",
        date: "2026",
        detail: "Built multilingual voice RAG companion evaluated out of 400+ teams.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-05",
    category: "fresher",
    roleTag: "Java & Spring Boot Grad",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "navy",
    personal: {
      fullName: "Shubham Deshmukh",
      headline: "Software Developer · Java 21, Spring Boot, Microservices & SQL",
      email: "shubham.d@example.com",
      phone: "+91 97650 55667",
      location: "Pune, India",
      linkedin: "linkedin.com/in/shubham-java",
      github: "github.com/shubham-spring",
      website: "shubhamd.dev",
      summary:
        "Computer Science graduate specializing in Java 21, Spring Boot 3, REST microservices, and clean OOP design patterns. Solved 500+ LeetCode challenges and shipped reliable banking simulation APIs.",
    },
    experience: [
      {
        id: "exp-f05",
        company: "Bajaj Finserv Tech",
        role: "Java Software Intern",
        location: "Pune",
        period: "Jan 2026 – Jun 2026",
        tech: "Java 21 · Spring Boot · MySQL · JUnit 5",
        bullets:
          "Implemented idempotent EMI schedule microservice with Spring Validation and Mockito test coverage at 88%.\nRefactored legacy DAO JDBC queries to Spring Data JPA cutting boilerplate by 40%.",
      },
    ],
    projects: [
      {
        id: "proj-f05",
        title: "ACID Ledger & Instant Wallet Transfer API",
        liveUrl: "github.com/shubham-spring/wallet-ledger",
        repoUrl: "github.com/shubham-spring/wallet-ledger",
        period: "2026",
        tech: "Spring Boot · Kafka · PostgreSQL",
        bullets:
          "Prevented race-condition double spends under 200 concurrent threads via pessimistic row locking.\nIntegrated Kafka audit ledger consumer verifying double-entry balance invariants.",
      },
    ],
    skills: {
      languages: "Java 21, SQL, JavaScript, C++",
      frameworks: "Spring Boot 3, Spring Security, Hibernate/JPA, JUnit 5, Mockito",
      databases: "PostgreSQL, MySQL, Redis",
      tools: "Maven, Docker, Swagger/OpenAPI, Git, IntelliJ IDEA",
    },
    education: [
      {
        id: "edu-f05",
        degree: "B.E. Computer Engineering",
        school: "COEP Technological University",
        location: "Pune",
        period: "2022 – 2026",
        score: "CGPA: 8.85 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f05",
        title: "Oracle Certified Associate · Java Programmer",
        date: "2025",
        detail: "Scored 94% on concurrency, streams, and JVM memory foundations.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-06",
    category: "fresher",
    roleTag: "Python & FastAPI Fresher",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "minimal-academic",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Ishita Bansal",
      headline: "Python Backend Developer · FastAPI, Celery, PostgreSQL & AI APIs",
      email: "ishita.bansal@example.com",
      phone: "+91 98180 66778",
      location: "Gurugram, India",
      linkedin: "linkedin.com/in/ishita-python",
      github: "github.com/ishita-py",
      website: "ishitabansal.dev",
      summary:
        "FastAPI and async Python developer experienced in designing high-concurrency Pydantic microservices, Celery background workers, and clean Pytest suites.",
    },
    experience: [
      {
        id: "exp-f06",
        company: "1mg Digital Health Lab",
        role: "Python Backend Intern",
        location: "Gurugram",
        period: "Jan 2026 – May 2026",
        tech: "Python 3.12 · FastAPI · Celery · Postgres",
        bullets:
          "Automated PDF lab-report extraction pipeline via async Celery queues processing 3,000+ reports daily.\nBuilt Pytest integration fixtures lifting API endpoint branch coverage from 52% to 89%.",
      },
    ],
    projects: [
      {
        id: "proj-f06",
        title: "PyWatch — Async Website Uptime & SSL Monitor",
        liveUrl: "pywatch-monitor.fly.dev",
        repoUrl: "github.com/ishita-py/pywatch",
        period: "2026",
        tech: "FastAPI · asyncio · TimescaleDB",
        bullets:
          "Checked 500 endpoints/minute concurrently using `httpx.AsyncClient` without thread starvation.\nTriggered multi-channel Discord & Email alerts on 5xx spikes or TLS expiry <7 days.",
      },
    ],
    skills: {
      languages: "Python 3.12, SQL, JavaScript, Bash",
      frameworks: "FastAPI, Django, SQLAlchemy, Pydantic, Pytest, Celery",
      databases: "PostgreSQL, Redis, SQLite",
      tools: "Docker, Ruff, GitHub Actions, Fly.io, Postman",
    },
    education: [
      {
        id: "edu-f06",
        degree: "B.Tech Computer Science",
        school: "IGDTUW Delhi",
        location: "New Delhi",
        period: "2022 – 2026",
        score: "CGPA: 9.1 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f06",
        title: "PyCon India Student Scholar",
        date: "2025",
        detail: "Presented lightning talk on structured concurrency in Python asyncio.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-07",
    category: "fresher",
    roleTag: "Android Kotlin Developer",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "sidebar-two-col",
    recommendedAccent: "teal",
    personal: {
      fullName: "Pranav Joshi",
      headline: "Android Engineer · Kotlin, Jetpack Compose, Coroutines & Room",
      email: "pranav.android@example.com",
      phone: "+91 98220 77889",
      location: "Indore, India",
      linkedin: "linkedin.com/in/pranav-kotlin",
      github: "github.com/pranav-droid",
      website: "pranavjoshi.dev",
      summary:
        "Native Android developer crafting smooth 60fps Jetpack Compose apps with Clean MVVM architecture, offline-first Room sync, and Play Store production releases.",
    },
    experience: [
      {
        id: "exp-f07",
        company: "CRED Campus Studio",
        role: "Android Intern",
        location: "Bengaluru · Remote",
        period: "Feb 2026 – Jun 2026",
        tech: "Kotlin · Jetpack Compose · Hilt · Flow",
        bullets:
          "Migrated 4 XML payment screens to declarative Jetpack Compose cutting UI code lines by 45%.\nReduced cold app startup latency by 280ms via Baseline Profiles and lazy DI initialization.",
      },
    ],
    projects: [
      {
        id: "proj-f07",
        title: "SplitMate Offline — Hostel Expense Tracker",
        liveUrl: "play.google.com/store/apps/demo",
        repoUrl: "github.com/pranav-droid/splitmate",
        period: "2026",
        tech: "Kotlin · Room DB · WorkManager",
        bullets:
          "Published Material 3 app reaching 2,500+ Play Store downloads with 4.7 average rating.\nBuilt WorkManager conflict-free sync engine syncing offline splits cleanly once Wi-Fi reconnects.",
      },
    ],
    skills: {
      languages: "Kotlin, Java, SQL",
      frameworks: "Jetpack Compose, Coroutines, StateFlow, Hilt/Dagger, Retrofit, Room",
      databases: "SQLite / Room, Firebase Firestore",
      tools: "Android Studio, LeakCanary, Baseline Profiles, Git",
    },
    education: [
      {
        id: "edu-f07",
        degree: "B.Tech Computer Science",
        school: "SGSITS Indore",
        location: "Indore",
        period: "2022 – 2026",
        score: "CGPA: 8.6 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f07",
        title: "Google Developer Student Club (GDSC) Android Lead",
        date: "2025",
        detail: "Trained 180+ sophomores on Kotlin Compose & Material 3 workshops.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-08",
    category: "fresher",
    roleTag: "Flutter Mobile Grad",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "teal-header",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Meera Krishnan",
      headline: "Flutter Developer · Dart, Riverpod, Clean Architecture & Firebase",
      email: "meera.flutter@example.com",
      phone: "+91 98400 88990",
      location: "Chennai, India",
      linkedin: "linkedin.com/in/meera-flutter",
      github: "github.com/meera-apps",
      website: "meerakrishnan.dev",
      summary:
        "Cross-platform Flutter engineer skilled in smooth custom painters, Riverpod state management, and native Android/iOS deployment pipelines.",
    },
    experience: [
      {
        id: "exp-f08",
        company: "Swiggy Minis Campus Partner",
        role: "Mobile App Intern",
        location: "Remote",
        period: "Jan 2026 – Apr 2026",
        tech: "Flutter · Dart · Riverpod · REST",
        bullets:
          "Built merchant order sound alerts & thermal receipt PDF preview boosting merchant order acceptance by 22%.\nEliminated scroll jank across 200-item catalog grids via `ListView.builder` key caching.",
      },
    ],
    projects: [
      {
        id: "proj-f08",
        title: "VocaDrill — Offline Spaced Vocabulary Flashcards",
        liveUrl: "github.com/meera-apps/vocadrill",
        repoUrl: "github.com/meera-apps/vocadrill",
        period: "2026",
        tech: "Flutter · Isar DB · Custom Animations",
        bullets:
          "Implemented fluid card-swipe gestures + SM-2 spaced repetition storing 3,000+ words offline in Isar.\nConfigured Codemagic CI generating signed APK & TestFlight builds on every tag.",
      },
    ],
    skills: {
      languages: "Dart, Kotlin, Swift (Basics), JavaScript",
      frameworks: "Flutter, Riverpod, Bloc, GoRouter, Dio",
      databases: "Isar, Hive, Firebase Firestore, Supabase",
      tools: "Codemagic, Android Studio, Xcode, Figma, Git",
    },
    education: [
      {
        id: "edu-f08",
        degree: "B.E. Computer Science",
        school: "CEG Anna University",
        location: "Chennai",
        period: "2022 – 2026",
        score: "CGPA: 9.05 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f08",
        title: "Finalist · Flutter Forward Build Challenge",
        date: "2025",
        detail: "Built accessibility voice-navigated transit app for visually impaired commuters.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-09",
    category: "fresher",
    roleTag: "DevOps & CI/CD Junior",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "slate",
    personal: {
      fullName: "Rohan Chatterjee",
      headline: "Junior DevOps Engineer · Docker, Linux, GitHub Actions & Terraform",
      email: "rohan.devops@example.com",
      phone: "+91 98300 99001",
      location: "Hyderabad, India",
      linkedin: "linkedin.com/in/rohan-devops",
      github: "github.com/rohan-infra",
      website: "rohanchatterjee.cloud",
      summary:
        "DevOps & Linux enthusiast focused on reproducible Docker multi-stage builds, Terraform IaC modules, and zero-downtime GitHub Actions deployment pipelines.",
    },
    experience: [
      {
        id: "exp-f09",
        company: "Atlassian Student Cloud Lab",
        role: "Platform / DevOps Intern",
        location: "Bengaluru · Hybrid",
        period: "Jan 2026 – Jun 2026",
        tech: "Docker · GitHub Actions · Terraform · AWS",
        bullets:
          "Reduced Node/Next.js Docker image footprint from 1.1 GB to 145 MB using multi-stage Alpine distroless builds.\nAutomated ephemeral preview environments on PR open, saving team QA 6+ hours/week.",
      },
    ],
    projects: [
      {
        id: "proj-f09",
        title: "Zero-Downtime VPS Deploy CLI + Prometheus Stack",
        liveUrl: "github.com/rohan-infra/shipyard-cli",
        repoUrl: "github.com/rohan-infra/shipyard-cli",
        period: "2026",
        tech: "Go / Bash · Caddy · Docker Compose · Grafana",
        bullets:
          "Built blue-green container switcher behind Caddy health checks eliminating deploy drops.\nPre-packaged Grafana + Node Exporter dashboards tracking CPU, RAM, and TLS cert expiry.",
      },
    ],
    skills: {
      languages: "Bash, YAML, HCL (Terraform), Python, Go (Basics)",
      frameworks: "Docker, Kubernetes (kind/EKS), GitHub Actions, Nginx/Caddy",
      databases: "PostgreSQL Backups, AWS S3, Prometheus / Loki",
      tools: "Linux (Ubuntu/Alpine), AWS CLI, Terraform, Grafana",
    },
    education: [
      {
        id: "edu-f09",
        degree: "B.Tech Electronics & Computer Science",
        school: "NIT Durgapur",
        location: "Durgapur",
        period: "2022 – 2026",
        score: "CGPA: 8.5 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f09",
        title: "AWS Certified Cloud Practitioner + KCNA",
        date: "2025",
        detail: "Verified cloud networking, IAM least privilege, and Kubernetes fundamentals.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-10",
    category: "fresher",
    roleTag: "Cloud AWS Junior",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "navy",
    personal: {
      fullName: "Sneha Reddy",
      headline: "Junior Cloud Engineer · AWS Serverless, Lambda, S3 & Cloudflare",
      email: "sneha.cloud@example.com",
      phone: "+91 98490 12340",
      location: "Hyderabad, India",
      linkedin: "linkedin.com/in/sneha-aws",
      github: "github.com/sneha-cloud",
      website: "snehareddy.cloud",
      summary:
        "AWS Solutions Architect – Associate certified graduate specializing in serverless event-driven backends, CloudFront edge caching, and FinOps cost optimization.",
    },
    experience: [
      {
        id: "exp-f10",
        company: "ClearTax Cloud Team",
        role: "Cloud Infrastructure Intern",
        location: "Bengaluru",
        period: "Jan 2026 – May 2026",
        tech: "AWS Lambda · API Gateway · S3 · DynamoDB",
        bullets:
          "Built serverless PDF invoice thumbnailer via S3 events + SQS DLQ retries processing 50K files under $4/mo.\nAudited untagged EC2/EBS test snapshots cutting staging monthly bill by 28%.",
      },
    ],
    projects: [
      {
        id: "proj-f10",
        title: "Serverless Multi-Region Form & Lead Pipeline",
        liveUrl: "github.com/sneha-cloud/edge-leads",
        repoUrl: "github.com/sneha-cloud/edge-leads",
        period: "2026",
        tech: "Cloudflare Workers · D1 · AWS SES",
        bullets:
          "Designed edge rate-limited webhook forwarder maintaining <35ms global P95 write latency.\nConfigured automated S3 glacier cold archive exports with KMS encryption.",
      },
    ],
    skills: {
      languages: "Python, TypeScript, SQL, HCL",
      frameworks: "AWS SAM, Serverless Framework, Cloudflare Workers, Terraform",
      databases: "DynamoDB, RDS Postgres, S3, CloudFront",
      tools: "AWS IAM, CloudWatch, FinOps Explorer, Git",
    },
    education: [
      {
        id: "edu-f10",
        degree: "B.Tech Computer Science",
        school: "IIIT Hyderabad (Dual / B.Tech Track)",
        location: "Hyderabad",
        period: "2022 – 2026",
        score: "CGPA: 8.9 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f10",
        title: "AWS Certified Solutions Architect – Associate",
        date: "2026",
        detail: "Designed high-availability VPC subnets, ALB routing, and DynamoDB GSIs.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-11",
    category: "fresher",
    roleTag: "Data Analyst Fresher",
    yoe: "Fresher · Analytics",
    recommendedTemplate: "sidebar-two-col",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Nikhil Agarwal",
      headline: "Data Analyst · SQL, Python (Pandas), Power BI & Funnel Metrics",
      email: "nikhil.data@example.com",
      phone: "+91 98290 23451",
      location: "Jaipur, India",
      linkedin: "linkedin.com/in/nikhil-analytics",
      github: "github.com/nikhil-sql",
      website: "nikhilagarwal.in",
      summary:
        "Analytical engineering graduate turning messy behavioral logs into clear cohort retention metrics, A/B funnel insights, and executive Power BI dashboards.",
    },
    experience: [
      {
        id: "exp-f11",
        company: "Meesho Growth Analytics",
        role: "Data Analyst Intern",
        location: "Bengaluru · Remote",
        period: "Jan 2026 – May 2026",
        tech: "SQL (Window Functions) · Python · Power BI",
        bullets:
          "Analyzed checkout drop-off funnel across 1.5M seller events pinpointing OTP delay churn saving 6% conversion.\nAutomated daily SQL + Pandas KPI email digest replacing 2 hours of manual Excel copy-paste.",
      },
    ],
    projects: [
      {
        id: "proj-f11",
        title: "UPI Merchant Churn & Cohort LTV Dashboard",
        liveUrl: "github.com/nikhil-sql/cohort-bi",
        repoUrl: "github.com/nikhil-sql/cohort-bi",
        period: "2026",
        tech: "DuckDB · Pandas · Plotly / Power BI",
        bullets:
          "Processed 500K synthetic merchant transactions computing RFM segmentation cleanly in DuckDB.\nBuilt executive slicer filters spotting festive season retention lift across Tier-2 cities.",
      },
    ],
    skills: {
      languages: "SQL (CTEs, Window Functions), Python, R (Basics)",
      frameworks: "Pandas, NumPy, Matplotlib, Plotly, scikit-learn",
      databases: "PostgreSQL, BigQuery, DuckDB, Snowflake (Basics)",
      tools: "Power BI, Tableau, Excel (Pivot/PowerQuery), Git",
    },
    education: [
      {
        id: "edu-f11",
        degree: "B.Tech Data Engineering",
        school: "MNIT Jaipur",
        location: "Jaipur",
        period: "2022 – 2026",
        score: "CGPA: 8.75 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f11",
        title: "Google Data Analytics Professional Certificate",
        date: "2025",
        detail: "Completed capstone on bike-share demand seasonality & pricing splits.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-12",
    category: "fresher",
    roleTag: "ML & Data Science Grad",
    yoe: "Fresher · ML Research",
    recommendedTemplate: "minimal-academic",
    recommendedAccent: "slate",
    personal: {
      fullName: "Tanvi Kapoor",
      headline: "Junior Machine Learning Engineer · PyTorch, Scikit-Learn & NLP",
      email: "tanvi.ml@example.com",
      phone: "+91 98102 34562",
      location: "New Delhi, India",
      linkedin: "linkedin.com/in/tanvi-kapoor-ml",
      github: "github.com/tanvi-pytorch",
      website: "tanvikapoor.ml",
      summary:
        "Machine Learning graduate experienced in tabular feature engineering, fine-tuning BERT encoders cleanly, and serving quantized ONNX models under tight p95 latency SLAs.",
    },
    experience: [
      {
        id: "exp-f12",
        company: "Sarvam Research Group",
        role: "ML Engineering Intern",
        location: "Bengaluru",
        period: "Jan 2026 – Jun 2026",
        tech: "PyTorch · HuggingFace · ONNX Runtime",
        bullets:
          "Built & fine-tuned DistilBERT Hinglish intent classifier improving F1 score from 0.79 to 0.91 across noisy chats.\nOptimized inference graph to INT8 reducing CPU serving latency from 95ms to 19ms.",
      },
    ],
    projects: [
      {
        id: "proj-f12",
        title: "Credit Risk Explainability Engine with SHAP",
        liveUrl: "github.com/tanvi-pytorch/credit-shap",
        repoUrl: "github.com/tanvi-pytorch/credit-shap",
        period: "2026",
        tech: "XGBoost · LightGBM · FastAPI · SHAP",
        bullets:
          "Engineered calibrated gradient-boosted scorer achieving 0.87 ROC-AUC while eliminating data leakage.\nRendered per-applicant top-3 positive/negative feature attributions cleanly in FastAPI UI.",
      },
    ],
    skills: {
      languages: "Python, SQL, C++",
      frameworks: "PyTorch, scikit-learn, XGBoost, HuggingFace Transformers, FastAPI",
      databases: "PostgreSQL, FAISS, Weights & Biases",
      tools: "Jupyter, ONNX Runtime, Docker, Git",
    },
    education: [
      {
        id: "edu-f12",
        degree: "B.Tech Mathematics & Computing",
        school: "NSUT Delhi",
        location: "New Delhi",
        period: "2022 – 2026",
        score: "CGPA: 9.15 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f12",
        title: "Kaggle Expert · 2 Silver Medals",
        date: "2025",
        detail: "Ranked Top 3% in NLP classification and tabular time-series benchmarks.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-13",
    category: "fresher",
    roleTag: "SDET / QA Automation",
    yoe: "Fresher · QA Engineer",
    recommendedTemplate: "modern-indigo",
    recommendedAccent: "teal",
    personal: {
      fullName: "Arjun Malhotra",
      headline: "Junior SDET · Playwright, Cypress, REST Assured & CI Testing",
      email: "arjun.qa@example.com",
      phone: "+91 98711 45673",
      location: "Chandigarh, India",
      linkedin: "linkedin.com/in/arjun-sdet",
      github: "github.com/arjun-qa",
      website: "arjunqa.dev",
      summary:
        "Quality-focused CS grad writing zero-flakiness Playwright E2E suites, contract API regression tests, and GitHub Actions parallel sharding pipelines.",
    },
    experience: [
      {
        id: "exp-f13",
        company: "Postman Campus QA",
        role: "SDET Intern",
        location: "Bengaluru · Remote",
        period: "Jan 2026 – May 2026",
        tech: "Playwright · TypeScript · Postman Newman · GitHub Actions",
        bullets:
          "Built 65 role-based Playwright specs eliminating flaky sleep waits and cutting test suite runtime by 48%.\nCaught 14 critical mobile viewport overflow & auth race regressions prior to sprint release.",
      },
    ],
    projects: [
      {
        id: "proj-f13",
        title: "FlakeGuard — Visual Diff & API Contract Test Runner",
        liveUrl: "github.com/arjun-qa/flakeguard",
        repoUrl: "github.com/arjun-qa/flakeguard",
        period: "2026",
        tech: "Playwright · Vitest · Zod",
        bullets:
          "Engineered UI snapshot comparisons with strict Zod API response contract validation in single pipeline.\nDelivered HTML trace reports flagging exact console/network errors per PR.",
      },
    ],
    skills: {
      languages: "TypeScript, JavaScript, Java, SQL",
      frameworks: "Playwright, Cypress, Vitest, Jest, REST Assured, Selenium",
      databases: "PostgreSQL, JSON Fixtures, HAR Mocks",
      tools: "GitHub Actions, BrowserStack, Postman, Jira, Allure Reports",
    },
    education: [
      {
        id: "edu-f13",
        degree: "B.E. Computer Science",
        school: "PEC Chandigarh",
        location: "Chandigarh",
        period: "2022 – 2026",
        score: "CGPA: 8.65 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f13",
        title: "ISTQB Foundation Level Certified",
        date: "2025",
        detail: "Applied boundary value analysis & risk-based test matrices across Agile squads.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-14",
    category: "fresher",
    roleTag: "Cybersecurity & AppSec",
    yoe: "Fresher · Security",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "crimson",
    personal: {
      fullName: "Siddharth Menon",
      headline: "Junior AppSec Analyst · OWASP Top 10, Burp Suite & Secure Code",
      email: "sid.sec@example.com",
      phone: "+91 98470 56784",
      location: "Thiruvananthapuram, India",
      linkedin: "linkedin.com/in/sid-appsec",
      github: "github.com/sid-sec",
      website: "sidmenon.sec",
      summary:
        "Security-minded developer experienced in OWASP threat modeling, JWT/CSRF audit testing, secret leak automation, and fixing IDOR/SQLi flaws safely.",
    },
    experience: [
      {
        id: "exp-f14",
        company: "HackerOne / Bugcrowd Student Program",
        role: "Security Research Intern",
        location: "Remote",
        period: "Nov 2025 – Apr 2026",
        tech: "Burp Suite · OWASP ZAP · Python · Node.js",
        bullets:
          "Responsibly disclosed 7 valid Medium/High vulnerabilities (IDOR, SSRF, Open Redirect) with clear patch PRs.\nAudited internal REST APIs enforcing strict Postgres RLS & HMAC webhook verification.",
      },
    ],
    projects: [
      {
        id: "proj-f14",
        title: "KeyVault Sentinel — Pre-Commit Entropy Secret Scanner",
        liveUrl: "github.com/sid-sec/keyvault-cli",
        repoUrl: "github.com/sid-sec/keyvault-cli",
        period: "2026",
        tech: "TypeScript · Shannon Entropy · Git Hooks",
        bullets:
          "Detected leaked AWS/Razorpay/Supabase tokens cleanly before commits while whitelisting test stubs.\nCut false-positive developer alerts by 62% via context heuristics.",
      },
    ],
    skills: {
      languages: "Python, TypeScript, Bash, SQL",
      frameworks: "OWASP Top 10, SAST/DAST, Semgrep, OAuth 2.1 / PKCE",
      databases: "PostgreSQL RLS, Redis ACL",
      tools: "Burp Suite, Wireshark, Nmap, Kali Linux, GitHub Dependabot",
    },
    education: [
      {
        id: "edu-f14",
        degree: "B.Tech Cyber Security Specialization",
        school: "CET Trivandrum",
        location: "Thiruvananthapuram",
        period: "2022 – 2026",
        score: "CGPA: 8.8 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f14",
        title: "Top 2% TryHackMe + Hall of Fame Acknowledgement",
        date: "2025",
        detail: "Recognized on 2 Indian FinTech VDP boards for responsible disclosure.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-15",
    category: "fresher",
    roleTag: "UI/UX & Design Engineer",
    yoe: "Fresher · Frontend/UI",
    recommendedTemplate: "novo-functional",
    recommendedAccent: "crimson",
    personal: {
      fullName: "Pooja Sharma",
      headline: "Design Engineer · Figma Design Systems, React, Tailwind & A11y",
      email: "pooja.design@example.com",
      phone: "+91 98260 67895",
      location: "Ahmedabad, India",
      linkedin: "linkedin.com/in/pooja-design-eng",
      github: "github.com/pooja-ui",
      website: "poojasharma.design",
      summary:
        "Bridging UI/UX craft and React engineering—building crisp Figma token libraries, interactive Radix/Tailwind components, and smooth mobile-first micro-interactions.",
    },
    experience: [
      {
        id: "exp-f15",
        company: "Zoho Design Lab",
        role: "UI/UX Engineering Intern",
        location: "Chennai · Remote",
        period: "Jan 2026 – May 2026",
        tech: "Figma Variables · React · Radix UI · CSS",
        bullets:
          "Built 18 accessible React component primitives synced 1:1 with Figma light/dark OKLCH tokens.\nRedesigned onboarding flow via user usability sessions cutting task drop-off by 27%.",
      },
    ],
    projects: [
      {
        id: "proj-f15",
        title: "TokenGuard — Live Contrast & Design Drift Checker",
        liveUrl: "tokenguard.vercel.app",
        repoUrl: "github.com/pooja-ui/tokenguard",
        period: "2026",
        tech: "React 19 · PostCSS · Storybook",
        bullets:
          "Scanned Tailwind JSX files to swap rogue hex colors into semantic dark/light CSS variables cleanly.\nPublished interactive Storybook documentation tested cleanly at 375px & 1440px.",
      },
    ],
    skills: {
      languages: "HTML5, CSS3/OKLCH, JavaScript, TypeScript",
      frameworks: "React, Tailwind CSS, Radix UI, Framer Motion, Storybook",
      databases: "JSON Design Tokens, Supabase",
      tools: "Figma, FigJam, Maze Usability, Axe DevTools, Git",
    },
    education: [
      {
        id: "edu-f15",
        degree: "B.Des / B.Tech Human-Centered Computing",
        school: "DAIICT Gandhinagar",
        location: "Gandhinagar",
        period: "2022 – 2026",
        score: "CGPA: 8.95 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f15",
        title: "Winner · Adobe India UX Designathon",
        date: "2025",
        detail: "Crafted regional voice-first banking UI validated with first-time smartphone users.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-16",
    category: "fresher",
    roleTag: "C++ Systems & DSA Specialist",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "classic-serif",
    recommendedAccent: "slate",
    personal: {
      fullName: "Yashvardhan Singh",
      headline: "Software Engineer (C++20 · Algorithms · Linux Systems)",
      email: "yash.cpp@example.com",
      phone: "+91 98390 78906",
      location: "Kanpur, India",
      linkedin: "linkedin.com/in/yash-cpp",
      github: "github.com/yash-systems",
      website: "yashsingh.dev",
      summary:
        "Competitive programmer (Expert on Codeforces, 700+ DSA problems solved) with deep systems foundations in C++20 multithreading, memory allocators, and socket networking.",
    },
    experience: [
      {
        id: "exp-f16",
        company: "Tower Research Campus Workshop",
        role: "Systems C++ Intern",
        location: "Gurugram",
        period: "May 2025 – Jul 2025",
        tech: "C++20 · POSIX Sockets · perf · CMake",
        bullets:
          "Implemented lock-free ring buffer logging reducing telemetry serialization overhead by 55%.\nProfiled cache misses via Linux `perf` optimizing hot matching loops.",
      },
    ],
    projects: [
      {
        id: "proj-f16",
        title: "MiniRedis — Multithreaded In-Memory RESP Server",
        liveUrl: "github.com/yash-systems/miniredis",
        repoUrl: "github.com/yash-systems/miniredis",
        period: "2026",
        tech: "C++20 · epoll · Catch2 Tests",
        bullets:
          "Built non-blocking `epoll` event loop supporting GET/SET/EXPIRE TTL & AOF persistence cleanly.\nSustained 45K req/sec on single thread with zero Valgrind memory leaks.",
      },
    ],
    skills: {
      languages: "C++20, C, Python, SQL",
      frameworks: "STL, Boost.Asio, CMake, Catch2, POSIX Threads",
      databases: "SQLite Internals, RocksDB",
      tools: "GDB, Valgrind, Linux perf, Git",
    },
    education: [
      {
        id: "edu-f16",
        degree: "B.Tech Computer Science",
        school: "NIT Allahabad (MNNIT)",
        location: "Prayagraj",
        period: "2022 – 2026",
        score: "CGPA: 9.25 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f16",
        title: "ICPC Asia Regionalist · Codeforces Expert (1780)",
        date: "2025",
        detail: "Ranked Top 80 teams nationally out of 2,400+ collegiate squads.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-17",
    category: "fresher",
    roleTag: "Django & DRF Backend Grad",
    yoe: "Fresher · 2026 Grad",
    recommendedTemplate: "modern-indigo",
    recommendedAccent: "violet",
    personal: {
      fullName: "Kavya Nair",
      headline: "Python & Django Developer · DRF, PostgreSQL & Tailwind",
      email: "kavya.django@example.com",
      phone: "+91 98950 89017",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/kavya-django",
      github: "github.com/kavya-py",
      website: "kavyanair.dev",
      summary:
        "Django & Django REST Framework developer experienced in multi-tenant ORM optimization, Celery background jobs, and secure RBAC admin portals.",
    },
    experience: [
      {
        id: "exp-f17",
        company: "Zerodha Campus Tech Fellowship",
        role: "Django Backend Intern",
        location: "Remote",
        period: "Jan 2026 – May 2026",
        tech: "Django 5 · DRF · PostgreSQL · Redis",
        bullets:
          "Eliminated N+1 queryset queries using `select_related` cutting dashboard page SQL load by 78%.\nBuilt CSV/PDF tax portfolio generator asynchronously using Celery Beat.",
      },
    ],
    projects: [
      {
        id: "proj-f17",
        title: "ClinicQueue — Doctor Token & SMS Slot Booking SaaS",
        liveUrl: "clinicqueue-demo.in",
        repoUrl: "github.com/kavya-py/clinicqueue",
        period: "2026",
        tech: "Django · HTMX · PostgreSQL",
        bullets:
          "Shipped multi-clinic appointment booking handling concurrent atomic slot reservations cleanly.\nAchieved snappy zero-reload queue updates using lightweight HTMX partials.",
      },
    ],
    skills: {
      languages: "Python, SQL, HTML5, CSS3, JavaScript",
      frameworks: "Django 5, Django REST Framework, Celery, HTMX, Tailwind CSS",
      databases: "PostgreSQL, Redis",
      tools: "Docker, Django Debug Toolbar, Pytest, Git, AWS EC2",
    },
    education: [
      {
        id: "edu-f17",
        degree: "B.Tech Information Science",
        school: "PES University",
        location: "Bengaluru",
        period: "2022 – 2026",
        score: "CGPA: 8.9 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f17",
        title: "Django Girls Coach & Mentor",
        date: "2025",
        detail: "Guided 45 beginners to build and deploy their first database-backed web apps.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-18",
    category: "fresher",
    roleTag: "Embedded & IoT Systems",
    yoe: "Fresher · ECE / CS",
    recommendedTemplate: "minimal-academic",
    recommendedAccent: "teal",
    personal: {
      fullName: "Aditya Verma",
      headline: "Embedded & IoT Engineer · Embedded C, ESP32, MQTT & Edge AI",
      email: "aditya.iot@example.com",
      phone: "+91 98270 90128",
      location: "Bhopal, India",
      linkedin: "linkedin.com/in/aditya-embedded",
      github: "github.com/aditya-esp32",
      website: "adityaverma.io",
      summary:
        "Electronics & CS graduate building low-power ESP32/STM32 firmware, real-time MQTT telemetry pipelines, and TinyML vibration anomaly detectors.",
    },
    experience: [
      {
        id: "exp-f18",
        company: "Ather Energy Embedded Lab",
        role: "Firmware Engineering Intern",
        location: "Bengaluru",
        period: "Jan 2026 – Jun 2026",
        tech: "Embedded C · FreeRTOS · CAN Bus · Python",
        bullets:
          "Built CAN frame parser diagnostics tool catching battery BMS telemetry checksum drops 4x faster.\nReduced ESP32 deep-sleep wake power draw by 26% via timer clock tuning.",
      },
    ],
    projects: [
      {
        id: "proj-f18",
        title: "TinyML Pump Vibration Anomaly Guard",
        liveUrl: "github.com/aditya-esp32/tinyml-pump",
        repoUrl: "github.com/aditya-esp32/tinyml-pump",
        period: "2026",
        tech: "ESP32 · TFLite Micro · MQTT · React HUD",
        bullets:
          "Ran quantized FFT + neural classifier directly on ESP32 in 18 KB RAM without continuous Wi-Fi streaming.\nPushed live fault alerts via MQTT to a responsive React telemetry dashboard.",
      },
    ],
    skills: {
      languages: "C, C++, Python, TypeScript (Dashboard)",
      frameworks: "FreeRTOS, ESP-IDF, STM32 HAL, TFLite Micro, MQTT",
      databases: "InfluxDB, TimescaleDB",
      tools: "Logic Analyzer, Oscilloscope, PlatformIO, KiCad, Git",
    },
    education: [
      {
        id: "edu-f18",
        degree: "B.Tech Electronics & Communication",
        school: "MANIT Bhopal",
        location: "Bhopal",
        period: "2022 – 2026",
        score: "CGPA: 8.7 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f18",
        title: "Winner · Texas Instruments Innovation Challenge",
        date: "2025",
        detail: "Designed solar micro-grid load balancer with automated fault isolation.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-19",
    category: "fresher",
    roleTag: "Web3 & Solidity Developer",
    yoe: "Fresher · Protocol",
    recommendedTemplate: "compact-mono",
    recommendedAccent: "violet",
    personal: {
      fullName: "Harshita Jain",
      headline: "Smart Contract & Web3 Engineer · Solidity, Foundry, Wagmi & Next.js",
      email: "harshita.web3@example.com",
      phone: "+91 98119 01239",
      location: "Bengaluru, India",
      linkedin: "linkedin.com/in/harshita-web3",
      github: "github.com/harshita-sol",
      website: "harshitajain.xyz",
      summary:
        "Smart contract developer specializing in gas-optimized Solidity protocols, comprehensive Foundry fuzz testing, and intuitive Viem/Wagmi dApp frontends.",
    },
    experience: [
      {
        id: "exp-f19",
        company: "Polygon Fellowship Cohort",
        role: "Protocol Engineering Fellow",
        location: "Remote",
        period: "Nov 2025 – Mar 2026",
        tech: "Solidity · Foundry · Next.js · Viem",
        bullets:
          "Wrote invariant & fuzz tests achieving 100% branch coverage on ERC-4626 escrow vault contracts.\nReduced deployment & swap call gas cost by 22% via custom error codes and storage packing.",
      },
    ],
    projects: [
      {
        id: "proj-f19",
        title: "MilestonePay — Freelancer Trustless Escrow Vault",
        liveUrl: "milestonepay-eth.vercel.app",
        repoUrl: "github.com/harshita-sol/milestonepay",
        period: "2026",
        tech: "Solidity · Foundry · Next.js · RainbowKit",
        bullets:
          "Built dispute-safe milestone release contracts audited via Slither zero-high warnings.\nCreated clean mobile Wagmi UI supporting USDC testnet deposits in 2 clicks.",
      },
    ],
    skills: {
      languages: "Solidity, TypeScript, JavaScript, Rust (Anchor Basics)",
      frameworks: "Foundry, Hardhat, Viem, Wagmi, Next.js, OpenZeppelin",
      databases: "The Graph Subgraphs, IPFS, PostgreSQL",
      tools: "Slither, Tenderly, MetaMask SDK, Git",
    },
    education: [
      {
        id: "edu-f19",
        degree: "B.Tech Computer Science",
        school: "BITS Pilani (Goa Campus)",
        location: "Goa",
        period: "2022 – 2026",
        score: "CGPA: 8.85 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f19",
        title: "ETHIndia Bounty Winner",
        date: "2025",
        detail: "Awarded Best Developer UX track for gasless account-abstraction wallet onboarding.",
      },
    ],
  }),
  makeResumeSample({
    id: "fresher-20",
    category: "fresher",
    roleTag: "Technical Solutions & Product Grad",
    yoe: "Fresher · SaaS Tech",
    recommendedTemplate: "novo-functional",
    recommendedAccent: "indigo",
    personal: {
      fullName: "Varun Khanna",
      headline: "Solutions Engineer · APIs, Webhooks, SQL Debugging & Customer Engineering",
      email: "varun.se@example.com",
      phone: "+91 98104 11220",
      location: "Mumbai, India",
      linkedin: "linkedin.com/in/varun-solutions",
      github: "github.com/varun-api",
      website: "varunkhanna.dev",
      summary:
        "Customer-facing technical graduate combining JavaScript/Python scripting, REST API debugging, and crisp architecture walkthroughs to unblock SaaS enterprise integrations.",
    },
    experience: [
      {
        id: "exp-f20",
        company: "BrowserStack Campus Solutions",
        role: "Technical Solutions Intern",
        location: "Mumbai",
        period: "Jan 2026 – May 2026",
        tech: "REST APIs · Node.js · cURL · Chrome DevTools",
        bullets:
          "Resolved 120+ customer SDK/webhook integration tickets keeping CSAT at 4.9 / 5.0.\nAuthored 15 runnable sample Postman collections reducing customer onboarding time by 35%.",
      },
    ],
    projects: [
      {
        id: "proj-f20",
        title: "HookReplay — Razorpay & Stripe Signature Sandbox",
        liveUrl: "hookreplay.vercel.app",
        repoUrl: "github.com/varun-api/hookreplay",
        period: "2026",
        tech: "Next.js · Node Crypto HMAC · Tailwind",
        bullets:
          "Built live webhook HMAC-SHA256 debugger helping devs catch raw-body parsing mismatches instantly.\nAdded 1-click cURL generator & error status troubleshooting playbook.",
      },
    ],
    skills: {
      languages: "JavaScript, Python, SQL, HTML5, Bash",
      frameworks: "Node.js, Next.js, REST / GraphQL, OAuth 2.0",
      databases: "PostgreSQL, MongoDB, Supabase",
      tools: "Postman, Chrome DevTools, Charles Proxy, Zendesk, Git",
    },
    education: [
      {
        id: "edu-f20",
        degree: "B.Tech Information Technology",
        school: "VJTI Mumbai",
        location: "Mumbai",
        period: "2022 – 2026",
        score: "CGPA: 8.6 / 10",
      },
    ],
    achievements: [
      {
        id: "ach-f20",
        title: "President · Entrepreneurship & Tech Consulting Cell",
        date: "2025",
        detail: "Coordinated 10+ live SaaS product teardown workshops with startup founders.",
      },
    ],
  }),
];
