import { useState } from "react";
import { StickyNote, X, Save, ChevronDown, ChevronUp } from "lucide-react";
import { useGitStore } from "@/store/useGitStore";
import { cn } from "@/lib/utils";

interface NotesPanelProps {
  isMobile?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function NotesPanel({ isMobile = false, isOpen = true, onClose }: NotesPanelProps) {
  const { selectedSkillId, getSkill, notes, setNote } = useGitStore();
  const skill = getSkill(selectedSkillId);
  const currentNote = notes[selectedSkillId] ?? "";
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleChange = (value: string) => {
    setNote(selectedSkillId, value);
  };

  const content = (
    <div className="flex flex-col h-full bg-gradient-to-br from-amber-50/40 to-transparent dark:from-amber-950/20">
      <div className="flex items-center justify-between px-4 py-3 border-b border-amber-100 dark:border-amber-900/30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center dark:bg-amber-900/40 dark:text-amber-400">
            <StickyNote className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">学习笔记</h3>
            {skill && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {skill.name}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1">
          {!isMobile && (
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-500 dark:text-slate-400"
              title={isCollapsed ? "展开" : "折叠"}
            >
              {isCollapsed ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronUp className="w-4 h-4" />
              )}
            </button>
          )}
          {isMobile && onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-500 dark:text-slate-400"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
      </div>

      {(!isMobile && !isCollapsed) && (
        <div className="flex-1 flex flex-col p-4 overflow-hidden">
          <textarea
            value={currentNote}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="在这里记录你的学习心得、踩坑笔记或个人理解...

例如：
• 我今天学会了如何使用 git rebase -i
• 注意不要在公共分支上使用 rebase
• 在处理冲突时，要和同事沟通确认后再合并"
            className={cn(
              "flex-1 w-full resize-none rounded-xl border p-4 text-sm leading-relaxed",
              "focus:outline-none focus:ring-2 focus:ring-amber-400/60 focus:border-amber-300",
              "bg-white border-amber-100 placeholder:text-slate-400",
              "dark:bg-slate-800/60 dark:border-amber-900/30 dark:placeholder:text-slate-500",
              "transition-colors"
            )}
          />
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-500">
            <div className="flex items-center gap-1">
              <Save className="w-3.5 h-3.5" />
              <span>自动保存</span>
            </div>
            <span>
              {currentNote.length} 字
            </span>
          </div>
        </div>
      )}
    </div>
  );

  if (isMobile) {
    if (!isOpen) return null;
    return (
      <div
        className="fixed inset-0 z-40 sm:hidden"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        <div
          className="absolute bottom-0 left-0 right-0 h-[70vh] bg-white dark:bg-slate-900 rounded-t-2xl shadow-2xl flex flex-col overflow-hidden animate-slide-up"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-center py-2">
            <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          {content}
        </div>
      </div>
    );
  }

  if (isCollapsed) {
    return (
      <div className="bg-white dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <button
          onClick={() => setIsCollapsed(false)}
          className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center dark:bg-amber-900/40 dark:text-amber-400">
              <StickyNote className="w-4.5 h-4.5" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-200">笔记</h3>
              <p className="text-xs text-slate-500">
                {currentNote.length > 0 ? `${currentNote.length} 字已保存` : "暂无笔记"}
              </p>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    );
  }

  return (
    <div className="h-full bg-white dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
      {content}
    </div>
  );
}
