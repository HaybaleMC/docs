# Commands & Permissions

All Haybale commands live under `/haybale` and default to server operators (`op`). Upstream `/canvas` commands are untouched.

## Command List

| Command | Permission | Description |
| :--- | :--- | :--- |
| `/ver` / `/version` | `bukkit.command.version` | Shows Haybale version, MC version, Java/OS/CPU model, and checks GitHub Releases (cached 12 min). |
| `/haybale version` | `haybale.command.version` | Same build/CPU summary using cached update status (never blocks a tick thread). |
| `/haybale compatibility` | `haybale.command.compatibility` | Shows active policy, scheduler mode, bridge toggles, plugin status counts, and total failures. |
| `/haybale compatibility plugins` | `haybale.command.compatibility.plugins` | Lists every evaluated plugin with its load status and failure count. |
| `/haybale compatibility failures` | `haybale.command.compatibility.failures` | Lists only plugins with recorded failures, sorted highest-first, with the latest error message. |
| `/haybale compatibility inspect <plugin>` | `haybale.command.compatibility.inspect` | Shows why a plugin was loaded/blocked, per-plugin bridge hit counts across all bridges, error breakdown (`thread`, `scheduler`, `api`, `events`), and recent error samples. |
| `/haybale compatibility reload` | `haybale.command.compatibility.reload` | Reloads `config/haybale.yml` at runtime. |
| `/haybale compatibility clear` | `haybale.command.compatibility.clear` | Clears recorded failure counters and samples without restarting. |
| `/haybale diagnostics` | `haybale.command.diagnostics` | Shows active region scheduler, worlds/regions/players, heap/CPU, per-bridge usage counts, top bridged plugins, failure totals, and top failing plugins. |
| `/haybale diagnostics report` | `haybale.command.diagnostics.report` | Exports a plain-text report to `logs/haybale-diagnostics-<timestamp>.txt` asynchronously. |
| `/haybale diagnostics report json` | `haybale.command.diagnostics.report` | Exports a structured JSON report to `logs/haybale-diagnostics-<timestamp>.json` asynchronously. |

## Plugin Statuses

When you run `/haybale compatibility plugins`, each plugin has one of these statuses:

- `DECLARED_FOLIA_SUPPORTED` — declares `folia-supported: true` or `canvas-supported: true`
- `VERIFIED_COMPATIBLE` — explicitly verified
- `EXPERIMENTAL_APPROVED` — unmarked plugin allowed under `ALLOW_UNMARKED` or `EXPERIMENTAL`
- `KNOWN_INCOMPATIBLE` — blocked by `blocked-plugins`
- `REJECTED_UNMARKED` — unmarked plugin rejected under `STRICT` or `EXPERIMENTAL`
