import { Mail, Phone, MapPin, Globe, CheckCircle } from 'lucide-react';
import type { Resume } from '../../types/resume';

interface ResumeRendererProps {
  resume: Resume;
  className?: string;
  isPrint?: boolean;
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ resume, className = '', isPrint = false }) => {
  const { style, personalInfo, education, experience, skills, projects, certifications, languages, publications, researchPapers, patents, leadership, customSections, declaration } = resume;

  // Custom typography styles based on style.fontId
  const fontStyle =
    style.fontId === 'Playfair Display' ? { fontFamily: "'Playfair Display', serif" } :
      style.fontId === 'Outfit' ? { fontFamily: "'Outfit', sans-serif" } :
        style.fontId === 'Plus Jakarta Sans' ? { fontFamily: "'Plus Jakarta Sans', sans-serif" } :
          style.fontId === 'Fira Code' ? { fontFamily: "'Fira Code', monospace" } :
            { fontFamily: "'Inter', sans-serif" };

  const primaryColor = style.primaryColor || '#4f46e5';
  const templateId = style.templateId || 'modern';

  // Section order helper
  const renderSection = (key: string) => {
    switch (key) {
      case 'careerObjective':
      case 'professionalSummary':
        const summaryText = personalInfo.professionalSummary || personalInfo.careerObjective;
        if (!summaryText) return null;
        return (
          <div key="summary" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-2" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              {resume.mode === 'advanced' ? 'Executive Summary' : resume.mode === 'medium' ? 'Professional Summary' : 'Career Objective'}
            </h3>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {summaryText}
            </p>
          </div>
        );

      case 'experience':
        if (!experience || experience.length === 0) return null;
        return (
          <div key="experience" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-3" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Work Experience
            </h3>
            <div className="space-y-3.5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-xs text-slate-900 dark:text-slate-600">{exp.position}</span>
                    <span className="text-[11px] font-semibold text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400 italic">
                    <span>{exp.company}</span>
                    <span>{exp.location}</span>
                  </div>
                  {exp.summary && <p className="text-[11px] text-slate-600 mt-1">{exp.summary}</p>}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-[11px] text-slate-700 dark:text-slate-300 mt-1 space-y-0.5">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="leading-snug">{h}</li>
                      ))}
                    </ul>
                  )}
                  {exp.techStack && exp.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {exp.techStack.map((t, idx) => (
                        <span key={idx} className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        if (!education || education.length === 0) return null;
        return (
          <div key="education" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-3" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-xs text-slate-900 dark:text-slate-600">{edu.degree} in {edu.fieldOfStudy}</span>
                    <span className="text-[11px] font-semibold text-slate-500">{(edu.startDate || edu.endDate || edu.current) && <>{edu.startDate} – {edu.current ? 'Present' : edu.endDate}</>}</span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                    {edu.school} {edu.gpa ? `• GPA: ${edu.gpa}` : ''}
                  </div>
                  {edu.coursework && (
                    <p className="text-[10px] text-slate-500 mt-0.5">Relevant Coursework: {edu.coursework}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        if (!skills || skills.length === 0) return null;
        return (
          <div key="skills" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-2.5" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Skills & Competencies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((sk) => (
                <span
                  key={sk.id}
                  className="px-2 py-1 rounded text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60"
                >
                  {sk.name}
                </span>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (!projects || projects.length === 0) return null;
        return (
          <div key="projects" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-3" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Key Projects
            </h3>
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-xs text-slate-900 dark:text-slate-600">{p.title}</span>
                    {p.liveUrl && <span className="text-[10px] text-brand-600 font-semibold">{p.liveUrl}</span>}
                  </div>
                  {p.subtitle && <div className="text-[10px] text-slate-500 italic">{p.subtitle}</div>}
                  {p.highlights && (
                    <ul className="list-disc list-inside text-[11px] text-slate-700 dark:text-slate-300 mt-1 space-y-0.5">
                      {p.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'certifications':
        if (!certifications || certifications.length === 0) return null;
        return (
          <div key="certifications" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-2" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Certifications
            </h3>
            <div className="space-y-1.5">
              {certifications.map((c) => (
                <div key={c.id} className="text-[11px]">
                  <span className="font-bold text-slate-800 dark:text-slate-600">{c.name}</span>
                  <span className="text-slate-500">{c.issuer && <> — {c.issuer}</>}{c.issueDate && <> ({c.issueDate})</>}</span>
                  {c.credentialId && <span className="text-[10px] text-slate-400 block">ID: {c.credentialId}</span>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (!languages || languages.length === 0) return null;
        return (
          <div key="languages" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-2" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Languages
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
              {languages.map((l) => (
                <span key={l.id} className="font-medium text-slate-700 dark:text-slate-300">
                  {l.name} <span className="text-slate-400 text-[10px]">({l.proficiency})</span>
                </span>
              ))}
            </div>
          </div>
        );

      case 'publications':
        if (!publications || publications.length === 0) return null;
        return (
          <div key="publications" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-2" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Publications & Papers
            </h3>
            <div className="space-y-2">
              {publications.map((pub) => (
                <div key={pub.id} className="text-[11px]">
                  <div className="font-bold text-slate-900 dark:text-slate-100">{pub.title}</div>
                  <div className="text-slate-500">{pub.publisher} • {pub.date}</div>
                  {pub.description && <p className="text-slate-600 mt-0.5">{pub.description}</p>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'patents':
        if (!patents || patents.length === 0) return null;
        return (
          <div key="patents" className="mb-5">
            <h3 className="text-xs uppercase tracking-wider font-extrabold pb-1 border-b mb-2" style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
              Patents
            </h3>
            <div className="space-y-1.5 text-[11px]">
              {patents.map((pat) => (
                <div key={pat.id}>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{pat.title}</span>
                  <span className="text-slate-500"> ({pat.patentNumber} - {pat.status})</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'declaration':
        if (!declaration || !declaration.declarationText) return null;
        return (
          <div key="declaration" className="mt-6 pt-4 border-t border-slate-200 text-[11px]">
            <p className="italic text-slate-600">{declaration.declarationText}</p>
            <div className="flex justify-between items-end mt-4">
              <div>
                <div>Place: {declaration.place}</div>
                <div>Date: {declaration.date}</div>
              </div>
              <div className="text-right border-t border-slate-400 pt-1 font-bold min-w-[120px]">
                {declaration.signatureText || 'Signature'}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const fallbackOrder = ['careerObjective', 'professionalSummary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'publications', 'patents', 'declaration'];
  const ownOrder = style.sectionOrder || fallbackOrder;
  const mergedOrder = [...ownOrder, ...fallbackOrder.filter((k) => !ownOrder.includes(k))];
  const defaultSectionOrder = mergedOrder.includes('professionalSummary') ? mergedOrder.filter((k) => k !== 'careerObjective') : mergedOrder;
  // Template rendering variants
  return (
    <div
      id="resume-preview-container"
      style={fontStyle}
      className={`w-full bg-white text-slate-900 p-8 sm:p-10 rounded-xl shadow-xl border border-slate-200 overflow-hidden text-left ${className}`}
    >

      {/* HEADER SECTION */}
      {templateId === 'ats-classic' ? (
        <div className="text-center border-b-2 border-slate-900 pb-4 mb-5">
          <h1 className="text-2xl font-bold uppercase tracking-wide text-slate-900">{personalInfo.fullName}</h1>
          <p className="text-xs font-semibold text-slate-700 uppercase mt-0.5">{personalInfo.professionalTitle}</p>
          <div className="flex flex-wrap justify-center items-center gap-3 text-[11px] text-slate-800 mt-2 font-medium">
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          </div>
        </div>
      ) : templateId === 'executive' || templateId === 'elegant' || templateId === 'academic' ? (
        <div className="text-center pb-6 mb-6 border-b-2" style={{ borderColor: `${primaryColor}30` }}>
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: primaryColor }}>{personalInfo.fullName}</h1>
          <p className="text-sm font-semibold uppercase tracking-widest text-slate-600 mt-1">{personalInfo.professionalTitle}</p>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-slate-600 mt-3 font-medium">
            {personalInfo.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{personalInfo.email}</span>}
            {personalInfo.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{personalInfo.phone}</span>}
            {personalInfo.address && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{personalInfo.address}</span>}
            {personalInfo.linkedin && <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{personalInfo.linkedin}</span>}
          </div>
        </div>
      ) : templateId === 'professional' || templateId === 'business' ? (
        <div className="p-6 rounded-xl text-white mb-6 shadow-md" style={{ backgroundColor: primaryColor }}>
          <h1 className="text-2xl font-bold tracking-tight">{personalInfo.fullName}</h1>
          <p className="text-xs uppercase tracking-wider text-white/80 font-semibold mt-0.5">{personalInfo.professionalTitle}</p>
          <div className="flex flex-wrap gap-4 text-[11px] text-white/90 mt-3 font-medium">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.address && <span>{personalInfo.address}</span>}
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          </div>
        </div>
      ) : (
        /* Modern / Default Header */
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: primaryColor }}>{personalInfo.fullName}</h1>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mt-0.5">{personalInfo.professionalTitle}</p>
          </div>
          <div className="text-[11px] text-slate-600 space-y-0.5 mt-3 sm:mt-0 font-medium">
            {personalInfo.email && <div className="flex items-center gap-1.5"><Mail className="w-3 h-3 text-slate-400" />{personalInfo.email}</div>}
            {personalInfo.phone && <div className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-slate-400" />{personalInfo.phone}</div>}
            {personalInfo.address && <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-slate-400" />{personalInfo.address}</div>}
            {personalInfo.linkedin && <div className="flex items-center gap-1.5"><Globe className="w-3 h-3 text-slate-400" />{personalInfo.linkedin}</div>}
          </div>
        </div>
      )}

      {/* BODY SECTIONS REORDERED BY USER PREFERENCE */}
      <div className="space-y-1">
        {defaultSectionOrder.map((sectionKey) => renderSection(sectionKey))}
      </div>

      {/* QR CODE & PORTFOLIO FOOTER FOR ADVANCED RESUMES */}
      {resume.mode === 'advanced' && personalInfo.portfolio && (
        <div className="mt-8 pt-4 border-t border-slate-200 text-[10px] text-slate-500">
          <div>Portfolio: {personalInfo.portfolio}</div>
        </div>
      )}

    </div>
  );
};
