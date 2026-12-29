# Changelog

## 2.0.0

### Security

- Fixed command injection vulnerability in bench command execution (reported by Tongzhao Liu)
- Fixed path traversal in file path utilities
- Fixed code injection in generated source files
- Fixed SQL injection in bulk update operations
- Restricted CORS to localhost by default in SSE mode

### Breaking Changes

- `FRAPPE_PATH` environment variable is now required (no hardcoded fallback)
- `CORS_ORIGIN` defaults to `http://localhost` instead of `*`
- `frappe_bulk_update` now accepts `filters` (JSON object) instead of `condition` (raw SQL string)
- `frappe_run_bench_command` blocks dangerous subcommands (`execute`, `console`, `mariadb`, `drop-site`)
- Removed `runFrappeConsole` export
