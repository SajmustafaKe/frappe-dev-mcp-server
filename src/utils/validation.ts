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
