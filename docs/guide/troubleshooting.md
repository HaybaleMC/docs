# Troubleshooting

## Finding Which Plugin Broke

Start with:

```text
/haybale diagnostics
/haybale compatibility failures
```

Then inspect any plugin with failures:

```text
/haybale compatibility inspect <plugin>
```

### Failure Categories

- **`THREAD_VIOLATION`** — The plugin hit `TickThread` or `RegionizedServer` by touching a chunk, entity, or global setting from the wrong thread.
- **`SCHEDULER_UNSUPPORTED`** — A legacy `BukkitScheduler` call was rejected by your `config/haybale.yml` scheduler policy.
- **`UNSUPPORTED_API`** — The plugin called a Folia-unsupported stub (like sync `unloadWorld`, `reload`, or `ServerTickManager`).
- **`EVENT_FAILURE`** — An event listener threw an uncaught exception.

## Resetting Counts After a Config Change

After tweaking `config/haybale.yml` or updating a plugin, reset failure counts without restarting:

```text
/haybale compatibility reload
/haybale compatibility clear
```

## Blocking a Broken Plugin

Add the plugin name to `compatibility.plugin-loading.blocked-plugins` in `config/haybale.yml` and restart:

```yaml
compatibility:
  plugin-loading:
    blocked-plugins:
      - Multiverse-Core
```

## Sharing Logs for Support

Export a clean summary file to `logs/`:

```text
/haybale diagnostics report
```

Upload the generated `logs/haybale-diagnostics-<timestamp>.txt` (along with any full crash stack trace via [mclo.gs](https://mclo.gs)) when opening a [GitHub Issue](https://github.com/HaybaleMC/Haybale/issues) or asking on [Discord](https://discord.gg/hZAaKgrHAW).
