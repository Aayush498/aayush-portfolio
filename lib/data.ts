export const profile = {
  name: "Aayush Jha",
  role: "Data Engineer & Backend Developer",
  tagline:
    "I build data pipelines and backend systems that survive contact with production.",
  location: "Delhi, India",
  email: "aayush59486jha@gmail.com",
  linkedin: "https://linkedin.com/in/aayush-jha-508453226",
  leetcode: "https://leetcode.com/holyhacker",
};

export const about = `Data Engineer at ZS Associates, currently elbow-deep in ETL pipelines and
master data management for pharma & life sciences clients. But that's just the day job — I'm a
full-stack developer at core, and I'm gearing up for a move into data science next. Before ZS, I
was shipping backend services and DevOps automation at a startup. I like systems that move
billions of rows without falling over, and I occasionally captain a cricket team.`;

export const skillGroups = [
  {
    label: "Programming & Querying",
    skills: ["Python", "SQL", "JavaScript", "TypeScript", "C/C++", "Bash"],
  },
  {
    label: "Frontend & Full-Stack",
    skills: ["React", "Next.js", "Tailwind CSS", "Responsive Design", "Jest"],
  },
  {
    label: "Data Engineering & ETL",
    skills: [
      "PySpark",
      "boto3",
      "Presto/Trino",
      "Spark SQL",
      "Hive",
      "ETL Pipeline Design",
      "Data Validation",
    ],
  },
  {
    label: "Databases & Big Data",
    skills: ["Snowflake", "PostgreSQL", "Query Optimization", "Large-Scale Data Processing"],
  },
  {
    label: "Data Science & ML",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib/Seaborn",
      "Jupyter",
      "Supervised Learning",
      "Random Forest",
      "Logistic Regression",
      "Feature Engineering",
      "Model Evaluation",
      "EDA",
      "Statistical Analysis",
    ],
  },
  {
    label: "Backend & Cloud",
    skills: ["Node.js", "NestJS", "REST APIs", "AWS (EC2, S3, RDS)", "Azure", "Docker"],
  },
  {
    label: "Tools & DevOps",
    skills: ["CI/CD Automation", "Monitoring", "Git", "Linux", "Jira"],
  },
];

export const experience = [
  {
    company: "ZS Associates",
    role: "Associate, Platform Services",
    sub: "Data Engineering, Platform Services (PPS) — Pharmaceutical & Life Sciences",
    period: "Aug 2025 — Present",
    bullets: [
      "Designed and maintained scalable ETL pipelines and data workflows on AWS (S3, SFTP) and ZS's Zaidyn Data Hub, processing high-volume Veeva CRM/Network and healthcare datasets using PySpark, boto3, Python, and SQL.",
      "Built automation services for data ingestion, validation, and transformation, improving processing efficiency by 60%.",
      "Engineered HCP/HCO master data management (MDM) and Data Change Request (DCR) pipelines across multi-stage staging tables, deduplicating and reconciling records to ensure data integrity.",
      "Optimized complex Presto/Trino and Snowflake queries over billion-row datasets (4.8B+ rows), improving performance and large-scale workflow execution.",
      "Implemented data validation frameworks, anomaly detection, and logging; resolved pipeline failures and production issues, reducing resolution time by 30%.",
    ],
  },
  {
    company: "KollegeApply",
    role: "DevOps Engineer & Backend Developer",
    sub: "Backend & Platform Engineering — Remote",
    period: "Jan 2025 — Aug 2025",
    bullets: [
      "Built scalable backend services and REST APIs using Node.js, NestJS, and PostgreSQL supporting data-driven applications.",
      "Designed efficient database schemas and optimized queries, improving data retrieval latency and system performance.",
      "Performed data analysis on API logs and user behavior using SQL and Python to identify patterns and optimize performance.",
      "Implemented CI/CD pipelines, monitoring, and cloud deployments, and built dashboards tracking KPIs, system health, and data-quality metrics.",
    ],
  },
];

export const projects = [
  {
    title: "PPS Launchpad",
    subtitle: "AI Innovation Platform",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Microsoft Entra ID SSO"],
    description:
      "Contributed to an internal AI platform with enterprise SSO and Teams/Outlook/Zoom integrations for workflow automation.",
  },
  {
    title: "Prior Authorization Policy Extraction",
    subtitle: "LLM-based document pipeline",
    tech: ["Python", "pdfplumber", "Google Gemini"],
    description:
      "Built an LLM-based pipeline extracting structured policy parameters from PDFs into validated CSV output using deterministic JSON generation.",
  },
  {
    title: "Azure Blob Storage Explorer",
    subtitle: "Secure file management system",
    tech: ["React", "Node.js", "Express", "Azure SDK"],
    description:
      "Secure file-management system with server-side pagination, metadata handling, and data validation for large datasets.",
  },
];

export const achievements = [
  { value: 400, suffix: "+", label: "DSA problems solved across LeetCode, CodeChef & HackerRank" },
  { value: 8.4, suffix: "/10", label: "GPA in B.Tech Computer Science, USICT Delhi" },
  { value: 3, suffix: "", label: "Tournament wins as Captain, GGSIPU Cricket Team" },
];

export const education = {
  school: "University School of Information, Communication & Technology (USICT), Delhi",
  degree: "B.Tech in Computer Science and Engineering",
  period: "Jul 2021 — May 2025",
  gpa: "8.4 / 10",
};
