import { create } from "zustand";
import { persist } from "zustand/middleware";
import { gitSkills, type GitSkill } from "@/data/gitSkills";

interface GitStoreState {
  userName: string;
  completedSkills: Record<string, boolean>;
  notes: Record<string, string>;
  selectedSkillId: string;
  expandedHelpLinks: Record<string, boolean>;
  setUserName: (name: string) => void;
  toggleSkillComplete: (skillId: string) => void;
  setNote: (skillId: string, note: string) => void;
  setSelectedSkillId: (skillId: string) => void;
  toggleHelpLinks: (skillId: string) => void;
  resetAll: () => void;
  getCompletedCount: () => number;
  getTotalCount: () => number;
  getProgressPercent: () => number;
  getCompletedSkills: () => GitSkill[];
  getSkill: (id: string) => GitSkill | undefined;
}

export const useGitStore = create<GitStoreState>()(
  persist(
    (set, get) => ({
      userName: "开发者",
      completedSkills: {},
      notes: {},
      selectedSkillId: gitSkills[0]?.id ?? "init",
      expandedHelpLinks: {},

      setUserName: (name: string) => set({ userName: name }),

      toggleSkillComplete: (skillId: string) =>
        set((state) => ({
          completedSkills: {
            ...state.completedSkills,
            [skillId]: !state.completedSkills[skillId],
          },
        })),

      setNote: (skillId: string, note: string) =>
        set((state) => ({
          notes: {
            ...state.notes,
            [skillId]: note,
          },
        })),

      setSelectedSkillId: (skillId: string) => set({ selectedSkillId: skillId }),

      toggleHelpLinks: (skillId: string) =>
        set((state) => ({
          expandedHelpLinks: {
            ...state.expandedHelpLinks,
            [skillId]: !state.expandedHelpLinks[skillId],
          },
        })),

      resetAll: () =>
        set({
          completedSkills: {},
          notes: {},
          expandedHelpLinks: {},
        }),

      getCompletedCount: () =>
        Object.values(get().completedSkills).filter(Boolean).length,

      getTotalCount: () => gitSkills.length,

      getProgressPercent: () => {
        const total = get().getTotalCount();
        if (total === 0) return 0;
        return Math.round((get().getCompletedCount() / total) * 100);
      },

      getCompletedSkills: () =>
        gitSkills.filter((s) => get().completedSkills[s.id]),

      getSkill: (id: string) => gitSkills.find((s) => s.id === id),
    }),
    {
      name: "git-workbench-storage",
    }
  )
);

export { gitSkills };
export type { GitSkill };
