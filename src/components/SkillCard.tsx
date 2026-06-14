import { Check, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GitSkill } from "@/store/useGitStore";

interface SkillCardProps {
  skill: GitSkill;
  isCompleted: boolean;
  isSelected: boolean;
  showHelp: boolean;
  onSelect: () => void;
  onToggleComplete: () => void;
  onToggleHelp: () => void;
}

export default function SkillCard({
  skill,
  isCompleted,
  isSelected,
  showHelp,
  onSelect,
  onToggleComplete,
  onToggleHelp,
}: SkillCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border transition-all duration-300 overflow-hidden cursor-pointer group",
        isCompleted
          ? "bg-slate-100 border-slate-200 dark:bg-slate-800/50 dark:border-slate-700"
          : isSelected
          ? "bg-white border-blue-400 shadow-md dark:bg-slate-800 dark:border-blue-600"
          : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:hover:border-slate-600"
      )}
      onClick={onSelect}
    >
      {isCompleted && (
        <div className="absolute top-3 right-3 z-10">
          <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shadow-sm">
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          </div>
        </div>
      )}

      <div className="p-4">
        <div className="pr-7">
          <h3
            className={cn(
              "font-semibold text-base flex items-center gap-2",
              isCompleted ? "text-slate-500 line-through dark:text-slate-400" : "text-slate-800 dark:text-slate-100"
            )}
          >
            <span
              className={cn(
                "inline-flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0",
                isCompleted
                  ? "bg-slate-300 text-slate-600 dark:bg-slate-700 dark:text-slate-400"
                  : isSelected
                  ? "bg-blue-500 text-white"
                  : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
              )}
            >
              {skill.id.slice(0, 2).toUpperCase()}
            </span>
            {skill.name}
          </h3>
          <p
            className={cn(
              "text-sm mt-1.5 leading-relaxed",
              isCompleted ? "text-slate-400 dark:text-slate-500" : "text-slate-600 dark:text-slate-400"
            )}
          >
            {skill.description}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete();
            }}
            className={cn(
              "flex-shrink-0 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
              isCompleted
                ? "bg-slate-200 text-slate-600 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
            )}
          >
            {isCompleted ? "已掌握" : "完成"}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleHelp();
            }}
            className={cn(
              "flex items-center gap-1 text-xs font-medium transition-colors",
              showHelp
                ? "text-blue-600 dark:text-blue-400"
                : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            )}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>需要帮助</span>
            {showHelp ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {showHelp && (
          <div
            className={cn(
              "mt-3 pt-3 border-t space-y-1.5",
              isCompleted
                ? "border-slate-200 dark:border-slate-700"
                : "border-slate-200 dark:border-slate-700"
            )}
            onClick={(e) => e.stopPropagation()}
          >
            {skill.helpLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:underline py-0.5"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-3 h-3"
                >
                  <path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z" />
                  <path d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z" />
                </svg>
                {link.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
