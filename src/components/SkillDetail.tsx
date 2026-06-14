import { useState, useEffect, useRef } from "react";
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
  ArrowUp,
  Trash2,
} from "lucide-react";
import { useGitStore } from "@/store/useGitStore";
import { cn } from "@/lib/utils";
import { runGitCommand, getSandboxInfo, resetSandbox, type GitCommandResult, type SandboxInfo } from "@/utils/gitApi";

interface TerminalLogEntry {
  id: number;
  command: string;
  success: boolean;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timestamp: Date;
}

export default function SkillDetail() {
  const { selectedSkillId, getSkill, completedSkills, toggleSkillComplete } = useGitStore();
  const skill = getSkill(selectedSkillId);

  const [sandboxInfo, setSandboxInfo] = useState<SandboxInfo | null>(null);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<TerminalLogEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logIdRef = useRef(0);

  useEffect(() => {
    getSandboxInfo().then((info) => setSandboxInfo(info));
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const refreshSandboxInfo = async () => {
    const info = await getSandboxInfo();
    setSandboxInfo(info);
  };

  const handleResetSandbox = async () => {
    await resetSandbox();
    setTerminalHistory([]);
    setCommandHistory([]);
    await refreshSandboxInfo();
  };

  const executeCommand = async (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd || isRunning) return;

    setIsRunning(true);
    setHistoryCursor(-1);

    if (!commandHistory.includes(cmd)) {
      setCommandHistory((prev) => [...prev, cmd]);
    }

    const entry: TerminalLogEntry = {
      id: ++logIdRef.current,
      command: cmd,
      success: false,
      stdout: "",
      stderr: "",
      exitCode: null,
      timestamp: new Date(),
    };

    setTerminalHistory((prev) => [...prev, { ...entry, stdout: "执行中..." }]);

    try {
      const result = await runGitCommand(cmd);
      setTerminalHistory((prev) =>
        prev.map((h) => (h.id === entry.id ? { ...h, ...result } : h))
      );
      await refreshSandboxInfo();
    } finally {
      setIsRunning(false);
      setTerminalInput("");
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(terminalInput);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newCursor = historyCursor < 0 ? commandHistory.length - 1 : Math.max(0, historyCursor - 1);
        setHistoryCursor(newCursor);
        setTerminalInput(commandHistory[newCursor] ?? "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor >= 0) {
        const newCursor = historyCursor + 1;
        if (newCursor >= commandHistory.length) {
          setHistoryCursor(-1);
          setTerminalInput("");
        } else {
          setHistoryCursor(newCursor);
          setTerminalInput(commandHistory[newCursor]);
        }
      }
    }
  };

  const insertCommand = (cmd: string) => {
    setTerminalInput(cmd);
    inputRef.current?.focus();
  };

  const clearTerminal = () => {
    setTerminalHistory([]);
  };

  if (!skill) {
    return (
      <div className="h-full flex items-center justify-center text-slate-500 dark:text-slate-400">
        请从左侧选择一个技能
      </div>
    );
  }

  const isCompleted = !!completedSkills[skill.id];

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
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
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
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

      <div className="mb-4 rounded-xl bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800/70 dark:to-slate-800/40 border border-slate-200 dark:border-slate-700 p-3 flex items-center justify-between gap-3 flex-wrap">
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

      <div className="flex-1 overflow-y-auto pr-1 space-y-5">
        <section>
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center dark:bg-blue-900/40 dark:text-blue-400">
              <ListOrdered className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">操作步骤</h3>
          </div>
          <ol className="space-y-2">
            {skill.steps.map((step, idx) => (
              <li
                key={idx}
                className="flex gap-3 text-sm p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 group"
              >
                <span className="flex-shrink-0 w-5.5 h-5.5 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center dark:bg-orange-900/40 dark:text-orange-400">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">参考命令</h3>
              <span className="text-xs text-slate-400">点击填入下方终端执行</span>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950">
            <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-900/60 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-slate-500">commands</span>
            </div>
            <div className="divide-y divide-slate-800/60">
              {skill.commands.map((cmd, idx) => {
                const isGitCommand = /^git\s/i.test(cmd.trim()) || /^\$\s*git\s/i.test(cmd.trim());
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-900/40 transition-colors cursor-pointer group"
                    onClick={() => insertCommand(cmd)}
                    title="点击填入终端"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div
                        className={cn(
                          "flex-shrink-0 w-5 h-5 rounded flex items-center justify-center transition-all",
                          isGitCommand
                            ? "bg-slate-800 text-slate-500 group-hover:text-white"
                            : "bg-slate-800/50 text-slate-600"
                        )}
                      >
                        <ArrowUp className="w-3 h-3" />
                      </div>
                      <code className="text-sm font-mono flex-1 overflow-x-auto whitespace-nowrap scrollbar-thin">
                        <span className="text-slate-500 mr-2 select-none">$</span>
                        <span className={isGitCommand ? "text-emerald-400" : "text-slate-400"}>
                          {cmd}
                        </span>
                      </code>
                    </div>
                    {!isGitCommand && (
                      <span
                        className="ml-2 flex-shrink-0 text-[10px] text-slate-500"
                        title="这是 Shell 环境说明，需在终端中用相应 git 命令实现"
                      >
                        <Info className="w-3 h-3 inline" /> 说明
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center dark:bg-purple-900/40 dark:text-purple-400">
                <Terminal className="w-4.5 h-4.5" />
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">交互式终端</h3>
              <span className="text-xs text-slate-400">输入任意 git 命令，Enter 执行</span>
            </div>
            <button
              onClick={clearTerminal}
              className="flex items-center gap-1 px-2 py-1 rounded text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="清空输出"
            >
              <Trash2 className="w-3.5 h-3.5" />
              清空
            </button>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-950">
            <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-900/60 border-b border-slate-800">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-slate-500">
                {sandboxInfo?.isGitRepo
                  ? `git sandbox · ${sandboxInfo.branch || "detached"}`
                  : "git sandbox · 未初始化"}
              </span>
              {isRunning && (
                <span className="ml-auto flex items-center gap-1 text-xs text-blue-400">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  执行中
                </span>
              )}
            </div>

            <div
              ref={terminalRef}
              className="h-52 overflow-y-auto px-4 py-3 space-y-3 font-mono text-xs"
              onClick={() => inputRef.current?.focus()}
            >
              {terminalHistory.length === 0 ? (
                <div className="text-slate-500 py-4 text-center">
                  <p>在下方输入 git 命令开始练习</p>
                  <p className="mt-1 text-[10px]">
                    例如：<code className="text-emerald-400">git init</code>、<code className="text-emerald-400">git status</code>、<code className="text-emerald-400">git log</code>
                  </p>
                  <p className="mt-1 text-[10px]">
                    上下方向键可浏览历史命令
                  </p>
                </div>
              ) : (
                terminalHistory.map((entry) => (
                  <div key={entry.id}>
                    <div className="flex items-start gap-2">
                      <span className="text-slate-500 flex-shrink-0">$</span>
                      <span className="text-slate-200 break-all">{entry.command}</span>
                      {entry.stdout === "执行中..." && (
                        <Loader2 className="w-3 h-3 text-blue-400 animate-spin mt-0.5" />
                      )}
                    </div>
                    {entry.stdout && entry.stdout !== "执行中..." && (
                      <pre className="ml-4 mt-1 text-slate-300 whitespace-pre-wrap break-all">
                        {entry.stdout}
                      </pre>
                    )}
                    {entry.stderr && (
                      <pre className="ml-4 mt-1 text-rose-400 whitespace-pre-wrap break-all">
                        {entry.stderr}
                      </pre>
                    )}
                    {entry.exitCode !== null && entry.stdout !== "执行中..." && (
                      <div className="ml-4 mt-1 text-[10px] text-slate-500">
                        {entry.success ? (
                          <span className="text-emerald-500">✓ 成功 (exit {entry.exitCode})</span>
                        ) : (
                          <span className="text-rose-500">✗ 失败 (exit {entry.exitCode})</span>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/40 border-t border-slate-800">
              <span className="text-emerald-400 font-mono text-sm">❯</span>
              <input
                ref={inputRef}
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isRunning}
                placeholder="输入 git 命令后按 Enter 执行..."
                className="flex-1 bg-transparent outline-none text-sm font-mono text-slate-100 placeholder:text-slate-600 disabled:opacity-50"
                autoFocus
              />
              <button
                onClick={() => executeCommand(terminalInput)}
                disabled={isRunning || !terminalInput.trim()}
                className="flex-shrink-0 w-7 h-7 rounded bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="执行命令"
              >
                {isRunning ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                )}
              </button>
            </div>
          </div>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-500 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5" />
            所有命令在独立沙箱环境执行，不影响你的项目文件。支持上下方向键浏览历史命令。
          </p>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center dark:bg-amber-900/40 dark:text-amber-400">
              <Lightbulb className="w-4.5 h-4.5" />
            </div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">常见问题与提示</h3>
          </div>
          <div className="space-y-2.5">
            {skill.faq.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-amber-100 bg-gradient-to-br from-amber-50 to-transparent p-3.5 dark:border-amber-900/30 dark:from-amber-900/20"
              >
                <div className="flex gap-2 items-start">
                  <AlertCircle className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm text-amber-800 dark:text-amber-300">
                      {item.question}
                    </p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-400 leading-relaxed">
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
