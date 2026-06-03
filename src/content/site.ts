/** Central copy & structured data — customised for Bharath Shakthivel */

export const site = {
  name: 'Bharath Shakthivel',
  title: 'Software Engineer',
  location: 'Dublin, Ireland',
  tagline:
    'Building data-driven applications, AI-powered systems, and scalable cloud solutions.',
  meta: {
    description:
      'Portfolio of Bharath Shakthivel — MSc Data Analytics student and aspiring Software Engineer specialising in Python, AI, Data Engineering, Cloud, and Full-Stack Development.',
    canonicalUrl: 'https://bharathshakthivel.com',
    ogLocale: 'en_IE',
  },
} as const

/**
 * CV file must live at `public/cv/<fileName>`.
 */
export const cv = {
  fileName: 'Bharath-Shakthivel-CV.pdf',
  downloadFileName: 'Bharath-Shakthivel-CV.pdf',
} as const

/** Fields for schema.org Person JSON-LD */
export const jsonLdPerson = {
  addressLocality: 'Dublin',
  addressCountry: 'IE',
  includeEmail: true,
  image: null as string | null,
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'repos', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const

export const hero = {
  eyebrow: `${site.title} · ${site.location}`,
  headline:
    'Turning data, AI, and software engineering into real-world business impact.',
  subtext:
    'MSc Data Analytics student with experience supporting AI-driven systems for Amazon. Passionate about software engineering, cloud technologies, machine learning, and scalable data solutions across Ireland and Europe.',
  primaryCta: { label: 'View Projects', href: '#projects' },
  secondaryCta: { label: 'Contact Me', href: '#contact' },
} as const

export const about = {
  heading: 'About',
  paragraphs: [
    'I am an MSc Data Analytics student based in Dublin with a strong interest in Software Engineering, Artificial Intelligence, Cloud Technologies, and Data Engineering. My journey into tech began after completing my Bachelor’s degree in Automobile Engineering and running a family-operated business, where I developed strong problem-solving, communication, and operational management skills.',
    
    'Professionally, I have worked as a Data Analyst supporting Amazon projects involving AI systems, recommendation engines, and robotics-related initiatives. This experience exposed me to large-scale machine learning workflows, data validation pipelines, quality assurance processes, and cross-functional collaboration in fast-paced environments.',
    
    'I enjoy building end-to-end projects involving Python, SQL, cloud technologies, machine learning, dashboards, and full-stack applications. I am actively seeking graduate and junior-level opportunities across Software Engineering, Data Engineering, AI, Cloud, and Analytics roles within Ireland and Europe.',
  ],
} as const

export const skills = {
  heading: 'Skills',
  categories: [
    {
      name: 'Programming Languages',
      items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Java'],
    },
    {
      name: 'Data Science & AI',
      items: [
        'Machine Learning',
        'LSTM',
        'Scikit-Learn',
        'Pandas',
        'NumPy',
        'Statistical Analysis',
        'Data Visualisation',
      ],
    },
    {
      name: 'Cloud & DevOps',
      items: [
        'AWS',
        'Docker',
        'CI/CD',
        'Git',
        'Linux',
        'Terraform (Foundational)',
      ],
    },
    {
      name: 'Frontend & Backend',
      items: [
        'React',
        'Node.js',
        'REST APIs',
        'HTML/CSS',
        'Tailwind CSS',
      ],
    },
    {
      name: 'Data Engineering & BI',
      items: [
        'Power BI',
        'Tableau',
        'ETL Pipelines',
        'Power Query',
        'PostgreSQL',
        'MySQL',
      ],
    },
  ],
} as const

export type Project = {
  title: string
  description: string
  stack: string[]
  githubUrl: string
  liveUrl?: string
}

export const projects = {
  heading: 'Projects',
  intro:
    'A selection of projects focused on machine learning, analytics, software engineering, and cloud-native development.',
  items: [
    {
      title: 'LSTM-Based Conformal Anomaly Detection',
      description:
        'Developed an end-to-end anomaly detection system using LSTM neural networks and conformal prediction techniques on real-world time-series datasets. Implemented dynamic sequence preprocessing, uncertainty estimation, and anomaly scoring for predictive analytics applications.',
      stack: [
        'Python',
        'LSTM',
        'Machine Learning',
        'Time-Series Analysis',
        'Data Visualisation',
      ],
      githubUrl: 'https://github.com/BharathShakthivel/Deep-Learning/tree/main/Conformal%20LSTM%20Classifier%20for%20Anomaly%20Detection',
    },
    {
      title: 'Customer Churn Prediction System',
      description:
        'Built a machine learning pipeline to predict telecom customer churn using supervised learning models. Performed feature engineering, model optimisation, and dashboard reporting to generate business insights for customer retention strategies.',
      stack: ['Python', 'Scikit-Learn', 'SQL', 'Power BI'],
      githubUrl: 'https://github.com/BharathShakthivel/Customer-Churn-Prediction',
    },
    {
      title: 'Airline Passenger Satisfaction – Power BI vs Tableau Analysis',
      description:
        'Conducted a comparative analysis of Microsoft Power BI and Tableau using over 120,000 airline passenger satisfaction records from Maven Analytics. Designed interactive dashboards, analysed customer experience metrics, and evaluated differences in dashboard integration, calculated fields, parameters, filters, and visual customisation to support airline performance decision-making.',
      stack: [
        'Power BI',
        'Tableau',
        'Data Visualisation',
        'DAX',
        'Business Intelligence',
        'Excel',
      ],
      githubUrl: 'https://github.com/BharathShakthivel/Data-Analytics/tree/main/Airline%20Customer%20Satisfaction%20Insights%20Dashboard',
    },
    {
      title: 'Predictive Modelling of Physical Inactivity in Irish Adults',
      description:
        'Developed an MSc thesis project using supervised machine learning models to predict physical inactivity among Irish adults using the Healthy Ireland Survey 2024 dataset. Implemented Logistic Regression, Random Forest, XGBoost, and Neural Networks with feature engineering, SMOTE balancing, SHAP interpretability, fairness analysis, and hyperparameter optimisation to support public health analytics and responsible AI applications.',
      stack: [
        'Python',
        'XGBoost',
        'Scikit-Learn',
        'Machine Learning',
        'SHAP',
        'SMOTE',
        'Pandas',
        'Healthcare Analytics',
      ],
      githubUrl:
        'https://github.com/BharathShakthivel/Physical-Inactivity-Prediction',
    },
    {
      title: 'Global Electronics Retailer Data Warehouse Project',
      description:
        'Designed and implemented an end-to-end enterprise data warehouse solution using SQL Server, SSIS, SSRS, Tableau, and Neo4j. Developed ETL pipelines, star schema architecture, analytical dashboards, and graph database queries to analyse global sales trends, customer behaviour, and product performance for business intelligence reporting.',
      stack: [
        'SQL Server',
        'SSIS',
        'SSRS',
        'Tableau',
        'Neo4j',
        'Data Warehousing',
        'ETL',
        'Business Intelligence',
      ],
      githubUrl:
        'https://github.com/BharathShakthivel/Data-Warehouse-Sales-Fact',
    },
    {
      title: 'Active Learning-Based Named Entity Recognition with spaCy',
      description:
        'Built a custom Named Entity Recognition (NER) system using spaCy and Active Learning techniques on the WNUT-16 dataset. Implemented iterative annotation workflows, confidence-based sampling, custom NLP pipelines, and evaluation metrics to improve annotation efficiency and scalable NLP model training for noisy social media text.',
      stack: [
        'Python',
        'spaCy',
        'Natural Language Processing',
        'Named Entity Recognition',
        'Machine Learning',
        'Active Learning',
      ],
      githubUrl:
        'https://github.com/BharathShakthivel/Natural-Language-Processing',
    },
  ] as Project[],
}

export const experience = {
  heading: 'Experience',
  intro:
    'Professional experience across AI operations, analytics, stakeholder management, and customer-focused environments.',
  roles: [
    {
      company: 'Varite (Client: Amazon)',
      title: 'Data Analyst – AI/ML Operations',
      location: 'Dublin, Ireland',
      period: '2024 — 2025',
      bullets: [
        'Supported AI-driven systems including Prime Video recommendation workflows and Amazon robotics initiatives.',
        'Validated and annotated large-scale multimodal datasets with 98%+ accuracy for machine learning pipelines.',
        'Collaborated with QA teams, analysts, and data science stakeholders to improve data reliability and model performance.',
        'Identified edge cases and inconsistencies impacting downstream AI models and recommendation systems.',
      ],
    },
    {
      company: 'RehabCare',
      title: 'Home Support Worker',
      location: 'Dublin, Ireland',
      period: '2025 — Present',
      bullets: [
        'Provide person-centred support while maintaining high standards of professionalism and communication.',
        'Developed strong interpersonal, organisational, and stakeholder management skills within healthcare environments.',
        'Balance multiple responsibilities in fast-paced operational settings with strong attention to detail.',
      ],
    },
    {
      company: 'Family Business',
      title: 'Operations & Business Coordinator',
      location: 'India',
      period: '2020 — 2023',
      bullets: [
        'Managed day-to-day business operations including customer engagement, scheduling, budgeting, and vendor coordination.',
        'Improved operational efficiency through process organisation and customer-focused service delivery.',
        'Built strong foundations in problem-solving, ownership, communication, and business operations.',
      ],
    },
  ],
} as const

export const contact = {
  heading: 'Contact',
  intro:
    'I’m actively seeking graduate and junior opportunities in Software Engineering, Data Engineering, AI, Cloud, and Analytics roles across Ireland and Europe.',
  email: 'bharathshakthivel@gmail.com',
  social: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/bharath-shakthivel/',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/BharathShakthivel',
    },
  ],
} as const

export const githubSection = {
  heading: 'Recent repositories',
  intro:
    'Explore my latest projects, experiments, and technical implementations on GitHub.',
} as const

export const footer = {
  note: `© ${new Date().getFullYear()} Bharath Shakthivel. Built with passion for software engineering, AI, and cloud technologies.`,
} as const