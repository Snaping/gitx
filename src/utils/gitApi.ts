export interface GitCommandResult {
  success: boolean;
  command: string;
  stdout: string;
  stderr: string;
  exitCode: number | null;
}

export interface SandboxInfo {
  exists: boolean;
  isGitRepo: boolean;
  branch?: string;
  fileCount: number;
  files: string[];
}

const API_BASE = "/api/git";

export async function runGitCommand(command: string): Promise<GitCommandResult> {
  try {
    const response = await fetch(`${API_BASE}/run`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ command }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return {
        success: false,
        command,
        stdout: "",
        stderr: err.error || `请求失败 (HTTP ${response.status})`,
        exitCode: response.status,
      };
    }

    return await response.json();
  } catch (err) {
    return {
      success: false,
      command,
      stdout: "",
      stderr: `网络错误：${err instanceof Error ? err.message : String(err)}。请确保开发服务器正在运行。`,
      exitCode: -1,
    };
  }
}

export async function resetSandbox(): Promise<{ success: boolean; info?: SandboxInfo; error?: string }> {
  try {
    const response = await fetch(`${API_BASE}/reset`, { method: "POST" });
    return await response.json();
  } catch (err) {
    return { success: false, error: String(err) };
  }
}

export async function getSandboxInfo(): Promise<SandboxInfo> {
  try {
    const response = await fetch(`${API_BASE}/info`);
    return await response.json();
  } catch {
    return {
      exists: false,
      isGitRepo: false,
      fileCount: 0,
      files: [],
    };
  }
}

export async function createTestFile(
  fileName: string,
  content: string
): Promise<{ success: boolean; files: string[] }> {
  try {
    const response = await fetch(`${API_BASE}/create-file`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileName, content }),
    });
    return await response.json();
  } catch {
    return { success: false, files: [] };
  }
}
