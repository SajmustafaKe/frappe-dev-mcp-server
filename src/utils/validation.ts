const DANGEROUS_CHARS = /[;|&$`(){}<>\n\r\\]/;

export function validateIdentifier(value: string, fieldName: string): string {
  if (!value || typeof value !== "string") {
    throw new Error(`Invalid ${fieldName}: must be a non-empty string`);
  }
  if (DANGEROUS_CHARS.test(value)) {
    throw new Error(
      `Invalid ${fieldName}: contains disallowed characters. ` +
      `Value must not contain shell metacharacters (;|&$\`(){}<>\\).`
    );
  }
  return value;
}

export function validateAppName(value: string): string {
  validateIdentifier(value, "app_name");
  if (!/^[a-z][a-z0-9_]*$/.test(value)) {
    throw new Error(
      `Invalid app_name "${value}": must be lowercase, start with a letter, and contain only letters, digits, and underscores.`
    );
  }
  return value;
}

export function validateSiteName(value: string): string {
  validateIdentifier(value, "site_name");
  if (!/^[a-zA-Z0-9._-]+$/.test(value)) {
    throw new Error(
      `Invalid site_name "${value}": must contain only letters, digits, dots, hyphens, and underscores.`
    );
  }
  return value;
}

export function validatePathComponent(value: string, fieldName: string): string {
  if (!value || typeof value !== "string") {
    throw new Error(`Invalid ${fieldName}: must be a non-empty string`);
  }
  if (/[\/\\]/.test(value) || value.includes("..") || value.includes("\0")) {
    throw new Error(
      `Invalid ${fieldName}: must not contain path separators (/ \\), traversal sequences (..), or null bytes.`
    );
  }
  return value;
}

export function validateResolvedPath(resolvedPath: string, basePath: string): string {
  const { resolve } = require("path");
  const normalizedResolved = resolve(resolvedPath);
  const normalizedBase = resolve(basePath);
  if (!normalizedResolved.startsWith(normalizedBase + "/") && normalizedResolved !== normalizedBase) {
    throw new Error(
      `Path traversal detected: resolved path escapes the allowed base directory.`
    );
  }
  return normalizedResolved;
}

export function escapePythonString(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r");
}

export function escapeJsString(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "\\r")
    .replace(/</g, "\\x3c");
}

const BENCH_COMMAND_BLOCKLIST = new Set([
  "execute",
  "console",
  "mariadb",
  "postgres",
  "drop-site",
  "destroy-all-sessions",
  "set-admin-password",
  "set-mariadb-host",
  "set-redis-cache-host",
  "set-redis-queue-host",
  "set-redis-socketio-host",
]);

export function validateBenchCommand(command: string): void {
  const subcommand = command.trim().split(/\s+/)[0].toLowerCase();
  if (BENCH_COMMAND_BLOCKLIST.has(subcommand)) {
    throw new Error(
      `Bench subcommand "${subcommand}" is blocked for security. ` +
      `Blocked commands: ${[...BENCH_COMMAND_BLOCKLIST].join(", ")}. ` +
      `Use specific MCP tools instead (e.g., frappe_run_tests for run-tests).`
    );
  }
}

export function splitCommand(command: string): string[] {
  const args: string[] = [];
  let current = "";
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < command.length; i++) {
    const ch = command[i];

    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      current += ch;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      current += ch;
    } else if ((ch === " " || ch === "\t") && !inSingle && !inDouble) {
      if (current.length > 0) {
        args.push(stripQuotes(current));
        current = "";
      }
    } else {
      current += ch;
    }
  }

  if (current.length > 0) {
    args.push(stripQuotes(current));
  }

  return args;
}

function stripQuotes(s: string): string {
  if (
    (s.startsWith("'") && s.endsWith("'")) ||
    (s.startsWith('"') && s.endsWith('"'))
  ) {
    return s.slice(1, -1);
  }
  return s;
}
