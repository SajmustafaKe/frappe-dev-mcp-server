import * as path from "path";
import { validatePathComponent, validateResolvedPath } from "./validation.js";

export function toSnakeCase(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "_");
}

export function toPascalCase(name: string): string {
  return name.replace(/\s+/g, "");
}

function safePath(frappePath: string, ...segments: string[]): string {
  const result = path.join(frappePath, ...segments);
  return validateResolvedPath(result, frappePath);
}

export function getAppPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName);
}

export function getAppModulePath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName);
}

export function getModulePath(
  frappePath: string,
  appName: string,
  moduleName: string
): string {
  validatePathComponent(appName, "app_name");
  validatePathComponent(moduleName, "module");
  return safePath(frappePath, "apps", appName, appName, toSnakeCase(moduleName));
}

export function getDoctypePath(
  frappePath: string,
  appName: string,
  moduleName: string,
  doctypeName: string
): string {
  validatePathComponent(appName, "app_name");
  validatePathComponent(moduleName, "module");
  validatePathComponent(doctypeName, "doctype_name");
  return safePath(
    frappePath,
    "apps", appName, appName, toSnakeCase(moduleName),
    "doctype",
    toSnakeCase(doctypeName)
  );
}

export function getHooksPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName, "hooks.py");
}

export function getApiPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName, "api");
}

export function getTemplatesPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName, "templates");
}

export function getWwwPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName, "www");
}

export function getPatchesPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName, "patches");
}

export function getFixturesPath(frappePath: string, appName: string): string {
  validatePathComponent(appName, "app_name");
  return safePath(frappePath, "apps", appName, appName, "fixtures");
}

export function getTestsPath(
  frappePath: string,
  appName: string,
  moduleName: string,
  doctypeName: string
): string {
  validatePathComponent(appName, "app_name");
  validatePathComponent(moduleName, "module");
  validatePathComponent(doctypeName, "doctype_name");
  return safePath(
    frappePath,
    "apps", appName, appName, toSnakeCase(moduleName),
    "doctype",
    toSnakeCase(doctypeName),
    `test_${toSnakeCase(doctypeName)}.py`
  );
}
