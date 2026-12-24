# Compatibility Bridges

Haybale only bridges legacy calls that can be mapped onto **Folia's real thread-safe APIs**. It never weakens `TickThread` or `RegionizedServer` checks and never blocks a tick thread waiting for another region.

## What Is Bridged

### Legacy `BukkitScheduler`
- **Async tasks** (`runTaskAsynchronously`, delayed, repeating) run on `FoliaAsyncScheduler`.
- **Sync tasks** (`runTask`, `runTaskLater`, `runTaskTimer`, `callSyncMethod`) run on the caller's concrete region via `RegionScheduler` when invoked on a region thread, or follow `legacy-sync-mode` when called off-region.
- Tasks are tracked by ID for `cancelTask`, `cancelTasks`, and automatic cleanup when a plugin disables.
- **Zero-delay Folia scheduler compatibility:** Plugins calling `GlobalRegionScheduler`, `RegionScheduler`, or `EntityScheduler` with `0L` delay (`runDelayed` / `runAtFixedRate`, e.g. `InvSeePlusPlus`) automatically clamp `0L` to `1L` ("next tick") when compatibility is enabled, while negative delays still throw.
- If a bridged task tries to access another region's blocks or entities, `TickThread` still catches and throws immediately.

### Legacy `Entity#teleport` & `Player#teleport`
- Delegates synchronous `teleport(...)` calls to Folia's `teleportAsync(...)` without blocking the calling tick thread.
- Keeps alive, valid, connection, and cross-world vehicle preconditions intact.
- Returns immediately once accepted (or the finished result if already completed).

### Global-Tick World Time, Weather & Settings
- Covers void setters that require the global tick thread:
  - **Time & weather (`global-world-time-weather`):** `setTime`, `setFullTime`, `setStorm`, `setThundering`, `setWeatherDuration`, `setThunderDuration`, `setClearWeatherDuration`.
  - **World settings (`global-world-settings`):** `setPVP`, `setHardcore`, `setGameRule`, `setGameRuleValue`, `setChunkForceLoaded`, `setMetadata`, `removeMetadata`, `PaperPotionBrewer#resetPotionMixes`, `setTicksPerSpawns`, `setSpawnLimit`.
- When called from the global tick thread, there is zero extra work.
- When called from another thread (for example, EssentialsX `/time` run by a player on a region thread), Haybale validates arguments up front and queues the write via `RegionizedServer#addTask(...)` so the mutation still runs strictly on the global tick thread.

### Off-Global `ConsoleCommandSender` & Off-Region `Entity` Command Dispatch
- Many GUI, shop, crate, NPC, and vote plugins call `Bukkit.dispatchCommand(Bukkit.getConsoleSender(), ...)`, `Bukkit.dispatchCommand(player, ...)`, or `player.performCommand(...)` from player events (other regions) or async callbacks.
- **`global-console-command-dispatch`:** Queues off-global `ConsoleCommandSender` commands onto `RegionizedServer#addTask(...)` so they execute strictly on the global tick thread without blocking the caller.
- **`entity-command-dispatch`:** Schedules off-region or async `Entity` / `Player` command dispatches onto Folia's native `EntityScheduler` (`taskScheduler.schedule(...)`) with zero overhead when already on the entity's owning region thread.
- **`entity-state-bridge`:** Schedules off-region void `Player`/`LivingEntity` state setters (`setScoreboard`, `setGameMode`, `setAllowFlight`, `setFlying`, `setHealth`, `setFoodLevel`, `setSaturation`, `setLevel`, `setExp`, `closeInventory`, `saveData`) onto Folia's `EntityScheduler` after eager argument validation, with zero overhead on the owning region thread.
- Block and custom command senders keep strict region/global ownership checks.

### Paper & Bukkit APIs
- **`MetadataStoreBase`:** Synchronized for concurrent multi-region reads and writes.
- **`PermissibleBase`:** Thread-safe snapshots and timed `PermissionAttachment` expiry routed through `EntityScheduler` or `GlobalRegionScheduler`.
- **`Server#getTickTimes()`, `getTPS()`, `getAverageTickTime()`:** Real tick samples and safe fallback to the global tick handle when queried off-region (`off-region-tps-fallback`).
- **Read-only `ServerTickManager`:** Safe read-only getters (`getTickRate()`, `isRunningNormally()`, `isFrozen()`, `isStepping()`, `isSprinting()`, `isFrozen(Entity)`, `getFrozenTicksToRun()`) work automatically when compatibility is enabled, while tick-rate mutators stay strictly blocked.

## What Is Intentionally Not Bridged

These stay strictly blocked to protect world integrity and prevent deadlocks:

- **Cross-region / cross-world block, chunk, and entity access** (e.g. Multiverse-Core `BlockSafety`)
- **Off-global `Server#createWorld`** called synchronously from a player region thread
- **Synchronous `Server#unloadWorld`** (use Canvas's `Server#unloadWorldAsync` instead)
- **`Server#reload`, `Server#reloadData`, `Server#restart`, `PaperDatapack#setEnabled`, and `ServerTickManager` mutators** (`setTickRate`, `setFrozen`, `stepGameIfFrozen`, `requestGameToSprint`)
- **Paper-only NMS code** accessing removed single-threaded internals (e.g. Paper FAWE reading `MinecraftServer.currentTick`)
