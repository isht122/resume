import type { Resume } from '../types/resume';

export const SAMPLE_BASIC_RESUME: Resume = {
  id: 'sample-basic-1',
  userId: 'guest',
  name: 'Fresher Software Developer',
  mode: 'basic',
  targetRole: 'Junior Frontend Developer',
  completionScore: 85,
  atsScore: 94,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  isFavorite: true,
  isArchived: false,
  personalInfo: {
    fullName: 'Alex R. Morgan',
    professionalTitle: 'Computer Science Graduate',
    email: 'alex.morgan@email.com',
    phone: '+1 (555) 234-5678',
    address: 'Austin, TX',
    linkedin: 'linkedin.com/in/alexmorgan-cs',
    portfolio: 'alexmorgan.dev',
    careerObjective: 'Enthusiastic Computer Science graduate with strong foundation in React, TypeScript, and modern web software principles. Eager to contribute to a high-growth tech team as a Junior Frontend Engineer.'
  },
  education: [
    {
      id: 'edu-1',
      school: 'University of Texas at Austin',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      location: 'Austin, TX',
      startDate: '2020-08',
      endDate: '2024-05',
      current: false,
      gpa: '3.8 / 4.0',
      coursework: 'Data Structures & Algorithms, Web Development, Software Engineering, Database Systems'
    }
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'TechStart Internship Program',
      position: 'Frontend Developer Intern',
      location: 'Austin, TX',
      type: 'Internship',
      startDate: '2023-06',
      endDate: '2023-08',
      current: false,
      summary: 'Collaborated in an agile team of 4 developers to build responsive web pages.',
      highlights: [
        'Developed 8 reusable React UI components with TypeScript and Tailwind CSS.',
        'Improved page loading speed by 25% by optimizing image assets and lazy loading modules.',
        'Participated in daily standups, code reviews, and Git feature branch workflows.'
      ],
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Git']
    }
  ],
  skills: [
    { id: 'sk-1', name: 'JavaScript (ES6+)', level: 4, category: 'Programming' },
    { id: 'sk-2', name: 'TypeScript', level: 4, category: 'Programming' },
    { id: 'sk-3', name: 'React.js', level: 4, category: 'Programming' },
    { id: 'sk-4', name: 'HTML5 & CSS3', level: 5, category: 'Programming' },
    { id: 'sk-5', name: 'Git & GitHub', level: 4, category: 'Programming' },
    { id: 'sk-6', name: 'Problem Solving', level: 5, category: 'Soft Skills' }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'DevTracker - Task Management Web App',
      subtitle: 'Personal React Project',
      githubUrl: 'github.com/alexmorgan/devtracker',
      liveUrl: 'devtracker-demo.vercel.app',
      startDate: '2024-01',
      endDate: '2024-03',
      highlights: [
        'Built full-stack task board with drag-and-drop support using React and Context API.',
        'Implemented persistent local storage state and responsive mobile-first UI.'
      ],
      techStack: ['React', 'TypeScript', 'Tailwind CSS']
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Meta Frontend Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      issueDate: '2023-11',
      credentialId: 'META-FE-9921'
    }
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'Spanish', proficiency: 'Intermediate' }
  ],
  interests: ['Open Source Contribution', 'Competitive Coding', 'Tech Blogging'],
  publications: [],
  awards: [],
  volunteer: [],
  references: [],
  researchPapers: [],
  patents: [],
  leadership: [],
  customSections: [],
  declaration: {
    declarationText: 'I hereby declare that all the information provided above is true and correct to the best of my knowledge.',
    place: 'Austin, TX',
    date: '2026-08-01',
    signatureText: 'Alex R. Morgan'
  },
  style: {
    templateId: 'modern',
    fontId: 'Inter',
    fontSize: 'medium',
    primaryColor: '#4f46e5',
    secondaryColor: '#312e81',
    textColor: '#1e293b',
    backgroundColor: '#ffffff',
    lineSpacing: 'normal',
    margins: 'normal',
    sectionOrder: ['personalInfo', 'careerObjective', 'education', 'skills', 'experience', 'projects', 'certifications', 'languages', 'declaration'],
    pageSize: 'a4',
    headerStyle: 'modern',
    sidebarLayout: 'left',
    showIcons: true,
    showPhoto: false
  }
};

export const SAMPLE_MEDIUM_RESUME: Resume = {
  id: 'sample-medium-1',
  userId: 'guest',
  name: 'Mid-Level Full Stack Engineer',
  mode: 'medium',
  targetRole: 'Senior Frontend / Full Stack Engineer',
  completionScore: 92,
  atsScore: 97,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  isFavorite: true,
  isArchived: false,
  personalInfo: {
    fullName: 'Sophia E. Martinez',
    professionalTitle: 'Full Stack Software Engineer',
    email: 'sophia.martinez@dev.io',
    phone: '+1 (555) 987-6543',
    address: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/sophiamartinez-dev',
    portfolio: 'sophiamartinez.io',
    professionalSummary: 'Result-oriented Full Stack Engineer with 4+ years of experience designing and scaling web applications using React, Next.js, Node.js, and Cloud Infrastructure. Proven track record of boosting platform performance by 40% and driving high-converting user features.'
  },
  education: [
    {
      id: 'edu-1',
      school: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Electrical Engineering & Computer Science',
      location: 'Berkeley, CA',
      startDate: '2016-08',
      endDate: '2020-05',
      current: false,
      gpa: '3.9 / 4.0'
    }
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'CloudPulse Analytics Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      type: 'Full-time',
      startDate: '2022-04',
      endDate: 'Present',
      current: true,
      summary: 'Lead frontend architect for SaaS analytics dashboard with 150k active monthly users.',
      highlights: [
        'Architected real-time data visualization engine using React, TypeScript, and D3.js, decreasing query render times by 45%.',
        'Mentored 5 junior engineers and established automated unit test suites with Jest and Playwright.',
        'Migrated monolithic app to Next.js App Router server components, improving Core Web Vitals score to 98.'
      ],
      techStack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS']
    },
    {
      id: 'exp-2',
      company: 'Veloce Digital Labs',
      position: 'Full Stack Engineer',
      location: 'San Francisco, CA',
      type: 'Full-time',
      startDate: '2020-06',
      endDate: '2022-03',
      current: false,
      highlights: [
        'Developed micro-frontend architecture enabling 3 cross-functional teams to deploy independently.',
        'Integrated Stripe billing workflow handling over $2M in annual subscription transactions.'
      ],
      techStack: ['React', 'Express', 'MongoDB', 'Redis', 'Docker']
    }
  ],
  skills: [
    { id: 'sk-1', name: 'React.js & Next.js', level: 5, category: 'Programming' },
    { id: 'sk-2', name: 'TypeScript', level: 5, category: 'Programming' },
    { id: 'sk-3', name: 'Node.js & Express', level: 4, category: 'Programming' },
    { id: 'sk-4', name: 'PostgreSQL & Redis', level: 4, category: 'Programming' },
    { id: 'sk-5', name: 'GraphQL & REST', level: 5, category: 'Programming' },
    { id: 'sk-6', name: 'Agile Leadership', level: 4, category: 'Management' }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'PulseFlow - Open Source Monitoring Tool',
      subtitle: 'Creator & Maintainer',
      githubUrl: 'github.com/sophiamartinez/pulseflow',
      liveUrl: 'pulseflow.dev',
      highlights: [
        'Gained 2.4k GitHub stars and 50+ open source contributors worldwide.',
        'Optimized WebSocket packet serialization leading to 60% memory reduction.'
      ],
      techStack: ['Node.js', 'TypeScript', 'WebSockets', 'Docker']
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      issueDate: '2023-04',
      expiryDate: '2026-04',
      credentialId: 'AWS-ASA-88192'
    }
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'Mandarin', proficiency: 'Fluent' }
  ],
  interests: ['System Architecture Design', 'AI Agent Benchmarking', 'Triathlons'],
  publications: [],
  awards: [
    {
      id: 'award-1',
      title: 'Engineering Excellence Award',
      issuer: 'CloudPulse Analytics',
      date: '2023-12',
      description: 'Awarded for leading the zero-downtime database migration project.'
    }
  ],
  volunteer: [
    {
      id: 'vol-1',
      organization: 'Girls Who Code',
      role: 'Technical Mentor',
      startDate: '2021-09',
      current: true,
      description: 'Provide weekly Python and Web Development tutoring to underrepresented high school students.'
    }
  ],
  references: [
    {
      id: 'ref-1',
      name: 'David Vance',
      title: 'VP of Engineering',
      company: 'CloudPulse Analytics',
      email: 'david.vance@cloudpulse.io',
      phone: '+1 (555) 321-7654',
      relationship: 'Direct Supervisor'
    }
  ],
  researchPapers: [],
  patents: [],
  leadership: [],
  customSections: [],
  style: {
    templateId: 'professional',
    fontId: 'Plus Jakarta Sans',
    fontSize: 'medium',
    primaryColor: '#1e40af',
    secondaryColor: '#1e293b',
    textColor: '#0f172a',
    backgroundColor: '#ffffff',
    lineSpacing: 'normal',
    margins: 'normal',
    sectionOrder: ['personalInfo', 'professionalSummary', 'experience', 'skills', 'projects', 'education', 'certifications', 'awards', 'volunteer', 'references'],
    pageSize: 'a4',
    headerStyle: 'banner',
    sidebarLayout: 'none',
    showIcons: true,
    showPhoto: false
  }
};

export const SAMPLE_ADVANCED_RESUME: Resume = {
  id: 'sample-advanced-1',
  userId: 'guest',
  name: 'Executive VP of Technology & AI',
  mode: 'advanced',
  targetRole: 'VP of Engineering / Chief Technology Officer',
  completionScore: 98,
  atsScore: 99,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  isFavorite: true,
  isArchived: false,
  personalInfo: {
    fullName: 'Dr. Marcus Vance Sterling',
    professionalTitle: 'Vice President of Technology & AI Systems',
    email: 'marcus.sterling@enterprise-tech.org',
    phone: '+1 (555) 777-9900',
    address: 'New York, NY',
    linkedin: 'linkedin.com/in/marcusvancesterling',
    portfolio: 'marcussterling.ai',
    github: 'github.com/mvsterling',
    personalWebsite: 'marcussterling.ai',
    visaStatus: 'US Citizen',
    relocationPreference: 'Open to Global Relocation / Remote',
    securityClearance: 'Top Secret / SCI Eligible',
    salaryExpectation: '$350,000 - $420,000 + Equity',
    professionalSummary: 'Visionary Technology Executive and AI Strategist with 12+ years of executive leadership scaling globally distributed engineering organizations from Series A to IPO. Spearheaded enterprise transformation across 500+ engineers, delivered 14 AI patents, and grew ARR from $20M to $180M.'
  },
  education: [
    {
      id: 'edu-1',
      school: 'Stanford University',
      degree: 'Ph.D.',
      fieldOfStudy: 'Artificial Intelligence & Distributed Systems',
      location: 'Stanford, CA',
      startDate: '2010-09',
      endDate: '2014-06',
      current: false,
      description: 'Dissertation on High-Throughput Neural Vector Databases.'
    },
    {
      id: 'edu-2',
      school: 'MIT',
      degree: 'Master of Science',
      fieldOfStudy: 'Computer Science & Engineering',
      location: 'Cambridge, MA',
      startDate: '2008-09',
      endDate: '2010-05',
      current: false
    }
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Apex AI Global Infrastructure',
      position: 'VP of Technology & Engineering',
      location: 'New York, NY',
      type: 'Full-time',
      startDate: '2021-01',
      endDate: 'Present',
      current: true,
      summary: 'Direct global engineering, security, and AI product divisions comprising 320 personnel across Americas and Europe.',
      highlights: [
        'Built enterprise LLM inference infrastructure powering 2B daily API queries with 99.999% SLA availability.',
        'Reduced annual cloud expenditure by $4.2M through automated GPU cluster scheduling and custom Triton inference kernels.',
        'Led due diligence and technical integration of 2 strategic M&A acquisitions valued at $45M.'
      ],
      techStack: ['PyTorch', 'Kubernetes', 'Go', 'Python', 'AWS', 'LLM Infrastructure']
    },
    {
      id: 'exp-2',
      company: 'OmniData Platforms Corp',
      position: 'Director of Machine Learning & Infrastructure',
      location: 'New York, NY',
      type: 'Full-time',
      startDate: '2016-06',
      endDate: '2020-12',
      current: false,
      highlights: [
        'Scaled ML team from 6 to 65 engineers; established company-wide AI Ethics and Compliance framework.',
        'Architected real-time fraud detection engine saving global financial clients $120M+ annually.'
      ],
      techStack: ['Spark', 'Scala', 'Kafka', 'TensorFlow', 'PostgreSQL']
    }
  ],
  skills: [
    { id: 'sk-1', name: 'Executive Leadership & Strategy', level: 5, category: 'Management' },
    { id: 'sk-2', name: 'Enterprise AI & LLM Systems', level: 5, category: 'AI' },
    { id: 'sk-3', name: 'Distributed Systems & Cloud Architecture', level: 5, category: 'Engineering' },
    { id: 'sk-4', name: 'M&A Technical Due Diligence', level: 5, category: 'Finance' },
    { id: 'sk-5', name: 'P&L Management ($50M+)', level: 5, category: 'Management' }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'NeuralScale Enterprise Framework',
      subtitle: 'Global Enterprise AI Platform',
      liveUrl: 'neuralscale.ai',
      highlights: [
        'Deployed to 40 Fortune 500 enterprise clients for automated document extraction and RAG intelligence.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Certified Information Systems Security Professional (CISSP)',
      issuer: '(ISC)²',
      issueDate: '2018-05',
      expiryDate: '2027-05',
      credentialId: 'CISSP-90182'
    }
  ],
  languages: [
    { id: 'lang-1', name: 'English', proficiency: 'Native' },
    { id: 'lang-2', name: 'French', proficiency: 'Fluent' },
    { id: 'lang-3', name: 'German', proficiency: 'Intermediate' }
  ],
  interests: ['Private Aviation', 'Classical Piano', 'Venture Angel Investing'],
  publications: [
    {
      id: 'pub-1',
      title: 'Distributed Vector Indexing for Billion-Scale Neural Search',
      publisher: 'IEEE Transactions on Knowledge & Data Engineering',
      date: '2022-03',
      url: 'doi.org/10.1109/TKDE.2022.9018',
      description: 'Peer-reviewed research detailing high-concurrency vector graph indexing algorithms.'
    }
  ],
  awards: [
    {
      id: 'award-1',
      title: 'Forbes 40 Under 40 Tech Visionaries',
      issuer: 'Forbes Media',
      date: '2023-10',
      description: 'Recognized for pioneering sustainable AI cloud architecture.'
    }
  ],
  volunteer: [],
  references: [],
  researchPapers: [
    {
      id: 'rp-1',
      title: 'Optimizing Transformer Attention Latency on Multi-Node Clusters',
      journal: 'NeurIPS Proceedings',
      date: '2021-12',
      doi: '10.48550/arXiv.2112.0912',
      summary: 'Demonstrated 3.2x speedup in distributed attention computation using asynchronous gradient streaming.'
    }
  ],
  patents: [
    {
      id: 'pat-1',
      title: 'System and Method for Asynchronous Parallel Model Inference in Heterogeneous Clusters',
      patentNumber: 'US Patent #11,892,104',
      issueDate: '2023-02',
      status: 'Granted',
      description: 'Patented hardware-software scheduler for dynamic AI tensor workload distribution.'
    }
  ],
  leadership: [
    {
      id: 'lead-1',
      organization: 'Global AI Safety Consortium',
      role: 'Board Trustee & Technical Chair',
      period: '2022 - Present',
      description: 'Advise policymakers and enterprise CTOs on safe AI deployment guidelines and audit standards.'
    }
  ],
  customSections: [
    {
      id: 'cs-1',
      sectionTitle: 'Keynote Speeches & Press',
      items: [
        {
          id: 'csi-1',
          title: 'Keynote Speaker at AWS re:Invent 2023',
          subtitle: 'Las Vegas, NV',
          date: '2023-11',
          description: 'Delivered keynote on "The Future of Enterprise Autonomous AI Infrastructure" to 12,000 attendees.'
        }
      ]
    }
  ],
  style: {
    templateId: 'executive',
    fontId: 'Playfair Display',
    fontSize: 'medium',
    primaryColor: '#0f172a',
    secondaryColor: '#475569',
    textColor: '#0f172a',
    backgroundColor: '#ffffff',
    lineSpacing: 'relaxed',
    margins: 'spacious',
    sectionOrder: ['personalInfo', 'professionalSummary', 'experience', 'patents', 'researchPapers', 'publications', 'leadership', 'education', 'skills', 'awards', 'customSections'],
    pageSize: 'a4',
    headerStyle: 'centered',
    sidebarLayout: 'none',
    showIcons: true,
    showPhoto: false
  }
};
