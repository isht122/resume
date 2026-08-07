import type { Skill } from '../types/resume';

export interface CategorySkill {
  category: Skill['category'];
  skills: string[];
}

export const SKILLS_LIBRARY: CategorySkill[] = [
  {
    category: 'Programming',
    skills: [
      'TypeScript', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'Node.js',
      'Python', 'Java', 'C++', 'Go', 'Rust', 'GraphQL', 'REST APIs',
      'HTML5/CSS3', 'Tailwind CSS', 'PostgreSQL', 'MongoDB', 'Docker',
      'Kubernetes', 'AWS', 'Git & GitHub', 'CI/CD Pipelines'
    ]
  },
  {
    category: 'AI',
    skills: [
      'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow', 'LLM Prompt Engineering',
      'LangChain', 'Computer Vision', 'NLP (Natural Language Processing)', 'RAG Pipelines',
      'Vector Databases (Chroma/Pinecone)', 'OpenAI API', 'Hugging Face Transformers'
    ]
  },
  {
    category: 'Data Science',
    skills: [
      'Pandas & NumPy', 'Data Visualization', 'SQL Querying', 'Tableau', 'Power BI',
      'Statistical Analysis', 'A/B Testing', 'Apache Spark', 'Scikit-Learn', 'Data Wrangling'
    ]
  },
  {
    category: 'Design',
    skills: [
      'Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems',
      'Adobe XD', 'Photoshop', 'Illustrator', 'User Research', 'Design Thinking'
    ]
  },
  {
    category: 'Product',
    skills: [
      'Product Roadmap', 'Agile / Scrum', 'User Stories', 'Feature Prioritization',
      'Market Research', 'Jira / Confluence', 'Mixpanel / Amplitude', 'KPI Tracking'
    ]
  },
  {
    category: 'Marketing',
    skills: [
      'SEO & SEM', 'Content Marketing', 'Google Analytics', 'Social Media Strategy',
      'Email Marketing (Klaviyo/Mailchimp)', 'Copywriting', 'Conversion Rate Optimization (CRO)', 'PPC Campaign Management'
    ]
  },
  {
    category: 'Finance',
    skills: [
      'Financial Modeling', 'Budgeting & Forecasting', 'Excel (VLOOKUP, Pivot Tables)',
      'Financial Analysis', 'Valuation Methods', 'QuickBooks', 'Corporate Finance', 'Risk Assessment'
    ]
  },
  {
    category: 'Accounting',
    skills: [
      'General Ledger', 'Tax Compliance', 'Auditing', 'Accounts Payable/Receivable',
      'GAAP Standards', 'Payroll Management', 'ERP Systems (SAP/Oracle)'
    ]
  },
  {
    category: 'Sales',
    skills: [
      'B2B Sales', 'CRM (Salesforce/HubSpot)', 'Lead Generation', 'Contract Negotiation',
      'Pipeline Management', 'Cold Outreach', 'Client Relationship Management'
    ]
  },
  {
    category: 'Management',
    skills: [
      'Team Leadership', 'Strategic Planning', 'Project Management (PMP)', 'Cross-functional Collaboration',
      'Vendor Management', 'Resource Allocation', 'Conflict Resolution'
    ]
  },
  {
    category: 'HR',
    skills: [
      'Talent Acquisition', 'Onboarding', 'Employee Relations', 'HRIS Systems (Workday/BambooHR)',
      'Performance Management', 'Labor Law Compliance', 'Compensation & Benefits'
    ]
  },
  {
    category: 'Engineering',
    skills: [
      'CAD Modeling (SolidWorks/AutoCAD)', 'Systems Architecture', 'Circuit Design',
      'Quality Assurance (QA)', 'Embedded Systems', 'Technical Documentation'
    ]
  },
  {
    category: 'Healthcare',
    skills: [
      'Patient Care', 'Electronic Health Records (EHR)', 'Clinical Diagnostics',
      'HIPAA Compliance', 'Triage', 'Medical Terminology', 'Patient Assessment'
    ]
  },
  {
    category: 'Soft Skills',
    skills: [
      'Critical Thinking', 'Problem Solving', 'Adaptability', 'Time Management',
      'Active Listening', 'Public Speaking', 'Emotional Intelligence', 'Empathy'
    ]
  }
];
