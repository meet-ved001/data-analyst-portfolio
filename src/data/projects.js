export const projects = [
  {
  id: 1,
  title: 'SQL Data Analytics Project',
  subtitle: 'T-SQL | Star Schema Data Warehouse',
  category: ['SQL', 'Data Analytics'],
  featured: true,
  tags: ['T-SQL', 'SQL Server', 'Window Functions', 'CTEs', 'SSMS'],
  emoji: '🗄️',
  color: 'from-blue-500 to-indigo-700',
  description: 'End-to-end SQL analytics project built on a star-schema data warehouse in SQL Server — covering exploratory analysis, time-series trends, year-over-year performance, and two reusable reporting views with advanced T-SQL window functions and CTEs.',
  problem: 'Business stakeholders had no structured way to track product performance over time, segment customers by value, or understand which categories drove the most revenue.',
  dataset: 'Custom-built DataWarehouseAnalytics database with a central fact_sales table joined to dim_customers and dim_products dimension tables.',
  methodology: [
    'Designed and loaded a star-schema data warehouse using BULK INSERT from CSV flat files',
    'Performed database and dimension exploration to validate data quality and date ranges',
    'Built change-over-time and cumulative analyses using SUM() OVER() and AVG() OVER() window functions',
    'Developed year-over-year performance analysis using LAG() and PARTITION BY per product',
    'Segmented customers (VIP / Regular / New) and products (High / Mid / Low performer) using CASE WHEN logic',
    'Created two production-ready SQL Views — gold.report_customers and gold.report_products — as reusable reporting objects',
  ],
  insights: [
    'Cumulative revenue reached $29.3M by 2014, with moving average price declining from $3,101 to $1,668 — volume grew faster than price',
    'Top customers are predominantly 50+ years old, classified as VIP, with average order values around $2,700',
    'Over 110 products priced below $100 — the largest cost segment — indicating a budget-heavy product portfolio',
  ],
  recommendations: [
    'Target VIP customers with a loyalty retention program to protect high-LTV accounts',
    'Investigate Q3 seasonal dip identified in change-over-time analysis and align promotions accordingly',
    'Review pricing strategy for the 39 premium products (above $1,000) to ensure margin targets are met',
  ],
  tools: ['SQL Server', 'SSMS', 'T-SQL', 'Power Query', 'Excel'],
  github: 'https://github.com/meet-ved001/datawarehouse-analytics-sql',
  demo: null,
},
  {
    id: 2,
    title: 'Canadian Retail Sales Intelligence',
    subtitle: 'KPI Analysis | Statistics Canada Dataset',
    category: ['Python', 'Visualization', 'SQL'],
    featured: true,
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Statistics Canada'],
    emoji: '🛒',
    color: 'from-cyan-500 to-blue-600',
    description: 'End-to-end KPI analysis of Canadian retail trade spanning 2017–2026, uncovering e-commerce acceleration, seasonal patterns, and post-pandemic recovery trajectories across all major retail sectors.',
    problem: 'Canadian retailers needed a data-driven view of how trade shifted post-pandemic and where e-commerce disrupted traditional revenue streams.',
    dataset: 'Statistics Canada Retail Trade Survey — 9 years of monthly observations across industries and provinces.',
    methodology: ['Imported and validated 9-year Statistics Canada retail dataset', 'Built modular EDA pipeline (sales volume, industry breakdown, geographic split)', 'Modelled seasonality using decomposition and rolling averages', 'Forecasted 12-month outlook with trend extrapolation', 'Structured findings into a stakeholder-ready presentation'],
    insights: ['E-commerce share of retail doubled between 2019 and 2022', 'Food & Drug Stores showed the highest pandemic resilience (+12% YoY)', 'Ontario and BC drove 58% of total national retail revenue', 'Q4 seasonality peaks consistently 22% above annual average'],
    recommendations: ['Prioritize inventory build for Q4 demand surge', 'Accelerate digital channel investment in under-penetrated sectors', 'Focus expansion on Ontario corridor given revenue concentration'],
    tools: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook', 'MS PowerPoint'],
    github: 'https://github.com/meet-ved001/Npower-Canadian-Retail-Analysis',
    demo: null,
  },
  {
    id: 3,
    title: 'Sales Performance Dashboard',
    subtitle: 'Power BI | End-to-End Business Intelligence',
    category: ['Power BI', 'SQL'],
    featured: true,
    tags: ['Power BI', 'DAX', 'SQL', 'Data Modelling'],
    emoji: '📊',
    color: 'from-violet-500 to-purple-700',
    description: 'Interactive Power BI dashboard delivering real-time sales KPIs, regional performance breakdowns, and executive-level drill-through reports — built on a star-schema data model with 15+ custom DAX measures.',
    problem: 'Sales leadership lacked a unified view of revenue, quota attainment, and rep-level performance, leading to delayed decisions.',
    dataset: 'Transactional sales database with order, product, customer, and territory dimensions.',
    methodology: ['Designed star schema (fact table + 4 dimension tables)', 'Wrote SQL queries to clean and stage data', 'Built 15+ DAX measures (YoY growth, rolling averages, quota %)', 'Designed drill-through pages for regional and rep-level views', 'Added dynamic bookmarks and slicers for executive self-serve'],
    insights: ['Top 20% of customers generated 78% of revenue (Pareto principle confirmed)', 'Q3 consistently underperforms Q4 by 31% — actionable seasonal gap', 'Two regions above quota; three regions requiring intervention'],
    recommendations: ['Reallocate headcount to underperforming regions pre-Q3', 'Introduce automated threshold alerts for quota attainment drops', 'Expand top-customer retention program'],
    tools: ['Power BI', 'DAX', 'SQL Server', 'Power Query', 'Excel'],
    github: 'https://github.com/meet-ved001/retail-sales-sql-powerbi-analysis',
    demo: null,
  },
  {
    id: 4,
    title: 'Python ETL & Data Cleaning Pipeline',
    subtitle: 'Data Engineering | Automation | Pandas',
    category: ['Python', 'SQL'],
    featured: false,
    tags: ['Python', 'Pandas', 'SQLite', 'ETL', 'Automation'],
    emoji: '⚙️',
    color: 'from-sky-500 to-blue-600',
    description: 'Automated ETL pipeline that extracts messy multi-source data, applies a 12-step cleaning framework, and loads validated records into a SQLite database — reducing manual data prep time by 80%.',
    problem: 'Analysts were spending 3+ hours per week manually cleaning inconsistent CSV exports from multiple operational systems.',
    dataset: 'Multiple CSV sources with inconsistent schemas, missing values, duplicates, and format inconsistencies.',
    methodology: ['Built extraction layer handling CSV, Excel, and JSON inputs', 'Implemented cleaning functions (nulls, types, duplicates, outliers)', 'Added schema validation and row-level logging', 'Loaded clean data to SQLite with upsert logic', 'Scheduled pipeline with cron for daily refresh'],
    insights: ['Average raw data quality score was 64% before pipeline', 'Automated cleaning improved completeness to 98.7%', 'Pipeline reduced analyst prep time from 3 hours to 15 minutes weekly'],
    recommendations: ['Extend to handle API-based data sources', 'Add dbt layer for transformation documentation', 'Deploy to cloud (Azure Data Factory or AWS Glue)'],
    tools: ['Python', 'Pandas', 'NumPy', 'SQLite', 'Jupyter Notebook', 'Cron'],
    github: 'https://github.com/meet-ved001/csv-cleaner',
    demo: null,
  },
  {
  "id": 5,
  "title": "AI Marketing Email Generator",
  "subtitle": "FastAPI · LangChain · OpenAI GPT · SQLite",
  "category": ["Python"],
  "featured": true,
  "tags": ["Python", "FastAPI", "LangChain", "OpenAI GPT", "SQLite"],
  "emoji": "✉️",
  "color": "from-fuchsia-500 to-violet-700",
  "description": "A FastAPI-powered tool that uses OpenAI GPT and LangChain to automatically generate high-converting email subject lines and full marketing emails, complete with AI-driven quality scores and persistent storage in SQLite.",
  "problem": "Marketers and founders spend hours manually writing email campaigns with inconsistent results. There was no automated, AI-driven workflow to generate, score, and store marketing email content at scale.",
  "dataset": "User-provided product details via REST API — product name, description, target audience, tone, and campaign goal. All generated outputs persisted in a SQLite database for analytics and reuse.",
  "methodology": [
    "Built a FastAPI backend with two core endpoints: /generate-subject-lines and /generate-email",
    "Integrated LangChain to orchestrate multi-step GPT prompt chains for subject line generation and email body creation",
    "Added an AI-driven quality scoring layer to rate each generated email before returning it to the client",
    "Designed a SQLite + SQLAlchemy persistence layer to store all inputs, outputs, and scores for future analytics",
    "Containerised the application with Docker for consistent, portable deployment",
    "Validated all request/response schemas using Pydantic models"
  ],
  "insights": [
    "LangChain prompt chaining produced significantly more contextually relevant subject lines than single-shot prompts",
    "Quality scoring enabled automatic filtering of low-confidence outputs before they reached the user",
    "SQLite persistence unlocked downstream analytics — open rates, regeneration frequency, and tone preferences",
    "Docker containerisation reduced environment setup from 30 minutes to a single command"
  ],
  "recommendations": [
    "Extend the API with a /analytics endpoint to surface engagement trends from stored email data",
    "Add A/B variant generation so marketers receive two subject line styles per request",
    "Migrate to PostgreSQL for multi-user production workloads and replace SQLite"
  ],
  "tools": ["Python", "FastAPI", "LangChain", "OpenAI GPT", "SQLite", "SQLAlchemy", "Pydantic", "Docker"],
  "github": "https://github.com/meet-ved001/ai-marketing-email-generator",
  "demo": null
},
{
  "id": 6,
  "title": "Used Car Price Analysis & Prediction",
  "subtitle": "Python · Scikit-Learn · EDA · Regression Modelling",
  "category": ["Python", "Machine Learning", "Visualization"],
  "featured": true,
  "tags": ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Seaborn", "Regression"],
  "emoji": "🚗",
  "color": "from-amber-500 to-orange-600",
  "description": "End-to-end analysis of a used car listings dataset — from raw data cleaning and normalization through 7 exploratory visualizations to a trained regression model that predicts pre-owned vehicle prices based on make, mileage, engine capacity, fuel type, and ownership history.",
  "problem": "Car dealerships and individual buyers lack a data-driven way to assess whether a used car is fairly priced. Manual valuation is inconsistent and heavily influenced by subjective factors, leaving money on the table for both buyers and sellers.",
  "dataset": "Used car listings dataset (train-data.csv) with 13 attributes per vehicle: make, location, manufacturing year, kilometres driven, fuel type, transmission, owner type, mileage (kmpl), engine capacity (CC), power (bhp), seats, original new price, and current asking price in Lakh.",
  "methodology": [
    "Renamed and standardised price columns (Price → Price(Lakh), New_Price cleaned of currency labels)",
    "Stripped unit labels from Mileage, Engine, and Power columns and converted to numeric types",
    "Imputed missing values in 5 columns (New_Price, Mileage, Engine, Power, Seats) using column means",
    "Label-encoded categorical variables: Fuel_Type, Transmission, and Owner_Type",
    "Applied MinMaxScaler normalisation across all numeric features for model readiness",
    "Built 7 EDA visualisations (bar, strip, box, scatter, violin plots) covering location, transmission, fuel type, engine size, ownership, and usage vs. price",
    "Split data 80/20 for train/test and trained Linear Regression, Decision Tree, and Random Forest models",
    "Evaluated models using MAE and k-fold cross-validation"
  ],
  "insights": [
    "Automatic transmission cars command a measurable price premium over manual despite lower mileage efficiency",
    "First-owner vehicles price significantly higher than second or third-owner equivalents across all fuel types",
    "Diesel cars deliver stronger mileage per litre than petrol but depreciate faster in high-kilometre brackets",
    "Engine capacity and power (bhp) show the strongest positive correlation with asking price across all locations",
    "Location is a meaningful price driver — metro listings consistently outprice tier-2 city equivalents"
  ],
  "recommendations": [
    "Dealerships should weight owner history and engine capacity most heavily in automated valuation tools",
    "Buyers in metro markets should benchmark against tier-2 listings to identify arbitrage opportunities",
    "Extend the model with gradient boosting (XGBoost/LightGBM) to improve prediction accuracy beyond linear baselines",
    "Incorporate listing age and service history as additional features in future dataset versions"
  ],
  "tools": ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib", "Seaborn", "Jupyter Notebook"],
  "github": "https://github.com/meet-ved001/Used-Car-Price-Data-Analysis",
  "demo": null
}
];

export const skills = [
  {
    category: 'Analytics & BI',
    icon: '📊',
    items: [
      { name: 'Power BI', level: 90 },
      { name: 'Tableau', level: 75 },
      { name: 'Excel / Pivot Tables', level: 95 },
      { name: 'DAX', level: 82 },
    ],
  },
  {
    category: 'Programming',
    icon: '🐍',
    items: [
      { name: 'Python', level: 88 },
      { name: 'Pandas / NumPy', level: 85 },
      { name: 'Scikit-Learn', level: 72 },
      { name: 'R', level: 68 },
    ],
  },
  {
    category: 'Databases & SQL',
    icon: '🗄️',
    items: [
      { name: 'SQL (Advanced)', level: 92 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MySQL', level: 82 },
      { name: 'MongoDB', level: 65 },
    ],
  },
  {
    category: 'Data Visualization',
    icon: '📈',
    items: [
      { name: 'Matplotlib / Seaborn', level: 87 },
      { name: 'Power BI Visuals', level: 90 },
      { name: 'Plotly', level: 70 },
      { name: 'Tableau', level: 75 },
    ],
  },
];

export const stats = [
  { value: 42, label: 'GitHub Repos', suffix: '+' },
  { value: 6, label: 'Data Projects', suffix: '' },
  { value: 9, label: 'Years of Data Analyzed', suffix: 'yr' },
  { value: 100, label: 'Job Ready', suffix: '%' },
];

export const timeline = [
  {
    year: 'Mar 2026 – Present',
    title: 'Data Analyst (Volunteer)',
    org: 'GLOCAL Foundation of Canada | Ottawa, ON',
    type: 'work',
    details: 'Built Python automation scripts to standardise messy multi-source CSV datasets, cutting manual cleaning time by 3–5 hours/week. Engineered a date parser handling 13 input formats and generated self-producing audit reports that auto-flag data quality issues for downstream reporting.',
  },
  {
    year: 'Jul 2025 – Present',
    title: 'OMNI Associate',
    org: 'Walmart Canada | Peterborough, ON',
    type: 'work',
    details: 'Maintained 99% order accuracy across 80–100 orders per shift, reduced escalations by 15%, and drove an 8% improvement in First Time Pick Rate. Analysed order queues to prioritise time-sensitive fulfilment during high-volume periods.',
  },
  {
    year: 'Jan 2024 – May 2025',
    title: "Master's in Big Data Analytics",
    org: 'Trent University | Peterborough, ON',
    type: 'education',
    details: 'Specialised in statistical modelling, machine learning, big data technologies, and applied analytics for business decision-making.',
  },
  {
    year: 'Feb 2026 – May 2026',
    title: 'Junior Data Analyst Program',
    org: 'NPower Canada | Toronto, ON',
    type: 'education',
    details: 'Completed IBM Data Analyst Professional Certificate and Microsoft Azure AI-900 Professional Certificate as part of an intensive industry-aligned training program.',
  },
  {
    year: 'Jun 2019 – Jun 2023',
    title: "Bachelor's in Information & Communication Technology",
    org: 'Adani University | Ahmedabad, India',
    type: 'education',
    details: 'Foundation in programming, databases, and software development across Python, Java, and C.',
  },
];

export const certifications = [
  { name: 'IBM Data Analyst', issuer: 'IBM/ Coursera', icon: '🏅' },
  { name: 'Azure AI-900 Certificate', issuer: 'Microsoft / Coursera', icon: '🏅' },
  
];
