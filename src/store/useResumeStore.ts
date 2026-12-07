import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Resume, ResumeMode, ResumeStyle } from '../types/resume';
import { SAMPLE_BASIC_RESUME, SAMPLE_MEDIUM_RESUME, SAMPLE_ADVANCED_RESUME } from '../data/sampleResumes';

interface ResumeStoreState {
  resumes: Resume[];
  activeResumeId: string | null;
  activeStep: number;
  previewZoom: number;
  previewMode: 'desktop' | 'mobile';
  searchQuery: string;
  selectedModeFilter: 'all' | ResumeMode;
  selectedSort: 'updatedAt' | 'name' | 'atsScore' | 'completionScore';
  autoSaveStatus: 'saved' | 'saving' | 'offline';
  history: Resume[]; // History undo buffer
  historyIndex: number;

  // Actions
  setActiveResumeId: (id: string | null) => void;
  setActiveStep: (step: number) => void;
  setPreviewZoom: (zoom: number) => void;
  setPreviewMode: (mode: 'desktop' | 'mobile') => void;
  setSearchQuery: (query: string) => void;
  setSelectedModeFilter: (filter: 'all' | ResumeMode) => void;
  setSelectedSort: (sort: 'updatedAt' | 'name' | 'atsScore' | 'completionScore') => void;

  // Resume CRUD
  createNewResume: (name: string, mode: ResumeMode, templateId?: string) => Resume;
  updateActiveResume: (updater: (draft: Resume) => void) => void;
  duplicateResume: (id: string) => void;
  deleteResume: (id: string) => void;
  toggleFavorite: (id: string) => void;
  toggleArchive: (id: string) => void;

  // Customizations
  updateResumeStyle: (styleUpdater: (styleDraft: ResumeStyle) => void) => void;
  reorderSections: (newOrder: string[]) => void;

  // Helpers
  calculateScores: (resume: Resume) => { completionScore: number; atsScore: number };
  getActiveResume: () => Resume | null;
}

const makeBlank = (s: Resume): Resume => ({
  ...s,
  targetRole: '',
  completionScore: 0,
  atsScore: 0,
  personalInfo: Object.fromEntries(
    Object.keys(s.personalInfo).map((k) => [k, ''])
  ) as unknown as Resume['personalInfo'],
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  interests: [],
  publications: [],
  awards: [],
  volunteer: [],
  references: [],
  researchPapers: [],
  patents: [],
  leadership: [],
  customSections: [],
  declaration: undefined,
});

export const useResumeStore = create<ResumeStoreState>()(
  persist(
    (set, get) => ({
      resumes: [makeBlank(SAMPLE_BASIC_RESUME), makeBlank(SAMPLE_MEDIUM_RESUME), makeBlank(SAMPLE_ADVANCED_RESUME)],
      activeResumeId: SAMPLE_MEDIUM_RESUME.id,
      activeStep: 0,
      previewZoom: 100,
      previewMode: 'desktop',
      searchQuery: '',
      selectedModeFilter: 'all',
      selectedSort: 'updatedAt',
      autoSaveStatus: 'saved',
      history: [],
      historyIndex: -1,

      setActiveResumeId: (id) => set({ activeResumeId: id, activeStep: 0 }),
      setActiveStep: (step) => set({ activeStep: step }),
      setPreviewZoom: (zoom) => set({ previewZoom: zoom }),
      setPreviewMode: (mode) => set({ previewMode: mode }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedModeFilter: (filter) => set({ selectedModeFilter: filter }),
      setSelectedSort: (sort) => set({ selectedSort: sort }),

      getActiveResume: () => {
        const { resumes, activeResumeId } = get();
        return resumes.find((r) => r.id === activeResumeId) || resumes[0] || null;
      },

      createNewResume: (name, mode, templateId = 'modern') => {
        const baseSample =
          mode === 'basic' ? SAMPLE_BASIC_RESUME :
            mode === 'medium' ? SAMPLE_MEDIUM_RESUME :
              SAMPLE_ADVANCED_RESUME;

        const newId = 'resume-' + Date.now();
        const newResume: Resume = {
          ...JSON.parse(JSON.stringify(baseSample)),
          targetRole: '',
          completionScore: 0,
          atsScore: 0,
          personalInfo: Object.fromEntries(
            Object.keys(baseSample.personalInfo).map((k) => [k, ''])
          ) as unknown as Resume['personalInfo'],
          education: [],
          experience: [],
          skills: [],
          projects: [],
          certifications: [],
          languages: [],
          interests: [],
          publications: [],
          awards: [],
          volunteer: [],
          references: [],
          researchPapers: [],
          patents: [],
          leadership: [],
          customSections: [],
          declaration: undefined,
          id: newId,
          name: name || `My ${mode.toUpperCase()} Resume`,
          mode,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          style: {
            ...baseSample.style,
            templateId: templateId || baseSample.style.templateId,
          }
        };

        const { completionScore, atsScore } = get().calculateScores(newResume);
        newResume.completionScore = completionScore;
        newResume.atsScore = atsScore;

        set((state) => ({
          resumes: [newResume, ...state.resumes],
          activeResumeId: newId,
          activeStep: 0,
          autoSaveStatus: 'saved'
        }));

        return newResume;
      },

      updateActiveResume: (updater) => {
        set({ autoSaveStatus: 'saving' });

        set((state) => {
          const activeId = state.activeResumeId;
          if (!activeId) return state;

          const newResumes = state.resumes.map((resume) => {
            if (resume.id !== activeId) return resume;

            const draft = JSON.parse(JSON.stringify(resume)) as Resume;
            updater(draft);
            draft.updatedAt = new Date().toISOString();

            const { completionScore, atsScore } = get().calculateScores(draft);
            draft.completionScore = completionScore;
            draft.atsScore = atsScore;

            return draft;
          });

          return {
            resumes: newResumes,
            autoSaveStatus: 'saved',
          };
        });
      },

      updateResumeStyle: (styleUpdater) => {
        get().updateActiveResume((draft) => {
          styleUpdater(draft.style);
        });
      },

      reorderSections: (newOrder) => {
        get().updateActiveResume((draft) => {
          draft.style.sectionOrder = newOrder;
        });
      },

      duplicateResume: (id) => {
        set((state) => {
          const target = state.resumes.find((r) => r.id === id);
          if (!target) return state;

          const dup: Resume = {
            ...JSON.parse(JSON.stringify(target)),
            id: 'resume-' + Date.now(),
            name: `${target.name} (Copy)`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          return {
            resumes: [dup, ...state.resumes],
            activeResumeId: dup.id,
          };
        });
      },

      deleteResume: (id) => {
        set((state) => {
          const filtered = state.resumes.filter((r) => r.id !== id);
          const nextActive = filtered.length > 0 ? filtered[0].id : null;
          return {
            resumes: filtered,
            activeResumeId: state.activeResumeId === id ? nextActive : state.activeResumeId,
          };
        });
      },

      toggleFavorite: (id) => {
        set((state) => ({
          resumes: state.resumes.map((r) => r.id === id ? { ...r, isFavorite: !r.isFavorite } : r)
        }));
      },

      toggleArchive: (id) => {
        set((state) => ({
          resumes: state.resumes.map((r) => r.id === id ? { ...r, isArchived: !r.isArchived } : r)
        }));
      },

      calculateScores: (resume) => {
        let completionPoints = 0;
        let totalPoints = 10;

        if (resume.personalInfo.fullName) completionPoints += 1;
        if (resume.personalInfo.email) completionPoints += 1;
        if (resume.personalInfo.phone) completionPoints += 1;
        if (resume.personalInfo.careerObjective || resume.personalInfo.professionalSummary) completionPoints += 1;
        if (resume.education.length > 0) completionPoints += 1;
        if (resume.experience.length > 0) completionPoints += 1;
        if (resume.skills.length > 0) completionPoints += 1;
        if (resume.projects.length > 0) completionPoints += 1;
        if (resume.certifications.length > 0) completionPoints += 1;
        if (resume.languages.length > 0) completionPoints += 1;

        const completionScore = Math.min(100, Math.round((completionPoints / totalPoints) * 100));

        let ats = 70;
        if (resume.personalInfo.email && resume.personalInfo.phone) ats += 10;
        if (resume.skills.length >= 5) ats += 10;
        if (resume.experience.some(e => e.highlights && e.highlights.length > 0)) ats += 10;
        const atsScore = Math.min(100, ats);

        return { completionScore, atsScore };
      }
    }),
    {
      name: 'my-resume-storage-v1',
      partialize: (state) => ({
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
        selectedModeFilter: state.selectedModeFilter,
        selectedSort: state.selectedSort
      })
    }
  )
);
