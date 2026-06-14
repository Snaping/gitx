import { exec } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SANDBOX_DIR = path.resolve(path.join(__dirname, "..", ".git-sandbox"));

function ensureSandbox() {
  if (!fs.existsSync(SANDBOX_DIR)) {
    fs.mkdirSync(SANDBOX_DIR, { recursive: true });
  }
  return SANDBOX_DIR;
}

export function resetSandbox() {
  ensureSandbox();
  const files = fs.readdirSync(SANDBOX_DIR);
  for (const file of files) {
    const filePath = path.join(SANDBOX_DIR, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      fs.rmSync(filePath, { recursive: true, force: true });
    } else {
      fs.unlinkSync(filePath);
    }
  }
}

function sanitizeCommand(cmd: string): string {
  return cmd.trim();
}

function isSafeCommand(cmd: string): { safe: boolean; reason?: string } {
  const lower = cmd.toLowerCase();
  const dangerousPatterns = [
    /(^|\s)rm\s+-rf\s+\/\s*$/,
    /(^|\s)rm\s+-rf\s+\.\.\s*$/,
    /;\s*rm\s+-rf/,
    /\|\s*rm\s+-rf/,
    /&&\s*rm\s+-rf/,
    /`[^`]*rm[^`]*`/,
    /\$\([^)]*rm[^)]*\)/,
    /format\s+[a-z]:/i,
    /del\s+\/s\s+\/q\s+[a-z]:/i,
  ];
  for (const pattern of dangerousPatterns) {
    if (pattern.test(lower)) {
      return { safe: false, reason: "命令包含危险操作，已被安全策略拦截" };
    }
  }
  return { safe: true };
}

export function runCommand(
  rawCommand: string,
  cwd?: string
): Promise<{
  success: boolean;
  command: string;
  stdout: string;
  stderr: string;
  exitCode: number | null;
}> {
  return new Promise((resolve) => {
    const sandboxDir = cwd || ensureSandbox();
    let fullCmd = sanitizeCommand(rawCommand);

    if (!fullCmd) {
      resolve({
        success: false,
        command: "",
        stdout: "",
        stderr: "命令为空",
        exitCode: 1,
      });
      return;
    }

    if (!/^git\s/i.test(fullCmd)) {
      fullCmd = `git ${fullCmd}`;
    }

    const safetyCheck = isSafeCommand(fullCmd);
    if (!safetyCheck.safe) {
      resolve({
        success: false,
        command: fullCmd,
        stdout: "",
        stderr: safetyCheck.reason || "命令被安全策略拦截",
        exitCode: 1,
      });
      return;
    }

    const timeout = setTimeout(() => {
      resolve({
        success: false,
        command: fullCmd,
        stdout: "",
        stderr: "命令执行超时（超过 15 秒）",
        exitCode: 124,
      });
    }, 15000);

    const isWin = os.platform() === "win32";
    const shellCmd = isWin ? `chcp 65001 >nul 2>&1 && ${fullCmd}` : fullCmd;

    exec(
      shellCmd,
      {
        cwd: sandboxDir,
        timeout: 15000,
        maxBuffer: 1024 * 1024,
        env: {
          ...process.env,
          GIT_TERMINAL_PROMPT: "0",
          GIT_SSH_COMMAND: "ssh -o BatchMode=yes",
        },
        shell: isWin ? "cmd.exe" : undefined,
      },
      (error, stdout, stderr) => {
        clearTimeout(timeout);
        resolve({
          success: !error,
          command: fullCmd,
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          exitCode: error?.code ?? 0,
        });
      }
    );
  });
}

export function getSandboxPath(subPath?: string): string {
  const base = ensureSandbox();
  return subPath ? path.join(base, subPath) : base;
}

export function createTestFile(fileName: string, content: string): boolean {
  try {
    const sandboxDir = ensureSandbox();
    const filePath = path.join(sandboxDir, fileName);
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, content, "utf-8");
    return true;
  } catch {
    return false;
  }
}

export function listSandboxFiles(): string[] {
  try {
    const sandboxDir = ensureSandbox();
    const files: string[] = [];
    function walk(dir: string, prefix: string = "") {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (entry.name === ".git") continue;
        const fullPath = path.join(dir, entry.name);
        const relPath = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) {
          files.push(relPath + "/");
          walk(fullPath, relPath);
        } else {
          files.push(relPath);
        }
      }
    }
    walk(sandboxDir);
    return files;
  } catch {
    return [];
  }
}

export function getSandboxInfo(): {
  exists: boolean;
  isGitRepo: boolean;
  branch?: string;
  fileCount: number;
} {
  const sandboxDir = getSandboxPath();
  const exists = fs.existsSync(sandboxDir);
  const gitDir = path.join(sandboxDir, ".git");
  const isGitRepo = fs.existsSync(gitDir);
  let branch: string | undefined;

  if (isGitRepo) {
    try {
      const headFile = path.join(gitDir, "HEAD");
      const headContent = fs.readFileSync(headFile, "utf-8").trim();
      if (headContent.startsWith("ref: ")) {
        const refParts = headContent.split("/");
        branch = refParts[refParts.length - 1];
      } else {
        branch = headContent.slice(0, 8);
      }
    } catch {
      branch = "unknown";
    }
  }

  const files = listSandboxFiles();

  return {
    exists,
    isGitRepo,
    branch,
    fileCount: files.length,
  };
}

export { SANDBOX_DIR };
