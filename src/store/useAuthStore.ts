import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile } from '../types/resume';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'register' | 'forgot';
  
  // Actions
  loginAsGuest: () => void;
  loginWithGoogle: () => void;
  loginWithEmail: (email: string) => void;
  registerWithEmail: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  openAuthModal: (tab?: 'login' | 'register' | 'forgot') => void;
  closeAuthModal: () => void;
}

const DEFAULT_GUEST_USER: UserProfile = {
  uid: 'guest-user-1',
  displayName: 'Guest Builder',
  email: 'guest@myresume.app',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  isGuest: true,
  theme: 'light',
  exportPreference: 'pdf',
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: DEFAULT_GUEST_USER,
      isAuthenticated: true,
      isAuthModalOpen: false,
      authModalTab: 'login',

      loginAsGuest: () => {
        set({
          user: DEFAULT_GUEST_USER,
          isAuthenticated: true,
          isAuthModalOpen: false,
        });
      },

      loginWithGoogle: () => {
        set({
          user: {
            uid: 'google-' + Date.now(),
            displayName: 'Alex Morgan',
            email: 'alex.morgan.tech@gmail.com',
            photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
            isGuest: false,
            theme: 'light',
            exportPreference: 'pdf',
          },
          isAuthenticated: true,
          isAuthModalOpen: false,
        });
      },

      loginWithEmail: (email) => {
        set({
          user: {
            uid: 'user-' + Date.now(),
            displayName: email.split('@')[0] || 'User',
            email,
            photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
            isGuest: false,
            theme: 'light',
            exportPreference: 'pdf',
          },
          isAuthenticated: true,
          isAuthModalOpen: false,
        });
      },

      registerWithEmail: (name, email) => {
        set({
          user: {
            uid: 'user-' + Date.now(),
            displayName: name || email.split('@')[0],
            email,
            photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            isGuest: false,
            theme: 'light',
            exportPreference: 'pdf',
          },
          isAuthenticated: true,
          isAuthModalOpen: false,
        });
      },

      logout: () => {
        set({
          user: DEFAULT_GUEST_USER,
          isAuthenticated: true,
        });
      },

      updateProfile: (updates) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        }));
      },

      openAuthModal: (tab = 'login') => set({ isAuthModalOpen: true, authModalTab: tab }),
      closeAuthModal: () => set({ isAuthModalOpen: false }),
    }),
    {
      name: 'my-resume-auth-storage',
    }
  )
);
