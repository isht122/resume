export type ResumeMode = 'basic' | 'medium' | 'advanced';
export type PageSize = 'a4' | 'letter';
export type LineSpacing = 'compact' | 'normal' | 'relaxed';
export type MarginSize = 'compact' | 'normal' | 'spacious';
export type FontSizeOption = 'small' | 'medium' | 'large';

export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  portfolio: string;
  photo?: string;
  // Basic
  careerObjective?: string;
  // Medium & Advanced
  professionalSummary?: string;
  // Advanced specific
  github?: string;
  behance?: string;
  dribbble?: string;
  kaggle?: string;
  stackoverflow?: string;
  personalWebsite?: string;
  visaStatus?: string;
  relocationPreference?: string;
  securityClearance?: string;
  salaryExpectation?: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  gpa?: string;
  coursework?: string;
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship' | 'Freelance' | 'Consulting' | 'Startup';
  startDate: string;
  endDate: string;
  current: boolean;
  summary?: string;
  highlights: string[];
  techStack?: string[];
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
  category: 
    | 'Programming' 
    | 'Marketing' 
    | 'Finance' 
    | 'HR' 
    | 'Healthcare' 
    | 'Engineering' 
    | 'Sales' 
    | 'Management' 
    | 'AI' 
    | 'Data Science' 
    | 'Design' 
    | 'Product' 
    | 'Accounting' 
    | 'Soft Skills' 
    | 'Other';
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  liveUrl?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  highlights: string[];
  techStack?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'Native' | 'Fluent' | 'Advanced' | 'Intermediate' | 'Basic';
}

export interface Publication {
  id: string;
  title: string;
  publisher: string;
  date: string;
  url?: string;
  description?: string;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
}

export interface Volunteer {
  id: string;
  organization: string;
  role: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description: string;
}

export interface Reference {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  relationship: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  journal: string;
  date: string;
  doi?: string;
  summary: string;
}

export interface Patent {
  id: string;
  title: string;
  patentNumber: string;
  issueDate: string;
  status: 'Granted' | 'Pending' | 'Filed';
  description: string;
}

export interface Leadership {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description: string;
}

export interface CustomSection {
  id: string;
  sectionTitle: string;
  items: CustomSectionItem[];
}

export interface DeclarationSignature {
  declarationText: string;
  place: string;
  date: string;
  signatureText?: string;
  signatureImage?: string;
}

export interface ResumeStyle {
  templateId: string;
  fontId: string;
  fontSize: FontSizeOption;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  backgroundColor: string;
  lineSpacing: LineSpacing;
  margins: MarginSize;
  sectionOrder: string[];
  pageSize: PageSize;
  headerStyle: 'standard' | 'centered' | 'banner' | 'modern';
  sidebarLayout: 'none' | 'left' | 'right';
  showIcons: boolean;
  showPhoto: boolean;
}

export interface Resume {
  id: string;
  userId: string;
  name: string;
  mode: ResumeMode;
  targetRole: string;
  completionScore: number;
  atsScore: number;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
  isArchived: boolean;
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  interests: string[];
  publications: Publication[];
  awards: Award[];
  volunteer: Volunteer[];
  references: Reference[];
  researchPapers: ResearchPaper[];
  patents: Patent[];
  leadership: Leadership[];
  customSections: CustomSection[];
  declaration?: DeclarationSignature;
  style: ResumeStyle;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  isGuest: boolean;
  theme: 'light' | 'dark' | 'system';
  exportPreference: 'pdf' | 'png' | 'print';
}

export interface CoverLetter {
  id: string;
  resumeId?: string;
  title: string;
  recipientName: string;
  recipientTitle: string;
  companyName: string;
  companyAddress: string;
  jobTitle: string;
  jobReferenceId?: string;
  opening: string;
  body: string;
  closing: string;
  createdAt: string;
  updatedAt: string;
}
