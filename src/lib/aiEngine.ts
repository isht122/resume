import type { Resume } from '../types/resume';

export const ACTION_VERBS = [
  'Architected', 'Spearheaded', 'Accelerated', 'Engineered', 'Orchestrated',
  'Pioneered', 'Streamlined', 'Optimized', 'Transformed', 'Championed',
  'Implemented', 'Delivered', 'Generated', 'Expanded', 'Automated',
  'Formulated', 'Conceptualized', 'Executed', 'Negotiated', 'Overhauled'
];

export interface AtsCheckResult {
  score: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  breakdown: {
    contactInfo: { score: number; max: 20; feedback: string[] };
    formatting: { score: number; max: 20; feedback: string[] };
    actionVerbs: { score: number; max: 20; feedback: string[] };
    keywords: { score: number; max: 20; feedback: string[] };
    sections: { score: number; max: 20; feedback: string[] };
  };
  missingKeywords: string[];
  suggestions: string[];
}

export function generateAiSummary(role: string, level: string = 'Mid-level'): string {
  const cleanRole = role || 'Software Professional';
  if (level === 'Fresher') {
    return `Ambitious and detail-oriented ${cleanRole} with a solid academic foundation in modern industry standards and hands-on project experience. Demonstrated problem-solving capabilities, strong communication, and eagerness to drive impact in a collaborative engineering team.`;
  }
  if (level === 'Executive') {
    return `Strategic and results-driven ${cleanRole} with over 10+ years of executive leadership driving multi-million dollar technology initiatives, cross-functional organizational growth, and high-velocity product delivery. Proven track record of scaling enterprise operations while maintaining 99.99% operational excellence.`;
  }
  return `Results-driven ${cleanRole} with proven expertise in designing, executing, and scaling high-impact projects. Strong track record of improving process efficiency by 35%+ and collaborating across cross-functional teams to deliver end-to-end user solutions.`;
}

export function generateCareerObjective(role: string): string {
  const cleanRole = role || 'Graduate';
  return `Enthusiastic and motivated ${cleanRole} seeking an entry-level position to leverage analytical problem-solving skills, academic training, and passion for technology to add immediate value to team objectives.`;
}

export function improveBulletPoint(bullet: string): string {
  if (!bullet || bullet.trim().length === 0) {
    return 'Spearheaded key project initiatives, leading to a 30% increase in operational efficiency and team productivity.';
  }
  const randomVerb = ACTION_VERBS[Math.floor(Math.random() * ACTION_VERBS.length)];
  const trimmed = bullet.trim().replace(/^(I |We |Was |Did )/i, '');
  
  if (!trimmed.includes('%') && !trimmed.match(/\d+/)) {
    return `${randomVerb} ${trimmed.charAt(0).toLowerCase() + trimmed.slice(1)}, driving a 25% improvement in performance and user engagement.`;
  }
  return `${randomVerb} ${trimmed.charAt(0).toLowerCase() + trimmed.slice(1)}`;
}

export function getRecommendedSkillsForRole(role: string): string[] {
  const lower = role.toLowerCase();
  if (lower.includes('frontend') || lower.includes('react') || lower.includes('web')) {
    return ['TypeScript', 'React.js', 'Next.js', 'Tailwind CSS', 'GraphQL', 'Web Performance Optimization', 'State Management'];
  }
  if (lower.includes('backend') || lower.includes('node') || lower.includes('java')) {
    return ['Node.js', 'PostgreSQL', 'Microservices', 'Docker', 'RESTful APIs', 'Redis', 'CI/CD Pipelines'];
  }
  if (lower.includes('data') || lower.includes('ai') || lower.includes('machine learning')) {
    return ['Python', 'PyTorch', 'SQL', 'Pandas', 'LLM Fine-tuning', 'Vector Databases', 'Data Visualization'];
  }
  if (lower.includes('manager') || lower.includes('product') || lower.includes('lead')) {
    return ['Product Strategy', 'Agile/Scrum', 'Stakeholder Management', 'Roadmap Planning', 'KPI Tracking', 'User Research'];
  }
  return ['Strategic Thinking', 'Project Management', 'Data Analysis', 'Cross-functional Leadership', 'Problem Solving'];
}

export function analyzeResumeForAts(resume: Resume): AtsCheckResult {
  const info = resume.personalInfo;
  const feedbackContact: string[] = [];
  let contactScore = 20;

  if (!info.email) { contactScore -= 5; feedbackContact.push('Add an email address.'); }
  if (!info.phone) { contactScore -= 5; feedbackContact.push('Add a phone number.'); }
  if (!info.linkedin) { contactScore -= 4; feedbackContact.push('Add a LinkedIn profile URL for recruiter validation.'); }
  if (!info.address) { contactScore -= 3; feedbackContact.push('Add your city & state/country location.'); }
  if (contactScore === 20) feedbackContact.push('Contact info is complete and ATS-parseable!');

  let formatScore = 20;
  const feedbackFormat: string[] = [];
  if (resume.style.templateId === 'ats-classic') {
    formatScore = 20;
    feedbackFormat.push('Using 100% ATS Classic template — perfect formatting structure!');
  } else {
    formatScore = 18;
    feedbackFormat.push('Template layout is clean. Avoid using text inside images or unusual symbols.');
  }

  let actionScore = 15;
  const feedbackAction: string[] = [];
  const allHighlights = resume.experience.flatMap(e => e.highlights || []);
  const countWithActionVerbs = allHighlights.filter(h => 
    ACTION_VERBS.some(v => h.toLowerCase().startsWith(v.toLowerCase()))
  ).length;

  if (allHighlights.length > 0) {
    if (countWithActionVerbs >= allHighlights.length / 2) {
      actionScore = 20;
      feedbackAction.push('Great job! More than 50% of your work bullet points start with strong action verbs.');
    } else {
      actionScore = 14;
      feedbackAction.push('Use more powerful action verbs like "Spearheaded", "Architected", or "Optimized" at the start of bullet points.');
    }
  } else {
    actionScore = 10;
    feedbackAction.push('Add bullet points with action verbs to work experience.');
  }

  let keywordScore = 15;
  const feedbackKeywords: string[] = [];
  const missingKeywords: string[] = [];
  const recommended = getRecommendedSkillsForRole(resume.targetRole || info.professionalTitle);

  const existingSkills = resume.skills.map(s => s.name.toLowerCase());
  recommended.forEach(rec => {
    if (!existingSkills.includes(rec.toLowerCase())) {
      missingKeywords.push(rec);
    }
  });

  if (missingKeywords.length === 0) {
    keywordScore = 20;
    feedbackKeywords.push('All top recommended keywords for your target role are present!');
  } else {
    keywordScore = Math.max(10, 20 - missingKeywords.length * 2);
    feedbackKeywords.push(`Consider adding these high-demand keywords: ${missingKeywords.slice(0, 4).join(', ')}.`);
  }

  let sectionScore = 20;
  const feedbackSections: string[] = [];
  if (resume.education.length === 0) { sectionScore -= 5; feedbackSections.push('Add Education history.'); }
  if (resume.experience.length === 0 && resume.projects.length === 0) { sectionScore -= 8; feedbackSections.push('Add Work Experience or Projects.'); }
  if (resume.skills.length < 4) { sectionScore -= 5; feedbackSections.push('Add at least 5 key skills.'); }
  if (sectionScore === 20) feedbackSections.push('All essential resume sections are populated.');

  const totalScore = Math.round(contactScore + formatScore + actionScore + keywordScore + sectionScore);
  const grade: AtsCheckResult['grade'] = 
    totalScore >= 95 ? 'A+' :
    totalScore >= 85 ? 'A' :
    totalScore >= 75 ? 'B' :
    totalScore >= 60 ? 'C' : 'D';

  const suggestions: string[] = [
    ...feedbackContact.filter(f => !f.includes('complete')),
    ...feedbackFormat.filter(f => f.includes('Avoid')),
    ...feedbackAction.filter(f => f.includes('Use more')),
    ...feedbackKeywords.filter(f => f.includes('Consider')),
    ...feedbackSections.filter(f => f.includes('Add')),
  ];

  return {
    score: totalScore,
    grade,
    breakdown: {
      contactInfo: { score: contactScore, max: 20, feedback: feedbackContact },
      formatting: { score: formatScore, max: 20, feedback: feedbackFormat },
      actionVerbs: { score: actionScore, max: 20, feedback: feedbackAction },
      keywords: { score: keywordScore, max: 20, feedback: feedbackKeywords },
      sections: { score: sectionScore, max: 20, feedback: feedbackSections },
    },
    missingKeywords,
    suggestions: suggestions.length > 0 ? suggestions : ['Your resume is highly optimized for ATS scanners!']
  };
}
