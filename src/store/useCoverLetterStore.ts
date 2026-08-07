import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CoverLetter } from '../types/resume';

interface CoverLetterState {
  coverLetters: CoverLetter[];
  activeCoverLetterId: string | null;

  setActiveCoverLetterId: (id: string | null) => void;
  createCoverLetter: (title: string, jobTitle: string, companyName: string) => CoverLetter;
  updateCoverLetter: (id: string, updates: Partial<CoverLetter>) => void;
  deleteCoverLetter: (id: string) => void;
  getActiveCoverLetter: () => CoverLetter | null;
}

const INITIAL_COVER_LETTER: CoverLetter = {
  id: 'cl-sample-1',
  title: 'Senior Frontend Engineer Application',
  recipientName: 'Hiring Manager',
  recipientTitle: 'Director of Talent Acquisition',
  companyName: 'TechCorp Solutions',
  companyAddress: '100 Innovation Way, San Francisco, CA',
  jobTitle: 'Senior Frontend Engineer',
  jobReferenceId: 'JOB-9021',
  opening: 'Dear Hiring Manager,',
  body: `I am writing to express my strong interest in the Senior Frontend Engineer position at TechCorp Solutions. With over 4 years of hands-on experience architecting scalable React & Next.js web applications, I am eager to bring my expertise in performance optimization and user interface design to your engineering team.

In my previous role at CloudPulse Analytics, I led frontend development for our flagship SaaS dashboard serving 150,000 monthly active users. During my tenure, I reduced initial bundle loading times by 45% and mentored a cross-functional team of junior engineers. My deep passion for building high-performing, accessible, and intuitive digital products aligns closely with TechCorp's mission of powering seamless digital experiences.

I am particularly excited about TechCorp Solutions' work in cloud analytics and would welcome the opportunity to discuss how my technical skills and leadership experience can drive value for your team.`,
  closing: 'Sincerely,\nSophia E. Martinez',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useCoverLetterStore = create<CoverLetterState>()(
  persist(
    (set, get) => ({
      coverLetters: [INITIAL_COVER_LETTER],
      activeCoverLetterId: INITIAL_COVER_LETTER.id,

      setActiveCoverLetterId: (id) => set({ activeCoverLetterId: id }),

      getActiveCoverLetter: () => {
        const { coverLetters, activeCoverLetterId } = get();
        return coverLetters.find((cl) => cl.id === activeCoverLetterId) || coverLetters[0] || null;
      },

      createCoverLetter: (title, jobTitle, companyName) => {
        const newCl: CoverLetter = {
          id: 'cl-' + Date.now(),
          title: title || `Cover Letter - ${jobTitle}`,
          recipientName: 'Hiring Manager',
          recipientTitle: 'Head of Recruitment',
          companyName: companyName || 'Target Company',
          companyAddress: 'City, State',
          jobTitle: jobTitle || 'Target Role',
          opening: 'Dear Hiring Manager,',
          body: `I am writing to express my enthusiasm for the ${jobTitle || 'Role'} position at ${companyName || 'your company'}. My background in software engineering, problem solving, and team collaboration makes me an ideal fit for this role.\n\nThank you for considering my application. I look forward to the possibility of discussing how my skills and experience will benefit your team.`,
          closing: 'Best regards,\nYour Name',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          coverLetters: [newCl, ...state.coverLetters],
          activeCoverLetterId: newCl.id,
        }));

        return newCl;
      },

      updateCoverLetter: (id, updates) => {
        set((state) => ({
          coverLetters: state.coverLetters.map((cl) =>
            cl.id === id ? { ...cl, ...updates, updatedAt: new Date().toISOString() } : cl
          ),
        }));
      },

      deleteCoverLetter: (id) => {
        set((state) => {
          const filtered = state.coverLetters.filter((cl) => cl.id !== id);
          return {
            coverLetters: filtered,
            activeCoverLetterId: state.activeCoverLetterId === id ? (filtered[0]?.id || null) : state.activeCoverLetterId,
          };
        });
      },
    }),
    {
      name: 'my-resume-cover-letter-storage',
    }
  )
);
