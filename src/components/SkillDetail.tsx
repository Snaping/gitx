import { Copy, Check, CheckCircle2, AlertCircle, Terminal, ListOrdered, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useGitStore } from "@/store/useGitStore";
import { cn } from "@/lib/utils";

export default function SkillDetail() {
  const { selectedSkillId, getSkill, completedSkills, toggleSkillComplete } = useGitStore();
  const skill = getSkill(selectedSkillId);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!skill) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500 dark:text-slate-400">
        请从左侧选择一个技能
      </div>
    );
  }

  const isCompleted = !!completedSkills[skill.id];

  const handleCopy = async (cmd: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      console.error("复制失败");
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2.5">
            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium dark:bg-emerald-900/40 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                已掌握
              </span>
            )}
            <h2
              className={cn(
                "text-xl sm:text-2xl font-bold",
                isCompleted ? "text-slate-500 line-through dark:text-slate-400" : "text-slate-900 dark:text-slate-100"
              )}
            >
              {skill.name}
            </h2>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {skill.description}
          </p>
        </div>
        <button
          onClick={() => toggleSkillComplete(skill.id)}
          className={cn(
            "flex-shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap",
            isCompleted
              ? "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
              : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
          )}
        >
          {isCompleted ? "标记为未掌握" : "标记为已完成"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-6">
        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center dark:bg-blue-900/40 dark:text-blue-400">
              <ListOrdered className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">操作步骤</h3>
          </div>
          <ol className="space-y-2.5">
            {skill.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex gap-3 text-sm p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 group"
              >
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <span className="text-slate-700 dark:text-slate-300 leading-relaxed pt-0.5">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center dark:bg-orange-900/40 dark:text-orange-400">
              <Terminal className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">命令行示例</h3>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950">
            <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-900/60 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-slate-500">terminal</span>
            </div>
            <div className="divide-y divide-slate-800/60">
              {skill.commands.map((cmd, idx) => (
                <div
                  key={idx}
                  className="group flex items-center justify-between px-4 py-3 hover:bg-slate-900/40 transition-colors"
                >
                  <code className="text-sm font-mono text-emerald-400 flex-1 overflow-x-auto whitespace-nowrap scrollbar-thin">
                    <span className="text-slate-500 mr-2 select-none">$</span>
                    {cmd}
                  </code>
                  <button
                    onClick={() => handleCopy(cmd, idx)}
                    className="ml-3 flex-shrink-0 p-1.5 rounded-md text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all opacity-0 group-hover:opacity-100"
                    title="复制命令"
                  >
                    {copiedIndex === idx ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center dark:bg-amber-900/40 dark:text-amber-400">
              <Lightbulb className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">常见问题与提示</h3>
          </div>
          <div className="space-y-3">
            {skill.faq.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-100 bg-gradient-to-br from-amber-50 to-transparent p-4 dark:border-amber-900/30 dark:from-amber-900/20"
              >
                <div className="flex gap-2 items-start">
                  <AlertCircle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-amber-800 dark:text-amber-300">
                      {item.question}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-400 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
