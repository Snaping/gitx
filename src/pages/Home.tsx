import { useState } from "react";
import { BarChart3, RotateCcw, StickyNote } from "lucide-react";
import Header from "@/components/Header";
import SkillCardList from "@/components/SkillCardList";
import SkillDetail from "@/components/SkillDetail";
import NotesPanel from "@/components/NotesPanel";
import ReportModal from "@/components/ReportModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import { useGitStore } from "@/store/useGitStore";

export default function Home() {
  const [showReport, setShowReport] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [mobileNotesOpen, setMobileNotesOpen] = useState(false);
  const { resetAll, userName, getCompletedCount, getTotalCount } = useGitStore();

  const handleReset = () => {
    resetAll();
    setShowResetConfirm(false);
  };

  const completed = getCompletedCount();
  const total = getTotalCount();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[calc(100vh-260px)]">
          <div className="lg:col-span-3 xl:col-span-3 order-2 lg:order-1">
            <div className="lg:h-full overflow-y-auto pr-1 space-y-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  技能清单
                </h2>
                <span className="text-xs text-slate-400">
                  {completed}/{total} 已完成
                </span>
              </div>
              <SkillCardList />
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-6 order-1 lg:order-2">
            <div className="h-full bg-white dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-5 lg:p-6 overflow-hidden">
              <SkillDetail />
            </div>
          </div>

          <div className="lg:col-span-3 xl:col-span-3 order-3 hidden lg:block">
            <div className="h-full">
              <NotesPanel />
            </div>
          </div>
        </div>

        <div className="lg:hidden mt-5">
          <button
            onClick={() => setMobileNotesOpen(true)}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm text-slate-700 dark:text-slate-200 font-medium"
          >
            <StickyNote className="w-5 h-5 text-amber-500" />
            <span>打开笔记</span>
          </button>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-700 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="hidden sm:flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              数据已保存到本地
            </span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span>{userName} 的工作台</span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span>已完成 {completed}/{total}</span>
          </div>
          <div className="sm:hidden text-xs text-slate-400 dark:text-slate-500">
            {completed}/{total} 已完成
          </div>
          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={() => setShowReport(true)}
              className="flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium text-sm shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all active:scale-95"
            >
              <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>生成技能报告</span>
            </button>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-800/40 font-medium text-sm transition-all active:scale-95"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>全部重置</span>
            </button>
          </div>
        </div>
      </div>

      <NotesPanel
        isMobile
        isOpen={mobileNotesOpen}
        onClose={() => setMobileNotesOpen(false)}
      />

      <ReportModal isOpen={showReport} onClose={() => setShowReport(false)} />

      <ConfirmDialog
        isOpen={showResetConfirm}
        title="确认全部重置？"
        description={`此操作将清空所有进度和笔记数据，包括：
• 所有技能的完成状态
• 全部个人笔记内容
• 展开的帮助链接状态

用户名称 "${userName}" 将被保留。

此操作无法撤销，请确认！`}
        confirmText="确认重置"
        cancelText="取消操作"
        danger
        onConfirm={handleReset}
        onCancel={() => setShowResetConfirm(false)}
      />
    </div>
  );
}
