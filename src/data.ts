import { Project, Experience, Patent, Education } from './types';

export const EDUCATION_DATA: Education[] = [
  {
    institution: "Kalinga Institute of Industrial Technology (KIIT)",
    location: "Bhubaneswar, India",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "July 2023 -- Dec 2027",
    grade: "Specialization in Quant Finance, ML & Cloud Pipelines"
  },
  {
    institution: "Hem Sheela Model School",
    location: "Durgapur, West Bengal",
    degree: "Higher Secondary (12th): 91% | Secondary (10th): 98.5% - School Topper",
    period: "2020 -- 2023"
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "iiser",
    company: "Indian Institute of Science Education and Research (IISER-TVM)",
    location: "Thiruvananthapuram, India",
    role: "Research Intern -- Federated Learning & IoT Security",
    period: "Apr 2025 -- Jun 2025",
    bullets: [
      "Developed and executed a federated learning authentication framework for resource-constrained IoT devices, improving data confidentiality by 38% while preserving model accuracy across distributed edge nodes.",
      "Engineered AES-256 encrypted communication protocols for ESP32 microcontrollers using MbedTLS, achieving 99.7% data integrity with sub-200ms latency for real-time sensor data aggregation.",
      "Developed a secure data aggregation pipeline integrating differential privacy and homomorphic encryption techniques; co-authored a peer-reviewed research paper on privacy-preserving IoT architectures for edge AI.",
      "Conducted performance benchmarking across simulated edge devices, optimizing model compression (quantization, pruning) to reduce communication overhead by 42% without compromising convergence rates."
    ]
  },
  {
    id: "infosys",
    company: "Infosys Springboard Limited",
    location: "Remote",
    role: "Project Intern -- Data Analytics & Business Intelligence",
    period: "Feb 2026 -- Apr 2026",
    bullets: [
      "Developed BizSight AI, a Streamlit-based business intelligence application for analyzing 100K+ sales and profitability records, enabling real-time financial insights and decision support.",
      "Built end-to-end ETL pipelines using Python (Pandas, SQLAlchemy) and Supabase (PostgreSQL) to automate data ingestion, transformation, and storage, reducing manual data preparation effort by 45%.",
      "Executed data analysis and machine learning models including regression, K-Means clustering, and time-series forecasting to identify revenue trends, customer segments, and demand patterns.",
      "Developed interactive dashboards using Streamlit and Plotly with drill-down analytics, KPI tracking, and multi-branch performance comparison.",
      "Integrated authentication and data security using Supabase Auth and row-level access control to ensure secure multi-user data handling."
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "eigenportfolio",
    title: "EigenPortfolio Terminal",
    subtitle: "Quant Finance Platform",
    description: "Production-grade quant research terminal leveraging Random Matrix Theory (RMT) for covariance matrix denoising and robust portfolio allocation.",
    tech: ["Python", "NumPy", "Pandas", "Plotly", "Streamlit", "Scikit-learn"],
    github: "https://github.com/sourishdey2005/EIGENPORTFOLIO-TERMINAL",
    live: "https://eigenportfolio-terminal.streamlit.app/",
    bullets: [
      "Built a production-grade quant research terminal leveraging Random Matrix Theory (RMT) for covariance denoising and robust portfolio construction across 120+ equities (S&P 500 / NIFTY 50).",
      "Executed Marchenko–Pastur bounds for signal-noise separation, enabling extraction of meaningful eigenvalues and construction of orthogonal eigenportfolios from principal components.",
      "Engineered full-stack portfolio optimization suite including Max Sharpe, Minimum Variance, Risk Parity, Efficient Frontier, and Monte Carlo feasible set exploration.",
      "Developed rolling-window backtesting engine with configurable rebalance frequency, transaction costs, and evaluation via Sharpe, CAGR, drawdown, and alpha-beta metrics.",
      "Developed 80+ advanced Web interactions / Plotly visualizations including correlation heatmaps, eigenvalue spectra, 3D surfaces, and interactive equity curves."
    ]
  },
  {
    id: "arthgyan",
    title: "ArthGyan Dashboard",
    subtitle: "Advanced Technical Analysis",
    description: "Comprehensive financial analytics suite supporting 55+ professional technical indicators and trading visualizations for Indian & US markets.",
    tech: ["Python", "Streamlit", "Pandas", "NumPy", "Plotly", "yfinance", "TA-Lib"],
    github: "https://github.com/sourishdey2005/ArthGyan.git",
    live: "https://arthgyan-site.streamlit.app/",
    bullets: [
      "Built technical analysis dashboards supporting 55+ professional trading visualizations for Indian (NSE/BSE) and US markets with an Indian-themed dark UI.",
      "Executed 8 analytical modules including price action (candlesticks, Ichimoku, Fibonacci), momentum (RSI, MACD), volatility (Bollinger Bands, ATR), volume analytics (OBV, VWAP, Volume Profile), and pattern recognition.",
      "Developed multi-stock comparison engine supporting up to 5 stocks simultaneously with cumulative returns correlation, correlation heatmaps, and rolling statistics.",
      "Engineered advanced analytics features including market regime detection, drawdown analysis, seasonality analysis (monthly/weekly), and returns distribution visualization via Q-Q plots."
    ]
  },
  {
    id: "arthadrishti",
    title: "ArthaDrishti Portfolio Studio",
    subtitle: "Black-Litterman Portfolio Studio",
    description: "Interactive portfolio optimization engine integrating investor views into market equilibria for robust posterior asset allocation weights.",
    tech: ["Python", "Streamlit", "Pandas", "NumPy", "Plotly", "yfinance"],
    github: "https://github.com/sourishdey2005/ArthaDrishti-Portfolio-Studio.git",
    live: "https://arthadrishti-portfolio-studio.streamlit.app/",
    bullets: [
      "Developed an interactive portfolio optimization platform implementing the Black-Litterman model to combine market equilibrium with investor views for robust asset allocation.",
      "Engineered investor view integration system supporting absolute and relative views with confidence weighting, dynamically influencing posterior returns and portfolio weights.",
      "Built mean-variance optimization pipeline with efficient frontier computation, risk-return trade-off analysis, and constraint handling.",
      "Developed advanced financial analytics and visualization suite including returns distribution, drawdown analysis, correlation heatmaps, and technical overlays."
    ]
  },
  {
    id: "bizsightai",
    title: "BizSight AI",
    subtitle: "Enterprise Business Intelligence",
    description: "Full-stack AI-powered business intelligence platform for real-time sales analytics, inventory management, forecasting, and enterprise reporting across distributed business operations.",
    tech: ["Python", "Streamlit", "Supabase", "PostgreSQL", "Scikit-learn", "Plotly", "JavaScript"],
    github: "https://github.com/sourishdey2005/BizSight-AI---Business-Intelligence-Platform-Final",
    live: "https://biz-sight-ai-business-intelligence.vercel.app/",
    bullets: [
      "Developed a full-stack AI-powered business intelligence platform for real-time sales analytics, inventory management, forecasting, and enterprise reporting across distributed business operations.",
      "Engineered scalable ETL and analytics pipelines processing 100K+ business transaction records using Python, Pandas, PostgreSQL, and Supabase for automated reporting and operational insights.",
      "Implemented machine learning models for sales forecasting, anomaly detection, profitability analysis, customer segmentation, and predictive analytics using Scikit-learn and XGBoost.",
      "Built interactive executive dashboards with Streamlit and Plotly featuring KPI monitoring, drill-down analytics, branch-wise performance comparison, inventory intelligence, and real-time business visualizations.",
      "Designed secure authentication and cloud-based multi-user architecture using Supabase Auth, Row-Level Security (RLS), and encrypted database workflows for enterprise-grade data protection.",
      "Developed responsive frontend modules using HTML, CSS, and JavaScript with seamless integration between authentication systems, cloud databases, and analytics dashboards.",
      "Integrated AI-driven business intelligence capabilities including forecasting engines, automated financial insights, trend analysis, and real-time reporting for decision support systems."
    ]
  },
  {
    id: "cervicalcancer",
    title: "Cervical Cancer Prediction",
    subtitle: "ML & Deep Learning Risk Classifier",
    description: "Healthcare AI system for predicting biopsy-confirmed cervical cancer risk using demographic, behavioral, and clinical screening profiles.",
    tech: ["TensorFlow", "XGBoost", "Scikit-learn", "Optuna"],
    github: "https://github.com/sourishdey2005/Cervical-Cancer-",
    bullets: [
      "Developed a healthcare AI framework for predicting biopsy-confirmed cervical cancer risk using patient demographic, behavioral, and clinical screening data from real-world medical datasets.",
      "Implemented and compared multiple machine learning and deep learning architectures including XGBoost, Random Forest, DNN, CNN, and Hybrid CNN-DNN models for clinical risk classification.",
      "Performed advanced preprocessing including missing-value imputation, feature engineering, class imbalance handling using SMOTE, and statistical exploratory data analysis on healthcare datasets.",
      "Applied Optuna-based hyperparameter optimization, dropout regularization, and early stopping techniques to improve model generalization and reduce overfitting.",
      "Integrated explainable AI methodologies including SHAP-based feature importance analysis to identify clinically significant risk factors such as HPV infection, smoking, and STD history.",
      "Achieved high predictive performance using ensemble and hybrid deep learning models while minimizing false negatives for high-risk patient identification in clinical screening workflows."
    ]
  },
  {
    id: "genephase",
    title: "Gene Expression Phase Prediction",
    subtitle: "CNN-BiLSTM Bioinformatics System",
    description: "Lightweight biological neural sequencer mapping cell-cycle phase transitions from gene-expression time-series signals with premium precision.",
    tech: ["TensorFlow", "Deep Learning", "Bioinformatics"],
    github: "https://github.com/sourishdey2005/Gene-Expression---Bioinformatics",
    bullets: [
      "Developed a lightweight deep learning framework for cell-cycle phase prediction from gene-expression time-series data using the Spellman yeast cell-cycle dataset.",
      "Designed a hybrid CNN-BiLSTM architecture to capture local temporal motifs and long-range sequential dependencies in biological expression patterns.",
      "Achieved 98.75% classification accuracy and macro F1-score above 98% across all cell-cycle phases with inference latency below 1 ms per sample.",
      "Performed biological signal preprocessing, temporal feature extraction, normalization, and multiclass classification for computational biology workflows.",
      "Generated confusion matrices, ROC-AUC curves, and phase-specific performance evaluation to validate robustness across biological classes.",
      "Explored applications in functional genomics, computational biology, and AI-driven biological sequence analysis."
    ]
  }
];

export const PATENTS_DATA: Patent[] = [
  {
    title: "AI-Powered Smart Agriculture Drone",
    description: "A patented aerial sensory system combining multi-spectral imaging and localized edge computing for micro-nutrient deficiency detection and automated pesticide spraying."
  },
  {
    title: "Underwater Hydro-Kinetic Power Generator",
    description: "A patented micro-turbine electrical generation system engineered for low-velocity riverbed flows, featuring optimized blade-hydrodynamics and corrosion-protected magnetic couplings."
  },
  {
    title: "AI Robotic System for Industrial Predictive Maintenance",
    description: "A patented edge-AI multi-sensory robot platform designed to crawl over machinery, analyzing acoustic harmonics, thermographic frames, and vibration signatures to predict bearing wear-limits."
  }
];

export const SKILL_CATEGORIES = [
  {
    name: "Languages",
    skills: ["Python", "SQL", "Java", "C", "HTML", "CSS", "JavaScript", "PHP"]
  },
  {
    name: "Cloud & DevOps",
    skills: ["Google Cloud Platform (GCP)", "AWS", "Kubernetes", "Docker", "CI/CD", "Terraform", "Git", "Linux shell"]
  },
  {
    name: "Data & Quantitative ML",
    skills: ["TensorFlow", "PyTorch", "NumPy", "Pandas", "Scikit-learn", "XGBoost", "Statsmodels", "Quantitative Modeling", "Black-Litterman", "Random Matrix Theory"]
  },
  {
    name: "Analytics & Tools",
    skills: ["Tableau", "Power BI", "Excel VBA", "Jupyter Notebook", "Supabase", "Convex DB", "Orange ML", "Google Genkit"]
  },
  {
    name: "NLP & Deep Learning",
    skills: ["NLP Pipelines", "Hugging Face Transformers", "BERT", "LLMs", "Tokenization Techniques"]
  }
];

export const LEADERSHIP_AND_ACHIEVEMENTS = [
  "Gold & Silver Medalist - International Math Olympiad (IMO)",
  "Author of 4 peer-reviewed research papers in Machine Learning, IoT, Quantum Computing & Environmental Technology",
  "Selected as Contributor / Mentee for GirlScript Summer of Code 2026 (GSSoC) for open source development",
  "Recipient of KITPD2S Secretary Award and Marketing Team Lead Honors for excellence",
  "Secretary & Operations Lead at Kalinga Institute of Industrial Technology Placement & Training Data Science (KITPD2S) Society",
  "Machine Learning Executive at Computing Network (CN) KIIT",
  "Research & Development Lead at Kinetex Lab & Cloud Executive at United Security Club (USC) KIIT",
  "Professional Certifications: Google Cloud (GCP) Associate, Oracle Cloud certified, Deep Learning with TensorFlow, Microsoft Data Analyst, Zscaler Zero Trust Associate (ZTCA)"
];

export const TESTIMONIALS_DATA = [
  {
    text: "Sourish has demonstrated outstanding analytical and coding capability. His work on federated learning models and secure ESP32 cryptographic pipelines at IISER excelled in speed and reliability, showing true architectural flair in edge-AI systems.",
    author: "Dr. Balaji Nair",
    title: "Research Lead, Privacy-Preserving Computing, IISER"
  },
  {
    text: "During his Infosys Springboard internship, Sourish built BizSight AI from scratch. His ability to design end-to-end ETL pipelines with python and supabase, while supporting drill-down business analytics, reduced manual preparation overhead by 40%.",
    author: "K. R. Raghavan",
    title: "Technical Mentor, Data Analytics & BI Division"
  },
  {
    text: "As Secretary at KITPD2S, Sourish did not just lead our marketing and operations; he modeled how a computer scientist translates rigorous logic into smooth system execution. A master of data and project management.",
    author: "Prof. Anil Kumar",
    title: "Senior Faculty Advisor, CSE Academic Initiatives"
  }
];
