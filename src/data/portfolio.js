export const personal = {
  name: 'Venkata Siddarth Gullipalli',
  shortName: 'Siddarth Gullipalli',
  initials: 'SG',
  location: 'San Jose, CA',
  phone: '+1 669 319 8564',
  email: 'siddarthgullipalli1@gmail.com',
  linkedin: 'https://linkedin.com/in/siddarth-gullipalli',
  roles: [
    'Data Engineer',
    'AI/ML Engineer',
    'RAG Systems Developer',
    'Big Data Architect',
    'ML Pipeline Builder',
    'LLM Applications Dev',
  ],
  bio: `I'm a Data Engineer and AI/ML Engineer who turns raw chaos into intelligent systems.
Currently pursuing my MS in Data Analytics at San Jose State University, I specialize in
building production-grade data pipelines, real-time streaming architectures, and AI-powered
systems that scale.`,
  available: true,
}

export const stats = [
  { value: 15, suffix: '+', label: 'ETL Pipelines' },
  { value: 50, suffix: 'K+', label: 'Daily Transactions' },
  { value: 99, suffix: '%', label: 'Pipeline Success Rate' },
  { value: 75, suffix: '%', label: 'Cost Reduction (AI)' },
]

export const education = [
  {
    school: 'San Jose State University',
    degree: 'MS in Data Analytics',
    icon: '🎓',
    courses: 'ML · Deep Learning · GenAI · Big Data · Distributed Systems · Data Viz · Mathematical Methods',
  },
  {
    school: 'GITAM University',
    degree: 'B.Tech, Computer Science',
    icon: '🏛️',
    courses: 'DWDM · AI · Neural Networks · Web Development · Data Structures · Algorithm Design',
  },
]

export const experience = [
  {
    role: 'Data Engineer',
    company: 'AUSHADAM',
    type: 'College Startup · Healthcare',
    period: 'Sep 2022 – May 2024',
    metrics: [
      { value: '15+', label: 'ETL Pipelines' },
      { value: '50K+', label: 'Daily Transactions' },
      { value: '99%', label: 'Pipeline Success' },
      { value: '35%', label: 'No-show Reduction' },
    ],
    bullets: [
      'Architected <strong>15+ production ETL/ELT pipelines</strong> using Apache Airflow and PySpark on AWS, processing 50K+ daily healthcare transactions from 30+ hospitals with 30% faster deployment via modular DAG design',
      'Built <strong>real-time streaming infrastructure</strong> using Apache Kafka and Redis achieving sub-5-second latency at 500+ events/minute; designed star schema data warehouse in Amazon Redshift with 25+ fact/dimension tables and SCD Type 2',
      'Developed <strong>intelligent patient deduplication</strong> using fuzzy matching (Levenshtein, phonetic similarity) merging 2K+ duplicates monthly, improving data accuracy by 25% with >95% quality score across 2M+ records',
      'Created <strong>20+ Airflow batch jobs</strong> including appointment reminder system (10K+ daily notifications via AWS SNS/SES reducing no-show rates by 35%) and archival workflows to S3 Glacier achieving 50% storage cost reduction',
      'Built <strong>Tableau dashboards</strong> tracking 30+ KPIs with Prometheus/Grafana monitoring — reduced MTTD from 1 hour to 10 minutes, achieving 99% pipeline success rate',
      'Optimized <strong>50+ SQL queries</strong> reducing response time 60% through strategic partitioning, indexing, query rewriting; automated PDF reporting to 50+ hospital stakeholders',
    ],
    tech: ['Apache Airflow', 'PySpark', 'Kafka', 'AWS', 'Redshift', 'Redis', 'Great Expectations', 'Tableau', 'Grafana', 'Prometheus'],
  },
]

export const projects = [
  {
    id: 1,
    name: 'Fin-Insight',
    subtitle: 'RAG-Powered Financial Report Analyzer',
    category: 'AI/ML',
    featured: true,
    description: 'Production-grade RAG system achieving <strong>100% retrieval accuracy</strong> on 27,813 SEC EDGAR document chunks using hybrid search (70% FinBERT + 30% BM25) with cross-encoder re-ranking.',
    stats: [
      { value: '100%', label: 'Retrieval Accuracy' },
      { value: '0.59s', label: 'Response Latency' },
      { value: '75%', label: 'Cost Reduction' },
    ],
    tech: ['Python', 'OpenAI GPT-4', 'FinBERT', 'ChromaDB', 'FAISS', 'BM25'],
    color: '#00f5ff',
    icon: 'layers',
  },
  {
    id: 2,
    name: 'Autonomous DataOps Agent',
    subtitle: 'Multi-Agent AI System for Pipeline Management',
    category: 'AGENTS',
    featured: true,
    description: 'Multi-agent system using <strong>LangGraph + GPT-4 + RAG</strong> that autonomously monitors, debugs, and remediates Airflow pipeline failures with 85% autonomous resolution rate.',
    stats: [
      { value: '75%', label: 'MTTR Reduction' },
      { value: '85%', label: 'Auto Resolution' },
      { value: '200+', label: 'Incidents Handled' },
    ],
    tech: ['LangGraph', 'GPT-4', 'FastAPI', 'AWS ECS', 'Streamlit', 'ChromaDB'],
    color: '#b347ea',
    icon: 'cpu',
  },
  {
    id: 3,
    name: 'Road Damage Detector',
    subtitle: 'Custom YOLOv8 Architecture from Scratch',
    category: 'CV',
    featured: false,
    description: 'Custom YOLOv8 with 4-scale detection head (P2-P5) trained on RDD2022 dataset (47K+ images, 6 countries) for automated crack and pothole classification using anchor-free architecture.',
    stats: [],
    tech: ['PyTorch', 'YOLOv8', 'RDD2022', 'Gaussian Soft-NMS', 'DFL Loss'],
    color: '#00ff88',
    icon: 'eye',
  },
  {
    id: 4,
    name: 'E-Commerce Data Warehouse',
    subtitle: 'Real-Time AWS Cloud Architecture',
    category: 'DATA ENG',
    featured: false,
    description: 'Cloud data warehouse on AWS Glue + Redshift Serverless with <5 min refresh latency. PySpark ETL pipeline with 60% storage reduction via Parquet columnar format and star schema design.',
    stats: [],
    tech: ['AWS Glue', 'Redshift', 'PySpark', 'Power BI', 'Parquet', 'IAM'],
    color: '#ffd700',
    icon: 'database',
  },
  {
    id: 5,
    name: 'Fraud Detection System',
    subtitle: 'Real-Time Payment Transaction Monitoring',
    category: 'ML · STREAMING',
    featured: false,
    description: 'Real-time fraud detection pipeline for 10K+ hourly cross-border payments with 96% accuracy and <2% false positives using Kafka, Spark Streaming, and Isolation Forest ML engine.',
    stats: [
      { value: '96%', label: 'Detection Accuracy' },
      { value: '<2%', label: 'False Positives' },
      { value: '<50ms', label: 'Inference Latency' },
    ],
    tech: ['Kafka', 'Spark Streaming', 'Bloom Filters', 'Isolation Forest', 'HDFS', 'Hive'],
    color: '#ff6b35',
    icon: 'shield',
  },
]

export const skills = [
  {
    category: 'Languages',
    icon: '🐍',
    items: [
      { name: 'Python (Pandas, NumPy, Scikit-learn)', level: 95 },
      { name: 'SQL', level: 90 },
      { name: 'PySpark / Scala', level: 85 },
      { name: 'R', level: 70 },
    ],
  },
  {
    category: 'AI / ML',
    icon: '🤖',
    items: [
      { name: 'LangChain / LangGraph', level: 90 },
      { name: 'RAG / Vector Databases', level: 92 },
      { name: 'PyTorch / TensorFlow', level: 85 },
      { name: 'Computer Vision (YOLOv8)', level: 80 },
    ],
  },
  {
    category: 'Data Engineering',
    icon: '⚙️',
    items: [
      { name: 'Apache Airflow', level: 92 },
      { name: 'Apache Kafka', level: 88 },
      { name: 'Apache Spark', level: 87 },
      { name: 'dbt / Great Expectations', level: 80 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    items: [
      { name: 'AWS (S3/EC2/Lambda/ECS)', level: 88 },
      { name: 'Docker / Containerization', level: 82 },
      { name: 'Terraform', level: 75 },
      { name: 'Prometheus / Grafana', level: 85 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    items: [
      { name: 'PostgreSQL / MySQL', level: 90 },
      { name: 'Amazon Redshift / Snowflake', level: 88 },
      { name: 'MongoDB / Redis', level: 82 },
      { name: 'ChromaDB / FAISS', level: 87 },
    ],
  },
  {
    category: 'Visualization',
    icon: '📊',
    items: [
      { name: 'Tableau / Power BI', level: 85 },
      { name: 'Streamlit', level: 88 },
      { name: 'Grafana', level: 83 },
      { name: 'Matplotlib / Seaborn', level: 87 },
    ],
  },
]
