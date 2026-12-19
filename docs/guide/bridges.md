# Compatibility Bridges

Haybale only bridges legacy calls that can be mapped onto **Folia's real thread-safe APIs**. It never weakens `TickThread` or `RegionizedServer` checks and never blocks a tick thread waiting for another region.

## What Is Bridged

### Legacy `BukkitScheduler`
- **Async tasks** (`runTaskAsynchronously`, delayed, repeating) run on `FoliaAsyncScheduler`.
- **Sync tasks** (`runTask`, `runTaskLater`, `runTaskTimer`, `callSyncMethod`) run on the caller's concrete region via `RegionScheduler` when invoked on a region thread, or follow `legacy-sync-mode` when called off-region.
- Tasks are tracked by ID for `cancelTask`, `cancelTasks`, and automatic cleanup when a plugin disables.
- If a bridged task tries to access another region's blocks or entities, `TickThread` still catches and throws immediately.

### Legacy `Entity#teleport` & `Player#teleport`
- Delegates synchronous `teleport(...)` calls to Folia's `teleportAsync(...)` without blocking the calling tick thread.
- Keeps alive, valid, connection, and cross-world vehicle preconditions intact.
- Returns immediately once accepted (or the finished result if already completed).

### Global-Tick World Time, Weather & Settings
- Covers void setters that require the global tick thread:
  - **Time & weather (`global-world-time-weather`):** `setTime`, `setFullTime`, `setStorm`, `setThundering`, `setWeatherDuration`, `setThunderDuration`, `setClearWeatherDuration`.
  - **World settings (`global-world-settings`):** `setPVP`, `setHardcore`, `setGameRule`, `setGameRuleValue`, `setTicksPerSpawns`, `setSpawnLimit`.
- When called from the global tick thread, there is zero extra work.
- When called from another thread (for example, EssentialsX `/time` run by a player on a region thread), Haybale validates arguments up front and queues the write via `RegionizedServer#addTask(...)` so the mutation still runs strictly on the global tick thread.

### Off-Global `ConsoleCommandSender` Dispatch
- Many GUI, shop, crate, and vote plugins call `Bukkit.dispatchCommand(Bukkit.getConsoleSender(), ...)` from player events (region threads) or async callbacks.
- When `global-console-command-dispatch` is enabled, Haybale queues off-global `ConsoleCommandSender` commands onto `RegionizedServer#addTask(...)` so they execute strictly on the global tick thread without blocking the caller.
- Player, entity, block, and custom command senders keep strict region/global ownership checks.

### Paper & Bukkit APIs
- **`MetadataStoreBase`:** Synchronized for concurrent multi-region reads and writes.
- **`PermissibleBase`:** Thread-safe snapshots and timed `PermissionAttachment` expiry routed through `EntityScheduler` or `GlobalRegionScheduler`.
- **`Server#getTickTimes()`, `getTPS()`, `getAverageTickTime()`:** Real tick samples and safe fallback to the global tick handle when queried off-region (`off-region-tps-fallback`).

## What Is Intentionally Not Bridged

These stay strictly blocked to protect world integrity and prevent deadlocks:

- **Cross-region / cross-world block, chunk, and entity access** (e.g. Multiverse-Core `BlockSafety`)
- **Off-global `Server#createWorld`** called synchronously from a player region thread
- **Synchronous `Server#unloadWorld`** (use Canvas's `Server#unloadWorldAsync` instead)
- **`Server#reload`, `Server#reloadData`, `Server#restart`, `PaperDatapack#setEnabled`, and `ServerTickManager`**
- **Paper-only NMS code** accessing removed single-threaded internals (e.g. Paper FAWE reading `MinecraftServer.currentTick`)
