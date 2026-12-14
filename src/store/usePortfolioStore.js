import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePortfolioStore = create(
  persist(
    (set) => ({
      activeSection: 'hero',
      setActiveSection: (section) => set({ activeSection: section }),
      
      loadingProgress: 0,
      setLoadingProgress: (progress) => set((state) => {
        const nextProgress = Math.min(progress, 100);
        return { 
          loadingProgress: nextProgress, 
          isLoading: nextProgress < 100 
        };
      }),
      isLoading: true,
      
      scrollPercent: 0,
      setScrollPercent: (percent) => set({ scrollPercent: percent }),
      
      selectedProject: null,
      setSelectedProject: (proj) => set({ selectedProject: proj }),
      
      // Dark mode
      isDarkMode: false,
      toggleDarkMode: () => set((state) => {
        const newMode = !state.isDarkMode;
        // Update document class
        if (newMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { isDarkMode: newMode };
      }),
    }),
    {
      name: 'portfolio-storage',
      partialize: (state) => ({ isDarkMode: state.isDarkMode }),
    }
  )
);
