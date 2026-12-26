import { execFileSync } from "child_process";
import { ToolResult } from "../types.js";
import { splitCommand } from "./validation.js";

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

export function runFrappeConsole(
  frappePath: string,
  pythonCode: string,
  site?: string
): string {
  const benchArgs = site
    ? ["--site", site, "execute", `frappe.utils.safe_exec('${pythonCode.replace(/'/g, "\\'")}')`]
    : ["execute", `frappe.utils.safe_exec('${pythonCode.replace(/'/g, "\\'")}')`];

  try {
    return execFileSync("bench", benchArgs, {
      cwd: frappePath,
      encoding: "utf8",
      maxBuffer: 1024 * 1024 * 10,
    });
  } catch (error: any) {
    return `Error: ${error.message}`;
  }
}
