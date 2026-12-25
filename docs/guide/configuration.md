# Configuration

Haybale stores its settings in `config/haybale.yml`, loaded early during startup before plugin discovery.

## Default `config/haybale.yml`

```yaml
compatibility:
  enabled: true
  check-for-updates: true

  plugin-loading:
    mode: ALLOW_UNMARKED
    approved-unmarked-plugins: []
    blocked-plugins: []
    warn-on-experimental-load: true

  scheduler:
    legacy-async-bridge: true
    legacy-sync-mode: CALLER_REGION_OR_GLOBAL
    global-sync-approved-plugins: []

  bridges:
    legacy-teleport-async: true
    global-world-time-weather: true
    global-world-settings: true
    global-console-command-dispatch: true
    entity-command-dispatch: true
    entity-state-bridge: true
    off-region-tps-fallback: true
    plugin-overrides: {}

  diagnostics:
    record-runtime-failures: true
    max-failure-samples-per-plugin: 25

performance:
  dab:
    enabled: true
    start-distance: 12
    max-tick-freq: 20
    activation-dist-mod: 8
    blacklisted-entities: []
```

## Options

### `compatibility.enabled`
Master switch for all Haybale bridges. Set to `false` to run pure strict Canvas/Folia behavior.

### `compatibility.check-for-updates`
Runs a lightweight async check against GitHub Releases once after boot (default `true`). Logs one notice if a newer build is available and pre-warms `/haybale version`. Silent when offline.

### `compatibility.plugin-loading`
- **`mode`**
  - `ALLOW_UNMARKED` *(default)*: Loads unmarked Paper/Bukkit plugins automatically unless listed in `blocked-plugins`.
  - `EXPERIMENTAL`: Only loads unmarked plugins explicitly listed in `approved-unmarked-plugins`.
  - `STRICT`: Only loads plugins declaring `folia-supported: true` or `canvas-supported: true`.
- **`approved-unmarked-plugins`**: Case-insensitive list of plugin names allowed under `EXPERIMENTAL`.
- **`blocked-plugins`**: Hard-blocks plugins (including `provides` aliases) in every mode, even if they claim Folia support. Useful for known-broken plugins like `Multiverse-Core`.
- **`warn-on-experimental-load`**: Logs a notice whenever an unmarked plugin loads.

::: tip Honest metadata
Loading an unmarked plugin never fakes `PluginMeta#isFoliaSupported()`. Unmarked plugins always report `false`.
:::

### `compatibility.scheduler`
- **`legacy-async-bridge`**: Routes `BukkitScheduler` async tasks onto `FoliaAsyncScheduler`.
- **`legacy-sync-mode`**: Controls legacy `BukkitScheduler` sync tasks:
  - `CALLER_REGION_OR_GLOBAL` *(default)*: Uses the caller's region when called from a region thread; falls back to `GlobalRegionScheduler` off-region.
  - `CALLER_REGION_OR_EXPLICIT_GLOBAL`: Uses the caller's region on-region; off-region only allows plugins in `global-sync-approved-plugins`.
  - `CALLER_REGION_OR_REJECT`: Allows sync tasks only when called from an owning region thread.
  - `EXPLICIT_GLOBAL_ONLY`: Only allows plugins in `global-sync-approved-plugins` on `GlobalRegionScheduler`.
  - `REJECT`: Rejects all legacy sync tasks (default Folia behavior).
- **`global-sync-approved-plugins`**: Plugin allowlist for `CALLER_REGION_OR_EXPLICIT_GLOBAL` and `EXPLICIT_GLOBAL_ONLY`.

### `compatibility.bridges`
Every runtime bridge can be toggled independently and reloaded without restarting:
- **`legacy-teleport-async`**: Forwards `Entity#teleport` and `Player#teleport` to `teleportAsync(...)` without blocking.
- **`global-world-time-weather`**: Queues off-global `World` time and weather setters onto the global tick thread.
- **`global-world-settings`**: Queues off-global `setPVP`, `setHardcore`, `setGameRule`, `setGameRuleValue`, `setChunkForceLoaded`, `setMetadata`, `removeMetadata`, `resetPotionMixes`, `setSpawnLimit`, and `setTicksPerSpawns` onto the global tick thread.
- **`global-console-command-dispatch`**: Queues off-global `Bukkit#dispatchCommand(ConsoleCommandSender, ...)` calls onto the global tick thread.
- **`entity-command-dispatch`**: Schedules off-region or async `Bukkit#dispatchCommand(Entity, ...)` and `Player#performCommand(...)` calls onto Folia's `EntityScheduler`.
- **`entity-state-bridge`**: Schedules off-region void `Player`/`LivingEntity` state setters (`setScoreboard`, `setGameMode`, `setAllowFlight`, `setFlying`, `setHealth`, `setFoodLevel`, `setSaturation`, `setLevel`, `setExp`, `closeInventory`, `saveData`) onto Folia's `EntityScheduler`.
- **`off-region-tps-fallback`**: Lets off-region `getTPS()` and `getAverageTickTime()` read the global tick handle instead of throwing.
- **`plugin-overrides`**: Optional per-plugin map (`PluginName -> bridge-key: true/false`) that overrides any of the 7 bridge toggles above for specific plugins (case-insensitive, zero overhead when empty).

### `compatibility.diagnostics`
- **`record-runtime-failures`**: Records plugin errors for `/haybale diagnostics`.
- **`max-failure-samples-per-plugin`**: Number of recent error samples kept per plugin (`1`–`200`, default `25`).

### `performance.dab`
Dynamic Activation of Brain (DAB) reduces AI tick frequency for distant idle mobs while keeping nearby mobs, combat targets, injured/riding/leashed entities, and trading/sleeping/panicking/raiding villagers at full vanilla speed:
- **`enabled`**: Enable DAB (default `true`).
- **`start-distance`**: Distance in blocks from the nearest player before throttling starts (`>= 1`, default `12`).
- **`max-tick-freq`**: Maximum ticks between AI updates for distant mobs (`1`–`100`, default `20`).
- **`activation-dist-mod`**: Distance scaling exponent — higher values throttle more gently (`1`–`16`, default `8`).
- **`blacklisted-entities`**: List of entity types that always tick at full speed regardless of distance (e.g. `["villager", "iron_golem"]`).

## Reloading & Bad YAML Safety

Run `/haybale compatibility reload` to apply scheduler, bridge, diagnostics, and DAB changes immediately (plugin-loading changes take effect on restart).

- If `config/haybale.yml` has invalid YAML **on reload**, Haybale keeps the last working config and prints the error.
- If `config/haybale.yml` has invalid YAML **at boot**, Haybale locks down to `strictFallback()` (`STRICT` mode, all bridges off) so a typo can never accidentally bypass `blocked-plugins`.
