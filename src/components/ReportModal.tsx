import { X, CheckCircle2, Award, Trophy, Target, FileText } from "lucide-react";
import { useGitStore } from "@/store/useGitStore";
import { cn } from "@/lib/utils";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReportModal({ isOpen, onClose }: ReportModalProps) {
  const {
    userName,
    getCompletedSkills,
    getCompletedCount,
    getTotalCount,
    getProgressPercent,
    notes,
  } = useGitStore();

  if (!isOpen) return null;

  const completedSkills = getCompletedSkills();
  const completed = getCompletedCount();
  const total = getTotalCount();
  const progress = getProgressPercent();

  const notesWithContent = Object.keys(notes).filter((k) => notes[k]?.trim().length > 0).length;
  const totalNotesChars = Object.values(notes).reduce((sum, n) => sum + (n?.length ?? 0), 0);

  const getGrade = () => {
    if (progress === 100) return { label: "Git 大师", icon: Trophy, color: "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20" };
    if (progress >= 80) return { label: "高级开发者", icon: Award, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" };
    if (progress >= 50) return { label: "熟练使用者", icon: Target, color: "text-blue-500 bg-blue-50 dark:bg-blue-900/20" };
    return { label: "初学者", icon: Target, color: "text-amber-500 bg-amber-50 dark:bg-amber-900/20" };
  };

  const grade = getGrade();
  const GradeIcon = grade.icon;

  const handleBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleBackdrop}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white px-6 py-6">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-start gap-4">
            <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center shrink-0", grade.color)}>
              <GradeIcon className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Git 技能报告</h2>
              <p className="mt-1 text-sm text-slate-300">
                {userName} 的 Git 学习成果总结
              </p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sm">
                <Award className="w-4 h-4" />
                <span>{grade.label}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-center border border-slate-100 dark:border-slate-700">
              <div className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">
                {completed}
              </div>
              <div className="text-xs text-slate-500 mt-1">已完成技能</div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-center border border-slate-100 dark:border-slate-700">
              <div className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-slate-300">
                {total}
              </div>
              <div className="text-xs text-slate-500 mt-1">总技能数</div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-center border border-slate-100 dark:border-slate-700">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                {progress}%
              </div>
              <div className="text-xs text-slate-500 mt-1">掌握度</div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-center border border-slate-100 dark:border-slate-700">
              <div className="text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">
                {notesWithContent}
              </div>
              <div className="text-xs text-slate-500 mt-1">笔记 ({totalNotesChars}字)</div>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-slate-600 dark:text-slate-400">学习进度</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">{completed} / {total}</span>
            </div>
            <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700",
                  progress >= 80 ? "bg-gradient-to-r from-emerald-500 to-emerald-400" :
                  progress >= 50 ? "bg-gradient-to-r from-blue-500 to-blue-400" :
                  progress >= 25 ? "bg-gradient-to-r from-amber-500 to-amber-400" :
                  "bg-gradient-to-r from-rose-500 to-rose-400"
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              已完成技能列表 ({completedSkills.length})
            </h3>
            {completedSkills.length === 0 ? (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700 p-8 text-center">
                <Target className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  还没有完成任何技能哦，开始学习吧！
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {completedSkills.map((skill, idx) => (
                  <li
                    key={skill.id}
                    className="flex items-center gap-3 rounded-xl p-3 bg-emerald-50 dark:bg-emerald-900/15 border border-emerald-100 dark:border-emerald-900/30"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-md bg-emerald-500 text-white text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="text-xs px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
                          已掌握
                        </span>
                        {notes[skill.id]?.trim() && (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400">
                            <FileText className="w-3 h-3" />
                            有笔记
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-500 truncate mt-0.5">
                        {skill.description}
                      </p>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 font-medium text-sm transition-colors"
          >
            关闭报告
          </button>
        </div>
      </div>
    </div>
  );
}
