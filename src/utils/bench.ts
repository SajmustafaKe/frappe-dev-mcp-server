import { execFileSync } from "child_process";
import { ToolResult } from "../types.js";
import { splitCommand } from "./validation.js";

const EXEC_TIMEOUT_MS = 300_000; // 5 minutes

export function runBenchCommand(
  frappePath: string,
  args: { command: string; site?: string; cwd?: string }
): ToolResult {
  const { command, site, cwd = frappePath } = args;

  const commandArgs = splitCommand(command);
  const benchArgs = site
    ? ["--site", site, ...commandArgs]
    : [...commandArgs];

  try {
    const result = execFileSync("bench", benchArgs, {
      cwd,
      encoding: "utf8",
      timeout: EXEC_TIMEOUT_MS,
      maxBuffer: 1024 * 1024 * 10,
    });

    return {
      content: [{ type: "text", text: result }],
    };
  } catch (error: any) {
    const stderr = error.stderr ? String(error.stderr) : "";
    const stdout = error.stdout ? String(error.stdout) : "";
    return {
      content: [
        {
          type: "text",
          text: `Command failed: ${error.message}\nStderr: ${stderr}\nStdout: ${stdout}`,
        },
      ],
    };
  }
}
