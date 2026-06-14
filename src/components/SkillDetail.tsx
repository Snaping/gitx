import { useState, useEffect } from "react";
import {
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Terminal,
  ListOrdered,
  Lightbulb,
  Play,
  Loader2,
  XCircle,
  RotateCcw,
  Folder,
  GitBranch,
  Info,
} from "lucide-react";
import { useGitStore } from "@/store/useGitStore";
import { cn } from "@/lib/utils";
import { runGitCommand, getSandboxInfo, resetSandbox, type GitCommandResult, type SandboxInfo } from "@/utils/gitApi";

export default function SkillDetail() {
  const { selectedSkillId, getSkill, completedSkills, toggleSkillComplete } = useGitStore();
  const skill = getSkill(selectedSkillId);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [runningIndex, setRunningIndex] = useState<number | null>(null);
  const [commandResults, setCommandResults] = useState<Record<number, GitCommandResult>>({});
  const [showOutput, setShowOutput] = useState<number | null>(null);
  const [sandboxInfo, setSandboxInfo] = useState<SandboxInfo | null>(null);

  useEffect(() => {
    getSandboxInfo().then((info) => setSandboxInfo(info));
  }, []);

  const refreshSandboxInfo = async () => {
    const info = await getSandboxInfo();
    setSandboxInfo(info);
  };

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

  const handleRun = async (cmd: string, idx: number) => {
    if (runningIndex !== null) return;

    setRunningIndex(idx);
    setShowOutput(idx);

    try {
      const result = await runGitCommand(cmd);
      setCommandResults((prev) => ({ ...prev, [idx]: result }));
      await refreshSandboxInfo();
    } finally {
      setRunningIndex(null);
    }
  };

  const handleResetSandbox = async () => {
    await resetSandbox();
    setCommandResults({});
    setShowOutput(null);
    await refreshSandboxInfo();
  };

  const allCommandsPassed =
    skill.commands.length > 0 &&
    skill.commands.every((_, idx) => commandResults[idx]?.success);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            {isCompleted && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium dark:bg-emerald-900/40 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                已掌握
              </span>
            )}
            {allCommandsPassed && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium dark:bg-blue-900/40 dark:text-blue-400">
                <Terminal className="w-3.5 h-3.5" />
                全部命令验证通过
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

      <div className="mb-5 rounded-xl bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800/70 dark:to-slate-800/40 border border-slate-200 dark:border-slate-700 p-3 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <Folder className="w-4 h-4 text-slate-500" />
            <span className="text-slate-500 dark:text-slate-400">沙箱文件：</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {sandboxInfo?.fileCount ?? 0} 个
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <GitBranch className="w-4 h-4 text-slate-500" />
            <span className="text-slate-500 dark:text-slate-400">当前分支：</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {sandboxInfo?.isGitRepo ? sandboxInfo.branch || "未初始化" : "无仓库"}
            </span>
          </div>
        </div>
        <button
          onClick={handleResetSandbox}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          重置沙箱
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
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center dark:bg-orange-900/40 dark:text-orange-400">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">命令行示例</h3>
              <span className="text-xs text-slate-400">点击 ▶ 执行真实 Git 命令</span>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950">
            <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-900/60 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-slate-500">terminal · 沙箱环境</span>
            </div>
            <div className="divide-y divide-slate-800/60">
              {skill.commands.map((cmd, idx) => {
                const isGitCommand = /^git\s/i.test(cmd.trim()) || /^\$\s*git\s/i.test(cmd.trim());
                return (
                <div key={idx} className="group">
                  <div className="flex items-center justify-between px-4 py-3 hover:bg-slate-900/40 transition-colors">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {isGitCommand ? (
                      <button
                        onClick={() => handleRun(cmd, idx)}
                        disabled={runningIndex !== null}
                        className={cn(
                          "flex-shrink-0 w-6 h-6 rounded flex items-center justify-center transition-all",
                          runningIndex === idx
                            ? "bg-blue-500/20 text-blue-400"
                            : commandResults[idx]
                            ? commandResults[idx].success
                              ? "bg-emerald-500/20 text-emerald-400"
                              : "bg-rose-500/20 text-rose-400"
                            : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
                        )}
                        title={runningIndex === idx ? "执行中..." : "运行命令"}
                      >
                        {runningIndex === idx ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : commandResults[idx] ? (
                          commandResults[idx].success ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )
                        ) : (
                          <Play className="w-3.5 h-3.5 ml-0.5" />
                        )}
                      </button>
                      ) : (
                        <div
                          className="flex-shrink-0 w-6 h-6 rounded bg-slate-800/50 text-slate-600 flex items-center justify-center"
                          title="这是 Shell 命令，无法通过 Git API 执行"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <code className="text-sm font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-thin">
                        <span className="text-slate-500 mr-2 select-none">$</span>
                        <span className={isGitCommand ? "text-emerald-400" : "text-slate-400"}>
                          {cmd}
                        </span>
                      </code>
                    </div>
                    <div className="flex items-center gap-1 ml-3">
                      <button
                        onClick={() => setShowOutput(showOutput === idx ? null : idx)}
                        className={cn(
                          "px-2 py-1 rounded text-xs font-medium transition-all",
                          showOutput === idx
                            ? "bg-slate-700 text-slate-200"
                            : "text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100"
                        )}
                      >
                        {commandResults[idx] ? "查看输出" : ""}
                      </button>
                      <button
                        onClick={() => handleCopy(cmd, idx)}
                        className="ml-1 flex-shrink-0 p-1.5 rounded-md text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all opacity-0 group-hover:opacity-100"
                        title="复制命令"
                      >
                        {copiedIndex === idx ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {showOutput === idx && commandResults[idx] && (
                    <div className="px-4 pb-3 pt-0 space-y-1.5 bg-slate-900/30">
                      {commandResults[idx].stdout && (
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">stdout</p>
                          <pre className="text-xs font-mono text-slate-300 whitespace-pre-wrap break-all bg-slate-900/60 rounded p-2 max-h-40 overflow-y-auto">
                            {commandResults[idx].stdout || "(无输出)"}
                          </pre>
                        </div>
                      )}
                      {commandResults[idx].stderr && (
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-rose-400 mb-1">stderr</p>
                          <pre className="text-xs font-mono text-rose-300 whitespace-pre-wrap break-all bg-slate-900/60 rounded p-2 max-h-40 overflow-y-auto">
                            {commandResults[idx].stderr}
                          </pre>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>
                          退出码: {commandResults[idx].exitCode}
                        </span>
                        <span className={commandResults[idx].success ? "text-emerald-400" : "text-rose-400"}>
                          {commandResults[idx].success ? "✓ 执行成功" : "✗ 执行失败"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                )})}
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500 dark:text-slate-500 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            命令在独立的沙箱环境中执行，不会影响你的项目文件。点击「重置沙箱」可清空环境重新开始。
          </p>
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
