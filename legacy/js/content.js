/* ------------------------------------------------------------------
   All the words on the site live here. Edit this file, refresh the
   browser, done. Anything in [square brackets] is a placeholder.
------------------------------------------------------------------- */
window.SITE = {
  name: "Sree Dharshan",
  logo: "sree_dharshan",
  year: 2026,

  // The contact form opens the visitor's email app addressed to this.
  email: "you@domain.com",

  roles: "Data engineer · Data scientist · AI engineer",
  intro:
    "I design data platforms and ship machine-learning systems that hold up in production.",

  about: {
    bio: "[Your bio goes here: a few lines on what you build, what you care about and the problems you like to solve, from messy raw data to models that ship.]",
    stack: ["python", "sql", "spark", "airflow", "dbt", "pytorch", "llm"],
    facts: [
      { k: "status", v: "[Open to roles and freelance work]" },
      { k: "location", v: "[City, Country]" },
      { k: "focus", v: "Data platforms and applied AI" }
    ]
  },

  projects: [
    { cat: "Data Engineering", title: "[Project title]", desc: "One or two lines on the problem, the approach and the result.", tags: ["spark", "airflow", "dbt"], link: "#/projects" },
    { cat: "Data Science",     title: "[Project title]", desc: "One or two lines on the problem, the approach and the result.", tags: ["python", "sklearn", "sql"], link: "#/projects" },
    { cat: "AI / LLM",         title: "[Project title]", desc: "One or two lines on the problem, the approach and the result.", tags: ["python", "rag", "llm"], link: "#/projects" },
    { cat: "Data Engineering", title: "[Project title]", desc: "One or two lines on the problem, the approach and the result.", tags: ["kafka", "aws", "terraform"], link: "#/projects" },
    { cat: "Data Science",     title: "[Project title]", desc: "One or two lines on the problem, the approach and the result.", tags: ["pandas", "forecasting"], link: "#/projects" },
    { cat: "AI / LLM",         title: "[Project title]", desc: "One or two lines on the problem, the approach and the result.", tags: ["pytorch", "evals", "llm"], link: "#/projects" }
  ],

  skillGroups: [
    { title: "01 / data_engineering", items: ["Python", "SQL", "Spark", "Airflow", "dbt", "Kafka", "Snowflake", "Delta Lake"] },
    { title: "02 / data_science",     items: ["Pandas", "scikit-learn", "Statistics", "Experimentation", "Forecasting", "Feature eng."] },
    { title: "03 / ai_engineering",   items: ["PyTorch", "LLMs", "RAG", "LangChain", "Vector DBs", "Fine-tuning", "Evals"] },
    { title: "04 / cloud_&_tooling",  items: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "Git", "CI/CD"] }
  ],
  learning: "Agents · Streaming ML · Data contracts",

  jobs: [
    { when: "2024 — Present", role: "Senior Data / AI Engineer", org: "Company Name · City", points: ["Led design of the lakehouse and streaming platform", "Shipped LLM-powered features to production", "Cut pipeline cost and latency with measurable impact"], tags: ["spark", "airflow", "llm"] },
    { when: "2022 — 2024",    role: "Data Scientist",            org: "Company Name · City", points: ["Built forecasting and churn models used by product teams", "Ran experiments and shared insights with stakeholders"], tags: ["python", "sklearn", "sql"] },
    { when: "2020 — 2022",    role: "Data Engineer",             org: "Company Name · City", points: ["Owned ETL pipelines and the analytics warehouse", "Introduced testing and monitoring for data quality"], tags: ["dbt", "kafka", "aws"] },
    { when: "2016 — 2020",    role: "B.Tech, Computer Science",  org: "University Name",     points: ["Focus on machine learning and distributed systems"], tags: ["education"] }
  ],

  contacts: [
    { k: "email",    v: "you@domain.com",            href: "mailto:you@domain.com" },
    { k: "github",   v: "github.com/username",       href: "https://github.com/username" },
    { k: "linkedin", v: "linkedin.com/in/username",  href: "https://linkedin.com/in/username" },
    { k: "location", v: "[City, Country]" },
    { k: "status",   v: "[Open to roles and freelance work]" }
  ],

  socials: [
    { label: "github",   href: "https://github.com/username" },
    { label: "linkedin", href: "https://linkedin.com/in/username" },
    { label: "kaggle",   href: "https://kaggle.com/username" },
    { label: "email",    href: "mailto:you@domain.com" }
  ]
};
